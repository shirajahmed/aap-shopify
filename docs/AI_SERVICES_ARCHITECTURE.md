# AI Services Architecture

## Overview

AI-powered apps use `@aap/ai-sdk` which wraps OpenAI with:
- Cost tracking per merchant
- Usage limits per plan
- Automatic retry on rate limits
- Token usage logging to `ai_usage_records`

## AI-Powered Apps

| App | AI Feature | Model | Est. Cost/Use |
|-----|-----------|-------|---------------|
| `auto-tagging-app` | Tag generation | gpt-4o-mini | ~$0.001 |
| `bundle-suggestion-ai-app` | Bundle recommendations | gpt-4o-mini | ~$0.002 |
| `profit-leak-detector-app` | Anomaly analysis | gpt-4o | ~$0.01 |
| `inventory-prediction-app` | Demand forecasting | gpt-4o | ~$0.02 |
| `image-alt-text-ai-app` | Alt text generation | gpt-4o-mini + vision | ~$0.003 |

## Cost Control

### Per-Merchant Limits

```typescript
// Check usage before AI call
const monthlyUsage = await getMonthlyAiCost(merchantId, appId);
if (monthlyUsage > plan.aiCostLimitUsd) {
  throw new Error('AI usage limit reached for this billing period');
}
```

### Model Selection

- Use `gpt-4o-mini` for simple text tasks (10x cheaper than gpt-4o)
- Use `gpt-4o` only for complex reasoning tasks
- Cache AI responses where appropriate (product descriptions don't change often)

## Async Processing

AI calls are always processed via BullMQ queues:
1. User triggers AI feature
2. Job added to `ai-processing` queue
3. Worker processes job (calls OpenAI)
4. Result stored in DB
5. Frontend polls or receives WebSocket notification

This prevents timeouts and allows retry on failure.

## Prompt Engineering

Store prompts in code (not DB) for version control:

```typescript
// apps/image-alt-text-ai-app/backend/src/prompts/alt-text.ts
export const ALT_TEXT_PROMPT = `
Generate a concise, descriptive alt text for this product image.
Requirements:
- Maximum 125 characters
- Describe what's visible, not what it means
- Include product name if visible
- No "image of" or "photo of" prefix
`;
```

## Observability

All AI calls logged with:
- Model used
- Token counts
- Cost in USD
- Feature name
- Merchant ID
- Latency

Use this data to optimize costs and identify expensive features.
