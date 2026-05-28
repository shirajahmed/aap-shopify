import { shopifyApi, ApiVersion, DeliveryMethod } from '@shopify/shopify-api';
import { PrismaSessionStorage } from '@shopify/shopify-app-session-storage-prisma';
import { prisma } from './db';

// Validate required env vars at startup
const apiKey = process.env.SHOPIFY_API_KEY!;
const apiSecretKey = process.env.SHOPIFY_API_SECRET!;
const appUrl = process.env.SHOPIFY_APP_URL!;

if (!apiKey || !apiSecretKey || !appUrl) {
  throw new Error('Missing required Shopify env vars: SHOPIFY_API_KEY, SHOPIFY_API_SECRET, SHOPIFY_APP_URL');
}

export const shopify = shopifyApi({
  apiKey,
  apiSecretKey,
  scopes: ['read_products', 'write_products'],
  hostName: appUrl.replace(/^https?:\/\//, ''),
  apiVersion: ApiVersion.January25,
  isEmbeddedApp: true,
  sessionStorage: new PrismaSessionStorage(prisma),
  future: { unstable_newEmbeddedAuthStrategy: true },
});

// Mandatory webhooks — registered on every install
export const WEBHOOK_HANDLERS = {
  APP_UNINSTALLED: {
    deliveryMethod: DeliveryMethod.Http,
    callbackUrl: '/api/webhooks',
  },
  CUSTOMERS_DATA_REQUEST: {
    deliveryMethod: DeliveryMethod.Http,
    callbackUrl: '/api/webhooks',
  },
  CUSTOMERS_REDACT: {
    deliveryMethod: DeliveryMethod.Http,
    callbackUrl: '/api/webhooks',
  },
  SHOP_REDACT: {
    deliveryMethod: DeliveryMethod.Http,
    callbackUrl: '/api/webhooks',
  },
} as const;
