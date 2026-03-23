import Anthropic from '@anthropic-ai/sdk';
import OpenAI from 'openai';
import type { AIProvider, AICallOptions } from '@fbc/types';
import { AIRetryableError, AIFatalError, AICascadeExhaustedError } from '@fbc/types';

// ── Model constants ───────────────────────────────────────────────────────────

const MODELS: Record<AIProvider, string> = {
  anthropic: 'claude-sonnet-4-6',
  openai:    'gpt-4o',
  deepseek:  'deepseek-chat',
};

/** Exported for callers that need the primary model name */
export const AI_MODEL = MODELS.anthropic;

// ── Client factories ──────────────────────────────────────────────────────────

function makeAnthropicClient(): Anthropic {
  const sessionToken = process.env.CLAUDE_CODE_SESSION_TOKEN;
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (sessionToken) return new Anthropic({ authToken: sessionToken });
  if (apiKey)       return new Anthropic({ apiKey });
  throw new AIFatalError('anthropic', 0, 'No Anthropic credentials configured (ANTHROPIC_API_KEY or CLAUDE_CODE_SESSION_TOKEN)');
}

function makeOpenAIClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new AIFatalError('openai', 0, 'OPENAI_API_KEY not configured');
  return new OpenAI({ apiKey });
}

function makeDeepSeekClient(): OpenAI {
  const apiKey = process.env.FBC_DEEPSEEK_API_KEY;
  if (!apiKey) throw new AIFatalError('deepseek', 0, 'FBC_DEEPSEEK_API_KEY not configured');
  return new OpenAI({ apiKey, baseURL: 'https://api.deepseek.com' });
}

// ── Provider cascade order ────────────────────────────────────────────────────

function resolveProviderOrder(override?: AIProvider): AIProvider[] {
  if (override) return [override];
  const env = process.env.FBC_AI_PROVIDER as AIProvider | undefined;
  if (env && (['anthropic', 'openai', 'deepseek'] as const).includes(env)) return [env];
  return ['anthropic', 'openai', 'deepseek'];
}

function isRetryableStatus(status: number): boolean {
  return status === 0 || status === 429 || status === 500 || status === 502 || status === 503 || status === 504;
}

// ── Per-provider call ─────────────────────────────────────────────────────────

async function callProvider(
  provider: AIProvider,
  systemPrompt: string,
  userPrompt: string,
  maxTokens: number,
  timeoutMs: number,
): Promise<string> {
  if (provider === 'anthropic') {
    const client = makeAnthropicClient();
    try {
      const response = await client.messages.create(
        {
          model: MODELS.anthropic,
          max_tokens: maxTokens,
          system: systemPrompt,
          messages: [{ role: 'user', content: userPrompt }],
        },
        { timeout: timeoutMs },
      );
      const block = response.content.find((b) => b.type === 'text');
      if (!block || block.type !== 'text') throw new Error('No text block in Anthropic response');
      return block.text;
    } catch (err) {
      if (err instanceof Anthropic.APIConnectionTimeoutError) {
        throw new AIRetryableError('anthropic', 0, 'Anthropic request timed out');
      }
      if (err instanceof Anthropic.APIError) {
        const status = err.status ?? 0;
        if (isRetryableStatus(status)) throw new AIRetryableError('anthropic', status, err.message);
        throw new AIFatalError('anthropic', status, err.message);
      }
      throw err;
    }
  }

  if (provider === 'openai' || provider === 'deepseek') {
    const client = provider === 'openai' ? makeOpenAIClient() : makeDeepSeekClient();
    try {
      const response = await client.chat.completions.create(
        {
          model: MODELS[provider],
          max_tokens: maxTokens,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user',   content: userPrompt },
          ],
        },
        { timeout: timeoutMs },
      );
      const text = response.choices[0]?.message.content;
      if (!text) throw new Error(`No content in ${provider} response`);
      return text;
    } catch (err) {
      if (err instanceof OpenAI.APIConnectionTimeoutError) {
        throw new AIRetryableError(provider, 0, `${provider} request timed out`);
      }
      if (err instanceof OpenAI.APIError) {
        const status = err.status ?? 0;
        if (isRetryableStatus(status)) throw new AIRetryableError(provider, status, err.message);
        throw new AIFatalError(provider, status, err.message);
      }
      throw err;
    }
  }

  throw new AIFatalError(provider, 0, `Unknown provider: ${provider}`);
}

// ── Public API ────────────────────────────────────────────────────────────────

/**
 * Call the AI with automatic provider cascade.
 * Signature is backward-compatible: existing callers pass (system, user) only.
 *
 * Cascade order (production): anthropic → openai → deepseek
 * Dev/staging: set CLAUDE_CODE_SESSION_TOKEN to use Claude Code session (no API key needed)
 * Override: FBC_AI_PROVIDER=anthropic|openai|deepseek (or options.provider)
 */
export async function callClaude(
  systemPrompt: string,
  userPrompt: string,
  options: AICallOptions = {},
): Promise<string> {
  const maxTokens = options.maxTokens ?? 1024;
  const timeoutMs = options.timeoutMs ?? parseInt(process.env.FBC_AI_TIMEOUT_MS ?? '30000', 10);
  const providers = resolveProviderOrder(options.provider);
  const tried: AIProvider[] = [];

  for (const provider of providers) {
    tried.push(provider);
    try {
      return await callProvider(provider, systemPrompt, userPrompt, maxTokens, timeoutMs);
    } catch (err) {
      if (err instanceof AIRetryableError) {
        console.warn(`[AI] ${provider} failed (status=${err.status}): ${err.message} — trying next provider`);
        continue;
      }
      // AIFatalError or unexpected error — stop cascade immediately
      throw err;
    }
  }

  throw new AICascadeExhaustedError(tried);
}
