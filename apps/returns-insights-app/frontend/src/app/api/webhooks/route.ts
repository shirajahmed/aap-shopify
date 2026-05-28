import { NextRequest, NextResponse } from 'next/server';
import { validateWebhookRequest, dispatchWebhook } from '@aap/shopify-webhooks';
import type { WebhookTopic } from '@aap/shared-types';

export async function POST(req: NextRequest) {
  const rawBody = Buffer.from(await req.arrayBuffer());
  const hmac = req.headers.get('x-shopify-hmac-sha256') ?? '';
  const topic = req.headers.get('x-shopify-topic') as WebhookTopic;
  const shop = req.headers.get('x-shopify-shop-domain') ?? '';
  const secret = process.env['SHOPIFY_API_SECRET'];
  if (!secret) return NextResponse.json({ error: 'Misconfigured' }, { status: 500 });
  if (!validateWebhookRequest(rawBody, hmac, secret)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const payload = JSON.parse(rawBody.toString()) as Record<string, unknown>;
  void dispatchWebhook(topic, shop, payload);
  return NextResponse.json({ received: true });
}
