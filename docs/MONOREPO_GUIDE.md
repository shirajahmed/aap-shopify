# Monorepo Guide

## Structure

```
aap-shopify/
├── apps/                          # 12 Shopify apps
│   ├── cod-verification-app/
│   │   ├── frontend/              # Next.js app
│   │   ├── backend/               # NestJS app
│   │   ├── prisma/                # App-specific schema
│   │   ├── webhooks/              # Webhook handler stubs
│   │   ├── queues/                # Queue job definitions
│   │   ├── ai-services/           # AI feature stubs
│   │   ├── README.md
│   │   ├── ARCHITECTURE.md
│   │   ├── SHOPIFY_COMPLIANCE.md
│   │   └── ... (other docs)
│   └── ... (11 more apps)
│
├── packages/                      # Shared packages
│   ├── typescript-config/         # TSConfig presets
│   ├── eslint-config/             # ESLint rules
│   ├── shared-types/              # TypeScript interfaces
│   ├── shared-utils/              # Utility functions
│   ├── logger/                    # Pino logger
│   ├── database/                  # Prisma client + base schema
│   ├── auth/                      # JWT + session token auth
│   ├── shopify-sdk/               # Shopify API client
│   ├── shopify-webhooks/          # Webhook handling
│   ├── shopify-billing/           # Billing API
│   ├── queue-system/              # BullMQ factories
│   ├── ai-sdk/                    # OpenAI wrapper
│   ├── ui/                        # Shared UI components
│   └── common/                    # Constants + enums
│
├── docs/                          # Architecture docs
├── infrastructure/                # Docker, nginx, CI/CD
├── scripts/                       # Dev scripts
└── tools/                         # Dev tooling
```

## Working with the Monorepo

### Run a single app
```bash
pnpm --filter @aap/cod-verification-app-frontend dev
pnpm --filter @aap/cod-verification-app-backend dev
```

### Run all apps
```bash
pnpm dev
```

### Build a specific package
```bash
pnpm --filter @aap/shared-types build
```

### Add a dependency to an app
```bash
pnpm --filter @aap/cod-verification-app-frontend add some-package
```

### Add a shared package dependency
```bash
pnpm --filter @aap/cod-verification-app-frontend add @aap/shared-types
# In package.json: "@aap/shared-types": "workspace:*"
```

### Run database migrations
```bash
pnpm --filter @aap/database db:migrate
```

## Turborepo Caching

Turborepo caches build outputs. If a package hasn't changed, its build is skipped.

Force rebuild:
```bash
pnpm build --force
```

Clear cache:
```bash
pnpm clean
```

## Adding a New App

1. Create directory: `apps/new-app/`
2. Copy structure from an existing app
3. Update `turbo.json` if needed
4. Add to `pnpm-workspace.yaml` (already covered by `apps/*`)
5. Run `pnpm install` to link workspace packages

## Package Naming Convention

- Apps: `@aap/{app-id}`, `@aap/{app-id}-frontend`, `@aap/{app-id}-backend`
- Packages: `@aap/{package-name}`
