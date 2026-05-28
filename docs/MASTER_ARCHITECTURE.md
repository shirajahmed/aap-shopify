# Master Architecture — AAP Shopify Apps Ecosystem

## Overview

This monorepo hosts 12 independent Shopify apps sharing a common infrastructure layer. Each app is a standalone embedded Shopify app with its own frontend (Next.js), backend (NestJS), and database schema, but all share packages for auth, webhooks, billing, logging, and AI.

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                        Shopify Admin                                 │
│                   (Merchant's browser)                               │
└──────────────────────────┬──────────────────────────────────────────┘
                           │ HTTPS + App Bridge session tokens
          ┌────────────────┼────────────────┐
          │                │                │
    ┌─────▼──────┐  ┌──────▼─────┐  ┌──────▼─────┐
    │  App 1     │  │  App 2     │  │  App N     │
    │  Next.js   │  │  Next.js   │  │  Next.js   │
    │  :3001     │  │  :3002     │  │  :300N     │
    └─────┬──────┘  └──────┬─────┘  └──────┬─────┘
          │                │                │
    ┌─────▼──────┐  ┌──────▼─────┐  ┌──────▼─────┐
    │  Backend 1 │  │  Backend 2 │  │  Backend N │
    │  NestJS    │  │  NestJS    │  │  NestJS    │
    │  :3101     │  │  :3102     │  │  :310N     │
    └─────┬──────┘  └──────┬─────┘  └──────┬─────┘
          └────────────────┼────────────────┘
                           │
              ┌────────────┼────────────┐
              │            │            │
        ┌─────▼────┐ ┌─────▼────┐ ┌────▼─────┐
        │PostgreSQL│ │  Redis   │ │  nginx   │
        │  :5432   │ │  :6379   │ │  :80/443 │
        └──────────┘ └──────────┘ └──────────┘
```

## Shared Package Architecture

```
packages/
├── @aap/typescript-config   # TSConfig presets (base, nextjs, nestjs)
├── @aap/eslint-config       # ESLint rules
├── @aap/shared-types        # TypeScript interfaces shared across all apps
├── @aap/shared-utils        # Pure utility functions (HMAC, backoff, etc.)
├── @aap/logger              # Pino structured logger
├── @aap/database            # Prisma client + base schema
├── @aap/auth                # JWT + Shopify session token verification
├── @aap/shopify-sdk         # Shopify API client factory
├── @aap/shopify-webhooks    # Webhook validation + GDPR handlers
├── @aap/shopify-billing     # Billing API helpers + GraphQL mutations
├── @aap/queue-system        # BullMQ queue/worker factories
├── @aap/ai-sdk              # OpenAI wrapper with cost tracking
├── @aap/ui                  # Shared Polaris + shadcn/ui components
├── @aap/common              # App IDs, constants, enums
├── @aap/webhook-engine      # Advanced webhook retry engine
└── @aap/analytics-engine    # Analytics event tracking
```

## Key Architectural Decisions

### 1. Monorepo with Turborepo
- Shared packages eliminate code duplication across 12 apps
- Turborepo caches build artifacts — fast CI/CD
- Each app is independently deployable

### 2. Embedded App Architecture
- All apps use Shopify App Bridge for embedding in Admin
- Session token auth (not cookies) — required for embedded apps
- Polaris UI for consistent, App Store-compliant UX

### 3. Async Webhook Processing
- Webhooks return 200 immediately (Shopify 5s timeout)
- Processing happens via BullMQ queues
- Retry with exponential backoff on failure
- Dead letter queue for permanently failed jobs

### 4. GDPR-First Design
- All three GDPR webhooks handled in every app
- Data deletion queued on uninstall
- PII never logged
- Audit trail for all data access

### 5. Shared Database with App Isolation
- Single PostgreSQL instance (cost-efficient at scale)
- All tables include `appId` column for isolation
- App-specific schemas in each app's prisma folder
- Future: shard by app or merchant at scale

## Technology Choices

| Concern | Choice | Reason |
|---------|--------|--------|
| Monorepo | Turborepo | Best-in-class caching, pnpm support |
| Frontend | Next.js 15 | Shopify's recommended framework |
| Backend | NestJS | Scalable, modular, TypeScript-native |
| ORM | Prisma | Type-safe, great DX, migration support |
| Queue | BullMQ | Redis-backed, reliable, feature-rich |
| Logger | Pino | Fastest Node.js logger, JSON output |
| AI | OpenAI | Best models, reliable API |
| Auth | jose (JWT) | Standards-compliant, lightweight |
