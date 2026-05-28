// ─── App Registry ─────────────────────────────────────────────────────────────

export const APP_IDS = {
  COD_VERIFICATION: 'cod-verification-app',
  SEO_LINK_FIXER: 'seo-link-fixer-app',
  AUTO_TAGGING: 'auto-tagging-app',
  RETURNS_INSIGHTS: 'returns-insights-app',
  BUNDLE_SUGGESTION_AI: 'bundle-suggestion-ai-app',
  PROFIT_LEAK_DETECTOR: 'profit-leak-detector-app',
  WHATSAPP_COMMERCE: 'whatsapp-commerce-app',
  INVENTORY_PREDICTION: 'inventory-prediction-app',
  PERFORMANCE_DOCTOR: 'performance-doctor-app',
  SMART_ANNOUNCEMENT_BAR: 'smart-announcement-bar-app',
  ABANDONED_CART_RECOVERY: 'abandoned-cart-recovery-lite-app',
  IMAGE_ALT_TEXT_AI: 'image-alt-text-ai-app',
} as const;

export type AppId = (typeof APP_IDS)[keyof typeof APP_IDS];

// ─── Shopify API ──────────────────────────────────────────────────────────────

export const SHOPIFY_API_VERSION = '2025-01';

export const SHOPIFY_RATE_LIMIT = {
  REST_CALLS_PER_SECOND: 2,
  GRAPHQL_COST_PER_SECOND: 50,
  GRAPHQL_MAX_COST: 1000,
} as const;

// ─── Webhook ──────────────────────────────────────────────────────────────────

export const WEBHOOK_MAX_RETRIES = 5;
export const WEBHOOK_RESPONSE_TIMEOUT_MS = 5000; // Shopify requires 200 within 5s

// ─── Billing ─────────────────────────────────────────────────────────────────

export const DEFAULT_TRIAL_DAYS = 7;

// ─── Pagination ───────────────────────────────────────────────────────────────

export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;
