import { FastifyPluginAsync } from 'fastify';
import { db, brands, users } from '@fbc/db';
import { eq, and } from 'drizzle-orm';
import type { BrandSchema } from '@fbc/brand-schema';
import crypto from 'crypto';

// ── HMAC export token helpers (Phase 2 — deep-link) ─────────────────────────
// Token TTL: 15 minutes. Zero extra dependencies (Node.js built-in crypto).
// Token format: base64url(<brandId>:<exp_ms>:<hmac-sha256>)

const TOKEN_TTL_MS = 15 * 60 * 1000; // 15 minutes

function getExportSecret(): string {
  const s = process.env.EXPORT_TOKEN_SECRET;
  if (!s) throw new Error('EXPORT_TOKEN_SECRET env var is not set');
  return s;
}

function createExportToken(brandId: string): string {
  const exp = Date.now() + TOKEN_TTL_MS;
  const payload = `${brandId}:${exp}`;
  const hmac = crypto.createHmac('sha256', getExportSecret()).update(payload).digest('hex');
  return Buffer.from(`${payload}:${hmac}`).toString('base64url');
}

function verifyExportToken(token: string, brandId: string): boolean {
  try {
    const decoded = Buffer.from(token, 'base64url').toString('utf8');
    // Format: brandId:exp:hmac — brandId may contain hyphens, so split from the end
    const lastColon = decoded.lastIndexOf(':');
    const secondLastColon = decoded.lastIndexOf(':', lastColon - 1);
    if (lastColon === -1 || secondLastColon === -1) return false;

    const tokenBrandId = decoded.slice(0, secondLastColon);
    const expStr = decoded.slice(secondLastColon + 1, lastColon);
    const tokenHmac = decoded.slice(lastColon + 1);

    if (tokenBrandId !== brandId) return false;

    const exp = parseInt(expStr, 10);
    if (isNaN(exp) || Date.now() > exp) return false;

    const expectedHmac = crypto
      .createHmac('sha256', getExportSecret())
      .update(`${tokenBrandId}:${expStr}`)
      .digest('hex');

    // Constant-time comparison to prevent timing attacks
    const tokenBuf    = Buffer.from(tokenHmac.padEnd(64, '0').slice(0, 64), 'hex');
    const expectedBuf = Buffer.from(expectedHmac.padEnd(64, '0').slice(0, 64), 'hex');
    return tokenHmac.length === expectedHmac.length &&
      crypto.timingSafeEqual(tokenBuf, expectedBuf);
  } catch {
    return false;
  }
}

// ── Shared export payload builder ────────────────────────────────────────────

function buildExportPayload(brandId: string, schema: BrandSchema) {
  return {
    brandId,
    exportedAt: new Date().toISOString(),
    identity: {
      companyName: schema.identity.companyName,
      tagline:     schema.identity.tagline,
      propuestaDeValor: schema.identity.propuestaDeValor ?? null,
      publicoObjetivo:  schema.identity.publicoObjetivo  ?? null,
    },
    voice: {
      profile:      schema.voice.profile,
      attributes:   schema.voice.attributes,
      axes:         schema.voice.axes         ?? null,
      copyExamples: schema.voice.copyExamples ?? [],
    },
    colors: {
      primary:   { hex: schema.colors.primary.hex,   name: schema.colors.primary.name },
      secondary: { hex: schema.colors.secondary.hex, name: schema.colors.secondary.name },
      accent:    { hex: schema.colors.accent.hex,    name: schema.colors.accent.name },
    },
    guidelines: {
      dos:             schema.guidelines.dos,
      donts:           schema.guidelines.donts,
      forbiddenColors: schema.guidelines.forbiddenColors,
    },
    logo: {
      primary: schema.logo?.primary ?? null,
      white:   schema.logo?.white   ?? null,
    },
  };
}

// ─────────────────────────────────────────────────────────────────────────────

