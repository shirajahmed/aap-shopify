import { NextRequest, NextResponse } from 'next/server';
import { shopify, WEBHOOK_HANDLERS } from '@/lib/shopify';

// Step 2 of OAuth — exchange code for access token, register webhooks
export async function GET(req: NextRequest) {
  const { session, headers } = await shopify.auth.callback({
    rawRequest: req,
  });

  // Register all mandatory webhooks immediately after install
  const client = new shopify.clients.Graphql({ session });
  await shopify.webhooks.register({ session });

  // Redirect into the embedded app
  const redirectUrl = `${process.env.SHOPIFY_APP_URL}/dashboard?shop=${session.shop}&host=${req.nextUrl.searchParams.get('host')}`;
  return NextResponse.redirect(redirectUrl, { headers });
}
