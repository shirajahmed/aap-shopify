# Shopify Rate Limit Strategy

## Shopify API Limits

### REST API
- 2 requests/second per store (leaky bucket)
- Bucket size: 40 requests
- `X-Shopify-Shop-Api-Call-Limit: 32/40` header shows current usage

### GraphQL Admin API
- 1000 cost points/second (restore rate)
- Max query cost: 1000 points
- `extensions.cost` in response shows actual cost

## Our Strategy

### 1. GraphQL Preferred Over REST
GraphQL allows fetching exactly what's needed in one request, reducing API calls.

### 2. Exponential Backoff on 429

```typescript
async function shopifyApiCall<T>(fn: () => Promise<T>, attempt = 0): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    if (isShopifyRateLimitError(err) && attempt < 5) {
      const delay = exponentialBackoff(attempt);
      await sleep(delay);
      return shopifyApiCall(fn, attempt + 1);
    }
    throw err;
  }
}
```

### 3. Queue-Based Bulk Operations

Never call Shopify API in a tight loop. Use BullMQ with concurrency limits:

```typescript
// Process max 2 Shopify API calls concurrently per worker
const worker = createWorker('shopify-api', processor, 2);
```

### 4. GraphQL Cost Budgeting

Check `extensions.cost.throttleStatus` before making expensive queries:

```graphql
{
  extensions {
    cost {
      requestedQueryCost
      actualQueryCost
      throttleStatus {
        maximumAvailable
        currentlyAvailable
        restoreRate
      }
    }
  }
}
```

### 5. Bulk Operations for Large Datasets

For operations on thousands of products/orders, use Shopify's Bulk Operations API:

```graphql
mutation {
  bulkOperationRunQuery(query: """
    { products { edges { node { id title } } } }
  """) {
    bulkOperation { id status }
    userErrors { field message }
  }
}
```

Poll for completion via `currentBulkOperation` query, then download results from the provided URL.

## Per-App Rate Limit Budgets

Each app should stay well within limits:
- Background jobs: max 1 req/sec
- User-triggered actions: max 2 req/sec
- Bulk operations: use Bulk Operations API
