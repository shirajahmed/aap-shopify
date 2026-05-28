import OpenAI from 'openai';
import { createAppLogger } from '@aap/logger';
import type { AiUsageRecord } from '@aap/shared-types';

const log = createAppLogger('ai-sdk');

// ─── OpenAI Client Singleton ──────────────────────────────────────────────────

let client: OpenAI | null = null;

export function getOpenAIClient(): OpenAI {
  if (!client) {
    client = new OpenAI({
      apiKey: process.env['OPENAI_API_KEY'],
      organization: process.env['OPENAI_ORG_ID'],
    });
  }
  return client;
}

// ─── Cost Estimation ──────────────────────────────────────────────────────────

// Approximate costs per 1K tokens (update as OpenAI pricing changes)
const MODEL_COSTS: Record<string, { input: number; output: number }> = {
  'gpt-4o': { input: 0.0025, output: 0.01 },
  'gpt-4o-mini': { input: 0.00015, output: 0.0006 },
  'gpt-3.5-turbo': { input: 0.0005, output: 0.0015 },
};

export function estimateCost(
  model: string,
  promptTokens: number,
  completionTokens: number,
): number {
  const costs = MODEL_COSTS[model] ?? { input: 0.001, output: 0.002 };
  return (promptTokens / 1000) * costs.input + (completionTokens / 1000) * costs.output;
}

// ─── Tracked Completion ───────────────────────────────────────────────────────

/**
 * Wraps OpenAI chat completion with automatic usage tracking.
 * Returns both the response and a usage record for billing/analytics.
 */
export async function trackedCompletion(params: {
  merchantId: string;
  appId: string;
  feature: string;
  model?: string;
  messages: OpenAI.Chat.ChatCompletionMessageParam[];
  maxTokens?: number;
}): Promise<{
  content: string;
  usage: Omit<AiUsageRecord, 'id' | 'createdAt'>;
}> {
  const model = params.model ?? 'gpt-4o-mini';
  const ai = getOpenAIClient();

  const response = await ai.chat.completions.create({
    model,
    messages: params.messages,
    max_tokens: params.maxTokens ?? 1000,
  });

  const promptTokens = response.usage?.prompt_tokens ?? 0;
  const completionTokens = response.usage?.completion_tokens ?? 0;
  const totalTokens = response.usage?.total_tokens ?? 0;
  const costUsd = estimateCost(model, promptTokens, completionTokens);

  log.debug({ merchantId: params.merchantId, model, totalTokens, costUsd }, 'AI completion');

  return {
    content: response.choices[0]?.message?.content ?? '',
    usage: {
      merchantId: params.merchantId,
      appId: params.appId,
      model,
      feature: params.feature,
      promptTokens,
      completionTokens,
      totalTokens,
      costUsd,
    },
  };
}

export { OpenAI };
