// ── AI Provider Types ─────────────────────────────────────────────────────────

export type AIProvider = 'anthropic' | 'openai' | 'deepseek';

export interface AICallOptions {
  maxTokens?: number;
  timeoutMs?: number;
  /** Force a specific provider, skipping the cascade */
  provider?: AIProvider;
}

// ── Error Classes ─────────────────────────────────────────────────────────────

/** Error from a provider that is safe to retry with the next provider */
export class AIRetryableError extends Error {
  readonly provider: AIProvider;
  readonly status: number;
  constructor(provider: AIProvider, status: number, message: string) {
    super(message);
    this.name = 'AIRetryableError';
    this.provider = provider;
    this.status = status;
  }
}

/** Fatal error (e.g. 400 bad request, 401 auth) — do not cascade */
export class AIFatalError extends Error {
  readonly provider: AIProvider;
  readonly status: number;
  constructor(provider: AIProvider, status: number, message: string) {
    super(message);
    this.name = 'AIFatalError';
    this.provider = provider;
    this.status = status;
  }
}

/** All providers in the cascade have been exhausted */
export class AICascadeExhaustedError extends Error {
  readonly providers: AIProvider[];
  constructor(providers: AIProvider[]) {
    super(`All AI providers exhausted: ${providers.join(', ')}`);
    this.name = 'AICascadeExhaustedError';
    this.providers = providers;
  }
}
