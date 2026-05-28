import { NextRequest, NextResponse } from 'next/server';
import { shopify } from '@/lib/shopify';
import { GET_PRODUCTS_WITH_IMAGES, type ShopifyProduct } from '@/lib/shopify-queries';

export async function GET(req: NextRequest) {
  const shop = req.nextUrl.searchParams.get('shop');
  const cursor = req.nextUrl.searchParams.get('cursor') ?? undefined;

  if (!shop) return NextResponse.json({ error: 'Missing shop' }, { status: 400 });

  // Load offline session for this shop
  const sessionId = shopify.session.getOfflineId(shop);
  const session = await shopify.sessionStorage!.loadSession(sessionId);

  if (!session?.accessToken) {
    return NextResponse.json({ error: 'Not installed' }, { status: 401 });
  }

  const client = new shopify.clients.Graphql({ session });
  const response = await client.request(GET_PRODUCTS_WITH_IMAGES, {
    variables: { cursor },
  });

  const products: ShopifyProduct[] = response.data?.products?.edges?.map(
    (e: { node: ShopifyProduct }) => e.node,
  ) ?? [];

  const pageInfo = response.data?.products?.pageInfo;

  // Only return products that have at least one image
  const withImages = products.filter((p) => p.media.edges.length > 0);

  return NextResponse.json({ products: withImages, pageInfo });
}
