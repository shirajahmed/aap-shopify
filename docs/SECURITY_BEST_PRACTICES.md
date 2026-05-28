# Security Best Practices

## Authentication

- Shopify session tokens verified on every request (not cached server-side)
- JWT secrets: minimum 32 characters, randomly generated
- Tokens expire: session tokens 60s, JWTs 1h
- No API keys in client-side code

## Secrets Management

- All secrets in environment variables
- Never commit `.env` files
- Use a secrets manager in production (AWS Secrets Manager, Doppler, etc.)
- Rotate secrets quarterly

## Input Validation

- All inputs validated with Zod schemas before processing
- Validate shop domain format before OAuth
- Validate webhook HMAC before processing payload
- Sanitize all user-provided strings

## Database Security

- Prisma parameterized queries (no raw SQL with user input)
- Database user has minimum required permissions
- Database not exposed to public internet
- TLS for all database connections

## HTTP Security Headers

Set via nginx for all apps:

```nginx
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
# CSP allows Shopify embedding
add_header Content-Security-Policy "frame-ancestors https://*.myshopify.com https://admin.shopify.com;" always;
```

## Access Token Security

- Shopify access tokens encrypted at rest (AES-256-GCM)
- Tokens never logged (pino redact config)
- Tokens never returned in API responses
- Tokens invalidated on uninstall

## Rate Limiting

- 100 requests/minute per merchant per app
- 429 response with `Retry-After` header
- Implemented at nginx level + application level

## Dependency Security

- `pnpm audit` run in CI/CD
- Dependabot enabled for security updates
- Pin exact versions in production

## Incident Response

1. Detect: Sentry alerts + CloudWatch alarms
2. Contain: Revoke affected tokens, disable affected merchants
3. Investigate: Audit logs + application logs
4. Remediate: Fix vulnerability, rotate secrets
5. Communicate: Notify affected merchants per privacy policy
