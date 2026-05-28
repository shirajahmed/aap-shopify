import { shopifyApi, ApiVersion, LogSeverity } from '@shopify/shopify-api';
import { createAppLogger } from '@aap/logger';

const log = createAppLogger('shopify-sdk');

/**
 * Creates a configured Shopify API instance for a given app.
 *
 * Each app calls this with its own API key/secret and scopes.
 * The instance handles OAuth, session management, and API calls.
 *
 * Shopify compliance notes:
 * - Uses latest stable API version
 * - Enables future flags for forward compatibility
 * - Logs at appropriate severity for audit trails
 */
export function createShopifyApp(config: {
  apiKey: string;
  apiSecretKey: string;
  scopes: string[];
  hostName: string;
  appUrl: string;
}) {
  return shopifyApi({
    apiKey: config.apiKey,
    apiSecretKey: config.apiSecretKey,
    scopes: config.scopes,
    hostName: config.hostName,
    apiVersion: ApiVersion.January25,
    isEmbeddedApp: true,
    logger: {
      level: LogSeverity.Info,
      log: async (severity, message) => {
        if (severity >= LogSeverity.Warning) {
          log.warn({ severity }, message);
        } else {
          log.debug({ severity }, message);
        }
      },
    },
    // Future flags — enable as Shopify releases them
    future: {
      unstable_newEmbeddedAuthStrategy: true,
    },
  });
}

export type ShopifyApp = ReturnType<typeof createShopifyApp>;

// Re-export commonly used Shopify types
export { ApiVersion, LogSeverity } from '@shopify/shopify-api';
