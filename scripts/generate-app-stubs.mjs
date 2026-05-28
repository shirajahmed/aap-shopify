#!/usr/bin/env node
// generate-app-stubs.mjs — Generates backend/frontend stubs for all apps

import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';

const APPS = [
  { id: 'seo-link-fixer-app', title: 'SEO + Broken Link Fixer', port: 3002, module: 'Seo' },
  { id: 'auto-tagging-app', title: 'Auto Tagging & Store Organization', port: 3003, module: 'AutoTagging' },
  { id: 'returns-insights-app', title: 'Returns & Refund Insights', port: 3004, module: 'Returns' },
  { id: 'bundle-suggestion-ai-app', title: 'Simple Bundle Suggestion AI', port: 3005, module: 'Bundle' },
  { id: 'profit-leak-detector-app', title: 'AI Profit Leak Detector', port: 3006, module: 'ProfitLeak' },
  { id: 'whatsapp-commerce-app', title: 'WhatsApp Commerce Automation', port: 3007, module: 'Whatsapp' },
  { id: 'inventory-prediction-app', title: 'Inventory Prediction AI', port: 3008, module: 'Inventory' },
  { id: 'performance-doctor-app', title: 'Smart Theme/App Performance Doctor', port: 3009, module: 'Performance' },
  { id: 'smart-announcement-bar-app', title: 'Dynamic Announcement Bars', port: 3010, module: 'AnnouncementBar' },
  { id: 'abandoned-cart-recovery-lite-app', title: 'Lightweight Cart Recovery', port: 3011, module: 'CartRecovery' },
  { id: 'image-alt-text-ai-app', title: 'AI Image ALT Text Optimizer', port: 3012, module: 'ImageAlt' },
];

for (const app of APPS) {
  const backendSrc = join('apps', app.id, 'backend', 'src');
  const frontendSrc = join('apps', app.id, 'frontend', 'src');
  const mod = app.module.toLowerCase();

  // Ensure dirs exist
  mkdirSync(join(backendSrc, 'modules', mod), { recursive: true });
  mkdirSync(join(frontendSrc, 'app', 'api', 'webhooks'), { recursive: true });
  mkdirSync(join(frontendSrc, 'app', 'dashboard'), { recursive: true });

  // Backend main.ts
  writeFileSync(join(backendSrc, 'main.ts'), `import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { createAppLogger } from '@aap/logger';

const log = createAppLogger('${app.id}-backend');

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  app.setGlobalPrefix('api/v1');
  const port = process.env['PORT'] ?? ${app.port + 100};
  await app.listen(port);
  log.info({ port }, '${app.title} backend started');
}

void bootstrap();
`);

  // Backend app.module.ts
  writeFileSync(join(backendSrc, 'app.module.ts'), `import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ${app.module}Module } from './modules/${mod}/${mod}.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ${app.module}Module,
    // TODO: Add WebhooksModule, BillingModule
  ],
})
export class AppModule {}
`);

  // Module stub
  writeFileSync(join(backendSrc, 'modules', mod, `${mod}.module.ts`), `import { Module } from '@nestjs/common';
import { ${app.module}Controller } from './${mod}.controller';
import { ${app.module}Service } from './${mod}.service';

@Module({
  controllers: [${app.module}Controller],
  providers: [${app.module}Service],
  exports: [${app.module}Service],
})
export class ${app.module}Module {}
`);

  // Controller stub
  writeFileSync(join(backendSrc, 'modules', mod, `${mod}.controller.ts`), `import { Controller, Get } from '@nestjs/common';
import { ${app.module}Service } from './${mod}.service';

// TODO: Add Shopify session token auth guard
@Controller('${mod}')
export class ${app.module}Controller {
  constructor(private readonly service: ${app.module}Service) {}

  @Get('status')
  getStatus() {
    // TODO: Implement
    return { status: 'ok' };
  }
}
`);

  // Service stub
  writeFileSync(join(backendSrc, 'modules', mod, `${mod}.service.ts`), `import { Injectable } from '@nestjs/common';

/**
 * ${app.title} — core business logic.
 * TODO: Implement service methods
 */
@Injectable()
export class ${app.module}Service {
  // TODO: Inject repositories, AI SDK, queue system as needed
}
`);

  // Frontend layout
  writeFileSync(join(frontendSrc, 'app', 'layout.tsx'), `import type { Metadata } from 'next';
import '@shopify/polaris/build/esm/styles.css';

export const metadata: Metadata = { title: '${app.title}' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
`);

  // Frontend dashboard page
  writeFileSync(join(frontendSrc, 'app', 'dashboard', 'page.tsx'), `'use client';
import { AppProvider, Page, Card, Text } from '@shopify/polaris';
import enTranslations from '@shopify/polaris/locales/en.json';

// TODO: Implement ${app.title} dashboard
export default function DashboardPage() {
  return (
    <AppProvider i18n={enTranslations}>
      <Page title="${app.title}">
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
`);

  // Webhook route
  writeFileSync(join(frontendSrc, 'app', 'api', 'webhooks', 'route.ts'), `import { NextRequest, NextResponse } from 'next/server';
import { validateWebhookRequest, dispatchWebhook } from '@aap/shopify-webhooks';
import type { WebhookTopic } from '@aap/shared-types';

export async function POST(req: NextRequest) {
  const rawBody = Buffer.from(await req.arrayBuffer());
  const hmac = req.headers.get('x-shopify-hmac-sha256') ?? '';
  const topic = req.headers.get('x-shopify-topic') as WebhookTopic;
  const shop = req.headers.get('x-shopify-shop-domain') ?? '';
  const secret = process.env['SHOPIFY_API_SECRET'];
  if (!secret) return NextResponse.json({ error: 'Misconfigured' }, { status: 500 });
  if (!validateWebhookRequest(rawBody, hmac, secret)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const payload = JSON.parse(rawBody.toString()) as Record<string, unknown>;
  void dispatchWebhook(topic, shop, payload);
  return NextResponse.json({ received: true });
}
`);

  // next.config.ts
  writeFileSync(join('apps', app.id, 'frontend', 'next.config.ts'), `import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async headers() {
    return [{
      source: '/(.*)',
      headers: [{
        key: 'Content-Security-Policy',
        value: 'frame-ancestors https://*.myshopify.com https://admin.shopify.com;',
      }],
    }];
  },
};

export default nextConfig;
`);

  console.log(`✓ ${app.id}`);
}

console.log('✓ All app stubs generated');
