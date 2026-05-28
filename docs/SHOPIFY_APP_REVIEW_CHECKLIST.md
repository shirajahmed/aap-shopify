# Shopify App Review Checklist

Use this checklist before submitting any app for App Store review.

## ✅ Technical Requirements

### OAuth & Authentication
- [ ] OAuth flow completes without errors
- [ ] State parameter validated (CSRF protection)
- [ ] HMAC validated on OAuth callback
- [ ] Session tokens used for embedded app auth (not cookies)
- [ ] Offline tokens stored securely (encrypted)

### Embedded App
- [ ] App loads correctly inside Shopify Admin iframe
- [ ] App Bridge initialized correctly
- [ ] No `X-Frame-Options: DENY` header (would break embedding)
- [ ] CSP `frame-ancestors` set to Shopify domains only
- [ ] No redirect loops on load
- [ ] App works on mobile (responsive Polaris UI)

### Webhooks
- [ ] `app/uninstalled` webhook registered and handled
- [ ] `customers/redact` webhook registered and handled
- [ ] `shop/redact` webhook registered and handled
- [ ] `customers/data_request` webhook registered and handled
- [ ] All webhooks return 200 within 5 seconds
- [ ] HMAC validated on all webhooks

### Billing
- [ ] Uses Shopify Billing API (not external processors)
- [ ] Test mode works correctly
- [ ] Trial period configured
- [ ] Subscription status synced correctly
- [ ] App gracefully handles FROZEN/CANCELLED subscriptions

### Data & Privacy
- [ ] Privacy policy URL set in Partner Dashboard
- [ ] No unnecessary scopes requested
- [ ] Customer PII handled per GDPR requirements
- [ ] Data deletion implemented for uninstall/redact webhooks
- [ ] No PII in logs

### Performance
- [ ] App loads in < 3 seconds
- [ ] No console errors in browser
- [ ] No broken API calls on load
- [ ] Handles Shopify API rate limits gracefully

## ✅ App Listing Requirements

- [ ] App name follows Shopify naming guidelines
- [ ] App description is accurate and complete
- [ ] Screenshots show actual app functionality
- [ ] App icon meets size/format requirements (1024x1024 PNG)
- [ ] Support email configured
- [ ] Privacy policy URL live and accessible
- [ ] App category correctly set

## ✅ Common Rejection Reasons (Avoid These)

- ❌ Missing GDPR webhooks
- ❌ App crashes on install
- ❌ Billing not using Shopify Billing API
- ❌ Requesting unnecessary scopes
- ❌ App doesn't work in embedded mode
- ❌ No privacy policy
- ❌ Broken links in app listing
- ❌ App doesn't handle uninstall gracefully
- ❌ Console errors visible to reviewers
- ❌ App requires external account creation before showing value
