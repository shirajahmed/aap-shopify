#!/usr/bin/env bash
# scaffold-app.sh — Creates the full folder structure for a Shopify app
# Usage: ./scripts/scaffold-app.sh <app-id> <app-title>

set -e

APP_ID="$1"
APP_TITLE="$2"
APP_DIR="apps/$APP_ID"

if [ -z "$APP_ID" ] || [ -z "$APP_TITLE" ]; then
  echo "Usage: $0 <app-id> <app-title>"
  exit 1
fi

echo "Scaffolding $APP_TITLE ($APP_ID)..."

mkdir -p "$APP_DIR"/{frontend/src/{app,components,hooks,lib,types},backend/src/{modules,webhooks,queues,services,repositories,common},prisma,webhooks,queues,ai-services,shared}

echo "✓ Directories created for $APP_ID"
