#!/usr/bin/env node
// generate-app-docs.mjs — Generates all documentation files for each app
// Run: node scripts/generate-app-docs.mjs

import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

const APPS = [
  { id: 'cod-verification-app', title: 'Smart COD Verification', port: 3001, hasAI: false, hasQueue: true },
  { id: 'seo-link-fixer-app', title: 'SEO + Broken Link Fixer', port: 3002, hasAI: false, hasQueue: true },
  { id: 'auto-tagging-app', title: 'Auto Tagging & Store Organization', port: 3003, hasAI: true, hasQueue: true },
  { id: 'returns-insights-app', title: 'Returns & Refund Insights', port: 3004, hasAI: false, hasQueue: false },
  { id: 'bundle-suggestion-ai-app', title: 'Simple Bundle Suggestion AI', port: 3005, hasAI: true, hasQueue: true },
  { id: 'profit-leak-detector-app', title: 'AI Profit Leak Detector', port: 3006, hasAI: true, hasQueue: true },
  { id: 'whatsapp-commerce-app', title: 'WhatsApp Commerce Automation', port: 3007, hasAI: false, hasQueue: true },
  { id: 'inventory-prediction-app', title: 'Inventory Prediction AI', port: 3008, hasAI: true, hasQueue: true },
  { id: 'performance-doctor-app', title: 'Smart Theme/App Performance Doctor', port: 3009, hasAI: false, hasQueue: false },
  { id: 'smart-announcement-bar-app', title: 'Dynamic Announcement Bars', port: 3010, hasAI: false, hasQueue: false },
  { id: 'abandoned-cart-recovery-lite-app', title: 'Lightweight Cart Recovery', port: 3011, hasAI: false, hasQueue: true },
  { id: 'image-alt-text-ai-app', title: 'AI Image ALT Text Optimizer', port: 3012, hasAI: true, hasQueue: true },
];

for (const app of APPS) {
  const dir = join('apps', app.id);
  console.log(`Generating docs for ${app.id}...`);

  writeFileSync(join(dir, 'README.md'), generateReadme(app));
  writeFileSync(join(dir, 'PROJECT_PLAN.md'), generateProjectPlan(app));
  writeFileSync(join(dir, 'FEATURES.md'), generateFeatures(app));
  writeFileSync(join(dir, 'ROADMAP.md'), generateRoadmap(app));
  writeFileSync(join(dir, 'API_CONTRACT.md'), generateApiContract(app));
  writeFileSync(join(dir, 'SHOPIFY_COMPLIANCE.md'), generateShopifyCompliance(app));
  writeFileSync(join(dir, 'SECURITY.md'), generateSecurity(app));
  writeFileSync(join(dir, 'BILLING_PLAN.md'), generateBillingPlan(app));
  writeFileSync(join(dir, 'SCALING.md'), generateScaling(app));
  writeFileSync(join(dir, 'ARCHITECTURE.md'), generateArchitecture(app));
  writeFileSync(join(dir, '.env.example'), generateEnvExample(app));
}

console.log('✓ All app docs generated');

// ─── Template Functions ───────────────────────────────────────────────────────

function generateReadme(app) {
  return `# ${app.title}

> Part of the AAP Shopify Apps Ecosystem

## Overview

${app.title} is a Shopify embedded app built with Next.js + NestJS.

## Quick Start

\`\`\`bash
pnpm --filter ${app.id} dev
\`\`\`

## Docs

- [Project Plan](./PROJECT_PLAN.md)
- [Features](./FEATURES.md)
- [Architecture](./ARCHITECTURE.md)
- [API Contract](./API_CONTRACT.md)
- [Shopify Compliance](./SHOPIFY_COMPLIANCE.md)
- [Billing Plan](./BILLING_PLAN.md)
- [Security](./SECURITY.md)
- [Scaling](./SCALING.md)
- [Roadmap](./ROADMAP.md)

## Ports

| Service  | Port  |
|----------|-------|
| Frontend | ${app.port} |
| Backend  | ${app.port + 100} |
`;
}

function generateProjectPlan(app) {
  return `# Project Plan — ${app.title}

## Phase 1: Foundation (Week 1-2)
- [ ] Shopify OAuth + session setup
- [ ] Database schema design
- [ ] Webhook registration (GDPR + app/uninstalled)
- [ ] Billing plan setup
- [ ] Basic embedded app shell

## Phase 2: Core Features (Week 3-6)
- [ ] Core business logic implementation
- [ ] API endpoints
- [ ] Frontend dashboard
- [ ] Webhook handlers

## Phase 3: Polish (Week 7-8)
- [ ] Error handling + retry logic
- [ ] Rate limit handling
- [ ] Performance optimization
- [ ] App Store listing preparation

## Phase 4: Launch (Week 9-10)
- [ ] App review submission
- [ ] Beta merchant testing
- [ ] Production deployment
- [ ] Monitoring setup

## Success Metrics
- App Store approval on first submission
- < 2s dashboard load time
- 99.9% webhook delivery rate
- < 1% error rate
`;
}

