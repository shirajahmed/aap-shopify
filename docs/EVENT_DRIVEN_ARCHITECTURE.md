# Event-Driven Architecture

## Overview

The ecosystem uses an event-driven pattern for:
1. Webhook processing (Shopify → our system)
2. Background job processing (async tasks)
3. Cross-app events (future: event bus)

## Webhook Processing Flow

```
Shopify → POST /webhooks → Validate HMAC → Return 200 → Queue job
                                                              │
                                                    BullMQ Worker
                                                              │
                                                    Process event
                                                              │
                                                    Update DB + notify
```

## Queue Architecture

```
Redis
├── webhook-processing    # Incoming Shopify webhooks
├── gdpr-cleanup          # GDPR data deletion jobs
├── ai-processing         # AI feature jobs
├── email-notifications   # Email sending
├── billing-sync          # Subscription status sync
└── analytics             # Analytics event processing
```

## Job Patterns

### Fire-and-Forget
```typescript
await queue.add('process-order', { orderId, merchantId });
// Don't await — return response immediately
```

### Scheduled Jobs
```typescript
// Run daily at 2am
await queue.add('daily-report', data, {
  repeat: { cron: '0 2 * * *' },
});
```

### Job Chaining
```typescript
// Process image → generate alt text → update Shopify
const job1 = await imageQueue.add('download-image', { imageUrl });
// Worker for job1 adds job2 on completion
```

## Idempotency

All job handlers must be idempotent:
- Check if already processed before doing work
- Use `shopifyDeliveryId` as idempotency key for webhooks
- Use database upserts instead of inserts where possible

## Dead Letter Queue

Jobs that fail all retries go to dead letter queue:
- Stored in `webhook_logs` with status `DEAD_LETTER`
- Alerting on dead letter queue growth
- Manual replay capability via admin script

## Future: Event Bus

When apps need to communicate (e.g., auto-tagging triggers bundle suggestion):
- Consider Redis Pub/Sub or a message broker (RabbitMQ, AWS SQS)
- Define event schema in `@aap/shared-types`
- Each app subscribes to relevant events
