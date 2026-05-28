# AAP Shopify Apps Ecosystem

A production-grade Turborepo monorepo housing **12 Shopify apps** with shared infrastructure, packages, and documentation.

## Apps

| App | Description |
|-----|-------------|
| `cod-verification-app` | Smart COD Verification |
| `seo-link-fixer-app` | SEO + Broken Link Fixer |
| `auto-tagging-app` | Auto Tagging & Store Organization |
| `returns-insights-app` | Returns & Refund Insights |
| `bundle-suggestion-ai-app` | Simple Bundle Suggestion AI |
| `profit-leak-detector-app` | AI Profit Leak Detector |
| `whatsapp-commerce-app` | WhatsApp Commerce Automation |
| `inventory-prediction-app` | Inventory Prediction AI |
| `performance-doctor-app` | Theme/App Performance Doctor |
| `smart-announcement-bar-app` | Dynamic Announcement Bars |
| `abandoned-cart-recovery-lite-app` | Lightweight Cart Recovery |
| `image-alt-text-ai-app` | AI Image ALT Text Optimizer |

## Quick Start

```bash
# Install dependencies
pnpm install

# Start all apps in dev mode
pnpm dev

# Build all apps
pnpm build

# Run linting
pnpm lint

# Run tests
pnpm test
```

## Structure

```
aap-shopify/
├── apps/                    # 12 Shopify apps
├── packages/                # Shared packages
├── docs/                    # Architecture & compliance docs
├── infrastructure/          # Docker, nginx, CI/CD
├── scripts/                 # Utility scripts
└── tools/                   # Dev tooling
```

## Documentation

See [`/docs`](./docs/) for full architecture, compliance, and deployment guides.

## Requirements

- Node.js >= 20
- pnpm >= 9
- Docker & Docker Compose
- PostgreSQL 16
- Redis 7
