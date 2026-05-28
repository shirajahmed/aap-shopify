import { NextRequest, NextResponse } from 'next/server';
import { shopify } from '@/lib/shopify';
import { prisma } from '@/lib/db';

// Shopify requires raw body for HMAC — do NOT use bodyParser
export const config = { api: { bodyParser: false } };

export async function POST(req: NextRequest) {
  const rawBody = Buffer.from(await req.arrayBuffer());
  const topic = req.headers.get('x-shopify-topic') ?? '';
  const shop = req.headers.get('x-shopify-shop-domain') ?? '';
  const hmac = req.headers.get('x-shopify-hmac-sha256') ?? '';

  // HMAC validation — reject anything that doesn't match
  const isValid = await shopify.webhooks.validate({
    rawBody: rawBody.toString(),
    rawRequest: req,
  });

  if (!isValid) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Return 200 immediately — Shopify requires response within 5s
  // Handle async (fire-and-forget is fine for cleanup tasks)
  void handleWebhook(topic, shop, rawBody);

  return NextResponse.json({ ok: true });
}

async function handleWebhook(topic: string, shop: string, rawBody: Buffer) {
  switch (topic) {
    case 'app/uninstalled':
      // Delete sessions and all job data for this shop
      await prisma.session.deleteMany({ where: { shop } });
      await prisma.altTextJob.deleteMany({ where: { shop } });
      await prisma.usageCounter.deleteMany({ where: { shop } });
      break;

    case 'customers/redact':
    case 'shop/redact':
      // GDPR: we don't store customer PII — nothing to delete
      // AltTextJob only stores product/image IDs and generated text
      break;

    case 'customers/data_request':
      // GDPR: we don't store customer PII — nothing to export
      break;
  }
}