export const brandRoutes: FastifyPluginAsync = async (fastify) => {
  // POST /brands — Create new brand
  fastify.post('/', {
    schema: {
      body: {
        type: 'object',
        required: ['name', 'industry'],
        properties: {
          name:     { type: 'string', minLength: 1 },
          industry: { type: 'string', minLength: 1 },
        },
      },
    },
    handler: async (_request, reply) => {
      return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
    },
  });

  // GET /brands — List user's brands
  fastify.get('/', async (_request, reply) => {
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });

  // GET /brands/:id — Get full brand with steps
  fastify.get<{ Params: { id: string } }>('/:id', async (_request, reply) => {
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });

  // ── POST /brands/:id/generate-export-link ────────────────────────────────
  // Phase 2: Generates a short-lived HMAC deep-link URL for P&E SaaS import.
  // Requires Bearer JWT (user must be logged in to FBC).
  // Returns: { url: string, expiresIn: number (seconds) }
  fastify.post<{ Params: { id: string } }>(
    '/:id/generate-export-link',
    async (request, reply) => {
      const [dbUser] = await db
        .select()
        .from(users)
        .where(eq(users.email, request.user.email));

      if (!dbUser) {
        return reply.status(401).send({ error: 'USER_NOT_FOUND' });
      }

      const [brand] = await db
        .select()
        .from(brands)
        .where(and(eq(brands.id, request.params.id), eq(brands.userId, dbUser.id)));

      if (!brand) {
        return reply.status(404).send({ error: 'BRAND_NOT_FOUND' });
      }

      const exportToken = createExportToken(brand.id);
      const peAppUrl = process.env.PE_APP_URL ?? 'http://localhost:3002';
      const url = `${peAppUrl}/api/fbc/callback?fbc_token=${exportToken}&fbc_brand=${brand.id}`;

      return reply.status(200).send({ url, expiresIn: TOKEN_TTL_MS / 1000 });
    },
  );

  // ── GET /brands/:id/pe-export ────────────────────────────────────────────
  // Equios Suite integration bridge.
  // Phase 1: Bearer JWT required (manual copy-paste flow).
  // Phase 2: ?export_token= query param (deep-link, no Bearer needed).
  //          Auth is skipped for this route when export_token is present
  //          (see auth plugin — onRequest hook exception).
  fastify.get<{
    Params:      { id: string };
    Querystring: { export_token?: string };
  }>('/:id/pe-export', async (request, reply) => {
    const { export_token } = request.query;
    let brand: typeof brands.$inferSelect | undefined;

    if (export_token) {
      // ── Phase 2: HMAC token path (no Bearer required) ──────────────────
      if (!verifyExportToken(export_token, request.params.id)) {
        return reply.status(401).send({ error: 'INVALID_OR_EXPIRED_TOKEN' });
      }
      const [b] = await db
        .select()
        .from(brands)
        .where(eq(brands.id, request.params.id));
      if (!b) return reply.status(404).send({ error: 'BRAND_NOT_FOUND' });
      brand = b;
    } else {
      // ── Phase 1: Bearer JWT path (existing logic) ───────────────────────
      const [dbUser] = await db
        .select()
        .from(users)
        .where(eq(users.email, request.user.email));

      if (!dbUser) {
        return reply.status(401).send({ error: 'USER_NOT_FOUND' });
      }

      const [b] = await db
        .select()
        .from(brands)
        .where(and(eq(brands.id, request.params.id), eq(brands.userId, dbUser.id)));

      if (!b) return reply.status(404).send({ error: 'BRAND_NOT_FOUND' });
      brand = b;
    }

    const schema = brand.schemaJson as BrandSchema | null;

    const missingSteps: string[] = [];
    if (!schema?.voice)      missingSteps.push('voice');
    if (!schema?.guidelines) missingSteps.push('guidelines');
    if (missingSteps.length > 0) {
      return reply.status(422).send({ error: 'BRAND_INCOMPLETE', missingSteps });
    }

    return reply.status(200).send(buildExportPayload(brand.id, schema!));
  });

  // PATCH /brands/:id/steps/:stepKey — Save step data
  fastify.patch('/:id/steps/:stepKey', {
    schema: {
      body: {
        type: 'object',
        required: ['data', 'completed'],
        properties: {
          data:      { type: 'object' },
          completed: { type: 'boolean' },
        },
      },
    },
    handler: async (_request, reply) => {
      return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
    },
  });

  // DELETE /brands/:id — Soft delete
  fastify.delete('/:id', async (_request, reply) => {
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });
};
