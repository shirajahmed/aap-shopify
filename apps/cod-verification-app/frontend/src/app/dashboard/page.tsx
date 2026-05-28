'use client';

import { AppProvider, Page, Card, Text, Banner } from '@shopify/polaris';
import enTranslations from '@shopify/polaris/locales/en.json';

/**
 * Dashboard page — rendered inside Shopify Admin via App Bridge.
 * Uses Polaris components for App Store compliance.
 *
 * TODO: Add actual COD verification dashboard content
 */
export default function DashboardPage() {
  return (
    <AppProvider i18n={enTranslations}>
      <Page title="Smart COD Verification">
        <Banner title="Welcome to Smart COD Verification" tone="info">
          <p>Reduce COD fraud and failed deliveries with smart verification.</p>
        </Banner>
        <Card>
          <Text as="p" variant="bodyMd">
            {/* TODO: Add dashboard metrics, charts, and controls */}
            Dashboard coming soon. Configure your COD verification rules below.
          </Text>
        </Card>
      </Page>
    </AppProvider>
  );
}
