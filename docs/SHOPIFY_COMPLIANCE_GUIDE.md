# Shopify Compliance Guide

## Overview

Every app in this ecosystem must comply with Shopify's App Store policies, Partner Program Agreement, and applicable data protection laws (GDPR, CCPA).

## Shopify App Store Policies

### Prohibited Practices
- Do NOT use external payment processors for app subscriptions
- Do NOT store Shopify access tokens in client-side code
- Do NOT request scopes beyond what the app needs
- Do NOT use deprecated API versions
- Do NOT make API calls from the browser (always server-side)
- Do NOT store customer PII beyond what's necessary

### Required Practices
- MUST handle all 3 GDPR webhooks
- MUST handle `app/uninstalled` webhook
- MUST use Shopify Billing API for paid features
- MUST validate webhook HMAC signatures
- MUST use App Bridge for embedded apps
- MUST use Polaris for UI (or clearly document why not)
- MUST have a privacy policy

## GDPR Compliance

### Data Minimization
Only collect data that's necessary for the app's function.

### Data Retention
- Define retention periods for all data types
- Delete data when no longer needed
- Implement deletion on `shop/redact` webhook (within 30 days)

### Data Subject Rights
- `customers/data_request`: Export all data for a customer within 30 days
- `customers/redact`: Delete all customer PII within 30 days
- `shop/redact`: Delete all shop data within 30 days of uninstall

### Audit Trail
All data access and modifications logged to `audit_logs` table.

## Protected Customer Data

Shopify classifies certain data as "protected customer data" requiring additional compliance:
- Customer names, emails, phone numbers
- Order details
- Payment information (never store — Shopify handles this)
- Location data

For apps accessing protected customer data:
1. Declare in Partner Dashboard
2. Implement data handling per Shopify's requirements
3. Annual compliance review

## API Version Policy

- Always use a supported API version (within 2 years of release)
- Pin to a specific version (e.g., `2025-01`)
- Update before version sunset (Shopify announces 12 months ahead)
- Test with new versions before upgrading

## Security Requirements

- HTTPS only (no HTTP)
- TLS 1.2+ for all connections
- No secrets in client-side code
- Input validation on all endpoints
- SQL injection prevention (Prisma parameterized queries)
- XSS prevention (React default escaping + CSP)
