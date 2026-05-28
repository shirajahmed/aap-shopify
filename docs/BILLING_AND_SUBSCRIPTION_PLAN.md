# Billing and Subscription Plan

## Revenue Model

All apps use Shopify's Billing API with a freemium model:
- Free tier to drive installs
- Paid tiers for power features
- Usage-based billing for AI features

## Pricing Strategy

### Standard Apps (Recurring)
| App | Free | Basic | Pro |
|-----|------|-------|-----|
| cod-verification-app | 50 orders/mo | $9.99/mo | $29.99/mo |
| seo-link-fixer-app | 10 pages | $7.99/mo | $19.99/mo |
| auto-tagging-app | 100 products | $9.99/mo | $24.99/mo |
| returns-insights-app | 30-day data | $12.99/mo | $34.99/mo |
| whatsapp-commerce-app | 100 msgs/mo | $14.99/mo | $39.99/mo |
| performance-doctor-app | 1 scan/week | $9.99/mo | $24.99/mo |
| smart-announcement-bar-app | 1 bar | $4.99/mo | $14.99/mo |
| abandoned-cart-recovery-lite-app | 50 recoveries/mo | $9.99/mo | $24.99/mo |

### AI Apps (Usage-Based + Subscription)
| App | Free | Basic | Pro |
|-----|------|-------|-----|
| bundle-suggestion-ai-app | 10 AI suggestions/mo | $14.99/mo | $39.99/mo |
| profit-leak-detector-app | 1 analysis/mo | $19.99/mo | $49.99/mo |
| inventory-prediction-app | 10 SKUs | $24.99/mo | $59.99/mo |
| image-alt-text-ai-app | 20 images/mo | $9.99/mo | $24.99/mo |

## Implementation Notes

- 7-day free trial on all paid plans
- Annual billing option (2 months free = 16.7% discount)
- Shopify takes 20% — price accordingly
- Test mode in development (no real charges)

## Subscription Lifecycle Management

- Sync subscription status via `app_subscriptions/update` webhook
- Gracefully degrade features on FROZEN/CANCELLED (don't break the app)
- Show upgrade prompts when free tier limits are hit
- Never hard-block the app — always show a path to upgrade
