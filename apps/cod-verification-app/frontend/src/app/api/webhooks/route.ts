import { NextRequest, NextResponse } from 'next/server';
import { validateWebhookRequest, dispatchWebhook } from '@aap/shopify-webhooks';
import type { WebhookTopic } from '@aap/shared-types';

/**
 * Shopify webhook endpoint.
 *
 * Compliance requirements:
 * 1. Validate HMAC before processing (security)
 * 2. Return 200 within 5 seconds (Shopify retries on timeout)
 * 3. Process async via queue (never block the response)
 * 4. Handle GDPR topics: customers/redact, shop/redact, customers/data_request
 */
export async function POST(req: NextRequest) {
  const rawBody = Buffer.from(await req.arrayBuffer());
  const hmac = req.headers.get('x-shopify-hmac-sha256') ?? '';
  const topic = req.headers.get('x-shopify-topic') as WebhookTopic;
  const shop = req.headers.get('x-shopify-shop-domain') ?? '';

  const secret = process.env['SHOPIFY_API_SECRET'];
  if (!secret) return NextResponse.json({ error: 'Misconfigured' }, { status: 500 });

  // Step 1: Validate HMAC — reject invalid requests immediately
  if (!validateWebhookRequest(rawBody, hmac, secret)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Step 2: Return 200 immediately — process async
  const payload = JSON.parse(rawBody.toString()) as Record<string, unknown>;

  // Fire-and-forget: dispatch to queue for async processing
  void dispatchWebhook(topic, shop, payload);

  return NextResponse.json({ received: true });
}
