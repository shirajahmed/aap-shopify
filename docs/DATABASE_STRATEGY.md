# Database Strategy

## Architecture

Single PostgreSQL instance shared across all apps. Each table includes `appId` for isolation.

## Schema Organization

- **Base schema** (`packages/database/prisma/schema.prisma`): Shared tables used by all apps
  - merchants, shopify_sessions, app_installations, plans, subscriptions, webhook_logs, jobs, audit_logs, ai_usage_records, notifications, api_usage_logs

- **App-specific schemas** (`apps/{app}/prisma/schema.prisma`): Tables specific to each app
  - Extend the base schema with app-specific models

## Connection Pooling

Use PgBouncer or Prisma Accelerate for connection pooling in production:
- Max connections per app: 10
- Pool mode: transaction (for serverless)

## Migrations

```bash
# Development
pnpm --filter @aap/database db:migrate

# Production (CI/CD)
pnpm --filter @aap/database db:migrate:prod
```

Never run `db:migrate` in production manually — use CI/CD pipeline.

## Indexing Strategy

All tables have indexes on:
- `merchantId` + `appId` (most common query pattern)
- `createdAt` (for time-range queries)
- Status fields (for filtering)
- Foreign keys

## Data Retention

| Table | Retention |
|-------|-----------|
| webhook_logs | 90 days |
| audit_logs | 1 year |
| api_usage_logs | 30 days |
| ai_usage_records | 1 year |
| jobs (completed) | 7 days |

## Scaling Path

1. **0-1K merchants**: Single PostgreSQL instance
2. **1K-10K merchants**: Read replicas for analytics queries
3. **10K+ merchants**: Shard by `merchantId` hash
4. **Future**: Consider TimescaleDB for time-series analytics data

## Backup Strategy

- Daily automated backups (managed PostgreSQL)
- Point-in-time recovery enabled
- Test restore quarterly
- Backup retention: 30 days