function generateFeatures(app) {
  return `# Features — ${app.title}

## Core Features

### MVP (v1.0)
- TODO: Define core MVP features

### v1.1
- TODO: Define v1.1 features

### v2.0
- TODO: Define v2.0 features

## Shopify Integration Points
- Embedded app (App Bridge)
- OAuth installation flow
- Webhook subscriptions
- Billing API
${app.hasAI ? '- AI processing via @aap/ai-sdk' : ''}
${app.hasQueue ? '- Async job processing via @aap/queue-system' : ''}

## Non-Features (Out of Scope)
- TODO: Define explicit non-features
`;
}

function generateRoadmap(app) {
  return `# Roadmap — ${app.title}

## Q1 2026
- [ ] MVP launch
- [ ] App Store submission

## Q2 2026
- [ ] Feature expansion based on merchant feedback
- [ ] Performance improvements

## Q3 2026
- [ ] Advanced analytics
- [ ] API access for merchants

## Q4 2026
- [ ] Enterprise tier
- [ ] Integrations with third-party tools
`;
}

function generateApiContract(app) {
  return `# API Contract — ${app.title}

## Base URL
\`/api/v1\`

## Authentication
All endpoints require a valid Shopify session token in the \`Authorization: Bearer <token>\` header.

## Endpoints

### Health
\`\`\`
GET /health
Response: { status: "ok", version: "1.0.0" }
\`\`\`

### App Status
\`\`\`
GET /api/v1/status
Response: { installed: true, plan: "basic", merchantId: "..." }
\`\`\`

### Webhooks
\`\`\`
POST /webhooks/shopify
Headers: X-Shopify-Hmac-Sha256, X-Shopify-Topic, X-Shopify-Shop-Domain
Body: <raw webhook payload>
\`\`\`

## Error Format
\`\`\`json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable message"
  }
}
\`\`\`

## Rate Limits
- 100 requests/minute per merchant
- 429 response with Retry-After header when exceeded

## TODO: Add app-specific endpoints
`;
}

function generateShopifyCompliance(app) {
  return `# Shopify Compliance — ${app.title}

## App Store Requirements

### ✅ OAuth
- Uses @shopify/shopify-api for OAuth flow
- Offline tokens stored encrypted in database
- Online tokens used for embedded app session auth
- State parameter validated to prevent CSRF

### ✅ Embedded App
- App Bridge 4.x integrated
- Session token authentication (not cookies)
- Polaris UI components used throughout
- Proper frame-ancestors CSP headers set

### ✅ GDPR Webhooks (MANDATORY)
All three GDPR webhooks are registered and handled:
- \`customers/redact\` — Queues customer PII deletion
- \`shop/redact\` — Queues all shop data deletion (30 days post-uninstall)
- \`customers/data_request\` — Queues data export

### ✅ App Uninstall
- \`app/uninstalled\` webhook registered
- Sessions invalidated immediately
- Subscription cancelled
- Data retention policy applied

### ✅ Webhook Security
- HMAC validation on every webhook (using @aap/shopify-webhooks)
- Raw body preserved for HMAC calculation
- 200 response within 5 seconds (async processing via queue)

### ✅ Billing
- Uses Shopify Billing API (not external payment processors)
- Test mode in development
- Proper trial period handling
- Subscription status synced via webhooks

### ✅ Data Privacy
- No customer PII stored beyond what's necessary
- Access tokens encrypted at rest
- Audit logs for all data access
- Data deletion on uninstall

### ✅ API Usage
- GraphQL preferred over REST
- Rate limits respected (leaky bucket algorithm)
- Retry with exponential backoff on 429
- API version pinned to ${new Date().getFullYear()}-01

## App Review Checklist
- [ ] App loads correctly in Shopify Admin
- [ ] OAuth flow completes without errors
- [ ] All GDPR webhooks respond 200
- [ ] App uninstall cleans up data
- [ ] Billing flow works end-to-end
- [ ] No console errors in embedded app
- [ ] Privacy policy URL set
- [ ] App listing complete
`;
}

function generateSecurity(app) {
  return `# Security — ${app.title}

## Authentication & Authorization
- Shopify session tokens verified on every request
- JWT used for internal service-to-service auth
- No API keys exposed to frontend

## Data Security
- Access tokens encrypted at rest (AES-256)
- Database connections use TLS
- No PII logged
- Secrets managed via environment variables (never committed)

## Input Validation
- All inputs validated with Zod schemas
- SQL injection prevented by Prisma parameterized queries
- XSS prevented by React's default escaping + CSP headers

## Infrastructure Security
- HTTPS only (enforced by nginx)
- Security headers: HSTS, X-Frame-Options, CSP
- Rate limiting on all API endpoints
- DDoS protection via Cloudflare (recommended)

## Incident Response
- TODO: Define incident response procedure
- Sentry for error tracking
- Audit logs for forensics

## Vulnerability Disclosure
- TODO: Add security contact email
`;
}

