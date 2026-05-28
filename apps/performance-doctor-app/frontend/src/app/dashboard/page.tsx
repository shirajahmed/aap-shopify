'use client';
import { AppProvider, Page, Card, Text } from '@shopify/polaris';
import enTranslations from '@shopify/polaris/locales/en.json';

// TODO: Implement Smart Theme/App Performance Doctor dashboard
export default function DashboardPage() {
  return (
    <AppProvider i18n={enTranslations}>
      <Page title="Smart Theme/App Performance Doctor">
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
