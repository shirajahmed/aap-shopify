# Security — Smart Theme/App Performance Doctor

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
