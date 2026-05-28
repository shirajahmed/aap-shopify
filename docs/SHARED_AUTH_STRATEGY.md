# Shared Auth Strategy

## Overview

Authentication across all 12 apps uses a unified strategy:

1. **Shopify OAuth** — for app installation and merchant identity
2. **Shopify Session Tokens** — for embedded app API calls (App Bridge)
3. **JWT** — for internal service-to-service calls (frontend → backend)

## Flow

```
Embedded App (browser)
  → App Bridge generates session token (60s TTL)
  → Frontend sends: Authorization: Bearer {session_token}
  → Backend verifies session token via @aap/auth
  → Backend extracts shop domain
  → Backend looks up offline access token for shop
  → Backend makes Shopify API calls with offline token
```

## Session Token Verification (NestJS Guard)

```typescript
@Injectable()
export class ShopifyAuthGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest();
    const token = req.headers.authorization?.replace('Bearer ', '');
    if (!token) return false;
    try {
      const { shop } = await verifyShopifySessionToken(
        token,
        process.env.SHOPIFY_API_KEY,
        process.env.SHOPIFY_API_SECRET,
      );
      req.shop = shop;
      return true;
    } catch {
      return false;
    }
  }
}
```

## Internal JWT (Service-to-Service)

For calls between Next.js frontend and NestJS backend that don't go through Shopify:

```typescript
// Sign a short-lived JWT with merchant context
const token = await signJwt({ merchantId, shop, appId }, '5m');
```

## Token Storage

- Shopify offline tokens: `shopify_sessions` table (encrypted)
- JWTs: stateless (not stored)
- Session tokens: not stored (verified on each request)
