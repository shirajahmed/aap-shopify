# Shopify OAuth Flow

## Overview

All 12 apps use the standard Shopify OAuth 2.0 flow via `@shopify/shopify-api`. This document explains the complete flow from installation to authenticated API calls.

## Installation Flow

```
Merchant clicks "Install" on App Store
         │
         ▼
GET /auth?shop=merchant.myshopify.com
         │
         ▼
Validate shop domain (*.myshopify.com pattern)
Generate state nonce (CSRF protection)
Store state in session
         │
         ▼
Redirect to Shopify OAuth consent screen:
https://{shop}/admin/oauth/authorize
  ?client_id={API_KEY}
  &scope={SCOPES}
  &redirect_uri={APP_URL}/auth/callback
  &state={NONCE}
         │
Merchant approves
         │
         ▼
GET /auth/callback?code=...&hmac=...&shop=...&state=...
         │
         ▼
1. Validate HMAC (prevents tampering)
2. Validate state matches stored nonce (CSRF)
3. Validate shop domain
4. Exchange code for access token (POST to Shopify)
5. Store offline access token in DB (encrypted)
6. Register mandatory webhooks (GDPR + app/uninstalled)
7. Create/update Merchant record
8. Redirect to app dashboard
```

## Session Types

### Offline Sessions (per-shop)
- Long-lived access token
- Used for background jobs, webhooks, scheduled tasks
- Stored in `shopify_sessions` table with `isOnline = false`
- Never expires (until app uninstalled)

### Online Sessions (per-user)
- Short-lived, tied to specific merchant user
- Used for embedded app UI interactions
- Stored with `isOnline = true`, has `expires` timestamp
- Refreshed via App Bridge session tokens

## Embedded App Auth (Session Tokens)

After installation, the embedded app uses App Bridge session tokens instead of cookies:

```
Shopify Admin loads app in iframe
         │
         ▼
App Bridge generates session token (JWT signed by Shopify)
         │
         ▼
Frontend sends: Authorization: Bearer {session_token}
         │
         ▼
Backend verifies token:
1. Decode JWT header
2. Verify signature using SHOPIFY_API_SECRET
3. Check iss (issuer) matches shop
4. Check aud (audience) matches API key
5. Check exp (not expired — tokens expire in 60s)
         │
         ▼
Extract shop domain from token
Look up offline session for shop
Use offline access token for Shopify API calls
```

## Required Scopes

Each app declares its minimum required scopes. Never request more than needed (App Store policy).

## Webhook Registration on Install

After OAuth, immediately register:
1. `app/uninstalled` — cleanup on uninstall
2. `customers/redact` — GDPR mandatory
3. `shop/redact` — GDPR mandatory
4. `customers/data_request` — GDPR mandatory
5. App-specific webhooks (orders, products, etc.)

## Uninstall Flow

```
Merchant uninstalls app
         │
         ▼
Shopify sends POST /webhooks with topic: app/uninstalled
         │
         ▼
1. Validate HMAC
2. Return 200 immediately
3. Queue async cleanup:
   - Invalidate all sessions for shop
   - Mark AppInstallation as inactive
   - Cancel active subscription
   - Schedule data deletion (per privacy policy)
   - Log to audit trail
```
