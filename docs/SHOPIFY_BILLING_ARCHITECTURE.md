# Shopify Billing Architecture

## Overview

All apps use the Shopify Billing API exclusively. Using external payment processors (Stripe, PayPal) for app subscriptions violates Shopify App Store policies.

## Billing Flow

```
Merchant selects plan
         │
         ▼
Backend calls appSubscriptionCreate mutation
Returns confirmationUrl
         │
         ▼
Frontend redirects merchant to confirmationUrl
         │
Merchant approves charge on Shopify
         │
         ▼
Shopify redirects to returnUrl with charge_id
         │
         ▼
Backend verifies charge status via GraphQL
Stores subscription in DB
Activates app features for merchant
```

## Plan Structure (Per App)

Each app defines its own plans in the `plans` table:

| Tier | Price | Features |
|------|-------|---------|
| Free | $0 | Limited usage |
| Basic | $9.99/mo | Core features |
| Pro | $29.99/mo | All features |
| Enterprise | Custom | Unlimited + SLA |

## Trial Periods

- Default: 7-day free trial
- Trial days set in `appSubscriptionCreate` mutation
- During trial: full Pro features
- After trial: downgrade to Free if not subscribed

## Test Mode

In development (`NODE_ENV !== 'production'`):
- `test: true` flag on all billing mutations
- Test charges are free and don't require real approval
- Use test stores for development

## Subscription Lifecycle

```
PENDING → (merchant approves) → ACTIVE
PENDING → (merchant declines) → DECLINED
ACTIVE → (billing fails) → FROZEN
ACTIVE → (merchant cancels) → CANCELLED
ACTIVE → (period ends) → EXPIRED → renews → ACTIVE
```

## Usage-Based Billing (AI Apps)

For AI-powered apps with variable costs:

```typescript
// Create usage record when AI feature is used
await appUsageRecordCreate({
  subscriptionLineItemId: merchant.usageLineItemId,
  price: { amount: 0.05, currencyCode: 'USD' },
  description: 'AI alt text generation - 10 images',
});
```

## Revenue Share

Shopify takes 20% of app revenue. Factor into pricing:
- If you charge $10/mo, you receive $8/mo
- Price accordingly to maintain margins

## Webhook Sync

Subscribe to `app_subscriptions/update` webhook to sync subscription status changes (cancellations, freezes) in real-time.
