import { createAppLogger } from '@aap/logger';
import type { ShopifyBillingPlan } from '@aap/shared-types';

const log = createAppLogger('shopify-billing');

// ─── GraphQL Mutations ────────────────────────────────────────────────────────

export const CREATE_RECURRING_CHARGE_MUTATION = /* GraphQL */ `
  mutation appSubscriptionCreate($name: String!, $lineItems: [AppSubscriptionLineItemInput!]!, $returnUrl: URL!, $trialDays: Int, $test: Boolean) {
    appSubscriptionCreate(name: $name, lineItems: $lineItems, returnUrl: $returnUrl, trialDays: $trialDays, test: $test) {
      appSubscription { id status }
      confirmationUrl
      userErrors { field message }
    }
  }
`;

export const CANCEL_SUBSCRIPTION_MUTATION = /* GraphQL */ `
  mutation appSubscriptionCancel($id: ID!) {
    appSubscriptionCancel(id: $id) {
      appSubscription { id status }
      userErrors { field message }
    }
  }
`;

export const CREATE_USAGE_RECORD_MUTATION = /* GraphQL */ `
  mutation appUsageRecordCreate($subscriptionLineItemId: ID!, $price: MoneyInput!, $description: String!) {
    appUsageRecordCreate(subscriptionLineItemId: $subscriptionLineItemId, price: $price, description: $description) {
      appUsageRecord { id }
      userErrors { field message }
    }
  }
`;

// ─── Billing Helpers ──────────────────────────────────────────────────────────

/**
 * Builds the lineItems input for appSubscriptionCreate.
 * Shopify compliance: price must be in merchant's currency, interval must be
 * EVERY_30_DAYS or ANNUAL. Test mode must be used in development.
 */
export function buildSubscriptionLineItems(plan: ShopifyBillingPlan) {
  return [
    {
      plan: {
        appRecurringPricingDetails: {
          price: { amount: plan.amount, currencyCode: plan.currencyCode },
          interval: plan.interval,
        },
      },
    },
  ];
}

/**
 * Determines if billing should run in test mode.
 * Test charges are free and don't require merchant approval in dev.
 */
export function isTestMode(): boolean {
  return process.env['NODE_ENV'] !== 'production';
}

log.debug('shopify-billing package loaded');

export type { ShopifyBillingPlan };
