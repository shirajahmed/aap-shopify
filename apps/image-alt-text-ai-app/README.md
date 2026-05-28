# AI Image ALT Text Optimizer

Auto-generates SEO-friendly alt text for all product images using GPT-4o-mini vision.

## Zero-Cost Stack

| Service | Free Tier | Cost at 100 merchants |
|---------|-----------|----------------------|
| Vercel | 100GB bandwidth, unlimited deploys | $0 |
| Neon PostgreSQL | 0.5GB storage, 1 compute unit | $0 |
| OpenAI gpt-4o-mini | Pay per use | ~$0.10/mo (20 imgs × 100 merchants × $0.001) |
| **Total** | | **~$0.10/mo** |

## Local Dev (5 minutes)

```bash
# 1. Install deps
cd apps/image-alt-text-ai-app/frontend
npm install

# 2. Set up env
cp ../.env.example .env
# Fill in SHOPIFY_API_KEY, SHOPIFY_API_SECRET, OPENAI_API_KEY

# 3. Init SQLite DB
npx prisma migrate dev --name init

# 4. Start ngrok (Shopify needs HTTPS)
ngrok http 3012
# Copy the https URL → set as SHOPIFY_APP_URL in .env

# 5. Start dev server
npm run dev
```

## Deploy to Vercel (free)

```bash
# 1. Push to GitHub

# 2. Import project on vercel.com
#    Root directory: apps/image-alt-text-ai-app/frontend

# 3. Add env vars in Vercel dashboard:
#    SHOPIFY_API_KEY, SHOPIFY_API_SECRET, SHOPIFY_APP_URL, OPENAI_API_KEY
#    DATABASE_URL (from Neon free tier)

# 4. Deploy — Vercel runs: prisma generate && next build
```

## Shopify Partner Dashboard Setup

1. Create app at partners.shopify.com
2. App URL: `https://your-app.vercel.app`
3. Allowed redirect URLs: `https://your-app.vercel.app/api/auth/callback`
4. Scopes: `read_products, write_products`
5. Webhook endpoint: `https://your-app.vercel.app/api/webhooks`

## How It Works

```
Merchant installs app
  → OAuth flow → offline access token stored in DB
  → Webhooks registered (GDPR + uninstall)

Merchant opens dashboard
  → Products with images loaded from Shopify GraphQL API
  → Usage counter shown (20 free/month)

Merchant clicks "Generate" on an image
  → POST /api/alt-text
  → GPT-4o-mini vision generates alt text (~1s)
  → Shopify productUpdateMedia mutation applies it
  → Usage counter incremented
```

## File Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── page.tsx                    ← Install redirect
│   │   ├── layout.tsx
│   │   ├── dashboard/page.tsx          ← Main UI
│   │   └── api/
│   │       ├── auth/route.ts           ← OAuth begin
│   │       ├── auth/callback/route.ts  ← OAuth callback + webhook registration
│   │       ├── webhooks/route.ts       ← HMAC-validated webhook handler
│   │       ├── products/route.ts       ← Fetch products from Shopify
│   │       ├── alt-text/route.ts       ← Generate + apply alt text
│   │       └── usage/route.ts          ← Usage counter
│   └── lib/
│       ├── shopify.ts                  ← Shopify API client
│       ├── db.ts                       ← Prisma singleton
│       ├── generate-alt.ts             ← OpenAI call
│       ├── usage.ts                    ← Free tier limiter
│       └── shopify-queries.ts          ← GraphQL queries
├── prisma/schema.prisma                ← Session + AltTextJob + UsageCounter
└── vercel.json
```
