import { NextRequest, NextResponse } from 'next/server';
import { shopify } from '@/lib/shopify';

// Step 1 of OAuth — redirect merchant to Shopify consent screen
export async function GET(req: NextRequest) {
  const shop = req.nextUrl.searchParams.get('shop');

  if (!shop || !/^[a-zA-Z0-9][a-zA-Z0-9-]*\.myshopify\.com$/.test(shop)) {
    return NextResponse.json({ error: 'Invalid shop parameter' }, { status: 400 });
  }

  const { headers, redirectUrl } = await shopify.auth.begin({
    shop,
    callbackPath: '/api/auth/callback',
    isOnline: false, // offline token for background jobs
    rawRequest: req,
  });

  return NextResponse.redirect(redirectUrl, { headers });
}
