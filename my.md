## Final Tree Structure

aap-shopify/                          ← Turborepo root
├── .github/workflows/
│   ├── ci.yml                        ← Lint, typecheck, test, security audit
│   └── deploy.yml                    ← Production deployment pipeline
├── apps/                             ← 12 independent Shopify apps
│   ├── cod-verification-app/
│   │   ├── frontend/                 ← Next.js 15 (port 3001)
│   │   │   ├── src/app/
│   │   │   │   ├── api/webhooks/route.ts  ← HMAC-validated webhook endpoint
│   │   │   │   ├── dashboard/page.tsx     ← Polaris embedded dashboard
│   │   │   │   └── layout.tsx
│   │   │   ├── next.config.ts        ← CSP frame-ancestors for Shopify
│   │   │   ├── package.json
│   │   │   └── tsconfig.json
│   │   ├── backend/                  ← NestJS (port 3101)
│   │   │   └── src/
│   │   │       ├── main.ts
│   │   │       ├── app.module.ts
│   │   │       └── modules/cod/      ← controller, service, repository
│   │   ├── prisma/                   ← App-specific schema placeholder
│   │   ├── webhooks/                 ← Webhook handler stubs
│   │   ├── queues/                   ← BullMQ job definitions
│   │   ├── ai-services/              ← AI feature stubs
│   │   ├── README.md + 9 more docs   ← Full documentation set
│   │   └── .env.example
│   └── ... (11 more apps, same structure)
│
├── packages/                         ← 15 shared packages
│   ├── typescript-config/            ← base.json, nextjs.json, nestjs.json
│   ├── eslint-config/                ← index.js, next.js
│   ├── shared-types/                 ← All TypeScript interfaces
│   ├── shared-utils/                 ← HMAC validation, backoff, helpers
│   ├── logger/                       ← Pino structured logger
│   ├── database/                     ← Prisma client + 16-table base schema
│   ├── auth/                         ← JWT + session token verification
│   ├── shopify-sdk/                  ← Shopify API client factory
│   ├── shopify-webhooks/             ← HMAC validation + GDPR handlers
│   ├── shopify-billing/              ← Billing API GraphQL mutations
│   ├── queue-system/                 ← BullMQ queue/worker factories
│   ├── ai-sdk/                       ← OpenAI wrapper with cost tracking
│   ├── ui/                           ← Polaris + shadcn/ui components
│   ├── common/                       ← App IDs, constants, enums
│   └── webhook-engine/               ← Advanced retry engine (stub)
│
├── docs/                             ← 17 architecture documents
│   ├── MASTER_ARCHITECTURE.md
│   ├── SHOPIFY_OAUTH_FLOW.md
│   ├── SHOPIFY_WEBHOOK_STRATEGY.md
│   ├── SHOPIFY_BILLING_ARCHITECTURE.md
│   ├── SHOPIFY_RATE_LIMIT_STRATEGY.md
│   ├── SHOPIFY_APP_REVIEW_CHECKLIST.md
│   ├── SHOPIFY_COMPLIANCE_GUIDE.md
│   ├── SHOPIFY_APP_STANDARDS.md
│   ├── SHARED_AUTH_STRATEGY.md
│   ├── DATABASE_STRATEGY.md
│   ├── EVENT_DRIVEN_ARCHITECTURE.md
│   ├── AI_SERVICES_ARCHITECTURE.md
│   ├── BILLING_AND_SUBSCRIPTION_PLAN.md
│   ├── SECURITY_BEST_PRACTICES.md
│   ├── SCALING_STRATEGY.md
│   ├── DEPLOYMENT_GUIDE.md
│   └── MONOREPO_GUIDE.md
│
├── infrastructure/
│   ├── docker/Dockerfile.nextjs + Dockerfile.nestjs
│   ├── nginx/nginx.conf              ← Security headers + rate limiting
│   └── postgres/init.sql             ← Creates all 12 app databases
│
├── docker-compose.yml                ← PostgreSQL 16 + Redis 7
├── turbo.json                        ← Pipeline: build, dev, lint, test
├── pnpm-workspace.yaml
├── package.json
├── .env.example
└── .prettierrc.json


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


## Architecture Decisions

Why Turborepo + pnpm workspaces? Turborepo's build cache means changing one app doesn't rebuild the other 11. pnpm's strict
hoisting prevents phantom dependency bugs.

Why shared packages over copy-paste? The 15 shared packages eliminate the most dangerous duplication — HMAC validation, 
GDPR handlers, billing mutations. A bug fix in @aap/shopify-webhooks fixes all 12 apps simultaneously.

Why NestJS for backends? NestJS's module/controller/service/repository pattern maps cleanly to Shopify's app structure and 
scales to microservices without a rewrite. Each app's {feature}.module.ts can be extracted to its own service later.

Why session tokens over cookies? Shopify's embedded app requirements. Cookies don't work reliably in iframes across 
browsers. App Bridge session tokens are the current Shopify-mandated approach.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


## Shopify Compliance Strategy

Every app is pre-wired for compliance:
- **HMAC validation** in @aap/shopify-webhooks — called before any webhook processing
- **GDPR webhooks** registered and handled in every app — mandatory for App Store approval
- **CSP headers** in every next.config.ts — frame-ancestors allows only Shopify Admin
- **Billing API** via @aap/shopify-billing — no external payment processors
- **Session tokens** via @aap/auth — correct embedded app auth pattern
- **Audit logs** in base Prisma schema — required for data access accountability

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


## Recommended Development Order

1. Week 1: pnpm install, start Docker (docker-compose up -d), run DB migrations, verify all packages build
2. Week 2: Complete cod-verification-app end-to-end (OAuth → install → webhook → billing → uninstall) — this becomes the 
reference implementation
3. Week 3-4: Use cod-verification-app as template to complete 2-3 more simple apps (seo-link-fixer, auto-tagging, returns-
insights)
4. Week 5-6: Build the 3 lightweight serverless apps (smart-announcement-bar, abandoned-cart-recovery-lite, image-alt-text-
ai) — these are fastest to App Store
5. Week 7+: Build AI-heavy apps (bundle-suggestion, profit-leak-detector, inventory-prediction) — these need more iteration

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


## Scaling Strategy

- **0-500 merchants**: Single $20/mo VPS, Docker Compose, all apps on one server (~$45/mo total)
- **500-5K merchants**: Separate DB server, Redis Cluster, CDN (~$150/mo)
- **5K-50K merchants**: Kubernetes, read replicas, horizontal scaling (~$300-500/mo)
- **Lightweight apps** (smart-announcement-bar, abandoned-cart-recovery-lite, image-alt-text-ai) are serverless-ready from 
day 1 — deploy to Vercel free tier initially

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


## Low-Cost Deployment

Start with the 3 lightweight apps on Vercel (free) + Upstash Redis ($0-10/mo). This gets you to App Store with near-zero 
infrastructure cost while you validate product-market fit. Add the VPS only when you have paying merchants.

 ▸ Credits: 14.84 • Time: 16m 18s

