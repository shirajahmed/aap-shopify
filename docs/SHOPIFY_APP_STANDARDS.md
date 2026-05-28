# Shopify App Standards

## Embedded App Requirements

All apps MUST be embedded apps using App Bridge 4.x.

### App Bridge Setup

```tsx
// In Next.js app layout
import { AppProvider } from '@shopify/app-bridge-react';

export default function Layout({ children, params }) {
  return (
    <AppProvider
      config={{
        apiKey: process.env.NEXT_PUBLIC_SHOPIFY_API_KEY,
        host: params.host, // base64-encoded host from URL
      }}
    >
      {children}
    </AppProvider>
  );
}
```

### Session Token Auth

```typescript
// Get session token from App Bridge
import { useAppBridge } from '@shopify/app-bridge-react';

function useAuthenticatedFetch() {
  const app = useAppBridge();
  return async (url: string, options?: RequestInit) => {
    const token = await app.idToken();
    return fetch(url, {
      ...options,
      headers: { ...options?.headers, Authorization: `Bearer ${token}` },
    });
  };
}
```

## Polaris Standards

- Use Polaris components for all UI elements
- Follow Polaris design guidelines
- Use Polaris tokens for colors/spacing (not custom CSS)
- Test with Polaris accessibility checker

## GraphQL Best Practices

### Always Use Fragments for Reusable Fields

```graphql
fragment ProductFields on Product {
  id
  title
  handle
  status
}
```

### Request Only Needed Fields

```graphql
# ✅ Good — only what's needed
query { product(id: $id) { id title } }

# ❌ Bad — over-fetching
query { product(id: $id) { id title description body variants { edges { node { id price } } } } }
```

### Use Cursor-Based Pagination

```graphql
query GetProducts($cursor: String) {
  products(first: 50, after: $cursor) {
    edges { node { id title } cursor }
    pageInfo { hasNextPage endCursor }
  }
}
```

## Error Handling Standards

All API responses use the standard format from `@aap/shared-types`:

```typescript
// Success
{ success: true, data: {...} }

// Error
{ success: false, error: { code: 'NOT_FOUND', message: 'Resource not found' } }
```

HTTP status codes:
- 200: Success
- 400: Validation error
- 401: Unauthorized (invalid/expired session token)
- 403: Forbidden (insufficient plan)
- 404: Not found
- 429: Rate limited
- 500: Internal server error
