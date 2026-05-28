# Scaling Strategy

## Phase 1: Launch (0-500 merchants)

**Infrastructure**: Single VPS ($20-40/mo)
- Docker Compose on one server
- All 12 apps running (only active ones consuming resources)
- Managed PostgreSQL + Redis

**Focus**: Correctness, reliability, App Store approval

## Phase 2: Growth (500-5K merchants)

**Infrastructure**: 2-3 VPS + managed services
- Separate DB server
- Redis Cluster for queue reliability
- CDN for static assets (Cloudflare free tier)
- Basic monitoring (Sentry, UptimeRobot)

**App changes**:
- Add database connection pooling (PgBouncer)
- Add Redis caching for frequently-read data
- Optimize slow queries (add indexes)

## Phase 3: Scale (5K-50K merchants)

**Infrastructure**: Container orchestration
- Kubernetes (EKS/GKE) or Docker Swarm
- Horizontal pod autoscaling
- PostgreSQL read replicas
- Redis Cluster
- Load balancer with health checks

**App changes**:
- Extract heavy workloads to dedicated microservices
- Add database read replicas for analytics queries
- Implement multi-level caching (Redis + in-memory)

## Phase 4: Enterprise (50K+ merchants)

**Infrastructure**: Full cloud-native
- Multi-region deployment
- Database sharding by merchant
- Global CDN
- Dedicated AI inference infrastructure

## Lightweight Apps (Serverless-Ready)

These 3 apps can run serverless from day 1:
- `smart-announcement-bar-app` — Vercel Edge Functions
- `abandoned-cart-recovery-lite-app` — Vercel + Upstash Redis
- `image-alt-text-ai-app` — Vercel + OpenAI

Cost at 1K merchants: ~$0-20/mo (vs $40+ for VPS)

## Performance Targets

| Metric | Target | Measurement |
|--------|--------|-------------|
| API p95 latency | < 200ms | Datadog APM |
| Dashboard load | < 2s | Lighthouse |
| Webhook processing | < 5s | Queue metrics |
| Uptime | 99.9% | UptimeRobot |
| Error rate | < 0.1% | Sentry |

## Cost Optimization

1. **AI costs**: Use gpt-4o-mini where possible, cache responses
2. **Database**: Use connection pooling, optimize queries
3. **Redis**: Set TTLs on all cached keys
4. **Logs**: Sample debug logs in production (not 100%)
5. **Images**: Use Shopify CDN, don't proxy images through our servers
