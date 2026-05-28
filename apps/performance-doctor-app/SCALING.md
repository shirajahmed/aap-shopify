# Scaling Strategy — Smart Theme/App Performance Doctor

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
