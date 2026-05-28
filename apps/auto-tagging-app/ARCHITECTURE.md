# Architecture — Auto Tagging & Store Organization

## Overview

```
┌─────────────────────────────────────────────────────┐
│                  Shopify Admin                       │
│              (Embedded via App Bridge)               │
└──────────────────────┬──────────────────────────────┘
                       │ Session Token Auth
┌──────────────────────▼──────────────────────────────┐
│              Next.js Frontend (Port 3003)          │
│         Polaris UI + App Bridge + TailwindCSS        │
└──────────────────────┬──────────────────────────────┘
                       │ Internal API calls
┌──────────────────────▼──────────────────────────────┐
│            NestJS Backend (Port 3103)          │
│     REST/GraphQL API + Webhook Handler + Queue       │
└──────┬───────────────┬──────────────────────────────┘
       │               │
┌──────▼──────┐  ┌─────▼──────┐
│ PostgreSQL  │  │   Redis    │
│  (Prisma)   │  │  (BullMQ)  │
└─────────────┘  └────────────┘
```

## Shared Packages Used
- `@aap/shopify-sdk` — Shopify API client
- `@aap/shopify-webhooks` — Webhook validation + GDPR handlers
- `@aap/shopify-billing` — Billing API helpers
- `@aap/database` — Prisma client
- `@aap/auth` — JWT + session token verification
- `@aap/logger` — Structured logging
- `@aap/shared-types` — TypeScript types
- `@aap/queue-system` — BullMQ job queues
- `@aap/ai-sdk` — OpenAI wrapper with cost tracking

## Key Design Decisions
1. **Embedded app**: Uses App Bridge session tokens, not cookies
2. **Async webhooks**: Webhooks return 200 immediately, process via queue
3. **GDPR-first**: Data deletion queued on uninstall/redact webhooks
4. **Rate limit safe**: All Shopify API calls use exponential backoff

## Future Microservice Migration
When this app reaches scale, extract:
- Webhook processor → standalone service
- AI processor → standalone service with GPU support
- Analytics → dedicated analytics service