function generateBillingPlan(app) {
  return `# Billing Plan — ${app.title}

## Plans

### Free
- Limited features
- Up to X merchants/month
- Community support

### Basic ($X/month)
- Core features
- Email support
- 7-day trial

### Pro ($X/month)
- All features
- Priority support
- Advanced analytics
- 7-day trial

### Enterprise (Custom)
- Custom limits
- Dedicated support
- SLA guarantee

## Implementation
- Uses Shopify Billing API (recurring charges)
- Test mode in development
- Trial period: 7 days
- Billing interval: EVERY_30_DAYS

## Revenue Projections
- TODO: Add revenue projections

## Shopify Revenue Share
- Shopify takes 20% of app revenue (standard)
- Factor into pricing strategy
`;
}

function generateScaling(app) {
  return `# Scaling Strategy — ${app.title}

## Current Architecture (0-1K merchants)
- Single Next.js instance
- Single NestJS instance
- Single PostgreSQL
- Single Redis

## Growth Phase (1K-10K merchants)
- Horizontal scaling of Next.js (multiple instances behind load balancer)
- NestJS microservice extraction for heavy workloads
- PostgreSQL read replicas
- Redis Cluster

## Scale Phase (10K+ merchants)
- Kubernetes deployment
- Database sharding by merchant
- CDN for static assets
- Edge functions for latency-sensitive operations

## Performance Targets
- API response: < 200ms p95
- Dashboard load: < 2s
- Webhook processing: < 5s (Shopify requirement)
- Uptime: 99.9%

## Cost Optimization
- Serverless for lightweight apps (Vercel/Cloudflare Workers)
- Queue-based processing to smooth traffic spikes
- Caching with Redis to reduce DB load
- AI cost tracking to prevent runaway costs
`;
}

function generateArchitecture(app) {
  return `# Architecture — ${app.title}

## Overview

\`\`\`
┌─────────────────────────────────────────────────────┐
│                  Shopify Admin                       │
│              (Embedded via App Bridge)               │
└──────────────────────┬──────────────────────────────┘
                       │ Session Token Auth
┌──────────────────────▼──────────────────────────────┐
│              Next.js Frontend (Port ${app.port})          │
│         Polaris UI + App Bridge + TailwindCSS        │
└──────────────────────┬──────────────────────────────┘
                       │ Internal API calls
┌──────────────────────▼──────────────────────────────┐
│            NestJS Backend (Port ${app.port + 100})          │
│     REST/GraphQL API + Webhook Handler + Queue       │
└──────┬───────────────┬──────────────────────────────┘
       │               │
┌──────▼──────┐  ┌─────▼──────┐
│ PostgreSQL  │  │   Redis    │
│  (Prisma)   │  │  (BullMQ)  │
└─────────────┘  └────────────┘
\`\`\`

## Shared Packages Used
- \`@aap/shopify-sdk\` — Shopify API client
- \`@aap/shopify-webhooks\` — Webhook validation + GDPR handlers
- \`@aap/shopify-billing\` — Billing API helpers
- \`@aap/database\` — Prisma client
- \`@aap/auth\` — JWT + session token verification
- \`@aap/logger\` — Structured logging
- \`@aap/shared-types\` — TypeScript types
${app.hasQueue ? '- `@aap/queue-system` — BullMQ job queues' : ''}
${app.hasAI ? '- `@aap/ai-sdk` — OpenAI wrapper with cost tracking' : ''}

## Key Design Decisions
1. **Embedded app**: Uses App Bridge session tokens, not cookies
2. **Async webhooks**: Webhooks return 200 immediately, process via queue
3. **GDPR-first**: Data deletion queued on uninstall/redact webhooks
4. **Rate limit safe**: All Shopify API calls use exponential backoff

## Future Microservice Migration
When this app reaches scale, extract:
- Webhook processor → standalone service
${app.hasAI ? '- AI processor → standalone service with GPU support' : ''}
- Analytics → dedicated analytics service
`;
}

function generateEnvExample(app) {
  return `# ${app.title} — Environment Variables
# Copy to .env and fill in values

NODE_ENV=development

# ─── Shopify ──────────────────────────────────────────────────────────────────
SHOPIFY_API_KEY=your_api_key_here
SHOPIFY_API_SECRET=your_api_secret_here
SHOPIFY_APP_URL=https://your-app.ngrok.io
SHOPIFY_SCOPES=read_products,write_products

# ─── Database ─────────────────────────────────────────────────────────────────
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/${app.id.replace(/-/g, '_')}

# ─── Redis ────────────────────────────────────────────────────────────────────
REDIS_URL=redis://localhost:6379

# ─── Auth ─────────────────────────────────────────────────────────────────────
JWT_SECRET=change_me_min_32_chars_xxxxxxxxxxxxxxxx
NEXTAUTH_SECRET=change_me_min_32_chars_xxxxxxxxxxxxxxxx
NEXTAUTH_URL=http://localhost:${app.port}

${app.hasAI ? `# ─── AI ──────────────────────────────────────────────────────────────────────
OPENAI_API_KEY=sk-...
` : ''}
# ─── Observability ────────────────────────────────────────────────────────────
LOG_LEVEL=debug
SENTRY_DSN=
`;
}
