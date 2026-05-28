# Shopify Compliance — Smart Theme/App Performance Doctor

## App Store Requirements

### ✅ OAuth
- Uses @shopify/shopify-api for OAuth flow
- Offline tokens stored encrypted in database
- Online tokens used for embedded app session auth
- State parameter validated to prevent CSRF

### ✅ Embedded App
- App Bridge 4.x integrated
- Session token authentication (not cookies)
- Polaris UI components used throughout
- Proper frame-ancestors CSP headers set

### ✅ GDPR Webhooks (MANDATORY)
All three GDPR webhooks are registered and handled:
- `customers/redact` — Queues customer PII deletion
- `shop/redact` — Queues all shop data deletion (30 days post-uninstall)
- `customers/data_request` — Queues data export

### ✅ App Uninstall
- `app/uninstalled` webhook registered
- Sessions invalidated immediately
- Subscription cancelled
- Data retention policy applied

### ✅ Webhook Security
- HMAC validation on every webhook (using @aap/shopify-webhooks)
- Raw body preserved for HMAC calculation
- 200 response within 5 seconds (async processing via queue)

### ✅ Billing
- Uses Shopify Billing API (not external payment processors)
- Test mode in development
- Proper trial period handling
- Subscription status synced via webhooks

### ✅ Data Privacy
- No customer PII stored beyond what's necessary
- Access tokens encrypted at rest
- Audit logs for all data access
- Data deletion on uninstall

### ✅ API Usage
- GraphQL preferred over REST
- Rate limits respected (leaky bucket algorithm)
- Retry with exponential backoff on 429
- API version pinned to 2026-01

## App Review Checklist
- [ ] App loads correctly in Shopify Admin
- [ ] OAuth flow completes without errors
- [ ] All GDPR webhooks respond 200
- [ ] App uninstall cleans up data
- [ ] Billing flow works end-to-end
- [ ] No console errors in embedded app
- [ ] Privacy policy URL set
- [ ] App listing complete
