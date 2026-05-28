import { validateShopifyHmac } from '@aap/shared-utils';
import { createAppLogger } from '@aap/logger';
import type { WebhookTopic } from '@aap/shared-types';

const log = createAppLogger('shopify-webhooks');

// ─── Webhook Handler Registry ─────────────────────────────────────────────────

type WebhookHandler = (shop: string, payload: Record<string, unknown>) => Promise<void>;

const handlers = new Map<WebhookTopic, WebhookHandler[]>();

export function registerWebhookHandler(topic: WebhookTopic, handler: WebhookHandler): void {
  const existing = handlers.get(topic) ?? [];
  handlers.set(topic, [...existing, handler]);
}

// ─── HMAC Validation Middleware ───────────────────────────────────────────────

/**
 * Validates Shopify webhook HMAC before processing.
 * Returns false if validation fails — caller MUST return 401.
 *
 * Shopify compliance: HMAC validation is MANDATORY for all webhooks.
 * Failing to validate is a security vulnerability and App Store violation.
 */
export function validateWebhookRequest(
  rawBody: Buffer,
  hmacHeader: string,
  secret: string,
): boolean {
  const isValid = validateShopifyHmac(rawBody, hmacHeader, secret);
  if (!isValid) {
    log.warn('Webhook HMAC validation failed — rejecting request');
  }
  return isValid;
}

// ─── GDPR Mandatory Webhooks ──────────────────────────────────────────────────

/**
 * GDPR webhooks are MANDATORY for Shopify App Store approval.
 * These three topics must be handled and return 200 within 5 seconds.
 *
 * - customers/redact: Delete customer PII within 30 days
 * - shop/redact: Delete all shop data within 30 days of uninstall
 * - customers/data_request: Respond with customer data within 30 days
 */
export const GDPR_TOPICS: WebhookTopic[] = [
  'customers/redact',
  'shop/redact',
  'customers/data_request',
];

export async function handleGdprWebhook(
  topic: WebhookTopic,
  shop: string,
  payload: Record<string, unknown>,
): Promise<void> {
  log.info({ topic, shop }, 'GDPR webhook received');
  // TODO: Implement per-app GDPR data handling
  // - customers/redact: queue deletion of customer PII
  // - shop/redact: queue deletion of all merchant data
  // - customers/data_request: queue data export and notify merchant
}

// ─── App Uninstall Handler ────────────────────────────────────────────────────

/**
 * Handles app/uninstalled webhook.
 * MUST: revoke session, mark installation inactive, queue data cleanup.
 * Shopify compliance: respond 200 within 5 seconds, do cleanup async.
 */
export async function handleAppUninstalled(
  shop: string,
  _payload: Record<string, unknown>,
): Promise<void> {
  log.info({ shop }, 'App uninstalled — queuing cleanup');
  // TODO: Queue async cleanup jobs:
  // 1. Invalidate all sessions for this shop
  // 2. Mark AppInstallation as inactive
  // 3. Cancel active subscriptions
  // 4. Schedule data retention/deletion per privacy policy
}

// ─── Webhook Dispatcher ───────────────────────────────────────────────────────

export async function dispatchWebhook(
  topic: WebhookTopic,
  shop: string,
  payload: Record<string, unknown>,
): Promise<void> {
  const topicHandlers = handlers.get(topic) ?? [];
  await Promise.allSettled(topicHandlers.map((h) => h(shop, payload)));
}
