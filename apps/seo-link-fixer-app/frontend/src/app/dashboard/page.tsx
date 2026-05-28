'use client';
import { AppProvider, Page, Card, Text } from '@shopify/polaris';
import enTranslations from '@shopify/polaris/locales/en.json';

// TODO: Implement SEO + Broken Link Fixer dashboard
export default function DashboardPage() {
  return (
    <AppProvider i18n={enTranslations}>
      <Page title="SEO + Broken Link Fixer">
        <Card>
          <Text as="p" variant="bodyMd">
            {/* TODO: Add dashboard content */}
            Dashboard coming soon.
          </Text>
        </Card>
      </Page>
    </AppProvider>
  );
}
