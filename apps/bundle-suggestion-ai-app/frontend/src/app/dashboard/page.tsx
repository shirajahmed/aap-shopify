'use client';
import { AppProvider, Page, Card, Text } from '@shopify/polaris';
import enTranslations from '@shopify/polaris/locales/en.json';

// TODO: Implement Simple Bundle Suggestion AI dashboard
export default function DashboardPage() {
  return (
    <AppProvider i18n={enTranslations}>
      <Page title="Simple Bundle Suggestion AI">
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
