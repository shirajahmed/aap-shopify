#!/usr/bin/env node
// generate-app-configs.mjs — Generates package.json + tsconfig for each app

import { writeFileSync } from 'fs';
import { join } from 'path';

const APPS = [
  { id: 'cod-verification-app', title: 'Smart COD Verification', port: 3001, hasAI: false, hasQueue: true },
  { id: 'seo-link-fixer-app', title: 'SEO + Broken Link Fixer', port: 3002, hasAI: false, hasQueue: true },
  { id: 'auto-tagging-app', title: 'Auto Tagging & Store Organization', port: 3003, hasAI: true, hasQueue: true },
  { id: 'returns-insights-app', title: 'Returns & Refund Insights', port: 3004, hasAI: false, hasQueue: false },
  { id: 'bundle-suggestion-ai-app', title: 'Simple Bundle Suggestion AI', port: 3005, hasAI: true, hasQueue: true },
  { id: 'profit-leak-detector-app', title: 'AI Profit Leak Detector', port: 3006, hasAI: true, hasQueue: true },
  { id: 'whatsapp-commerce-app', title: 'WhatsApp Commerce Automation', port: 3007, hasAI: false, hasQueue: true },
  { id: 'inventory-prediction-app', title: 'Inventory Prediction AI', port: 3008, hasAI: true, hasQueue: true },
  { id: 'performance-doctor-app', title: 'Smart Theme/App Performance Doctor', port: 3009, hasAI: false, hasQueue: false },
  { id: 'smart-announcement-bar-app', title: 'Dynamic Announcement Bars', port: 3010, hasAI: false, hasQueue: false },
  { id: 'abandoned-cart-recovery-lite-app', title: 'Lightweight Cart Recovery', port: 3011, hasAI: false, hasQueue: true },
  { id: 'image-alt-text-ai-app', title: 'AI Image ALT Text Optimizer', port: 3012, hasAI: true, hasQueue: true },
];

for (const app of APPS) {
  const dir = join('apps', app.id);

  // Root package.json
  writeFileSync(join(dir, 'package.json'), JSON.stringify({
    name: `@aap/${app.id}`,
    version: '0.0.1',
    private: true,
    description: app.title,
    scripts: {
      dev: 'turbo run dev --parallel',
      build: 'turbo run build',
      lint: 'turbo run lint',
      typecheck: 'turbo run typecheck',
      test: 'turbo run test',
    },
  }, null, 2) + '\n');

  // Frontend package.json
  const frontendDeps = {
    '@aap/ui': 'workspace:*',
    '@aap/shared-types': 'workspace:*',
    '@aap/common': 'workspace:*',
    '@shopify/polaris': '^13.9.4',
    '@shopify/app-bridge-react': '^4.1.6',
    '@shopify/shopify-api': '^11.7.0',
    'next': '^15.1.6',
    'react': '^19.0.0',
    'react-dom': '^19.0.0',
  };

  writeFileSync(join(dir, 'frontend', 'package.json'), JSON.stringify({
    name: `@aap/${app.id}-frontend`,
    version: '0.0.1',
    private: true,
    scripts: {
      dev: `next dev --port ${app.port}`,
      build: 'next build',
      start: `next start --port ${app.port}`,
      lint: 'next lint',
      typecheck: 'tsc --noEmit',
    },
    dependencies: frontendDeps,
    devDependencies: {
      '@aap/eslint-config': 'workspace:*',
      '@aap/typescript-config': 'workspace:*',
      '@types/node': '^22.10.7',
      '@types/react': '^19.0.7',
      '@types/react-dom': '^19.0.3',
      'autoprefixer': '^10.4.20',
      'postcss': '^8.5.1',
      'tailwindcss': '^3.4.17',
      'typescript': '^5.7.3',
    },
  }, null, 2) + '\n');

  // Frontend tsconfig
  writeFileSync(join(dir, 'frontend', 'tsconfig.json'), JSON.stringify({
    extends: '@aap/typescript-config/nextjs.json',
    include: ['next-env.d.ts', '**/*.ts', '**/*.tsx', '.next/types/**/*.ts'],
    exclude: ['node_modules'],
  }, null, 2) + '\n');

  // Backend package.json
  const backendDeps = {
    '@aap/auth': 'workspace:*',
    '@aap/database': 'workspace:*',
    '@aap/logger': 'workspace:*',
    '@aap/shared-types': 'workspace:*',
    '@aap/shared-utils': 'workspace:*',
    '@aap/shopify-sdk': 'workspace:*',
    '@aap/shopify-webhooks': 'workspace:*',
    '@aap/shopify-billing': 'workspace:*',
    '@nestjs/common': '^11.0.5',
    '@nestjs/core': '^11.0.5',
    '@nestjs/platform-express': '^11.0.5',
    '@nestjs/config': '^4.0.0',
    'reflect-metadata': '^0.2.2',
    'rxjs': '^7.8.1',
    'zod': '^3.24.1',
  };

  if (app.hasQueue) {
    backendDeps['@aap/queue-system'] = 'workspace:*';
  }
  if (app.hasAI) {
    backendDeps['@aap/ai-sdk'] = 'workspace:*';
  }

  writeFileSync(join(dir, 'backend', 'package.json'), JSON.stringify({
    name: `@aap/${app.id}-backend`,
    version: '0.0.1',
    private: true,
    scripts: {
      dev: `ts-node-dev --respawn src/main.ts`,
      build: 'tsc -p tsconfig.json',
      start: 'node dist/main.js',
      lint: 'eslint src/',
      typecheck: 'tsc --noEmit',
      test: 'jest',
      'db:generate': 'prisma generate',
      'db:migrate': 'prisma migrate dev',
    },
    dependencies: backendDeps,
    devDependencies: {
      '@aap/eslint-config': 'workspace:*',
      '@aap/typescript-config': 'workspace:*',
      '@nestjs/cli': '^11.0.2',
      '@nestjs/testing': '^11.0.5',
      '@types/express': '^5.0.0',
      '@types/node': '^22.10.7',
      'prisma': '^6.2.1',
      'ts-node-dev': '^2.0.0',
      'typescript': '^5.7.3',
    },
  }, null, 2) + '\n');

  // Backend tsconfig
  writeFileSync(join(dir, 'backend', 'tsconfig.json'), JSON.stringify({
    extends: '@aap/typescript-config/nestjs.json',
    compilerOptions: {
      outDir: './dist',
      rootDir: './src',
    },
    include: ['src/**/*'],
    exclude: ['node_modules', 'dist'],
  }, null, 2) + '\n');

  console.log(`✓ ${app.id}`);
}

console.log('✓ All app configs generated');
