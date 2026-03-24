import { describe, expect, it } from 'vitest';
import { __testables } from './ai-client';

describe('resolveAnthropicAuthConfig', () => {
  it('requires ANTHROPIC_API_KEY in production', () => {
    const cfg = __testables.resolveAnthropicAuthConfig({
      NODE_ENV: 'production',
      ANTHROPIC_API_KEY: '',
      CLAUDE_CODE_SESSION_TOKEN: 'session-token',
    });
    expect(cfg).toBeNull();
  });

  it('uses api key in production when present', () => {
    const cfg = __testables.resolveAnthropicAuthConfig({
      NODE_ENV: 'production',
      ANTHROPIC_API_KEY: 'prod-key',
    });
    expect(cfg).toEqual({ apiKey: 'prod-key' });
  });

  it('prefers session token in non-production', () => {
    const cfg = __testables.resolveAnthropicAuthConfig({
      NODE_ENV: 'development',
      ANTHROPIC_API_KEY: 'dev-key',
      CLAUDE_CODE_SESSION_TOKEN: 'session-token',
    });
    expect(cfg).toEqual({ authToken: 'session-token' });
  });

  it('falls back to api key in non-production when session token is missing', () => {
    const cfg = __testables.resolveAnthropicAuthConfig({
      NODE_ENV: 'development',
      ANTHROPIC_API_KEY: 'dev-key',
    });
    expect(cfg).toEqual({ apiKey: 'dev-key' });
  });
});

describe('resolveProviderOrder', () => {
  it('returns configured providers by availability with anthropic first', () => {
    const providers = __testables.resolveProviderOrder({
      NODE_ENV: 'development',
      CLAUDE_CODE_SESSION_TOKEN: 'session-token',
      OPENAI_API_KEY: 'openai-key',
      FBC_DEEPSEEK_API_KEY: 'deepseek-key',
    });
    expect(providers).toEqual(['anthropic', 'openai', 'deepseek']);
  });

  it('respects explicit provider override', () => {
    const providers = __testables.resolveProviderOrder({
      NODE_ENV: 'development',
      FBC_AI_PROVIDER: 'anthropic',
    });
    expect(providers).toEqual(['anthropic']);
  });
});
