# Shopify Webhook Strategy

## Core Principles

1. **Always validate HMAC** — reject without processing if invalid
2. **Return 200 within 5 seconds** — Shopify retries on timeout
3. **Process async** — use BullMQ queues, never block the response
4. **Idempotent handlers** — webhooks may be delivered more than once
5. **Dead letter queue** — capture permanently failed webhooks for investigation

## Mandatory Webhooks (Every App)

| Topic | Purpose | SLA |
|-------|---------|-----|
| `app/uninstalled` | Cleanup sessions, cancel billing | Immediate |
| `customers/redact` | Delete customer PII | 30 days |
| `shop/redact` | Delete all shop data | 30 days |
| `customers/data_request` | Export customer data | 30 days |

Failure to handle GDPR webhooks = **App Store rejection**.

## Retry Strategy

Shopify retries failed webhooks (non-200 response) up to 19 times over 48 hours.

Our internal retry strategy for queue processing:

```
Attempt 1: immediate
Attempt 2: 2s delay
Attempt 3: 4s delay
Attempt 4: 8s delay
Attempt 5: 16s delay
→ Dead letter queue after 5 attempts
```

## Idempotency

Use `X-Shopify-Webhook-Id` header as idempotency key:
1. Check if webhook ID already processed in `webhook_logs` table
2. If yes, return 200 without reprocessing
3. If no, process and mark as processed

## Webhook Registration

Register webhooks programmatically after OAuth:

```typescript
await shopify.webhooks.addHandlers({
  APP_UNINSTALLED: { deliveryMethod: DeliveryMethod.Http, callbackUrl: '/webhooks' },
  CUSTOMERS_REDACT: { deliveryMethod: DeliveryMethod.Http, callbackUrl: '/webhooks' },
  SHOP_REDACT: { deliveryMethod: DeliveryMethod.Http, callbackUrl: '/webhooks' },
  CUSTOMERS_DATA_REQUEST: { deliveryMethod: DeliveryMethod.Http, callbackUrl: '/webhooks' },
});
```

## HMAC Validation

```typescript
// Raw body MUST be preserved — do not parse before HMAC check
const rawBody = await req.arrayBuffer();
const hmac = req.headers.get('x-shopify-hmac-sha256');
const isValid = validateShopifyHmac(rawBody, hmac, SHOPIFY_API_SECRET);
if (!isValid) return 401;
```

## Webhook Log Schema

Every webhook is logged to `webhook_logs` table:
- `shopifyDeliveryId` — for idempotency
- `status` — PENDING → PROCESSING → SUCCESS/FAILED/RETRYING
- `attempts` — retry count
- `errorMessage` — last error for debugging
- `payload` — full webhook body (for replay)
