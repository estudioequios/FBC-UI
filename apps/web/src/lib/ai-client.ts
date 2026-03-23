import type { AIProvider, AICallOptions } from '@fbc/types';

// ── Constants ─────────────────────────────────────────────────────────────────

const ENDPOINTS: Record<AIProvider, string> = {
  anthropic: 'https://api.anthropic.com/v1/messages',
  openai:    'https://api.openai.com/v1/chat/completions',
  deepseek:  'https://api.deepseek.com/v1/chat/completions',
};

const MODELS: Record<AIProvider, string> = {
  anthropic: 'claude-sonnet-4-6',
  openai:    'gpt-4o',
  deepseek:  'deepseek-chat',
};

// ── Error ─────────────────────────────────────────────────────────────────────

export class AIUnavailableError extends Error {
  constructor() {
    super('All AI providers unavailable');
    this.name = 'AIUnavailableError';
  }
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function isRetryableStatus(status: number): boolean {
  return status === 429 || status === 500 || status === 502 || status === 503 || status === 504;
}

function resolveProviderOrder(): AIProvider[] {
  const override = process.env.FBC_AI_PROVIDER as AIProvider | undefined;
  if (override && (['anthropic', 'openai', 'deepseek'] as AIProvider[]).includes(override)) {
    return [override];
  }
  const hasAnthropic = !!(process.env.CLAUDE_CODE_SESSION_TOKEN ?? process.env.ANTHROPIC_API_KEY);
  const order: AIProvider[] = [];
  if (hasAnthropic) order.push('anthropic');
  if (process.env.OPENAI_API_KEY) order.push('openai');
  if (process.env.FBC_DEEPSEEK_API_KEY) order.push('deepseek');
  return order;
}

// ── Per-provider call ─────────────────────────────────────────────────────────

interface ProviderCallError extends Error {
  retryable: boolean;
}

async function callProvider(
  provider: AIProvider,
  systemPrompt: string,
  userPrompt: string,
  maxTokens: number,
  timeoutMs: number,
): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  const makeError = (msg: string, retryable: boolean): ProviderCallError => {
    const e = new Error(msg) as ProviderCallError;
    e.retryable = retryable;
    return e;
  };

  try {
    let res: Response;

    if (provider === 'anthropic') {
      const sessionToken = process.env.CLAUDE_CODE_SESSION_TOKEN;
      const apiKey = process.env.ANTHROPIC_API_KEY;

      const authHeaders: Record<string, string> = sessionToken
        ? { Authorization: `Bearer ${sessionToken}` }
        : { 'x-api-key': apiKey! };

      res = await fetch(ENDPOINTS.anthropic, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          'anthropic-version': '2023-06-01',
          ...authHeaders,
        },
        body: JSON.stringify({
          model: MODELS.anthropic,
          max_tokens: maxTokens,
          system: systemPrompt,
          messages: [{ role: 'user', content: userPrompt }],
        }),
      });

      if (!res.ok) {
        throw makeError(`Anthropic error ${res.status}`, isRetryableStatus(res.status));
      }

      const data = await res.json() as { content: Array<{ type: string; text?: string }> };
      const text = data.content.find((b) => b.type === 'text')?.text;
      if (!text) throw makeError('No text in Anthropic response', false);
      return text;
    }

    // OpenAI-compatible (openai + deepseek)
    const apiKey = provider === 'openai'
      ? process.env.OPENAI_API_KEY
      : process.env.FBC_DEEPSEEK_API_KEY;

    if (!apiKey) throw makeError(`${provider} API key not configured`, false);

    res = await fetch(ENDPOINTS[provider], {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODELS[provider],
        max_tokens: maxTokens,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user',   content: userPrompt },
        ],
      }),
    });

    if (!res.ok) {
      throw makeError(`${provider} error ${res.status}`, isRetryableStatus(res.status));
    }

    const data = await res.json() as { choices: Array<{ message: { content: string } }> };
    const text = data.choices[0]?.message.content;
    if (!text) throw makeError(`No content from ${provider}`, false);
    return text;

  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw makeError(`${provider} request timed out`, true);
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

// ── Public API ────────────────────────────────────────────────────────────────

/**
 * Call AI with automatic provider cascade for Next.js web routes.
 * Uses raw fetch (no SDK) to keep the bundle lean.
 *
 * Cascade: anthropic → openai → deepseek (based on available keys)
 * Dev/staging: set CLAUDE_CODE_SESSION_TOKEN (no ANTHROPIC_API_KEY needed)
 * Override: FBC_AI_PROVIDER=anthropic|openai|deepseek
 *
 * @throws {AIUnavailableError} when no providers are available or all fail
 */
export async function callAI(
  systemPrompt: string,
  userPrompt: string,
  options: AICallOptions = {},
): Promise<string> {
  const maxTokens = options.maxTokens ?? 1024;
  const timeoutMs = options.timeoutMs ?? parseInt(process.env.FBC_AI_TIMEOUT_MS ?? '30000', 10);
  const providers = options.provider ? [options.provider] : resolveProviderOrder();

  if (providers.length === 0) throw new AIUnavailableError();

  for (const provider of providers) {
    try {
      return await callProvider(provider, systemPrompt, userPrompt, maxTokens, timeoutMs);
    } catch (err) {
      const isRetry = err instanceof Error && (err as ProviderCallError).retryable === true;
      if (isRetry) {
        console.warn(`[AI Web] ${provider} failed: ${(err as Error).message} — trying next provider`);
        continue;
      }
      throw err;
    }
  }

  throw new AIUnavailableError();
}
