import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { shopify } from '@/lib/shopify';
import { prisma } from '@/lib/db';
import { generateAltText } from '@/lib/generate-alt';
import { isWithinLimit, incrementUsage } from '@/lib/usage';
import { UPDATE_PRODUCT_IMAGE_ALT } from '@/lib/shopify-queries';

const GenerateSchema = z.object({
  shop: z.string(),
  productId: z.string(),
  imageId: z.string(),
  imageUrl: z.string().url(),
  productTitle: z.string(),
});

// POST /api/alt-text — generate + apply alt text for one image
export async function POST(req: NextRequest) {
  const body = GenerateSchema.safeParse(await req.json());
  if (!body.success) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const { shop, productId, imageId, imageUrl, productTitle } = body.data;

  // Enforce free-tier limit (20 images/month)
  if (!(await isWithinLimit(shop))) {
    return NextResponse.json(
      { error: 'Monthly limit reached. Upgrade to Pro for unlimited generations.' },
      { status: 429 },
    );
  }

  // Load session
  const sessionId = shopify.session.getOfflineId(shop);
  const session = await shopify.sessionStorage!.loadSession(sessionId);
  if (!session?.accessToken) {
    return NextResponse.json({ error: 'Not installed' }, { status: 401 });
  }

  // Create job record
  const job = await prisma.altTextJob.create({
    data: { shop, productId, imageId, imageUrl, status: 'pending' },
  });

  try {
    // Generate alt text via OpenAI
    const altText = await generateAltText(imageUrl, productTitle);

    // Apply to Shopify via GraphQL mutation
    const client = new shopify.clients.Graphql({ session });
    const result = await client.request(UPDATE_PRODUCT_IMAGE_ALT, {
      variables: {
        productId,
        media: [{ id: imageId, alt: altText }],
      },
    });

    const userErrors = result.data?.productUpdateMedia?.userErrors ?? [];
    if (userErrors.length > 0) {
      throw new Error(userErrors[0].message);
    }

    // Mark job done + track usage
    await prisma.altTextJob.update({
      where: { id: job.id },
      data: { status: 'done', generatedAlt: altText },
    });
    await incrementUsage(shop);

    return NextResponse.json({ altText });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    await prisma.altTextJob.update({
      where: { id: job.id },
      data: { status: 'failed', error: message },
    });
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
