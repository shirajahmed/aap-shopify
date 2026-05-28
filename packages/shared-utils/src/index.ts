import crypto from 'crypto';

// ─── HMAC Validation ──────────────────────────────────────────────────────────

/**
 * Validates Shopify webhook HMAC signature.
 * MUST be used on every incoming webhook — required for App Store compliance.
 */
export function validateShopifyHmac(
  rawBody: string | Buffer,
  hmacHeader: string,
  secret: string,
): boolean {
  const digest = crypto
    .createHmac('sha256', secret)
    .update(rawBody)
    .digest('base64');
  return crypto.timingSafeEqual(Buffer.from(digest), Buffer.from(hmacHeader));
}

// ─── Shop Domain Validation ───────────────────────────────────────────────────

/** Validates that a shop domain matches Shopify's *.myshopify.com pattern. */
export function isValidShopDomain(shop: string): boolean {
  return /^[a-zA-Z0-9][a-zA-Z0-9-]*\.myshopify\.com$/.test(shop);
}

// ─── Retry / Backoff ──────────────────────────────────────────────────────────

/** Exponential backoff delay in ms. Used for webhook retries and API calls. */
export function exponentialBackoff(attempt: number, baseMs = 1000, maxMs = 30_000): number {
  return Math.min(baseMs * 2 ** attempt + Math.random() * 100, maxMs);
}

// ─── Pagination ───────────────────────────────────────────────────────────────

export function buildPaginationMeta(total: number, page: number, limit: number) {
  return {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
    hasNextPage: page * limit < total,
    hasPrevPage: page > 1,
  };
}

// ─── Date Helpers ─────────────────────────────────────────────────────────────

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function isExpired(date: Date): boolean {
  return date < new Date();
}

// ─── String Helpers ───────────────────────────────────────────────────────────

export function slugify(str: string): string {
  return str.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
}

export function truncate(str: string, maxLength: number): string {
  return str.length > maxLength ? `${str.slice(0, maxLength)}…` : str;
}

// ─── Error Helpers ────────────────────────────────────────────────────────────

export function isShopifyRateLimitError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'status' in error &&
    (error as { status: number }).status === 429
  );
}

export function extractShopifyRetryAfter(headers: Record<string, string>): number {
  const retryAfter = headers['retry-after'] ?? headers['x-shopify-shop-api-call-limit'];
  return retryAfter ? parseInt(retryAfter, 10) * 1000 : 2000;
}
