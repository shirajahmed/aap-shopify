// ─── Shopify Core Types ───────────────────────────────────────────────────────

export interface ShopifySession {
  id: string;
  shop: string;
  state: string;
  isOnline: boolean;
  scope?: string;
  expires?: Date;
  accessToken?: string;
  userId?: bigint;
  firstName?: string;
  lastName?: string;
  email?: string;
  accountOwner?: boolean;
  locale?: string;
  collaborator?: boolean;
  emailVerified?: boolean;
}

export interface ShopifyWebhookPayload {
  topic: string;
  shop: string;
  body: Record<string, unknown>;
  hmac: string;
  timestamp: string;
}

export interface ShopifyBillingPlan {
  name: string;
  amount: number;
  currencyCode: string;
  interval: 'EVERY_30_DAYS' | 'ANNUAL';
  trialDays?: number;
  usageCapped?: boolean;
  cappedAmount?: number;
}

// ─── Merchant Types ───────────────────────────────────────────────────────────

export interface Merchant {
  id: string;
  shopDomain: string;
  email: string;
  name: string;
  plan: string;
  currency: string;
  timezone: string;
  installedAt: Date;
  uninstalledAt?: Date;
  isActive: boolean;
}

export interface AppInstallation {
  id: string;
  merchantId: string;
  appId: string;
  accessToken: string;
  scope: string;
  installedAt: Date;
  updatedAt: Date;
}

// ─── Subscription Types ───────────────────────────────────────────────────────

export type SubscriptionStatus =
  | 'PENDING'
  | 'ACTIVE'
  | 'DECLINED'
  | 'EXPIRED'
  | 'FROZEN'
  | 'CANCELLED';

export interface Subscription {
  id: string;
  merchantId: string;
  appId: string;
  planId: string;
  shopifyChargeId: string;
  status: SubscriptionStatus;
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  trialEndsAt?: Date;
  cancelledAt?: Date;
}

// ─── Webhook Types ────────────────────────────────────────────────────────────

export type WebhookTopic =
  | 'app/uninstalled'
  | 'shop/redact'
  | 'customers/redact'
  | 'customers/data_request'
  | 'orders/create'
  | 'orders/updated'
  | 'orders/cancelled'
  | 'products/create'
  | 'products/update'
  | 'products/delete'
  | 'carts/create'
  | 'carts/update'
  | 'checkouts/create'
  | 'checkouts/update'
  | 'inventory_levels/update'
  | 'refunds/create';

export interface WebhookLog {
  id: string;
  merchantId: string;
  topic: WebhookTopic;
  shopifyDeliveryId: string;
  status: 'PENDING' | 'PROCESSING' | 'SUCCESS' | 'FAILED' | 'RETRYING';
  attempts: number;
  lastAttemptAt?: Date;
  processedAt?: Date;
  errorMessage?: string;
  payload: Record<string, unknown>;
}

// ─── API Response Types ───────────────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: unknown;
  };
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    cursor?: string;
  };
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  meta: {
    page: number;
    limit: number;
    total: number;
    hasNextPage: boolean;
    cursor?: string;
  };
}

// ─── Job / Queue Types ────────────────────────────────────────────────────────

export interface JobPayload<T = unknown> {
  jobId: string;
  merchantId: string;
  appId: string;
  data: T;
  createdAt: Date;
  retryCount?: number;
}

// ─── Audit Log Types ──────────────────────────────────────────────────────────

export interface AuditLog {
  id: string;
  merchantId: string;
  appId: string;
  action: string;
  actor: string;
  resource: string;
  resourceId: string;
  before?: Record<string, unknown>;
  after?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
  createdAt: Date;
}

// ─── AI Types ─────────────────────────────────────────────────────────────────

export interface AiUsageRecord {
  id: string;
  merchantId: string;
  appId: string;
  model: string;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  costUsd: number;
  feature: string;
  createdAt: Date;
}
