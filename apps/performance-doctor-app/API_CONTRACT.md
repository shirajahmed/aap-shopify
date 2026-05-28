# API Contract — Smart Theme/App Performance Doctor

## Base URL
`/api/v1`

## Authentication
All endpoints require a valid Shopify session token in the `Authorization: Bearer <token>` header.

## Endpoints

### Health
```
GET /health
Response: { status: "ok", version: "1.0.0" }
```

### App Status
```
GET /api/v1/status
Response: { installed: true, plan: "basic", merchantId: "..." }
```

### Webhooks
```
POST /webhooks/shopify
Headers: X-Shopify-Hmac-Sha256, X-Shopify-Topic, X-Shopify-Shop-Domain
Body: <raw webhook payload>
```

## Error Format
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable message"
  }
}
```

## Rate Limits
- 100 requests/minute per merchant
- 429 response with Retry-After header when exceeded

## TODO: Add app-specific endpoints
