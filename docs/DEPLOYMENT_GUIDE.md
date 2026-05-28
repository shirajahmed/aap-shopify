# Deployment Guide

## Environments

| Environment | Purpose | URL Pattern |
|-------------|---------|-------------|
| Development | Local dev with ngrok | localhost:300X |
| Staging | Pre-production testing | staging.{app}.example.com |
| Production | Live merchants | {app}.example.com |

## Local Development

### Prerequisites
- Node.js >= 20
- pnpm >= 9
- Docker + Docker Compose
- ngrok (for Shopify webhook testing)

### Setup

```bash
# 1. Clone and install
git clone <repo>
cd aap-shopify
pnpm install

# 2. Start infrastructure
docker-compose up -d postgres redis

# 3. Run database migrations
pnpm --filter @aap/database db:migrate

# 4. Copy env files
cp .env.example .env
# Fill in SHOPIFY_API_KEY, SHOPIFY_API_SECRET for each app

# 5. Start ngrok (for webhooks)
ngrok http 3001  # For cod-verification-app

# 6. Update SHOPIFY_APP_URL in .env with ngrok URL

# 7. Start development
pnpm dev
```

## Docker Deployment

```bash
# Build all images
docker-compose -f infrastructure/docker/docker-compose.prod.yml build

# Deploy
docker-compose -f infrastructure/docker/docker-compose.prod.yml up -d
```

## Production Checklist

- [ ] All environment variables set (no defaults)
- [ ] DATABASE_URL points to production PostgreSQL
- [ ] REDIS_URL points to production Redis
- [ ] JWT_SECRET is a strong random string (32+ chars)
- [ ] SHOPIFY_API_SECRET is correct for each app
- [ ] SSL certificates configured in nginx
- [ ] Database migrations run
- [ ] Monitoring/alerting configured (Sentry, etc.)

## Low-Cost Deployment Options

### Option 1: Single VPS (0-1K merchants)
- 1x $20/mo VPS (4GB RAM, 2 CPU)
- All apps on one server via Docker Compose
- nginx as reverse proxy
- Managed PostgreSQL ($15/mo) + Redis ($10/mo)
- Total: ~$45/mo

### Option 2: Serverless (Lightweight Apps)
For `smart-announcement-bar-app`, `abandoned-cart-recovery-lite-app`, `image-alt-text-ai-app`:
- Deploy Next.js to Vercel (free tier)
- NestJS to Railway or Render ($5/mo)
- Shared PostgreSQL + Redis

### Option 3: Kubernetes (10K+ merchants)
- EKS/GKE cluster
- Horizontal pod autoscaling
- Managed RDS + ElastiCache
- Estimated: $200-500/mo depending on scale
