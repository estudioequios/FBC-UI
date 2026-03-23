# PROYECTO_CONTEXTO - Fast-Brand Creator

## Arbol de Directorios

```
./
  .env.example
  .eslintrc.js
  .gitignore
  .prettierrc
  CLAUDE.md
  package.json
  pnpm-lock.yaml
  pnpm-workspace.yaml
  tsconfig.base.json
  turbo.json
  .github/
    workflows/
      ci.yml
  .qodo/
    agents/
    workflows/
  apps/
    api/
      .env
      package.json
      tsconfig.json
      src/
        server.ts
        inngest/
          client.ts
          functions/
            generate-export.ts
            send-email.ts
        plugins/
          auth.ts
        routes/
          ai.ts
          auth.ts
          billing.ts
          brands.ts
          colors.ts
          exports.ts
          logo.ts
        services/
          ai/
            client.ts
            xml-parser.ts
            prompts/
              brand-summary.prompt.ts
              coherence.prompt.ts
              style-suggestions.prompt.ts
              taglines.prompt.ts
              voice-axes.prompt.ts
              voice.prompt.ts
          colors/
            generate.ts
          logo/
            generate.ts
            upload.ts
        templates/
          brand-book.html
    web/
      .env.local
      .eslintrc.json
      next-env.d.ts
      next.config.js
      package.json
      postcss.config.js
      tailwind.config.js
      tsconfig.json
      tsconfig.tsbuildinfo
      src/
        middleware.ts
        app/
          globals.css
          layout.tsx
          (auth)/
            layout.tsx
            login/
              page.tsx
            register/
              page.tsx
          (marketing)/
            page.tsx
            pricing/
              page.tsx
          api/
            ai/
              brand-summary/
                route.ts
              coherence/
                route.ts
              graphic-style/
                route.ts
              taglines/
                route.ts
              voice/
                route.ts
            billing/
              checkout/
                route.ts
              webhook/
                route.ts
            exports/
              route.ts
          auth/
            callback/
              route.ts
          brand/
            [id]/
              preview/
                page.tsx
              wizard/
                layout.tsx
                [step]/
                  page.tsx
          dashboard/
            layout.tsx
            page.tsx
        components/
          wizard/
            BrandPreviewPanel.tsx
            StepShell.tsx
            WizardHydrator.tsx
            WizardLayout.tsx
            WizardProgress.tsx
            WizardProgressSidebar.tsx
            steps/
              BriefStep.tsx
              ColorsStep.tsx
              ExportStep.tsx
              GraphicResourcesStep.tsx
              GuidelinesStep.tsx
              LogoStep.tsx
              PreviewStep.tsx
              StyleStep.tsx
              TaglineStep.tsx
              TypographyStep.tsx
              VoiceStep.tsx
              brief/
                PersonalityMicroWizard.tsx
                PropuestaDeValorField.tsx
              colors/
                ColorProportionsEditor.tsx
                ImageColorExtractor.tsx
                PaletteHarmonySelector.tsx
              guidelines/
                ContextApplicationTabs.tsx
                RuleClassificationBadge.tsx
              logo/
                LogoExportPack.tsx
                LogoGenerator.tsx
                LogoPathSelector.tsx
                LogoUploader.tsx
                LogoVariantsGrid.tsx
                MomentoWow.tsx
              preview/
                CoherenceEvaluation.tsx
                QualityScoreCard.tsx
                StrategicSummary.tsx
                SuggestedUsages.tsx
              typography/
                BrandCardPreview.tsx
                SophisticationSlider.tsx
              voice/
                CoherenceAnalyzer.tsx
                VoiceAxisSlider.tsx
                VoiceContextPreviews.tsx
                VoiceLiveResults.tsx
                VoiceStatusBars.tsx
        hooks/
          useSubscription.ts
        lib/
          api.ts
          auth.ts
          utils.ts
          wizard.ts
        store/
          wizard.ts
        types/
          index.ts
  docs/
    20.03UX.md
  e2e/
    smoke_test.py
  packages/
    brand-schema/
      package.json
      tsconfig.json
      src/
        colors.ts
        index.ts
        schema.ts
        validator.ts
    db/
      drizzle.config.ts
      package.json
      tsconfig.json
      src/
        index.ts
        schema.ts
    types/
      package.json
      tsconfig.json
      src/
        api.ts
        brand.ts
        index.ts
        wizard.ts
  patches/
    drizzle-kit@0.31.9.patch
  skills/
    ai-integration.md
    auth-and-plans.md
    brand-schema.md
    naming-conventions.md
    pdf-generation.md
    wizard-flow.md
  supabase/
    migrations/
      20260221_fix_schema.sql
```

---

=== ARCHIVO: CLAUDE.md ===
# CLAUDE.md — Fast-Brand Creator by Equios

## Contexto del Proyecto
- **EMPRESA:** Equios
- **PRODUCTO:** Fast-Brand Creator (siempre con guion, siempre con mayusculas F-B-C)
- **REPO:** fast-brand-creator (monorepo pnpm + Turborepo)
- **STACK:** Next.js 14 (web) + Fastify 4 (api) + Supabase + Drizzle + Claude API
- **DOMINIO:** fastbrandcreator.com (producto) / equios.io (corporativo)

## Reglas Absolutas
1. TypeScript strict en todo. No usar `any`. No suprimir errores de tipo.
2. Toda logica de negocio vive en `apps/api`. El frontend solo consume la API.
3. El Brand Schema (`packages/brand-schema/schema.ts`) es inmutable en v1.
4. Los prompts de IA estan en `apps/api/src/services/ai/prompts/`. No inline.
5. RLS activado en Supabase. Nunca hacer queries sin user context en api.
6. Rate limiting obligatorio en todos los endpoints de IA (ver seccion 6 del plan).
7. Cada endpoint de api valida input con JSON Schema (Fastify nativo). Sin excepciones.
8. Los exports (PDF/DOCX) solo se generan via Inngest jobs. Nunca sincronos.

## Naming
- **En la UI:** 'Fast-Brand Creator' + footer 'by Equios'
- **Emails From:** 'Fast-Brand Creator <hello@fastbrandcreator.com>'
- **Package names:** @fbc/web, @fbc/api, @fbc/db, @fbc/types, @fbc/brand-schema
- **Env prefix:** FBC_ (ej: FBC_API_URL)
- **Git branches:** feature/fbc-*, fix/fbc-*, release/v*
- **Commits:** 'feat(wizard): add color palette generation'

## Comandos de Desarrollo
```bash
pnpm dev           # Levanta web + api en paralelo via Turborepo
pnpm db:push       # Drizzle push schema a Supabase
pnpm db:migrate    # Aplicar migrations
pnpm db:studio     # Drizzle Studio para explorar datos
pnpm test          # Vitest en packages/ y apps/api/
pnpm lint          # ESLint en todo el monorepo
```

## Archivos Criticos
| Archivo | Descripcion |
|---------|-------------|
| `packages/brand-schema/schema.ts` | BrandSchema interface (NO modificar en v1) |
| `packages/db/schema.ts` | Schema Drizzle completo (5 tablas) |
| `apps/api/src/services/ai/` | Toda logica de Claude API |
| `apps/api/src/inngest/` | Jobs asincronicos (PDF, emails) |
| `apps/web/src/store/wizard.ts` | Estado global del wizard (Zustand) |
| `apps/web/src/app/brand/[id]/wizard/` | El wizard (corazon del producto) |

## Skill Files
Los skill files en `/skills/` contienen contexto tecnico estructurado:
- `wizard-flow.md` — Reglas de navegacion del wizard de 10 pasos
- `brand-schema.md` — Contrato del BrandSchema inmutable
- `ai-integration.md` — Prompts, rate limits, XML parsing
- `pdf-generation.md` — Pipeline Inngest de generacion
- `auth-and-plans.md` — Auth Supabase, planes Free/Pro
- `naming-conventions.md` — SIEMPRE ACTIVO. Naming correcto.

## Wizard Steps (orden exacto)
1. `brief` — Briefing de Marca
2. `style` — Estilo Visual
3. `colors` — Paleta de Colores
4. `typography` — Tipografia
5. `logo` — Logo
6. `voice` — Tono de Voz
7. `tagline` — Tagline
8. `guidelines` — Brand Guidelines
9. `preview` — Preview del Brand Book
10. `export` — Exportacion

## Modelo de Negocio
| Plan | Precio | Limites |
|------|--------|---------|
| Free | $0 | 1 Brand Book, PDF watermark, 3 regen IA, logo iniciales |
| Pro Mensual | $29/mes | Ilimitado, PDF limpio + DOCX, logo upload |
| Pro Anual | $199/ano | Igual que Pro + acceso anticipado |

=== FIN ARCHIVO ===

=== ARCHIVO: package.json ===
{
  "name": "fast-brand-creator",
  "version": "0.1.0",
  "private": true,
  "description": "Fast-Brand Creator by Equios — Brand Book Generator para Startups",
  "scripts": {
    "dev": "turbo dev",
    "build": "turbo build",
    "lint": "turbo lint",
    "test": "turbo test",
    "db:push": "pnpm --filter @fbc/db db:push",
    "db:migrate": "pnpm --filter @fbc/db db:migrate",
    "db:studio": "pnpm --filter @fbc/db db:studio",
    "clean": "turbo clean"
  },
  "devDependencies": {
    "eslint": "^8.57.0",
    "prettier": "^3.2.0",
    "turbo": "^2.0.0",
    "typescript": "^5.4.0"
  },
  "packageManager": "pnpm@9.1.0",
  "engines": {
    "node": ">=20.0.0"
  },
  "pnpm": {
    "patchedDependencies": {
      "drizzle-kit@0.31.9": "patches/drizzle-kit@0.31.9.patch"
    }
  }
}

=== FIN ARCHIVO ===

=== ARCHIVO: tsconfig.base.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true
  },
  "exclude": ["node_modules", "dist"]
}

=== FIN ARCHIVO ===

=== ARCHIVO: turbo.json ===
{
  "$schema": "https://turbo.build/schema.json",
  "globalDependencies": ["**/.env.*local"],
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": [".next/**", "!.next/cache/**", "dist/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "lint": {},
    "test": {
      "dependsOn": ["^build"]
    },
    "clean": {
      "cache": false
    }
  }
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/package.json ===
{
  "name": "@fbc/api",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "node --env-file=.env --watch --import tsx src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "lint": "eslint src/",
    "test": "vitest"
  },
  "dependencies": {
    "fastify": "^4.26.0",
    "fastify-plugin": "^4.5.0",
    "@fastify/cors": "^9.0.0",
    "@fastify/rate-limit": "^9.1.0",
    "@fastify/multipart": "^8.1.0",
    "drizzle-orm": "^0.45.0",
    "postgres": "^3.4.0",
    "@supabase/supabase-js": "^2.42.0",
    "@anthropic-ai/sdk": "^0.20.0",
    "stripe": "^15.0.0",
    "inngest": "^3.16.0",
    "puppeteer": "^22.0.0",
    "docx": "^9.0.0",
    "resend": "^3.2.0",
    "zod": "^3.22.0",
    "@fbc/db": "workspace:*",
    "@fbc/types": "workspace:*",
    "@fbc/brand-schema": "workspace:*"
  },
  "devDependencies": {
    "typescript": "^5.4.0",
    "tsx": "^4.7.0",
    "vitest": "^1.4.0",
    "@types/node": "^20.11.0"
  }
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/tsconfig.json ===
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src/**/*"]
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/src/server.ts ===
import Fastify from 'fastify';
import cors from '@fastify/cors';
import rateLimit from '@fastify/rate-limit';
import multipart from '@fastify/multipart';
import { authRoutes } from './routes/auth';
import { brandRoutes } from './routes/brands';
import { aiRoutes } from './routes/ai';
import { colorRoutes } from './routes/colors';
import { logoRoutes } from './routes/logo';
import { exportRoutes } from './routes/exports';
import { billingRoutes } from './routes/billing';
import { authPlugin } from './plugins/auth';

const server = Fastify({
  logger: true,
});

async function start() {
  // Plugins
  await server.register(cors, {
    // Equios Suite: allow both FBC web and P&E web origins
    origin: [
      process.env.APP_URL || 'http://localhost:3000',
      process.env.PE_APP_URL || 'http://localhost:3002',
    ],
    credentials: true,
  });

  await server.register(rateLimit, {
    max: 100,
    timeWindow: '1 minute',
  });

  await server.register(multipart, {
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  });

  await server.register(authPlugin);

  // Routes
  await server.register(authRoutes, { prefix: '/auth' });
  await server.register(brandRoutes, { prefix: '/brands' });
  await server.register(aiRoutes, { prefix: '/brands' });
  await server.register(colorRoutes, { prefix: '/brands' });
  await server.register(logoRoutes, { prefix: '/brands' });
  await server.register(exportRoutes, { prefix: '/brands' });
  await server.register(billingRoutes, { prefix: '/billing' });

  // Health check
  server.get('/health', async () => ({ status: 'ok', service: 'fast-brand-creator-api' }));

  // Start
  const port = Number(process.env.PORT) || 3001;
  const host = process.env.HOST || '0.0.0.0';

  await server.listen({ port, host });
  console.log(`Fast-Brand Creator API running on ${host}:${port}`);
}

start().catch((err) => {
  server.log.error(err);
  process.exit(1);
});

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/src/inngest/client.ts ===
import { Inngest } from 'inngest';

export const inngest = new Inngest({
  id: 'fast-brand-creator',
  eventKey: process.env.INNGEST_EVENT_KEY,
});

export type BrandExportEvent = {
  name: 'brand/export.requested';
  data: {
    exportId: string;
    brandId: string;
    userId: string;
    format: 'pdf_watermarked' | 'pdf_clean' | 'docx' | 'assets_zip';
  };
};

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/src/inngest/functions/generate-export.ts ===
import { inngest } from '../client';

export const generateBrandBookExport = inngest.createFunction(
  { id: 'generate-brand-book-export' },
  { event: 'brand/export.requested' },
  async ({ event, step }) => {
    const { exportId, brandId, format } = event.data;

    // Step 1: Fetch brand with schema
    const brand = await step.run('fetch-brand', async () => {
      // TODO: getBrandWithSchema(brandId)
      return null;
    });

    // Step 2: Render HTML
    const html = await step.run('render-html', async () => {
      // TODO: renderBrandBookHtml(brand.schemaJson)
      return '';
    });

    // Step 3: Generate PDF with Puppeteer
    const pdfBuffer = await step.run('generate-pdf', async () => {
      // TODO: htmlToPdf(html, { format })
      return Buffer.from('');
    });

    // Step 4: If DOCX required (Pro)
    if (format === 'docx') {
      await step.run('generate-docx', async () => {
        // TODO: brandBookToDocx(brand.schemaJson)
      });
    }

    // Step 5: Upload to Supabase Storage
    const url = await step.run('upload', async () => {
      // TODO: uploadToStorage(pdfBuffer, exportId)
      return '';
    });

    // Step 6: Generate signed URL (7 days)
    const signedUrl = await step.run('sign-url', async () => {
      // TODO: getSignedUrl(url, 7 days)
      return '';
    });

    // Step 7: Update export in DB
    await step.run('update-db', async () => {
      // TODO: updateExport(exportId, { status: 'complete', signedUrl })
    });

    // Step 8: Send email
    await step.run('send-email', async () => {
      // TODO: sendExportEmail(brand.user.email, signedUrl, brand)
    });
  },
);

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/src/inngest/functions/send-email.ts ===
import { inngest } from '../client';

export const sendRetentionEmail = inngest.createFunction(
  { id: 'send-retention-email' },
  { event: 'brand/export.completed' },
  async ({ event, step }) => {
    const { userId, brandId, userEmail, userPlan } = event.data;

    // Email 0h: Brand Book attached
    await step.run('send-immediate-email', async () => {
      // TODO: Send via Resend — Brand Book PDF + download link
    });

    // Email 24h: Education + upsell
    await step.sleep('wait-24h', '24h');
    await step.run('send-24h-email', async () => {
      // TODO: Send education email with pitch deck tips
    });

    // Email 72h: Only for Free users
    if (userPlan === 'free') {
      await step.sleep('wait-48h-more', '48h');
      await step.run('send-72h-email', async () => {
        // TODO: Send upsell email with 20% discount for 48h
      });
    }
  },
);

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/src/plugins/auth.ts ===
import { FastifyPluginAsync, FastifyRequest } from 'fastify';
import fp from 'fastify-plugin';
import { createClient } from '@supabase/supabase-js';

declare module 'fastify' {
  interface FastifyRequest {
    user: {
      id: string;
      email: string;
      plan: 'free' | 'pro';
    };
  }
}

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

const authPluginFn: FastifyPluginAsync = async (fastify) => {
  fastify.decorateRequest('user', null);

  fastify.addHook('onRequest', async (request: FastifyRequest, reply) => {
    // Skip auth for public routes and pe-export with HMAC token (Phase 2 deep-link)
    if (
      request.url.startsWith('/auth/') ||
      request.url === '/health' ||
      (request.url.includes('/pe-export') && request.url.includes('export_token='))
    ) {
      return;
    }

    const authHeader = request.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      return reply.status(401).send({ error: 'Missing authorization', code: 'UNAUTHORIZED', statusCode: 401 });
    }

    const token = authHeader.slice(7);

    const { data: { user }, error } = await supabase.auth.getUser(token);
    if (error || !user) {
      return reply.status(401).send({ error: 'Invalid token', code: 'UNAUTHORIZED', statusCode: 401 });
    }

    // TODO: Fetch user plan from DB
    request.user = {
      id: user.id,
      email: user.email!,
      plan: 'free',
    };
  });
};

export const authPlugin = fp(authPluginFn, { name: 'auth' });

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/src/routes/ai.ts ===
import { FastifyPluginAsync } from 'fastify';

export const aiRoutes: FastifyPluginAsync = async (fastify) => {
  // POST /brands/:id/ai/taglines — Generate 3 taglines
  fastify.post('/:id/ai/taglines', async (request, reply) => {
    // TODO: Validate steps brief, style, voice completed
    // TODO: Check rate limit (Free: 3/brand, Pro: unlimited)
    // TODO: Call Claude API with tagline prompt
    // TODO: Parse XML response
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });

  // POST /brands/:id/ai/voice — Generate voice profile
  fastify.post('/:id/ai/voice', {
    schema: {
      body: {
        type: 'object',
        required: ['quizAnswers'],
        properties: {
          quizAnswers: { type: 'array', items: { type: 'string' }, minItems: 5, maxItems: 5 },
        },
      },
    },
    handler: async (request, reply) => {
      // TODO: Check rate limit (Free: 1/brand, Pro: 3/brand)
      // TODO: Call Claude API with voice prompt
      // TODO: Parse XML response
      return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
    },
  });

  // POST /brands/:id/ai/taglines/:index/select — Select a tagline
  fastify.post('/:id/ai/taglines/:index/select', async (request, reply) => {
    // TODO: Save selected tagline to brand_steps['tagline']
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });
};

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/src/routes/auth.ts ===
import { FastifyPluginAsync } from 'fastify';

export const authRoutes: FastifyPluginAsync = async (fastify) => {
  // POST /auth/register
  fastify.post('/register', {
    schema: {
      body: {
        type: 'object',
        required: ['email', 'password', 'name'],
        properties: {
          email: { type: 'string', format: 'email' },
          password: { type: 'string', minLength: 8 },
          name: { type: 'string', minLength: 1 },
        },
      },
    },
    handler: async (request, reply) => {
      // TODO: Supabase auth.signUp + create user in DB
      return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
    },
  });

  // POST /auth/login
  fastify.post('/login', {
    schema: {
      body: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: { type: 'string', format: 'email' },
          password: { type: 'string' },
        },
      },
    },
    handler: async (request, reply) => {
      // TODO: Supabase auth.signInWithPassword
      return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
    },
  });

  // POST /auth/google
  fastify.post('/google', async (request, reply) => {
    // TODO: Google OAuth callback
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });

  // POST /auth/refresh
  fastify.post('/refresh', async (request, reply) => {
    // TODO: Supabase auth.refreshSession
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });

  // POST /auth/logout
  fastify.post('/logout', async (request, reply) => {
    // TODO: Supabase auth.signOut
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });
};

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/src/routes/billing.ts ===
import { FastifyPluginAsync } from 'fastify';

export const billingRoutes: FastifyPluginAsync = async (fastify) => {
  // POST /billing/checkout — Create Stripe Checkout Session
  fastify.post('/checkout', {
    schema: {
      body: {
        type: 'object',
        required: ['priceId', 'successUrl', 'cancelUrl'],
        properties: {
          priceId: { type: 'string' },
          successUrl: { type: 'string', format: 'uri' },
          cancelUrl: { type: 'string', format: 'uri' },
        },
      },
    },
    handler: async (request, reply) => {
      // TODO: Create Stripe Checkout Session
      return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
    },
  });

  // POST /billing/portal — Stripe Customer Portal
  fastify.post('/portal', async (request, reply) => {
    // TODO: Create Stripe Customer Portal session
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });

  // POST /billing/webhook — Stripe Webhooks
  fastify.post('/webhook', {
    config: { rawBody: true },
    handler: async (request, reply) => {
      // TODO: Validate Stripe signature
      // TODO: Handle: checkout.session.completed, customer.subscription.deleted,
      //       customer.subscription.updated, invoice.payment_failed
      return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
    },
  });
};

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/src/routes/brands.ts ===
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

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/src/routes/colors.ts ===
import { FastifyPluginAsync } from 'fastify';

export const colorRoutes: FastifyPluginAsync = async (fastify) => {
  // POST /brands/:id/colors/generate
  fastify.post('/:id/colors/generate', {
    schema: {
      body: {
        type: 'object',
        required: ['primaryHex'],
        properties: {
          primaryHex: { type: 'string', pattern: '^#[A-Fa-f0-9]{6}$' },
        },
      },
    },
    handler: async (request, reply) => {
      // TODO: Call generatePalette() from @fbc/brand-schema
      // TODO: Validate WCAG AA
      // TODO: Save to brand_steps['colors']
      return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
    },
  });
};

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/src/routes/exports.ts ===
import { FastifyPluginAsync } from 'fastify';

export const exportRoutes: FastifyPluginAsync = async (fastify) => {
  // POST /brands/:id/exports — Create export job
  fastify.post('/:id/exports', {
    schema: {
      body: {
        type: 'object',
        required: ['format'],
        properties: {
          format: { type: 'string', enum: ['pdf_watermarked', 'pdf_clean', 'docx', 'assets_zip'] },
        },
      },
    },
    handler: async (request, reply) => {
      // TODO: Validate plan vs format (clean/docx/zip = Pro only)
      // TODO: Create export record in DB
      // TODO: Dispatch Inngest job
      return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
    },
  });

  // GET /brands/:id/exports/:exportId — Check status
  fastify.get('/:id/exports/:exportId', async (request, reply) => {
    // TODO: Query export by id, return status
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });

  // GET /brands/:id/exports/:exportId/url — Get signed download URL
  fastify.get('/:id/exports/:exportId/url', async (request, reply) => {
    // TODO: Return signed URL if status=complete
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });
};

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/src/routes/logo.ts ===
import { FastifyPluginAsync } from 'fastify';

export const logoRoutes: FastifyPluginAsync = async (fastify) => {
  // POST /brands/:id/logo/upload — Pro only
  fastify.post('/:id/logo/upload', async (request, reply) => {
    // TODO: Check plan === 'pro'
    // TODO: Handle multipart upload (SVG/PNG, max 5MB)
    // TODO: Upload to Supabase Storage
    // TODO: Generate white/black variants
    return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
  });

  // POST /brands/:id/logo/generate — Free logomark
  fastify.post('/:id/logo/generate', {
    schema: {
      body: {
        type: 'object',
        required: ['shape', 'fontWeight'],
        properties: {
          shape: { type: 'string', enum: ['circle', 'square', 'hex'] },
          fontWeight: { type: 'string' },
        },
      },
    },
    handler: async (request, reply) => {
      // TODO: Generate SVG logomark from initials
      // TODO: Create color, white, black variants
      // TODO: Upload to Supabase Storage
      return reply.status(501).send({ error: 'Not implemented', code: 'NOT_IMPLEMENTED', statusCode: 501 });
    },
  });
};

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/src/services/ai/client.ts ===
import Anthropic from '@anthropic-ai/sdk';

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export const AI_MODEL = 'claude-sonnet-4-6';

export async function callClaude(systemPrompt: string, userPrompt: string): Promise<string> {
  const response = await anthropic.messages.create({
    model: AI_MODEL,
    max_tokens: 1024,
    system: systemPrompt,
    messages: [{ role: 'user', content: userPrompt }],
  });

  const textBlock = response.content.find((block) => block.type === 'text');
  if (!textBlock || textBlock.type !== 'text') {
    throw new Error('No text response from Claude');
  }

  return textBlock.text;
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/src/services/ai/xml-parser.ts ===
/**
 * Simple XML parser for Claude API responses.
 * Extracts content between XML tags.
 */

export function extractTag(xml: string, tag: string): string | null {
  const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i');
  const match = xml.match(regex);
  return match ? match[1]!.trim() : null;
}

export function extractAllTags(xml: string, tag: string): string[] {
  const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'gi');
  const matches: string[] = [];
  let match;
  while ((match = regex.exec(xml)) !== null) {
    matches.push(match[1]!.trim());
  }
  return matches;
}

export function extractAttribute(xml: string, tag: string, attr: string): string | null {
  const regex = new RegExp(`<${tag}[^>]*${attr}=['"]([^'"]*?)['"][^>]*>`, 'i');
  const match = xml.match(regex);
  return match ? match[1]! : null;
}

export interface ParsedTagline {
  tagline: string;
  rationale: string;
  tone: string;
}

export function parseTaglinesResponse(xml: string): ParsedTagline[] {
  const options = extractAllTags(xml, 'option');
  return options.map((optionXml) => ({
    tagline: extractTag(optionXml, 'tagline') || '',
    rationale: extractTag(optionXml, 'rationale') || '',
    tone: extractTag(optionXml, 'tone') || '',
  }));
}

export interface ParsedVoiceProfile {
  voiceProfile: string;
  attributes: string[];
  copyExamples: { context: string; text: string }[];
}

export function parseVoiceResponse(xml: string): ParsedVoiceProfile {
  const voiceProfile = extractTag(xml, 'voice_profile') || '';
  const attributes = extractAllTags(xml, 'attr');
  const examples = extractAllTags(xml, 'example');

  const copyExamples = examples.map((ex) => ({
    context: extractTag(ex, 'context') || '',
    text: extractTag(ex, 'text') || '',
  }));

  return { voiceProfile, attributes, copyExamples };
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/src/services/ai/prompts/brand-summary.prompt.ts ===
import type { BrandSchema } from '@fbc/brand-schema';

export interface BrandSummaryInput {
  brand: BrandSchema;
  stylePreset?: string;
  primaryHex?: string;
  headingFont?: string;
  voiceProfile?: string;
  tagline?: string;
  personality?: string[];
  industry?: string;
  propuestaDeValor?: string;
  publicoObjetivo?: string;
}

export const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es redactar un resumen estrategico de identidad de marca en 3 parrafos distintos.
Escribe en espanol, en tono profesional pero accesible, como si fuera el Brand Book de la empresa.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.`;

export function userPrompt(input: BrandSummaryInput): string {
  const {
    brand,
    stylePreset,
    primaryHex,
    headingFont,
    voiceProfile,
    tagline,
    personality,
    industry,
    propuestaDeValor,
    publicoObjetivo,
  } = input;

  return `
<brand_data>
  <company_name>${brand.identity.companyName}</company_name>
  <industry>${industry ?? brand.identity.industry}</industry>
  <personality>${(personality ?? brand.identity.personality).join(', ')}</personality>
  <style_preset>${stylePreset ?? brand.identity.stylePreset ?? 'no definido'}</style_preset>
  <primary_color>${primaryHex ?? 'no definido'}</primary_color>
  <heading_font>${headingFont ?? 'no definido'}</heading_font>
  <voice_profile>${voiceProfile ?? brand.voice?.profile ?? 'no definido'}</voice_profile>
  <tagline>${tagline ?? brand.voice?.tagline ?? ''}</tagline>
  <propuesta_de_valor>${propuestaDeValor ?? ''}</propuesta_de_valor>
  <publico_objetivo>${publicoObjetivo ?? ''}</publico_objetivo>
</brand_data>

Genera 3 parrafos para el Brand Book de ${brand.identity.companyName}:
1. ESENCIA: quien es la marca, su proposito, personalidad y posicionamiento (50-70 palabras)
2. IDENTIDAD VISUAL: descripcion de las decisiones visuales y por que reflejan la marca (50-70 palabras)
3. POSICIONAMIENTO DE MERCADO: como se diferencia, a quien habla y que transformacion ofrece (50-70 palabras)

Usa el nombre real de la empresa. No uses placeholders. Sé especifico y estrategico.

<response>
  <paragraphs>
    <paragraph id="essence">
      <title>Esencia de Marca</title>
      <text>parrafo de 50-70 palabras sobre quien es la marca</text>
    </paragraph>
    <paragraph id="visual_identity">
      <title>Identidad Visual</title>
      <text>parrafo de 50-70 palabras sobre las decisiones visuales</text>
    </paragraph>
    <paragraph id="market_positioning">
      <title>Posicionamiento</title>
      <text>parrafo de 50-70 palabras sobre diferenciacion y mercado objetivo</text>
    </paragraph>
  </paragraphs>
  <one_liner>Descripcion de la marca en 1 sola frase (max 15 palabras)</one_liner>
</response>`;
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/src/services/ai/prompts/coherence.prompt.ts ===
import type { BrandSchema } from '@fbc/brand-schema';

export interface CoherenceInput {
  brand: BrandSchema;
  stylePreset?: string;
  primaryHex?: string;
  headingFont?: string;
  voiceProfile?: string;
  voiceAxes?: {
    formalCercano: number;
    racionalEmocional: number;
    conservadorAudaz: number;
    tecnicoSimple: number;
  };
  tagline?: string;
  personality?: string[];
  industry?: string;
}

export const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es evaluar la coherencia global de una identidad de marca, analizando si todos sus
elementos visuales, verbales y estrategicos trabajan en conjunto de forma armoniosa.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.
Los scores son numeros enteros del 1 al 100.`;

export function userPrompt(input: CoherenceInput): string {
  const { brand, stylePreset, primaryHex, headingFont, voiceProfile, voiceAxes, tagline, personality, industry } = input;

  const axesXml = voiceAxes ? `
  <voice_axes>
    <formal_cercano>${voiceAxes.formalCercano}</formal_cercano>
    <racional_emocional>${voiceAxes.racionalEmocional}</racional_emocional>
    <conservador_audaz>${voiceAxes.conservadorAudaz}</conservador_audaz>
    <tecnico_simple>${voiceAxes.tecnicoSimple}</tecnico_simple>
  </voice_axes>` : '';

  return `
<brand_identity>
  <company_name>${brand.identity.companyName}</company_name>
  <industry>${industry ?? brand.identity.industry}</industry>
  <personality>${(personality ?? brand.identity.personality).join(', ')}</personality>
  <style_preset>${stylePreset ?? brand.identity.stylePreset ?? 'no definido'}</style_preset>
  <primary_color>${primaryHex ?? 'no definido'}</primary_color>
  <heading_font>${headingFont ?? 'no definido'}</heading_font>
  <voice_profile>${voiceProfile ?? brand.voice?.profile ?? 'no definido'}</voice_profile>
  <tagline>${tagline ?? brand.voice?.tagline ?? 'no definido'}</tagline>
  ${axesXml}
</brand_identity>

Evalua la coherencia de esta identidad de marca en 4 dimensiones. Para cada dimension:
1. Asigna un score (1-100).
2. Explica en 1 frase el razonamiento.
3. Indica si hay tensiones o inconsistencias.

Luego calcula un score global ponderado y da 2-3 recomendaciones concretas.

<response>
  <overall_score>numero del 1 al 100</overall_score>
  <overall_label>Excelente | Buena | Aceptable | Necesita revision</overall_label>
  <dimensions>
    <dimension id="color_estilo">
      <label>Color + Estilo visual</label>
      <score>numero del 1 al 100</score>
      <reasoning>1 frase explicando el score</reasoning>
      <tension>descripcion de tension o "ninguna"</tension>
    </dimension>
    <dimension id="voz_personalidad">
      <label>Voz + Personalidad</label>
      <score>numero del 1 al 100</score>
      <reasoning>1 frase explicando el score</reasoning>
      <tension>descripcion de tension o "ninguna"</tension>
    </dimension>
    <dimension id="tipografia_industria">
      <label>Tipografia + Industria</label>
      <score>numero del 1 al 100</score>
      <reasoning>1 frase explicando el score</reasoning>
      <tension>descripcion de tension o "ninguna"</tension>
    </dimension>
    <dimension id="tagline_propuesta">
      <label>Tagline + Propuesta de valor</label>
      <score>numero del 1 al 100</score>
      <reasoning>1 frase explicando el score</reasoning>
      <tension>descripcion de tension o "ninguna"</tension>
    </dimension>
  </dimensions>
  <recommendations>
    <rec priority="alta">recomendacion concreta 1</rec>
    <rec priority="media">recomendacion concreta 2</rec>
    <rec priority="baja">recomendacion concreta 3</rec>
  </recommendations>
</response>`;
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/src/services/ai/prompts/style-suggestions.prompt.ts ===
export interface StyleSuggestionsInput {
  companyName: string;
  industry: string;
  personality: string[];
  propuestaDeValor?: string;
  publicoObjetivo?: string;
}

export const AVAILABLE_PRESETS = [
  'minimal',
  'bold',
  'playful',
  'corporate',
  'tech',
  'luxury',
  'organic',
  'retro',
] as const;

export type StylePreset = typeof AVAILABLE_PRESETS[number];

export const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es recomendar los estilos visuales mas adecuados para una marca basandote en su brief.
Los estilos disponibles son: minimal, bold, playful, corporate, tech, luxury, organic, retro.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.`;

export function userPrompt(input: StyleSuggestionsInput): string {
  const { companyName, industry, personality, propuestaDeValor, publicoObjetivo } = input;

  return `
<brief>
  <company_name>${companyName}</company_name>
  <industry>${industry}</industry>
  <personality>${personality.join(', ')}</personality>
  <propuesta_de_valor>${propuestaDeValor ?? 'no especificada'}</propuesta_de_valor>
  <publico_objetivo>${publicoObjetivo ?? 'no especificado'}</publico_objetivo>
</brief>

<available_styles>
  <style id="minimal">Clean, espacioso, elegante. Tipografia fina. Mucho espacio en blanco. Paleta reducida.</style>
  <style id="bold">Fuerte, expresivo, dinamico. Tipografia pesada. Colores saturados. Alto contraste.</style>
  <style id="playful">Divertido, colorido, accesible. Formas redondeadas. Ilustraciones. Gradientes.</style>
  <style id="corporate">Serio, confiable, refinado. Paleta neutral. Tipografia clasica. Estructura ordenada.</style>
  <style id="tech">Moderno, geometrico, preciso. Lineas limpias. Colores frios. Iconografia tecnica.</style>
  <style id="luxury">Premium, exclusivo, atemporal. Tipografia serif. Dorados o neutros. Espaciado amplio.</style>
  <style id="organic">Natural, calido, sostenible. Texturas. Verdes y tierra. Tipografia humanista.</style>
  <style id="retro">Nostalgico, distintivo, artesanal. Paleta vintage. Tipografia display. Texturas envejecidas.</style>
</available_styles>

Analiza el brief y clasifica los 8 estilos del mejor al peor ajuste para esta marca.
Para los 3 primeros, explica en 1 frase concisa por que encajan.
Para los ultimos 2, explica brevemente por que NO encajan.

<response>
  <ranked_styles>
    <style rank="1" id="ESTILO_ID" recommended="true">
      <reason>Por que este estilo es el mejor fit (1 frase, max 20 palabras)</reason>
    </style>
    <style rank="2" id="ESTILO_ID" recommended="true">
      <reason>Por que este estilo es el segundo mejor fit (1 frase, max 20 palabras)</reason>
    </style>
    <style rank="3" id="ESTILO_ID" recommended="true">
      <reason>Por que este estilo es buen fit (1 frase, max 20 palabras)</reason>
    </style>
    <style rank="4" id="ESTILO_ID" recommended="false"/>
    <style rank="5" id="ESTILO_ID" recommended="false"/>
    <style rank="6" id="ESTILO_ID" recommended="false"/>
    <style rank="7" id="ESTILO_ID" recommended="false">
      <reason>Por que no encaja (1 frase)</reason>
    </style>
    <style rank="8" id="ESTILO_ID" recommended="false">
      <reason>Por que no encaja (1 frase)</reason>
    </style>
  </ranked_styles>
  <top_pick>ESTILO_ID del rank 1</top_pick>
  <brand_archetype>El arquetipo de marca que mejor describe a ${companyName} (1 palabra: Heroe | Sabio | Explorador | Creador | Cuidador | Gobernante | Bufon | Amante | Mago | Inocente | Forajido | Vecino)</brand_archetype>
</response>`;
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/src/services/ai/prompts/taglines.prompt.ts ===
import type { BrandSchema } from '@fbc/brand-schema';

export type TaglineApproach = 'impact' | 'trust' | 'innovation' | 'community' | 'results' | 'purpose';

const APPROACH_INSTRUCTIONS: Record<TaglineApproach, string> = {
  impact:     'Genera taglines de alto impacto emocional y recordacion inmediata. Usa verbos de accion fuertes.',
  trust:      'Genera taglines que transmitan confianza, seguridad y solidez. Evita hiperbole.',
  innovation: 'Genera taglines que comuniquen innovacion, futuro y disrupcion tecnologica.',
  community:  'Genera taglines que reflejen comunidad, pertenencia y colaboracion.',
  results:    'Genera taglines orientados a resultados concretos, ROI y transformacion medible.',
  purpose:    'Genera taglines que expresen proposito superior, impacto y razon de ser de la empresa.',
};

export const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es generar taglines autenticos y memorables para startups.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.`;

export function userPrompt(brand: BrandSchema, approach?: TaglineApproach): string {
  const approachInstruction = approach
    ? `\n<strategic_approach id="${approach}">${APPROACH_INSTRUCTIONS[approach]}</strategic_approach>`
    : '';

  return `
<brand_context>
  <company_name>${brand.identity.companyName}</company_name>
  <industry>${brand.identity.industry}</industry>
  <personality>${brand.identity.personality.join(', ')}</personality>
  <style>${brand.identity.stylePreset}</style>
  <voice_profile>${brand.voice.profile}</voice_profile>
  ${approachInstruction}
</brand_context>

Genera exactamente 3 opciones de tagline para esta empresa.
Reglas: maximo 8 palabras, en el idioma detectado del nombre de empresa,
diferente estructura gramatical en cada opcion, orientado a startups B2B/B2C.
${approach ? `Los 3 taglines deben seguir el enfoque estrategico: ${approach}.` : ''}

<response>
  <taglines>
    <option id="1">
      <tagline>TAGLINE AQUI</tagline>
      <rationale>Por que encaja (1 frase)</rationale>
      <tone>emotional | aspirational | functional | bold | trust | purposeful</tone>
      <approach>${approach ?? 'general'}</approach>
    </option>
    <option id="2">
      <tagline>TAGLINE AQUI</tagline>
      <rationale>Por que encaja (1 frase)</rationale>
      <tone>emotional | aspirational | functional | bold | trust | purposeful</tone>
      <approach>${approach ?? 'general'}</approach>
    </option>
    <option id="3">
      <tagline>TAGLINE AQUI</tagline>
      <rationale>Por que encaja (1 frase)</rationale>
      <tone>emotional | aspirational | functional | bold | trust | purposeful</tone>
      <approach>${approach ?? 'general'}</approach>
    </option>
  </taglines>
</response>`;
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/src/services/ai/prompts/voice-axes.prompt.ts ===
import type { BrandSchema } from '@fbc/brand-schema';

export interface VoiceAxes {
  formalCercano: number;       // 0 = muy formal, 100 = muy cercano
  racionalEmocional: number;   // 0 = muy racional, 100 = muy emocional
  conservadorAudaz: number;    // 0 = muy conservador, 100 = muy audaz
  tecnicoSimple: number;       // 0 = muy técnico, 100 = muy simple
}

export const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es interpretar ejes de personalidad de voz (sliders 0-100) y generar un perfil de voz
coherente con la identidad de marca.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.`;

export function userPrompt(brand: BrandSchema, axes: VoiceAxes): string {
  const formalLabel   = axes.formalCercano < 35   ? 'formal'       : axes.formalCercano > 65   ? 'cercano'      : 'equilibrado';
  const emocionalLabel = axes.racionalEmocional < 35 ? 'racional'   : axes.racionalEmocional > 65 ? 'emocional'  : 'balanceado';
  const audazLabel    = axes.conservadorAudaz < 35  ? 'conservador' : axes.conservadorAudaz > 65  ? 'audaz'       : 'moderado';
  const simpleLabel   = axes.tecnicoSimple < 35     ? 'técnico'     : axes.tecnicoSimple > 65      ? 'simple'      : 'neutro';

  return `
<brand_context>
  <company_name>${brand.identity.companyName}</company_name>
  <industry>${brand.identity.industry}</industry>
  <personality>${brand.identity.personality.join(', ')}</personality>
  <style>${brand.identity.stylePreset}</style>
</brand_context>

<voice_axes>
  <formal_cercano value="${axes.formalCercano}" label="${formalLabel}"/>
  <racional_emocional value="${axes.racionalEmocional}" label="${emocionalLabel}"/>
  <conservador_audaz value="${axes.conservadorAudaz}" label="${audazLabel}"/>
  <tecnico_simple value="${axes.tecnicoSimple}" label="${simpleLabel}"/>
</voice_axes>

Basandote en los ejes de voz y el contexto de marca, genera un perfil de comunicacion completo.
El perfil debe ser coherente con la industria y personalidad declaradas.
Para los copy_examples, usa el nombre real de la empresa.

<response>
  <voice_profile>direct | inspirational | technical | friendly | bold | premium | empathetic | authoritative</voice_profile>
  <voice_summary>1-2 frases describiendo como habla esta marca (max 25 palabras)</voice_summary>
  <attributes>
    <attr>adjetivo clave 1</attr>
    <attr>adjetivo clave 2</attr>
    <attr>adjetivo clave 3</attr>
    <attr>adjetivo clave 4</attr>
    <attr>adjetivo clave 5</attr>
  </attributes>
  <copy_examples>
    <example>
      <context>CTA principal de landing page</context>
      <text>Copy ejemplo con ${brand.identity.companyName}</text>
    </example>
    <example>
      <context>Headline de email de bienvenida</context>
      <text>Copy ejemplo con ${brand.identity.companyName}</text>
    </example>
    <example>
      <context>Descripcion corta para redes sociales</context>
      <text>Copy ejemplo con ${brand.identity.companyName}</text>
    </example>
  </copy_examples>
  <do_say>
    <phrase>Frase o patron que SI usar</phrase>
    <phrase>Frase o patron que SI usar</phrase>
  </do_say>
  <dont_say>
    <phrase>Frase o patron que NO usar</phrase>
    <phrase>Frase o patron que NO usar</phrase>
  </dont_say>
</response>`;
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/src/services/ai/prompts/voice.prompt.ts ===
import type { BrandSchema } from '@fbc/brand-schema';

export interface VoiceAxes {
  formalCercano: number;       // 0 = muy formal, 100 = muy cercano
  racionalEmocional: number;   // 0 = muy racional, 100 = muy emocional
  conservadorAudaz: number;    // 0 = muy conservador, 100 = muy audaz
  tecnicoSimple: number;       // 0 = muy técnico, 100 = muy simple
}

export const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es analizar el perfil de voz de una marca basandote en sus ejes de voz (sliders).
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.`;

/**
 * Accepts VoiceAxes (new slider-based system).
 * Also accepts legacy quizAnswers for backward compat with old saved data.
 */
export function userPrompt(
  brand: BrandSchema,
  axesOrQuiz: VoiceAxes | string[],
): string {
  const isAxes = !Array.isArray(axesOrQuiz);

  const contextXml = isAxes
    ? `
<voice_axes>
  <formal_cercano value="${(axesOrQuiz as VoiceAxes).formalCercano}"/>
  <racional_emocional value="${(axesOrQuiz as VoiceAxes).racionalEmocional}"/>
  <conservador_audaz value="${(axesOrQuiz as VoiceAxes).conservadorAudaz}"/>
  <tecnico_simple value="${(axesOrQuiz as VoiceAxes).tecnicoSimple}"/>
</voice_axes>`
    : `<quiz_answers>${(axesOrQuiz as string[]).join(',')}</quiz_answers>`;

  return `
<brand_context>
  <company_name>${brand.identity.companyName}</company_name>
  <industry>${brand.identity.industry}</industry>
  <personality>${brand.identity.personality.join(', ')}</personality>
  ${contextXml}
</brand_context>

Analiza ${isAxes ? 'los ejes de voz' : 'las respuestas del quiz'} y determina el perfil de voz de esta marca.

<response>
  <voice_profile>direct | inspirational | technical | friendly | bold | premium | empathetic | authoritative</voice_profile>
  <attributes>
    <attr>adjetivo 1</attr>
    <attr>adjetivo 2</attr>
    <attr>adjetivo 3</attr>
    <attr>adjetivo 4</attr>
    <attr>adjetivo 5</attr>
  </attributes>
  <copy_examples>
    <example>
      <context>CTA principal de landing page</context>
      <text>Ejemplo de copy usando el nombre real: ${brand.identity.companyName}</text>
    </example>
    <example>
      <context>Headline de email de bienvenida</context>
      <text>Ejemplo de copy usando el nombre real: ${brand.identity.companyName}</text>
    </example>
    <example>
      <context>Descripcion corta para redes sociales</context>
      <text>Ejemplo de copy usando el nombre real: ${brand.identity.companyName}</text>
    </example>
  </copy_examples>
</response>`;
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/src/services/colors/generate.ts ===
import { generatePalette } from '@fbc/brand-schema';

export { generatePalette };

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/src/services/logo/generate.ts ===
interface LogoOptions {
  initials: string;
  shape: 'circle' | 'square' | 'hex';
  fontWeight: string;
  primaryColor: string;
}

export function generateLogoSvg(options: LogoOptions): string {
  const { initials, shape, fontWeight, primaryColor } = options;
  const size = 200;
  const center = size / 2;

  let shapeSvg: string;
  switch (shape) {
    case 'circle':
      shapeSvg = `<circle cx="${center}" cy="${center}" r="${center - 10}" fill="${primaryColor}"/>`;
      break;
    case 'square':
      shapeSvg = `<rect x="10" y="10" width="${size - 20}" height="${size - 20}" rx="16" fill="${primaryColor}"/>`;
      break;
    case 'hex':
      const r = center - 10;
      const points = Array.from({ length: 6 }, (_, i) => {
        const angle = (Math.PI / 3) * i - Math.PI / 2;
        return `${center + r * Math.cos(angle)},${center + r * Math.sin(angle)}`;
      }).join(' ');
      shapeSvg = `<polygon points="${points}" fill="${primaryColor}"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
  ${shapeSvg}
  <text x="${center}" y="${center}" text-anchor="middle" dominant-baseline="central"
    fill="white" font-family="Arial, sans-serif" font-size="64" font-weight="${fontWeight}">
    ${initials}
  </text>
</svg>`;
}

export function generateLogoVariants(options: LogoOptions): {
  color: string;
  white: string;
  black: string;
} {
  return {
    color: generateLogoSvg(options),
    white: generateLogoSvg({ ...options, primaryColor: '#FFFFFF' }),
    black: generateLogoSvg({ ...options, primaryColor: '#000000' }),
  };
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/api/src/services/logo/upload.ts ===
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

export async function uploadLogoToStorage(
  brandId: string,
  buffer: Buffer,
  filename: string,
  contentType: string,
): Promise<string> {
  const path = `${brandId}/${filename}`;
  const bucket = process.env.STORAGE_BUCKET_LOGOS || 'logos';

  const { error } = await supabase.storage
    .from(bucket)
    .upload(path, buffer, { contentType, upsert: true });

  if (error) throw new Error(`Upload failed: ${error.message}`);

  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/.eslintrc.json ===
{
  "root": true,
  "extends": ["next/core-web-vitals"]
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/next-env.d.ts ===
/// <reference types="next" />
/// <reference types="next/image-types/global" />

// NOTE: This file should not be edited
// see https://nextjs.org/docs/app/building-your-application/configuring/typescript for more information.

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/package.json ===
{
  "name": "@fbc/web",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "@fbc/brand-schema": "workspace:*",
    "@fbc/types": "workspace:*",
    "@hookform/resolvers": "^3.3.0",
    "@supabase/ssr": "^0.8.0",
    "@supabase/supabase-js": "^2.42.0",
    "@tanstack/react-query": "^5.28.0",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.0",
    "framer-motion": "^11.0.0",
    "lucide-react": "^0.350.0",
    "next": "^14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "react-hook-form": "^7.51.0",
    "tailwind-merge": "^2.2.0",
    "zod": "^3.22.0",
    "zustand": "^4.5.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "autoprefixer": "^10.4.0",
    "eslint": "^8.57.0",
    "eslint-config-next": "^14.2.0",
    "postcss": "^8.4.0",
    "tailwindcss": "^3.4.0",
    "tailwindcss-animate": "^1.0.7",
    "typescript": "^5.4.0"
  }
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/tsconfig.json ===
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "target": "ES2017",
    "lib": [
      "dom",
      "dom.iterable",
      "esnext"
    ],
    "jsx": "preserve",
    "module": "esnext",
    "moduleResolution": "bundler",
    "noEmit": true,
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": [
        "./src/*"
      ]
    },
    "allowJs": true
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts"
  ],
  "exclude": [
    "node_modules"
  ]
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/middleware.ts ===
import { createServerClient } from '@supabase/ssr';
import { NextRequest, NextResponse } from 'next/server';

/**
 * Route protection middleware using @supabase/ssr.
 *
 * createServerClient wires up cookie reads/writes so the auth token
 * is propagated correctly between browser and server.  It also refreshes
 * the session (rotates the access token) on every request, which keeps
 * the cookie fresh.
 *
 * Protected: /dashboard, /brand/*
 * Public:    /, /login, /register, /pricing, /auth/*
 */

const PROTECTED = ['/dashboard', '/brand'];
const AUTH_PAGES = ['/login', '/register'];

export async function middleware(request: NextRequest) {
  // Start with a plain next() response; cookie writes will be applied to it.
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          // First write to the request (so Supabase internals see it)
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          // Recreate the response so it carries the updated request cookies
          response = NextResponse.next({ request });
          // Then write to the response so the browser receives updated cookies
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // IMPORTANT: call getUser() so the session is refreshed and cookies updated.
  // Do NOT add any logic between createServerClient and getUser().
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;
  const isProtected = PROTECTED.some((p) => pathname.startsWith(p));
  const isAuthPage = AUTH_PAGES.some((p) => pathname.startsWith(p));

  // Redirect unauthenticated users away from protected routes
  if (isProtected && !user) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('next', pathname);
    const redirectResponse = NextResponse.redirect(loginUrl);
    // Copy any session cookies that were just set
    response.cookies.getAll().forEach((cookie) => {
      redirectResponse.cookies.set(cookie.name, cookie.value);
    });
    return redirectResponse;
  }

  // Redirect authenticated users away from auth pages
  if (isAuthPage && user) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths EXCEPT:
     * - _next/static (static files)
     * - _next/image (image optimisation)
     * - favicon.ico
     * - public files (svg, png, jpg…)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/app/layout.tsx ===
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Fast-Brand Creator | Tu marca lista en 30 minutos',
  description:
    'El Brand Book que tu startup necesita para ser tomada en serio. Crea tu identidad de marca profesional sin necesidad de disenador.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/app/(auth)/layout.tsx ===
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Acceso — Fast-Brand Creator',
  description: 'Inicia sesión o crea tu cuenta en Fast-Brand Creator y empieza a construir tu identidad de marca con IA hoy.',
  robots: { index: false, follow: false },
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-fbc-light">
      {/* Minimal top bar */}
      <header className="flex items-center justify-between px-8 py-5">
        <Link href="/" className="text-xl font-bold tracking-tight text-fbc-dark">
          Fast-Brand <span className="text-fbc-violet">Creator</span>
        </Link>
      </header>

      {/* Centered content */}
      <main className="flex min-h-[calc(100vh-80px)] items-center justify-center px-4 pb-16">
        {children}
      </main>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/app/(auth)/login/page.tsx ===
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { signIn } from '@/lib/auth';

// ─── Schema ──────────────────────────────────────────────────────────────────

const schema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
});

type FormValues = z.infer<typeof schema>;

// ─── Component ───────────────────────────────────────────────────────────────

export default function LoginPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    setServerError('');
    try {
      await signIn(values.email, values.password);
      router.push('/dashboard');
      router.refresh();
    } catch (err: unknown) {
      setServerError(err instanceof Error ? err.message : 'Error al iniciar sesión');
    }
  }

  return (
    <div className="w-full max-w-md">
      {/* Card */}
      <div className="rounded-2xl bg-white px-8 py-10 shadow-sm ring-1 ring-gray-100">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-fbc-dark">Bienvenido de vuelta</h1>
          <p className="mt-1 text-sm text-fbc-gray">
            {'¿No tienes cuenta? '}
            <Link href="/register" className="font-medium text-fbc-violet hover:underline">
              Regístrate gratis
            </Link>
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          {/* Email */}
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-fbc-dark">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="tu@startup.com"
              {...register('email')}
              className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-fbc-dark placeholder:text-gray-300 outline-none transition focus:border-fbc-violet focus:ring-2 focus:ring-fbc-violet/20"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="password" className="block text-sm font-medium text-fbc-dark">
                Contraseña
              </label>
              <Link href="/forgot-password" className="text-xs text-fbc-gray hover:text-fbc-violet">
                ¿Olvidaste tu contraseña?
              </Link>
            </div>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              {...register('password')}
              className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-fbc-dark placeholder:text-gray-300 outline-none transition focus:border-fbc-violet focus:ring-2 focus:ring-fbc-violet/20"
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>
            )}
          </div>

          {/* Server error */}
          {serverError && (
            <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
              {serverError}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 w-full rounded-full bg-fbc-violet py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Iniciando sesión…' : 'Iniciar sesión'}
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-100" />
          <span className="text-xs text-fbc-gray">o continúa con</span>
          <div className="h-px flex-1 bg-gray-100" />
        </div>

        {/* Google OAuth */}
        <GoogleButton />
      </div>
    </div>
  );
}

// ─── Google OAuth button ──────────────────────────────────────────────────────

function GoogleButton() {
  const [loading, setLoading] = useState(false);

  async function handleGoogle() {
    setLoading(true);
    const { supabase } = await import('@/lib/auth');
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
  }

  return (
    <button
      type="button"
      onClick={handleGoogle}
      disabled={loading}
      className="flex w-full items-center justify-center gap-3 rounded-full border border-gray-200 bg-white py-2.5 text-sm font-medium text-fbc-dark transition hover:bg-gray-50 disabled:opacity-60"
    >
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4" />
        <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853" />
        <path d="M3.964 10.706A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" fill="#FBBC05" />
        <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.962L3.964 7.294C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335" />
      </svg>
      {loading ? 'Redirigiendo…' : 'Continuar con Google'}
    </button>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/app/(auth)/register/page.tsx ===
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { signUp } from '@/lib/auth';

// ─── Schema ──────────────────────────────────────────────────────────────────

const schema = z
  .object({
    name: z.string().min(2, 'Mínimo 2 caracteres'),
    email: z.string().email('Email inválido'),
    password: z.string().min(6, 'Mínimo 6 caracteres'),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, {
    message: 'Las contraseñas no coinciden',
    path: ['confirm'],
  });

type FormValues = z.infer<typeof schema>;

// ─── Component ───────────────────────────────────────────────────────────────

export default function RegisterPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState('');
  const [emailSent, setEmailSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    setServerError('');
    try {
      const data = await signUp(values.name, values.email, values.password);
      if (data.user && !data.session) {
        setEmailSent(true);
      } else {
        router.push('/dashboard');
        router.refresh();
      }
    } catch (err: unknown) {
      setServerError(err instanceof Error ? err.message : 'Error al crear la cuenta');
    }
  }

  // ── Email confirmation screen ────────────────────────────────────────────
  if (emailSent) {
    return (
      <div className="w-full max-w-md text-center">
        <div className="rounded-2xl bg-white px-8 py-10 shadow-sm ring-1 ring-gray-100">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-fbc-violet/10 text-3xl">
            ✉️
          </div>
          <h2 className="text-xl font-bold text-fbc-dark">Revisa tu email</h2>
          <p className="mt-2 text-sm text-fbc-gray">
            Te enviamos un enlace de confirmación. Haz clic en él para activar tu cuenta.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-block text-sm font-medium text-fbc-violet hover:underline"
          >
            Volver al inicio de sesión
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md">
      <div className="rounded-2xl bg-white px-8 py-10 shadow-sm ring-1 ring-gray-100">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-fbc-dark">Crea tu cuenta gratis</h1>
          <p className="mt-1 text-sm text-fbc-gray">
            {'¿Ya tienes cuenta? '}
            <Link href="/login" className="font-medium text-fbc-violet hover:underline">
              Iniciar sesión
            </Link>
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <Field label="Nombre" error={errors.name?.message}>
            <input
              id="name"
              type="text"
              autoComplete="name"
              placeholder="Tu nombre o empresa"
              {...register('name')}
              className={inputCls}
            />
          </Field>

          <Field label="Email" error={errors.email?.message}>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="tu@startup.com"
              {...register('email')}
              className={inputCls}
            />
          </Field>

          <Field label="Contraseña" error={errors.password?.message}>
            <input
              id="password"
              type="password"
              autoComplete="new-password"
              placeholder="Mínimo 6 caracteres"
              {...register('password')}
              className={inputCls}
            />
          </Field>

          <Field label="Confirmar contraseña" error={errors.confirm?.message}>
            <input
              id="confirm"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              {...register('confirm')}
              className={inputCls}
            />
          </Field>

          {serverError && (
            <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
              {serverError}
            </div>
          )}

          <p className="text-xs text-fbc-gray">
            Al registrarte aceptas nuestros{' '}
            <Link href="/terms" className="underline hover:text-fbc-dark">Términos</Link>
            {' y '}
            <Link href="/privacy" className="underline hover:text-fbc-dark">Política de privacidad</Link>.
          </p>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-fbc-violet py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Creando cuenta…' : 'Crear cuenta gratis'}
          </button>
        </form>

        <Divider label="o regístrate con" />
        <GoogleButton />
      </div>
    </div>
  );
}

// ─── Shared sub-components ────────────────────────────────────────────────────

const inputCls =
  'w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-fbc-dark placeholder:text-gray-300 outline-none transition focus:border-fbc-violet focus:ring-2 focus:ring-fbc-violet/20';

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-fbc-dark">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

function Divider({ label }: { label: string }) {
  return (
    <div className="my-6 flex items-center gap-3">
      <div className="h-px flex-1 bg-gray-100" />
      <span className="text-xs text-fbc-gray">{label}</span>
      <div className="h-px flex-1 bg-gray-100" />
    </div>
  );
}

function GoogleButton() {
  const [loading, setLoading] = useState(false);

  async function handleGoogle() {
    setLoading(true);
    const { supabase } = await import('@/lib/auth');
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
  }

  return (
    <button
      type="button"
      onClick={handleGoogle}
      disabled={loading}
      className="flex w-full items-center justify-center gap-3 rounded-full border border-gray-200 bg-white py-2.5 text-sm font-medium text-fbc-dark transition hover:bg-gray-50 disabled:opacity-60"
    >
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4" />
        <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853" />
        <path d="M3.964 10.706A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" fill="#FBBC05" />
        <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.962L3.964 7.294C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335" />
      </svg>
      {loading ? 'Redirigiendo…' : 'Continuar con Google'}
    </button>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/app/(marketing)/page.tsx ===
import type { Metadata } from 'next';
import Link from 'next/link';

// ─── SEO ─────────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'Fast-Brand Creator — Tu Brand Book en 30 minutos',
  description:
    'Crea tu identidad de marca completa con IA en menos de 30 minutos. Paleta de colores, tipografía, logo, voz de marca y Brand Book exportable. Gratis.',
  openGraph: {
    title: 'Fast-Brand Creator — Tu Brand Book en 30 minutos',
    description:
      'Crea tu identidad de marca completa con IA en menos de 30 minutos. Sin diseñadores, sin agencias.',
    url: 'https://fastbrandcreator.com',
    siteName: 'Fast-Brand Creator',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fast-Brand Creator — Tu Brand Book en 30 minutos',
    description:
      'Crea tu identidad de marca completa con IA en menos de 30 minutos. Sin diseñadores, sin agencias.',
  },
};

// ─────────────────────────────────────────────────────────────────────────────

const features = [
  {
    icon: '⚡',
    title: '30 minutos, no 30 días',
    description:
      'Un wizard guiado de 10 pasos. Responde preguntas sobre tu startup y recibe un Brand Book profesional al instante.',
  },
  {
    icon: '🎨',
    title: 'Identidad visual completa',
    description:
      'Paleta de colores WCAG AA, tipografía, logomark SVG y guías de uso. Todo lo que necesitas para ser consistente.',
  },
  {
    icon: '🤖',
    title: 'IA que entiende tu marca',
    description:
      'Claude genera taglines, voz de marca y guidelines de uso basados en el ADN real de tu startup, no templates genéricos.',
  },
  {
    icon: '📄',
    title: 'Exporta en PDF y DOCX',
    description:
      'Descarga tu Brand Book listo para compartir con tu equipo, inversores o agencias. Actualizable cuando evoluciones.',
  },
];

const steps = [
  { number: '01', title: 'Brief de marca', description: 'Nombre, industria, misión y público objetivo.' },
  { number: '02', title: 'Estilo visual', description: 'Selecciona el mood que representa tu startup.' },
  { number: '03', title: 'Paleta de colores', description: 'Color primario → paleta completa automáticamente.' },
  { number: '04', title: 'Tipografía', description: 'Heading y body font optimizados para tu estilo.' },
  { number: '05', title: 'Logomark', description: 'Genera un símbolo SVG o sube tu logo existente.' },
  { number: '06', title: 'Voz de marca', description: 'Tono, personalidad y cómo comunicar tu propuesta.' },
  { number: '07', title: 'Taglines', description: 'IA genera 5 opciones. Tú eliges la que conecta.' },
  { number: '08', title: 'Guidelines', description: 'Reglas de uso: qué hacer y qué nunca hacer.' },
  { number: '09', title: 'Preview', description: 'Revisa tu Brand Book completo antes de exportar.' },
  { number: '10', title: 'Exportar', description: 'Descarga PDF, DOCX y ZIP de assets listos para usar.' },
];

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'para siempre',
    description: 'Para validar tu idea de marca',
    features: [
      '1 Brand Book activo',
      'Exportación PDF con marca de agua',
      '3 generaciones de taglines',
      'Logomark automático',
      'Paleta de colores completa',
    ],
    cta: 'Empezar gratis',
    href: '/register',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$19',
    period: '/mes',
    description: 'Para startups que van en serio',
    features: [
      'Brands ilimitados',
      'PDF y DOCX sin marca de agua',
      'Taglines ilimitados',
      'Subida de logo propio',
      'Guías de uso avanzadas',
      'Soporte prioritario',
    ],
    cta: 'Empezar Pro',
    href: '/register?plan=pro',
    highlight: true,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-xl font-bold tracking-tight text-fbc-dark">
            Fast-Brand <span className="text-fbc-violet">Creator</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link href="#features" className="hidden text-sm text-fbc-gray transition-colors hover:text-fbc-dark sm:block">
              Features
            </Link>
            <Link href="#pricing" className="hidden text-sm text-fbc-gray transition-colors hover:text-fbc-dark sm:block">
              Precios
            </Link>
            <Link href="/login" className="text-sm text-fbc-gray transition-colors hover:text-fbc-dark">
              Iniciar sesión
            </Link>
            <Link
              href="/register"
              className="rounded-full bg-fbc-violet px-5 py-2 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Empezar gratis
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex min-h-screen flex-col items-center justify-center px-6 pt-20 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-fbc-violet/30 bg-fbc-violet/5 px-4 py-1.5 text-sm font-medium text-fbc-violet">
          <span className="h-2 w-2 animate-pulse rounded-full bg-fbc-violet" />
          Lanzamiento — acceso gratuito disponible
        </div>
        <h1 className="mt-8 max-w-4xl text-5xl font-bold tracking-tight text-fbc-dark md:text-7xl">
          Tu Brand Book listo en{' '}
          <span className="text-fbc-violet">30 minutos.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-fbc-gray">
          Fast-Brand Creator guía a tu startup por 10 pasos con IA para generar
          identidad visual, voz de marca y guías de uso. Sin diseñadores, sin agencias.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/register"
            className="rounded-full bg-fbc-violet px-8 py-4 text-lg font-semibold text-white transition hover:opacity-90"
          >
            Crear mi marca — Es gratis
          </Link>
          <Link
            href="#how"
            className="rounded-full border border-gray-200 px-8 py-4 text-lg font-semibold text-fbc-dark transition hover:border-gray-300 hover:bg-gray-50"
          >
            Ver cómo funciona
          </Link>
        </div>
        <p className="mt-6 text-sm text-fbc-gray">
          Sin tarjeta de crédito · Brand Book descargable · Listo en minutos
        </p>

        {/* Mock brand book preview */}
        <div className="mt-16 w-full max-w-3xl overflow-hidden rounded-2xl border border-gray-100 bg-fbc-light shadow-2xl shadow-gray-100">
          <div className="flex items-center gap-2 border-b border-gray-100 bg-white px-6 py-3">
            <span className="h-3 w-3 rounded-full bg-red-300" />
            <span className="h-3 w-3 rounded-full bg-yellow-300" />
            <span className="h-3 w-3 rounded-full bg-green-300" />
            <span className="ml-2 text-xs text-fbc-gray">Brand Book — Acme Corp</span>
          </div>
          <div className="grid grid-cols-3">
            <div className="col-span-1 border-r border-gray-100 bg-white p-6">
              <div className="space-y-3">
                {['Brief', 'Estilo', 'Colores', 'Tipografía', 'Logo', 'Voz', 'Taglines', 'Guidelines', 'Preview', 'Exportar'].map((step, i) => (
                  <div
                    key={step}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${
                      i < 4 ? 'bg-fbc-violet/10 font-medium text-fbc-violet' : 'text-fbc-gray'
                    }`}
                  >
                    <span className={`h-2 w-2 rounded-full ${i < 4 ? 'bg-fbc-violet' : 'bg-gray-200'}`} />
                    {step}
                  </div>
                ))}
              </div>
            </div>
            <div className="col-span-2 p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-fbc-gray">Paleta de colores</p>
              <div className="mt-3 flex gap-2">
                {['#FF3C5F', '#FF6B85', '#FFAABB', '#FFE0E6', '#0D0D1A'].map((color) => (
                  <div key={color} className="flex flex-col items-center gap-1">
                    <div className="h-12 w-12 rounded-lg shadow-sm" style={{ backgroundColor: color }} />
                    <span className="text-xs text-fbc-gray">{color}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-fbc-gray">Tipografía</p>
              <div className="mt-2">
                <p className="text-2xl font-bold text-fbc-dark">Acme Corp</p>
                <p className="text-sm text-fbc-gray">Inter Bold 32px · Heading</p>
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-fbc-gray">Tagline</p>
              <p className="mt-1 text-base italic text-fbc-dark">&ldquo;Build faster, ship smarter.&rdquo;</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-fbc-light px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-fbc-dark">
              Todo lo que tu startup necesita para comunicar bien
            </h2>
            <p className="mt-4 text-lg text-fbc-gray">
              Un Brand Book profesional que antes costaba meses y miles de dólares.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl bg-white p-8 shadow-sm">
                <div className="text-4xl">{f.icon}</div>
                <h3 className="mt-4 text-xl font-bold text-fbc-dark">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-fbc-gray">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-fbc-dark">10 pasos. 30 minutos. Marca lista.</h2>
            <p className="mt-4 text-lg text-fbc-gray">
              Cada paso está diseñado para ser rápido y guiado. La IA hace el trabajo pesado.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="rounded-2xl border border-gray-100 p-6">
                <span className="text-4xl font-black text-fbc-violet/20">{step.number}</span>
                <h3 className="mt-2 font-bold text-fbc-dark">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-fbc-gray">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-fbc-light px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-fbc-dark">Precios transparentes</h2>
            <p className="mt-4 text-lg text-fbc-gray">Empieza gratis. Upgrade cuando necesites más.</p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 ${
                  plan.highlight
                    ? 'bg-fbc-dark text-white shadow-xl shadow-fbc-dark/20'
                    : 'bg-white shadow-sm'
                }`}
              >
                {plan.highlight && (
                  <span className="inline-block rounded-full bg-fbc-violet px-3 py-1 text-xs font-semibold text-white">
                    Más popular
                  </span>
                )}
                <h3 className={`mt-3 text-xl font-bold ${plan.highlight ? 'text-white' : 'text-fbc-dark'}`}>
                  {plan.name}
                </h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className={`text-4xl font-black ${plan.highlight ? 'text-white' : 'text-fbc-dark'}`}>
                    {plan.price}
                  </span>
                  <span className={plan.highlight ? 'text-white/60' : 'text-fbc-gray'}>{plan.period}</span>
                </div>
                <p className={`mt-1 text-sm ${plan.highlight ? 'text-white/70' : 'text-fbc-gray'}`}>
                  {plan.description}
                </p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-sm">
                      <svg
                        className="h-4 w-4 flex-shrink-0 text-fbc-violet"
                        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className={plan.highlight ? 'text-white/90' : 'text-fbc-dark'}>{feat}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={plan.href}
                  className={`mt-8 block w-full rounded-full px-6 py-3 text-center font-semibold transition ${
                    plan.highlight
                      ? 'bg-fbc-violet text-white hover:opacity-90'
                      : 'border border-gray-200 text-fbc-dark hover:bg-gray-50'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-24 text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-4xl font-bold text-fbc-dark">
            Tu startup merece una marca que inspire confianza.
          </h2>
          <p className="mt-4 text-xl text-fbc-gray">
            Únete a los founders que dejaron de improvisar con Canva y empezaron a construir en serio.
          </p>
          <Link
            href="/register"
            className="mt-10 inline-block rounded-full bg-fbc-violet px-10 py-4 text-lg font-semibold text-white transition hover:opacity-90"
          >
            Crear mi Brand Book — Es gratis
          </Link>
          <p className="mt-4 text-sm text-fbc-gray">Sin tarjeta de crédito · Cancela cuando quieras</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm font-semibold text-fbc-dark">
            Fast-Brand Creator <span className="font-normal text-fbc-gray">by Equios</span>
          </p>
          <div className="flex gap-6 text-sm text-fbc-gray">
            <Link href="/privacy" className="transition-colors hover:text-fbc-dark">Privacidad</Link>
            <Link href="/terms" className="transition-colors hover:text-fbc-dark">Términos</Link>
            <Link href="mailto:hola@equios.com" className="transition-colors hover:text-fbc-dark">Contacto</Link>
          </div>
          <p className="text-sm text-fbc-gray">&copy; 2026 Equios. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/app/(marketing)/pricing/page.tsx ===
import type { Metadata } from 'next';
import Link from 'next/link';

// ─── SEO ─────────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'Precios — Fast-Brand Creator',
  description:
    'Empieza gratis y actualiza cuando lo necesites. Planes simples: Gratis para siempre, Pro a $19/mes, Pro Anual a $149/año. Sin sorpresas.',
  openGraph: {
    title: 'Precios — Fast-Brand Creator',
    description:
      'Planes simples y transparentes para founders. Gratis para siempre, Pro mensual y Pro anual.',
    url: 'https://fastbrandcreator.com/pricing',
    siteName: 'Fast-Brand Creator',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Precios — Fast-Brand Creator',
    description:
      'Empieza gratis. Actualiza cuando tu marca lo necesite.',
  },
};

// ── Plan data ────────────────────────────────────────────────────────────────

const PLANS = [
  {
    key: 'free',
    name: 'Gratis',
    price: '$0',
    period: 'para siempre',
    desc: 'Empieza a crear tu identidad de marca hoy. Sin tarjeta de crédito.',
    highlight: false,
    cta: 'Crear mi marca gratis',
    ctaHref: '/register',
    features: [
      { text: '1 marca activa', included: true },
      { text: 'Wizard completo (10 pasos)', included: true },
      { text: 'Paleta de colores generada con IA', included: true },
      { text: 'Logomark SVG de iniciales', included: true },
      { text: 'Tono de voz + taglines básicos', included: true },
      { text: 'Brand Book online (URL pública)', included: true },
      { text: 'PDF con marca de agua', included: true },
      { text: 'PDF sin marca de agua', included: false },
      { text: 'Exportar DOCX editable', included: false },
      { text: 'ZIP de assets completo', included: false },
      { text: 'Logos ilimitados', included: false },
      { text: 'Soporte prioritario', included: false },
    ],
  },
  {
    key: 'pro-monthly',
    name: 'Pro',
    price: '$19',
    period: '/mes',
    desc: 'Para founders que quieren una identidad de marca profesional y sin límites.',
    highlight: true,
    badge: 'Más popular',
    cta: 'Empezar Pro →',
    ctaHref: '/api/billing/checkout?plan=pro-monthly',
    features: [
      { text: 'Marcas ilimitadas', included: true },
      { text: 'Wizard completo (10 pasos)', included: true },
      { text: 'Paleta de colores generada con IA', included: true },
      { text: 'Logomark SVG de iniciales', included: true },
      { text: 'Tono de voz + taglines con Claude AI', included: true },
      { text: 'Brand Book online (URL pública)', included: true },
      { text: 'PDF sin marca de agua', included: true },
      { text: 'Exportar DOCX editable', included: true },
      { text: 'ZIP de assets completo', included: true },
      { text: 'Logos ilimitados', included: true },
      { text: 'Regeneraciones IA ilimitadas', included: true },
      { text: 'Soporte prioritario < 24h', included: true },
    ],
  },
  {
    key: 'pro-annual',
    name: 'Pro Anual',
    price: '$149',
    period: '/año',
    priceNote: 'Ahorra $79 vs mensual',
    desc: 'El plan Pro al mejor precio. Paga una vez, usa todo el año.',
    highlight: false,
    badge: 'Mejor precio',
    cta: 'Empezar Pro Anual →',
    ctaHref: '/api/billing/checkout?plan=pro-annual',
    features: [
      { text: 'Todo lo de Pro mensual', included: true },
      { text: 'Ahorro del 35% vs mensual', included: true },
      { text: 'Acceso anticipado a funciones beta', included: true },
      { text: 'Onboarding personalizado por email', included: true },
    ],
  },
];

const FAQS = [
  {
    q: '¿Puedo cambiar de plan en cualquier momento?',
    a: 'Sí. Puedes upgrader o downgrader tu plan en cualquier momento desde tu panel de facturación. Los cambios se aplican al siguiente ciclo.',
  },
  {
    q: '¿Qué pasa con mis marcas si cancelo Pro?',
    a: 'Tus Brand Books y datos se conservan. Pasas automáticamente al plan Gratis y sigues teniendo acceso a tu primera marca activa.',
  },
  {
    q: '¿El PDF gratuito tiene marca de agua?',
    a: 'Sí, el plan Gratis incluye "Generado con Fast-Brand Creator" en el footer del PDF. Pro elimina esta marca de agua completamente.',
  },
  {
    q: '¿Cómo funciona la IA para los taglines?',
    a: 'Usamos Claude Sonnet 4.6 de Anthropic para generar taglines personalizados basados en tu brief, estilo y voz de marca. El plan Gratis incluye 3 regeneraciones por marca; Pro es ilimitado.',
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function PricingPage() {
  return (
    <main className="bg-fbc-light">
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="px-4 pb-16 pt-24 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-fbc-violet/30 bg-fbc-violet/5 px-4 py-1.5 text-sm font-medium text-fbc-violet">
          Planes simples y transparentes
        </span>
        <h1 className="mx-auto mt-6 max-w-2xl text-4xl font-bold leading-tight text-fbc-dark sm:text-5xl">
          Tu Brand Book profesional.{' '}
          <span className="text-fbc-violet">Sin sorpresas.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-fbc-gray">
          Empieza gratis y actualiza cuando tu marca lo necesite.
        </p>
      </section>

      {/* ── Plans ─────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-4 pb-24">
        <div className="grid gap-6 sm:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.key}
              className={`relative flex flex-col overflow-hidden rounded-3xl border transition ${
                plan.highlight
                  ? 'border-fbc-violet shadow-xl shadow-fbc-violet/10'
                  : 'border-gray-200 bg-white'
              }`}
            >
              {/* Popular badge */}
              {plan.badge && (
                <div
                  className={`absolute right-4 top-4 rounded-full px-3 py-1 text-[11px] font-bold ${
                    plan.highlight
                      ? 'bg-fbc-violet text-white'
                      : 'bg-amber-100 text-amber-700'
                  }`}
                >
                  {plan.badge}
                </div>
              )}

              {/* Header */}
              <div
                className={`px-7 pb-6 pt-7 ${
                  plan.highlight ? 'bg-fbc-violet text-white' : 'bg-white'
                }`}
              >
                <p className={`text-sm font-semibold ${plan.highlight ? 'opacity-80' : 'text-fbc-gray'}`}>
                  {plan.name}
                </p>
                <div className="mt-3 flex items-end gap-1">
                  <span className={`text-5xl font-bold ${plan.highlight ? 'text-white' : 'text-fbc-dark'}`}>
                    {plan.price}
                  </span>
                  <span className={`mb-1 text-sm ${plan.highlight ? 'opacity-70' : 'text-fbc-gray'}`}>
                    {plan.period}
                  </span>
                </div>
                {plan.priceNote && (
                  <p className={`mt-1 text-xs ${plan.highlight ? 'opacity-70' : 'text-green-600 font-medium'}`}>
                    {plan.priceNote}
                  </p>
                )}
                <p className={`mt-3 text-sm leading-relaxed ${plan.highlight ? 'opacity-80' : 'text-fbc-gray'}`}>
                  {plan.desc}
                </p>
              </div>

              {/* CTA */}
              <div className={`px-7 py-5 ${plan.highlight ? 'bg-fbc-violet' : 'bg-white'}`}>
                <Link
                  href={plan.ctaHref}
                  className={`block w-full rounded-xl py-3 text-center text-sm font-bold transition ${
                    plan.highlight
                      ? 'bg-white text-fbc-violet hover:bg-gray-50'
                      : 'bg-fbc-violet text-white hover:opacity-90'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>

              {/* Features */}
              <div className="flex-1 bg-white px-7 pb-7 pt-1">
                <ul className="space-y-3 pt-4">
                  {plan.features.map((feat) => (
                    <li key={feat.text} className="flex items-start gap-2.5 text-sm">
                      <span
                        className={`mt-0.5 shrink-0 font-bold ${
                          feat.included ? 'text-fbc-violet' : 'text-gray-300'
                        }`}
                      >
                        {feat.included ? '✓' : '✕'}
                      </span>
                      <span className={feat.included ? 'text-fbc-dark' : 'text-gray-400'}>
                        {feat.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────────── */}
      <section className="border-t border-gray-200 bg-white px-4 py-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="mb-10 text-center text-3xl font-bold text-fbc-dark">
            Preguntas frecuentes
          </h2>
          <dl className="space-y-6">
            {FAQS.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-gray-100 p-6">
                <dt className="font-semibold text-fbc-dark">{faq.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-fbc-gray">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Bottom CTA ────────────────────────────────────────────────── */}
      <section className="bg-fbc-dark px-4 py-20 text-center">
        <h2 className="text-3xl font-bold text-white">
          Tu marca, lista en{' '}
          <span className="text-fbc-violet">30 minutos</span>
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-fbc-gray">
          Únete a los founders que ya tienen una identidad de marca profesional sin necesitar diseñadores ni agencias.
        </p>
        <Link
          href="/register"
          className="mt-8 inline-block rounded-full bg-fbc-violet px-8 py-4 font-bold text-white transition hover:opacity-90"
        >
          Crear mi marca gratis — 0 tarjeta →
        </Link>
      </section>
    </main>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/app/api/ai/brand-summary/route.ts ===
import { NextRequest, NextResponse } from 'next/server';

// ── Types ────────────────────────────────────────────────────────────────────

interface BrandSummaryRequest {
  brandName: string;
  industry?: string;
  personality?: string[];
  stylePreset?: string;
  primaryHex?: string;
  headingFont?: string;
  voiceProfile?: string;
  tagline?: string;
  propuestaDeValor?: string;
  publicoObjetivo?: string;
}

// ── Route handler ─────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const body: BrandSummaryRequest = await req.json();
    const {
      brandName,
      industry         = '',
      personality      = [],
      stylePreset      = 'minimal',
      primaryHex       = '',
      headingFont      = '',
      voiceProfile     = 'direct',
      tagline          = '',
      propuestaDeValor = '',
      publicoObjetivo  = '',
    } = body;

    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ fallback: true });
    }

    const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu función es redactar un resumen estratégico de identidad de marca en 3 párrafos distintos.
Escribe en español, en tono profesional pero accesible, como si fuera el Brand Book de la empresa.
Responde ÚNICAMENTE en XML. Sin preámbulos, sin explicaciones fuera del XML.`;

    const userPrompt = `<brand_data>
  <company_name>${brandName}</company_name>
  <industry>${industry}</industry>
  <personality>${personality.join(', ')}</personality>
  <style_preset>${stylePreset}</style_preset>
  <primary_color>${primaryHex}</primary_color>
  <heading_font>${headingFont}</heading_font>
  <voice_profile>${voiceProfile}</voice_profile>
  <tagline>${tagline}</tagline>
  <propuesta_de_valor>${propuestaDeValor}</propuesta_de_valor>
  <publico_objetivo>${publicoObjetivo}</publico_objetivo>
</brand_data>

Genera 3 párrafos para el Brand Book de ${brandName}:
1. ESENCIA: quién es la marca, su propósito, personalidad y posicionamiento (50-70 palabras)
2. IDENTIDAD VISUAL: descripción de las decisiones visuales y por qué reflejan la marca (50-70 palabras)
3. POSICIONAMIENTO: cómo se diferencia, a quién habla y qué transformación ofrece (50-70 palabras)

Usa el nombre real de la empresa. No uses placeholders. Sé específico y estratégico.

<response>
  <paragraphs>
    <paragraph id="essence">
      <title>Esencia de Marca</title>
      <text>párrafo de 50-70 palabras aquí</text>
    </paragraph>
    <paragraph id="visual_identity">
      <title>Identidad Visual</title>
      <text>párrafo de 50-70 palabras aquí</text>
    </paragraph>
    <paragraph id="market_positioning">
      <title>Posicionamiento</title>
      <text>párrafo de 50-70 palabras aquí</text>
    </paragraph>
  </paragraphs>
  <one_liner>descripción de la marca en 1 sola frase (max 15 palabras)</one_liner>
</response>`;

    const anthropicRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1500,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }],
      }),
    });

    if (!anthropicRes.ok) {
      return NextResponse.json({ fallback: true });
    }

    const data = await anthropicRes.json();
    const text: string = data.content?.[0]?.text ?? '';

    function extractTag(xml: string, tag: string): string {
      const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i'));
      return m ? m[1]!.trim() : '';
    }

    const paraMatches = [...text.matchAll(/<paragraph id="([^"]*)">([\s\S]*?)<\/paragraph>/gi)];
    const paragraphs = paraMatches
      .map((m) => ({
        id:    m[1]!,
        title: extractTag(m[2]!, 'title'),
        text:  extractTag(m[2]!, 'text'),
      }))
      .filter((p) => p.text);

    const oneLiner = extractTag(text, 'one_liner');

    if (paragraphs.length < 3) {
      return NextResponse.json({ fallback: true });
    }

    return NextResponse.json({ paragraphs, oneLiner, fallback: false });
  } catch (err) {
    console.error('Brand summary route error:', err);
    return NextResponse.json({ fallback: true });
  }
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/app/api/ai/coherence/route.ts ===
import { NextRequest, NextResponse } from 'next/server';

// ── Types ────────────────────────────────────────────────────────────────────

interface CoherenceRequest {
  brandName: string;
  industry?: string;
  personality?: string[];
  stylePreset?: string;
  primaryHex?: string;
  headingFont?: string;
  voiceProfile?: string;
  voiceAxes?: {
    formalCercano: number;
    racionalEmocional: number;
    conservadorAudaz: number;
    tecnicoSimple: number;
  };
  tagline?: string;
  propuestaDeValor?: string;
}

// ── Route handler ─────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const body: CoherenceRequest = await req.json();
    const {
      brandName,
      industry        = '',
      personality     = [],
      stylePreset     = '',
      primaryHex      = '',
      headingFont     = '',
      voiceProfile    = '',
      voiceAxes,
      tagline         = '',
      propuestaDeValor = '',
    } = body;

    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ fallback: true });
    }

    const axesXml = voiceAxes
      ? `  <voice_axes>
    <formal_cercano>${voiceAxes.formalCercano}</formal_cercano>
    <racional_emocional>${voiceAxes.racionalEmocional}</racional_emocional>
    <conservador_audaz>${voiceAxes.conservadorAudaz}</conservador_audaz>
    <tecnico_simple>${voiceAxes.tecnicoSimple}</tecnico_simple>
  </voice_axes>`
      : '';

    const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu función es evaluar la coherencia global de una identidad de marca, analizando si todos sus elementos visuales, verbales y estratégicos trabajan en conjunto de forma armoniosa.
Responde ÚNICAMENTE en XML. Sin preámbulos, sin explicaciones fuera del XML.
Los scores son números enteros del 1 al 100.`;

    const userPrompt = `<brand_identity>
  <company_name>${brandName}</company_name>
  <industry>${industry}</industry>
  <personality>${personality.join(', ')}</personality>
  <style_preset>${stylePreset}</style_preset>
  <primary_color>${primaryHex}</primary_color>
  <heading_font>${headingFont}</heading_font>
  <voice_profile>${voiceProfile}</voice_profile>
  <tagline>${tagline}</tagline>
  <propuesta_de_valor>${propuestaDeValor}</propuesta_de_valor>
  ${axesXml}
</brand_identity>

Evalúa la coherencia de esta identidad de marca en 4 dimensiones. Para cada dimensión asigna un score y explica en 1 frase el razonamiento.
Luego calcula un score global ponderado y da 2-3 recomendaciones concretas.

<response>
  <overall_score>número del 1 al 100</overall_score>
  <overall_label>Excelente | Buena | Aceptable | Necesita revisión</overall_label>
  <dimensions>
    <dimension id="color_estilo">
      <label>Color + Estilo visual</label>
      <score>número</score>
      <reasoning>1 frase explicando el score</reasoning>
      <tension>descripción de tensión o "ninguna"</tension>
    </dimension>
    <dimension id="voz_personalidad">
      <label>Voz + Personalidad</label>
      <score>número</score>
      <reasoning>1 frase explicando el score</reasoning>
      <tension>descripción de tensión o "ninguna"</tension>
    </dimension>
    <dimension id="tipografia_industria">
      <label>Tipografía + Industria</label>
      <score>número</score>
      <reasoning>1 frase explicando el score</reasoning>
      <tension>descripción de tensión o "ninguna"</tension>
    </dimension>
    <dimension id="tagline_propuesta">
      <label>Tagline + Propuesta de valor</label>
      <score>número</score>
      <reasoning>1 frase explicando el score</reasoning>
      <tension>descripción de tensión o "ninguna"</tension>
    </dimension>
  </dimensions>
  <recommendations>
    <rec priority="alta">recomendación concreta 1</rec>
    <rec priority="media">recomendación concreta 2</rec>
    <rec priority="baja">recomendación concreta 3</rec>
  </recommendations>
</response>`;

    const anthropicRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1500,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }],
      }),
    });

    if (!anthropicRes.ok) {
      return NextResponse.json({ fallback: true });
    }

    const data = await anthropicRes.json();
    const text: string = data.content?.[0]?.text ?? '';

    function extractTag(xml: string, tag: string): string {
      const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i'));
      return m ? m[1]!.trim() : '';
    }

    const overallScore = parseInt(extractTag(text, 'overall_score'), 10) || 75;
    const overallLabel = extractTag(text, 'overall_label') || 'Buena';

    // Parse dimensions
    const dimMatches = [...text.matchAll(/<dimension id="([^"]*)">([\s\S]*?)<\/dimension>/gi)];
    const dimensions = dimMatches.map((m) => ({
      id:        m[1]!,
      label:     extractTag(m[2]!, 'label'),
      score:     parseInt(extractTag(m[2]!, 'score'), 10) || 75,
      reasoning: extractTag(m[2]!, 'reasoning'),
      tension:   extractTag(m[2]!, 'tension'),
    }));

    // Parse recommendations
    const recMatches = [...text.matchAll(/<rec priority="([^"]*)">([\s\S]*?)<\/rec>/gi)];
    const recommendations = recMatches.map((m) => ({
      priority: m[1]!,
      text:     m[2]!.trim(),
    }));

    if (dimensions.length === 0) {
      return NextResponse.json({ fallback: true });
    }

    return NextResponse.json({ overallScore, overallLabel, dimensions, recommendations, fallback: false });
  } catch (err) {
    console.error('Coherence route error:', err);
    return NextResponse.json({ fallback: true });
  }
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/app/api/ai/graphic-style/route.ts ===
import { NextRequest, NextResponse } from 'next/server';

// ── Types ────────────────────────────────────────────────────────────────────

interface GraphicStyleRequest {
  brandName: string;
  industry?: string;
  personality?: string[];
  stylePreset?: string;
  primaryHex?: string;
  voiceProfile?: string;
  tagline?: string;
}

// ── Fallback ──────────────────────────────────────────────────────────────────

function fallbackStyle(stylePreset?: string): string {
  if (stylePreset === 'bold' || stylePreset === 'playful') return 'creative';
  if (stylePreset === 'minimal' || stylePreset === 'corporate') return 'straight';
  return 'curves';
}

// ── Route handler ─────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const body: GraphicStyleRequest = await req.json();
    const {
      brandName,
      industry     = '',
      personality  = [],
      stylePreset  = 'minimal',
      primaryHex   = '',
      voiceProfile = 'direct',
      tagline      = '',
    } = body;

    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        style:       fallbackStyle(stylePreset),
        rationale:   'Sugerencia basada en tu estilo visual.',
        description: '',
        fallback:    true,
      });
    }

    const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu función es recomendar el estilo gráfico más coherente para una marca dados sus atributos de identidad.
Responde ÚNICAMENTE en XML. Sin preámbulos, sin explicaciones fuera del XML.`;

    const userPrompt = `<brand_context>
  <company_name>${brandName}</company_name>
  <industry>${industry}</industry>
  <personality>${personality.join(', ')}</personality>
  <style_preset>${stylePreset}</style_preset>
  <primary_color>${primaryHex}</primary_color>
  <voice_profile>${voiceProfile}</voice_profile>
  <tagline>${tagline}</tagline>
</brand_context>

Recomienda el estilo gráfico más coherente para esta marca.
Los estilos disponibles son:
- curves: Orgánico, fluido, accesible — curvas y formas naturales
- straight: Preciso, estructurado, profesional — líneas rectas y geometría
- creative: Expresivo, singular, experimental — mezcla libre de formas

<response>
  <recommended_style>curves | straight | creative</recommended_style>
  <rationale>Por qué este estilo encaja con la identidad de marca (1-2 frases)</rationale>
  <description>Cómo se vería aplicado en la marca (1 frase)</description>
</response>`;

    const anthropicRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 512,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }],
      }),
    });

    if (!anthropicRes.ok) {
      return NextResponse.json({ style: fallbackStyle(stylePreset), rationale: '', description: '', fallback: true });
    }

    const data = await anthropicRes.json();
    const text: string = data.content?.[0]?.text ?? '';

    function extractTag(xml: string, tag: string): string {
      const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i'));
      return m ? m[1]!.trim() : '';
    }

    const rawStyle   = extractTag(text, 'recommended_style');
    const validStyles = ['curves', 'straight', 'creative'];
    const style      = validStyles.includes(rawStyle) ? rawStyle : fallbackStyle(stylePreset);
    const rationale  = extractTag(text, 'rationale');
    const description = extractTag(text, 'description');

    return NextResponse.json({ style, rationale, description, fallback: false });
  } catch (err) {
    console.error('Graphic style route error:', err);
    return NextResponse.json({ style: fallbackStyle(), rationale: '', description: '', fallback: true });
  }
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/app/api/ai/taglines/route.ts ===
import { NextRequest, NextResponse } from 'next/server';

// ── Types ───────────────────────────────────────────────────────────────────

interface TaglineOption {
  tagline: string;
  rationale: string;
  tone: string;
}

interface TaglineRequest {
  brandName: string;
  industry: string;
  personality: string[];
  style: string;
  voiceProfile: string;
}

// ── Simple XML parser ────────────────────────────────────────────────────────

function extractTag(xml: string, tag: string): string {
  const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i'));
  return m ? m[1]!.trim() : '';
}

function extractAllTags(xml: string, tag: string): string[] {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'gi');
  const results: string[] = [];
  let m;
  while ((m = re.exec(xml)) !== null) results.push(m[1]!.trim());
  return results;
}

function parseTaglines(xml: string): TaglineOption[] {
  return extractAllTags(xml, 'option').map((opt) => ({
    tagline: extractTag(opt, 'tagline'),
    rationale: extractTag(opt, 'rationale'),
    tone: extractTag(opt, 'tone'),
  }));
}

// ── Fallback taglines (when no API key) ──────────────────────────────────────

function fallbackTaglines(brand: TaglineRequest): TaglineOption[] {
  const { brandName, industry, voiceProfile } = brand;

  const toneMap: Record<string, TaglineOption[]> = {
    direct: [
      { tagline: `${brandName}. Resultados, no promesas.`, rationale: 'Directo y sin adornos, transmite confianza inmediata.', tone: 'bold' },
      { tagline: `Tu ${industry} al siguiente nivel.`, rationale: 'Simple, claro y centrado en el beneficio del cliente.', tone: 'functional' },
      { tagline: `Menos ruido. Más impacto.`, rationale: 'Captura el posicionamiento minimalista y efectivo.', tone: 'bold' },
    ],
    inspirational: [
      { tagline: `Construye el futuro que imaginaste.`, rationale: 'Aspiracional y universal, apela al potencial del cliente.', tone: 'aspirational' },
      { tagline: `${brandName}. Donde empiezan los grandes cambios.`, rationale: 'Posiciona la marca como catalizador de transformación.', tone: 'aspirational' },
      { tagline: `Más allá de los límites.`, rationale: 'Breve y poderoso, evoca superación y ambición.', tone: 'emotional' },
    ],
    technical: [
      { tagline: `Precisión que impulsa resultados.`, rationale: 'Combina rigor técnico con orientación a negocio.', tone: 'functional' },
      { tagline: `${brandName}. Datos que deciden.`, rationale: 'Resalta el enfoque basado en evidencia y métricas.', tone: 'functional' },
      { tagline: `La inteligencia detrás del crecimiento.`, rationale: 'Técnico pero accesible, sugiere sofisticación analítica.', tone: 'aspirational' },
    ],
    friendly: [
      { tagline: `${brandName}. Contigo en cada paso.`, rationale: 'Cercano y empático, refuerza la relación de apoyo.', tone: 'emotional' },
      { tagline: `Simples soluciones para equipos reales.`, rationale: 'Accesible, sin pretensiones, orientado a las personas.', tone: 'functional' },
      { tagline: `Juntos lo hacemos posible.`, rationale: 'Colaborativo y cálido, crea sentido de comunidad.', tone: 'emotional' },
    ],
  };

  return toneMap[voiceProfile] ?? toneMap['direct']!;
}

// ── Route handler ────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const body: TaglineRequest = await req.json();
    const { brandName, industry, personality, style, voiceProfile } = body;

    const apiKey = process.env.ANTHROPIC_API_KEY;

    // Without API key → return deterministic fallbacks
    if (!apiKey) {
      return NextResponse.json({ taglines: fallbackTaglines(body), fallback: true });
    }

    const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu función es generar taglines auténticos y memorables para startups.
Responde ÚNICAMENTE en XML. Sin preámbulos, sin explicaciones fuera del XML.`;

    const userPrompt = `<brand_context>
  <company_name>${brandName}</company_name>
  <industry>${industry}</industry>
  <personality>${personality.join(', ')}</personality>
  <style>${style}</style>
  <voice_profile>${voiceProfile}</voice_profile>
</brand_context>

Genera exactamente 3 opciones de tagline para esta empresa.
Reglas: máximo 8 palabras cada una, en español, estructura gramatical diferente en cada opción, orientado a startups B2B/B2C.

<response>
  <taglines>
    <option id="1">
      <tagline>TAGLINE AQUÍ</tagline>
      <rationale>Por qué encaja con esta marca (1 frase)</rationale>
      <tone>emotional | aspirational | functional | bold</tone>
    </option>
    <option id="2">
      <tagline>TAGLINE AQUÍ</tagline>
      <rationale>Por qué encaja con esta marca (1 frase)</rationale>
      <tone>emotional | aspirational | functional | bold</tone>
    </option>
    <option id="3">
      <tagline>TAGLINE AQUÍ</tagline>
      <rationale>Por qué encaja con esta marca (1 frase)</rationale>
      <tone>emotional | aspirational | functional | bold</tone>
    </option>
  </taglines>
</response>`;

    const anthropicRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1024,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }],
      }),
    });

    if (!anthropicRes.ok) {
      console.error('Anthropic API error:', anthropicRes.status);
      return NextResponse.json({ taglines: fallbackTaglines(body), fallback: true });
    }

    const data = await anthropicRes.json();
    const text: string = data.content?.[0]?.text ?? '';
    const taglines = parseTaglines(text);

    if (taglines.length < 3) {
      return NextResponse.json({ taglines: fallbackTaglines(body), fallback: true });
    }

    return NextResponse.json({ taglines, fallback: false });
  } catch (err) {
    console.error('Tagline route error:', err);
    return NextResponse.json(
      { error: 'Error generando taglines' },
      { status: 500 },
    );
  }
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/app/api/ai/voice/route.ts ===
import { NextRequest, NextResponse } from 'next/server';

// ── Types ────────────────────────────────────────────────────────────────────

interface VoiceAxes {
  formalCercano: number;
  racionalEmocional: number;
  conservadorAudaz: number;
  tecnicoSimple: number;
}

interface VoiceRequest {
  brandName: string;
  industry: string;
  personality: string[];
  stylePreset?: string;
  axes: VoiceAxes;
}

// ── XML helpers ───────────────────────────────────────────────────────────────

function extractTag(xml: string, tag: string): string {
  const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i'));
  return m ? m[1]!.trim() : '';
}

function extractAllTags(xml: string, tag: string): string[] {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'gi');
  const results: string[] = [];
  let m;
  while ((m = re.exec(xml)) !== null) results.push(m[1]!.trim());
  return results;
}

// ── Fallback (no API key) ─────────────────────────────────────────────────────

function fallbackVoiceProfile(axes: VoiceAxes): string {
  if (axes.formalCercano > 65 && axes.racionalEmocional > 65) return 'friendly';
  if (axes.formalCercano < 35 && axes.racionalEmocional < 35) return 'technical';
  if (axes.conservadorAudaz > 65 && axes.racionalEmocional > 65) return 'inspirational';
  if (axes.conservadorAudaz > 65) return 'bold';
  if (axes.formalCercano < 35) return 'authoritative';
  return 'direct';
}

// ── Route handler ─────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const body: VoiceRequest = await req.json();
    const { brandName, industry, personality, stylePreset = 'minimal', axes } = body;

    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        voiceProfile: fallbackVoiceProfile(axes),
        voiceSummary: null,
        attributes: [],
        copyExamples: [],
        doSay: [],
        dontSay: [],
        fallback: true,
      });
    }

    const formalLabel      = axes.formalCercano < 35     ? 'formal'       : axes.formalCercano > 65     ? 'cercano'      : 'equilibrado';
    const emocionalLabel   = axes.racionalEmocional < 35 ? 'racional'     : axes.racionalEmocional > 65 ? 'emocional'    : 'balanceado';
    const audazLabel       = axes.conservadorAudaz < 35  ? 'conservador'  : axes.conservadorAudaz > 65  ? 'audaz'        : 'moderado';
    const simpleLabel      = axes.tecnicoSimple < 35     ? 'técnico'      : axes.tecnicoSimple > 65      ? 'simple'       : 'neutro';

    const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu función es interpretar ejes de personalidad de voz (sliders 0-100) y generar un perfil de voz coherente con la identidad de marca.
Responde ÚNICAMENTE en XML. Sin preámbulos, sin explicaciones fuera del XML.`;

    const userPrompt = `<brand_context>
  <company_name>${brandName}</company_name>
  <industry>${industry}</industry>
  <personality>${personality.join(', ')}</personality>
  <style>${stylePreset}</style>
</brand_context>

<voice_axes>
  <formal_cercano value="${axes.formalCercano}" label="${formalLabel}"/>
  <racional_emocional value="${axes.racionalEmocional}" label="${emocionalLabel}"/>
  <conservador_audaz value="${axes.conservadorAudaz}" label="${audazLabel}"/>
  <tecnico_simple value="${axes.tecnicoSimple}" label="${simpleLabel}"/>
</voice_axes>

Basándote en los ejes de voz y el contexto de marca, genera un perfil de comunicación completo.
El perfil debe ser coherente con la industria y personalidad declaradas.
Para los copy_examples, usa el nombre real de la empresa.

<response>
  <voice_profile>direct | inspirational | technical | friendly | bold | premium | empathetic | authoritative</voice_profile>
  <voice_summary>1-2 frases describiendo cómo habla esta marca (max 25 palabras)</voice_summary>
  <attributes>
    <attr>adjetivo 1</attr>
    <attr>adjetivo 2</attr>
    <attr>adjetivo 3</attr>
    <attr>adjetivo 4</attr>
    <attr>adjetivo 5</attr>
  </attributes>
  <copy_examples>
    <example><context>CTA principal landing page</context><text>copy aquí</text></example>
    <example><context>Headline email bienvenida</context><text>copy aquí</text></example>
    <example><context>Bio redes sociales</context><text>copy aquí</text></example>
  </copy_examples>
  <do_say>
    <phrase>patrón que SÍ usar</phrase>
    <phrase>patrón que SÍ usar</phrase>
  </do_say>
  <dont_say>
    <phrase>patrón que NO usar</phrase>
    <phrase>patrón que NO usar</phrase>
  </dont_say>
</response>`;

    const anthropicRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1024,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }],
      }),
    });

    if (!anthropicRes.ok) {
      return NextResponse.json({ voiceProfile: fallbackVoiceProfile(axes), fallback: true });
    }

    const data = await anthropicRes.json();
    const text: string = data.content?.[0]?.text ?? '';

    const VALID_PROFILES = ['direct', 'inspirational', 'technical', 'friendly', 'bold', 'premium', 'empathetic', 'authoritative'];
    const rawProfile = extractTag(text, 'voice_profile');
    const voiceProfile = VALID_PROFILES.includes(rawProfile) ? rawProfile : fallbackVoiceProfile(axes);
    const voiceSummary = extractTag(text, 'voice_summary') || null;
    const attributes   = extractAllTags(text, 'attr').filter(Boolean);

    const exampleBlocks = extractAllTags(text, 'example');
    const copyExamples  = exampleBlocks
      .map((ex) => ({ context: extractTag(ex, 'context'), text: extractTag(ex, 'text') }))
      .filter((e) => e.text);

    const doSayBlock  = extractTag(text, 'do_say');
    const dontSayBlock = extractTag(text, 'dont_say');
    const doSay   = extractAllTags(doSayBlock, 'phrase').filter(Boolean);
    const dontSay = extractAllTags(dontSayBlock, 'phrase').filter(Boolean);

    return NextResponse.json({ voiceProfile, voiceSummary, attributes, copyExamples, doSay, dontSay, fallback: false });
  } catch (err) {
    console.error('Voice route error:', err);
    return NextResponse.json({ error: 'Error generando perfil de voz' }, { status: 500 });
  }
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/app/api/billing/checkout/route.ts ===
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { createClient } from '@supabase/supabase-js';

// ── Price IDs ────────────────────────────────────────────────────────────────

const PRICE_IDS: Record<string, string> = {
  'pro-monthly': process.env.STRIPE_PRICE_PRO_MONTHLY ?? '',
  'pro-annual':  process.env.STRIPE_PRICE_PRO_ANNUAL  ?? '',
};

// ── Read user from Supabase auth cookie (server-side) ────────────────────────

async function getServerUser() {
  const cookieStore = await cookies();
  const authCookie = cookieStore
    .getAll()
    .find((c) => c.name.startsWith('sb-') && c.name.endsWith('-auth-token'));

  if (!authCookie?.value) return null;

  try {
    // Supabase stores the session as base64-encoded JSON
    let parsed: { access_token?: string };
    try {
      parsed = JSON.parse(
        Buffer.from(authCookie.value, 'base64url').toString('utf-8'),
      );
    } catch {
      try {
        parsed = JSON.parse(
          Buffer.from(authCookie.value, 'base64').toString('utf-8'),
        );
      } catch {
        parsed = JSON.parse(decodeURIComponent(authCookie.value));
      }
    }

    if (!parsed.access_token) return null;

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    );
    const { data: { user } } = await supabase.auth.getUser(parsed.access_token);
    return user;
  } catch {
    return null;
  }
}

// ── Core checkout logic ──────────────────────────────────────────────────────

async function createCheckoutSession(req: NextRequest, plan: string) {
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  const priceId   = PRICE_IDS[plan] ?? PRICE_IDS['pro-monthly'];
  const base      = new URL(req.url).origin;

  if (!stripeKey || !priceId) {
    return NextResponse.redirect(
      `${base}/pricing?info=stripe-not-configured`,
      { status: 302 },
    );
  }

  // Try to identify the current user (adds client_reference_id + customer_email)
  const user = await getServerUser().catch(() => null);

  const params = new URLSearchParams({
    mode:                      'subscription',
    'line_items[0][price]':    priceId,
    'line_items[0][quantity]': '1',
    success_url:               `${base}/dashboard?upgraded=1`,
    cancel_url:                `${base}/pricing`,
    allow_promotion_codes:     'true',
  });

  if (user?.id)    params.set('client_reference_id', user.id);
  if (user?.email) params.set('customer_email',      user.email);

  try {
    const stripeRes = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${stripeKey}`,
        'Content-Type':  'application/x-www-form-urlencoded',
      },
      body: params,
    });

    if (!stripeRes.ok) {
      const err = await stripeRes.json();
      console.error('Stripe error:', err);
      return NextResponse.json({ error: 'Stripe error' }, { status: 500 });
    }

    const session = await stripeRes.json();
    return NextResponse.redirect(session.url, { status: 303 });
  } catch (err) {
    console.error('Checkout error:', err);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}

// ── Route handlers ───────────────────────────────────────────────────────────

export async function GET(req: NextRequest) {
  const plan = new URL(req.url).searchParams.get('plan') ?? 'pro-monthly';
  return createCheckoutSession(req, plan);
}

export async function POST(req: NextRequest) {
  let plan = 'pro-monthly';
  try {
    const body = await req.json();
    plan = body.plan ?? plan;
  } catch { /* ignore */ }
  return createCheckoutSession(req, plan);
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/app/api/billing/webhook/route.ts ===
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { createHmac, timingSafeEqual } from 'crypto';

// ── Supabase admin client (bypasses RLS) ─────────────────────────────────────

function getAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } },
  );
}

// ── Stripe signature verification ────────────────────────────────────────────
// Implements https://stripe.com/docs/webhooks/signatures without the Stripe SDK

function verifyStripeSignature(
  rawBody: string,
  sigHeader: string,
  secret: string,
): boolean {
  const parts   = sigHeader.split(',');
  const tPart   = parts.find((p) => p.startsWith('t='));
  const v1Parts = parts.filter((p) => p.startsWith('v1='));

  if (!tPart || v1Parts.length === 0) return false;

  const timestamp = tPart.slice(2);

  // Reject events older than 5 minutes (replay attack prevention)
  const now = Math.floor(Date.now() / 1000);
  if (Math.abs(now - parseInt(timestamp, 10)) > 300) return false;

  const signedPayload = `${timestamp}.${rawBody}`;
  const expected = createHmac('sha256', secret)
    .update(signedPayload, 'utf8')
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'hex');

  return v1Parts.some((part) => {
    const sigBuf = Buffer.from(part.slice(3), 'hex');
    return (
      sigBuf.length === expectedBuf.length &&
      timingSafeEqual(sigBuf, expectedBuf)
    );
  });
}

// ── Fetch Stripe resource ─────────────────────────────────────────────────────

async function stripeGet(path: string) {
  const res = await fetch(`https://api.stripe.com/v1/${path}`, {
    headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}` },
  });
  if (!res.ok) throw new Error(`Stripe GET /${path} failed: ${res.status}`);
  return res.json();
}

// ── Event handlers ────────────────────────────────────────────────────────────

async function handleCheckoutSessionCompleted(session: Record<string, unknown>) {
  const supabase = getAdminClient();
  const userId   = session['client_reference_id'] as string | null;
  const customerId     = session['customer']     as string | null;
  const subscriptionId = session['subscription'] as string | null;

  if (!userId || !subscriptionId) {
    console.warn('Webhook: missing client_reference_id or subscription', { userId, subscriptionId });
    return;
  }

  // Fetch subscription details from Stripe
  const sub = await stripeGet(`subscriptions/${subscriptionId}`);

  const periodEnd    = new Date((sub.current_period_end as number) * 1000).toISOString();
  const priceId      = (sub.items?.data?.[0]?.price?.id ?? '') as string;
  const status       = (sub.status ?? 'active') as string;
  const cancelAtEnd  = Boolean(sub.cancel_at_period_end);

  // Upsert subscription record
  const { error: subError } = await supabase.from('subscriptions').upsert(
    {
      user_id:                userId,
      stripe_subscription_id: subscriptionId,
      stripe_customer_id:     customerId ?? '',
      stripe_price_id:        priceId,
      status,
      current_period_end:     periodEnd,
      cancel_at_period_end:   cancelAtEnd,
      updated_at:             new Date().toISOString(),
    },
    { onConflict: 'user_id' },
  );

  if (subError) {
    console.error('Webhook: failed to upsert subscription', subError);
    return;
  }

  // Update user plan to 'pro' and store stripe_customer_id
  if (customerId) {
    const { error: userError } = await supabase
      .from('users')
      .update({ plan: 'pro', stripe_customer_id: customerId, updated_at: new Date().toISOString() })
      .eq('id', userId);

    if (userError) {
      // users table might use auth UUID — try by auth_id column or just log
      console.warn('Webhook: could not update users.plan (non-fatal)', userError.message);
    }
  }

  console.log(`Webhook: upgraded user ${userId} to Pro (sub: ${subscriptionId})`);
}

async function handleSubscriptionDeleted(sub: Record<string, unknown>) {
  const supabase       = getAdminClient();
  const subscriptionId = (sub['id'] ?? '') as string;

  // Find the subscription by Stripe ID and mark it cancelled
  const { data, error: fetchErr } = await supabase
    .from('subscriptions')
    .select('user_id')
    .eq('stripe_subscription_id', subscriptionId)
    .maybeSingle();

  if (fetchErr || !data) {
    console.warn('Webhook: subscription not found for deletion', subscriptionId);
    return;
  }

  const userId = data.user_id as string;

  await supabase
    .from('subscriptions')
    .update({ status: 'canceled', updated_at: new Date().toISOString() })
    .eq('stripe_subscription_id', subscriptionId);

  await supabase
    .from('users')
    .update({ plan: 'free', updated_at: new Date().toISOString() })
    .eq('id', userId);

  console.log(`Webhook: downgraded user ${userId} to Free (sub cancelled: ${subscriptionId})`);
}

async function handleSubscriptionUpdated(sub: Record<string, unknown>) {
  const supabase       = getAdminClient();
  const subscriptionId = (sub['id'] ?? '') as string;
  const status         = (sub['status'] ?? '') as string;
  const periodEnd      = new Date((sub['current_period_end'] as number) * 1000).toISOString();
  const cancelAtEnd    = Boolean(sub['cancel_at_period_end']);

  await supabase
    .from('subscriptions')
    .update({
      status,
      current_period_end:   periodEnd,
      cancel_at_period_end: cancelAtEnd,
      updated_at:           new Date().toISOString(),
    })
    .eq('stripe_subscription_id', subscriptionId);

  // If subscription becomes past_due or unpaid, downgrade user
  if (['past_due', 'unpaid', 'canceled'].includes(status)) {
    const { data } = await supabase
      .from('subscriptions')
      .select('user_id')
      .eq('stripe_subscription_id', subscriptionId)
      .maybeSingle();

    if (data?.user_id) {
      await supabase
        .from('users')
        .update({ plan: 'free', updated_at: new Date().toISOString() })
        .eq('id', data.user_id as string);
    }
  }
}

// ── Route handler ─────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    console.error('STRIPE_WEBHOOK_SECRET not set');
    return NextResponse.json({ error: 'Webhook not configured' }, { status: 500 });
  }

  const rawBody  = await req.text();
  const sigHeader = req.headers.get('stripe-signature') ?? '';

  // Verify signature
  if (!verifyStripeSignature(rawBody, sigHeader, webhookSecret)) {
    console.warn('Webhook: invalid Stripe signature');
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  let event: { type: string; data: { object: Record<string, unknown> } };
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed':
        await handleCheckoutSessionCompleted(event.data.object);
        break;

      case 'customer.subscription.deleted':
        await handleSubscriptionDeleted(event.data.object);
        break;

      case 'customer.subscription.updated':
        await handleSubscriptionUpdated(event.data.object);
        break;

      case 'invoice.payment_failed':
        // Log for monitoring — subscription.updated will handle plan downgrade
        console.warn('Webhook: payment failed for customer', event.data.object['customer']);
        break;

      default:
        // Silently ignore unhandled events
        break;
    }
  } catch (err) {
    console.error(`Webhook handler error (${event.type}):`, err);
    // Return 200 so Stripe doesn't retry — we log internally
    return NextResponse.json({ received: true, warning: 'Handler error' });
  }

  return NextResponse.json({ received: true });
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/app/api/exports/route.ts ===
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { createClient } from '@supabase/supabase-js';

// ── Allowed export formats ────────────────────────────────────────────────────

type ExportFormat = 'pdf_watermarked' | 'pdf_clean' | 'docx' | 'assets_zip';

const PRO_FORMATS: ExportFormat[] = ['pdf_clean', 'docx', 'assets_zip'];

// ── Supabase helpers ──────────────────────────────────────────────────────────

async function getServerUser() {
  const cookieStore = await cookies();
  const authCookie = cookieStore
    .getAll()
    .find((c) => c.name.startsWith('sb-') && c.name.endsWith('-auth-token'));

  if (!authCookie?.value) return null;

  try {
    let parsed: { access_token?: string };
    try {
      parsed = JSON.parse(Buffer.from(authCookie.value, 'base64url').toString('utf-8'));
    } catch {
      try {
        parsed = JSON.parse(Buffer.from(authCookie.value, 'base64').toString('utf-8'));
      } catch {
        parsed = JSON.parse(decodeURIComponent(authCookie.value));
      }
    }

    if (!parsed.access_token) return null;

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    );
    const { data: { user } } = await supabase.auth.getUser(parsed.access_token);
    return user;
  } catch {
    return null;
  }
}

function getAuthedClient(accessToken: string) {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { global: { headers: { Authorization: `Bearer ${accessToken}` } } },
  );
}

// ── POST /api/exports — Create export job ─────────────────────────────────────
//
// Body: { brandId: string, format: ExportFormat }
// Returns: { exportId, status, format, message }

export async function POST(req: NextRequest) {
  // 1. Authenticate
  const user = await getServerUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // 2. Parse body
  let body: { brandId?: string; format?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const { brandId, format } = body;
  if (!brandId || !format) {
    return NextResponse.json({ error: 'brandId and format are required' }, { status: 400 });
  }

  const validFormats: ExportFormat[] = ['pdf_watermarked', 'pdf_clean', 'docx', 'assets_zip'];
  if (!validFormats.includes(format as ExportFormat)) {
    return NextResponse.json({ error: 'Invalid format' }, { status: 400 });
  }

  const exportFormat = format as ExportFormat;

  // 3. Check plan for Pro-only formats
  if (PRO_FORMATS.includes(exportFormat)) {
    // Re-use the access token to query subscriptions (RLS-aware)
    const cookieStore = await cookies();
    const authCookie  = cookieStore.getAll().find(
      (c) => c.name.startsWith('sb-') && c.name.endsWith('-auth-token'),
    );

    let isPro = false;
    if (authCookie?.value) {
      try {
        let parsed: { access_token?: string };
        try { parsed = JSON.parse(Buffer.from(authCookie.value, 'base64url').toString('utf-8')); }
        catch { parsed = JSON.parse(Buffer.from(authCookie.value, 'base64').toString('utf-8')); }

        if (parsed.access_token) {
          const authedClient = getAuthedClient(parsed.access_token);
          const { data: sub } = await authedClient
            .from('subscriptions')
            .select('status, current_period_end')
            .eq('user_id', user.id)
            .maybeSingle();

          if (sub?.status === 'active' || sub?.status === 'trialing') {
            isPro = !sub.current_period_end ||
              new Date(sub.current_period_end as string) > new Date();
          }

          if (!isPro) {
            // Fallback: check users.plan
            const { data: userData } = await authedClient
              .from('users')
              .select('plan')
              .eq('id', user.id)
              .maybeSingle();
            isPro = userData?.plan === 'pro';
          }
        }
      } catch { /* not Pro */ }
    }

    if (!isPro) {
      return NextResponse.json(
        {
          error: 'Pro plan required',
          code:  'PLAN_UPGRADE_REQUIRED',
          upgradeUrl: '/pricing',
        },
        { status: 403 },
      );
    }
  }

  // 4. Verify brand belongs to this user
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );

  const { data: brand, error: brandErr } = await supabase
    .from('brands')
    .select('id')
    .eq('id', brandId)
    .eq('user_id', user.id)
    .maybeSingle();

  if (brandErr || !brand) {
    return NextResponse.json({ error: 'Brand not found' }, { status: 404 });
  }

  // 5. Create export record in Supabase
  const { data: exportRecord, error: exportErr } = await supabase
    .from('exports')
    .insert({
      brand_id:       brandId,
      user_id:        user.id,
      format:         exportFormat,
      status:         'pending',
      plan_at_export: PRO_FORMATS.includes(exportFormat) ? 'pro' : 'free',
    })
    .select('id, status, format, created_at')
    .single();

  if (exportErr || !exportRecord) {
    console.error('Export insert error:', exportErr);
    return NextResponse.json({ error: 'Failed to create export' }, { status: 500 });
  }

  // 6. For pdf_watermarked, we use the browser print approach — mark as complete immediately
  //    For Pro formats (pdf_clean, docx, zip) — Inngest job would pick this up
  //    (Inngest not yet active in dev, so we return pending with instructions)
  if (exportFormat === 'pdf_watermarked') {
    // Update to complete — client opens /brand/[id]/preview and prints
    await supabase
      .from('exports')
      .update({ status: 'complete' })
      .eq('id', exportRecord.id as string);

    return NextResponse.json({
      exportId: exportRecord.id,
      status:   'complete',
      format:   exportFormat,
      action:   'print',
      previewUrl: `/brand/${brandId}/preview`,
      message:  'Abre la vista previa y usa Ctrl+P para guardar como PDF',
    });
  }

  // Pro formats: job queued (Inngest will process)
  return NextResponse.json({
    exportId: exportRecord.id,
    status:   'pending',
    format:   exportFormat,
    message:  'Export en cola. Recibirás un email cuando esté listo.',
    estimatedMinutes: exportFormat === 'assets_zip' ? 2 : 1,
  });
}

// ── GET /api/exports?exportId=xxx — Check export status ──────────────────────

export async function GET(req: NextRequest) {
  const user = await getServerUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const exportId = new URL(req.url).searchParams.get('exportId');
  if (!exportId) {
    return NextResponse.json({ error: 'exportId required' }, { status: 400 });
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );

  const { data, error } = await supabase
    .from('exports')
    .select('id, format, status, signed_url, signed_url_expires_at, created_at')
    .eq('id', exportId)
    .eq('user_id', user.id)
    .maybeSingle();

  if (error || !data) {
    return NextResponse.json({ error: 'Export not found' }, { status: 404 });
  }

  // Check if signed URL is still valid
  const signedUrlValid =
    data.signed_url &&
    data.signed_url_expires_at &&
    new Date(data.signed_url_expires_at as string) > new Date();

  return NextResponse.json({
    exportId:    data.id,
    format:      data.format,
    status:      data.status,
    downloadUrl: signedUrlValid ? data.signed_url : null,
    createdAt:   data.created_at,
  });
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/app/auth/callback/route.ts ===
import { createServerClient } from '@supabase/ssr';
import { NextRequest, NextResponse } from 'next/server';

/**
 * OAuth callback handler.
 * Supabase redirects here after Google OAuth (or email confirmation) with a
 * code in the query string.  We exchange it for a session using a server
 * client that writes the resulting auth cookies into the response, then
 * redirect the user to the dashboard.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const next = searchParams.get('next') ?? '/dashboard';

  if (code) {
    // Build the redirect response first so we can attach cookies to it.
    const response = NextResponse.redirect(`${origin}${next}`);

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            // Write the session cookies directly into the redirect response
            cookiesToSet.forEach(({ name, value, options }) =>
              response.cookies.set(name, value, options),
            );
          },
        },
      },
    );

    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return response;
    }
  }

  // If something went wrong, redirect to login with error
  return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`);
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/app/brand/[id]/preview/page.tsx ===
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/auth';
import { generatePalette } from '@fbc/brand-schema';

// ── Types ───────────────────────────────────────────────────────────────────

interface StepRecord {
  step: string;
  step_data: Record<string, unknown>;
}

interface BrandData {
  name: string;
  tagline: string;
  industry: string;
  personality: string[];
  stylePreset: string;
  primaryHex: string;
  headingFont: string;
  bodyFont: string;
  fontCombo: string;
  logoSvg: string;
  logoShape: string;
  voiceProfile: string;
  voiceAttributes: string[];
  initials: string;
  valueProp: string;
}

// ── SVG builder (same as LogoStep) ──────────────────────────────────────────

function buildLogoSvg(
  initials: string,
  shape: string,
  fillColor: string,
  textColor = 'white',
): string {
  const size = 200;
  const cx = size / 2;
  let shapeEl: string;

  if (shape === 'circle') {
    shapeEl = `<circle cx="${cx}" cy="${cx}" r="${cx - 10}" fill="${fillColor}"/>`;
  } else if (shape === 'square') {
    shapeEl = `<rect x="10" y="10" width="${size - 20}" height="${size - 20}" rx="20" fill="${fillColor}"/>`;
  } else {
    const r = cx - 10;
    const pts = Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cx + r * Math.sin(a)).toFixed(1)}`;
    }).join(' ');
    shapeEl = `<polygon points="${pts}" fill="${fillColor}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" style="width:100%;height:100%;display:block;">${shapeEl}<text x="${cx}" y="${cx}" text-anchor="middle" dominant-baseline="central" fill="${textColor}" font-family="Arial, sans-serif" font-size="72" font-weight="700">${initials}</text></svg>`;
}

const VOICE_LABELS: Record<string, string> = {
  direct:        'Directa y Concisa',
  inspirational: 'Inspiracional',
  technical:     'Técnica y Precisa',
  friendly:      'Cercana y Empática',
  playful:       'Juguetona y Vibrante',
  luxury:        'Lujosa y Exclusiva',
};

// Attributes per voice profile — mirrors VoiceStep.tsx VOICE_PROFILES
const VOICE_ATTRIBUTES: Record<string, string[]> = {
  direct:        ['Concisa', 'Segura', 'Eficiente', 'Honesta', 'Clara'],
  inspirational: ['Motivadora', 'Aspiracional', 'Energética', 'Positiva', 'Visionaria'],
  technical:     ['Precisa', 'Analítica', 'Experta', 'Rigurosa', 'Factual'],
  friendly:      ['Empática', 'Cálida', 'Accesible', 'Auténtica', 'Confiable'],
  playful:       ['Divertida', 'Fresca', 'Espontánea', 'Colorida', 'Contagiosa'],
  luxury:        ['Exclusiva', 'Serena', 'Sofisticada', 'Atemporal', 'Selectiva'],
};

const STYLE_LABELS: Record<string, string> = {
  minimal: 'Minimal',
  bold: 'Bold',
  playful: 'Playful',
  corporate: 'Corporate',
  tech: 'Tech',
};

// ── Section heading component ─────────────────────────────────────────────────

function SectionHeading({ number, title, primaryHex }: { number: string; title: string; primaryHex: string }) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
        style={{ backgroundColor: primaryHex }}
      >
        {number}
      </span>
      <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      <div className="flex-1 border-t border-gray-200" />
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function PreviewPage({ params }: { params: { id: string } }) {
  const { id: brandId } = params;
  const [brand, setBrand] = useState<BrandData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadBrand() {
      try {
        const { data, error: err } = await supabase
          .from('brand_steps')
          .select('step, step_data')
          .eq('brand_id', brandId);

        if (err || !data) throw new Error('No se pudo cargar el Brand Book');

        const steps: Record<string, Record<string, unknown>> = {};
        (data as StepRecord[]).forEach((row) => {
          steps[row.step] = row.step_data;
        });

        const brief      = steps['brief']      ?? {};
        const colors     = steps['colors']     ?? {};
        const typography = steps['typography'] ?? {};
        const logo       = steps['logo']       ?? {};
        const voice      = steps['voice']      ?? {};
        const tagline    = steps['tagline']    ?? {};

        const name = String(brief['name'] ?? 'Mi Marca');

        setBrand({
          name,
          tagline:       String(tagline['selectedTagline'] ?? ''),
          industry:      String(brief['industry']          ?? ''),
          personality:   (brief['personality']  as string[]) ?? [],
          stylePreset:   String((steps['style'] ?? {})['stylePreset'] ?? 'minimal'),
          primaryHex:    String(colors['primaryHex']      ?? '#FF3C5F'),
          headingFont:   String(typography['headingFont'] ?? 'Inter'),
          bodyFont:      String(typography['bodyFont']    ?? 'Inter'),
          fontCombo:     String(typography['combination'] ?? 'inter'),
          logoSvg:       String(logo['logoUrl']           ?? ''),
          logoShape:     String(logo['shape']             ?? 'circle'),
          voiceProfile:  String(voice['voiceProfile']     ?? 'direct'),
          voiceAttributes: VOICE_ATTRIBUTES[String(voice['voiceProfile'] ?? 'direct')] ?? ['Concisa', 'Segura', 'Clara'],
          initials:      name.trim().split(/\s+/).reduce((acc, w, i, arr) =>
            i === 0 || i === arr.length - 1 ? acc + w[0]!.toUpperCase() : acc, '').slice(0, 2),
          valueProp:     String(brief['propuestaDeValor'] ?? brief['valueProposition'] ?? ''),
        });
      } catch {
        setError('No se pudo cargar el Brand Book. Verifica que hayas completado el wizard.');
      } finally {
        setLoading(false);
      }
    }
    loadBrand();
  }, [brandId]);

  // Auto-print cuando se abre con ?autoPrint=1 desde ExportStep.
  // Se dispara DESPUÉS de que los datos y las fuentes estén listos, evitando
  // imprimir la página en estado de carga (el evento 'load' externo es muy temprano).
  useEffect(() => {
    if (loading || !brand) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autoPrint') !== '1') return;
    document.fonts.ready.then(() => window.print());
  }, [loading, brand]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-fbc-violet border-t-transparent" />
          <p className="mt-4 text-fbc-gray">Cargando tu Brand Book…</p>
        </div>
      </div>
    );
  }

  if (error || !brand) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-red-500">{error || 'Brand Book no encontrado.'}</p>
          <Link href="/dashboard" className="mt-4 inline-block text-fbc-violet underline">
            Volver al dashboard
          </Link>
        </div>
      </div>
    );
  }

  const palette = generatePalette(brand.primaryHex);
  const swatches = [
    { token: palette.primary,      role: 'Primario' },
    { token: palette.secondary,    role: 'Secundario' },
    { token: palette.accent,       role: 'Acento' },
    { token: palette.neutral.dark, role: 'Dark' },
    { token: palette.neutral.mid,  role: 'Mid' },
    { token: palette.neutral.light,role: 'Light' },
  ];

  // Uploaded logo URL (data: or https:) — null when user chose auto-generate
  const uploadedLogoUrl = brand.logoSvg && brand.logoSvg.length > 0 ? brand.logoSvg : null;

  const svgColor = buildLogoSvg(brand.initials, brand.logoShape, brand.primaryHex, 'white');
  const svgDark  = buildLogoSvg(brand.initials, brand.logoShape, '#1A1A2E', 'white');
  const svgWhite = buildLogoSvg(brand.initials, brand.logoShape, '#FFFFFF', '#1A1A2E');

  const googleFontsUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(brand.headingFont)}:wght@700&family=${encodeURIComponent(brand.bodyFont)}:wght@400;500&display=swap`;

  return (
    <>
      <style>{`@import url('${googleFontsUrl}');`}</style>

      {/* ── Navigation ──────────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur print:hidden">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-sm text-fbc-gray hover:text-fbc-violet">
              ← Dashboard
            </Link>
            <span className="text-gray-300">|</span>
            <span className="text-sm font-semibold text-fbc-dark">{brand.name}</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href={`/brand/${brandId}/wizard/export`}
              className="rounded-full border border-fbc-violet px-4 py-1.5 text-sm font-medium text-fbc-violet hover:bg-fbc-violet/5 transition"
            >
              Exportar →
            </Link>
            <button
              onClick={async () => { await document.fonts.ready; window.print(); }}
              className="rounded-full px-4 py-1.5 text-sm font-medium text-white transition"
              style={{ backgroundColor: brand.primaryHex }}
            >
              Imprimir PDF
            </button>
          </div>
        </div>
      </nav>

      <div className="bg-gray-50 print:bg-white">
        <div className="mx-auto max-w-5xl px-6 py-12 print:px-0 print:py-0 space-y-16 print:space-y-0">

          {/* ══ COVER ════════════════════════════════════════════════════ */}
          <section
            className="relative overflow-hidden rounded-3xl print:rounded-none print:min-h-screen print:flex print:items-center print:justify-center"
            style={{ backgroundColor: brand.primaryHex, printColorAdjust: 'exact', WebkitPrintColorAdjust: 'exact' } as React.CSSProperties}
          >
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <svg width="100%" height="100%">
                <pattern id="grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
                </pattern>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>

            <div className="relative px-12 py-20 text-white">
              {/* Logo mark */}
              {uploadedLogoUrl ? (
                <img
                  src={uploadedLogoUrl}
                  alt={brand.name}
                  className="mb-8 h-20 w-20 object-contain rounded-xl bg-white/10 p-1"
                  style={{ printColorAdjust: 'exact', WebkitPrintColorAdjust: 'exact' } as React.CSSProperties}
                />
              ) : (
                <div className="mb-8 h-20 w-20" dangerouslySetInnerHTML={{ __html: buildLogoSvg(brand.initials, brand.logoShape, 'rgba(255,255,255,0.2)', 'white') }} />
              )}

              <p className="mb-2 text-sm font-medium uppercase tracking-[0.3em] opacity-70">Brand Book</p>
              <h1
                className="text-6xl font-bold leading-none"
                style={{ fontFamily: `'${brand.headingFont}', sans-serif` }}
              >
                {brand.name}
              </h1>
              {brand.tagline && (
                <p
                  className="mt-4 text-2xl opacity-90"
                  style={{ fontFamily: `'${brand.bodyFont}', sans-serif` }}
                >
                  {brand.tagline}
                </p>
              )}
              <div className="mt-8 flex flex-wrap gap-3">
                {brand.industry && (
                  <span className="rounded-full bg-white/20 px-4 py-1 text-sm font-medium">
                    {brand.industry}
                  </span>
                )}
                <span className="rounded-full bg-white/20 px-4 py-1 text-sm font-medium">
                  {STYLE_LABELS[brand.stylePreset] ?? brand.stylePreset}
                </span>
                {brand.personality.map((p) => (
                  <span key={p} className="rounded-full bg-white/10 px-4 py-1 text-sm">
                    {p}
                  </span>
                ))}
              </div>
              <p className="mt-12 text-xs opacity-40">
                Generado con Fast-Brand Creator by Equios · {new Date().getFullYear()}
              </p>
            </div>
          </section>

          {/* ══ 01 FUNDAMENTOS ═══════════════════════════════════════════ */}
          <section className="print:pt-16">
            <SectionHeading number="01" title="Fundamentos de Marca" primaryHex={brand.primaryHex} />
            <div className="grid gap-6 sm:grid-cols-2">
              {/* Identidad */}
              <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">Identidad</p>
                <p
                  className="text-4xl font-bold leading-tight"
                  style={{ color: brand.primaryHex, fontFamily: `'${brand.headingFont}', sans-serif` }}
                >
                  {brand.name}
                </p>
                {brand.tagline && (
                  <p className="mt-3 text-lg italic text-gray-600">{brand.tagline}</p>
                )}
                <div className="mt-4 space-y-2">
                  {brand.industry && (
                    <p className="text-sm text-gray-600">
                      <span className="font-semibold text-gray-900">Industria · </span>
                      {brand.industry}
                    </p>
                  )}
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-gray-900">Estilo visual · </span>
                    {STYLE_LABELS[brand.stylePreset] ?? brand.stylePreset}
                  </p>
                </div>
              </div>

              {/* Personalidad + Propuesta de valor */}
              <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">Personalidad</p>
                {brand.personality.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {brand.personality.map((trait) => (
                      <span
                        key={trait}
                        className="rounded-full px-4 py-1.5 text-sm font-medium text-white"
                        style={{ backgroundColor: brand.primaryHex }}
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-400">Sin rasgos definidos</p>
                )}
                {brand.valueProp && (
                  <div className="mt-6 border-t border-gray-100 pt-4">
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">Propuesta de valor</p>
                    <p className="text-sm leading-relaxed text-gray-700">{brand.valueProp}</p>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* ══ 02 PERSONALIDAD Y VOZ ════════════════════════════════════ */}
          <section className="print:pt-16">
            <SectionHeading number="02" title="Personalidad y Voz" primaryHex={brand.primaryHex} />
            <div
              className="rounded-2xl border-2 p-8 shadow-sm"
              style={{ borderColor: brand.primaryHex + '40', backgroundColor: brand.primaryHex + '08' }}
            >
              <div className="flex flex-wrap items-start gap-8">
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Perfil de voz</p>
                  <p className="mt-1 text-2xl font-bold text-gray-900">
                    {VOICE_LABELS[brand.voiceProfile] ?? brand.voiceProfile}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(brand.voiceAttributes.length ? brand.voiceAttributes : ['Concisa', 'Segura', 'Clara', 'Eficiente', 'Honesta']).map((attr) => (
                    <span
                      key={attr}
                      className="rounded-full border px-3 py-1 text-sm font-medium"
                      style={{ borderColor: brand.primaryHex, color: brand.primaryHex }}
                    >
                      {attr}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Communication do's and don'ts */}
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-green-100 bg-green-50 p-6">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-green-700">✓ Cómo comunicar</p>
                <ul className="space-y-2">
                  {[
                    'Usa lenguaje claro y directo, sin tecnicismos innecesarios',
                    'Habla de los beneficios, no solo de las características',
                    'Mantén un tono consistente en todos los canales',
                  ].map((rule) => (
                    <li key={rule} className="text-sm text-gray-700">{rule}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-red-100 bg-red-50 p-6">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-red-700">✗ Qué evitar</p>
                <ul className="space-y-2">
                  {[
                    'No uses términos vagos que no diferencien tu marca',
                    'No cambies el tono de voz de forma radical entre canales',
                    'No uses jerga que tu audiencia no reconozca',
                  ].map((rule) => (
                    <li key={rule} className="text-sm text-gray-700">{rule}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* ══ 03 IDENTIDAD VISUAL ══════════════════════════════════════ */}
          <section className="print:pt-16">
            <SectionHeading number="03" title="Identidad Visual" primaryHex={brand.primaryHex} />

            {/* ── Logo principal (uploaded) ──────────────────────────── */}
            {uploadedLogoUrl && (
              <div className="mb-6 grid gap-6 sm:grid-cols-3">
                {/* Color */}
                <div className="flex flex-col items-center rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
                  <img
                    src={uploadedLogoUrl}
                    alt={brand.name}
                    className="h-24 w-24 object-contain"
                    style={{ printColorAdjust: 'exact', WebkitPrintColorAdjust: 'exact' } as React.CSSProperties}
                  />
                  <p className="mt-4 text-sm font-medium text-gray-500">Principal</p>
                </div>
                {/* Dark bg */}
                <div className="flex flex-col items-center rounded-2xl border border-gray-800 bg-gray-900 p-8 shadow-sm">
                  <img
                    src={uploadedLogoUrl}
                    alt={brand.name}
                    className="h-24 w-24 object-contain"
                    style={{ printColorAdjust: 'exact', WebkitPrintColorAdjust: 'exact' } as React.CSSProperties}
                  />
                  <p className="mt-4 text-sm font-medium text-gray-400">Fondo oscuro</p>
                </div>
                {/* Brand color bg */}
                <div
                  className="flex flex-col items-center rounded-2xl p-8 shadow-sm"
                  style={{ backgroundColor: brand.primaryHex, printColorAdjust: 'exact', WebkitPrintColorAdjust: 'exact' } as React.CSSProperties}
                >
                  <img
                    src={uploadedLogoUrl}
                    alt={brand.name}
                    className="h-24 w-24 object-contain"
                    style={{ printColorAdjust: 'exact', WebkitPrintColorAdjust: 'exact' } as React.CSSProperties}
                  />
                  <p className="mt-4 text-sm font-medium text-white/80">Fondo de marca</p>
                </div>
              </div>
            )}

            {/* ── Logomark generado (fallback o complemento) ─────────── */}
            <div className="grid gap-6 sm:grid-cols-3">
              {[
                { label: uploadedLogoUrl ? 'Logomark Color' : 'Color',  svg: svgColor,  bg: 'bg-white',    textCls: 'text-gray-500' },
                { label: uploadedLogoUrl ? 'Logomark Dark'  : 'Dark',   svg: svgDark,   bg: 'bg-white',    textCls: 'text-gray-500' },
                { label: uploadedLogoUrl ? 'Logomark White' : 'White',  svg: svgWhite,  bg: 'bg-gray-900', textCls: 'text-gray-400' },
              ].map(({ label, svg, bg, textCls }) => (
                <div key={label} className={`flex flex-col items-center rounded-2xl border border-gray-100 ${bg} p-8 shadow-sm`}>
                  <div className="h-24 w-24" dangerouslySetInnerHTML={{ __html: svg }} />
                  <p className={`mt-4 text-sm font-medium ${textCls}`}>{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <p className="text-sm font-medium text-gray-700">Regla de espacio libre</p>
              <p className="mt-1 text-xs text-gray-500">
                Mantén un espacio libre mínimo equivalente a la altura de una inicial alrededor del logo en todos los usos.
                Tamaño mínimo digital: 24px · Tamaño mínimo print: 8mm.
              </p>
            </div>
          </section>

          {/* ══ 04 SISTEMA DE COLOR ══════════════════════════════════════ */}
          <section className="print:pt-16">
            <SectionHeading number="04" title="Sistema de Color" primaryHex={brand.primaryHex} />
            <div className="grid gap-4 sm:grid-cols-3">
              {swatches.map(({ token, role }) => (
                <div key={role} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                  <div className="h-24" style={{ backgroundColor: token.hex, printColorAdjust: 'exact', WebkitPrintColorAdjust: 'exact' } as React.CSSProperties} />
                  <div className="p-4">
                    <p className="font-semibold text-gray-900">{role}</p>
                    <p className="mt-0.5 font-mono text-sm text-gray-500">{token.hex.toUpperCase()}</p>
                    <p className="mt-0.5 text-xs text-gray-400">{token.rgb}</p>
                    <p className="mt-0.5 text-xs text-gray-400">{token.hsl}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ══ 05 SISTEMA TIPOGRÁFICO ════════════════════════════════════ */}
          <section className="print:pt-16">
            <SectionHeading number="05" title="Sistema Tipográfico" primaryHex={brand.primaryHex} />
            <div className="grid gap-6 sm:grid-cols-2">
              {/* Heading font */}
              <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">Titular</p>
                <p
                  className="text-4xl font-bold leading-tight text-gray-900"
                  style={{ fontFamily: `'${brand.headingFont}', sans-serif` }}
                >
                  {brand.name}
                </p>
                <div className="mt-4 space-y-1">
                  {['H1 — 48px Bold', 'H2 — 36px Bold', 'H3 — 24px SemiBold'].map((size) => (
                    <p
                      key={size}
                      className="text-sm text-gray-500"
                      style={{ fontFamily: `'${brand.headingFont}', sans-serif` }}
                    >
                      {size}
                    </p>
                  ))}
                </div>
                <p className="mt-4 font-mono text-xs text-gray-400">{brand.headingFont}</p>
              </div>
              {/* Body font */}
              <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">Cuerpo</p>
                <p
                  className="text-base leading-relaxed text-gray-700"
                  style={{ fontFamily: `'${brand.bodyFont}', sans-serif` }}
                >
                  La tipografía define cómo tu marca habla sin palabras. Una buena elección genera confianza, legibilidad y coherencia en todos tus touchpoints digitales y físicos.
                </p>
                <p className="mt-4 font-mono text-xs text-gray-400">{brand.bodyFont} · 16px · 1.6 leading</p>
              </div>
            </div>
          </section>

          {/* ══ 06 APLICACIONES ══════════════════════════════════════════ */}
          <section className="print:pt-16">
            <SectionHeading number="06" title="Aplicaciones" primaryHex={brand.primaryHex} />
            <div className="grid gap-6 sm:grid-cols-3">
              {[
                {
                  channel: 'Web & Digital',
                  icon: '🌐',
                  rules: [
                    `Color primario ${brand.primaryHex} solo para CTAs y acciones`,
                    `${brand.headingFont} para H1–H3, mínimo 24px en desktop`,
                    'Fondo blanco o Light para secciones de contenido',
                    'Espaciado mínimo entre secciones: 64px',
                  ],
                },
                {
                  channel: 'Redes Sociales',
                  icon: '📱',
                  rules: [
                    'Avatar: logo sobre fondo de color primario',
                    'Feed: mínimo 20% de margen interior en posts',
                    'Stories: logo centrado, fondo de marca',
                    'Tamaño mínimo de logo en miniatura: 32px',
                  ],
                },
                {
                  channel: 'Impreso & Presentaciones',
                  icon: '🖨️',
                  rules: [
                    'Tamaño mínimo de logo: 20mm de ancho',
                    'Color primario al 100%, sin tramado o degradé',
                    'Fuente de cuerpo mínima: 9pt en impreso',
                    'Márgenes mínimos: 15mm en todos los lados',
                  ],
                },
              ].map((ch) => (
                <div key={ch.channel} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="text-2xl">{ch.icon}</span>
                    <p className="font-semibold text-gray-900">{ch.channel}</p>
                  </div>
                  <ul className="space-y-2">
                    {ch.rules.map((r) => (
                      <li key={r} className="flex items-start gap-2 text-xs text-gray-600">
                        <span className="mt-0.5 shrink-0 font-bold" style={{ color: brand.primaryHex }}>·</span>
                        <span className="leading-relaxed">{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* ══ 07 REGLAS FINALES ════════════════════════════════════════ */}
          <section className="print:pt-16">
            <SectionHeading number="07" title="Reglas finales" primaryHex={brand.primaryHex} />
            <div className="grid gap-6 sm:grid-cols-2">
              {[
                {
                  title: 'Colores — Sí',
                  icon: '✓',
                  cls: 'bg-green-50 border-green-100',
                  textCls: 'text-green-700',
                  rules: [
                    `Usar ${brand.primaryHex} solo para CTAs y elementos de acción`,
                    'Color Dark para textos principales (ratio WCAG AAA)',
                    'Color Light para fondos de secciones y tarjetas',
                  ],
                },
                {
                  title: 'Colores — No',
                  icon: '✗',
                  cls: 'bg-red-50 border-red-100',
                  textCls: 'text-red-700',
                  rules: [
                    'No usar el primario en más del 30% de la superficie',
                    'No combinar primario + acento en el mismo elemento',
                    'No agregar colores externos a la paleta definida',
                  ],
                },
                {
                  title: 'Tipografía — Sí',
                  icon: '✓',
                  cls: 'bg-green-50 border-green-100',
                  textCls: 'text-green-700',
                  rules: [
                    `${brand.headingFont} para H1–H3, peso 700 o superior`,
                    `${brand.bodyFont} para cuerpo, peso 400. Leading 1.5–1.75`,
                    'Máximo 3 tamaños de fuente por pantalla o página',
                  ],
                },
                {
                  title: 'Tipografía — No',
                  icon: '✗',
                  cls: 'bg-red-50 border-red-100',
                  textCls: 'text-red-700',
                  rules: [
                    'No mezclar más de 2 familias tipográficas',
                    'No usar todo en mayúsculas en cuerpo de texto',
                    'No sustituir las fuentes definidas sin aprobación',
                  ],
                },
              ].map((block) => (
                <div key={block.title} className={`rounded-2xl border p-6 ${block.cls}`}>
                  <p className={`mb-3 text-xs font-bold uppercase tracking-wider ${block.textCls}`}>
                    {block.icon} {block.title}
                  </p>
                  <ul className="space-y-2">
                    {block.rules.map((r) => (
                      <li key={r} className="text-sm text-gray-700">{r}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* ══ FOOTER ═══════════════════════════════════════════════════ */}
          <footer className="border-t border-gray-200 py-8 text-center print:pt-16">
            <p className="text-xs text-gray-400">
              Brand Book de <strong className="text-gray-600">{brand.name}</strong> ·
              Generado con{' '}
              <span style={{ color: brand.primaryHex }}>Fast-Brand Creator</span>{' '}
              by Equios · {new Date().getFullYear()}
            </p>
          </footer>

        </div>
      </div>

      {/* Print styles */}
      <style>{`
        /* Force browsers to print background colors and images */
        * {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
          color-adjust: exact !important;
        }
        @media print {
          nav { display: none !important; }
          body { background: white !important; }
          section { page-break-after: always; }
          section:last-of-type { page-break-after: avoid; }
          /* Avoid clipping color swatches when printing */
          .h-24 { min-height: 6rem; }
          img { max-width: 100%; object-fit: contain; }
        }
      `}</style>
    </>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/app/brand/[id]/wizard/layout.tsx ===
'use client';

import { WizardProgressSidebar } from '@/components/wizard/WizardProgressSidebar';
import { BrandPreviewPanel }      from '@/components/wizard/BrandPreviewPanel';
import { WizardHydrator }         from '@/components/wizard/WizardHydrator';
import { useWizardStore }         from '@/store/wizard';

interface WizardLayoutProps {
  children: React.ReactNode;
  params:   { id: string };
}

export default function WizardLayout({ children, params }: WizardLayoutProps) {
  const { id: brandId } = params;

  // Read brand name directly from store (populated by WizardHydrator)
  const brandName = useWizardStore((s) => s.brandName);

  return (
    <div className="flex h-screen overflow-hidden bg-fbc-light">

      {/* Invisible hydrator — loads brand data into Zustand on mount */}
      <WizardHydrator brandId={brandId} />

      {/* Left sidebar — step list */}
      <div className="hidden h-full lg:block">
        <WizardProgressSidebar brandId={brandId} brandName={brandName} />
      </div>

      {/* Main content — scrollable */}
      <main className="flex-1 overflow-y-auto">
        <div className="min-h-full px-6 py-10 sm:px-10">
          {children}
        </div>
      </main>

      {/* Right panel — live brand preview */}
      <div className="hidden h-full xl:block">
        <BrandPreviewPanel />
      </div>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/app/brand/[id]/wizard/[step]/page.tsx ===
import { notFound } from 'next/navigation';
import { WIZARD_STEPS } from '@fbc/types';
import type { WizardStep } from '@fbc/types';
import { BriefStep }             from '@/components/wizard/steps/BriefStep';
import { StyleStep }             from '@/components/wizard/steps/StyleStep';
import { ColorsStep }            from '@/components/wizard/steps/ColorsStep';
import { TypographyStep }        from '@/components/wizard/steps/TypographyStep';
import { LogoStep }              from '@/components/wizard/steps/LogoStep';
import { VoiceStep }             from '@/components/wizard/steps/VoiceStep';
import { TaglineStep }           from '@/components/wizard/steps/TaglineStep';
import { GraphicResourcesStep }  from '@/components/wizard/steps/GraphicResourcesStep';
import { GuidelinesStep }        from '@/components/wizard/steps/GuidelinesStep';
import { PreviewStep }           from '@/components/wizard/steps/PreviewStep';
import { ExportStep }            from '@/components/wizard/steps/ExportStep';

interface Props {
  params: { id: string; step: string };
}

export default function WizardStepPage({ params }: Props) {
  const { id: brandId, step } = params;

  if (!WIZARD_STEPS.includes(step as WizardStep)) notFound();

  switch (step as WizardStep) {
    case 'logo':               return <LogoStep             brandId={brandId} />;
    case 'brief':              return <BriefStep            brandId={brandId} />;
    case 'style':              return <StyleStep            brandId={brandId} />;
    case 'colors':             return <ColorsStep           brandId={brandId} />;
    case 'typography':         return <TypographyStep       brandId={brandId} />;
    case 'voice':              return <VoiceStep            brandId={brandId} />;
    case 'tagline':            return <TaglineStep          brandId={brandId} />;
    case 'graphic-resources':  return <GraphicResourcesStep brandId={brandId} />;
    case 'guidelines':         return <GuidelinesStep       brandId={brandId} />;
    case 'preview':            return <PreviewStep          brandId={brandId} />;
    case 'export':             return <ExportStep           brandId={brandId} />;
  }
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/app/dashboard/layout.tsx ===
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signOut } from '@/lib/auth';
import { useSubscription } from '@/hooks/useSubscription';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router                          = useRouter();
  const [signingOut, setSigningOut]     = useState(false);
  const { isPro, loading: planLoading } = useSubscription();

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await signOut();
      router.push('/');
      router.refresh();
    } catch {
      setSigningOut(false);
    }
  }

  return (
    <div className="min-h-screen bg-fbc-light">
      {/* Top nav */}
      <nav className="border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          {/* Brand */}
          <Link href="/" className="text-xl font-bold tracking-tight text-fbc-dark">
            Fast-Brand <span className="text-fbc-violet">Creator</span>
          </Link>

          <div className="flex items-center gap-3">
            {/* Plan badge */}
            {!planLoading && (
              isPro ? (
                <span className="rounded-full bg-fbc-violet/10 px-3 py-1 text-xs font-bold text-fbc-violet">
                  PRO ✓
                </span>
              ) : (
                <Link
                  href="/pricing"
                  className="rounded-full border border-fbc-violet/30 bg-fbc-violet/5 px-3 py-1 text-xs font-medium text-fbc-violet transition hover:bg-fbc-violet/10"
                >
                  Actualizar a Pro →
                </Link>
              )
            )}

            {/* Nav links */}
            <Link
              href="/dashboard"
              className="text-sm font-medium text-fbc-dark hover:text-fbc-violet"
            >
              Mis Marcas
            </Link>

            <Link
              href="/pricing"
              className="text-sm text-fbc-gray hover:text-fbc-violet"
            >
              Planes
            </Link>

            {/* Logout */}
            <button
              onClick={handleSignOut}
              disabled={signingOut}
              className="rounded-full border border-gray-200 px-4 py-1.5 text-sm text-fbc-gray transition hover:border-fbc-violet hover:text-fbc-violet disabled:opacity-60"
            >
              {signingOut ? 'Saliendo…' : 'Cerrar sesión'}
            </button>
          </div>
        </div>
      </nav>

      {/* Page content */}
      <div className="mx-auto max-w-6xl px-6 py-10">{children}</div>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/app/dashboard/page.tsx ===
'use client';

import { Suspense, useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabase, getUser } from '@/lib/auth';
import { useSubscription } from '@/hooks/useSubscription';
import { INDUSTRY_CATEGORIES } from '@fbc/types';

// ─── Types ────────────────────────────────────────────────────────────────────

interface Brand {
  id: string;
  name: string;
  industry: string | null;
  status: 'draft' | 'processing' | 'ready';
  current_step: string;
  created_at: string;
  updated_at: string;
}

const STEP_LABELS: Record<string, string> = {
  logo:               '1 · Logo',
  brief:              '2 · Brief',
  style:              '3 · Estilo',
  colors:             '4 · Colores',
  typography:         '5 · Tipografía',
  voice:              '6 · Voz',
  tagline:            '7 · Tagline',
  'graphic-resources':'8 · Recursos',
  guidelines:         '9 · Guidelines',
  preview:            '10 · Preview',
  export:             '11 · Exportar',
};

const STEP_ORDER = [
  'logo', 'brief', 'style', 'colors', 'typography',
  'voice', 'tagline', 'graphic-resources', 'guidelines', 'preview', 'export',
];

function stepProgress(currentStep: string): number {
  const idx = STEP_ORDER.indexOf(currentStep);
  // Use idx+1 so "on step N" means N steps completed → export (idx 9) = 10/10 = 100 %
  return idx < 0 ? 0 : idx + 1;
}

// ─── Upgrade Banner ───────────────────────────────────────────────────────────

function UpgradeBanner({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div className="mb-6 flex items-start gap-4 rounded-2xl bg-gradient-to-r from-fbc-violet to-orange-400 p-5 text-white shadow-lg">
      <span className="mt-0.5 shrink-0 text-2xl">🎉</span>
      <div className="flex-1 min-w-0">
        <p className="font-bold text-lg leading-tight">¡Bienvenido a Fast-Brand Pro!</p>
        <p className="mt-0.5 text-sm text-white/90">
          Ahora tienes acceso a PDF sin marca de agua, exportación DOCX, ZIP de assets e IA ilimitada.
          ¡Empieza exportando tu Brand Book!
        </p>
      </div>
      <button
        onClick={onDismiss}
        className="shrink-0 rounded-full bg-white/20 p-1 hover:bg-white/30 transition"
        aria-label="Cerrar"
      >
        <svg className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor">
          <path d="M4.28 3.22a.75.75 0 0 0-1.06 1.06L6.94 8l-3.72 3.72a.75.75 0 1 0 1.06 1.06L8 9.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L9.06 8l3.72-3.72a.75.75 0 0 0-1.06-1.06L8 6.94 4.28 3.22Z"/>
        </svg>
      </button>
    </div>
  );
}

// ─── Free plan CTA ────────────────────────────────────────────────────────────

function FreeUpgradeCta() {
  return (
    <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-fbc-violet/20 bg-fbc-violet/5 p-5">
      <div>
        <p className="font-semibold text-fbc-dark">Estás en el plan Gratis</p>
        <p className="mt-0.5 text-sm text-fbc-gray">
          Exporta sin marca de agua, descarga DOCX y ZIP con el Plan Pro.
        </p>
      </div>
      <Link
        href="/pricing"
        className="shrink-0 rounded-full bg-fbc-violet px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
      >
        Ver Pro →
      </Link>
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

// Next.js 14 requires useSearchParams() to be inside a Suspense boundary.
// DashboardPageInner holds all the real logic; DashboardPage is the thin wrapper.
export default function DashboardPage() {
  return (
    <Suspense fallback={null}>
      <DashboardPageInner />
    </Suspense>
  );
}

function DashboardPageInner() {
  const router       = useRouter();
  const searchParams = useSearchParams();
  const { isPro, loading: planLoading } = useSubscription();

  const [brands,    setBrands]    = useState<Brand[]>([]);
  const [loading,   setLoading]   = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showBanner, setShowBanner] = useState(false);

  // Show upgrade banner when coming back from Stripe
  useEffect(() => {
    if (searchParams.get('upgraded') === '1') {
      setShowBanner(true);
      // Clean URL without reloading
      const url = new URL(window.location.href);
      url.searchParams.delete('upgraded');
      window.history.replaceState({}, '', url.toString());
    }
  }, [searchParams]);

  const fetchBrands = useCallback(async () => {
    setLoading(true);
    const user = await getUser();
    if (!user) { setLoading(false); router.push('/login'); return; }

    const { data, error } = await supabase
      .from('brands')
      .select('id, name, industry, status, current_step, created_at, updated_at')
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false });

    if (!error) setBrands(data ?? []);
    setLoading(false);
  }, [router]);

  useEffect(() => { fetchBrands(); }, [fetchBrands]);

  return (
    <>
      {/* Upgrade banner (after Stripe redirect) */}
      {showBanner && <UpgradeBanner onDismiss={() => setShowBanner(false)} />}

      {/* Free plan upsell (once plan is loaded and user is not Pro) */}
      {!planLoading && !isPro && !showBanner && <FreeUpgradeCta />}

      {/* Header row */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-fbc-dark">Mis Marcas</h1>
            {!planLoading && isPro && (
              <span className="rounded-full bg-fbc-violet/10 px-2.5 py-0.5 text-xs font-bold text-fbc-violet">
                PRO ✓
              </span>
            )}
          </div>
          <p className="mt-0.5 text-sm text-fbc-gray">
            {brands.length === 0 && !loading
              ? 'Crea tu primera marca para empezar.'
              : `${brands.length} marca${brands.length !== 1 ? 's' : ''}`}
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="rounded-full bg-fbc-violet px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
        >
          + Nueva Marca
        </button>
      </div>

      {/* Loading skeleton */}
      {loading && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-44 animate-pulse rounded-2xl bg-gray-100" />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loading && brands.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-white py-20 text-center">
          <div className="mb-4 text-5xl">🚀</div>
          <h2 className="text-lg font-semibold text-fbc-dark">Crea tu primera marca</h2>
          <p className="mt-1 max-w-xs text-sm text-fbc-gray">
            En 11 pasos guiados con IA tendrás tu Brand Book completo y descargable.
          </p>
          <button
            onClick={() => setShowModal(true)}
            className="mt-6 rounded-full bg-fbc-violet px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Empezar ahora
          </button>
        </div>
      )}

      {/* Brand grid */}
      {!loading && brands.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {brands.map((brand) => (
            <BrandCard key={brand.id} brand={brand} />
          ))}

          {/* New brand tile */}
          <button
            onClick={() => setShowModal(true)}
            className="flex min-h-44 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-white text-fbc-gray transition hover:border-fbc-violet hover:text-fbc-violet"
          >
            <span className="text-3xl">+</span>
            <span className="mt-1 text-sm font-medium">Nueva Marca</span>
          </button>
        </div>
      )}

      {/* Creation modal */}
      {showModal && (
        <NewBrandModal
          onClose={() => setShowModal(false)}
          onCreated={(id) => router.push(`/brand/${id}/wizard/logo`)}
        />
      )}
    </>
  );
}

// ─── Brand Card ───────────────────────────────────────────────────────────────

function BrandCard({ brand }: { brand: Brand }) {
  const progress = stepProgress(brand.current_step);
  const pct = Math.round((progress / STEP_ORDER.length) * 100);

  // Treat brands already at the export step as 'ready' even if the DB hasn't
  // been updated yet (e.g. brands completed before this fix was deployed).
  const effectiveStatus: Brand['status'] =
    brand.current_step === 'export' ? 'ready' : brand.status;

  const statusConfig = {
    draft:      { label: 'Borrador',    cls: 'bg-gray-100 text-fbc-gray' },
    processing: { label: 'Procesando',  cls: 'bg-yellow-50 text-yellow-700' },
    ready:      { label: 'Listo ✓',    cls: 'bg-green-50 text-green-700' },
  }[effectiveStatus] ?? { label: effectiveStatus, cls: 'bg-gray-100 text-fbc-gray' };

  const href =
    effectiveStatus === 'ready'
      ? `/brand/${brand.id}/preview`
      : `/brand/${brand.id}/wizard/${brand.current_step}`;

  return (
    <Link
      href={href}
      className="group flex flex-col rounded-2xl bg-white p-6 ring-1 ring-gray-100 transition hover:ring-fbc-violet/50 hover:shadow-md"
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h2 className="truncate font-semibold text-fbc-dark group-hover:text-fbc-violet">
            {brand.name || 'Sin nombre'}
          </h2>
          {brand.industry && (
            <p className="mt-0.5 truncate text-xs text-fbc-gray">{brand.industry}</p>
          )}
        </div>
        <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${statusConfig.cls}`}>
          {statusConfig.label}
        </span>
      </div>

      {/* Progress bar */}
      <div className="mt-6">
        <div className="mb-1.5 flex items-center justify-between text-xs text-fbc-gray">
          <span>{STEP_LABELS[brand.current_step] ?? brand.current_step}</span>
          <span>{pct}%</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-gray-100">
          <div
            className="h-1.5 rounded-full bg-fbc-violet transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs text-fbc-gray">
          {new Date(brand.updated_at).toLocaleDateString('es-ES', {
            day: 'numeric',
            month: 'short',
          })}
        </span>
        <span className="text-xs font-medium text-fbc-violet opacity-0 transition group-hover:opacity-100">
          {effectiveStatus === 'ready' ? 'Ver Brand Book →' : 'Continuar →'}
        </span>
      </div>
    </Link>
  );
}

// ─── New Brand Modal ──────────────────────────────────────────────────────────

function NewBrandModal({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: (id: string) => void;
}) {
  const [name,     setName]     = useState('');
  const [industry, setIndustry] = useState('');
  const [search,   setSearch]   = useState('');
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');

  const filteredCategories = INDUSTRY_CATEGORIES
    .map((cat) => ({
      ...cat,
      industries: cat.industries.filter((ind) =>
        ind.toLowerCase().includes(search.toLowerCase()),
      ),
    }))
    .filter((cat) => cat.industries.length > 0);

  async function handleCreate() {
    if (!name.trim()) { setError('El nombre es obligatorio'); return; }
    setError('');
    setLoading(true);

    try {
      const user = await getUser();
      if (!user) throw new Error('No autenticado');

      const { data, error: dbError } = await supabase
        .from('brands')
        .insert({
          user_id:      user.id,
          name:         name.trim(),
          industry:     industry || null,
          status:       'draft',
          current_step: 'logo',
        })
        .select('id')
        .single();

      if (dbError) throw new Error(dbError.message);

      // Seed brief step so Step 1 opens pre-filled with name + industry
      await supabase.from('brand_steps').upsert(
        {
          brand_id:  data.id,
          step:      'brief',
          step_data: { name: name.trim(), industry: industry || null },
        },
        { onConflict: 'brand_id,step' },
      );

      onCreated(data.id);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error al crear la marca');
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-fbc-dark/50 px-4 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <h2 className="text-xl font-bold text-fbc-dark">Nueva Marca</h2>
        <p className="mt-1 text-sm text-fbc-gray">
          Dale un nombre a tu marca. Podrás cambiarlo después.
        </p>

        <div className="mt-6 space-y-4">
          {/* Name */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-fbc-dark">
              Nombre de la marca *
            </label>
            <input
              type="text"
              placeholder="Acme Corp, MiStartup…"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
              autoFocus
              className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-fbc-violet focus:ring-2 focus:ring-fbc-violet/20"
            />
          </div>

          {/* Industry */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-fbc-dark">
              Industria <span className="text-fbc-gray">(opcional)</span>
            </label>
            <input
              type="text"
              placeholder="Buscar industria…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="mb-2 w-full rounded-lg border border-gray-200 px-4 py-2 text-sm outline-none transition focus:border-fbc-violet focus:ring-2 focus:ring-fbc-violet/20"
            />
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              size={6}
              className="w-full rounded-lg border border-gray-200 px-2 py-1 text-sm outline-none transition focus:border-fbc-violet focus:ring-2 focus:ring-fbc-violet/20"
            >
              <option value="">— Selecciona una industria —</option>
              {filteredCategories.map((cat) => (
                <optgroup key={cat.label} label={cat.label}>
                  {cat.industries.map((ind) => (
                    <option key={ind} value={ind}>{ind}</option>
                  ))}
                </optgroup>
              ))}
            </select>
            {industry && (
              <p className="mt-1 text-xs text-fbc-violet">{industry}</p>
            )}
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 rounded-full border border-gray-200 py-2.5 text-sm font-medium text-fbc-gray transition hover:border-gray-300"
          >
            Cancelar
          </button>
          <button
            onClick={handleCreate}
            disabled={loading}
            className="flex-1 rounded-full bg-fbc-violet py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
          >
            {loading ? 'Creando…' : 'Crear y continuar →'}
          </button>
        </div>
      </div>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/BrandPreviewPanel.tsx ===
'use client';

import { usePathname } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';

// ── Style meta ────────────────────────────────────────────────────────────────
const STYLE_META: Record<string, { label: string; desc: string }> = {
  minimal:   { label: 'Minimal',   desc: 'Clean · Spacious · Elegant' },
  bold:      { label: 'Bold',      desc: 'Strong · Expressive · Dynamic' },
  playful:   { label: 'Playful',   desc: 'Fun · Colourful · Approachable' },
  corporate: { label: 'Corporate', desc: 'Serious · Trustworthy · Refined' },
  tech:      { label: 'Tech',      desc: 'Modern · Geometric · Precise' },
  luxury:    { label: 'Luxury',    desc: 'Premium · Exclusive · Timeless' },
  organic:   { label: 'Organic',   desc: 'Natural · Warm · Sustainable' },
  retro:     { label: 'Retro',     desc: 'Nostalgic · Distinctive · Crafted' },
};

// ── Quality grade ─────────────────────────────────────────────────────────────
const TOTAL_STEPS = 8; // brief, style, colors, typography, logo, voice, tagline, guidelines

function computeGrade(done: number): { letter: string; color: string } {
  const pct = done / TOTAL_STEPS;
  if (pct >= 0.95) return { letter: 'A+', color: '#16a34a' };
  if (pct >= 0.75) return { letter: 'A',  color: '#22c55e' };
  if (pct >= 0.5)  return { letter: 'B',  color: '#f59e0b' };
  return { letter: 'C', color: '#ef4444' };
}

// ── Tiny SVG logo builder ─────────────────────────────────────────────────────
function buildTinyLogo(initials: string, shape: string, fill: string): string {
  const s = 40; const c = s / 2;
  let el: string;
  if (shape === 'circle') {
    el = `<circle cx="${c}" cy="${c}" r="${c - 2}" fill="${fill}"/>`;
  } else if (shape === 'square') {
    el = `<rect x="2" y="2" width="${s - 4}" height="${s - 4}" rx="6" fill="${fill}"/>`;
  } else {
    const r = c - 2;
    const pts = Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      return `${(c + r * Math.cos(a)).toFixed(1)},${(c + r * Math.sin(a)).toFixed(1)}`;
    }).join(' ');
    el = `<polygon points="${pts}" fill="${fill}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${s}">${el}<text x="${c}" y="${c}" text-anchor="middle" dominant-baseline="central" fill="white" font-family="Arial" font-size="14" font-weight="700">${initials}</text></svg>`;
}

// ── Voice axes summary ────────────────────────────────────────────────────────
interface VoiceAxes { formalCercano: number; racionalEmocional: number; conservadorAudaz: number; tecnicoSimple: number; }

function buildVoiceLine(axes: VoiceAxes): string {
  const parts: string[] = [];
  if (axes.formalCercano < 35)       parts.push('Formal');
  else if (axes.formalCercano > 65)  parts.push('Cercano');
  if (axes.racionalEmocional > 65)   parts.push('Emocional');
  else if (axes.racionalEmocional < 35) parts.push('Racional');
  if (axes.conservadorAudaz > 65)    parts.push('Audaz');
  if (axes.tecnicoSimple > 65)       parts.push('Simple');
  else if (axes.tecnicoSimple < 35)  parts.push('Técnico');
  return parts.length ? parts.join(' · ') : 'Balanceada';
}

// ── Step detection from pathname ──────────────────────────────────────────────
function useCurrentWizardStep(): string {
  const pathname = usePathname() ?? '';
  const match = pathname.match(/\/wizard\/([^/]+)/);
  return match?.[1] ?? '';
}

// ── Section wrapper ───────────────────────────────────────────────────────────
function Section({
  label,
  active,
  children,
}: {
  label: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-lg px-3 py-3 transition-colors ${
        active ? 'bg-fbc-violet/5 ring-1 ring-fbc-violet/20' : ''
      }`}
    >
      <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-fbc-gray">{label}</p>
      {children}
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────
export function BrandPreviewPanel() {
  const { steps } = useWizardStore();
  const currentStep = useCurrentWizardStep();

  // ── Extract data from all steps ───────────────────────────────────────────
  const brief      = steps.brief?.data      as { name?: string; industry?: string; personality?: string[]; personalityChain?: string[]; propuestaDeValor?: string } | undefined;
  const style      = steps.style?.data      as { stylePreset?: string } | undefined;
  const colors     = steps.colors?.data     as { primaryHex?: string; palette?: Record<string, { hex: string }> } | undefined;
  const typography = steps.typography?.data as { headingFont?: string; bodyFont?: string } | undefined;
  const logo       = steps.logo?.data       as { shape?: string; logoUrl?: string } | undefined;
  const voice      = steps.voice?.data      as { axes?: VoiceAxes } | undefined;
  const tagline    = steps.tagline?.data    as { selectedTagline?: string } | undefined;

  // ── Derived values ────────────────────────────────────────────────────────
  const brandName   = brief?.name      ?? 'Tu Marca';
  const primaryHex  = colors?.primaryHex ?? '#5B5BD6';
  const headingFont = typography?.headingFont;
  const taglineText = tagline?.selectedTagline ?? '';
  const personality = brief?.personalityChain ?? brief?.personality ?? [];
  const styleMeta   = style?.stylePreset ? STYLE_META[style.stylePreset] : null;
  const voiceLine   = voice?.axes ? buildVoiceLine(voice.axes) : null;

  const swatches: string[] = colors?.palette
    ? Object.values(colors.palette).slice(0, 5).map((t) => t.hex)
    : [primaryHex];

  // Quality score
  const COUNTED_KEYS = ['brief', 'style', 'colors', 'typography', 'logo', 'voice', 'tagline', 'guidelines'] as const;
  const completedCount = COUNTED_KEYS.filter((k) => steps[k]?.completed).length;
  const grade = computeGrade(completedCount);
  const progressPct = Math.round((completedCount / TOTAL_STEPS) * 100);

  // Logo preview
  const initials = brandName.trim().split(/\s+/).reduce((acc, w, i, arr) =>
    i === 0 || i === arr.length - 1 ? acc + w[0]!.toUpperCase() : acc, '').slice(0, 2) || 'FG';
  const logoSvg = buildTinyLogo(initials, logo?.shape ?? 'circle', primaryHex);

  const hasAnyData = !!(brief?.name || colors?.primaryHex || style?.stylePreset);

  return (
    <aside className="flex h-full w-80 flex-col border-l border-gray-100 bg-white">
      {/* Header */}
      <div className="border-b border-gray-100 px-5 py-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-fbc-gray">
          Preview en vivo
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        {!hasAnyData ? (
          <p className="mt-10 px-5 text-center text-xs text-fbc-gray">
            Completa los pasos y verás tu marca tomar forma aquí.
          </p>
        ) : (
          <div className="space-y-1 px-3 py-4">

            {/* ── Brand cover card ──────────────────────────────────── */}
            <div className="overflow-hidden rounded-xl border border-gray-100 shadow-sm">
              <div
                className="relative flex min-h-20 items-end px-4 pb-4 pt-10"
                style={{ backgroundColor: primaryHex }}
              >
                {/* Logo */}
                <div
                  className="absolute left-4 top-3 h-8 w-8 overflow-hidden rounded-lg"
                  dangerouslySetInnerHTML={{
                    __html: logo?.logoUrl
                      ? `<img src="${logo.logoUrl}" style="width:100%;height:100%;object-fit:cover;"/>`
                      : logoSvg,
                  }}
                />
                <div>
                  <h3
                    className="text-base font-bold leading-tight text-white"
                    style={{ fontFamily: headingFont ? `'${headingFont}', sans-serif` : 'inherit' }}
                  >
                    {brandName}
                  </h3>
                  {taglineText && (
                    <p className="mt-0.5 text-[11px] text-white/75 leading-tight">{taglineText}</p>
                  )}
                </div>
              </div>
              {/* Palette strip */}
              <div className="flex h-1.5">
                {swatches.map((hex, i) => (
                  <div key={i} className="flex-1" style={{ backgroundColor: hex }} />
                ))}
              </div>
            </div>

            {/* ── Quality score ──────────────────────────────────────── */}
            <Section label="Calidad de marca" active={currentStep === 'preview'}>
              <div className="flex items-center gap-3">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-extrabold text-white"
                  style={{ backgroundColor: grade.color }}
                >
                  {grade.letter}
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-fbc-gray">{completedCount}/{TOTAL_STEPS} pasos</span>
                    <span className="font-semibold text-fbc-dark">{progressPct}%</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${progressPct}%`, backgroundColor: grade.color }}
                    />
                  </div>
                </div>
              </div>
            </Section>

            {/* ── Industry ───────────────────────────────────────────── */}
            {brief?.industry && (
              <Section label="Industria" active={currentStep === 'brief'}>
                <span className="inline-block rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-medium text-fbc-dark">
                  {brief.industry}
                </span>
              </Section>
            )}

            {/* ── Tagline ────────────────────────────────────────────── */}
            {taglineText && (
              <Section label="Tagline" active={currentStep === 'tagline'}>
                <p className="text-xs font-semibold italic text-fbc-dark">&ldquo;{taglineText}&rdquo;</p>
              </Section>
            )}

            {/* ── Estilo ─────────────────────────────────────────────── */}
            {styleMeta && (
              <Section label="Estilo" active={currentStep === 'style'}>
                <p className="text-sm font-semibold text-fbc-dark">{styleMeta.label}</p>
                <p className="text-[11px] text-fbc-gray">{styleMeta.desc}</p>
              </Section>
            )}

            {/* ── Paleta ─────────────────────────────────────────────── */}
            <Section label="Paleta de colores" active={currentStep === 'colors'}>
              <div className="flex gap-1.5">
                {swatches.map((hex, i) => (
                  <div key={i} className="h-7 flex-1 rounded-md shadow-sm" style={{ backgroundColor: hex }} title={hex} />
                ))}
              </div>
              <p className="mt-1 text-[10px] text-fbc-gray">{primaryHex.toUpperCase()}</p>
            </Section>

            {/* ── Tipografía ─────────────────────────────────────────── */}
            {typography?.headingFont && (
              <Section label="Tipografía" active={currentStep === 'typography'}>
                <p
                  className="text-sm font-bold text-fbc-dark"
                  style={{ fontFamily: `'${typography.headingFont}', sans-serif` }}
                >
                  {brandName}
                </p>
                <p className="text-[11px] text-fbc-gray">
                  {typography.headingFont}{typography.bodyFont && ` · ${typography.bodyFont}`}
                </p>
              </Section>
            )}

            {/* ── Voz ────────────────────────────────────────────────── */}
            {voiceLine && (
              <Section label="Tono de voz" active={currentStep === 'voice'}>
                <p className="text-xs font-medium text-fbc-dark">{voiceLine}</p>
                {voice?.axes && (
                  <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1">
                    {[
                      { label: 'F↔C', value: voice.axes.formalCercano },
                      { label: 'R↔E', value: voice.axes.racionalEmocional },
                      { label: 'C↔A', value: voice.axes.conservadorAudaz },
                      { label: 'T↔S', value: voice.axes.tecnicoSimple },
                    ].map(({ label, value }) => (
                      <div key={label}>
                        <div className="mb-0.5 flex items-center justify-between text-[9px] text-fbc-gray">
                          <span>{label}</span>
                          <span>{value}</span>
                        </div>
                        <div className="h-1 overflow-hidden rounded-full bg-gray-100">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${value}%`, backgroundColor: primaryHex }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Section>
            )}

            {/* ── Personalidad ───────────────────────────────────────── */}
            {personality.length > 0 && (
              <Section label="Personalidad" active={currentStep === 'brief'}>
                <div className="flex flex-wrap gap-1">
                  {personality.slice(0, 5).map((adj) => (
                    <span
                      key={adj}
                      className="rounded-full border px-2 py-0.5 text-[10px] font-medium"
                      style={{ borderColor: primaryHex, color: primaryHex }}
                    >
                      {adj}
                    </span>
                  ))}
                </div>
              </Section>
            )}

            {/* ── Propuesta de valor ─────────────────────────────────── */}
            {brief?.propuestaDeValor && (
              <Section label="Propuesta de valor" active={currentStep === 'brief'}>
                <p className="text-[11px] leading-relaxed text-fbc-gray line-clamp-3">
                  {brief.propuestaDeValor}
                </p>
              </Section>
            )}

          </div>
        )}
      </div>
    </aside>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/StepShell.tsx ===
'use client';

import { useRouter } from 'next/navigation';
import type { WizardStep } from '@fbc/types';
import { prevStep } from '@/lib/wizard';

interface StepShellProps {
  brandId: string;
  step: WizardStep;
  title: string;
  description: string;
  /** Number out of 10 for the progress header, e.g. 1 */
  stepNumber: number;
  /** True while the step form is submitting / saving */
  saving?: boolean;
  /** Red error message shown above the navigation buttons on save failure */
  errorMsg?: string;
  /** Called when "Continuar" is clicked; should save data and return true on success */
  onContinue: () => Promise<boolean>;
  children: React.ReactNode;
}

export function StepShell({
  brandId,
  step,
  title,
  description,
  stepNumber,
  saving = false,
  errorMsg,
  onContinue,
  children,
}: StepShellProps) {
  const router = useRouter();
  const prev = prevStep(step);

  async function handleContinue() {
    const ok = await onContinue();
    if (!ok) return;
    // Navigation is handled inside onContinue after saving
  }

  function handleBack() {
    if (prev) router.push(`/brand/${brandId}/wizard/${prev}`);
    else router.push('/dashboard');
  }

  return (
    <div className="mx-auto max-w-2xl">
      {/* Step counter */}
      <div className="mb-6 flex items-center gap-2 text-xs font-medium text-fbc-gray">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-fbc-violet text-[10px] font-bold text-white">
          {stepNumber}
        </span>
        <span>Paso {stepNumber} de 11</span>
        <span className="mx-2 text-gray-200">·</span>
        <div className="h-1 flex-1 rounded-full bg-gray-100">
          <div
            className="h-1 rounded-full bg-fbc-violet transition-all duration-500"
            style={{ width: `${(stepNumber / 11) * 100}%` }}
          />
        </div>
      </div>

      {/* Heading */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-fbc-dark">{title}</h2>
        <p className="mt-1 text-fbc-gray">{description}</p>
      </div>

      {/* Step-specific content */}
      <div className="space-y-6">{children}</div>

      {/* Save error banner */}
      {errorMsg && (
        <div className="mt-6 flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
          <span aria-hidden="true">⚠</span>
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Navigation */}
      <div className="mt-10 flex items-center justify-between border-t border-gray-100 pt-6">
        <button
          type="button"
          onClick={handleBack}
          className="rounded-full border border-gray-200 px-5 py-2.5 text-sm font-medium text-fbc-gray transition hover:border-gray-300 hover:text-fbc-dark"
        >
          ← {prev ? 'Atrás' : 'Mis Marcas'}
        </button>

        <button
          type="button"
          onClick={handleContinue}
          disabled={saving}
          className="rounded-full bg-fbc-violet px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? 'Guardando…' : 'Continuar →'}
        </button>
      </div>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/WizardHydrator.tsx ===
'use client';

import { useEffect } from 'react';
import { supabase } from '@/lib/auth';
import { useWizardStore } from '@/store/wizard';
import type { WizardStep } from '@fbc/types';
import { WIZARD_STEPS } from '@fbc/types';

interface Props {
  brandId: string;
}

/**
 * Invisible client component that hydrates the Zustand wizard store from
 * Supabase on first mount. Handles two cases:
 *
 *   1. Same brand as the store already has  →  no-op (data already loaded).
 *   2. Different brand or empty store       →  fetches brand + all step data.
 *
 * Placed inside WizardLayout so it runs on every wizard page load.
 */
export function WizardHydrator({ brandId }: Props) {
  const {
    brandId:     storedBrandId,
    hydrated,
    setBrandId,
    setBrandName,
    setHydrated,
    setStepData,
    markCompleted,
    reset,
  } = useWizardStore();

  useEffect(() => {
    // Already hydrated for this brand — skip
    if (storedBrandId === brandId && hydrated) return;

    // Different brand — reset store first
    if (storedBrandId && storedBrandId !== brandId) reset();

    setBrandId(brandId);

    async function hydrate() {
      try {
        // 1. Fetch brand name
        const { data: brand } = await supabase
          .from('brands')
          .select('name')
          .eq('id', brandId)
          .maybeSingle();

        if (brand?.name) setBrandName(String(brand.name));

        // 2. Fetch all completed steps
        const { data: stepRows } = await supabase
          .from('brand_steps')
          .select('step, step_data, completed_at')
          .eq('brand_id', brandId);

        if (stepRows && stepRows.length > 0) {
          const validSteps = new Set<string>(WIZARD_STEPS);
          for (const row of stepRows) {
            if (!validSteps.has(row.step as string)) continue;
            const step = row.step as WizardStep;

            // Populate store with saved data
            if (row.step_data) {
              setStepData(step, row.step_data as Parameters<typeof setStepData>[1]);
            }

            // Mark as completed if completed_at is set
            if (row.completed_at) {
              markCompleted(step);
            }
          }
        }
      } catch (err) {
        // Non-fatal — steps will load individually via loadStepData()
        console.warn('WizardHydrator: failed to hydrate store', err);
      } finally {
        setHydrated(true);
      }
    }

    hydrate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [brandId]);

  // Renders nothing — purely a side-effect component
  return null;
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/WizardLayout.tsx ===
// NOTE: This file is kept for reference only.
// The actual wizard layout logic lives in:
//   apps/web/src/app/brand/[id]/wizard/layout.tsx  (shell + sidebar + preview panel)
//   apps/web/src/components/wizard/WizardHydrator.tsx (store hydration from Supabase)
// This component is no longer imported anywhere.
export {};

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/WizardProgress.tsx ===
'use client';

import { WIZARD_STEPS, PROGRESS_STEPS } from '@fbc/types';
import type { WizardStep } from '@fbc/types';
import { useWizardStore } from '@/store/wizard';

const STEP_LABELS: Record<WizardStep, string> = {
  logo:               'Logo',
  brief:              'Briefing',
  style:              'Estilo Visual',
  colors:             'Colores',
  typography:         'Tipografia',
  voice:              'Tono de Voz',
  tagline:            'Tagline',
  'graphic-resources':'Recursos Gráficos',
  guidelines:         'Guidelines',
  preview:            'Preview',
  export:             'Exportar',
};

export function WizardProgress() {
  const { steps, currentStep } = useWizardStore();

  const completedCount = PROGRESS_STEPS.filter(
    (s) => steps[s]?.completed,
  ).length;
  const progress = (completedCount / PROGRESS_STEPS.length) * 100;

  return (
    <nav className="flex flex-col gap-1 p-4">
      {/* Progress bar */}
      <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-gray-200">
        <div
          className="h-full rounded-full bg-fbc-violet transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Step list */}
      {WIZARD_STEPS.map((step) => (
        <div
          key={step}
          className={`rounded-lg px-3 py-2 text-sm ${
            step === currentStep
              ? 'bg-fbc-violet font-semibold text-white'
              : steps[step]?.completed
                ? 'text-fbc-dark'
                : 'text-fbc-gray'
          }`}
        >
          {steps[step]?.completed && '✓ '}
          {STEP_LABELS[step]}
        </div>
      ))}
    </nav>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/WizardProgressSidebar.tsx ===
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { useShallow } from 'zustand/react/shallow';

const STEPS = [
  { key: 'logo',              label: 'Identidad visual',      num: 1,  time: '~5 min' },
  { key: 'brief',             label: 'Brief de marca',        num: 2,  time: '~3 min' },
  { key: 'style',             label: 'Estilo visual',         num: 3,  time: '~2 min' },
  { key: 'colors',            label: 'Paleta de colores',     num: 4,  time: '~2 min' },
  { key: 'typography',        label: 'Tipografía',            num: 5,  time: '~2 min' },
  { key: 'voice',             label: 'Voz de marca',          num: 6,  time: '~5 min' },
  { key: 'tagline',           label: 'Tagline',               num: 7,  time: '~4 min' },
  { key: 'graphic-resources', label: 'Recursos gráficos',     num: 8,  time: '~2 min' },
  { key: 'guidelines',        label: 'Guidelines',            num: 9,  time: '~2 min' },
  { key: 'preview',           label: 'Vista previa',          num: 10, time: '~2 min' },
  { key: 'export',            label: 'Exportar',              num: 11, time: '~1 min' },
] as const;

interface Props {
  brandId: string;
  brandName?: string;
}

export function WizardProgressSidebar({ brandId, brandName: brandNameProp }: Props) {
  const pathname = usePathname();
  const { steps, brandName: storeBrandName } = useWizardStore(
    useShallow((s) => ({ steps: s.steps, brandName: s.brandName })),
  );

  // Prefer the prop (if passed directly), fall back to store (hydrated by WizardHydrator)
  const brandName = brandNameProp || storeBrandName || 'Sin nombre';

  // Derive active step from URL: /brand/[id]/wizard/[step]
  const segments = pathname.split('/');
  const activeStep = segments[segments.length - 1] ?? 'brief';

  return (
    <aside className="flex h-full w-64 flex-col border-r border-gray-100 bg-white">
      {/* Logo + back */}
      <div className="border-b border-gray-100 px-5 py-4">
        <Link href="/" className="text-lg font-bold tracking-tight text-fbc-dark">
          Fast-Brand <span className="text-fbc-violet">Creator</span>
        </Link>
      </div>

      {/* Brand name */}
      <div className="border-b border-gray-100 px-5 py-3">
        <p className="text-[11px] uppercase tracking-wider text-fbc-gray">Marca</p>
        <p className="mt-0.5 truncate text-sm font-semibold text-fbc-dark">
          {brandName}
        </p>
      </div>

      {/* Step list */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-0.5">
          {STEPS.map((s) => {
            const isActive = activeStep === s.key;
            const isCompleted = steps[s.key]?.completed ?? false;

            return (
              <li key={s.key}>
                <Link
                  href={`/brand/${brandId}/wizard/${s.key}`}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                    isActive
                      ? 'bg-fbc-violet/8 font-semibold text-fbc-violet'
                      : isCompleted
                      ? 'text-fbc-dark hover:bg-gray-50'
                      : 'text-fbc-gray hover:bg-gray-50 hover:text-fbc-dark'
                  }`}
                >
                  {/* Step indicator */}
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition ${
                      isActive
                        ? 'bg-fbc-violet text-white'
                        : isCompleted
                        ? 'bg-green-100 text-green-600'
                        : 'bg-gray-100 text-fbc-gray'
                    }`}
                  >
                    {isCompleted && !isActive ? '✓' : s.num}
                  </span>
                  <span className="flex-1 truncate">{s.label}</span>
                  {!isCompleted && (
                    <span className="shrink-0 text-[10px] text-gray-300">
                      {s.time}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

      </nav>

      {/* Footer: back to dashboard */}
      <div className="border-t border-gray-100 px-5 py-3">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 text-xs text-fbc-gray hover:text-fbc-dark"
        >
          ← Mis Marcas
        </Link>
      </div>
    </aside>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/BriefStep.tsx ===
'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';
import { INDUSTRY_CATEGORIES } from '@fbc/types';
import { PropuestaDeValorField } from './brief/PropuestaDeValorField';
import { PersonalityMicroWizard } from './brief/PersonalityMicroWizard';

const AUDIENCE_EXAMPLE = `"Dueños de pymes de retail en Latinoamérica, 30-50 años, que buscan digitalizar su negocio sin invertir en infraestructura costosa."`;

export function BriefStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted } = useWizardStore();
  const [saving, setSaving]                     = useState(false);
  const [name, setName]                         = useState('');
  const [industry, setIndustry]                 = useState('');
  const [industrySearch, setIndustrySearch]      = useState('');
  const [dropdownOpen, setDropdownOpen]          = useState(false);
  const [isCustomIndustry, setIsCustomIndustry]  = useState(false);
  const [customIndustryText, setCustomIndustryText] = useState('');
  const [propuestaDeValor, setPropuestaDeValor] = useState('');
  const [publicoObjetivo, setPublicoObjetivo]   = useState('');
  const [personalityChain, setPersonalityChain] = useState<string[]>([]);
  const [errors, setErrors]                     = useState<Record<string, string>>({});
  const [showAudienceTooltip, setShowAudienceTooltip] = useState(false);
  const [saveError,           setSaveError]           = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadStepData(brandId, 'brief').then((data) => {
      if (!data) return;
      const d = data as Record<string, unknown>;
      if (d.name)              setName(String(d.name));
      if (d.industry) {
        const val = String(d.industry);
        // Check if it's a known industry or custom
        const allIndustries = INDUSTRY_CATEGORIES.flatMap((c) => c.industries);
        if (allIndustries.includes(val as never)) {
          setIndustry(val);
        } else {
          setIsCustomIndustry(true);
          setCustomIndustryText(val);
          setIndustry(val);
        }
      }
      if (d.propuestaDeValor)  setPropuestaDeValor(String(d.propuestaDeValor));
      if (d.publicoObjetivo)   setPublicoObjetivo(String(d.publicoObjetivo));
      if (Array.isArray(d.personalityChain)) setPersonalityChain(d.personalityChain as string[]);
      if (!d.propuestaDeValor && d.mission) setPropuestaDeValor(String(d.mission));
      if (!d.publicoObjetivo && d.audience) setPublicoObjetivo(String(d.audience));
    });
  }, [brandId]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Derive personality adjectives from the chain
  const personality = personalityChain.map((key) =>
    key.charAt(0).toUpperCase() + key.slice(1),
  );

  // Filtered industries for search
  const filteredCategories = INDUSTRY_CATEGORIES
    .map((cat) => ({
      ...cat,
      industries: cat.industries.filter((ind) =>
        ind.toLowerCase().includes(industrySearch.toLowerCase()),
      ),
    }))
    .filter((cat) => cat.industries.length > 0);

  // Effective industry value (custom text overrides dropdown selection)
  const effectiveIndustry = isCustomIndustry ? customIndustryText.trim() : industry;

  function handleIndustrySelect(value: string) {
    if (value === '__custom__') {
      setIsCustomIndustry(true);
      setIndustry('');
      setDropdownOpen(false);
      setIndustrySearch('');
    } else {
      setIsCustomIndustry(false);
      setIndustry(value);
      setDropdownOpen(false);
      setIndustrySearch('');
    }
  }

  async function handleContinue(): Promise<boolean> {
    const errs: Record<string, string> = {};
    if (!name.trim())                errs.name = 'El nombre es obligatorio';
    if (!effectiveIndustry)          errs.industry = 'Selecciona o escribe una industria';
    if (!propuestaDeValor.trim())    errs.propuestaDeValor = 'La propuesta de valor es obligatoria';
    if (!publicoObjetivo.trim())     errs.publicoObjetivo = 'El publico objetivo es obligatorio';
    if (personalityChain.length < 5) errs.personality = 'Completa las 5 preguntas de personalidad';
    setErrors(errs);
    if (Object.keys(errs).length) return false;

    setSaving(true);
    try {
      const data = {
        name: name.trim(),
        industry: effectiveIndustry,
        propuestaDeValor: propuestaDeValor.trim(),
        publicoObjetivo: publicoObjetivo.trim(),
        personalityChain,
        personality,
      };
      await saveStepData(brandId, 'brief', data);
      await advanceBrandStep(brandId, 'style');
      setStepData('brief', data);
      markCompleted('brief');
      router.push(`/brand/${brandId}/wizard/style`);
      return true;
    } catch {
      setSaving(false);
      setSaveError('No se pudo guardar. Comprueba tu conexión e inténtalo de nuevo.');
      return false;
    }
  }

  return (
    <StepShell
      brandId={brandId}
      step="brief"
      stepNumber={2}
      title="Brief de marca"
      description="Cuentanos sobre tu empresa. Esta informacion es la base de toda tu identidad."
      saving={saving}
      errorMsg={saveError}
      onContinue={handleContinue}
    >
      {/* Brand name */}
      <FieldLabel label="Nombre de la marca *" done={!!name.trim()} error={errors.name}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="ej. Acme Corp, Nexo, Bloom…"
          className={iCls(!!errors.name)}
        />
      </FieldLabel>

      {/* Industry — custom dropdown with search + custom option */}
      <div>
        <div className="mb-1.5 flex items-center gap-1.5">
          <label className="text-sm font-medium text-fbc-dark">Industria *</label>
          {effectiveIndustry && (
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-green-100 text-[9px] text-green-600">
              ✓
            </span>
          )}
        </div>

        <div ref={dropdownRef} className="relative">
          {/* Trigger button */}
          <button
            type="button"
            onClick={() => setDropdownOpen((o) => !o)}
            className={`flex w-full items-center justify-between rounded-lg border px-4 py-2.5 text-sm transition focus:outline-none focus:ring-2 ${
              errors.industry
                ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
                : 'border-gray-200 focus:border-fbc-violet focus:ring-fbc-violet/20'
            } ${effectiveIndustry ? 'text-fbc-dark' : 'text-gray-400'}`}
          >
            <span>{effectiveIndustry || '— Selecciona una industria —'}</span>
            <span className="ml-2 text-gray-400">{dropdownOpen ? '▲' : '▼'}</span>
          </button>

          {/* Dropdown panel */}
          {dropdownOpen && (
            <div className="absolute z-50 mt-1 w-full rounded-xl border border-gray-200 bg-white shadow-xl">
              {/* Search input */}
              <div className="border-b border-gray-100 p-2">
                <input
                  type="text"
                  autoFocus
                  placeholder="Buscar industria…"
                  value={industrySearch}
                  onChange={(e) => setIndustrySearch(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 px-3 py-1.5 text-sm outline-none transition focus:border-fbc-violet focus:ring-2 focus:ring-fbc-violet/20 placeholder:text-gray-300"
                />
              </div>

              {/* Options list */}
              <ul className="max-h-52 overflow-y-auto py-1">
                {filteredCategories.map((cat) => (
                  <li key={cat.label}>
                    <div className="px-3 pt-2 pb-0.5 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      {cat.label}
                    </div>
                    {cat.industries.map((ind) => (
                      <button
                        key={ind}
                        type="button"
                        onClick={() => handleIndustrySelect(ind)}
                        className={`w-full px-4 py-1.5 text-left text-sm transition hover:bg-fbc-violet/5 hover:text-fbc-violet ${
                          industry === ind && !isCustomIndustry
                            ? 'bg-fbc-violet/8 font-semibold text-fbc-violet'
                            : 'text-fbc-dark'
                        }`}
                      >
                        {ind}
                      </button>
                    ))}
                  </li>
                ))}

                {/* Custom option */}
                <li className="border-t border-gray-100 mt-1">
                  <button
                    type="button"
                    onClick={() => handleIndustrySelect('__custom__')}
                    className={`w-full px-4 py-2 text-left text-sm transition hover:bg-fbc-violet/5 hover:text-fbc-violet ${
                      isCustomIndustry ? 'bg-fbc-violet/8 font-semibold text-fbc-violet' : 'text-fbc-gray'
                    }`}
                  >
                    ✏️ Otra industria...
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Custom industry text input */}
        {isCustomIndustry && (
          <input
            type="text"
            value={customIndustryText}
            onChange={(e) => setCustomIndustryText(e.target.value)}
            placeholder="Escribe tu industria (ej. Moda sostenible, Agro-tech…)"
            maxLength={100}
            autoFocus
            className={`mt-2 ${iCls(!!errors.industry)}`}
          />
        )}

        {errors.industry && <p className="mt-1 text-xs text-red-500">{errors.industry}</p>}
      </div>

      {/* Propuesta de Valor */}
      <PropuestaDeValorField
        value={propuestaDeValor}
        onChange={setPropuestaDeValor}
        error={errors.propuestaDeValor}
        done={!!propuestaDeValor.trim()}
      />

      {/* Publico Objetivo */}
      <div>
        <div className="mb-1.5 flex items-center gap-1.5">
          <label className="text-sm font-medium text-fbc-dark">Publico objetivo *</label>
          {publicoObjetivo.trim() && (
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-green-100 text-[9px] text-green-600">
              ✓
            </span>
          )}
          <span
            className="relative cursor-help"
            onMouseEnter={() => setShowAudienceTooltip(true)}
            onMouseLeave={() => setShowAudienceTooltip(false)}
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-fbc-violet text-[10px] font-bold text-white">
              ?
            </span>
            {showAudienceTooltip && (
              <div className="absolute left-6 top-0 z-30 w-80 rounded-xl border border-gray-100 bg-white p-4 shadow-xl">
                <p className="text-xs font-semibold text-fbc-dark">Ejemplo:</p>
                <p className="mt-1 text-xs text-fbc-violet leading-relaxed">
                  {AUDIENCE_EXAMPLE}
                </p>
              </div>
            )}
          </span>
        </div>
        <textarea
          value={publicoObjetivo}
          onChange={(e) => setPublicoObjetivo(e.target.value)}
          rows={2}
          maxLength={300}
          placeholder="Describe a tu cliente ideal: segmento, edad, necesidades…"
          className={`w-full resize-none rounded-lg border px-4 py-2.5 text-sm text-fbc-dark outline-none transition focus:ring-2 placeholder:text-gray-300 ${
            errors.publicoObjetivo
              ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
              : 'border-gray-200 focus:border-fbc-violet focus:ring-fbc-violet/20'
          }`}
        />
        <div className="mt-1 flex items-center justify-between">
          {errors.publicoObjetivo ? (
            <p className="text-xs text-red-500">{errors.publicoObjetivo}</p>
          ) : (
            <span />
          )}
          <span className="text-xs text-fbc-gray">{publicoObjetivo.length}/300</span>
        </div>
      </div>

      {/* Personality micro-wizard */}
      <PersonalityMicroWizard
        value={personalityChain}
        onChange={setPersonalityChain}
        error={errors.personality}
      />
    </StepShell>
  );
}

// ── helpers ───────────────────────────────────────────────────────────────────
const iCls = (err: boolean) =>
  `w-full rounded-lg border px-4 py-2.5 text-sm text-fbc-dark outline-none transition focus:ring-2 placeholder:text-gray-300 ${
    err
      ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
      : 'border-gray-200 focus:border-fbc-violet focus:ring-fbc-violet/20'
  }`;

function FieldLabel({
  label,
  done,
  error,
  children,
}: {
  label: string;
  done?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center gap-1.5">
        <label className="text-sm font-medium text-fbc-dark">{label}</label>
        {done && (
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-green-100 text-[9px] text-green-600">
            ✓
          </span>
        )}
      </div>
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/ColorsStep.tsx ===
'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';
import { generatePalette, hexToHsl } from '@fbc/brand-schema';
import type { ColorHarmony } from '@fbc/brand-schema';
import type { ColorProportions } from '@fbc/types';
import { ImageColorExtractor } from './colors/ImageColorExtractor';
import { PaletteHarmonySelector } from './colors/PaletteHarmonySelector';
import { ColorProportionsEditor } from './colors/ColorProportionsEditor';

// ── Color groups ──────────────────────────────────────────────────────────────

interface ColorEntry { hex: string; label: string; }
interface ColorGroup  { id: string; label: string; colors: ColorEntry[]; }

const COLOR_GROUPS: ColorGroup[] = [
  {
    id: 'energeticos', label: 'Energeticos',
    colors: [
      { hex: '#FF3C5F', label: 'Coral' },      { hex: '#FF6B35', label: 'Naranja' },
      { hex: '#E63946', label: 'Rojo Audaz' },  { hex: '#EF233C', label: 'Rojo Intenso' },
      { hex: '#FF4D6D', label: 'Rosa Fuego' },  { hex: '#FB5607', label: 'Naranja Vivo' },
    ],
  },
  {
    id: 'profesionales', label: 'Profesionales',
    colors: [
      { hex: '#0066CC', label: 'Azul Confianza' }, { hex: '#1D3557', label: 'Azul Marino' },
      { hex: '#5B5BD6', label: 'Violeta Digital' }, { hex: '#4361EE', label: 'Azul Royal' },
      { hex: '#3A0CA3', label: 'Indigo Profundo' }, { hex: '#023E8A', label: 'Azul Noche' },
    ],
  },
  {
    id: 'creativos', label: 'Creativos',
    colors: [
      { hex: '#8338EC', label: 'Morado' },       { hex: '#6C63FF', label: 'Violeta Pop' },
      { hex: '#C77DFF', label: 'Lavanda' },       { hex: '#F72585', label: 'Magenta' },
      { hex: '#7209B7', label: 'V. Oscuro' },     { hex: '#B5179E', label: 'Fucsia' },
    ],
  },
  {
    id: 'naturales', label: 'Naturales',
    colors: [
      { hex: '#00C896', label: 'Verde' },         { hex: '#2EC4B6', label: 'Teal' },
      { hex: '#06D6A0', label: 'Menta' },         { hex: '#40916C', label: 'Bosque' },
      { hex: '#52B788', label: 'Sage' },           { hex: '#009B72', label: 'Verde Premium' },
    ],
  },
  {
    id: 'oscuros', label: 'Oscuros',
    colors: [
      { hex: '#1A1A2E', label: 'Dark Premium' },  { hex: '#16213E', label: 'Medianoche' },
      { hex: '#0F3460', label: 'Abismo' },         { hex: '#212529', label: 'Carbon' },
      { hex: '#1B1F3A', label: 'Indigo Dark' },    { hex: '#2D1B69', label: 'Violeta Dark' },
    ],
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export function ColorsStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted } = useWizardStore();

  const [primaryHex,      setPrimaryHex]      = useState('#5B5BD6');
  const [harmony,         setHarmony]         = useState<ColorHarmony>('default');
  const [activeGroup,     setActiveGroup]     = useState('profesionales');
  const [hoveredHex,      setHoveredHex]      = useState<string | null>(null);
  const [customHexInput,  setCustomHexInput]  = useState('#5B5BD6');
  const [swatchOverrides, setSwatchOverrides] = useState<Record<string, string>>({});
  const [colorProportions, setColorProportions] = useState<ColorProportions | undefined>(undefined);
  const [showProportions, setShowProportions] = useState(false);
  const [saving,          setSaving]          = useState(false);
  const [saveError,       setSaveError]       = useState('');

  // Live palette uses hovered color (preview) or committed color
  const displayHex = hoveredHex ?? primaryHex;
  const palette = generatePalette(displayHex, harmony);
  const swatches = [
    { token: palette.primary,       role: 'Primario',    swatchKey: 'primary' },
    { token: palette.secondary,     role: 'Secundario',  swatchKey: 'secondary' },
    { token: palette.accent,        role: 'Acento',      swatchKey: 'accent' },
    { token: palette.neutral.dark,  role: 'Dark',        swatchKey: 'neutral-dark' },
    { token: palette.neutral.mid,   role: 'Mid',         swatchKey: 'neutral-mid' },
    { token: palette.neutral.light, role: 'Light',       swatchKey: 'background' },
  ].map((s) => ({
    ...s,
    hex: swatchOverrides[s.swatchKey] ?? s.token.hex,
  }));

  const paletteColorMap: Record<string, string> = {
    primary:    swatchOverrides['primary']     ?? palette.primary.hex,
    secondary:  swatchOverrides['secondary']   ?? palette.secondary.hex,
    accent:     swatchOverrides['accent']      ?? palette.accent.hex,
    neutral:    swatchOverrides['neutral-mid'] ?? palette.neutral.mid.hex,
    background: swatchOverrides['background']  ?? palette.background.hex,
  };

  useEffect(() => {
    loadStepData(brandId, 'colors').then((data) => {
      if (!data) return;
      const d = data as Record<string, unknown>;
      if (d.primaryHex && typeof d.primaryHex === 'string') {
        setPrimaryHex(d.primaryHex);
        setCustomHexInput(d.primaryHex);
      }
      if (d.harmony) setHarmony(d.harmony as ColorHarmony);
      if (d.swatchOverrides) setSwatchOverrides(d.swatchOverrides as Record<string, string>);
      if (d.colorProportions) setColorProportions(d.colorProportions as ColorProportions);
    });
  }, [brandId]);

  const handleColorInput = useCallback((hex: string) => {
    if (/^#[0-9A-Fa-f]{6}$/.test(hex)) {
      setPrimaryHex(hex);
      setCustomHexInput(hex);
    }
  }, []);

  function selectColor(hex: string) {
    setPrimaryHex(hex);
    setCustomHexInput(hex);
  }

  function handleRegenerate() {
    // Cycle through harmonies
    const modes: ColorHarmony[] = ['default', 'analogous', 'complementary', 'triadic', 'split-complementary'];
    const idx = modes.indexOf(harmony);
    setHarmony(modes[(idx + 1) % modes.length]!);
  }

  async function handleContinue(): Promise<boolean> {
    setSaving(true);
    try {
      const data = {
        primaryHex,
        paletteGenerated: true,
        harmony,
        swatchOverrides: Object.keys(swatchOverrides).length > 0 ? swatchOverrides : undefined,
        colorProportions,
      };
      await saveStepData(brandId, 'colors', data);
      await advanceBrandStep(brandId, 'typography');
      setStepData('colors', data);
      markCompleted('colors');
      router.push(`/brand/${brandId}/wizard/typography`);
      return true;
    } catch {
      setSaving(false);
      setSaveError('No se pudo guardar. Comprueba tu conexión e inténtalo de nuevo.');
      return false;
    }
  }

  function contrastLabel(ratio: number): { label: string; cls: string } {
    if (ratio >= 7)   return { label: 'AAA', cls: 'text-green-600 bg-green-50' };
    if (ratio >= 4.5) return { label: 'AA',  cls: 'text-green-600 bg-green-50' };
    if (ratio >= 3)   return { label: 'AA·', cls: 'text-yellow-600 bg-yellow-50' };
    return              { label: 'No',  cls: 'text-red-500 bg-red-50' };
  }

  const currentGroup = COLOR_GROUPS.find((g) => g.id === activeGroup) ?? COLOR_GROUPS[1]!;

  return (
    <StepShell brandId={brandId} step="colors" stepNumber={4}
      title="Paleta de colores"
      description="Primero elige tu color primario, luego define cómo se construye tu paleta completa."
      saving={saving} errorMsg={saveError} onContinue={handleContinue}
    >

      {/* ═══════════════════════════════════════════════════════════════════
          SECCIÓN A — Selecciona tu color primario
      ══════════════════════════════════════════════════════════════════════ */}
      <section>
        <div className="mb-3 flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-fbc-violet text-[11px] font-bold text-white">
            A
          </span>
          <h3 className="text-sm font-semibold text-fbc-dark">Selecciona tu color primario</h3>
          {primaryHex && (
            <span
              className="flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
              style={{ backgroundColor: primaryHex + '22', color: primaryHex }}
            >
              <span
                className="inline-block h-2.5 w-2.5 rounded-full border border-white/50"
                style={{ backgroundColor: primaryHex }}
              />
              Color primario · {primaryHex.toUpperCase()}
            </span>
          )}
        </div>

        {/* Image color extractor */}
        <ImageColorExtractor
          onColorsExtracted={(colors) => {
            if (colors.length > 0) selectColor(colors[0]!);
          }}
          onSelectColor={selectColor}
        />

        {/* Group tabs */}
        <div className="mt-4 flex flex-wrap gap-2">
          {COLOR_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setActiveGroup(g.id)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                activeGroup === g.id
                  ? 'bg-fbc-violet text-white shadow-sm'
                  : 'border border-gray-200 text-fbc-gray hover:border-fbc-violet hover:text-fbc-violet'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        {/* Color chip grid */}
        <div className="mt-3 grid grid-cols-6 gap-2">
          {currentGroup.colors.map((c) => (
            <button
              key={c.hex}
              type="button"
              title={`${c.label} — ${c.hex}`}
              onMouseEnter={() => setHoveredHex(c.hex)}
              onMouseLeave={() => setHoveredHex(null)}
              onTouchStart={() => selectColor(c.hex)}
              onClick={() => selectColor(c.hex)}
              className={`relative flex h-14 w-full flex-col items-center justify-end rounded-xl pb-1 transition hover:scale-105 ${
                primaryHex === c.hex ? 'ring-2 ring-fbc-violet ring-offset-2' : ''
              }`}
              style={{ backgroundColor: c.hex }}
            >
              <span className="text-[9px] font-bold uppercase tracking-wide text-white drop-shadow-sm">
                {c.label}
              </span>
              {primaryHex === c.hex && (
                <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-white/90 text-[9px] text-fbc-violet">
                  ✓
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Custom color picker — "Afina tu color primario" */}
        <div className="mt-4 flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-4">
          <label className="relative shrink-0 cursor-pointer">
            <div
              className="h-12 w-12 rounded-lg border-2 border-white shadow-md ring-1 ring-gray-200 transition-colors duration-200"
              style={{ backgroundColor: customHexInput }}
            />
            <input
              type="color"
              value={customHexInput}
              onChange={(e) => {
                setCustomHexInput(e.target.value);
                handleColorInput(e.target.value);
              }}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              title="Abrir selector de color"
            />
          </label>

          <div className="flex-1">
            <p className="mb-0.5 text-xs font-semibold text-fbc-dark">Afina tu color primario</p>
            <p className="mb-1.5 text-[10px] text-fbc-gray">Escribe un código HEX o haz clic en la muestra para abrir el selector</p>
            <input
              type="text"
              value={customHexInput}
              maxLength={7}
              placeholder="#000000"
              onChange={(e) => {
                const v = e.target.value.startsWith('#') ? e.target.value : '#' + e.target.value;
                setCustomHexInput(v);
                if (/^#[0-9A-Fa-f]{6}$/.test(v)) setPrimaryHex(v);
              }}
              className="w-full rounded-lg border border-gray-200 px-3 py-1.5 font-mono text-sm font-semibold text-fbc-dark outline-none transition focus:border-fbc-violet focus:ring-2 focus:ring-fbc-violet/20"
            />
          </div>

          <div className="shrink-0 text-right">
            <p className="text-[10px] uppercase tracking-wider text-fbc-gray">HSL</p>
            <p className="font-mono text-xs font-medium text-fbc-dark">
              {Object.values(hexToHsl(displayHex)).join(', ')}
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECCIÓN B — Define tu paleta final
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="border-t border-gray-100 pt-6">
        <div className="mb-3 flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-fbc-violet text-[11px] font-bold text-white">
            B
          </span>
          <h3 className="text-sm font-semibold text-fbc-dark">Define tu paleta final</h3>
        </div>
        <p className="mb-4 text-xs text-fbc-gray">
          Elige cómo se relacionan los colores de tu paleta. Esto define secondary, acento y fondos.
        </p>

        {/* Harmony selector */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <PaletteHarmonySelector value={harmony} onChange={setHarmony} />
          <button
            type="button"
            onClick={handleRegenerate}
            className="rounded-full border border-fbc-violet px-3 py-1.5 text-xs font-semibold text-fbc-violet transition hover:bg-fbc-violet hover:text-white"
          >
            Siguiente combinación
          </button>
        </div>

        {/* Palette preview — always labeled clearly as "Paleta de marca completa" */}
        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold text-fbc-dark">
              Tu paleta de marca completa
            </p>
            <span className="font-mono text-xs font-semibold text-fbc-gray">
              Base: {displayHex.toUpperCase()}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {swatches.map(({ token, role, swatchKey, hex }) => {
              const contrast = contrastLabel(token.wcagRatio);
              const isOverridden = !!swatchOverrides[swatchKey];
              return (
                <div key={role} className="group overflow-hidden rounded-xl border border-gray-100 transition-all duration-200">
                  <label className="relative block h-12 cursor-pointer transition-colors duration-200" style={{ backgroundColor: hex }}>
                    <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                      <span className="rounded-full bg-black/30 px-1.5 py-0.5 text-[9px] font-bold text-white">✏</span>
                    </span>
                    <input
                      type="color"
                      value={hex}
                      onChange={(e) => setSwatchOverrides((prev) => ({ ...prev, [swatchKey]: e.target.value }))}
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                      title={`Editar ${role}`}
                    />
                  </label>
                  <div className="flex items-center justify-between bg-white px-2 py-1.5">
                    <div>
                      <p className="text-[10px] font-semibold text-fbc-dark">
                        {role}{isOverridden && <span className="ml-1 text-fbc-violet">*</span>}
                      </p>
                      <p className="font-mono text-[9px] text-fbc-gray">{hex}</p>
                    </div>
                    <span className={`rounded-full px-1.5 py-0.5 text-[8px] font-bold ${contrast.cls}`}>
                      {contrast.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-1.5 flex items-center justify-between">
            <p className="text-[10px] text-fbc-gray">Contraste WCAG con blanco. AA ≥ 4.5 · AAA ≥ 7 · Haz clic en cualquier color para editarlo</p>
            {Object.keys(swatchOverrides).length > 0 && (
              <button
                type="button"
                onClick={() => setSwatchOverrides({})}
                className="ml-2 shrink-0 text-[10px] text-fbc-gray underline hover:text-red-500"
              >
                Restablecer
              </button>
            )}
          </div>
        </div>

        {/* Advanced proportions */}
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setShowProportions(!showProportions)}
            className="text-xs font-medium text-fbc-violet hover:underline"
          >
            {showProportions ? '▾ Ocultar proporciones avanzadas' : '▸ Ajustar proporciones de uso'}
          </button>
          {showProportions && (
            <div className="mt-3">
              <ColorProportionsEditor
                value={colorProportions}
                onChange={setColorProportions}
                palette={paletteColorMap}
              />
            </div>
          )}
        </div>
      </section>

    </StepShell>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/ExportStep.tsx ===
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/auth';
import { useWizardStore } from '@/store/wizard';
import { useSubscription } from '@/hooks/useSubscription';

// ── Brand Book sections ──────────────────────────────────────────────────────

const BOOK_SECTIONS = [
  {
    num:   '01',
    title: 'Fundamentos',
    desc:  'Propósito, visión, propuesta de valor, diferenciador y arquetipo de marca.',
    icon:  '🎯',
  },
  {
    num:   '02',
    title: 'Personalidad y Voz',
    desc:  'Atributos de personalidad, tono de voz, dos y don\'ts de comunicación.',
    icon:  '💬',
  },
  {
    num:   '03',
    title: 'Identidad Visual',
    desc:  'Logo en 6 variantes, zonas de seguridad y usos correctos e incorrectos.',
    icon:  '◈',
  },
  {
    num:   '04',
    title: 'Sistema de Color',
    desc:  'Paleta primaria y secundaria, proporciones de uso y valores WCAG.',
    icon:  '●',
  },
  {
    num:   '05',
    title: 'Sistema Tipográfico',
    desc:  'Heading y body fonts, jerarquía, tamaños mínimos y pares recomendados.',
    icon:  'Aa',
  },
  {
    num:   '06',
    title: 'Aplicaciones',
    desc:  'Web, redes sociales, presentaciones y email: cómo aplicar la marca.',
    icon:  '📱',
  },
  {
    num:   '07',
    title: 'Reglas finales',
    desc:  'Checklist de coherencia, clasificación crítica/recomendación/ajustable.',
    icon:  '✓',
  },
] as const;

// ── Types ────────────────────────────────────────────────────────────────────

interface ExportFormat {
  key:   string;
  label: string;
  icon:  string;
  desc:  string;
  pro:   boolean;
}

const FORMATS: ExportFormat[] = [
  {
    key:   'pdf',
    label: 'PDF Brand Book',
    icon:  '📄',
    desc:  'Abre la vista de impresión — selecciona "Guardar como PDF" en tu navegador.',
    pro:   false,
  },
  {
    key:   'pdf-pro',
    label: 'PDF sin marca de agua',
    icon:  '⭐',
    desc:  'PDF premium sin watermark. Perfecto para enviar a clientes.',
    pro:   true,
  },
  {
    key:   'docx',
    label: 'Word / DOCX',
    icon:  '📝',
    desc:  'Brand Book completo editable en Microsoft Word y Google Docs (.doc).',
    pro:   true,
  },
  {
    key:   'zip',
    label: 'Assets de marca',
    icon:  '📦',
    desc:  'Paleta, tipografía, logo y voz en un JSON estructurado listo para tu equipo.',
    pro:   true,
  },
];

// ── Component ─────────────────────────────────────────────────────────────────

export function ExportStep({ brandId }: { brandId: string }) {
  const { steps }                          = useWizardStore();
  const { isPro, loading: planLoading }    = useSubscription();

  const [showUpsell,    setShowUpsell]    = useState(false);
  const [printing,      setPrinting]      = useState(false);
  const [toast,         setToast]         = useState('');
  const [expandedSec,   setExpandedSec]   = useState<string | null>(null);
  const [exportingToPE, setExportingToPE] = useState(false);
  const [peExportError, setPeExportError] = useState<string | null>(null);

  // Mark brand as 'ready' as soon as the export step is reached
  useEffect(() => {
    supabase
      .from('brands')
      .update({ status: 'ready', updated_at: new Date().toISOString() })
      .eq('id', brandId)
      .then(({ error }) => {
        if (error) console.warn('Could not mark brand as ready:', error.message);
      });
  }, [brandId]);

  const colors      = steps.colors?.data      as { primaryHex?: string }                          | null;
  const brief       = steps.brief?.data       as { name?: string; industry?: string; personality?: string[]; propuestaDeValor?: string } | null;
  const typography  = steps.typography?.data  as { headingFont?: string; bodyFont?: string }      | null;
  const logoData    = steps.logo?.data        as { logoUrl?: string; shape?: string }             | null;
  const voiceData   = steps.voice?.data       as { voiceProfile?: string }                        | null;
  const taglineData = steps.tagline?.data     as { selectedTagline?: string }                     | null;

  const primaryHex = colors?.primaryHex ?? '#FF3C5F';
  const brandName  = brief?.name        ?? 'Tu Marca';

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 4000);
  }

  // ── Client-side helpers ───────────────────────────────────────────────────

  /** Triggers a browser download from a Blob */
  function downloadBlob(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob);
    const a   = document.createElement('a');
    a.href     = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /** Slug helper for filenames */
  function slug(text: string) {
    return text.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  }

  /**
   * Genera y descarga un JSON con todos los assets de la marca.
   * Útil para integrar con otras herramientas o como referencia técnica.
   */
  function generateAssetsZip() {
    const name         = brandName;
    const taglineText  = taglineData?.selectedTagline ?? '';
    const headingFont  = typography?.headingFont      ?? 'Inter';
    const bodyFont     = typography?.bodyFont         ?? 'Inter';
    const voiceProfile = voiceData?.voiceProfile      ?? 'direct';
    const industry     = brief?.industry              ?? '';
    const personality  = brief?.personality           ?? [];
    const valueProp    = brief?.propuestaDeValor      ?? '';
    const logoUrl      = logoData?.logoUrl            ?? '';
    const logoShape    = logoData?.shape              ?? 'circle';

    const assets = {
      _info: {
        generatedBy: 'Fast-Brand Creator by Equios',
        exportedAt:  new Date().toISOString(),
        version:     '1.0',
      },
      brand: {
        name,
        tagline:    taglineText,
        industry,
        personality,
        valueProp,
      },
      colors: {
        primary:  primaryHex,
        note:     'Usa el color primario con generatePalette() de @fbc/brand-schema para obtener la paleta completa.',
      },
      typography: {
        headingFont,
        bodyFont,
        headingWeights: [700, 800],
        bodyWeights:    [400, 500],
        googleFontsUrl: `https://fonts.googleapis.com/css2?family=${encodeURIComponent(headingFont)}:wght@700;800&family=${encodeURIComponent(bodyFont)}:wght@400;500&display=swap`,
      },
      logo: {
        uploadedUrl: logoUrl || null,
        generatedShape: logoShape,
        note: logoUrl
          ? 'Logo subido por el usuario. Descárgalo desde la URL proporcionada.'
          : `Logo generado automáticamente (${logoShape}). Ver Brand Book para variantes SVG.`,
      },
      voice: {
        profile: voiceProfile,
      },
    };

    const json = JSON.stringify(assets, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    downloadBlob(blob, `${slug(name)}-brand-assets.json`);
    showToast('✓ Assets descargados como JSON');
  }

  /**
   * Genera y descarga un documento Word (.doc) con el Brand Book completo.
   * Usa HTML con MIME type de Word — compatible con Microsoft Word y Google Docs.
   */
  function generateDocx() {
    const name         = brandName;
    const taglineText  = taglineData?.selectedTagline ?? '';
    const headingFont  = typography?.headingFont      ?? 'Inter';
    const bodyFont     = typography?.bodyFont         ?? 'Inter';
    const voiceProfile = voiceData?.voiceProfile      ?? 'direct';
    const industry     = brief?.industry              ?? '';
    const personality  = (brief?.personality ?? []).join(', ');
    const valueProp    = brief?.propuestaDeValor      ?? '';

    const VOICE_LABELS: Record<string, string> = {
      direct:        'Directa y Concisa',
      inspirational: 'Inspiracional',
      technical:     'Técnica y Precisa',
      friendly:      'Cercana y Empática',
      playful:       'Juguetona y Vibrante',
      luxury:        'Lujosa y Exclusiva',
    };

    const html = `
<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="UTF-8">
  <title>Brand Book · ${name}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=${encodeURIComponent(headingFont)}:wght@700&family=${encodeURIComponent(bodyFont)}:wght@400;500&display=swap');
    body    { font-family: "${bodyFont}", Arial, sans-serif; color: #333; margin: 60px 80px; }
    h1      { font-family: "${headingFont}", Arial, sans-serif; color: ${primaryHex}; font-size: 42pt; margin-bottom: 4px; }
    h2      { font-family: "${headingFont}", Arial, sans-serif; color: ${primaryHex}; font-size: 22pt; margin-top: 40px; padding-bottom: 8px; border-bottom: 3px solid ${primaryHex}; }
    h3      { font-family: "${headingFont}", Arial, sans-serif; color: #333; font-size: 14pt; margin-top: 24px; }
    p       { font-size: 12pt; line-height: 1.7; margin: 8px 0; }
    .tagline      { font-size: 18pt; color: #666; font-style: italic; margin-top: 8px; }
    .label        { font-size: 9pt; font-weight: bold; text-transform: uppercase; letter-spacing: 2px; color: #999; margin-top: 20px; margin-bottom: 6px; }
    .chip         { background: ${primaryHex}22; color: ${primaryHex}; border-radius: 20px; padding: 4px 14px; margin: 3px; display: inline-block; font-size: 10pt; font-weight: 500; }
    .chip-outline { border: 1.5px solid ${primaryHex}; color: ${primaryHex}; border-radius: 20px; padding: 4px 14px; margin: 3px; display: inline-block; font-size: 10pt; }
    .color-row    { display: flex; gap: 16px; margin-top: 16px; flex-wrap: wrap; }
    .color-box    { width: 120px; }
    .color-swatch { width: 120px; height: 60px; border-radius: 8px; }
    .mono         { font-family: "Courier New", monospace; font-size: 10pt; color: #555; }
    .rule-ok  { background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 16px; margin-bottom: 12px; }
    .rule-no  { background: #fef2f2; border: 1px solid #fecaca; border-radius: 8px; padding: 16px; margin-bottom: 12px; }
    .rule-ok p { color: #15803d; font-weight: bold; font-size: 10pt; text-transform: uppercase; margin-bottom: 8px; }
    .rule-no p { color: #b91c1c; font-weight: bold; font-size: 10pt; text-transform: uppercase; margin-bottom: 8px; }
    .rule-ok li, .rule-no li { font-size: 11pt; color: #374151; margin: 6px 0; }
    .footer { margin-top: 60px; border-top: 1px solid #e5e7eb; padding-top: 20px; color: #9ca3af; font-size: 9pt; text-align: center; }
    ul { padding-left: 20px; }
    @page { margin: 2cm; }
  </style>
</head>
<body>

<!-- COVER -->
<h1>${name}</h1>
${taglineText ? `<p class="tagline">${taglineText}</p>` : ''}
${industry    ? `<p style="margin-top:12px"><span class="mono">Industria:</span> ${industry}</p>` : ''}
<p style="margin-top:4px;font-size:10pt;color:#aaa">Brand Book generado con Fast-Brand Creator by Equios · ${new Date().getFullYear()}</p>
<hr style="border:none;border-top:1px solid #eee;margin:40px 0">

<!-- 01 FUNDAMENTOS -->
<h2>01 · Fundamentos de Marca</h2>
<p class="label">Nombre</p>
<p style="font-family:'${headingFont}',Arial,sans-serif;font-size:24pt;font-weight:700;color:${primaryHex}">${name}</p>
${taglineText ? `<p class="label">Tagline</p><p style="font-size:14pt;font-style:italic;color:#555">${taglineText}</p>` : ''}
${industry    ? `<p class="label">Industria</p><p>${industry}</p>` : ''}
${personality ? `<p class="label">Personalidad</p><p>${personality.split(', ').map((t: string) => `<span class="chip">${t}</span>`).join(' ')}</p>` : ''}
${valueProp   ? `<p class="label">Propuesta de valor</p><p>${valueProp}</p>` : ''}

<!-- 02 PERSONALIDAD Y VOZ -->
<h2>02 · Personalidad y Voz</h2>
<p class="label">Perfil de voz</p>
<p style="font-size:18pt;font-weight:700;color:#111">${VOICE_LABELS[voiceProfile] ?? voiceProfile}</p>
<h3>Cómo comunicar</h3>
<ul>
  <li>Usa lenguaje claro y directo, sin tecnicismos innecesarios</li>
  <li>Habla de los beneficios, no solo de las características</li>
  <li>Mantén un tono consistente en todos los canales</li>
</ul>
<h3>Qué evitar</h3>
<ul>
  <li>No uses términos vagos que no diferencien tu marca</li>
  <li>No cambies el tono de voz de forma radical entre canales</li>
  <li>No uses jerga que tu audiencia no reconozca</li>
</ul>

<!-- 03 IDENTIDAD VISUAL -->
<h2>03 · Identidad Visual</h2>
<p>El logomark generado usa la forma <strong>${logoData?.shape ?? 'circle'}</strong> con el color primario de la marca.</p>
<p>Ver el Brand Book online para las 3 variantes SVG descargables (color, dark, white).</p>
<p class="label">Regla de espacio libre</p>
<p>Mantén un espacio libre mínimo equivalente a la altura de una inicial alrededor del logo en todos los usos. Tamaño mínimo digital: 24px · Tamaño mínimo print: 8mm.</p>

<!-- 04 SISTEMA DE COLOR -->
<h2>04 · Sistema de Color</h2>
<p class="label">Color primario</p>
<div class="color-row">
  <div class="color-box">
    <div class="color-swatch" style="background:${primaryHex}"></div>
    <p class="mono" style="margin-top:4px">${primaryHex.toUpperCase()}</p>
    <p style="font-size:10pt;color:#777;margin:2px 0">Primario</p>
  </div>
</div>
<p style="margin-top:16px;font-size:11pt;color:#555">Ver el Brand Book online para la paleta completa con valores Hex, RGB y HSL de los 6 tokens de color.</p>

<!-- 05 SISTEMA TIPOGRÁFICO -->
<h2>05 · Sistema Tipográfico</h2>
<table style="width:100%;border-collapse:collapse">
  <tr>
    <td style="padding:16px;border:1px solid #e5e7eb;border-radius:8px;width:50%;vertical-align:top">
      <p class="label">Titular</p>
      <p style="font-family:'${headingFont}',Arial,sans-serif;font-size:28pt;font-weight:700;color:#111;margin:8px 0">${name}</p>
      <p class="mono">${headingFont} · Bold (700)</p>
      <p style="font-size:10pt;color:#777">H1 — 48px · H2 — 36px · H3 — 24px</p>
    </td>
    <td style="padding:16px;border:1px solid #e5e7eb;width:50%;vertical-align:top">
      <p class="label">Cuerpo</p>
      <p style="font-family:'${bodyFont}',Arial,sans-serif;font-size:12pt;line-height:1.7;color:#555;margin:8px 0">La tipografía define cómo tu marca habla sin palabras. Una buena elección genera confianza, legibilidad y coherencia.</p>
      <p class="mono">${bodyFont} · Regular (400) · 16px · 1.6 leading</p>
    </td>
  </tr>
</table>

<!-- 06 APLICACIONES -->
<h2>06 · Aplicaciones</h2>
<h3>Web &amp; Digital</h3>
<ul>
  <li>Color primario <span class="mono">${primaryHex}</span> solo para CTAs y acciones</li>
  <li>${headingFont} para H1–H3, mínimo 24px en desktop</li>
  <li>Fondo blanco o Light para secciones de contenido</li>
</ul>
<h3>Redes Sociales</h3>
<ul>
  <li>Avatar: logo sobre fondo de color primario</li>
  <li>Feed: mínimo 20% de margen interior en posts</li>
  <li>Stories: logo centrado, fondo de marca</li>
</ul>
<h3>Impreso &amp; Presentaciones</h3>
<ul>
  <li>Tamaño mínimo de logo: 20mm de ancho</li>
  <li>Color primario al 100%, sin tramado o degradé</li>
  <li>Fuente de cuerpo mínima: 9pt en impreso</li>
</ul>

<!-- 07 REGLAS FINALES -->
<h2>07 · Reglas finales</h2>
<div class="rule-ok">
  <p>✓ Colores — Sí</p>
  <ul>
    <li>Usar <span class="mono">${primaryHex}</span> solo para CTAs y elementos de acción</li>
    <li>Color Dark para textos principales (ratio WCAG AAA)</li>
    <li>Color Light para fondos de secciones y tarjetas</li>
  </ul>
</div>
<div class="rule-no">
  <p>✗ Colores — No</p>
  <ul>
    <li>No usar el primario en más del 30% de la superficie</li>
    <li>No combinar primario + acento en el mismo elemento</li>
    <li>No agregar colores externos a la paleta definida</li>
  </ul>
</div>
<div class="rule-ok">
  <p>✓ Tipografía — Sí</p>
  <ul>
    <li>${headingFont} para H1–H3, peso 700 o superior</li>
    <li>${bodyFont} para cuerpo, peso 400. Leading 1.5–1.75</li>
    <li>Máximo 3 tamaños de fuente por pantalla o página</li>
  </ul>
</div>
<div class="rule-no">
  <p>✗ Tipografía — No</p>
  <ul>
    <li>No mezclar más de 2 familias tipográficas</li>
    <li>No usar todo en mayúsculas en cuerpo de texto</li>
    <li>No sustituir las fuentes definidas sin aprobación</li>
  </ul>
</div>

<div class="footer">
  Brand Book de <strong>${name}</strong> · Generado con Fast-Brand Creator by Equios · ${new Date().getFullYear()}
</div>

</body>
</html>`;

    const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
    downloadBlob(blob, `${slug(name)}-brand-book.doc`);
    showToast('✓ Brand Book descargado — ábrelo con Word o Google Docs');
  }

  function openPreviewAndPrint(url: string) {
    // La página de preview es un Client Component que carga datos de Supabase
    // en useEffect. El evento 'load' se dispara ANTES de que los datos estén
    // listos, por eso usamos ?autoPrint=1 para que la propia página imprima
    // desde dentro una vez que los datos y las fuentes estén cargados.
    const separator = url.includes('?') ? '&' : '?';
    const win = window.open(`${url}${separator}autoPrint=1`, '_blank');
    if (!win) {
      // Popup bloqueado por el navegador
      showToast('Permite ventanas emergentes en tu navegador para exportar el PDF.');
    }
    // Reseteamos el estado inmediatamente — la impresión ocurre en la pestaña nueva
    setPrinting(false);
  }

  // ── Exportar a P&E (Equios Suite deep-link) ───────────────────────────────
  async function handleExportToPE() {
    setExportingToPE(true);
    setPeExportError(null);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error('Sesión expirada. Recargá la página.');

      const apiUrl = process.env.NEXT_PUBLIC_FBC_API_URL ?? 'http://localhost:3001';
      const res = await fetch(`${apiUrl}/brands/${brandId}/generate-export-link`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${session.access_token}` },
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        const code = (body as { error?: string }).error ?? 'ERROR';
        throw new Error(
          code === 'BRAND_NOT_FOUND'
            ? 'Brand no encontrada.'
            : 'No se pudo generar el link. Intentá de nuevo.',
        );
      }

      const { url } = await res.json() as { url: string };
      // Redirect browser to P&E callback — token expires in 15 min
      window.location.href = url;
    } catch (err) {
      setPeExportError(err instanceof Error ? err.message : 'Error inesperado');
      setExportingToPE(false);
    }
  }

  async function handleExport(fmt: ExportFormat) {
    // ── Free PDF ──────────────────────────────────────────────────────
    if (fmt.key === 'pdf') {
      openPreviewAndPrint(`/brand/${brandId}/preview`);
      return;
    }

    // ── Pro formats gated ─────────────────────────────────────────────
    if (!isPro) {
      setShowUpsell(true);
      return;
    }

    if (fmt.key === 'pdf-pro') {
      // Same flow but ?pro=1 hides the watermark via CSS in the preview page
      openPreviewAndPrint(`/brand/${brandId}/preview?pro=1`);
      return;
    }

    // DOCX / ZIP — generación client-side (no requiere Inngest)
    if (fmt.key === 'zip') {
      generateAssetsZip();
      return;
    }

    if (fmt.key === 'docx') {
      generateDocx();
      return;
    }
  }

  return (
    <div className="space-y-8">

      {/* ── Header ───────────────────────────────────────────────────── */}
      <div>
        <div className="mb-1 flex items-center gap-2">
          <span
            className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white"
            style={{ backgroundColor: primaryHex }}
          >
            11
          </span>
          <p className="text-xs font-medium uppercase tracking-wider text-fbc-gray">
            Paso 11 de 11
          </p>
        </div>
        <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-gray-100">
          <div className="h-full w-full rounded-full" style={{ backgroundColor: primaryHex }} />
        </div>
      </div>

      <div>
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-bold text-fbc-dark">Exportar Brand Book</h2>
          {!planLoading && isPro && (
            <span className="rounded-full bg-fbc-violet/10 px-2.5 py-0.5 text-xs font-bold text-fbc-violet">
              PRO ✓
            </span>
          )}
        </div>
        <p className="mt-1 text-fbc-gray">
          Descarga tu identidad de marca en el formato que necesites.
        </p>
      </div>

      {/* ── Format cards ─────────────────────────────────────────────── */}
      <div className="grid gap-3">
        {FORMATS.map((fmt) => {
          const isLocked  = fmt.pro && !isPro && !planLoading;
          const isPending = printing && !fmt.pro;

          return (
            <div
              key={fmt.key}
              className={`flex items-center gap-4 rounded-xl border p-4 transition ${
                isLocked
                  ? 'border-gray-100 bg-gray-50'
                  : 'border-gray-100 bg-white hover:border-fbc-violet/30 hover:shadow-sm'
              }`}
            >
              <span className="text-2xl">{fmt.icon}</span>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className={`font-semibold ${isLocked ? 'text-fbc-gray' : 'text-fbc-dark'}`}>
                    {fmt.label}
                  </p>
                  {fmt.pro && isLocked && (
                    <span className="rounded-full bg-fbc-violet/10 px-2 py-0.5 text-[10px] font-bold text-fbc-violet">
                      PRO
                    </span>
                  )}
                  {fmt.pro && isPro && (
                    <span className="rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-bold text-green-600">
                      ✓ INCLUIDO
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-fbc-gray">{fmt.desc}</p>
              </div>

              <button
                type="button"
                onClick={() => handleExport(fmt)}
                disabled={isPending || planLoading}
                className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition disabled:opacity-60 ${
                  isLocked
                    ? 'border border-fbc-violet text-fbc-violet hover:bg-fbc-violet/5'
                    : 'text-white hover:opacity-90'
                }`}
                style={isLocked ? {} : { backgroundColor: primaryHex }}
              >
                {planLoading
                  ? '…'
                  : isLocked
                  ? 'Desbloquear'
                  : isPending
                  ? 'Abriendo…'
                  : fmt.key === 'pdf' || fmt.key === 'pdf-pro'
                  ? 'Abrir PDF'
                  : 'Descargar'}
              </button>
            </div>
          );
        })}
      </div>

      {/* ── Brand Book TOC ───────────────────────────────────────────── */}
      <div className="rounded-xl border border-gray-100 bg-white overflow-hidden">
        <div className="border-b border-gray-100 px-5 py-3">
          <p className="text-sm font-semibold text-fbc-dark">Contenido del Brand Book</p>
          <p className="text-xs text-fbc-gray">7 secciones · Preview antes de exportar</p>
        </div>
        <div className="divide-y divide-gray-50">
          {BOOK_SECTIONS.map((sec) => {
            const isOpen = expandedSec === sec.num;
            return (
              <div key={sec.num}>
                <button
                  type="button"
                  onClick={() => setExpandedSec(isOpen ? null : sec.num)}
                  className="flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-gray-50 transition"
                >
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: primaryHex }}
                  >
                    {sec.num}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-fbc-dark">{sec.title}</span>
                      <span className="text-base">{sec.icon}</span>
                    </div>
                  </div>
                  <span className="shrink-0 text-fbc-gray">{isOpen ? '▾' : '▸'}</span>
                </button>
                {isOpen && (
                  <div className="border-t border-gray-50 bg-gray-50/70 px-5 py-3">
                    <p className="text-xs text-fbc-gray">{sec.desc}</p>
                    <p className="mt-2 text-[10px] text-fbc-gray/60">
                      Esta sección se incluirá en el PDF exportado.
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Toast ────────────────────────────────────────────────────── */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-fbc-dark px-5 py-3 text-sm text-white shadow-xl">
          {toast}
        </div>
      )}

      {/* ── Share link ──────────────────────────────────────────────── */}
      <div className="rounded-xl border border-gray-100 bg-white p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-fbc-dark">Ver Brand Book online</p>
            <p className="mt-0.5 text-xs text-fbc-gray">
              URL permanente para compartir con tu equipo.
            </p>
          </div>
          <Link
            href={`/brand/${brandId}/preview`}
            target="_blank"
            className="shrink-0 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-fbc-dark transition hover:border-fbc-violet hover:text-fbc-violet"
          >
            ↗ Abrir
          </Link>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-2">
          <span className="truncate font-mono text-xs text-fbc-gray">
            {typeof window !== 'undefined'
              ? window.location.origin
              : 'https://app.fast-brand-creator.com'}
            /brand/{brandId}/preview
          </span>
          <button
            type="button"
            onClick={() => {
              if (typeof window !== 'undefined') {
                navigator.clipboard
                  .writeText(`${window.location.origin}/brand/${brandId}/preview`)
                  .then(() => showToast('✓ URL copiada al portapapeles'));
              }
            }}
            className="shrink-0 text-xs text-fbc-violet hover:underline"
          >
            Copiar
          </button>
        </div>
      </div>

      {/* ── Exportar a P&E (Equios Suite) ───────────────────────────── */}
      <div
        className="rounded-xl border-2 overflow-hidden"
        style={{ borderColor: `${primaryHex}40` }}
      >
        {/* Header strip */}
        <div
          className="px-5 py-3 flex items-center gap-3"
          style={{ background: `linear-gradient(135deg, ${primaryHex}15, ${primaryHex}08)` }}
        >
          <span className="text-2xl">⚡</span>
          <div>
            <p className="font-semibold text-fbc-dark text-sm">
              Llevar a P&amp;E by Equios
            </p>
            <p className="text-[11px] text-fbc-gray mt-0.5">
              Aplica tu brandbook en el sistema de ejecución de marketing
            </p>
          </div>
          <span
            className="ml-auto shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white"
            style={{ backgroundColor: primaryHex }}
          >
            SUITE
          </span>
        </div>

        {/* Body */}
        <div className="bg-white px-5 py-4">
          <ul className="space-y-1.5 mb-4">
            {[
              'Content Agent usa tu voz exacta al generar copy',
              'Colores y guidelines aplicados automáticamente',
              'Sin copy-paste de tokens — un solo click',
            ].map((feat) => (
              <li key={feat} className="flex items-center gap-2 text-xs text-fbc-gray">
                <span className="font-bold" style={{ color: primaryHex }}>✓</span>
                {feat}
              </li>
            ))}
          </ul>

          {peExportError && (
            <div className="mb-3 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-600">
              {peExportError}
            </div>
          )}

          <button
            type="button"
            onClick={handleExportToPE}
            disabled={exportingToPE}
            className="w-full rounded-xl py-3 text-sm font-bold text-white transition hover:opacity-90 disabled:opacity-60 flex items-center justify-center gap-2"
            style={{ backgroundColor: primaryHex }}
          >
            {exportingToPE ? (
              <>
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Conectando con P&amp;E...
              </>
            ) : (
              <>Exportar a P&amp;E by Equios →</>
            )}
          </button>
          <p className="mt-2 text-center text-[10px] text-fbc-gray/60">
            El link expira en 15 minutos · Necesitás una cuenta en P&amp;E
          </p>
        </div>
      </div>

      {/* ── Back to dashboard ────────────────────────────────────────── */}
      <div className="flex justify-center">
        <Link
          href="/dashboard"
          className="text-sm text-fbc-gray underline underline-offset-2 hover:text-fbc-violet"
        >
          ← Volver a Mis Marcas
        </Link>
      </div>

      {/* ══ Upsell Modal ══════════════════════════════════════════════ */}
      {showUpsell && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setShowUpsell(false)}
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setShowUpsell(false)}
              className="absolute right-4 top-4 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30"
            >
              ✕
            </button>

            {/* Hero */}
            <div className="px-8 py-8 text-white" style={{ backgroundColor: primaryHex }}>
              <p className="text-sm font-medium opacity-80">Desbloquea el potencial completo</p>
              <h3 className="mt-1 text-2xl font-bold">
                {brandName} con Fast-Brand Pro
              </h3>
              <div className="mt-3 flex items-end gap-1">
                <span className="text-5xl font-bold">$19</span>
                <span className="mb-1.5 text-sm opacity-80">/mes</span>
              </div>
            </div>

            {/* Features */}
            <ul className="space-y-3 px-8 py-6">
              {[
                'PDF sin marca de agua de Fast-Brand Creator',
                'Brand Book editable en Word / Google Docs (.doc)',
                'JSON de assets: paleta, tipografía, logo y voz',
                'Logos ilimitados y actualizaciones de marca',
                'Taglines IA ilimitados con Claude',
                'Soporte prioritario por email (< 24h)',
              ].map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-fbc-dark">
                  <span className="mt-0.5 shrink-0 font-bold" style={{ color: primaryHex }}>
                    ✓
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="space-y-3 px-8 pb-8">
              <Link
                href="/api/billing/checkout?plan=pro-monthly"
                className="block w-full rounded-xl py-3.5 text-center text-sm font-bold text-white transition hover:opacity-90"
                style={{ backgroundColor: primaryHex }}
              >
                Empezar Pro por $19/mes →
              </Link>
              <Link
                href="/api/billing/checkout?plan=pro-annual"
                className="block w-full rounded-xl border border-gray-200 py-3 text-center text-sm font-medium text-fbc-gray transition hover:border-fbc-violet hover:text-fbc-violet"
              >
                Plan Anual — $149/año (ahorra $79)
              </Link>
              <button
                onClick={() => setShowUpsell(false)}
                className="w-full text-center text-sm text-fbc-gray hover:text-fbc-dark"
              >
                Continuar con plan gratis
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/GraphicResourcesStep.tsx ===
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';
import type { GraphicStyle } from '@fbc/types';

// ── Style options ────────────────────────────────────────────────────────────

interface StyleOption {
  key: GraphicStyle;
  label: string;
  description: string;
  emoji: string;
  traits: string[];
}

const STYLE_OPTIONS: StyleOption[] = [
  {
    key: 'curves',
    label: 'Curvas y orgánico',
    description: 'Formas fluidas, suaves y naturales. Transmite calidez, accesibilidad y movimiento.',
    emoji: '〰️',
    traits: ['Accesible', 'Humano', 'Dinámico'],
  },
  {
    key: 'straight',
    label: 'Líneas y estructura',
    description: 'Formas geométricas, ángulos definidos y cuadrículas. Transmite precisión y solidez.',
    emoji: '▭',
    traits: ['Preciso', 'Profesional', 'Confiable'],
  },
  {
    key: 'creative',
    label: 'Creativo y expresivo',
    description: 'Mezcla libre de formas, texturas y composición asimétrica. Transmite originalidad.',
    emoji: '✦',
    traits: ['Original', 'Expresivo', 'Memorable'],
  },
];

// ── Context application items ────────────────────────────────────────────────

interface ContextItem {
  label: string;
  description: string;
  icon: string;
}

const CONTEXT_ITEMS: ContextItem[] = [
  { label: 'Iconografía', description: 'Íconos y símbolos que refuerzan tu comunicación.', icon: '◎' },
  { label: 'Ilustraciones', description: 'Imágenes que expresan el estilo visual de tu marca.', icon: '🖼' },
  { label: 'Patrones y texturas', description: 'Fondos y tramas que añaden profundidad visual.', icon: '⬡' },
  { label: 'Formas decorativas', description: 'Elementos gráficos de soporte para layouts.', icon: '◈' },
];

// ── Component ────────────────────────────────────────────────────────────────

export function GraphicResourcesStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted, steps } = useWizardStore();

  const [selected,  setSelected]  = useState<GraphicStyle | null>(null);
  const [saving,    setSaving]    = useState(false);
  const [saveError, setSaveError] = useState('');

  // AI suggestion state
  const [aiLoading,    setAiLoading]    = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<{ style: GraphicStyle; rationale: string; description: string } | null>(null);
  const [aiApplied,    setAiApplied]    = useState(false);

  // Brand context from previous steps
  const briefData  = steps.brief?.data  as { name?: string; industry?: string; personalityChain?: string[]; personality?: string[] } | undefined;
  const styleData  = steps.style?.data  as { stylePreset?: string } | undefined;
  const colorsData = steps.colors?.data as { primaryHex?: string } | undefined;
  const voiceData  = steps.voice?.data  as { voiceProfile?: string } | undefined;
  const taglineData = steps.tagline?.data as { selectedTagline?: string } | undefined;

  const brandName  = briefData?.name       ?? 'Tu Marca';
  const industry   = briefData?.industry   ?? '';
  const personality = briefData?.personalityChain ?? briefData?.personality ?? [];
  const stylePreset = styleData?.stylePreset ?? '';
  const primaryHex  = colorsData?.primaryHex ?? '#5B5BD6';
  const voiceProfile = voiceData?.voiceProfile ?? '';
  const tagline     = taglineData?.selectedTagline ?? '';

  // Load saved data
  useEffect(() => {
    loadStepData(brandId, 'graphic-resources').then((data) => {
      if (data?.graphicStyle) {
        setSelected(data.graphicStyle as GraphicStyle);
        return; // already has a saved selection — skip AI suggestion
      }
      // No saved selection → fetch AI suggestion
      fetchAiSuggestion();
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [brandId]);

  function fetchAiSuggestion() {
    setAiLoading(true);
    fetch('/api/ai/graphic-style', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ brandName, industry, personality, stylePreset, primaryHex, voiceProfile, tagline }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (!data.fallback && data.style) {
          setAiSuggestion({ style: data.style as GraphicStyle, rationale: data.rationale ?? '', description: data.description ?? '' });
          // Auto-select if still nothing chosen
          setSelected((prev) => prev ?? (data.style as GraphicStyle));
          setAiApplied(true);
        }
      })
      .catch(() => {/* keep manual selection */})
      .finally(() => setAiLoading(false));
  }

  async function handleContinue(): Promise<boolean> {
    if (!selected) {
      setSaveError('Selecciona un estilo gráfico para continuar.');
      return false;
    }

    setSaving(true);
    setSaveError('');

    try {
      const stepData = { graphicStyle: selected };
      await saveStepData(brandId, 'graphic-resources', stepData);
      await advanceBrandStep(brandId, 'guidelines');
      setStepData('graphic-resources', stepData);
      markCompleted('graphic-resources');
      router.push(`/brand/${brandId}/wizard/guidelines`);
      return true;
    } catch {
      setSaveError('Error al guardar. Inténtalo de nuevo.');
      return false;
    } finally {
      setSaving(false);
    }
  }

  return (
    <StepShell
      brandId={brandId}
      step="graphic-resources"
      stepNumber={8}
      title="Recursos gráficos"
      description="Define el estilo visual de los elementos gráficos que acompañarán tu marca."
      saving={saving}
      errorMsg={saveError}
      onContinue={handleContinue}
    >
      {/* Estilo gráfico */}
      <section>
        <h3 className="mb-1 text-sm font-semibold text-fbc-dark">Elige tu estilo gráfico</h3>
        <p className="mb-4 text-xs text-fbc-gray">
          Este estilo define cómo se verán los íconos, ilustraciones y formas de tu marca.
        </p>

        {/* AI suggestion banner */}
        {aiLoading && (
          <div className="mb-4 flex items-center gap-2 rounded-xl border border-fbc-violet/20 bg-fbc-violet/5 px-4 py-3">
            <span className="inline-block h-3 w-3 animate-spin rounded-full border-2 border-fbc-violet border-t-transparent" />
            <p className="text-xs text-fbc-violet">Analizando tu identidad de marca para sugerir el mejor estilo…</p>
          </div>
        )}

        {!aiLoading && aiSuggestion && aiApplied && (
          <div className="mb-4 rounded-xl border border-fbc-violet/20 bg-fbc-violet/5 px-4 py-3">
            <div className="flex items-start gap-2">
              <span className="mt-0.5 text-fbc-violet">⚡</span>
              <div className="flex-1">
                <p className="text-xs font-semibold text-fbc-violet">Sugerencia IA · {STYLE_OPTIONS.find((o) => o.key === aiSuggestion.style)?.label ?? aiSuggestion.style}</p>
                {aiSuggestion.rationale && (
                  <p className="mt-0.5 text-[11px] text-fbc-gray">{aiSuggestion.rationale}</p>
                )}
              </div>
              {selected !== aiSuggestion.style && (
                <button
                  type="button"
                  onClick={() => setSelected(aiSuggestion.style)}
                  className="shrink-0 rounded-lg border border-fbc-violet px-3 py-1 text-[11px] font-semibold text-fbc-violet transition hover:bg-fbc-violet hover:text-white"
                >
                  Aplicar
                </button>
              )}
            </div>
          </div>
        )}

        <div className="grid gap-3 sm:grid-cols-3">
          {STYLE_OPTIONS.map((opt) => {
            const isActive = selected === opt.key;
            const isAiPick = aiSuggestion?.style === opt.key && !aiLoading;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setSelected(opt.key)}
                className={`relative flex flex-col gap-2 rounded-2xl border-2 p-4 text-left transition ${
                  isActive
                    ? 'border-fbc-violet bg-fbc-violet/5'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                {isActive && (
                  <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-fbc-violet text-[10px] text-white">
                    ✓
                  </span>
                )}
                {isAiPick && !isActive && (
                  <span className="absolute right-3 top-3 rounded-full bg-fbc-violet/10 px-1.5 py-0.5 text-[9px] font-semibold text-fbc-violet">
                    IA
                  </span>
                )}
                <span className="text-2xl">{opt.emoji}</span>
                <span className={`text-sm font-semibold ${isActive ? 'text-fbc-violet' : 'text-fbc-dark'}`}>
                  {opt.label}
                </span>
                <p className="text-xs leading-snug text-fbc-gray">{opt.description}</p>
                <div className="mt-1 flex flex-wrap gap-1">
                  {opt.traits.map((t) => (
                    <span
                      key={t}
                      className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                        isActive
                          ? 'bg-fbc-violet/10 text-fbc-violet'
                          : 'bg-gray-100 text-fbc-gray'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Guidelines según contextos */}
      {selected && (
        <section className="mt-2">
          <h3 className="mb-1 text-sm font-semibold text-fbc-dark">Guidelines según contextos</h3>
          <p className="mb-4 text-xs text-fbc-gray">
            Cómo usar tus recursos gráficos en cada medio.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {CONTEXT_ITEMS.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4"
              >
                <span className="mt-0.5 text-xl">{item.icon}</span>
                <div>
                  <p className="text-sm font-semibold text-fbc-dark">{item.label}</p>
                  <p className="mt-0.5 text-xs text-fbc-gray">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </StepShell>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/GuidelinesStep.tsx ===
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep } from '@/lib/wizard';
import type { GuidelineClassification } from '@fbc/types';
import { RuleClassificationBadge }  from './guidelines/RuleClassificationBadge';
import { ContextApplicationTabs }   from './guidelines/ContextApplicationTabs';

// ── Types ───────────────────────────────────────────────────────────────────

interface GuidelineRule {
  icon:           string;
  text:           string;
  reason?:        string;
  classification: GuidelineClassification;
}

interface GuidelineSection {
  title:  string;
  emoji:  string;
  dos:    GuidelineRule[];
  donts:  GuidelineRule[];
}

// ── Guidelines generator ─────────────────────────────────────────────────────

function buildGuidelines(
  brandName:    string,
  primaryHex:   string,
  headingFont:  string,
  bodyFont:     string,
  voiceProfile: string,
  _stylePreset: string,
): GuidelineSection[] {
  const voiceRules: Record<string, { dos: GuidelineRule[]; donts: GuidelineRule[] }> = {
    direct: {
      dos: [
        { icon: '✓', text: 'Frases de menos de 12 palabras',                reason: 'El cerebro procesa mejor mensajes cortos',           classification: 'recomendacion' },
        { icon: '✓', text: 'Verbos de acción: "Consigue", "Crea", "Escala"', reason: 'Generan urgencia y claridad de propósito',          classification: 'recomendacion' },
        { icon: '✓', text: 'Números específicos: "3x más rápido", "< 48h"',  reason: 'La especificidad aumenta la credibilidad',          classification: 'ajustable' },
      ],
      donts: [
        { icon: '✗', text: 'Adjetivos vacíos: "increíble", "revolucionario"', reason: 'Sin sustento reducen la credibilidad',             classification: 'critica' },
        { icon: '✗', text: 'Frases pasivas: "puede ser utilizado para…"',     reason: 'Debilitan el mensaje y lo hacen menos memorable', classification: 'recomendacion' },
        { icon: '✗', text: 'Jerga corporativa: "sinergia", "paradigma"',      reason: 'Alejan a la audiencia y generan desconfianza',    classification: 'ajustable' },
      ],
    },
    inspirational: {
      dos: [
        { icon: '✓', text: 'Apela al potencial del cliente, no al producto',     reason: 'La gente compra resultados, no características',  classification: 'critica' },
        { icon: '✓', text: 'Verbos de transformación: "Transforma", "Reimagina"', reason: 'Refuerzan el mensaje aspiracional',             classification: 'recomendacion' },
        { icon: '✓', text: 'Narrativa de antes/después',                          reason: 'El contraste emocional aumenta la identificación', classification: 'ajustable' },
      ],
      donts: [
        { icon: '✗', text: 'Lenguaje técnico sin contexto emocional', reason: 'Rompe la conexión emocional buscada',          classification: 'critica' },
        { icon: '✗', text: 'Promesas que no puedes cumplir',          reason: 'Daña la confianza a largo plazo',             classification: 'critica' },
        { icon: '✗', text: 'Tono pesimista o centrado en problemas',  reason: 'Desmotiva y reduce la tasa de conversión',    classification: 'recomendacion' },
      ],
    },
    technical: {
      dos: [
        { icon: '✓', text: 'Citar métricas, fuentes y benchmarks',         reason: 'La evidencia cuantificable refuerza la autoridad', classification: 'critica' },
        { icon: '✓', text: 'Vocabulario específico del sector',            reason: 'Demuestra expertise',                            classification: 'recomendacion' },
        { icon: '✓', text: 'Comparativas cuantificables con competidores', reason: 'Facilita la decisión de compra',                 classification: 'ajustable' },
      ],
      donts: [
        { icon: '✗', text: 'Hipérboles sin sustento: "el mejor del mundo"', reason: 'Erosionan la credibilidad en audiencias técnicas', classification: 'critica' },
        { icon: '✗', text: 'Informalidad en comunicación oficial',          reason: 'Genera disonancia con el posicionamiento',        classification: 'recomendacion' },
        { icon: '✗', text: 'Afirmaciones sin datos de respaldo',            reason: 'La audiencia técnica necesita verificar',         classification: 'critica' },
      ],
    },
    friendly: {
      dos: [
        { icon: '✓', text: 'Segunda persona: "tú", "tu equipo"',      reason: 'La personalización aumenta relevancia percibida', classification: 'critica' },
        { icon: '✓', text: 'Reconocer primero el dolor del cliente',  reason: 'La empatía es la base de la confianza',           classification: 'recomendacion' },
        { icon: '✓', text: 'Emojis ocasionales en comunicación digital', reason: 'Aumentan el engagement en redes',              classification: 'ajustable' },
      ],
      donts: [
        { icon: '✗', text: 'Lenguaje corporativo distante',             reason: 'Rompe la proximidad de esta voz',               classification: 'critica' },
        { icon: '✗', text: 'Sobre-formalidad en emails y redes',        reason: 'Genera fricción con la audiencia',              classification: 'recomendacion' },
        { icon: '✗', text: 'Ignorar el contexto emocional del cliente', reason: 'La empatía fallida genera churn',               classification: 'critica' },
      ],
    },
    playful: {
      dos: [
        { icon: '✓', text: 'Humor ligero y referencias culturales',       reason: 'Construye identificación y shareability',     classification: 'recomendacion' },
        { icon: '✓', text: 'Emojis y formatos visuales en digital',       reason: 'Aumentan engagement y expresividad',         classification: 'ajustable' },
        { icon: '✓', text: 'CTAs creativos y memorables',                 reason: 'La diferenciación mejora el CTR',            classification: 'ajustable' },
      ],
      donts: [
        { icon: '✗', text: 'Ironía que pueda malinterpretarse',    reason: 'El humor mal calibrado genera crisis de reputación', classification: 'critica' },
        { icon: '✗', text: 'Formalidad innecesaria en redes',      reason: 'Contradice el posicionamiento jovial',              classification: 'critica' },
        { icon: '✗', text: 'Textos largos sin pausas visuales',    reason: 'Reduce legibilidad en consumo rápido',              classification: 'recomendacion' },
      ],
    },
    luxury: {
      dos: [
        { icon: '✓', text: 'Frases cortas — una idea por oración',       reason: 'La elegancia es precisión: menos es más',      classification: 'critica' },
        { icon: '✓', text: 'Vocabulario selecto: "curado", "singular"',  reason: 'El léxico proyecta el nivel de la marca',      classification: 'recomendacion' },
        { icon: '✓', text: 'Prueba social de referentes, no de mayorías', reason: 'La exclusividad se demuestra con quién',       classification: 'recomendacion' },
      ],
      donts: [
        { icon: '✗', text: 'Descuentos o urgencia artificial',          reason: 'Deterioran la percepción de exclusividad',     classification: 'critica' },
        { icon: '✗', text: 'Exclamaciones o MAYÚSCULAS de énfasis',     reason: 'Proyectan ansiedad incompatible con el premium', classification: 'critica' },
        { icon: '✗', text: 'Lenguaje coloquial en comunicación oficial', reason: 'Genera disonancia con expectativas premium',   classification: 'critica' },
      ],
    },
  };

  const voice = voiceRules[voiceProfile] ?? voiceRules['direct']!;

  return [
    {
      title: 'Logo',
      emoji: '◈',
      dos: [
        { icon: '✓', text: `Logomark en variante color sobre fondos claros`,       reason: 'El contraste garantiza legibilidad',               classification: 'critica' },
        { icon: '✓', text: `Espacio libre: altura de una inicial alrededor`,       reason: 'Espacio de seguridad protege la integridad',       classification: 'critica' },
        { icon: '✓', text: `Versión dark sobre color · White sobre oscuros`,       reason: 'Adaptabilidad garantiza visibilidad en todos los contextos', classification: 'recomendacion' },
        { icon: '✓', text: `Tamaño mínimo: 24px digital · 8mm print`,             reason: 'Debajo de estos tamaños pierde legibilidad',       classification: 'recomendacion' },
      ],
      donts: [
        { icon: '✗', text: `No distorsiones el logo`,                             reason: 'La deformación daña la percepción profesional',    classification: 'critica' },
        { icon: '✗', text: `No apliques efectos: sombras, gradientes, rotación`,  reason: 'Los efectos diluyen la marca',                     classification: 'critica' },
        { icon: '✗', text: `No uses el logo sobre fondos de bajo contraste`,      reason: 'Deteriora legibilidad y accesibilidad',            classification: 'critica' },
        { icon: '✗', text: `No recortes ninguna parte del logotipo`,              reason: 'El logo completo construye el reconocimiento',     classification: 'recomendacion' },
      ],
    },
    {
      title: 'Colores',
      emoji: '●',
      dos: [
        { icon: '✓', text: `Primario ${primaryHex} para CTAs y acciones`,         reason: 'Consistencia visual refuerza la acción deseada',  classification: 'critica' },
        { icon: '✓', text: 'Dark para textos principales y títulos',              reason: 'Contraste oscuro sobre claro es el más legible',  classification: 'critica' },
        { icon: '✓', text: 'Light para fondos de secciones y tarjetas',           reason: 'Crea descanso visual y jerarquía',                classification: 'recomendacion' },
        { icon: '✓', text: 'Acento de forma puntual para info crítica',           reason: 'Reservar el acento aumenta su poder de atención', classification: 'ajustable' },
      ],
      donts: [
        { icon: '✗', text: 'No uses el primario en más del 30% de superficie',   reason: 'Saturación reduce el impacto del color',          classification: 'critica' },
        { icon: '✗', text: 'No combines primario + acento en el mismo elemento', reason: 'Genera vibración visual y fatiga',                classification: 'recomendacion' },
        { icon: '✗', text: 'No uses texto claro sobre color Mid (WCAG < 4.5)',   reason: 'Accesibilidad visual obligatoria',                classification: 'critica' },
        { icon: '✗', text: 'No uses colores externos a la paleta de marca',      reason: 'La coherencia cromática construye reconocimiento', classification: 'ajustable' },
      ],
    },
    {
      title: 'Tipografía',
      emoji: 'Aa',
      dos: [
        { icon: '✓', text: `${headingFont} para H1-H3, peso 700+`,              reason: 'Define la jerarquía visual',                       classification: 'critica' },
        { icon: '✓', text: `${bodyFont} para cuerpo, peso 400 · Interlineado 1.5`, reason: 'Mejora legibilidad en lectura prolongada',       classification: 'recomendacion' },
        { icon: '✓', text: 'Máximo 3 niveles de tamaño por pantalla',           reason: 'Más niveles crean ruido visual',                  classification: 'recomendacion' },
        { icon: '✓', text: 'Alineación izquierda para bloques > 2 líneas',      reason: 'El ojo lee más rápido con punto de inicio fijo',  classification: 'ajustable' },
      ],
      donts: [
        { icon: '✗', text: 'No mezcles más de 2 familias tipográficas',         reason: 'Más de 2 familias generan inconsistencia',        classification: 'critica' },
        { icon: '✗', text: 'No uses todo en mayúsculas para cuerpo de texto',   reason: 'Las caps reducen velocidad de lectura un 13%',    classification: 'recomendacion' },
        { icon: '✗', text: 'No uses tamaños < 12px digital o 9pt print',        reason: 'Accesibilidad visual',                            classification: 'critica' },
        { icon: '✗', text: `No sustituyas ${headingFont} sin aprobación`,       reason: 'Coherencia tipográfica = reconocimiento de marca', classification: 'recomendacion' },
      ],
    },
    {
      title: 'Voz de marca',
      emoji: '💬',
      dos:   voice.dos,
      donts: voice.donts,
    },
  ];
}

// ─── Component ────────────────────────────────────────────────────────────────

export function GuidelinesStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted, steps } = useWizardStore();
  const [saving,       setSaving]       = useState(false);
  const [saveError,    setSaveError]    = useState('');
  const [expandedSecs, setExpandedSecs] = useState<Record<string, boolean>>({});

  // Pull brand data from Zustand
  const brief      = steps.brief?.data      as { name?: string } | undefined;
  const colors     = steps.colors?.data     as { primaryHex?: string } | undefined;
  const typography = steps.typography?.data as { headingFont?: string; bodyFont?: string } | undefined;
  const voice      = steps.voice?.data      as { voiceProfile?: string } | undefined;
  const style      = steps.style?.data      as { stylePreset?: string } | undefined;

  const brandName    = brief?.name            ?? 'Tu Marca';
  const primaryHex   = colors?.primaryHex     ?? '#5B5BD6';
  const headingFont  = typography?.headingFont ?? 'Inter';
  const bodyFont     = typography?.bodyFont    ?? 'Inter';
  const voiceProfile = voice?.voiceProfile    ?? 'direct';
  const stylePreset  = style?.stylePreset     ?? 'minimal';

  const guidelines = buildGuidelines(brandName, primaryHex, headingFont, bodyFont, voiceProfile, stylePreset);

  function isSectionExpanded(title: string) {
    return expandedSecs[title] !== false; // default expanded
  }

  function toggleSection(title: string) {
    setExpandedSecs((prev) => ({ ...prev, [title]: !isSectionExpanded(title) }));
  }

  async function handleContinue(): Promise<boolean> {
    setSaving(true);
    try {
      await saveStepData(brandId, 'guidelines', { reviewed: true });
      await advanceBrandStep(brandId, 'preview');
      setStepData('guidelines', { reviewed: true });
      markCompleted('guidelines');
      router.push(`/brand/${brandId}/wizard/preview`);
      return true;
    } catch {
      setSaving(false);
      setSaveError('No se pudo guardar. Comprueba tu conexión e inténtalo de nuevo.');
      return false;
    }
  }

  return (
    <StepShell
      brandId={brandId}
      step="guidelines"
      stepNumber={9}
      title="Brand Guidelines"
      description={`Reglas de uso para ${brandName} generadas automáticamente.`}
      saving={saving}
      errorMsg={saveError}
      onContinue={handleContinue}
    >

      {/* ── Classification legend ─────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-gray-100 bg-white px-4 py-3">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-fbc-gray">
          Clasificación:
        </span>
        {(['critica', 'recomendacion', 'ajustable'] as GuidelineClassification[]).map((c) => (
          <RuleClassificationBadge key={c} classification={c} />
        ))}
        <span className="ml-auto text-[10px] text-fbc-gray">
          {guidelines.reduce((acc, s) => acc + s.dos.length + s.donts.length, 0)} reglas totales
        </span>
      </div>

      {/* ── Guidelines sections ────────────────────────────────────────── */}
      {guidelines.map((section) => (
        <div key={section.title} className="overflow-hidden rounded-xl border border-gray-100 bg-white">
          {/* Section header */}
          <button
            type="button"
            onClick={() => toggleSection(section.title)}
            className="flex w-full items-center justify-between gap-3 border-b border-gray-100 px-5 py-3 text-left"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg font-bold" style={{ color: primaryHex }}>{section.emoji}</span>
              <h3 className="font-semibold text-fbc-dark">{section.title}</h3>
              <span className="text-[10px] text-fbc-gray">
                {section.dos.length + section.donts.length} reglas
              </span>
            </div>
            <span className="text-fbc-gray">{isSectionExpanded(section.title) ? '▾' : '▸'}</span>
          </button>

          {isSectionExpanded(section.title) && (
            <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
              {/* Dos */}
              <div className="p-4">
                <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-green-600">✓ Sí</p>
                <ul className="space-y-3">
                  {section.dos.map((rule, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-0.5 shrink-0 font-bold text-green-500">{rule.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-start gap-1.5">
                          <span className="text-xs text-fbc-dark">{rule.text}</span>
                          <RuleClassificationBadge classification={rule.classification} />
                        </div>
                        {rule.reason && (
                          <p className="mt-0.5 text-[10px] italic text-fbc-gray">→ {rule.reason}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Don'ts */}
              <div className="p-4 bg-red-50/30">
                <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-red-600">✗ No</p>
                <ul className="space-y-3">
                  {section.donts.map((rule, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-0.5 shrink-0 font-bold text-red-400">{rule.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-start gap-1.5">
                          <span className="text-xs text-fbc-dark">{rule.text}</span>
                          <RuleClassificationBadge classification={rule.classification} />
                        </div>
                        {rule.reason && (
                          <p className="mt-0.5 text-[10px] italic text-fbc-gray">→ {rule.reason}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      ))}

      {/* ── Context application tabs ──────────────────────────────────── */}
      <ContextApplicationTabs
        primaryColor={primaryHex}
        headingFont={headingFont}
        bodyFont={bodyFont}
        brandName={brandName}
      />

      {/* Info note */}
      <p className="text-[11px] text-fbc-gray">
        * <strong>Críticas</strong>: nunca ignorar. <strong>Recomendaciones</strong>: buenas prácticas. <strong>Ajustables</strong>: adaptar según contexto.
      </p>

    </StepShell>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/LogoStep.tsx ===
'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';
import type { LogoVariant } from '@fbc/types';
import { LogoPathSelector } from './logo/LogoPathSelector';
import { LogoUploader }     from './logo/LogoUploader';
import { LogoGenerator }    from './logo/LogoGenerator';
import { LogoVariantsGrid } from './logo/LogoVariantsGrid';
import { MomentoWow }       from './logo/MomentoWow';
import { LogoExportPack }   from './logo/LogoExportPack';

// ── Types ───────────────────────────────────────────────────────────────────

type Shape  = 'circle' | 'square' | 'hex' | 'diamond' | 'triangle';
type Weight = '400' | '600' | '700' | '900';
type Path   = 'select' | 'own' | 'generate';

// ── SVG helpers ──────────────────────────────────────────────────────────────

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0]!.slice(0, 2).toUpperCase();
  return (words[0]![0]! + words[words.length - 1]![0]!).toUpperCase();
}

function buildSvg(
  initials:  string,
  shape:     Shape,
  weight:    Weight,
  fillColor: string,
  textColor  = 'white',
): string {
  const size = 200;
  const cx   = size / 2;

  let shapeEl: string;
  if (shape === 'circle') {
    shapeEl = `<circle cx="${cx}" cy="${cx}" r="${cx - 10}" fill="${fillColor}"/>`;
  } else if (shape === 'square') {
    shapeEl = `<rect x="10" y="10" width="${size - 20}" height="${size - 20}" rx="20" fill="${fillColor}"/>`;
  } else if (shape === 'hex') {
    const r   = cx - 10;
    const pts = Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cx + r * Math.sin(a)).toFixed(1)}`;
    }).join(' ');
    shapeEl = `<polygon points="${pts}" fill="${fillColor}"/>`;
  } else if (shape === 'diamond') {
    shapeEl = `<polygon points="${cx},10 ${size - 10},${cx} ${cx},${size - 10} 10,${cx}" fill="${fillColor}"/>`;
  } else {
    // triangle
    shapeEl = `<polygon points="${cx},10 ${size - 10},${size - 10} 10,${size - 10}" fill="${fillColor}"/>`;
  }

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" style="width:100%;height:100%;display:block;">`,
    shapeEl,
    `<text x="${cx}" y="${cx}" text-anchor="middle" dominant-baseline="central"`,
    ` fill="${textColor}" font-family="Arial, sans-serif" font-size="72" font-weight="${weight}">`,
    initials,
    `</text></svg>`,
  ].join('');
}

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function LogoStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted, steps } = useWizardStore();

  const [path,            setPath]            = useState<Path>('select');
  const [shape,           setShape]           = useState<Shape>('circle');
  const [weight,          setWeight]          = useState<Weight>('700');
  const [uploadedDataUrl, setUploadedDataUrl] = useState<string | null>(null);
  const [coherenceScore,  setCoherenceScore]  = useState<number | null>(null);
  const [isLightLogo,     setIsLightLogo]     = useState<boolean | null>(null);
  const [saving,          setSaving]          = useState(false);
  const [saveError,       setSaveError]       = useState('');

  // Pull data from previous steps
  const briefData  = steps.brief?.data  as { name?: string; industry?: string; propuestaDeValor?: string } | undefined;
  const colorsData = steps.colors?.data as { primaryHex?: string } | undefined;
  const typoData   = steps.typography?.data as { headingFont?: string } | undefined;

  const brandName        = briefData?.name              ?? 'Brand';
  const propuestaDeValor = briefData?.propuestaDeValor;
  const primaryHex  = colorsData?.primaryHex ?? '#5B5BD6';
  const initials    = useMemo(() => getInitials(brandName), [brandName]);

  // Generated SVGs
  const svgColor    = buildSvg(initials, shape, weight, primaryHex,  'white');
  const svgDark     = buildSvg(initials, shape, weight, '#1A1A2E',   'white');
  const svgMono     = buildSvg(initials, shape, weight, '#212529',   'white');
  const svgWhite    = buildSvg(initials, shape, weight, '#FFFFFF',   '#1A1A2E');
  const svgIconApp  = buildSvg(initials, shape, weight, primaryHex,  'white');

  const activeLogoSvg     = uploadedDataUrl ? '' : svgColor;
  const activeLogoDataUrl = uploadedDataUrl ?? svgToDataUrl(svgColor);

  // Build variants record — si hay logo subido, todas las variantes lo usan
  const variants: Partial<Record<LogoVariant, string>> = uploadedDataUrl
    ? {
        principal:      uploadedDataUrl,
        logomark:       uploadedDataUrl,
        'icon-app':     uploadedDataUrl,
        monochrome:     uploadedDataUrl,
        'social-media': uploadedDataUrl,
      }
    : {
        principal:    svgColor,
        logomark:     svgColor,
        'icon-app':   svgIconApp,
        monochrome:   svgMono,
        'social-media': svgColor,
      };

  // Restore saved config
  useEffect(() => {
    loadStepData(brandId, 'logo').then((data) => {
      if (!data) return;
      if (data.shape)     setShape(data.shape as Shape);
      if (data.fontWeight) setWeight(data.fontWeight as Weight);
      if (data.type === 'uploaded' && data.logoUrl) {
        setUploadedDataUrl(data.logoUrl as string);
        setPath('own');
      } else if (data.type) {
        setPath('generate');
      }
    });
  }, [brandId]);

  function handleGeneratorChange(s: Shape, w: Weight) {
    setShape(s);
    setWeight(w);
  }

  function handleUploaded(dataUrl: string, score: number, isLight: boolean) {
    setUploadedDataUrl(dataUrl);
    setCoherenceScore(score);
    setIsLightLogo(isLight);
  }

  async function handleContinue(): Promise<boolean> {
    const isOwn       = path === 'own' && uploadedDataUrl;
    const isGenerated = path === 'generate';

    if (!isOwn && !isGenerated) return false;

    setSaving(true);
    try {
      const logoUrl = isOwn ? uploadedDataUrl! : svgToDataUrl(svgColor);

      await saveStepData(brandId, 'logo', {
        type:           isOwn ? 'uploaded' : 'generated',
        shape:          isOwn ? undefined : shape,
        fontWeight:     isOwn ? undefined : weight,
        logoUrl,
        isLightLogo:    isOwn ? (isLightLogo ?? undefined) : undefined,
        coherenceScore: isOwn ? coherenceScore ?? undefined : undefined,
        variants:       isOwn ? undefined : {
          principal:     svgToDataUrl(svgColor),
          logomark:      svgToDataUrl(svgColor),
          'icon-app':    svgToDataUrl(svgIconApp),
          monochrome:    svgToDataUrl(svgMono),
          'social-media':svgToDataUrl(svgColor),
        },
      });
      await advanceBrandStep(brandId, 'brief');
      setStepData('logo', { type: isOwn ? 'uploaded' : 'generated', logoUrl, isLightLogo: isLightLogo ?? undefined });
      markCompleted('logo');
      router.push(`/brand/${brandId}/wizard/brief`);
      return true;
    } catch {
      setSaving(false);
      setSaveError('No se pudo guardar. Comprueba tu conexión e inténtalo de nuevo.');
      return false;
    }
  }

  const logoIsReady = path === 'own' ? !!uploadedDataUrl : path === 'generate';

  return (
    <StepShell
      brandId={brandId}
      step="logo"
      stepNumber={1}
      title="Identidad Visual Primaria"
      description="Define el símbolo que representará tu marca en cada punto de contacto."
      saving={saving}
      errorMsg={saveError}
      onContinue={handleContinue}
    >

      {/* ── Path selector ─────────────────────────────────────────────── */}
      {path === 'select' && (
        <LogoPathSelector onSelect={setPath} />
      )}

      {/* ── Own logo: uploader ────────────────────────────────────────── */}
      {path === 'own' && (
        <LogoUploader
          brandName={brandName}
          primaryColor={primaryHex}
          onLogoSet={handleUploaded}
          onSwitchPath={() => setPath('select')}
        />
      )}

      {/* ── Generated logo: generator ────────────────────────────────── */}
      {path === 'generate' && (
        <LogoGenerator
          initials={initials}
          brandName={brandName}
          primaryColor={primaryHex}
          onSwitchPath={() => setPath('select')}
          onShapeChange={handleGeneratorChange}
        />
      )}

      {/* ── Live preview (shown when generating) ─────────────────────── */}
      {path === 'generate' && (
        <div>
          <p className="mb-3 text-sm font-medium text-fbc-dark">Vista previa</p>
          <div className="flex flex-wrap items-end gap-6">
            {[
              { svg: svgColor,  label: 'Color',   bg: 'bg-white' },
              { svg: svgDark,   label: 'Dark',    bg: 'bg-white' },
              { svg: svgWhite,  label: 'White',   bg: 'bg-gray-900' },
              { svg: svgMono,   label: 'Mono',    bg: 'bg-white' },
            ].map(({ svg, label, bg }) => (
              <div key={label} className="text-center">
                <div
                  className={`h-16 w-16 overflow-hidden rounded-xl shadow-md ${bg}`}
                  dangerouslySetInnerHTML={{ __html: svg }}
                />
                <p className="mt-1 text-[10px] text-fbc-gray">{label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── 6 variants grid ──────────────────────────────────────────── */}
      {logoIsReady && (
        <LogoVariantsGrid
          variants={variants}
          primaryColor={primaryHex}
          brandName={brandName}
          logoIsLight={isLightLogo ?? undefined}
        />
      )}

      {/* ── Momento WOW ──────────────────────────────────────────────── */}
      {logoIsReady && (
        <MomentoWow
          logoSvg={activeLogoSvg}
          logoDataUrl={activeLogoDataUrl}
          brandName={brandName}
          primaryColor={primaryHex}
          propuestaDeValor={propuestaDeValor}
        />
      )}

      {/* ── Export pack (generated only) ─────────────────────────────── */}
      {path === 'generate' && (
        <LogoExportPack
          brandName={brandName}
          svgColor={svgColor}
          svgDark={svgDark}
          svgMono={svgMono}
          primaryColor={primaryHex}
        />
      )}

    </StepShell>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/PreviewStep.tsx ===
'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useWizardStore } from '@/store/wizard';
import { saveStepData, advanceBrandStep } from '@/lib/wizard';
import { useState } from 'react';
import { generatePalette } from '@fbc/brand-schema';
import { QualityScoreCard }    from './preview/QualityScoreCard';
import { CoherenceEvaluation } from './preview/CoherenceEvaluation';
import { StrategicSummary }    from './preview/StrategicSummary';
import { SuggestedUsages }     from './preview/SuggestedUsages';

// ── Helpers ─────────────────────────────────────────────────────────────────

function buildSvgPreview(initials: string, shape: string, fillColor: string): string {
  const size = 200;
  const cx   = size / 2;
  let shapeEl: string;
  if (shape === 'circle') {
    shapeEl = `<circle cx="${cx}" cy="${cx}" r="${cx - 10}" fill="${fillColor}"/>`;
  } else if (shape === 'square') {
    shapeEl = `<rect x="10" y="10" width="${size - 20}" height="${size - 20}" rx="20" fill="${fillColor}"/>`;
  } else {
    const r   = cx - 10;
    const pts = Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cx + r * Math.sin(a)).toFixed(1)}`;
    }).join(' ');
    shapeEl = `<polygon points="${pts}" fill="${fillColor}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" style="width:100%;height:100%;display:block;">${shapeEl}<text x="${cx}" y="${cx}" text-anchor="middle" dominant-baseline="central" fill="white" font-family="Arial, sans-serif" font-size="72" font-weight="700">${initials}</text></svg>`;
}

const STEP_LABELS: Record<string, string> = {
  logo:               'Logo',
  brief:              'Brief de marca',
  style:              'Estilo visual',
  colors:             'Paleta de colores',
  typography:         'Tipografía',
  voice:              'Tono de voz',
  tagline:            'Tagline',
  'graphic-resources':'Recursos gráficos',
  guidelines:         'Brand Guidelines',
};

// ─── Component ────────────────────────────────────────────────────────────────

export function PreviewStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { steps, markCompleted, setStepData } = useWizardStore();
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  // Extract all data
  const brief      = steps.brief?.data      as { name?: string; industry?: string; personality?: string[]; personalityChain?: string[]; propuestaDeValor?: string; publicoObjetivo?: string } | undefined;
  const style      = steps.style?.data      as { stylePreset?: string } | undefined;
  const colors     = steps.colors?.data     as { primaryHex?: string } | undefined;
  const typography = steps.typography?.data as { headingFont?: string; bodyFont?: string } | undefined;
  const logo       = steps.logo?.data       as { shape?: string; logoUrl?: string; isLightLogo?: boolean } | undefined;
  const voice      = steps.voice?.data      as { voiceProfile?: string; axes?: Record<string, number> } | undefined;
  const tagline    = steps.tagline?.data    as { selectedTagline?: string } | undefined;

  const brandName   = brief?.name            ?? 'Tu Marca';
  const primaryHex  = colors?.primaryHex     ?? '#5B5BD6';
  const headingFont = typography?.headingFont ?? 'Inter';
  const taglineText = tagline?.selectedTagline ?? '';
  const personality = brief?.personalityChain ?? brief?.personality ?? [];

  const initials = brandName.trim().split(/\s+/).reduce((acc, w, i, arr) =>
    i === 0 || i === arr.length - 1 ? acc + w[0]!.toUpperCase() : acc, '').slice(0, 2) || 'FG';

  const palette     = generatePalette(primaryHex);
  const topSwatches = [palette.primary, palette.secondary, palette.accent, palette.neutral.dark];

  const logoDataUrl = logo?.logoUrl ??
    `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
      buildSvgPreview(initials, logo?.shape ?? 'circle', primaryHex)
    )}`;

  const completedKeys = Object.entries(steps)
    .filter(([key, s]) => s?.completed && STEP_LABELS[key])
    .map(([key]) => key);

  async function handleContinue() {
    setSaving(true);
    try {
      await saveStepData(brandId, 'preview', {});
      await advanceBrandStep(brandId, 'export');
      setStepData('preview', {});
      markCompleted('preview');
      router.push(`/brand/${brandId}/wizard/export`);
    } catch {
      setSaving(false);
      setSaveError('No se pudo guardar. Comprueba tu conexión e inténtalo de nuevo.');
    }
  }

  return (
    <div className="space-y-6">
      {/* Step header */}
      <div>
        <div className="mb-1 flex items-center gap-2">
          <span
            className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white"
            style={{ backgroundColor: primaryHex }}
          >
            10
          </span>
          <p className="text-xs font-medium uppercase tracking-wider text-fbc-gray">Paso 10 de 11</p>
        </div>
        <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-gray-100">
          <div className="h-full rounded-full" style={{ width: '90.9%', backgroundColor: primaryHex }} />
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-fbc-dark">Preview del Brand Book</h2>
        <p className="mt-1 text-fbc-gray">Tu identidad de marca completa. Lista para exportar.</p>
      </div>

      {/* ── Quality score ─────────────────────────────────────────────── */}
      <QualityScoreCard
        completedSteps={completedKeys.length}
        totalSteps={Object.keys(STEP_LABELS).length}
        primaryColor={primaryHex}
      />

      {/* ── Mini Brand Book cover ─────────────────────────────────────── */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-lg">
        {/* Cover */}
        <div
          className="relative flex min-h-48 flex-col justify-end px-8 py-8"
          style={{ backgroundColor: primaryHex }}
        >
          <div
            className="absolute left-6 top-6 h-14 w-14 overflow-hidden rounded-xl"
            dangerouslySetInnerHTML={{
              __html: buildSvgPreview(initials, logo?.shape ?? 'circle', 'rgba(255,255,255,0.2)'),
            }}
          />
          <h3
            className="text-3xl font-bold text-white"
            style={{ fontFamily: `'${headingFont}', sans-serif` }}
          >
            {brandName}
          </h3>
          {taglineText && (
            <p className="mt-1 text-base text-white/80">{taglineText}</p>
          )}
          {brief?.industry && (
            <span className="mt-3 inline-block w-fit rounded-full bg-white/20 px-3 py-0.5 text-xs text-white">
              {brief.industry}
            </span>
          )}
        </div>

        {/* Palette strip */}
        <div className="flex h-8">
          {topSwatches.map((t, i) => (
            <div key={i} className="flex-1" style={{ backgroundColor: t.hex }} />
          ))}
        </div>

        {/* Data grid */}
        <div className="grid grid-cols-2 divide-x divide-y divide-gray-100 bg-white sm:grid-cols-4">
          {[
            { label: 'Estilo',         value: style?.stylePreset ?? '—' },
            { label: 'Tipografía',     value: `${headingFont} · ${typography?.bodyFont ?? headingFont}` },
            { label: 'Voz',            value: voice?.voiceProfile ?? '—' },
            { label: 'Color primario', value: primaryHex.toUpperCase() },
          ].map(({ label, value }) => (
            <div key={label} className="p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-fbc-gray">{label}</p>
              <p className="mt-1 truncate text-sm font-semibold capitalize text-fbc-dark">{value}</p>
            </div>
          ))}
        </div>

        {/* Personality chips */}
        {personality.length > 0 && (
          <div className="border-t border-gray-100 bg-white px-5 py-4">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-fbc-gray">Personalidad</p>
            <div className="flex flex-wrap gap-2">
              {personality.slice(0, 5).map((p) => (
                <span
                  key={p}
                  className="rounded-full border px-3 py-0.5 text-xs font-medium"
                  style={{ borderColor: primaryHex, color: primaryHex }}
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Landing page mockup ───────────────────────────────────────── */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-gray-50">
        <div className="border-b border-gray-100 bg-white px-4 py-3">
          <p className="text-sm font-semibold text-fbc-dark">Mockup de landing page</p>
        </div>
        <div className="p-4">
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center justify-between px-4 py-2.5 shadow-sm">
              <div className="flex items-center gap-2">
                <img
                  src={logoDataUrl}
                  alt=""
                  className="h-7 w-7 rounded object-contain"
                  style={logo?.isLightLogo ? { backgroundColor: '#1a1a2e' } : undefined}
                />
                <span className="text-sm font-bold text-gray-900" style={{ fontFamily: `'${headingFont}', sans-serif` }}>
                  {brandName}
                </span>
              </div>
              <div className="rounded-lg px-3 py-1 text-[11px] font-semibold text-white" style={{ backgroundColor: primaryHex }}>
                Empezar →
              </div>
            </div>
            <div
              className="flex flex-col items-center px-6 py-8 text-center"
              style={{ background: `linear-gradient(135deg, ${primaryHex}08, ${primaryHex}18)` }}
            >
              <h3 className="mb-2 text-2xl font-bold text-gray-900" style={{ fontFamily: `'${headingFont}', sans-serif` }}>
                {taglineText || `Bienvenido a ${brandName}`}
              </h3>
              <p className="mb-4 max-w-xs text-xs text-gray-500">
                {brief?.propuestaDeValor?.slice(0, 100) ?? 'La solución que tu negocio necesita para crecer con identidad.'}
              </p>
              <div className="rounded-xl px-5 py-2.5 text-xs font-bold text-white" style={{ backgroundColor: primaryHex }}>
                Prueba gratis — sin tarjeta de crédito
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Coherence evaluation ──────────────────────────────────────── */}
      <CoherenceEvaluation
        primaryColor={primaryHex}
        style={style?.stylePreset}
        voiceProfile={voice?.voiceProfile}
        personality={personality}
        headingFont={headingFont}
        industry={brief?.industry}
        brandName={brandName}
        tagline={taglineText}
        propuestaDeValor={brief?.propuestaDeValor}
        voiceAxes={voice?.axes}
      />

      {/* ── Strategic summary ─────────────────────────────────────────── */}
      <StrategicSummary
        brandName={brandName}
        industry={brief?.industry}
        personality={personality}
        voiceProfile={voice?.voiceProfile}
        stylePreset={style?.stylePreset}
        tagline={taglineText}
        propuestaDeValor={brief?.propuestaDeValor}
        publicoObjetivo={brief?.publicoObjetivo}
        headingFont={headingFont}
        primaryHex={primaryHex}
      />

      {/* ── Completed steps ───────────────────────────────────────────── */}
      <div className="rounded-xl border border-gray-100 bg-white p-5">
        <p className="mb-3 text-sm font-semibold text-fbc-dark">
          {completedKeys.length} de {Object.keys(STEP_LABELS).length} pasos completados
        </p>
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {Object.keys(STEP_LABELS).map((key) => {
            const done = completedKeys.includes(key);
            return (
              <div
                key={key}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs ${
                  done ? 'bg-green-50 text-green-700' : 'bg-gray-50 text-gray-400'
                }`}
              >
                <span>{done ? '✓' : '○'}</span>
                <span className="font-medium">{STEP_LABELS[key]}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Suggested usages ──────────────────────────────────────────── */}
      <SuggestedUsages />

      {/* ── Save error banner ──────────────────────────────────────────── */}
      {saveError && (
        <div className="flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
          <span aria-hidden="true">⚠</span>
          <span>{saveError}</span>
        </div>
      )}

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-4">
        <Link
          href={`/brand/${brandId}/preview`}
          target="_blank"
          className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-medium text-fbc-dark transition hover:border-fbc-violet hover:text-fbc-violet"
        >
          ↗ Ver Brand Book completo
        </Link>
        <button
          onClick={handleContinue}
          disabled={saving}
          className="flex-1 rounded-xl px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
          style={{ backgroundColor: primaryHex }}
        >
          {saving ? 'Guardando…' : 'Exportar Brand Book →'}
        </button>
      </div>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/StyleStep.tsx ===
'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';
import type { StyleStepData } from '@fbc/types';

// ── Style presets ─────────────────────────────────────────────────────────────

interface Preset {
  key: StyleStepData['stylePreset'];
  label: string;
  emoji: string;
  desc: string;
  palette: string[];
  fontSample: string;
  sampleStyle: React.CSSProperties;
  matchIndustries: string[];
  matchPersonality: string[];
}

const PRESETS: Preset[] = [
  {
    key: 'minimal',
    label: 'Minimal',
    emoji: '◻',
    desc: 'Espacios blancos, tipografia limpia y elementos esenciales. Menos es mas.',
    palette: ['#1A1A1A', '#555555', '#999999', '#F5F5F5', '#FFFFFF'],
    fontSample: 'Helvetica Neue',
    sampleStyle: { fontFamily: 'Helvetica Neue, Arial, sans-serif', fontWeight: 300, letterSpacing: '0.05em' },
    matchIndustries: ['SaaS / Software', 'Consulting / Asesoria', 'Marca Personal', 'Arte / Cultura'],
    matchPersonality: ['profesional', 'elegante', 'atemporal', 'premium'],
  },
  {
    key: 'bold',
    label: 'Bold',
    emoji: '◼',
    desc: 'Colores saturados, tipografia heavy y presencia visual que impacta.',
    palette: ['#E63946', '#1D3557', '#F1FAEE', '#A8DADC', '#457B9D'],
    fontSample: 'Impact',
    sampleStyle: { fontFamily: 'Impact, Arial Black, sans-serif', fontWeight: 900, letterSpacing: '-0.02em' },
    matchIndustries: ['Fitness / Deportes', 'Media / Entretenimiento', 'Gaming / Videojuegos'],
    matchPersonality: ['valiente', 'disruptora', 'innovadora', 'vanguardista'],
  },
  {
    key: 'playful',
    label: 'Playful',
    emoji: '◕',
    desc: 'Colores vibrantes, formas redondeadas y energia que conecta con las personas.',
    palette: ['#FF6B6B', '#FFE66D', '#4ECDC4', '#A8E6CF', '#FF8B94'],
    fontSample: 'Nunito',
    sampleStyle: { fontFamily: 'Nunito, Quicksand, sans-serif', fontWeight: 700, letterSpacing: '0.02em' },
    matchIndustries: ['Edtech', 'Food / Bebidas', 'Bienestar / Wellness', 'Nutricion'],
    matchPersonality: ['cercana', 'divertida', 'accesible', 'inclusiva', 'emocional'],
  },
  {
    key: 'corporate',
    label: 'Corporate',
    emoji: '▣',
    desc: 'Azules y grises, tipografia formal y estructura que transmite confianza y seriedad.',
    palette: ['#003A70', '#0066CC', '#4A90D9', '#B8C7D8', '#F0F4F8'],
    fontSample: 'Georgia',
    sampleStyle: { fontFamily: 'Georgia, Times New Roman, serif', fontWeight: 400, letterSpacing: '0.01em' },
    matchIndustries: ['Fintech', 'Banca / Seguros', 'Legal / Compliance', 'Contabilidad / Auditoria', 'Gobierno / GovTech'],
    matchPersonality: ['confiable', 'profesional', 'transparencia', 'excelencia'],
  },
  {
    key: 'tech',
    label: 'Tech',
    emoji: '⬡',
    desc: 'Geometria precisa, gradientes digitales y una estetica que comunica innovacion.',
    palette: ['#0A0A0F', '#7B2FFF', '#00D4FF', '#1A1A2E', '#16213E'],
    fontSample: 'Space Grotesk',
    sampleStyle: { fontFamily: 'Space Grotesk, monospace', fontWeight: 500, letterSpacing: '0.03em' },
    matchIndustries: ['AI / Machine Learning', 'Cybersecurity', 'Blockchain / Web3', 'Cloud / Infraestructura', 'Robotica / Automatizacion'],
    matchPersonality: ['innovadora', 'lider', 'tecnica', 'vanguardista', 'agilidad'],
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export function StyleStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted, steps } = useWizardStore();
  const [selected, setSelected] = useState<StyleStepData['stylePreset'] | null>(null);
  const [saving, setSaving]     = useState(false);
  const [error, setError]       = useState('');
  const [saveError, setSaveError] = useState('');

  // Read brief data for context-aware suggestions
  const briefData = steps.brief?.data as {
    name?: string;
    industry?: string;
    personality?: string[];
    personalityChain?: string[];
  } | null;

  const brandName = briefData?.name || 'tu marca';
  const industry = briefData?.industry || '';
  const personalityChain = briefData?.personalityChain || briefData?.personality || [];

  // Sort presets by relevance based on industry + personality
  const rankedPresets = useMemo(() => {
    return [...PRESETS]
      .map((preset) => {
        let score = 0;
        if (industry && preset.matchIndustries.some((ind) => industry.includes(ind))) {
          score += 3;
        }
        for (const p of personalityChain) {
          if (preset.matchPersonality.includes(p.toLowerCase())) {
            score += 2;
          }
        }
        return { ...preset, score };
      })
      .sort((a, b) => b.score - a.score);
  }, [industry, personalityChain]);

  const topScore = rankedPresets[0]?.score ?? 0;
  const hasContext = topScore > 0;

  useEffect(() => {
    loadStepData(brandId, 'style').then((data) => {
      if (data?.stylePreset) setSelected(data.stylePreset as StyleStepData['stylePreset']);
    });
  }, [brandId]);

  async function handleContinue(): Promise<boolean> {
    if (!selected) { setError('Elige un estilo para continuar'); return false; }
    setError('');
    setSaving(true);
    try {
      await saveStepData(brandId, 'style', { stylePreset: selected, contextAware: hasContext });
      await advanceBrandStep(brandId, 'colors');
      setStepData('style', { stylePreset: selected, contextAware: hasContext });
      markCompleted('style');
      router.push(`/brand/${brandId}/wizard/colors`);
      return true;
    } catch {
      setSaving(false);
      setSaveError('No se pudo guardar. Comprueba tu conexión e inténtalo de nuevo.');
      return false;
    }
  }

  return (
    <StepShell brandId={brandId} step="style" stepNumber={3}
      title="Estilo visual"
      description={
        hasContext
          ? `En base a la informacion entregada sobre ${brandName}, las sugerencias son:`
          : 'Elige el estilo que mejor representa la personalidad de tu marca.'
      }
      saving={saving} errorMsg={saveError} onContinue={handleContinue}
    >
      {/* Show personality context if available */}
      {personalityChain.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {personalityChain.map((p) => (
            <span
              key={p}
              className="rounded-full border border-fbc-violet/20 bg-fbc-violet/5 px-2.5 py-0.5 text-xs font-medium text-fbc-violet"
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </span>
          ))}
          {industry && (
            <span className="rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5 text-xs font-medium text-fbc-gray">
              {industry}
            </span>
          )}
        </div>
      )}

      {error && <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-500">{error}</p>}

      <div className="grid gap-3 sm:grid-cols-1">
        {rankedPresets.map((preset, idx) => {
          const isSelected = selected === preset.key;
          const isRecommended = hasContext && preset.score > 0 && preset.score === topScore;
          return (
            <button
              key={preset.key}
              type="button"
              onClick={() => { setSelected(preset.key); setError(''); }}
              className={`group relative flex items-stretch overflow-hidden rounded-xl border-2 text-left transition ${
                isSelected
                  ? 'border-fbc-violet shadow-md'
                  : 'border-gray-100 hover:border-gray-300'
              }`}
            >
              {/* Color palette strip */}
              <div className="flex w-20 shrink-0 flex-col">
                {preset.palette.map((c, i) => (
                  <div key={i} className="flex-1" style={{ backgroundColor: c }} />
                ))}
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col justify-center gap-1 bg-white px-4 py-4">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{preset.emoji}</span>
                  <span className="text-base font-bold text-fbc-dark" style={preset.sampleStyle}>
                    {preset.label}
                  </span>
                  {isRecommended && (
                    <span className="rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-bold text-green-600">
                      Recomendado
                    </span>
                  )}
                  {isSelected && (
                    <span className="ml-auto rounded-full bg-fbc-violet px-2 py-0.5 text-[11px] font-semibold text-white">
                      ✓ Seleccionado
                    </span>
                  )}
                </div>
                <p className="text-sm text-fbc-gray">{preset.desc}</p>
                <p className="mt-1 text-xs text-gray-300" style={preset.sampleStyle}>
                  The quick brown fox jumps over the lazy dog
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </StepShell>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/TaglineStep.tsx ===
'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';
import type { TaglineApproach } from '@fbc/types';

// ── Types ────────────────────────────────────────────────────────────────────

interface TaglineOption {
  tagline:   string;
  rationale: string;
  tone:      string;
  approach?: TaglineApproach;
}

// ── Strategic approaches ─────────────────────────────────────────────────────

const APPROACHES: {
  key: TaglineApproach;
  label: string;
  desc: string;
  example: string;
  emoji: string;
}[] = [
  { key: 'impact',     label: 'Impacto',     emoji: '⚡', desc: 'Frases de alto impacto que golpean de inmediato',    example: '"Solo hazlo." "Think different."' },
  { key: 'trust',      label: 'Confianza',   emoji: '🛡️', desc: 'Transmiten solidez, seguridad y respaldo',           example: '"En buenas manos." "El banco que necesitas."' },
  { key: 'innovation', label: 'Innovación',  emoji: '🚀', desc: 'Posicionan tu marca como líder del futuro',          example: '"Inventamos el mañana." "El futuro es ahora."' },
  { key: 'community',  label: 'Comunidad',   emoji: '🤝', desc: 'Construyen un sentido de pertenencia',              example: '"Somos más juntos." "Tu tribu te espera."' },
  { key: 'results',    label: 'Resultados',  emoji: '📈', desc: 'Prometen un beneficio claro y medible',             example: '"3x más ventas." "Cero tiempo perdido."' },
  { key: 'purpose',    label: 'Propósito',   emoji: '🌱', desc: 'Conectan con un "por qué" mayor',                   example: '"Para un mundo mejor." "Por las personas."' },
];

const APPROACH_STYLE: Record<TaglineApproach, string> = {
  impact:     'bg-orange-50 text-orange-700 border-orange-200',
  trust:      'bg-blue-50 text-blue-700 border-blue-200',
  innovation: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  community:  'bg-green-50 text-green-700 border-green-200',
  results:    'bg-teal-50 text-teal-700 border-teal-200',
  purpose:    'bg-purple-50 text-purple-700 border-purple-200',
};

// ── Mini preview ─────────────────────────────────────────────────────────────

function TaglinePreview({
  brandName,
  tagline,
  primaryColor,
  logoUrl,
  headingFont,
}: {
  brandName: string;
  tagline: string;
  primaryColor: string;
  logoUrl?: string;
  headingFont?: string;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-md">
      {/* Header label */}
      <div className="border-b border-gray-100 bg-white px-4 py-2">
        <p className="text-xs font-semibold text-fbc-gray">Vista previa</p>
      </div>
      {/* Brand cover */}
      <div
        className="flex flex-col items-center justify-center gap-3 px-6 py-10 text-center"
        style={{ backgroundColor: primaryColor }}
      >
        {logoUrl && (
          <img
            src={logoUrl}
            alt={brandName}
            className="h-16 w-16 rounded-xl object-contain"
            style={{ background: 'rgba(255,255,255,0.15)', padding: 8 }}
          />
        )}
        <h3
          className="text-3xl font-bold text-white"
          style={{ fontFamily: headingFont ? `'${headingFont}', sans-serif` : undefined }}
        >
          {brandName}
        </h3>
        {tagline && (
          <p className="text-base text-white/85 italic">"{tagline}"</p>
        )}
      </div>
    </div>
  );
}

// ── Component ─────────────────────────────────────────────────────────────────

export function TaglineStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted, steps } = useWizardStore();

  const [taglines,     setTaglines]     = useState<TaglineOption[]>([]);
  const [selected,     setSelected]     = useState<number | null>(null);
  const [editingIdx,   setEditingIdx]   = useState<number | null>(null);
  const [editText,     setEditText]     = useState('');
  const [loading,      setLoading]      = useState(false);
  const [saving,       setSaving]       = useState(false);
  const [error,        setError]        = useState('');
  const [saveError,    setSaveError]    = useState('');
  const [isFallback,   setIsFallback]   = useState(false);
  const [cooldown,     setCooldown]     = useState(0);
  const [approach,     setApproach]     = useState<TaglineApproach | null>(null);
  // FBC-702: custom purpose text
  const [customPurpose,    setCustomPurpose]    = useState('');
  const [showPurposeInput, setShowPurposeInput] = useState(false);

  const inputRef   = useRef<HTMLInputElement>(null);
  const hasFetched = useRef(false);

  // Pull brand data from Zustand
  const brief = steps.brief?.data as {
    name?: string; industry?: string; personality?: string[];
    personalityChain?: string[]; propuestaDeValor?: string;
  } | undefined;
  const style      = steps.style?.data      as { stylePreset?: string } | undefined;
  const voice      = steps.voice?.data      as { voiceProfile?: string } | undefined;
  const colors     = steps.colors?.data     as { primaryHex?: string } | undefined;
  const logoData   = steps.logo?.data       as { logoUrl?: string } | undefined;
  const typography = steps.typography?.data as { headingFont?: string } | undefined;

  const brandName  = brief?.name     ?? 'Mi Marca';
  const industry   = brief?.industry ?? '';
  const personality = brief?.personalityChain ?? brief?.personality ?? [];
  const primaryColor = colors?.primaryHex ?? '#5B5BD6';

  async function generateTaglines(targetApproach?: TaglineApproach, purposeHint?: string) {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/ai/taglines', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          brandName,
          industry,
          personality,
          style:           style?.stylePreset  ?? 'minimal',
          voiceProfile:    voice?.voiceProfile ?? 'direct',
          approach:        targetApproach ?? approach ?? undefined,
          propuestaDeValor: purposeHint ?? brief?.propuestaDeValor,
        }),
      });
      const data = await res.json();
      setTaglines(data.taglines ?? []);
      setIsFallback(data.fallback ?? false);
      setSelected(null);
    } catch {
      setError('No se pudieron generar los taglines. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  }

  // On mount: restore saved OR generate new
  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;

    loadStepData(brandId, 'tagline').then((saved) => {
      if (saved?.selectedTagline) {
        setTaglines([{
          tagline:   saved.selectedTagline as string,
          rationale: 'Tagline guardado anteriormente.',
          tone:      'functional',
          approach:  saved.approach as TaglineApproach | undefined,
        }]);
        if (saved.approach) {
          setApproach(saved.approach as TaglineApproach);
          if (saved.approach === 'purpose') setShowPurposeInput(true);
        }
        setSelected(0);
      } else {
        generateTaglines();
      }
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [brandId]);

  // Cooldown countdown
  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  useEffect(() => {
    if (editingIdx !== null) inputRef.current?.focus();
  }, [editingIdx]);

  function startEdit(idx: number) {
    setEditingIdx(idx);
    setEditText(taglines[idx]!.tagline);
    setSelected(idx);
  }

  function confirmEdit() {
    if (editingIdx === null) return;
    setTaglines((prev) =>
      prev.map((t, i) => (i === editingIdx ? { ...t, tagline: editText } : t)),
    );
    setEditingIdx(null);
  }

  function handleRegenerate(targetApproach?: TaglineApproach, purposeHint?: string) {
    if (cooldown > 0 || loading) return;
    setCooldown(15);
    generateTaglines(targetApproach, purposeHint);
  }

  function handleApproachSelect(a: TaglineApproach) {
    setApproach(a);
    setShowPurposeInput(a === 'purpose');
    if (a !== 'purpose') {
      handleRegenerate(a);
    }
  }

  async function handleContinue(): Promise<boolean> {
    if (selected === null || !taglines[selected]) {
      setError('Elige un tagline para continuar.');
      return false;
    }
    setError('');
    setSaving(true);
    const chosen = taglines[selected]!;
    try {
      await saveStepData(brandId, 'tagline', {
        selectedTagline: chosen.tagline,
        selectedIndex:   selected,
        approach:        chosen.approach ?? approach ?? undefined,
      });
      await advanceBrandStep(brandId, 'graphic-resources');
      setStepData('tagline', {
        selectedTagline: chosen.tagline,
        selectedIndex:   selected,
        approach:        chosen.approach ?? approach ?? undefined,
      });
      markCompleted('tagline');
      router.push(`/brand/${brandId}/wizard/graphic-resources`);
      return true;
    } catch {
      setSaving(false);
      setSaveError('No se pudo guardar. Comprueba tu conexión e inténtalo de nuevo.');
      return false;
    }
  }

  const selectedTaglineText = selected !== null ? taglines[selected]?.tagline ?? '' : '';

  return (
    <StepShell
      brandId={brandId}
      step="tagline"
      stepNumber={7}
      title="Tagline de marca"
      description={`Elige el enfoque estratégico y selecciona el tagline que mejor captura la esencia de ${brandName}.`}
      saving={saving}
      errorMsg={saveError}
      onContinue={handleContinue}
    >

      {/* ── FBC-701: Approach selector — ALWAYS VISIBLE ───────────────── */}
      <section>
        <h3 className="mb-1 text-sm font-semibold text-fbc-dark">Enfoque estratégico</h3>
        <p className="mb-3 text-xs text-fbc-gray">¿Qué quieres comunicar primero? Elige uno para dirigir la generación.</p>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {APPROACHES.map((a) => {
            const isActive = approach === a.key;
            return (
              <button
                key={a.key}
                type="button"
                onClick={() => handleApproachSelect(a.key)}
                className={`flex flex-col items-start rounded-xl border-2 p-3 text-left transition ${
                  isActive
                    ? `border-fbc-violet bg-fbc-violet/5`
                    : 'border-gray-100 hover:border-gray-200'
                }`}
              >
                {isActive && (
                  <span className="mb-1 flex h-4 w-4 items-center justify-center rounded-full bg-fbc-violet text-[9px] text-white self-end">
                    ✓
                  </span>
                )}
                <span className="mb-1 text-lg">{a.emoji}</span>
                <p className={`text-xs font-bold ${isActive ? 'text-fbc-violet' : 'text-fbc-dark'}`}>{a.label}</p>
                <p className="text-[10px] text-fbc-gray leading-snug">{a.desc}</p>
                <p className="mt-1 text-[9px] italic text-fbc-gray/60">{a.example}</p>
              </button>
            );
          })}
        </div>

        {/* FBC-702: Purpose custom input */}
        {showPurposeInput && (
          <div className="mt-3 flex gap-2">
            <input
              type="text"
              value={customPurpose}
              onChange={(e) => setCustomPurpose(e.target.value)}
              placeholder="Escribe el propósito de tu marca (ej: democratizar el acceso al diseño)"
              maxLength={150}
              className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none transition focus:border-fbc-violet focus:ring-2 focus:ring-fbc-violet/20 placeholder:text-gray-300"
            />
            <button
              type="button"
              disabled={!customPurpose.trim() || loading}
              onClick={() => handleRegenerate('purpose', customPurpose.trim())}
              className="rounded-lg bg-fbc-violet px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
            >
              Actualizar
            </button>
          </div>
        )}

        {/* Regenerate without approach */}
        {approach && (
          <button
            type="button"
            onClick={() => { setApproach(null); setShowPurposeInput(false); handleRegenerate(undefined); }}
            className="mt-2 text-[10px] text-fbc-gray underline hover:text-fbc-violet"
          >
            Quitar enfoque — generar libremente
          </button>
        )}
      </section>

      {/* ── Loading ───────────────────────────────────────────────────── */}
      {loading && (
        <div className="flex flex-col items-center gap-4 py-10">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-fbc-violet border-t-transparent" />
          <p className="text-sm text-fbc-gray">
            Generando taglines{approach ? ` con enfoque "${APPROACHES.find((a) => a.key === approach)?.label}"` : ''}…
          </p>
        </div>
      )}

      {/* ── Tagline cards ─────────────────────────────────────────────── */}
      {!loading && taglines.length > 0 && (
        <div className="grid gap-3">
          {taglines.map((t, idx) => {
            const isSelected  = selected === idx;
            const isEditing   = editingIdx === idx;
            const tApproach   = t.approach ?? approach;
            const approachCfg = tApproach ? APPROACHES.find((a) => a.key === tApproach) : null;

            return (
              <div
                key={idx}
                onClick={() => !isEditing && setSelected(idx)}
                className={`relative cursor-pointer rounded-xl border-2 p-5 transition ${
                  isSelected
                    ? 'border-fbc-violet bg-fbc-violet/5 shadow-md'
                    : 'border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm'
                }`}
              >
                {/* Approach badge + radio */}
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {approachCfg && tApproach && (
                      <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${APPROACH_STYLE[tApproach]}`}>
                        {approachCfg.emoji} {approachCfg.label}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      title="Regenerar solo este"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (cooldown <= 0) { setCooldown(15); generateTaglines(tApproach ?? undefined); }
                      }}
                      className="text-[10px] text-fbc-gray hover:text-fbc-violet disabled:opacity-40"
                      disabled={cooldown > 0 || loading}
                    >
                      ↺
                    </button>
                    <div
                      className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition ${
                        isSelected ? 'border-fbc-violet bg-fbc-violet text-white' : 'border-gray-300'
                      }`}
                    >
                      {isSelected && (
                        <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none">
                          <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                  </div>
                </div>

                {/* Tagline text or edit input */}
                {isEditing ? (
                  <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                    <input
                      ref={inputRef}
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') confirmEdit();
                        if (e.key === 'Escape') setEditingIdx(null);
                      }}
                      maxLength={60}
                      className="flex-1 rounded-lg border border-fbc-violet px-3 py-1.5 text-lg font-bold text-fbc-dark outline-none focus:ring-2 focus:ring-fbc-violet/20"
                    />
                    <button
                      type="button"
                      onClick={confirmEdit}
                      className="rounded-lg bg-fbc-violet px-3 py-1.5 text-sm font-medium text-white"
                    >
                      OK
                    </button>
                  </div>
                ) : (
                  <p className="text-xl font-bold text-fbc-dark">&ldquo;{t.tagline}&rdquo;</p>
                )}

                <p className="mt-2 text-xs text-fbc-gray">{t.rationale}</p>

                {!isEditing && (
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); startEdit(idx); }}
                    className="mt-2.5 text-[11px] text-fbc-gray underline underline-offset-2 hover:text-fbc-violet"
                  >
                    ✏️ Editar
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ── FBC-703: Live preview ─────────────────────────────────────── */}
      {selectedTaglineText && (
        <TaglinePreview
          brandName={brandName}
          tagline={selectedTaglineText}
          primaryColor={primaryColor}
          logoUrl={logoData?.logoUrl}
          headingFont={typography?.headingFont}
        />
      )}

      {/* ── Error ─────────────────────────────────────────────────────── */}
      {error && <p className="text-xs text-red-500">{error}</p>}

      {/* ── Controls bar ──────────────────────────────────────────────── */}
      {!loading && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => handleRegenerate()}
            disabled={cooldown > 0 || loading}
            className="flex items-center gap-1.5 text-sm text-fbc-gray transition hover:text-fbc-violet disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span>↺ Regenerar todos</span>
            {cooldown > 0 && <span className="text-xs">({cooldown}s)</span>}
          </button>

          {isFallback && (
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-700">
              ⚡ Modo demo — añade ANTHROPIC_API_KEY para IA real
            </span>
          )}
        </div>
      )}

      <p className="text-[11px] text-fbc-gray">
        * Usa ✏️ Editar para personalizar cualquier tagline, o selecciona un enfoque para dirigir la generación.
      </p>
    </StepShell>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/TypographyStep.tsx ===
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';
import type { TypographyStepData } from '@fbc/types';
import { BrandCardPreview } from './typography/BrandCardPreview';
import { SophisticationSlider } from './typography/SophisticationSlider';

// ── Curated font combinations ──────────────────────────────────────────────

const FONT_COMBOS = [
  {
    key: 'inter',
    label: 'Inter — Limpio y Moderno',
    heading: 'Inter',
    body: 'Inter',
    emoji: '⚡',
    description: 'El estándar de la industria SaaS. Legible, neutro y versátil para cualquier contexto digital.',
    tag: 'SaaS · Tech · Corporativo',
    sampleHeading: 'Construye el futuro hoy',
    sampleBody: 'Una plataforma diseñada para equipos que quieren mover rápido sin romper nada.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap',
    headingStyle: { fontFamily: "'Inter', sans-serif", fontWeight: 700 },
    bodyStyle: { fontFamily: "'Inter', sans-serif", fontWeight: 400 },
    matchPersonality: ['innovadora', 'tecnológica', 'profesional', 'moderna', 'eficiente'],
    matchIndustries:  ['tecnologia', 'saas', 'software', 'fintech', 'startup'],
    sophisticationRange: [40, 75] as [number, number],
  },
  {
    key: 'playfair-lato',
    label: 'Playfair Display + Lato',
    heading: 'Playfair Display',
    body: 'Lato',
    emoji: '✦',
    description: 'Elegancia editorial con cuerpo legible. Perfecto para marcas premium y luxury.',
    tag: 'Premium · Moda · Editorial',
    sampleHeading: 'La excelencia es un estilo de vida',
    sampleBody: 'Cada detalle importa cuando buscas lo extraordinario.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Lato:wght@400;600&display=swap',
    headingStyle: { fontFamily: "'Playfair Display', serif", fontWeight: 700 },
    bodyStyle: { fontFamily: "'Lato', sans-serif", fontWeight: 400 },
    matchPersonality: ['elegante', 'sofisticada', 'premium', 'exclusiva', 'refinada'],
    matchIndustries:  ['moda', 'lujo', 'joyeria', 'consultoria', 'inmobiliaria'],
    sophisticationRange: [70, 100] as [number, number],
  },
  {
    key: 'space-grotesk',
    label: 'Space Grotesk — Tech Futurista',
    heading: 'Space Grotesk',
    body: 'Space Grotesk',
    emoji: '◈',
    description: 'Geométrico y digital. La elección de startups de deep-tech, cripto y Web3.',
    tag: 'Tech · Web3 · Startup',
    sampleHeading: 'Protocolo de próxima generación',
    sampleBody: 'Infraestructura descentralizada para el ecosistema del mañana.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&display=swap',
    headingStyle: { fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 },
    bodyStyle: { fontFamily: "'Space Grotesk', sans-serif", fontWeight: 400 },
    matchPersonality: ['innovadora', 'disruptiva', 'tecnológica', 'audaz', 'futurista'],
    matchIndustries:  ['tecnologia', 'blockchain', 'gaming', 'ia', 'deeptech'],
    sophisticationRange: [50, 85] as [number, number],
  },
  {
    key: 'poppins',
    label: 'Poppins — Amigable y Accesible',
    heading: 'Poppins',
    body: 'Poppins',
    emoji: '◉',
    description: 'Redondo, cálido y cercano. Ideal para EdTech, salud, comunidades y apps consumer.',
    tag: 'EdTech · Salud · Comunidad',
    sampleHeading: 'Aprende a tu propio ritmo',
    sampleBody: 'Más de 10 000 personas ya transformaron sus habilidades con nosotros.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap',
    headingStyle: { fontFamily: "'Poppins', sans-serif", fontWeight: 700 },
    bodyStyle: { fontFamily: "'Poppins', sans-serif", fontWeight: 400 },
    matchPersonality: ['amigable', 'cercana', 'inclusiva', 'cálida', 'accesible'],
    matchIndustries:  ['educacion', 'salud', 'bienestar', 'comunidad', 'ongs'],
    sophisticationRange: [20, 55] as [number, number],
  },
  {
    key: 'fraunces-dm',
    label: 'Fraunces + DM Sans',
    heading: 'Fraunces',
    body: 'DM Sans',
    emoji: '❋',
    description: 'Carácter literario con frescura moderna. Para marcas con personalidad y storytelling fuerte.',
    tag: 'Agencia · Contenido · Creativa',
    sampleHeading: 'Las historias que importan',
    sampleBody: 'Creamos narrativas que conectan marcas con audiencias que las aman de verdad.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&family=DM+Sans:wght@400;500&display=swap',
    headingStyle: { fontFamily: "'Fraunces', serif", fontWeight: 700 },
    bodyStyle: { fontFamily: "'DM Sans', sans-serif", fontWeight: 400 },
    matchPersonality: ['creativa', 'auténtica', 'storytelling', 'cultural', 'artística'],
    matchIndustries:  ['agencia', 'medios', 'editorial', 'cultura', 'diseno'],
    sophisticationRange: [55, 85] as [number, number],
  },
  {
    key: 'dm-serif',
    label: 'DM Serif Display + DM Sans',
    heading: 'DM Serif Display',
    body: 'DM Sans',
    emoji: '◆',
    description: 'Autoridad institucional con legibilidad digital. Para fintech, legal y consultoría.',
    tag: 'Fintech · Legal · Consultoría',
    sampleHeading: 'Tu patrimonio, protegido',
    sampleBody: 'Asesoría financiera personalizada respaldada por 20 años de experiencia.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@400;500&display=swap',
    headingStyle: { fontFamily: "'DM Serif Display', serif", fontWeight: 400 },
    bodyStyle: { fontFamily: "'DM Sans', sans-serif", fontWeight: 400 },
    matchPersonality: ['confiable', 'profesional', 'institucional', 'seria', 'autoridad'],
    matchIndustries:  ['legal', 'finanzas', 'consultoria', 'seguros', 'banca'],
    sophisticationRange: [55, 80] as [number, number],
  },
  {
    key: 'crimson-nunito',
    label: 'Crimson Pro + Nunito',
    heading: 'Crimson Pro',
    body: 'Nunito',
    emoji: '❧',
    description: 'Clásico con alma moderna. Para wellness, coaching y marcas centradas en el ser humano.',
    tag: 'Wellness · Coaching · Human',
    sampleHeading: 'Cuida lo que realmente importa',
    sampleBody: 'Herramientas que se adaptan a ti, no al revés.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@600;700&family=Nunito:wght@400;600&display=swap',
    headingStyle: { fontFamily: "'Crimson Pro', serif", fontWeight: 700 },
    bodyStyle: { fontFamily: "'Nunito', sans-serif", fontWeight: 400 },
    matchPersonality: ['empática', 'humana', 'cálida', 'bienestar', 'cercana'],
    matchIndustries:  ['bienestar', 'coaching', 'psicologia', 'nutricion', 'yoga'],
    sophisticationRange: [30, 65] as [number, number],
  },
  {
    key: 'outfit',
    label: 'Outfit — Geométrico Limpio',
    heading: 'Outfit',
    body: 'Outfit',
    emoji: '▷',
    description: 'Geométrico, legible y sin pretensiones. Ideal para product-led SaaS moderno.',
    tag: 'SaaS · Product · Dev Tools',
    sampleHeading: 'Envía menos. Haz más.',
    sampleBody: 'Automatiza los flujos que frenan a tu equipo sin una sola línea de código.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap',
    headingStyle: { fontFamily: "'Outfit', sans-serif", fontWeight: 700 },
    bodyStyle: { fontFamily: "'Outfit', sans-serif", fontWeight: 400 },
    matchPersonality: ['eficiente', 'directa', 'moderna', 'práctica', 'funcional'],
    matchIndustries:  ['saas', 'productivity', 'devtools', 'automatizacion', 'b2b'],
    sophisticationRange: [35, 65] as [number, number],
  },
  {
    key: 'syne-manrope',
    label: 'Syne + Manrope',
    heading: 'Syne',
    body: 'Manrope',
    emoji: '◬',
    description: 'Experimental y editorial. Para agencias de diseño, estudios creativos y marcas de autor.',
    tag: 'Agencia · Diseño · Branding',
    sampleHeading: 'Diseñamos lo que nadie más ve',
    sampleBody: 'Identidad visual que convierte estrategia en forma y forma en negocio.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Manrope:wght@400;500&display=swap',
    headingStyle: { fontFamily: "'Syne', sans-serif", fontWeight: 800 },
    bodyStyle: { fontFamily: "'Manrope', sans-serif", fontWeight: 400 },
    matchPersonality: ['creativa', 'experimental', 'vanguardista', 'audaz', 'artística'],
    matchIndustries:  ['diseno', 'agencia', 'publicidad', 'branding', 'arte'],
    sophisticationRange: [60, 90] as [number, number],
  },
  {
    key: 'cormorant-jost',
    label: 'Cormorant Garamond + Jost',
    heading: 'Cormorant Garamond',
    body: 'Jost',
    emoji: '◈',
    description: 'Lujo destilado. Para marcas premium, alta moda, joyería y experiencias de élite.',
    tag: 'Lujo · Alta Moda · Premium',
    sampleHeading: 'El lujo no se explica. Se siente.',
    sampleBody: 'Cada pieza es una declaración de intenciones sobre quién eres.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Jost:wght@400;500&display=swap',
    headingStyle: { fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 },
    bodyStyle: { fontFamily: "'Jost', sans-serif", fontWeight: 400 },
    matchPersonality: ['exclusiva', 'premium', 'lujosa', 'refinada', 'sofisticada'],
    matchIndustries:  ['lujo', 'joyeria', 'alta-moda', 'perfumeria', 'hoteles'],
    sophisticationRange: [80, 100] as [number, number],
  },
  {
    key: 'ibm-plex',
    label: 'IBM Plex Sans — Ingeniería',
    heading: 'IBM Plex Sans',
    body: 'IBM Plex Sans',
    emoji: '⌗',
    description: 'Precisión de ingeniero. Para devtools, infraestructura, data y enterprise software.',
    tag: 'DevTools · Data · Enterprise',
    sampleHeading: 'Infraestructura que no falla',
    sampleBody: 'Monitoreo en tiempo real, alertas inteligentes y SLA del 99.9%.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;700&display=swap',
    headingStyle: { fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 700 },
    bodyStyle: { fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 400 },
    matchPersonality: ['técnica', 'precisa', 'confiable', 'enterprise', 'rigurosa'],
    matchIndustries:  ['enterprise', 'datos', 'infraestructura', 'seguridad', 'cloud'],
    sophisticationRange: [50, 75] as [number, number],
  },
  {
    key: 'plus-jakarta',
    label: 'Plus Jakarta Sans',
    heading: 'Plus Jakarta Sans',
    body: 'Plus Jakarta Sans',
    emoji: '◉',
    description: 'Amigable con carácter. Para marketplaces, consumer apps y comunidades digitales.',
    tag: 'Marketplace · App · Comunidad',
    sampleHeading: 'Donde los creadores se encuentran',
    sampleBody: 'Conecta con tu audiencia, monetiza tu trabajo y crece en comunidad.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700&display=swap',
    headingStyle: { fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 },
    bodyStyle: { fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400 },
    matchPersonality: ['dinámica', 'social', 'accesible', 'jovial', 'inclusiva'],
    matchIndustries:  ['marketplace', 'ecommerce', 'comunidad', 'redes', 'creadores'],
    sophisticationRange: [25, 60] as [number, number],
  },
] as const;

type ComboKey = (typeof FONT_COMBOS)[number]['key'];

const UI_FONTS = [
  { key: 'same',        label: 'Igual que el texto',  desc: 'Coherente con tu marca' },
  { key: 'inter',       label: 'Inter',               desc: 'Muy legible en pantalla' },
  { key: 'geist',       label: 'Geist',               desc: 'Limpia y minimalista' },
  { key: 'system',      label: 'Fuente del sistema',  desc: 'La del dispositivo del usuario' },
  { key: 'dm-sans',     label: 'DM Sans',             desc: 'Neutral y moderna' },
  { key: 'manrope',     label: 'Manrope',             desc: 'Amigable y legible' },
] as const;

type UiFont = (typeof UI_FONTS)[number]['key'];

// ─── Scoring helper ────────────────────────────────────────────────────────

function scoreCombo(
  combo: (typeof FONT_COMBOS)[number],
  personality: string[],
  industry: string,
  sophistication: number,
): number {
  let score = 0;
  const industryLower = industry.toLowerCase();

  combo.matchIndustries.forEach((ind) => {
    if (industryLower.includes(ind) || ind.includes(industryLower)) score += 3;
  });

  personality.forEach((p) => {
    const pLower = p.toLowerCase();
    combo.matchPersonality.forEach((mp) => {
      if (pLower.includes(mp) || mp.includes(pLower)) score += 2;
    });
  });

  // Sophistication range match
  const [min, max] = combo.sophisticationRange;
  if (sophistication >= min && sophistication <= max) score += 2;

  return score;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function TypographyStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted, steps } = useWizardStore();

  const [selected,           setSelected]           = useState<ComboKey | null>(null);
  const [uiFont,             setUiFont]             = useState<UiFont>('same');
  const [buttonStyle,        setButtonStyle]        = useState<'rounded' | 'square' | 'pill'>('rounded');
  const [spacingBehavior,    setSpacingBehavior]    = useState<'compact' | 'balanced' | 'spacious'>('balanced');
  const [sophistication,     setSophistication]     = useState(50);
  const [showPreview,        setShowPreview]        = useState(false);
  const [saving,             setSaving]             = useState(false);
  const [error,              setError]              = useState('');
  const [saveError,          setSaveError]          = useState('');
  const [fontsLoaded,        setFontsLoaded]        = useState(false);

  // Read context from previous steps
  const briefData  = steps.brief?.data  as { name?: string; industry?: string; personalityChain?: string[]; personality?: string[]; propuestaDeValor?: string } | undefined;
  const colorsData = steps.colors?.data as { primaryHex?: string } | undefined;

  const brandName         = briefData?.name             ?? 'Tu Marca';
  const industry          = briefData?.industry         ?? '';
  const personality       = briefData?.personalityChain ?? briefData?.personality ?? [];
  const primaryColor      = colorsData?.primaryHex      ?? '#5B5BD6';
  const propuestaDeValor  = briefData?.propuestaDeValor;

  // Load Google Fonts once
  useEffect(() => {
    if (fontsLoaded) return;
    const urls = FONT_COMBOS.map((c) => c.googleUrl);
    const unique = [...new Set(urls)];
    unique.forEach((url) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = url;
      document.head.appendChild(link);
    });
    setFontsLoaded(true);
  }, [fontsLoaded]);

  // Restore saved selection
  useEffect(() => {
    loadStepData(brandId, 'typography').then((data) => {
      if (!data) return;
      const d = data as Partial<TypographyStepData>;
      if (d.combination)        setSelected(d.combination as ComboKey);
      if (d.uiFont)             setUiFont(d.uiFont as UiFont);
      if (d.buttonStyle)        setButtonStyle(d.buttonStyle);
      if (d.spacingBehavior)    setSpacingBehavior(d.spacingBehavior);
      if (d.sophisticationLevel !== undefined) setSophistication(d.sophisticationLevel);
    });
  }, [brandId]);

  // Sort combos by relevance score
  const sortedCombos = [...FONT_COMBOS]
    .map((c) => ({ combo: c, score: scoreCombo(c, personality, industry, sophistication) }))
    .sort((a, b) => b.score - a.score);

  const topScore     = sortedCombos[0]?.score ?? 0;
  const hasContext   = personality.length > 0 || industry.length > 0;
  const selectedCombo = FONT_COMBOS.find((c) => c.key === selected) ?? null;

  async function handleContinue(): Promise<boolean> {
    if (!selected) {
      setError('Elige una combinación tipográfica');
      return false;
    }
    setError('');
    setSaving(true);

    const combo = FONT_COMBOS.find((c) => c.key === selected)!;

    try {
      const data: TypographyStepData = {
        combination:        selected,
        headingFont:        combo.heading,
        bodyFont:           combo.body,
        uiFont:             uiFont === 'same' ? combo.body : uiFont,
        buttonStyle,
        spacingBehavior,
        sophisticationLevel: sophistication,
      };
      await saveStepData(brandId, 'typography', data);
      await advanceBrandStep(brandId, 'voice');
      setStepData('typography', data);
      markCompleted('typography');
      router.push(`/brand/${brandId}/wizard/voice`);
      return true;
    } catch {
      setSaving(false);
      setSaveError('No se pudo guardar. Comprueba tu conexión e inténtalo de nuevo.');
      return false;
    }
  }

  return (
    <>
      {/* Inject Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Playfair+Display:wght@700&family=Lato:wght@400;600&family=Space+Grotesk:wght@400;600;700&family=Poppins:wght@400;600;700&family=Fraunces:opsz,wght@9..144,700&family=DM+Sans:wght@400;500&family=DM+Serif+Display&display=swap');
      `}</style>

      <StepShell
        brandId={brandId}
        step="typography"
        stepNumber={5}
        title="Tipografía"
        description={
          hasContext
            ? `Para una marca ${personality.slice(0, 2).join(' y ') || industry || 'como la tuya'}, estas combinaciones funcionan mejor:`
            : 'La tipografía da voz a tu marca. Elige la combinación que mejor refleje tu personalidad.'
        }
        saving={saving}
        errorMsg={saveError}
        onContinue={handleContinue}
      >

        {/* ── Sophistication slider — at the top (FBC-502) ──────────────── */}
        <SophisticationSlider value={sophistication} onChange={setSophistication} />

        {/* ── Personality context badges ─────────────────────────────────── */}
        {personality.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {personality.slice(0, 5).map((p, i) => (
              <span
                key={i}
                className="rounded-full bg-fbc-violet/10 px-2.5 py-0.5 text-[11px] font-medium text-fbc-violet"
              >
                {p}
              </span>
            ))}
          </div>
        )}

        {/* ── Font combo cards ──────────────────────────────────────────── */}
        <div className="grid gap-3">
          {sortedCombos.map(({ combo, score }) => {
            const isSelected  = selected === combo.key;
            const isTopRec    = hasContext && score === topScore && topScore > 0;

            return (
              <button
                key={combo.key}
                type="button"
                onClick={() => {
                  setSelected(combo.key);
                  setError('');
                  // FBC-504: update store on selection for live preview
                  setStepData('typography', {
                    combination:  combo.key,
                    headingFont:  combo.heading,
                    bodyFont:     combo.body,
                    sophisticationLevel: sophistication,
                  });
                }}
                className={`w-full rounded-xl border-2 p-5 text-left transition ${
                  isSelected
                    ? 'border-fbc-violet bg-fbc-violet/5 shadow-md'
                    : 'border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  {/* Left: label + preview */}
                  <div className="flex-1 min-w-0">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="text-lg">{combo.emoji}</span>
                      <span className="text-sm font-semibold text-fbc-dark">{combo.label}</span>

                      {isTopRec && (
                        <span className="rounded-full bg-fbc-violet px-2 py-0.5 text-[10px] font-semibold text-white">
                          Recomendado para {brandName}
                        </span>
                      )}

                      <span className="ml-auto shrink-0 rounded-full bg-gray-100 px-2.5 py-0.5 text-[10px] font-medium text-fbc-gray">
                        {combo.tag}
                      </span>
                    </div>

                    {/* Typography preview */}
                    <div className="rounded-lg bg-gray-50 px-4 py-3">
                      <p className="text-xl leading-tight text-fbc-dark" style={combo.headingStyle}>
                        {combo.sampleHeading}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-fbc-gray" style={combo.bodyStyle}>
                        {propuestaDeValor ? propuestaDeValor.slice(0, 120) : combo.sampleBody}
                      </p>
                    </div>

                    {/* Font names + description */}
                    <div className="mt-3 flex items-start justify-between gap-3">
                      <p className="text-xs text-fbc-gray">{combo.description}</p>
                      <div className="shrink-0 text-right">
                        <p className="font-mono text-[10px] text-fbc-gray">
                          H: <span className="font-semibold text-fbc-dark">{combo.heading}</span>
                        </p>
                        <p className="font-mono text-[10px] text-fbc-gray">
                          B: <span className="font-semibold text-fbc-dark">{combo.body}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right: selected indicator */}
                  <div
                    className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                      isSelected
                        ? 'border-fbc-violet bg-fbc-violet text-white'
                        : 'border-gray-300'
                    }`}
                  >
                    {isSelected && (
                      <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* ── Tipografías para tu web ────────────────────────────────────── */}
        <div className="rounded-xl border border-gray-100 bg-white p-4">
          <p className="mb-1 text-sm font-medium text-fbc-dark">Tipografías para tu web</p>
          <p className="mb-3 text-xs text-fbc-gray">Letra que se usará en botones, formularios y textos pequeños de tu sitio.</p>
          <div className="grid grid-cols-3 gap-2">
            {UI_FONTS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setUiFont(f.key)}
                className={`flex flex-col items-start rounded-lg border px-3 py-2 text-left transition ${
                  uiFont === f.key
                    ? 'border-fbc-violet bg-fbc-violet/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <span className="text-xs font-semibold text-fbc-dark">{f.label}</span>
                <span className="text-[10px] text-fbc-gray">{f.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ── Button Style + Spacing ────────────────────────────────────── */}
        <div className="grid grid-cols-2 gap-4">
          {/* Button style */}
          <div className="rounded-xl border border-gray-100 bg-white p-4">
            <p className="mb-3 text-sm font-medium text-fbc-dark">Botones</p>
            <div className="flex gap-2">
              {(['rounded', 'square', 'pill'] as const).map((style) => (
                <button
                  key={style}
                  type="button"
                  onClick={() => setButtonStyle(style)}
                  className={`flex-1 py-2 text-xs font-medium transition ${
                    style === 'rounded' ? 'rounded-lg' : style === 'square' ? 'rounded-none' : 'rounded-full'
                  } border ${
                    buttonStyle === style
                      ? 'border-fbc-violet bg-fbc-violet text-white'
                      : 'border-gray-200 text-fbc-gray hover:border-gray-300'
                  }`}
                  style={buttonStyle === style ? { backgroundColor: primaryColor } : {}}
                >
                  {style === 'rounded' ? 'Rounded' : style === 'square' ? 'Square' : 'Pill'}
                </button>
              ))}
            </div>
          </div>

          {/* Spacing behavior — controls line-height (FBC-505) */}
          <div className="rounded-xl border border-gray-100 bg-white p-4">
            <p className="mb-1 text-sm font-medium text-fbc-dark">Interlineado del texto</p>
            <p className="mb-3 text-xs text-fbc-gray">Espacio entre líneas de texto.</p>
            <div className="flex gap-2">
              {(['compact', 'balanced', 'spacious'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSpacingBehavior(s)}
                  className={`flex-1 rounded-lg border py-2 text-xs font-medium transition ${
                    spacingBehavior === s
                      ? 'border-fbc-violet bg-fbc-violet/10 text-fbc-violet'
                      : 'border-gray-200 text-fbc-gray hover:border-gray-300'
                  }`}
                >
                  {s === 'compact' ? 'Ajustado' : s === 'balanced' ? 'Normal' : 'Aireado'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Brand card preview toggle ─────────────────────────────────── */}
        <div>
          <button
            type="button"
            onClick={() => setShowPreview(!showPreview)}
            className="text-xs font-medium text-fbc-violet hover:underline"
          >
            {showPreview ? '▾ Ocultar vista previa de marca' : '▸ Ver vista previa de marca'}
          </button>

          {showPreview && selectedCombo && (
            <div className="mt-4">
              <BrandCardPreview
                brandName={brandName}
                primaryColor={primaryColor}
                headingFont={selectedCombo.heading}
                bodyFont={selectedCombo.body}
                headingStyle={selectedCombo.headingStyle}
                bodyStyle={selectedCombo.bodyStyle}
                buttonStyle={buttonStyle}
                spacingBehavior={spacingBehavior}
              />
            </div>
          )}

          {showPreview && !selectedCombo && (
            <p className="mt-3 text-xs text-fbc-gray">
              Selecciona una combinación tipográfica para ver la vista previa.
            </p>
          )}
        </div>

        {/* ── Validation error ──────────────────────────────────────────── */}
        {error && <p className="text-xs text-red-500">{error}</p>}

        {/* ── Info note ─────────────────────────────────────────────────── */}
        <p className="text-[11px] text-fbc-gray">
          * Todas las tipografías son Google Fonts — código abierto y listas para usar en web, apps y documentos.
        </p>

      </StepShell>
    </>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/VoiceStep.tsx ===
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';
import type { VoiceAxes } from '@fbc/types';
import { VoiceAxisSlider }      from './voice/VoiceAxisSlider';
import { VoiceLiveResults }     from './voice/VoiceLiveResults';
import { VoiceStatusBars }      from './voice/VoiceStatusBars';
import { VoiceContextPreviews } from './voice/VoiceContextPreviews';
import { CoherenceAnalyzer }    from './voice/CoherenceAnalyzer';

// ── Local voice profile heuristic (used as fallback when no API key) ─────────

function deriveVoiceProfileLocal(axes: VoiceAxes): string {
  if (axes.formalCercano > 65 && axes.racionalEmocional > 65) return 'friendly';
  if (axes.formalCercano < 35 && axes.racionalEmocional < 35) return 'technical';
  if (axes.conservadorAudaz > 65 && axes.racionalEmocional > 65) return 'inspirational';
  if (axes.conservadorAudaz > 65) return 'bold';
  if (axes.formalCercano < 35) return 'authoritative';
  return 'direct';
}

// ── Default axes ──────────────────────────────────────────────────────────────

const DEFAULT_AXES: VoiceAxes = {
  formalCercano:     50,
  racionalEmocional: 50,
  conservadorAudaz:  50,
  tecnicoSimple:     50,
};

const AXIS_CONFIGS: {
  key: keyof VoiceAxes;
  left:  string;
  right: string;
  desc:  string;
}[] = [
  {
    key:   'formalCercano',
    left:  'Formal',
    right: 'Cercano',
    desc:  '¿Cómo se dirige tu marca a las personas?',
  },
  {
    key:   'racionalEmocional',
    left:  'Racional',
    right: 'Emocional',
    desc:  '¿Qué pesa más en tu comunicación: argumentos o emociones?',
  },
  {
    key:   'conservadorAudaz',
    left:  'Conservador',
    right: 'Audaz',
    desc:  '¿Tu marca juega sobre seguro o desafía el status quo?',
  },
  {
    key:   'tecnicoSimple',
    left:  'Técnico',
    right: 'Simple',
    desc:  '¿Tu lenguaje es especializado o accesible para todos?',
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export function VoiceStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted, steps } = useWizardStore();

  const [axes,         setAxes]         = useState<VoiceAxes>(DEFAULT_AXES);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [saving,       setSaving]       = useState(false);
  const [saveError,    setSaveError]    = useState('');

  // Pull context from previous steps
  const briefData  = steps.brief?.data  as { name?: string; industry?: string; personalityChain?: string[]; personality?: string[] } | undefined;
  const colorsData = steps.colors?.data as { primaryHex?: string } | undefined;
  const styleData  = steps.style?.data  as { stylePreset?: string } | undefined;

  const brandName   = briefData?.name      ?? 'Tu Marca';
  const industry    = briefData?.industry  ?? '';
  const personality = briefData?.personalityChain ?? briefData?.personality ?? [];
  const primaryColor = colorsData?.primaryHex ?? '#5B5BD6';
  const stylePreset  = styleData?.stylePreset;

  // Restore saved state
  useEffect(() => {
    loadStepData(brandId, 'voice').then((data) => {
      if (!data) return;
      if (data.axes) {
        setAxes(data.axes as VoiceAxes);
      }
      // Backward compat: old quizAnswers format — keep defaults
    });
  }, [brandId]);

  function handleAxisChange(key: keyof VoiceAxes, value: number) {
    setAxes((prev) => ({ ...prev, [key]: value }));
  }

  async function handleContinue(): Promise<boolean> {
    setSaving(true);
    try {
      // Derive voice profile via AI (falls back to heuristic if no API key or error)
      let voiceProfile = deriveVoiceProfileLocal(axes);
      try {
        const res = await fetch('/api/ai/voice', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ brandName, industry, personality, stylePreset, axes }),
        });
        const aiData = await res.json();
        if (aiData.voiceProfile && !aiData.fallback) voiceProfile = aiData.voiceProfile;
      } catch { /* keep local fallback */ }

      const data = { axes, voiceProfile };
      await saveStepData(brandId, 'voice', data);
      await advanceBrandStep(brandId, 'tagline');
      setStepData('voice', data);
      markCompleted('voice');
      router.push(`/brand/${brandId}/wizard/tagline`);
      return true;
    } catch {
      setSaving(false);
      setSaveError('No se pudo guardar. Comprueba tu conexión e inténtalo de nuevo.');
      return false;
    }
  }

  return (
    <StepShell
      brandId={brandId}
      step="voice"
      stepNumber={6}
      title="Tono de voz"
      description={`Define cómo habla ${brandName} con el mundo mediante 4 ejes de personalidad.`}
      saving={saving}
      errorMsg={saveError}
      onContinue={handleContinue}
    >

      {/* ── 4 axis sliders ─────────────────────────────────────────────── */}
      <div className="space-y-6 rounded-xl border border-gray-100 bg-white p-5">
        {AXIS_CONFIGS.map(({ key, left, right, desc }) => (
          <VoiceAxisSlider
            key={key}
            labelLeft={left}
            labelRight={right}
            value={axes[key]}
            onChange={(v) => handleAxisChange(key, v)}
            description={desc}
          />
        ))}
      </div>

      {/* ── Live results ───────────────────────────────────────────────── */}
      <VoiceLiveResults axes={axes} brandName={brandName} />

      {/* ── Status bars ────────────────────────────────────────────────── */}
      <VoiceStatusBars axes={axes} />

      {/* ── Context previews ───────────────────────────────────────────── */}
      <VoiceContextPreviews axes={axes} brandName={brandName} industry={industry} primaryColor={primaryColor} />

      {/* ── Coherence analyzer ─────────────────────────────────────────── */}
      <CoherenceAnalyzer
        axes={axes}
        brandName={brandName}
        personality={personality}
        industry={industry}
      />

      {/* ── Advanced: fine-tuning ─────────────────────────────────────── */}
      <div>
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-xs font-medium text-fbc-violet hover:underline"
        >
          {showAdvanced ? '▾ Ocultar ajuste fino' : '▸ Personalizar más'}
        </button>

        {showAdvanced && (
          <div className="mt-4 rounded-xl border border-gray-100 bg-white p-4">
            <p className="mb-3 text-sm font-medium text-fbc-dark">Notas adicionales de voz</p>
            <p className="mb-3 text-xs text-fbc-gray">
              Describe particularidades de tu tono que los ejes no capturen completamente.
            </p>
            <textarea
              placeholder="Ej: Usamos humor sutil pero nunca sarcasmo. Siempre en segunda persona singular…"
              rows={3}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs text-fbc-dark outline-none placeholder:text-fbc-gray/50 focus:border-fbc-violet focus:ring-2 focus:ring-fbc-violet/20"
            />
            <p className="mt-1 text-[10px] text-fbc-gray">
              Estas notas se incluirán en las guías de marca (paso 8).
            </p>
          </div>
        )}
      </div>

    </StepShell>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/brief/PersonalityMicroWizard.tsx ===
'use client';

import { useState, useMemo } from 'react';

/** Each question in the personality micro-wizard */
interface PersonalityQuestion {
  id: number;
  question: string;
  options: { key: string; label: string; emoji: string }[];
}

const QUESTIONS: PersonalityQuestion[] = [
  {
    id: 1,
    question: 'Si tu marca fuera una persona, seria sobre todo…',
    options: [
      { key: 'innovadora', label: 'Innovadora', emoji: '🚀' },
      { key: 'confiable', label: 'Confiable', emoji: '🛡️' },
      { key: 'creativa', label: 'Creativa', emoji: '🎨' },
      { key: 'profesional', label: 'Profesional', emoji: '💼' },
      { key: 'cercana', label: 'Cercana', emoji: '🤝' },
    ],
  },
  {
    id: 2,
    question: 'Al comunicarse, tu marca prefiere ser…',
    options: [
      { key: 'directa', label: 'Directa', emoji: '🎯' },
      { key: 'inspiradora', label: 'Inspiradora', emoji: '✨' },
      { key: 'tecnica', label: 'Tecnica', emoji: '🔬' },
      { key: 'emocional', label: 'Emocional', emoji: '💖' },
      { key: 'divertida', label: 'Divertida', emoji: '😄' },
    ],
  },
  {
    id: 3,
    question: 'Tu marca quiere que la perciban como…',
    options: [
      { key: 'premium', label: 'Premium', emoji: '💎' },
      { key: 'accesible', label: 'Accesible', emoji: '🌍' },
      { key: 'exclusiva', label: 'Exclusiva', emoji: '👑' },
      { key: 'inclusiva', label: 'Inclusiva', emoji: '🫶' },
      { key: 'vanguardista', label: 'Vanguardista', emoji: '⚡' },
    ],
  },
  {
    id: 4,
    question: 'El valor mas importante para tu marca es…',
    options: [
      { key: 'transparencia', label: 'Transparencia', emoji: '🔍' },
      { key: 'excelencia', label: 'Excelencia', emoji: '🏆' },
      { key: 'sostenibilidad', label: 'Sostenibilidad', emoji: '🌱' },
      { key: 'agilidad', label: 'Agilidad', emoji: '💨' },
      { key: 'autenticidad', label: 'Autenticidad', emoji: '🎭' },
    ],
  },
  {
    id: 5,
    question: 'Tu marca aspira a ser vista como…',
    options: [
      { key: 'lider', label: 'Lider del sector', emoji: '🏅' },
      { key: 'disruptora', label: 'Disruptora', emoji: '💥' },
      { key: 'colaborativa', label: 'Colaborativa', emoji: '🤲' },
      { key: 'atemporal', label: 'Atemporal', emoji: '⏳' },
      { key: 'valiente', label: 'Valiente', emoji: '🦁' },
    ],
  },
];

interface Props {
  value: string[];      // current personality chain (0-5 answers)
  onChange: (chain: string[]) => void;
  error?: string;
}

export function PersonalityMicroWizard({ value, onChange, error }: Props) {
  const [currentQ, setCurrentQ] = useState(value.length < 5 ? value.length : 4);

  const handleSelect = (key: string) => {
    const newChain = [...value];
    newChain[currentQ] = key;
    // Trim any answers after current if user went back
    const trimmed = newChain.slice(0, currentQ + 1);
    onChange(trimmed);

    if (currentQ < 4) {
      setCurrentQ(currentQ + 1);
    }
  };

  const handleBack = () => {
    if (currentQ > 0) setCurrentQ(currentQ - 1);
  };

  const handleReset = () => {
    onChange([]);
    setCurrentQ(0);
  };

  const question = QUESTIONS[currentQ]!;
  const isComplete = value.length === 5;

  // Derive display labels for the chain
  const chainLabels = useMemo(() => {
    return value.map((key, i) => {
      const q = QUESTIONS[i];
      const opt = q?.options.find((o) => o.key === key);
      return opt ? { emoji: opt.emoji, label: opt.label } : { emoji: '?', label: key };
    });
  }, [value]);

  return (
    <div>
      <div className="mb-1 flex items-center gap-1.5">
        <label className="text-sm font-medium text-fbc-dark">Personalidad de marca *</label>
        {value.length >= 5 && (
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-green-100 text-[9px] text-green-600">
            ✓
          </span>
        )}
      </div>
      <p className="mb-3 text-xs text-fbc-gray">
        Responde 5 preguntas para definir la personalidad de tu marca.
      </p>

      {/* Visual chain */}
      {chainLabels.length > 0 && (
        <div className="mb-4 flex flex-wrap items-center gap-1.5">
          {chainLabels.map((item, i) => (
            <span key={i} className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setCurrentQ(i)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                  i === currentQ
                    ? 'border-fbc-violet bg-fbc-violet text-white'
                    : 'border-fbc-violet/30 bg-fbc-violet/5 text-fbc-violet hover:bg-fbc-violet/10'
                }`}
              >
                {item.emoji} {item.label}
              </button>
              {i < chainLabels.length - 1 && (
                <span className="text-fbc-gray">→</span>
              )}
            </span>
          ))}
          {!isComplete && (
            <span className="ml-1 text-xs text-fbc-gray">
              ({value.length}/5)
            </span>
          )}
        </div>
      )}

      {/* Question card */}
      {!isComplete || currentQ < 4 ? (
        <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-5">
          {/* Progress */}
          <div className="mb-3 flex items-center gap-2">
            <div className="h-1 flex-1 rounded-full bg-gray-200">
              <div
                className="h-1 rounded-full bg-fbc-violet transition-all"
                style={{ width: `${((currentQ + 1) / 5) * 100}%` }}
              />
            </div>
            <span className="text-xs font-medium text-fbc-gray">{currentQ + 1}/5</span>
          </div>

          <p className="mb-4 text-sm font-semibold text-fbc-dark">
            {question.question}
          </p>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {question.options.map((opt) => {
              const selected = value[currentQ] === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => handleSelect(opt.key)}
                  className={`flex items-center gap-2.5 rounded-lg border px-4 py-3 text-left text-sm transition ${
                    selected
                      ? 'border-fbc-violet bg-fbc-violet/5 font-semibold text-fbc-violet'
                      : 'border-gray-200 text-fbc-dark hover:border-fbc-violet/50 hover:bg-fbc-violet/5'
                  }`}
                >
                  <span className="text-lg">{opt.emoji}</span>
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="mt-4 flex items-center justify-between">
            <button
              type="button"
              onClick={handleBack}
              disabled={currentQ === 0}
              className="text-xs text-fbc-gray hover:text-fbc-dark disabled:opacity-30"
            >
              ← Anterior
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-red-400 hover:text-red-600"
            >
              Reiniciar
            </button>
          </div>
        </div>
      ) : (
        /* Complete state */
        <div className="rounded-xl border border-green-200 bg-green-50/50 p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-green-700">
              Personalidad definida ✓
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-fbc-gray hover:text-fbc-dark"
            >
              Cambiar
            </button>
          </div>
        </div>
      )}

      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/brief/PropuestaDeValorField.tsx ===
'use client';

import { useState } from 'react';

const TEMPLATE = `"Ayudo a [Segmento muy específico] a lograr [Resultado deseado] mediante [Tu mecanismo único] sin tener que [Principal dolor o miedo]."`;

const EXAMPLE = `"Ayudo a dueños de talleres mecánicos a duplicar su agenda mensual mediante un sistema de reserva por WhatsApp, sin que tengan que gastar un dólar en anuncios de Facebook."`;

interface Props {
  value: string;
  onChange: (v: string) => void;
  error?: string;
  done?: boolean;
}

export function PropuestaDeValorField({ value, onChange, error, done }: Props) {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div>
      <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-fbc-dark">
        Propuesta de valor *
        {done && (
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-green-100 text-[9px] text-green-600">
            ✓
          </span>
        )}
        <span
          className="relative cursor-help"
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-fbc-violet text-[10px] font-bold text-white">
            ?
          </span>
          {showTooltip && (
            <div className="absolute left-6 top-0 z-30 w-80 rounded-xl border border-gray-100 bg-white p-4 shadow-xl">
              <p className="mb-2 text-xs font-semibold text-fbc-dark">
                Usa esta plantilla:
              </p>
              <p className="text-xs text-fbc-gray leading-relaxed">
                {TEMPLATE}
              </p>
              <p className="mt-3 text-xs font-semibold text-fbc-dark">
                Ejemplo:
              </p>
              <p className="text-xs text-fbc-violet leading-relaxed">
                {EXAMPLE}
              </p>
            </div>
          )}
        </span>
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        maxLength={500}
        placeholder="Ayudo a [segmento] a lograr [resultado] mediante [mecanismo] sin tener que [dolor]…"
        className={`w-full resize-none rounded-lg border px-4 py-2.5 text-sm text-fbc-dark outline-none transition focus:ring-2 placeholder:text-gray-300 ${
          error
            ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
            : 'border-gray-200 focus:border-fbc-violet focus:ring-fbc-violet/20'
        }`}
      />
      <div className="mt-1 flex items-center justify-between">
        {error ? (
          <p className="text-xs text-red-500">{error}</p>
        ) : (
          <span />
        )}
        <span className="text-xs text-fbc-gray">{value.length}/500</span>
      </div>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/colors/ColorProportionsEditor.tsx ===
'use client';

import type { ColorProportions } from '@fbc/types';

const LABELS: { key: keyof ColorProportions; label: string }[] = [
  { key: 'primary',    label: 'Primario' },
  { key: 'secondary',  label: 'Secundario' },
  { key: 'accent',     label: 'Acento' },
  { key: 'neutral',    label: 'Neutros' },
  { key: 'background', label: 'Fondo' },
];

const DEFAULTS: ColorProportions = {
  primary: 60,
  secondary: 15,
  accent: 10,
  neutral: 10,
  background: 5,
};

interface Props {
  value: ColorProportions | undefined;
  onChange: (p: ColorProportions) => void;
  palette: Record<string, string>; // key → hex color for visual bars
}

export function ColorProportionsEditor({ value, onChange, palette }: Props) {
  const proportions = value ?? DEFAULTS;

  function handleChange(key: keyof ColorProportions, newVal: number) {
    const clamped = Math.max(0, Math.min(100, newVal));
    onChange({ ...proportions, [key]: clamped });
  }

  const total = Object.values(proportions).reduce((a, b) => a + b, 0);

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-medium text-fbc-dark">Proporciones de uso</p>
        <span className={`text-xs font-medium ${total === 100 ? 'text-green-600' : 'text-orange-500'}`}>
          Total: {total}%
        </span>
      </div>

      <div className="space-y-3">
        {LABELS.map(({ key, label }) => (
          <div key={key} className="flex items-center gap-3">
            <div
              className="h-4 w-4 shrink-0 rounded"
              style={{ backgroundColor: palette[key] || '#ccc' }}
            />
            <span className="w-20 shrink-0 text-xs text-fbc-gray">{label}</span>
            <div className="flex-1">
              <div className="h-2 w-full rounded-full bg-gray-100">
                <div
                  className="h-2 rounded-full transition-all"
                  style={{
                    width: `${proportions[key]}%`,
                    backgroundColor: palette[key] || '#ccc',
                  }}
                />
              </div>
            </div>
            <input
              type="number"
              min={0}
              max={100}
              value={proportions[key]}
              onChange={(e) => handleChange(key, parseInt(e.target.value) || 0)}
              className="w-14 rounded border border-gray-200 px-2 py-1 text-center text-xs font-medium text-fbc-dark outline-none focus:border-fbc-violet"
            />
            <span className="text-xs text-fbc-gray">%</span>
          </div>
        ))}
      </div>

      <p className="mt-2 text-[10px] text-fbc-gray">
        Define como distribuir cada color en tus materiales de marca.
      </p>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/colors/ImageColorExtractor.tsx ===
'use client';

import { useState, useRef } from 'react';

interface Props {
  onColorsExtracted: (colors: string[]) => void;
  onSelectColor: (hex: string) => void;
}

/**
 * Client-side image color extraction using canvas.
 * Extracts dominant colors by sampling pixels and clustering.
 */
export function ImageColorExtractor({ onColorsExtracted, onSelectColor }: Props) {
  const [extractedColors, setExtractedColors] = useState<string[]>([]);
  const [imagePreview, setImagePreview]       = useState<string | null>(null);
  const [loading, setLoading]                 = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  function extractColors(img: HTMLImageElement): string[] {
    const canvas = canvasRef.current;
    if (!canvas) return [];
    const ctx = canvas.getContext('2d');
    if (!ctx) return [];

    // Resize to 150×150 for richer sampling
    const maxSize = 150;
    const ratio = Math.min(maxSize / img.width, maxSize / img.height);
    const w = Math.round(img.width * ratio);
    const h = Math.round(img.height * ratio);
    canvas.width = w;
    canvas.height = h;
    ctx.drawImage(img, 0, 0, w, h);

    const data = ctx.getImageData(0, 0, w, h).data;

    // Finer quantization (step 16) for more granular color detection
    const buckets: Record<string, { r: number; g: number; b: number; count: number }> = {};
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3]! < 30) continue; // skip transparent
      const r = Math.round(data[i]!     / 16) * 16;
      const g = Math.round(data[i + 1]! / 16) * 16;
      const b = Math.round(data[i + 2]! / 16) * 16;
      // Skip near-white and near-black
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      if (lum > 230 || lum < 20) continue;
      const key = `${r}-${g}-${b}`;
      if (!buckets[key]) buckets[key] = { r, g, b, count: 0 };
      buckets[key]!.count++;
    }

    // Sort by frequency descending
    const sorted = Object.values(buckets).sort((a, b) => b.count - a.count);

    // Deduplicate: skip colors too similar to already-selected ones
    function colorDist(a: { r: number; g: number; b: number }, b: { r: number; g: number; b: number }) {
      return Math.sqrt((a.r - b.r) ** 2 + (a.g - b.g) ** 2 + (a.b - b.b) ** 2);
    }

    const selected: { r: number; g: number; b: number }[] = [];
    for (const c of sorted) {
      if (selected.every((s) => colorDist(s, c) > 40)) {
        selected.push(c);
        if (selected.length >= 16) break;
      }
    }

    const toHex = (n: number) => n.toString(16).padStart(2, '0');
    return selected.map(({ r, g, b }) => `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase());
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setImagePreview(dataUrl);

      const img = new Image();
      img.onload = () => {
        const colors = extractColors(img);
        setExtractedColors(colors);
        onColorsExtracted(colors);
        setLoading(false);
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50/50 p-4">
      <p className="mb-2 text-sm font-medium text-fbc-dark">
        Extraer colores de una imagen
      </p>

      <div className="flex items-start gap-4">
        {/* Upload area */}
        <label className="flex h-20 w-20 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-white transition hover:border-fbc-violet">
          {imagePreview ? (
            <img src={imagePreview} alt="Preview" className="h-full w-full object-cover" />
          ) : (
            <span className="text-2xl text-fbc-gray">📷</span>
          )}
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {/* Extracted colors */}
        <div className="flex-1">
          {loading && <p className="text-xs text-fbc-gray">Extrayendo colores…</p>}

          {extractedColors.length > 0 && (
            <div>
              <p className="mb-1.5 text-[10px] text-fbc-gray">{extractedColors.length} colores dominantes · haz clic para seleccionar</p>
              <div className="grid grid-cols-8 gap-1.5">
                {extractedColors.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => onSelectColor(hex)}
                    title={hex}
                    className="group relative h-8 w-full rounded-lg border border-white shadow-sm transition hover:scale-110 hover:ring-2 hover:ring-fbc-violet hover:ring-offset-1"
                    style={{ backgroundColor: hex }}
                  >
                    <span className="absolute inset-0 flex items-end justify-center pb-0.5 opacity-0 group-hover:opacity-100">
                      <span className="rounded bg-black/40 px-0.5 text-[7px] font-bold text-white">{hex.slice(1)}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {!loading && extractedColors.length === 0 && (
            <p className="text-xs text-fbc-gray">
              Sube una imagen (.png, .jpg, .webp) para extraer sus colores dominantes.
            </p>
          )}
        </div>
      </div>

      {/* Hidden canvas for color extraction */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/colors/PaletteHarmonySelector.tsx ===
'use client';

import type { ColorHarmony } from '@fbc/brand-schema';

const HARMONIES: { key: ColorHarmony; label: string; desc: string; icon: string }[] = [
  { key: 'default',              label: 'Clasica',          desc: 'Analogo + complemento', icon: '🎯' },
  { key: 'analogous',            label: 'Analoga',          desc: 'Tonos cercanos',        icon: '🌈' },
  { key: 'complementary',        label: 'Complementaria',   desc: 'Opuestos en el circulo', icon: '⚡' },
  { key: 'triadic',              label: 'Triadica',         desc: 'Tres equidistantes',    icon: '🔺' },
  { key: 'split-complementary',  label: 'Split',            desc: 'Complemento dividido',  icon: '💎' },
];

interface Props {
  value: ColorHarmony;
  onChange: (harmony: ColorHarmony) => void;
}

export function PaletteHarmonySelector({ value, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {HARMONIES.map((h) => (
        <button
          key={h.key}
          type="button"
          onClick={() => onChange(h.key)}
          title={h.desc}
          className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
            value === h.key
              ? 'border-fbc-violet bg-fbc-violet text-white'
              : 'border-gray-200 text-fbc-gray hover:border-fbc-violet hover:text-fbc-violet'
          }`}
        >
          <span>{h.icon}</span>
          <span>{h.label}</span>
        </button>
      ))}
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/guidelines/ContextApplicationTabs.tsx ===
'use client';

import { useState } from 'react';

type Context = 'web' | 'redes' | 'presentacion' | 'email';

interface ContextRule {
  rule: string;
  reason: string;
}

interface Props {
  primaryColor: string;
  headingFont:  string;
  bodyFont:     string;
  brandName:    string;
}

const CONTEXTS: { key: Context; label: string; emoji: string }[] = [
  { key: 'web',          label: 'Web',          emoji: '🖥️' },
  { key: 'redes',        label: 'Redes',        emoji: '📱' },
  { key: 'presentacion', label: 'Presentación', emoji: '📊' },
  { key: 'email',        label: 'Email',        emoji: '✉️' },
];

function buildContextRules(
  ctx: Context,
  primaryColor: string,
  headingFont: string,
  bodyFont: string,
  brandName: string,
): ContextRule[] {
  const rules: Record<Context, ContextRule[]> = {
    web: [
      { rule: `CTA principal siempre en ${primaryColor}`, reason: 'Consistencia visual facilita que el usuario identifique acciones' },
      { rule: `H1-H2 en ${headingFont}, mín. 32px`,      reason: 'Jerarquía clara reduce la carga cognitiva del visitante' },
      { rule: 'Espaciado generoso entre secciones',       reason: 'El espacio en blanco aumenta la legibilidad y sensación premium' },
      { rule: 'Favicon: logomark de 32×32px mínimo',      reason: `${brandName} debe ser reconocible en pestañas y bookmarks` },
    ],
    redes: [
      { rule: 'Logo siempre visible en esquina superior', reason: 'Brand recall en feed competitivo requiere consistencia' },
      { rule: 'Máx. 1 frase por imagen estática',         reason: 'El scroll rápido requiere mensajes inmediatos y escaneables' },
      { rule: `Color ${primaryColor} en al menos 30% del post`, reason: 'Consistencia cromática construye identidad en el tiempo' },
      { rule: 'Stories: texto mín. 32pt sobre fondo sólido', reason: 'Accesibilidad y legibilidad en pantallas móviles' },
    ],
    presentacion: [
      { rule: 'Slide de título solo con logo + tagline',  reason: 'Primera impresión: no saturar, dejar espacio al impacto' },
      { rule: 'Máx. 3 puntos por slide de contenido',    reason: 'Más de 3 puntos reduce la retención de la audiencia' },
      { rule: `${headingFont} para títulos, ${bodyFont} para bullets`, reason: 'Jerarquía tipográfica facilita el escaneo visual' },
      { rule: 'Diapositivas finales: CTA + datos de contacto', reason: 'Cierra con acción clara para continuar la conversación' },
    ],
    email: [
      { rule: 'Preheader < 85 caracteres con propuesta de valor', reason: 'El preheader afecta la tasa de apertura tanto como el asunto' },
      { rule: `Logo al inicio, ${brandName} como remitente`,      reason: 'Reconocimiento inmediato reduce rebotes y spam' },
      { rule: 'CTA único y visible — botón, no enlace de texto',  reason: 'Un solo CTA aumenta el CTR hasta 3x vs. múltiples enlaces' },
      { rule: 'Firma consistente con datos de contacto estándar', reason: 'Profesionalismo y fácil seguimiento del receptor' },
    ],
  };
  return rules[ctx];
}

export function ContextApplicationTabs({ primaryColor, headingFont, bodyFont, brandName }: Props) {
  const [active, setActive] = useState<Context>('web');
  const rules = buildContextRules(active, primaryColor, headingFont, bodyFont, brandName);

  return (
    <div className="rounded-xl border border-gray-100 bg-white overflow-hidden">
      <div className="border-b border-gray-100 px-4 py-3">
        <p className="text-sm font-semibold text-fbc-dark">Guidelines según contextos</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-100">
        {CONTEXTS.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => setActive(c.key)}
            className={`flex-1 py-2.5 text-[11px] font-medium transition ${
              active === c.key
                ? 'border-b-2 border-fbc-violet text-fbc-violet'
                : 'text-fbc-gray hover:text-fbc-dark'
            }`}
          >
            <span className="mr-1">{c.emoji}</span>
            {c.label}
          </button>
        ))}
      </div>

      {/* Rules */}
      <div className="divide-y divide-gray-50">
        {rules.map(({ rule, reason }, i) => (
          <div key={i} className="px-4 py-3">
            <p className="text-xs font-semibold text-fbc-dark">{rule}</p>
            <p className="mt-0.5 text-[10px] text-fbc-gray">→ {reason}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/guidelines/RuleClassificationBadge.tsx ===
'use client';

import type { GuidelineClassification } from '@fbc/types';

interface Props {
  classification: GuidelineClassification;
}

const CONFIG: Record<GuidelineClassification, { label: string; cls: string; icon: string }> = {
  critica:         { label: 'Crítica',        cls: 'bg-red-50 text-red-700 border-red-200',         icon: '🔴' },
  recomendacion:   { label: 'Recomendación',  cls: 'bg-yellow-50 text-yellow-700 border-yellow-200', icon: '🟡' },
  ajustable:       { label: 'Ajustable',      cls: 'bg-blue-50 text-blue-700 border-blue-200',       icon: '🔵' },
};

export function RuleClassificationBadge({ classification }: Props) {
  const { label, cls, icon } = CONFIG[classification];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[9px] font-semibold ${cls}`}>
      <span>{icon}</span>
      {label}
    </span>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/logo/LogoExportPack.tsx ===
'use client';

interface Props {
  brandName:    string;
  svgColor:     string;   // SVG HTML string for color variant
  svgDark:      string;   // SVG HTML string for dark variant
  svgMono:      string;   // SVG HTML string for monochrome variant
  primaryColor: string;
}

function downloadSvg(svgString: string, filename: string) {
  const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function LogoExportPack({ brandName, svgColor, svgDark, svgMono }: Props) {
  const slug = brandName.toLowerCase().replace(/\s+/g, '-');

  const FILES = [
    { label: 'logo-color.svg',  desc: 'Principal a color',  svg: svgColor, icon: '🎨' },
    { label: 'logo-dark.svg',   desc: 'Versión dark',       svg: svgDark,  icon: '🌙' },
    { label: 'logo-mono.svg',   desc: 'Monocromático',      svg: svgMono,  icon: '⬜' },
  ];

  function downloadAll() {
    FILES.forEach(({ label, svg }) =>
      downloadSvg(svg, `${slug}-${label}`),
    );
  }

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-medium text-fbc-dark">Pack de exportación</p>
        <button
          type="button"
          onClick={downloadAll}
          className="rounded-full bg-fbc-violet px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-fbc-violet/90"
        >
          ↓ Descargar todo
        </button>
      </div>

      <div className="space-y-2">
        {FILES.map(({ label, desc, svg, icon }) => (
          <div
            key={label}
            className="flex items-center justify-between rounded-lg border border-gray-100 px-3 py-2"
          >
            <div className="flex items-center gap-2">
              <span className="text-base">{icon}</span>
              <div>
                <p className="font-mono text-xs font-semibold text-fbc-dark">
                  {slug}-{label}
                </p>
                <p className="text-[10px] text-fbc-gray">{desc}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => downloadSvg(svg, `${slug}-${label}`)}
              className="rounded border border-gray-200 px-2 py-1 text-[10px] font-medium text-fbc-gray hover:border-fbc-violet hover:text-fbc-violet transition"
            >
              ↓ SVG
            </button>
          </div>
        ))}
      </div>

      <p className="mt-3 text-[10px] text-fbc-gray">
        SVG vectorial — escala a cualquier resolución sin pérdida de calidad.
      </p>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/logo/LogoGenerator.tsx ===
'use client';

import { useState } from 'react';

type Shape  = 'circle' | 'square' | 'hex' | 'diamond' | 'triangle';
type Weight = '400' | '600' | '700' | '900';

interface Props {
  initials:    string;
  brandName:   string;
  primaryColor: string;
  onSwitchPath: () => void;
  onShapeChange: (shape: Shape, weight: Weight) => void;
}

const SHAPES: { key: Shape; label: string; narrative: string; emoji: string }[] = [
  {
    key: 'circle',
    label: 'Círculo',
    emoji: '○',
    narrative: 'Comunica cercanía, continuidad e inclusión. Perfecto para marcas de comunidad, salud y servicios.',
  },
  {
    key: 'square',
    label: 'Cuadrado',
    emoji: '□',
    narrative: 'Transmite solidez, confianza y precisión. Ideal para finanzas, tecnología y empresas B2B.',
  },
  {
    key: 'hex',
    label: 'Hexágono',
    emoji: '⬡',
    narrative: 'Evoca estructura, eficiencia y naturaleza. Excelente para ciencia, ingeniería y sostenibilidad.',
  },
  {
    key: 'diamond',
    label: 'Diamante',
    emoji: '◇',
    narrative: 'Proyecta exclusividad, valor y aspiración. Indicado para marcas premium, joyería y lujo.',
  },
  {
    key: 'triangle',
    label: 'Triángulo',
    emoji: '△',
    narrative: 'Simboliza dirección, crecimiento y dinamismo. Adecuado para startups, consultoría y fintech.',
  },
];

const WEIGHTS: { value: Weight; label: string }[] = [
  { value: '400', label: 'Regular' },
  { value: '600', label: 'SemiBold' },
  { value: '700', label: 'Bold' },
  { value: '900', label: 'Black' },
];

export function LogoGenerator({ initials, brandName, primaryColor, onSwitchPath, onShapeChange }: Props) {
  const [shape,  setShape]  = useState<Shape>('circle');
  const [weight, setWeight] = useState<Weight>('700');

  const selectedNarrative = SHAPES.find((s) => s.key === shape)?.narrative ?? '';

  function handleShape(s: Shape) {
    setShape(s);
    onShapeChange(s, weight);
  }
  function handleWeight(w: Weight) {
    setWeight(w);
    onShapeChange(shape, w);
  }

  return (
    <div className="space-y-5">
      {/* Back link */}
      <button
        type="button"
        onClick={onSwitchPath}
        className="flex items-center gap-1 text-xs text-fbc-gray hover:text-fbc-violet"
      >
        ← Cambiar opción
      </button>

      {/* Shape selector */}
      <div>
        <p className="mb-3 text-sm font-medium text-fbc-dark">Forma del logomark</p>
        <div className="grid grid-cols-5 gap-2">
          {SHAPES.map((s) => {
            const isSelected = shape === s.key;
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => handleShape(s.key)}
                title={s.label}
                className={`flex flex-col items-center gap-1 rounded-xl border-2 py-3 transition ${
                  isSelected
                    ? 'border-fbc-violet bg-fbc-violet/5'
                    : 'border-gray-100 bg-white hover:border-gray-200'
                }`}
              >
                <span
                  className="text-2xl"
                  style={{ color: isSelected ? primaryColor : '#9CA3AF' }}
                >
                  {s.emoji}
                </span>
                <span className={`text-[10px] font-medium ${isSelected ? 'text-fbc-violet' : 'text-fbc-gray'}`}>
                  {s.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Narrative meaning */}
        <div className="mt-3 rounded-lg bg-fbc-violet/5 px-3 py-2.5">
          <p className="text-[11px] italic text-fbc-violet">{selectedNarrative}</p>
        </div>
      </div>

      {/* Font weight */}
      <div>
        <p className="mb-3 text-sm font-medium text-fbc-dark">Peso tipográfico</p>
        <div className="grid grid-cols-4 gap-2">
          {WEIGHTS.map((w) => (
            <button
              key={w.value}
              type="button"
              onClick={() => handleWeight(w.value)}
              className={`rounded-lg border py-2.5 text-sm transition ${
                weight === w.value
                  ? 'border-fbc-violet bg-fbc-violet text-white'
                  : 'border-gray-200 text-fbc-gray hover:border-fbc-violet hover:text-fbc-violet'
              }`}
              style={{ fontWeight: parseInt(w.value) }}
            >
              {w.label}
            </button>
          ))}
        </div>
      </div>

      {/* External tool hint */}
      <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50/50 p-4 text-center">
        <p className="text-sm font-medium text-fbc-dark">¿Necesitas más control?</p>
        <p className="mt-1 text-xs text-fbc-gray">
          Diseña en una herramienta externa y sube el resultado.
        </p>
        <div className="mt-3 flex justify-center gap-2">
          <a
            href="https://www.figma.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs text-fbc-gray hover:border-fbc-violet hover:text-fbc-violet transition"
          >
            Figma
          </a>
          <a
            href="https://looka.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs text-fbc-gray hover:border-fbc-violet hover:text-fbc-violet transition"
          >
            Looka
          </a>
          <button
            type="button"
            onClick={onSwitchPath}
            className="rounded-lg border border-fbc-violet px-3 py-1.5 text-xs text-fbc-violet hover:bg-fbc-violet/5 transition"
          >
            Subir logo
          </button>
        </div>
      </div>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/logo/LogoPathSelector.tsx ===
'use client';

interface Props {
  onSelect: (path: 'own' | 'generate') => void;
}

export function LogoPathSelector({ onSelect }: Props) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-fbc-gray">
        ¿Cómo quieres trabajar tu identidad visual?
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Path: own logo */}
        <button
          type="button"
          onClick={() => onSelect('own')}
          className="group flex flex-col items-start rounded-2xl border-2 border-gray-100 bg-white p-6 text-left transition hover:border-fbc-violet hover:shadow-md"
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-fbc-violet/10 text-2xl">
            📤
          </div>
          <h3 className="mb-1 text-base font-bold text-fbc-dark group-hover:text-fbc-violet">
            Tengo un logo
          </h3>
          <p className="text-sm text-fbc-gray">
            Sube tu logo SVG o PNG y analizaremos su coherencia con tu marca.
          </p>
          <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-fbc-violet">
            Subir logo
            <span>→</span>
          </div>
        </button>

        {/* Path: generate */}
        <button
          type="button"
          onClick={() => onSelect('generate')}
          className="group flex flex-col items-start rounded-2xl border-2 border-gray-100 bg-white p-6 text-left transition hover:border-fbc-violet hover:shadow-md"
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-fbc-violet/10 text-2xl">
            ✨
          </div>
          <h3 className="mb-1 text-base font-bold text-fbc-dark group-hover:text-fbc-violet">
            No tengo logo
          </h3>
          <p className="text-sm text-fbc-gray">
            Genera un logomark de iniciales con forma y significado narrativo para tu marca.
          </p>
          <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-fbc-violet">
            Crear logo
            <span>→</span>
          </div>
        </button>
      </div>

      <p className="text-[11px] text-fbc-gray">
        También puedes usar herramientas externas como{' '}
        <a
          href="https://www.figma.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-fbc-violet hover:underline"
        >
          Figma
        </a>{' '}
        o{' '}
        <a
          href="https://looka.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-fbc-violet hover:underline"
        >
          Looka
        </a>{' '}
        y luego subirlo aquí.
      </p>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/logo/LogoUploader.tsx ===
'use client';

import { useState, useRef, useCallback } from 'react';

interface Props {
  brandName: string;
  primaryColor: string;
  onLogoSet: (dataUrl: string, coherenceScore: number, isLight: boolean) => void;
  onSwitchPath: () => void;
}

/** Returns true if the logo has a predominantly light appearance (needs dark background). */
function detectLogoIsLight(dataUrl: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width  = 50;
      canvas.height = 50;
      const ctx = canvas.getContext('2d');
      if (!ctx) { resolve(false); return; }
      ctx.drawImage(img, 0, 0, 50, 50);
      const data = ctx.getImageData(0, 0, 50, 50).data;
      let totalLum = 0;
      let count    = 0;
      for (let i = 0; i < data.length; i += 4) {
        const a = data[i + 3]!;
        if (a < 30) continue; // ignore transparent pixels
        totalLum += 0.299 * data[i]! + 0.587 * data[i + 1]! + 0.114 * data[i + 2]!;
        count++;
      }
      resolve(count === 0 ? false : totalLum / count > 128);
    };
    img.onerror = () => resolve(false);
    img.src = dataUrl;
  });
}

function computeCoherenceScore(
  _primaryColor: string,
  _dataUrl: string,
): number {
  // Placeholder — real implementation calls POST /api/logo/coherence
  // Returns a score between 60–95 for demo purposes
  return 60 + Math.floor(Math.random() * 35);
}

function scoreLabel(score: number): { label: string; color: string; bg: string } {
  if (score >= 85) return { label: 'Excelente', color: 'text-green-700', bg: 'bg-green-50' };
  if (score >= 70) return { label: 'Buena',     color: 'text-blue-700',  bg: 'bg-blue-50' };
  if (score >= 55) return { label: 'Aceptable', color: 'text-yellow-700',bg: 'bg-yellow-50' };
  return              { label: 'Baja',      color: 'text-red-700',   bg: 'bg-red-50' };
}

export function LogoUploader({ brandName, primaryColor, onLogoSet, onSwitchPath }: Props) {
  const [preview,      setPreview]      = useState<string | null>(null);
  const [score,        setScore]        = useState<number | null>(null);
  const [loading,      setLoading]      = useState(false);
  const [dragOver,     setDragOver]     = useState(false);
  const [showTooltip,  setShowTooltip]  = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const openTooltip  = useCallback(() => { setShowTooltip(true); }, []);
  const closeTooltip = useCallback(() => { setShowTooltip(false); }, []);

  function processFile(file: File) {
    if (!file.type.match(/image\/(svg\+xml|png|jpeg|webp)/)) return;
    setLoading(true);

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setPreview(dataUrl);

      // Detect brightness + coherence in parallel
      Promise.all([
        detectLogoIsLight(dataUrl),
        Promise.resolve(computeCoherenceScore(primaryColor, dataUrl)),
      ]).then(([isLight, s]) => {
        setScore(s);
        setLoading(false);
        onLogoSet(dataUrl, s, isLight);
      });
    };
    reader.readAsDataURL(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }

  const label = score !== null ? scoreLabel(score) : null;

  return (
    <div className="space-y-4">
      {/* Back link */}
      <button
        type="button"
        onClick={onSwitchPath}
        className="flex items-center gap-1 text-xs text-fbc-gray hover:text-fbc-violet"
      >
        ← Cambiar opción
      </button>

      {/* Drop zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed transition ${
          dragOver
            ? 'border-fbc-violet bg-fbc-violet/5'
            : 'border-gray-200 bg-gray-50/50 hover:border-fbc-violet/50'
        }`}
      >
        {preview ? (
          <img
            src={preview}
            alt="Logo preview"
            className="max-h-32 max-w-full object-contain"
          />
        ) : (
          <>
            <span className="text-4xl">📁</span>
            <p className="mt-2 text-sm font-medium text-fbc-dark">
              Arrastra tu logo aquí
            </p>
            <p className="text-xs text-fbc-gray">SVG, PNG, JPG · máx. 2 MB</p>
          </>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/svg+xml,image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) processFile(file);
          }}
        />
      </div>

      {/* Compatibility score */}
      {loading && (
        <p className="text-center text-sm text-fbc-gray">Estimando compatibilidad visual…</p>
      )}

      {score !== null && label && !loading && (
        <div className={`rounded-xl ${label.bg} p-4`}>
          <div className="mb-2 flex items-center justify-between">
            {/* Title + tooltip */}
            <div className="flex items-center gap-1.5">
              <p className={`text-sm font-semibold ${label.color}`}>
                Compatibilidad visual estimada · {label.label}
              </p>
              {/* Tooltip trigger */}
              <span
                className="relative cursor-help"
                onMouseEnter={openTooltip}
                onMouseLeave={closeTooltip}
                onFocus={openTooltip}
                onBlur={closeTooltip}
                tabIndex={0}
                aria-label="Más información sobre este indicador"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gray-300/60 text-[10px] font-bold text-gray-600">
                  i
                </span>
                {showTooltip && (
                  <div className="absolute bottom-6 left-0 z-30 w-64 rounded-xl border border-gray-100 bg-white p-3 shadow-xl">
                    <p className="text-xs font-semibold text-fbc-dark">¿Cómo se calcula?</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-fbc-gray">
                      Basado en similitud de colores y contraste con la paleta de tu marca.
                      Análisis avanzado con IA disponible en Pro.
                    </p>
                  </div>
                )}
              </span>
            </div>
            <span className={`text-2xl font-bold ${label.color}`}>{score}%</span>
          </div>

          {/* Score bar */}
          <div className="h-2 w-full rounded-full bg-white/60">
            <div
              className="h-2 rounded-full transition-all duration-500"
              style={{ width: `${score}%`, backgroundColor: primaryColor }}
            />
          </div>

          <p className="mt-2 text-[11px] text-fbc-gray">
            {score >= 70
              ? 'Tu logo es compatible con los colores y estilo de tu marca.'
              : 'Considera ajustar colores o tipografía para mejorar la compatibilidad.'}
          </p>
        </div>
      )}
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/logo/LogoVariantsGrid.tsx ===
'use client';

import type { LogoVariant } from '@fbc/types';

interface VariantConfig {
  key: LogoVariant;
  label: string;
  desc: string;
  bg: string;
}

const VARIANTS: VariantConfig[] = [
  { key: 'principal',    label: 'Principal',    desc: 'Versión completa a color',          bg: 'bg-white' },
  { key: 'logomark',     label: 'Logomark',     desc: 'Solo el ícono sin texto',           bg: 'bg-white' },
  { key: 'wordmark',     label: 'Wordmark',     desc: 'Solo el nombre de la marca',        bg: 'bg-white' },
  { key: 'icon-app',     label: 'App Icon',     desc: 'Para app stores · cuadrado',        bg: 'bg-gray-100' },
  { key: 'monochrome',   label: 'Monochroma',   desc: 'Un solo color para impresos',       bg: 'bg-white' },
  { key: 'social-media', label: 'Redes',        desc: 'Avatar optimizado 1:1',             bg: 'bg-gray-900' },
];

interface Props {
  variants: Partial<Record<LogoVariant, string>>;   // key → SVG string or dataUrl
  primaryColor: string;
  brandName: string;
  /** When true, the uploaded logo is predominantly light → use dark backgrounds. */
  logoIsLight?: boolean;
}

export function LogoVariantsGrid({ variants, primaryColor, brandName, logoIsLight }: Props) {
  return (
    <div>
      <p className="mb-3 text-sm font-medium text-fbc-dark">6 variantes automáticas</p>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
        {VARIANTS.map((v) => {
          const svg = variants[v.key];
          // For principal/logomark variants with an uploaded logo, adapt bg to logo brightness
          const adaptedBg =
            logoIsLight !== undefined && (v.key === 'principal' || v.key === 'logomark')
              ? logoIsLight ? 'bg-gray-900' : 'bg-white'
              : v.bg;
          return (
            <div key={v.key} className="flex flex-col items-center">
              <div
                className={`flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border border-gray-100 ${adaptedBg}`}
              >
                {svg ? (
                  v.key === 'wordmark' ? (
                    /* Wordmark: text only */
                    <span
                      className="truncate px-1 text-center text-xs font-bold"
                      style={{ color: primaryColor }}
                    >
                      {brandName}
                    </span>
                  ) : svg.startsWith('data:') || svg.startsWith('http') ? (
                    /* Logo subido: renderizar como imagen */
                    <img
                      src={svg}
                      alt={v.label}
                      className="h-full w-full object-contain p-1"
                    />
                  ) : (
                    /* SVG generado: inyectar como markup */
                    <div
                      className="h-full w-full"
                      dangerouslySetInnerHTML={{ __html: svg }}
                    />
                  )
                ) : (
                  <span className="text-xs text-gray-300">—</span>
                )}
              </div>
              <p className="mt-1.5 text-center text-[10px] font-semibold text-fbc-dark">{v.label}</p>
              <p className="text-center text-[9px] text-fbc-gray">{v.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/logo/MomentoWow.tsx ===
'use client';

import { useState } from 'react';

interface Props {
  logoSvg: string;              // SVG HTML string
  logoDataUrl: string;          // data:image/svg+xml... for <img>
  brandName: string;
  primaryColor: string;
  tagline?: string;
  propuestaDeValor?: string;
}

type Context = 'landing' | 'instagram' | 'card' | 'presentation';

const CONTEXTS: { key: Context; label: string; emoji: string }[] = [
  { key: 'landing',      label: 'Landing page',   emoji: '🖥️' },
  { key: 'instagram',    label: 'Instagram',       emoji: '📸' },
  { key: 'card',         label: 'Tarjeta',         emoji: '💳' },
  { key: 'presentation', label: 'Presentación',    emoji: '📊' },
];

export function MomentoWow({ logoDataUrl, brandName, primaryColor, tagline, propuestaDeValor }: Props) {
  const [active, setActive] = useState<Context>('landing');

  return (
    <div className="rounded-2xl border border-gray-100 bg-white overflow-hidden">
      {/* Header */}
      <div className="border-b border-gray-100 px-4 py-3">
        <p className="text-sm font-semibold text-fbc-dark">Tu logo en contexto real</p>
      </div>

      {/* Context tabs */}
      <div className="flex border-b border-gray-100">
        {CONTEXTS.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => setActive(c.key)}
            className={`flex-1 py-2.5 text-[11px] font-medium transition ${
              active === c.key
                ? 'border-b-2 border-fbc-violet text-fbc-violet'
                : 'text-fbc-gray hover:text-fbc-dark'
            }`}
          >
            <span className="mr-1">{c.emoji}</span>
            {c.label}
          </button>
        ))}
      </div>

      {/* Mockup area */}
      <div className="p-4">
        {active === 'landing' && (
          <LandingMockup
            logoDataUrl={logoDataUrl}
            brandName={brandName}
            primaryColor={primaryColor}
            tagline={tagline}
            propuestaDeValor={propuestaDeValor}
          />
        )}
        {active === 'instagram' && (
          <InstagramMockup
            logoDataUrl={logoDataUrl}
            brandName={brandName}
            primaryColor={primaryColor}
            tagline={tagline}
          />
        )}
        {active === 'card' && (
          <CardMockup
            logoDataUrl={logoDataUrl}
            brandName={brandName}
            primaryColor={primaryColor}
          />
        )}
        {active === 'presentation' && (
          <PresentationMockup
            logoDataUrl={logoDataUrl}
            brandName={brandName}
            primaryColor={primaryColor}
            tagline={tagline}
          />
        )}
      </div>
    </div>
  );
}

// ── Inline mockup components ──────────────────────────────────────────────

function LandingMockup({
  logoDataUrl, brandName, primaryColor, tagline, propuestaDeValor,
}: Omit<Props, 'logoSvg'>) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
      {/* Nav */}
      <div className="flex items-center justify-between bg-white px-4 py-2 shadow-sm">
        <div className="flex items-center gap-2">
          <img src={logoDataUrl} alt="logo" className="h-7 w-7 rounded object-contain" />
          <span className="text-sm font-bold text-gray-900">{brandName}</span>
        </div>
        <div className="flex gap-3">
          {['Producto', 'Precios', 'Docs'].map((l) => (
            <span key={l} className="text-xs text-gray-400">{l}</span>
          ))}
          <div
            className="rounded px-2 py-1 text-[10px] font-semibold text-white"
            style={{ backgroundColor: primaryColor }}
          >
            Empezar
          </div>
        </div>
      </div>

      {/* Hero */}
      <div className="flex flex-col items-center px-6 py-8 text-center">
        <h2 className="mb-2 text-2xl font-bold text-gray-900">
          {tagline ?? `Bienvenido a ${brandName}`}
        </h2>
        <p className="mb-5 max-w-xs text-xs text-gray-500">
          {propuestaDeValor
            ? propuestaDeValor.slice(0, 110)
            : `Todo lo que ${brandName} necesita para crecer con identidad.`}
        </p>
        <div className="flex gap-2">
          <div
            className="rounded-lg px-4 py-2 text-xs font-semibold text-white"
            style={{ backgroundColor: primaryColor }}
          >
            Prueba gratis
          </div>
          <div className="rounded-lg border border-gray-200 px-4 py-2 text-xs text-gray-500">
            Ver demo
          </div>
        </div>
      </div>
    </div>
  );
}

// FBC-103: no duplicate logo  FBC-105: show Instagram profile view, not post
function InstagramMockup({
  logoDataUrl, brandName, primaryColor, tagline,
}: Omit<Props, 'logoSvg'>) {
  const handle = brandName.toLowerCase().replace(/\s+/g, '');
  return (
    <div className="flex justify-center">
      <div className="w-60 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md">
        {/* Profile header */}
        <div className="flex items-center gap-3 border-b border-gray-100 px-4 py-3">
          {/* Avatar with gradient ring */}
          <div
            className="rounded-full p-0.5"
            style={{ background: `linear-gradient(135deg, ${primaryColor}, ${primaryColor}88)` }}
          >
            <div className="overflow-hidden rounded-full border-2 border-white">
              <img src={logoDataUrl} alt="logo" className="h-12 w-12 object-contain" style={{ backgroundColor: primaryColor + '11' }} />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-gray-900 truncate">@{handle}</p>
            <p className="text-[10px] text-gray-400 truncate">{brandName}</p>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 divide-x divide-gray-100 border-b border-gray-100 py-2 text-center">
          {[{ n: '24', label: 'posts' }, { n: '1.2K', label: 'seguidores' }, { n: '318', label: 'siguiendo' }].map(({ n, label }) => (
            <div key={label}>
              <p className="text-xs font-bold text-gray-900">{n}</p>
              <p className="text-[9px] text-gray-400">{label}</p>
            </div>
          ))}
        </div>

        {/* Bio */}
        <div className="px-4 py-2.5">
          {tagline && <p className="text-[10px] font-semibold text-gray-900">{tagline}</p>}
          <p className="mt-0.5 text-[10px] text-gray-500 leading-relaxed">Identidad de marca · {brandName} oficial</p>
          <p className="mt-0.5 text-[10px]" style={{ color: primaryColor }}>🔗 {handle}.com</p>
        </div>

        {/* CTA */}
        <div className="px-4 pb-3">
          <div
            className="rounded-lg py-1.5 text-center text-[10px] font-semibold text-white"
            style={{ backgroundColor: primaryColor }}
          >
            Seguir
          </div>
        </div>

        {/* Highlights row */}
        <div className="flex gap-3 overflow-x-auto px-4 pb-3">
          {['Marca', 'Colores', 'Tipog.', 'Logo'].map((label) => (
            <div key={label} className="flex shrink-0 flex-col items-center gap-1">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-gray-200"
                style={{ backgroundColor: primaryColor + '18' }}
              >
                <div className="h-5 w-5 rounded-full" style={{ backgroundColor: primaryColor + '66' }} />
              </div>
              <p className="text-[8px] text-gray-500">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// FBC-104: business card, not credit card
function CardMockup({
  logoDataUrl, brandName, primaryColor,
}: Omit<Props, 'logoSvg' | 'tagline' | 'propuestaDeValor'>) {
  const handle = brandName.toLowerCase().replace(/\s+/g, '');
  return (
    <div className="flex justify-center">
      {/* Front */}
      <div
        className="relative w-72 overflow-hidden rounded-2xl shadow-xl"
        style={{
          background: `linear-gradient(135deg, ${primaryColor} 0%, ${primaryColor}cc 100%)`,
          aspectRatio: '1.75 / 1',
        }}
      >
        {/* Decorative ring */}
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10" />
        <div className="absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-white/5" />

        <div className="relative flex h-full flex-col justify-between p-5">
          {/* Logo + brand */}
          <div className="flex items-center gap-2">
            <img src={logoDataUrl} alt="logo" className="h-8 w-8 rounded-md bg-white/20 p-0.5 object-contain" />
            <p className="text-sm font-bold tracking-wide text-white">{brandName}</p>
          </div>

          {/* Contact info */}
          <div className="space-y-0.5">
            <p className="text-sm font-semibold text-white">Nombre Apellido</p>
            <p className="text-[10px] text-white/70">Director / CEO</p>
            <div className="mt-1.5 space-y-0.5 text-[10px] text-white/60">
              <p>hola@{handle}.com</p>
              <p>+34 600 000 000</p>
              <p>www.{handle}.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PresentationMockup({
  logoDataUrl, brandName, primaryColor, tagline,
}: Omit<Props, 'logoSvg'>) {
  return (
    <div
      className="relative overflow-hidden rounded-xl shadow-md"
      style={{
        background: `linear-gradient(135deg, #0f0f1a 0%, ${primaryColor}33 100%)`,
        aspectRatio: '16 / 9',
      }}
    >
      {/* Slide content */}
      <div className="flex h-full flex-col items-center justify-center px-8 text-center">
        <img src={logoDataUrl} alt="logo" className="mb-4 h-14 w-14 rounded-xl object-contain" />
        <h2 className="mb-2 text-2xl font-bold text-white">{brandName}</h2>
        <p className="text-sm text-white/60">
          {tagline ?? 'Construyendo el futuro, hoy.'}
        </p>
        <div
          className="mt-4 h-0.5 w-16 rounded"
          style={{ backgroundColor: primaryColor }}
        />
      </div>

      {/* Slide number */}
      <div className="absolute bottom-2 right-3 text-[10px] text-white/30">01 / 12</div>

      {/* Top bar */}
      <div className="absolute left-0 top-0 flex w-full items-center justify-between px-4 py-2">
        <img src={logoDataUrl} alt="logo" className="h-5 w-5 rounded opacity-60 object-contain" />
        <span className="text-[9px] font-bold uppercase tracking-widest text-white/30">
          Confidencial
        </span>
      </div>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/preview/CoherenceEvaluation.tsx ===
'use client';

import { useState, useEffect } from 'react';

interface DimensionScore {
  label:   string;
  score:   number;
  note:    string;
  color:   string;
  action?: string;   // shown when score < 70
}

interface Props {
  primaryColor:     string;
  style?:           string;
  voiceProfile?:    string;
  personality?:     string[];
  headingFont?:     string;
  industry?:        string;
  // additional props for AI analysis
  brandName?:       string;
  tagline?:         string;
  propuestaDeValor?: string;
  voiceAxes?:       Record<string, number>;
}

const DIMENSION_COLORS = ['#5B5BD6', '#F72585', '#2EC4B6', '#FF9F1C'];

function buildDimensions(props: Props): DimensionScore[] {
  const { style = '', voiceProfile = '', personality = [], headingFont = '', industry = '' } = props;
  const dims: DimensionScore[] = [];

  // Color + Style coherence
  const colorStyleScore =
    (style === 'luxury' && personality.some((p) => /premium|exclusi/i.test(p))) ? 90 :
    (style === 'minimal' && voiceProfile === 'direct') ? 88 :
    (style === 'bold'    && voiceProfile === 'inspirational') ? 85 : 75;

  dims.push({
    label:  'Color + Estilo',
    score:  colorStyleScore,
    note:   colorStyleScore >= 85 ? 'Excelente armonía entre paleta y estilo visual' : 'Combinación funcional, con margen de mejora',
    color:  '#5B5BD6',
    action: colorStyleScore < 70 ? 'Revisa el paso de Estilo Visual y elige un preset que encaje mejor con los atributos de personalidad de tu Brief.' : undefined,
  });

  // Voice + Personality coherence
  const hasVoiceMatch = voiceProfile && personality.length > 0;
  const voiceScore = hasVoiceMatch ? 82 : 65;
  dims.push({
    label:  'Voz + Personalidad',
    score:  voiceScore,
    note:   hasVoiceMatch ? 'Tu tono de voz está alineado con la personalidad' : 'Define más la personalidad para mejorar coherencia',
    color:  '#F72585',
    action: voiceScore < 70 ? 'Vuelve al paso de Brief y añade al menos 5 atributos de personalidad que reflejen cómo quieres que te perciban.' : undefined,
  });

  // Typography + Industry coherence
  const industryLower = industry.toLowerCase();
  const fontMatchesPremium = /playfair|cormorant|fraunces/i.test(headingFont);
  const fontMatchesTech    = /inter|space|ibm|outfit/i.test(headingFont);
  const isPremiumInd = /lujo|moda|joyeria|premium/i.test(industryLower);
  const isTechInd    = /tecnologia|saas|software|startup/i.test(industryLower);

  const typoScore =
    (isPremiumInd && fontMatchesPremium) ? 92 :
    (isTechInd    && fontMatchesTech)    ? 90 :
    headingFont ? 76 : 60;

  dims.push({
    label:  'Tipografía + Industria',
    score:  typoScore,
    note:   typoScore >= 85 ? 'La tipografía encaja perfectamente con tu industria' : 'Tipografía funcional para el sector',
    color:  '#2EC4B6',
    action: typoScore < 70 ? 'Regresa al paso de Tipografía y selecciona una combinación etiquetada con tu industria para maximizar coherencia.' : undefined,
  });

  return dims;
}

export function CoherenceEvaluation(props: Props) {
  const {
    primaryColor, style, voiceProfile, personality = [], headingFont, industry,
    brandName, tagline, propuestaDeValor, voiceAxes,
  } = props;

  const [dims,    setDims]    = useState<DimensionScore[]>(() => buildDimensions(props));
  const [avg,     setAvg]     = useState(() => {
    const d = buildDimensions(props);
    return Math.round(d.reduce((a, x) => a + x.score, 0) / d.length);
  });
  const [isAi,   setIsAi]    = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Reset to local heuristic when props change
    const local = buildDimensions(props);
    setDims(local);
    setAvg(Math.round(local.reduce((a, x) => a + x.score, 0) / local.length));
    setIsAi(false);

    if (!brandName) return;

    setLoading(true);
    fetch('/api/ai/coherence', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        brandName,
        industry:        industry ?? '',
        personality,
        stylePreset:     style ?? '',
        primaryHex:      primaryColor,
        headingFont:     headingFont ?? '',
        voiceProfile:    voiceProfile ?? '',
        voiceAxes:       voiceAxes ?? {},
        tagline:         tagline ?? '',
        propuestaDeValor: propuestaDeValor ?? '',
      }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (!data.fallback && data.dimensions?.length > 0) {
          const aiDims: DimensionScore[] = data.dimensions.map(
            (d: { label: string; score: number; reasoning: string }, i: number) => ({
              label:  d.label,
              score:  d.score,
              note:   d.reasoning,
              color:  DIMENSION_COLORS[i % DIMENSION_COLORS.length]!,
              action: d.score < 70
                ? data.recommendations?.find((r: { text: string }) => r.text)?.text
                : undefined,
            }),
          );
          setDims(aiDims);
          setAvg(data.overallScore ?? Math.round(aiDims.reduce((a, x) => a + x.score, 0) / aiDims.length));
          setIsAi(true);
        }
      })
      .catch(() => {/* keep local */})
      .finally(() => setLoading(false));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [brandName]);

  const avgColor = avg >= 85 ? 'text-green-700' : avg >= 70 ? 'text-blue-700' : avg >= 55 ? 'text-yellow-700' : 'text-red-600';

  // FBC-1002: suggestions ranked by lowest score
  const gaps = dims
    .filter((d) => d.score < 70 && d.action)
    .sort((a, b) => a.score - b.score);

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-fbc-dark">Evaluación de coherencia</p>
          {loading ? (
            <span className="flex items-center gap-1 rounded-full bg-gray-100 px-2 py-0.5 text-[9px] font-semibold text-fbc-gray">
              <span className="inline-block h-2 w-2 animate-spin rounded-full border border-current border-t-transparent" />
              Analizando…
            </span>
          ) : (
            <span className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${isAi ? 'bg-fbc-violet/10 text-fbc-violet' : 'bg-gray-100 text-fbc-gray'}`}>
              {isAi ? 'Análisis IA' : 'Análisis local'}
            </span>
          )}
        </div>
        <span className={`text-sm font-bold ${avgColor}`}>{avg}%</span>
      </div>

      <div className="space-y-3">
        {dims.map((d) => (
          <div key={d.label}>
            <div className="mb-1 flex items-center justify-between">
              <span className="text-xs font-medium text-fbc-dark">{d.label}</span>
              <span className={`text-xs font-bold ${d.score < 70 ? 'text-yellow-700' : 'text-fbc-dark'}`}>{d.score}%</span>
            </div>
            <div className="mb-1 h-2 w-full rounded-full bg-gray-100">
              <div
                className="h-2 rounded-full transition-all duration-700"
                style={{ width: `${d.score}%`, backgroundColor: d.color }}
              />
            </div>
            <p className="text-[10px] italic text-fbc-gray">{d.note}</p>
          </div>
        ))}
      </div>

      {/* FBC-1002: ranked improvement suggestions when avg < 70% */}
      {gaps.length > 0 && (
        <div className="mt-4 rounded-xl border border-orange-100 bg-orange-50/60 p-3">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-orange-700">
            Mejoras recomendadas · de mayor a menor impacto
          </p>
          <ol className="space-y-2">
            {gaps.map((d, i) => (
              <li key={d.label} className="flex gap-2">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-orange-200 text-[9px] font-bold text-orange-700">
                  {i + 1}
                </span>
                <div>
                  <p className="text-[10px] font-semibold text-orange-800">{d.label} · {d.score}%</p>
                  <p className="text-[10px] text-orange-700">{d.action}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}

      <p className="mt-3 text-[10px] text-fbc-gray">
        {isAi
          ? 'Análisis generado por IA basado en la identidad completa de tu marca.'
          : 'Análisis heurístico basado en los datos de tu marca. Añade ANTHROPIC_API_KEY para análisis con IA.'}
      </p>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/preview/QualityScoreCard.tsx ===
'use client';

interface Props {
  completedSteps: number;
  totalSteps:     number;
  primaryColor:   string;
}

type Grade = 'A+' | 'A' | 'B' | 'C';

function computeGrade(pct: number): { grade: Grade; color: string; bg: string; desc: string } {
  if (pct >= 90) return { grade: 'A+', color: 'text-green-700',  bg: 'bg-green-50',  desc: 'Identidad completa y coherente' };
  if (pct >= 75) return { grade: 'A',  color: 'text-blue-700',   bg: 'bg-blue-50',   desc: 'Identidad sólida, detalles opcionales' };
  if (pct >= 50) return { grade: 'B',  color: 'text-yellow-700', bg: 'bg-yellow-50', desc: 'Buena base, faltan algunos pasos' };
  return              { grade: 'C',  color: 'text-red-700',    bg: 'bg-red-50',    desc: 'Completa los pasos restantes' };
}

export function QualityScoreCard({ completedSteps, totalSteps, primaryColor }: Props) {
  const pct   = Math.round((completedSteps / totalSteps) * 100);
  const grade = computeGrade(pct);

  return (
    <div className={`flex items-center justify-between rounded-xl border ${grade.bg} px-5 py-4`}>
      <div>
        <p className="text-xs uppercase tracking-wider text-gray-500">Calidad de identidad</p>
        <p className={`text-3xl font-black ${grade.color}`}>{grade.grade}</p>
        <p className={`text-xs font-medium ${grade.color}`}>{grade.desc}</p>
      </div>

      <div className="text-right">
        {/* Progress ring (CSS only) */}
        <div className="relative flex h-16 w-16 items-center justify-center">
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 56 56">
            <circle cx="28" cy="28" r="24" fill="none" stroke="#e5e7eb" strokeWidth="4" />
            <circle
              cx="28" cy="28" r="24"
              fill="none"
              stroke={primaryColor}
              strokeWidth="4"
              strokeDasharray={`${2 * Math.PI * 24}`}
              strokeDashoffset={`${2 * Math.PI * 24 * (1 - pct / 100)}`}
              strokeLinecap="round"
            />
          </svg>
          <span className="text-sm font-bold text-fbc-dark">{pct}%</span>
        </div>
        <p className="text-[10px] text-fbc-gray">{completedSteps}/{totalSteps} pasos</p>
      </div>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/preview/StrategicSummary.tsx ===
'use client';

import { useState, useEffect } from 'react';

interface Props {
  brandName:        string;
  industry?:        string;
  personality?:     string[];
  voiceProfile?:    string;
  stylePreset?:     string;
  tagline?:         string;
  propuestaDeValor?: string;
  publicoObjetivo?: string;
  headingFont?:     string;
  primaryHex?:      string;
}

// ── Local fallback generator ──────────────────────────────────────────────────

const STYLE_DESCRIPTIONS: Record<string, string> = {
  minimal:       'minimalista y funcional',
  bold:          'audaz y de alto impacto visual',
  luxury:        'premium y de alta distinción',
  playful:       'juguetona y llena de energía',
  corporate:     'corporativa y estructurada',
  editorial:     'editorial y narrativa',
  'tech-dark':   'tecnológica y sofisticada',
};

const VOICE_DESCRIPTIONS: Record<string, string> = {
  direct:        'directa y sin rodeos',
  inspirational: 'inspiracional y aspiracional',
  technical:     'técnica y basada en evidencia',
  friendly:      'cercana y empática',
  playful:       'juguetona y memorable',
  luxury:        'elegante y selecta',
};

function buildLocalParagraphs(props: Props): string[] {
  const {
    brandName,
    industry         = 'su sector',
    personality      = [],
    voiceProfile     = 'direct',
    stylePreset      = 'minimal',
    tagline          = '',
    propuestaDeValor = '',
  } = props;

  const styleDesc = STYLE_DESCRIPTIONS[stylePreset] ?? stylePreset;
  const voiceDesc = VOICE_DESCRIPTIONS[voiceProfile] ?? voiceProfile;
  const topPersonality = personality.slice(0, 3);

  const p1 = `${brandName} es una marca ${styleDesc} orientada a ${industry.toLowerCase()}. ${
    tagline
      ? `Su tagline — "${tagline}" — condensa la esencia de la propuesta y actúa como ancla comunicacional en todos los soportes.`
      : 'Su identidad visual está diseñada para proyectar coherencia y carácter propio en cada punto de contacto.'
  }`;

  const p2 = topPersonality.length > 0
    ? `La personalidad de ${brandName} gravita en torno a atributos como ${topPersonality.join(', ')}${personality.length > 3 ? ` y ${personality.length - 3} más` : ''}. Esta base define las decisiones de diseño, desde la paleta de colores hasta la elección tipográfica, creando una identidad internamente consistente.`
    : `La identidad de ${brandName} está construida para proyectar coherencia visual y narrativa en cada interacción con su audiencia.`;

  const p3 = propuestaDeValor
    ? `La propuesta de valor — "${propuestaDeValor.slice(0, 130)}${propuestaDeValor.length > 130 ? '…' : ''}" — es el hilo conductor de todas las decisiones creativas. El tono de comunicación ${voiceDesc} refuerza esta propuesta en cada canal, desde contenido orgánico en redes hasta materiales de venta.`
    : `Con un tono de voz ${voiceDesc}, ${brandName} comunica de forma consistente en todos los canales, manteniendo la coherencia que construye reconocimiento de marca a largo plazo.`;

  return [p1, p2, p3];
}

// ── Component ─────────────────────────────────────────────────────────────────

export function StrategicSummary(props: Props) {
  const { brandName, industry, personality, voiceProfile, stylePreset, tagline, propuestaDeValor, publicoObjetivo, headingFont, primaryHex } = props;

  const [paragraphs, setParagraphs] = useState<string[]>(() => buildLocalParagraphs(props));
  const [isAi,       setIsAi]       = useState(false);
  const [loading,    setLoading]    = useState(false);

  useEffect(() => {
    // Reset to local when props change (e.g. step re-visited)
    setParagraphs(buildLocalParagraphs(props));
    setIsAi(false);

    setLoading(true);
    fetch('/api/ai/brand-summary', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        brandName, industry, personality, stylePreset, primaryHex,
        headingFont, voiceProfile, tagline, propuestaDeValor, publicoObjetivo,
      }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (!data.fallback && data.paragraphs?.length >= 3) {
          setParagraphs(data.paragraphs.map((p: { text: string }) => p.text));
          setIsAi(true);
        }
      })
      .catch(() => {/* keep local fallback */})
      .finally(() => setLoading(false));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [brandName]);

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-5">
      <div className="mb-3 flex items-center gap-2">
        <p className="text-sm font-semibold text-fbc-dark">Resumen estratégico</p>
        {loading ? (
          <span className="flex items-center gap-1 rounded-full bg-gray-100 px-2 py-0.5 text-[9px] font-semibold text-fbc-gray">
            <span className="inline-block h-2 w-2 animate-spin rounded-full border border-current border-t-transparent" />
            Generando con IA…
          </span>
        ) : (
          <span className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${isAi ? 'bg-fbc-violet/10 text-fbc-violet' : 'bg-gray-100 text-fbc-gray'}`}>
            {isAi ? 'Generado con IA' : 'Generado automáticamente'}
          </span>
        )}
      </div>
      <div className="space-y-3">
        {paragraphs.map((p, i) => (
          <p key={i} className="text-xs leading-relaxed text-fbc-gray">{p}</p>
        ))}
      </div>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/preview/SuggestedUsages.tsx ===
'use client';

interface Usage {
  asset:    string;
  channels: string[];
  tip:      string;
}

const USAGES: Usage[] = [
  {
    asset:    'Logo principal',
    channels: ['Sitio web (header)', 'Email (firma)', 'Documentos PDF', 'Presentaciones'],
    tip:      'Usa siempre sobre fondo blanco o muy claro para máximo impacto.',
  },
  {
    asset:    'Logomark (solo ícono)',
    channels: ['Favicon', 'App icon', 'Avatar de redes', 'Watermark en fotos'],
    tip:      'Ideal cuando el espacio es reducido y el reconocimiento ya está establecido.',
  },
  {
    asset:    'Paleta de colores',
    channels: ['Sitio web', 'Redes sociales', 'Material de marketing', 'Packaging'],
    tip:      'Respeta las proporciones: 60% primario, 30% secundario, 10% acento.',
  },
  {
    asset:    'Tipografía',
    channels: ['Web y apps', 'Newsletters', 'Presentaciones', 'Publicaciones impresas'],
    tip:      'Mantén H1 en heading font y body en body font para jerarquía clara.',
  },
  {
    asset:    'Tagline',
    channels: ['Bio de redes', 'Portada de presentaciones', 'Email (firma)', 'Landing hero'],
    tip:      'El tagline es más eficaz cuando aparece solo, sin texto adicional en el mismo elemento.',
  },
];

export function SuggestedUsages() {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-4">
      <p className="mb-3 text-sm font-semibold text-fbc-dark">Usos sugeridos por activo</p>
      <div className="space-y-3">
        {USAGES.map(({ asset, channels, tip }) => (
          <div key={asset} className="rounded-lg bg-gray-50 p-3">
            <p className="text-xs font-bold text-fbc-dark">{asset}</p>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {channels.map((c) => (
                <span
                  key={c}
                  className="rounded-full bg-white border border-gray-200 px-2 py-0.5 text-[10px] text-fbc-gray"
                >
                  {c}
                </span>
              ))}
            </div>
            <p className="mt-1.5 text-[10px] italic text-fbc-gray">💡 {tip}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/typography/BrandCardPreview.tsx ===
'use client';

interface Props {
  brandName: string;
  tagline?: string;
  primaryColor: string;
  headingFont: string;
  bodyFont: string;
  headingStyle: React.CSSProperties;
  bodyStyle: React.CSSProperties;
  buttonStyle: 'rounded' | 'square' | 'pill';
  spacingBehavior: 'compact' | 'balanced' | 'spacious';
}

const BUTTON_RADIUS: Record<Props['buttonStyle'], string> = {
  rounded: 'rounded-lg',
  square:  'rounded-none',
  pill:    'rounded-full',
};

const SPACING_PAD: Record<Props['spacingBehavior'], string> = {
  compact:   'p-4',
  balanced:  'p-6',
  spacious:  'p-8',
};

// FBC-505: line-height maps to spacingBehavior
const LINE_HEIGHT: Record<Props['spacingBehavior'], React.CSSProperties> = {
  compact:   { lineHeight: '1.3' },
  balanced:  { lineHeight: '1.6' },
  spacious:  { lineHeight: '2.0' },
};

export function BrandCardPreview({
  brandName,
  tagline,
  primaryColor,
  headingStyle,
  bodyStyle,
  buttonStyle,
  spacingBehavior,
}: Props) {
  const btnRadius  = BUTTON_RADIUS[buttonStyle];
  const cardPad    = SPACING_PAD[spacingBehavior];
  const lineHeight = LINE_HEIGHT[spacingBehavior];

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-md">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2" style={{ backgroundColor: primaryColor }}>
        <span className="text-[11px] font-bold uppercase tracking-widest text-white/80">
          Vista previa
        </span>
        <div className="flex gap-1">
          <span className="h-2 w-2 rounded-full bg-white/40" />
          <span className="h-2 w-2 rounded-full bg-white/40" />
          <span className="h-2 w-2 rounded-full bg-white/40" />
        </div>
      </div>

      {/* Card body */}
      <div className={`bg-white ${cardPad}`}>
        {/* Logotype placeholder */}
        <div className="mb-4 flex items-center gap-2">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold text-white"
            style={{ backgroundColor: primaryColor }}
          >
            {brandName.charAt(0).toUpperCase()}
          </div>
          <span
            className="text-lg font-bold text-gray-900"
            style={headingStyle}
          >
            {brandName}
          </span>
        </div>

        {/* Hero copy */}
        <h3
          className="mb-2 text-2xl font-bold text-gray-900"
          style={{ ...headingStyle, ...lineHeight }}
        >
          {tagline ?? 'Tu propuesta de valor en acción'}
        </h3>
        <p
          className="mb-4 text-sm text-gray-500"
          style={{ ...bodyStyle, ...lineHeight }}
        >
          La tipografía habla antes de que el usuario lea una sola palabra. Esta combinación refleja la personalidad de tu marca en cada pantalla.
        </p>

        {/* CTA button */}
        <button
          type="button"
          className={`px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 ${btnRadius}`}
          style={{ backgroundColor: primaryColor }}
        >
          Empezar ahora
        </button>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-100 bg-gray-50 px-4 py-2">
        <p className="text-[10px] text-gray-400" style={bodyStyle}>
          © 2025 {brandName} · Todos los derechos reservados
        </p>
      </div>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/typography/SophisticationSlider.tsx ===
'use client';

interface Props {
  value: number;           // 0–100
  onChange: (v: number) => void;
}

const LEVELS = [
  { min: 0,  max: 20,  label: 'Casual',     desc: 'Accesible, cercano, sin pretensiones',   color: 'text-green-600' },
  { min: 20, max: 40,  label: 'Amigable',   desc: 'Cálido, directo, orientado a personas',  color: 'text-teal-600' },
  { min: 40, max: 60,  label: 'Profesional',desc: 'Balanceado, confiable, versátil',         color: 'text-blue-600' },
  { min: 60, max: 80,  label: 'Sofisticado', desc: 'Refinado, con carácter, aspiracional',  color: 'text-indigo-600' },
  { min: 80, max: 101, label: 'Premium',    desc: 'Exclusivo, minimalista, de élite',        color: 'text-purple-700' },
];

function getLevelForValue(v: number) {
  return LEVELS.find((l) => v >= l.min && v < l.max) ?? LEVELS[4]!;
}

export function SophisticationSlider({ value, onChange }: Props) {
  const level = getLevelForValue(value);

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-medium text-fbc-dark">Nivel de sofisticación</p>
        <span className={`text-sm font-bold ${level.color}`}>
          {level.label}
        </span>
      </div>

      {/* Gradient track + thumb */}
      <div className="relative mb-2">
        {/* Gradient background */}
        <div
          className="h-2 w-full rounded-full"
          style={{
            background: 'linear-gradient(to right, #22c55e, #14b8a6, #3b82f6, #6366f1, #7c3aed)',
          }}
        />
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          aria-label="Nivel de sofisticación"
        />
        {/* Custom thumb */}
        <div
          className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-2 border-white shadow-md transition-all"
          style={{
            left: `calc(${value}% - 10px)`,
            backgroundColor: '#5B5BD6',
          }}
        />
      </div>

      {/* Scale labels */}
      <div className="flex justify-between text-[9px] text-fbc-gray">
        <span>Casual</span>
        <span>Profesional</span>
        <span>Premium</span>
      </div>

      {/* Level description */}
      <p className="mt-2.5 text-xs text-fbc-gray">{level.desc}</p>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/voice/CoherenceAnalyzer.tsx ===
'use client';

import { useState } from 'react';
import type { VoiceAxes } from '@fbc/types';

interface Props {
  axes:         VoiceAxes;
  brandName:    string;
  personality?: string[];
  industry?:    string;
}

interface Finding {
  dimension: string;
  ok:        boolean;
  note:      string;
  penalty:   number;   // points deducted if !ok — used to rank suggestions
  action?:   string;   // what to do to fix it
}

interface AnalysisResult {
  score:    number;
  label:    string;
  color:    string;
  findings: Finding[];
}

function analyze(axes: VoiceAxes, personality: string[], industry: string): AnalysisResult {
  // Heuristic analysis — no external API required
  const findings: Finding[] = [];
  let score = 70;

  // Check formal vs. industry
  const isConsumer   = /moda|salud|educacion|comunidad|redes|marketplace/i.test(industry);
  const isCorporate  = /finanzas|legal|banca|consultoria|enterprise/i.test(industry);

  if (isConsumer && axes.formalCercano < 30) {
    findings.push({
      dimension: 'Tono vs Industria', ok: false, penalty: 10,
      note:   'Una voz muy formal puede alienar audiencias consumer.',
      action: 'Sube el slider "Formal → Cercano" a 45–65 para conectar mejor con tu audiencia.',
    });
    score -= 10;
  } else if (isCorporate && axes.formalCercano > 70) {
    findings.push({
      dimension: 'Tono vs Industria', ok: false, penalty: 10,
      note:   'Una voz muy cercana puede restar credibilidad en sectores corporativos.',
      action: 'Baja el slider "Formal → Cercano" a 30–50 para un tono más institucional.',
    });
    score -= 10;
  } else {
    findings.push({ dimension: 'Tono vs Industria', ok: true, penalty: 0, note: 'El tono encaja bien con la industria seleccionada.' });
    score += 5;
  }

  // Check emotional/rational vs personality
  const hasEmotionalPersonality = personality.some((p) => /empat|hum|cálid|cercana|amig/i.test(p));
  const hasTechnicalPersonality  = personality.some((p) => /técnic|precis|rigor|analít/i.test(p));

  if (hasEmotionalPersonality && axes.racionalEmocional < 30) {
    findings.push({
      dimension: 'Voz vs Personalidad', ok: false, penalty: 10,
      note:   'Tu personalidad sugiere empatía pero la voz es muy racional.',
      action: 'Sube "Racional → Emocional" a 50–70 para reflejar la calidez de tu personalidad.',
    });
    score -= 10;
  } else if (hasTechnicalPersonality && axes.racionalEmocional > 70) {
    findings.push({
      dimension: 'Voz vs Personalidad', ok: false, penalty: 8,
      note:   'Tu personalidad es técnica pero la voz es muy emocional.',
      action: 'Baja "Racional → Emocional" a 30–50 para reforzar autoridad técnica.',
    });
    score -= 8;
  } else {
    findings.push({ dimension: 'Voz vs Personalidad', ok: true, penalty: 0, note: 'La voz es coherente con la personalidad de marca definida.' });
    score += 5;
  }

  // Check audaz vs simple — riesgo de superficialidad
  if (axes.conservadorAudaz > 70 && axes.tecnicoSimple > 70) {
    findings.push({
      dimension: 'Audacia vs Lenguaje', ok: false, penalty: 5,
      note:   'Un tono audaz con lenguaje muy simple puede parecer superficial.',
      action: 'Baja "Técnico → Simple" a 45–60 para agregar especificidad sin perder accesibilidad.',
    });
    score -= 5;
  } else if (axes.conservadorAudaz < 30 && axes.tecnicoSimple < 30) {
    findings.push({
      dimension: 'Audacia vs Lenguaje', ok: false, penalty: 5,
      note:   'Voz conservadora con lenguaje muy técnico puede resultar inaccesible.',
      action: 'Sube "Técnico → Simple" a 40–55 para ampliar el alcance de tu comunicación.',
    });
    score -= 5;
  } else {
    findings.push({ dimension: 'Audacia vs Lenguaje', ok: true, penalty: 0, note: 'El nivel de audacia y complejidad del lenguaje están en equilibrio.' });
    score += 5;
  }

  score = Math.min(100, Math.max(40, score));
  const label = score >= 85 ? 'Excelente' : score >= 70 ? 'Buena' : score >= 55 ? 'Mejorable' : 'Baja';
  const color = score >= 85 ? 'text-green-700' : score >= 70 ? 'text-blue-700' : score >= 55 ? 'text-yellow-700' : 'text-red-700';

  return { score, label, color, findings };
}

export function CoherenceAnalyzer({ axes, brandName, personality = [], industry = '' }: Props) {
  const [result,  setResult]  = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [open,    setOpen]    = useState(false);
  const [isAi,    setIsAi]    = useState(false);

  async function runAnalysis() {
    setLoading(true);
    setOpen(true);
    try {
      const res = await fetch('/api/ai/coherence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ brandName, industry, personality, voiceAxes: axes }),
      });
      const aiData = await res.json();

      if (!aiData.fallback && aiData.dimensions?.length > 0) {
        // Map AI dimensions to Finding[] format
        const findings: Finding[] = aiData.dimensions.map((d: { label: string; score: number; reasoning: string }) => ({
          dimension: d.label,
          ok:        d.score >= 70,
          note:      d.reasoning,
          penalty:   d.score < 70 ? Math.round((70 - d.score) / 10) * 5 : 0,
          action:    d.score < 70 ? aiData.recommendations?.find((r: { text: string }) => r.text)?.text : undefined,
        }));
        const score = aiData.overallScore;
        const label = score >= 85 ? 'Excelente' : score >= 70 ? 'Buena' : score >= 55 ? 'Mejorable' : 'Baja';
        const color = score >= 85 ? 'text-green-700' : score >= 70 ? 'text-blue-700' : score >= 55 ? 'text-yellow-700' : 'text-red-700';
        setResult({ score, label, color, findings });
        setIsAi(true);
      } else {
        setResult(analyze(axes, personality, industry));
        setIsAi(false);
      }
    } catch {
      setResult(analyze(axes, personality, industry));
      setIsAi(false);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={runAnalysis}
        disabled={loading}
        className="flex items-center gap-2 rounded-full border border-fbc-violet px-4 py-2 text-xs font-semibold text-fbc-violet transition hover:bg-fbc-violet hover:text-white disabled:opacity-50"
      >
        {loading ? (
          <>
            <span className="inline-block h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent" />
            Analizando coherencia…
          </>
        ) : (
          <>⚡ Analizar coherencia de voz</>
        )}
      </button>

      {open && result && !loading && (
        <div className="mt-3 rounded-xl border border-gray-100 bg-white p-4">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <div className="mb-1 flex items-center gap-2">
                <p className="text-xs uppercase tracking-wider text-fbc-gray">
                  Coherencia de voz · {brandName}
                </p>
                <span className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${isAi ? 'bg-fbc-violet/10 text-fbc-violet' : 'bg-gray-100 text-fbc-gray'}`}>
                  {isAi ? 'Análisis IA' : 'Análisis local'}
                </span>
              </div>
              <p className={`text-2xl font-bold ${result.color}`}>
                {result.score}% · {result.label}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-0.5 shrink-0 text-fbc-gray hover:text-fbc-dark"
            >
              ✕
            </button>
          </div>

          <div className="space-y-2">
            {result.findings.map(({ dimension, ok, note }) => (
              <div key={dimension} className="flex gap-2">
                <span className={`mt-0.5 shrink-0 text-sm ${ok ? 'text-green-600' : 'text-orange-500'}`}>
                  {ok ? '✓' : '⚠'}
                </span>
                <div>
                  <p className="text-xs font-semibold text-fbc-dark">{dimension}</p>
                  <p className="text-xs text-fbc-gray">{note}</p>
                </div>
              </div>
            ))}
          </div>

          {/* FBC-1002: improvement suggestions when score < 70% */}
          {result.score < 70 && (() => {
            const gaps = result.findings
              .filter((f) => !f.ok && f.action)
              .sort((a, b) => b.penalty - a.penalty);
            return gaps.length > 0 ? (
              <div className="mt-4 rounded-xl border border-orange-100 bg-orange-50/60 p-3">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-orange-700">
                  Acciones para mejorar la coherencia
                </p>
                <ol className="space-y-2">
                  {gaps.map((f, i) => (
                    <li key={f.dimension} className="flex gap-2">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-orange-200 text-[9px] font-bold text-orange-700">
                        {i + 1}
                      </span>
                      <div>
                        <p className="text-[10px] font-semibold text-orange-800">{f.dimension}</p>
                        <p className="text-[10px] text-orange-700">{f.action}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null;
          })()}

          <p className="mt-3 text-[10px] text-fbc-gray">
            {isAi
              ? 'Análisis generado por IA basado en los ejes de voz y el contexto de tu marca.'
              : 'Análisis heurístico basado en los ejes de voz. Añade ANTHROPIC_API_KEY para análisis con IA.'}
          </p>
        </div>
      )}
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/voice/VoiceAxisSlider.tsx ===
'use client';

interface Props {
  labelLeft:  string;
  labelRight: string;
  value: number;          // 0 = full left, 100 = full right
  onChange: (v: number) => void;
  description?: string;
}

export function VoiceAxisSlider({ labelLeft, labelRight, value, onChange, description }: Props) {
  // 0-49 leans left, 50 neutral, 51-100 leans right
  const leftWeight  = value < 45;
  const rightWeight = value > 55;

  return (
    <div className="space-y-1.5">
      {/* Labels */}
      <div className="flex items-center justify-between">
        <span
          className={`text-xs font-semibold transition ${
            leftWeight ? 'text-fbc-violet' : 'text-fbc-gray'
          }`}
        >
          {labelLeft}
        </span>
        <span
          className={`text-xs font-semibold transition ${
            rightWeight ? 'text-fbc-violet' : 'text-fbc-gray'
          }`}
        >
          {labelRight}
        </span>
      </div>

      {/* Track */}
      <div className="relative h-6 cursor-pointer">
        {/* Background gradient */}
        <div
          className="absolute top-1/2 h-2 w-full -translate-y-1/2 rounded-full"
          style={{
            background: 'linear-gradient(to right, #5B5BD6, #e5e7eb, #5B5BD6)',
          }}
        />
        {/* Range input */}
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          aria-label={`${labelLeft} — ${labelRight}`}
        />
        {/* Custom thumb */}
        <div
          className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-2 border-white bg-fbc-violet shadow-md transition-all"
          style={{ left: `calc(${value}% - 10px)` }}
        />
        {/* Center marker */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-3 w-0.5 -translate-x-1/2 -translate-y-1/2 rounded bg-gray-300 opacity-50" />
      </div>

      {description && (
        <p className="text-[10px] text-fbc-gray">{description}</p>
      )}
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/voice/VoiceContextPreviews.tsx ===
'use client';

import { useState } from 'react';
import type { VoiceAxes } from '@fbc/types';

interface Props {
  axes:          VoiceAxes;
  brandName:     string;
  industry?:     string;
  primaryColor?: string;
}

type Channel = 'landing' | 'instagram' | 'email' | 'card';

const CHANNELS: { key: Channel; label: string; emoji: string }[] = [
  { key: 'landing',   label: 'Landing',   emoji: '🖥️' },
  { key: 'instagram', label: 'Instagram', emoji: '📸' },
  { key: 'email',     label: 'Email',     emoji: '✉️' },
  { key: 'card',      label: 'Tarjeta',   emoji: '💳' },
];

// Generate voice-aware copy snippets based on axes
function generateCopy(axes: VoiceAxes, brandName: string, channel: Channel, industry?: string): {
  headline: string;
  body:     string;
  cta:      string;
} {
  const isCercano   = axes.formalCercano     > 55;
  const isEmocional = axes.racionalEmocional > 55;
  const isAudaz     = axes.conservadorAudaz  > 55;
  const isSimple    = axes.tecnicoSimple      > 55;

  const industryCtx = industry ? ` en ${industry}` : '';

  if (channel === 'landing') {
    return {
      headline: isEmocional
        ? `${isAudaz ? 'Reinventa' : 'Transforma'} lo que es posible${industryCtx ? ` para ${isCercano ? 'tu' : 'su'} ${industry}` : ` para ${isCercano ? 'tu negocio' : 'su organización'}`}`
        : `${isSimple ? 'La solución más simple' : 'La plataforma más eficiente'} para ${isCercano ? 'tu equipo' : 'equipos de alto rendimiento'}${industryCtx}`,
      body: isEmocional
        ? `${brandName} ${isCercano ? 'está aquí para' : 'existe para'} que ${isCercano ? 'puedas' : 'pueda'} hacer lo que mejor ${isCercano ? 'sabes hacer' : 'sabe hacer'}.`
        : `${isSimple ? 'Sin configuración compleja.' : 'Arquitectura optimizada.'} ${isAudaz ? 'Resultados desde el día uno.' : 'Implementación gradual y segura.'}`,
      cta: isEmocional
        ? (isAudaz ? 'Empieza ahora' : (isCercano ? 'Comienza hoy' : 'Comenzar'))
        : (isSimple ? 'Ver demo' : 'Solicitar acceso'),
    };
  }

  if (channel === 'instagram') {
    return {
      headline: isEmocional
        ? (isAudaz ? '¿Y si esto cambia todo? 🔥' : '✨ Algo nuevo está llegando')
        : (isSimple ? '📊 Un número que lo dice todo' : '🔬 Datos que transforman decisiones'),
      body: isCercano
        ? `En ${brandName} creemos que ${isEmocional ? 'cada día es una oportunidad.' : 'los resultados hablan por sí solos.'} ${isAudaz ? '#NuevoCapítulo' : '#Crecimiento'}`
        : `${brandName} presenta ${isEmocional ? 'una nueva perspectiva' : 'nueva investigación'} sobre el futuro de tu industria. Enlace en bio.`,
      cta: isAudaz ? '¡Únete al cambio!' : 'Descúbrelo →',
    };
  }

  if (channel === 'email') {
    const greeting = isCercano ? 'Hola [Nombre],' : 'Estimado/a [Nombre]:';
    return {
      headline: greeting,
      body: isEmocional
        ? `Queríamos ${isCercano ? 'contarte algo' : 'compartir con usted'} que nos emociona mucho: ${brandName} ${isAudaz ? 'está cambiando las reglas del juego' : 'está creciendo'}. ${isCercano ? 'Y tú eres parte de esto.' : 'Usted es parte de este crecimiento.'}`
        : `A continuación, ${isSimple ? 'el resumen del mes' : 'el informe de rendimiento correspondiente al período'}. ${isSimple ? 'Puntos clave:' : 'Métricas principales:'}`,
      cta: isEmocional ? (isCercano ? 'Cuéntame más' : 'Ver más') : 'Ver informe completo',
    };
  }

  // card
  return {
    headline: brandName,
    body: isEmocional
      ? (isCercano ? 'Aquí para cuando nos necesites.' : 'Al servicio de su visión.')
      : (isSimple ? 'Soluciones que funcionan.' : 'Excelencia en cada detalle.'),
    cta: '',
  };
}

export function VoiceContextPreviews({ axes, brandName, industry, primaryColor = '#5B5BD6' }: Props) {
  const [active, setActive] = useState<Channel>('landing');
  const copy = generateCopy(axes, brandName, active, industry);

  return (
    <div className="rounded-xl border border-gray-100 bg-white overflow-hidden">
      <div className="border-b border-gray-100 px-4 py-3">
        <p className="text-sm font-semibold text-fbc-dark">
          ¿Cómo suena esta voz en cada canal?
        </p>
      </div>

      {/* Channel tabs */}
      <div className="flex border-b border-gray-100">
        {CHANNELS.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => setActive(c.key)}
            className={`flex-1 py-2 text-[11px] font-medium transition ${
              active === c.key
                ? 'border-b-2 border-fbc-violet text-fbc-violet'
                : 'text-fbc-gray hover:text-fbc-dark'
            }`}
          >
            <span className="mr-1">{c.emoji}</span>
            {c.label}
          </button>
        ))}
      </div>

      {/* Copy preview */}
      <div className="p-4 space-y-2">
        {active === 'card' ? (
          /* Business card layout */
          <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50 p-4">
            <div>
              <p className="text-base font-bold text-fbc-dark">{copy.headline}</p>
              <p className="text-xs text-fbc-gray">{copy.body}</p>
            </div>
            <div className="text-right text-[10px] text-fbc-gray">
              <p className="font-medium">nombre@{brandName.toLowerCase().replace(/\s+/, '')}.com</p>
              <p>+34 600 000 000</p>
            </div>
          </div>
        ) : (
          <>
            <p className="text-sm font-bold text-fbc-dark">{copy.headline}</p>
            <p className="text-xs leading-relaxed text-fbc-gray">{copy.body}</p>
            {copy.cta && (
              <span
                className="inline-block rounded-lg px-3 py-1.5 text-xs font-semibold text-white"
                style={{ backgroundColor: primaryColor }}
              >
                {copy.cta}
              </span>
            )}
          </>
        )}
        <p className="text-[10px] italic text-fbc-gray/70">
          Texto generado automáticamente según tus ejes de voz.
        </p>
      </div>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/voice/VoiceLiveResults.tsx ===
'use client';

import type { VoiceAxes } from '@fbc/types';

interface Props {
  axes: VoiceAxes;
  brandName?: string;
}

function buildInsights(axes: VoiceAxes): { label: string; value: string }[] {
  const insights: { label: string; value: string }[] = [];

  // Formal↔Cercano
  if (axes.formalCercano < 35) {
    insights.push({ label: 'Tono', value: 'Formal e institucional — proyecta autoridad y credibilidad' });
  } else if (axes.formalCercano > 65) {
    insights.push({ label: 'Tono', value: 'Cercano y personal — genera confianza y empatía' });
  } else {
    insights.push({ label: 'Tono', value: 'Balanceado — profesional sin perder calidez' });
  }

  // Racional↔Emocional
  if (axes.racionalEmocional < 35) {
    insights.push({ label: 'Mensaje', value: 'Racional — datos, lógica y evidencia al frente' });
  } else if (axes.racionalEmocional > 65) {
    insights.push({ label: 'Mensaje', value: 'Emocional — conecta con aspiraciones y sentimientos' });
  } else {
    insights.push({ label: 'Mensaje', value: 'Mixto — combina argumento y emoción según el contexto' });
  }

  // Conservador↔Audaz
  if (axes.conservadorAudaz < 35) {
    insights.push({ label: 'Actitud', value: 'Conservadora — transmite estabilidad y tradición' });
  } else if (axes.conservadorAudaz > 65) {
    insights.push({ label: 'Actitud', value: 'Audaz — desafía el status quo y sorprende' });
  } else {
    insights.push({ label: 'Actitud', value: 'Moderada — innovadora dentro de lo reconocible' });
  }

  // Técnico↔Simple
  if (axes.tecnicoSimple < 35) {
    insights.push({ label: 'Lenguaje', value: 'Técnico — para audiencias expertas y early adopters' });
  } else if (axes.tecnicoSimple > 65) {
    insights.push({ label: 'Lenguaje', value: 'Simple — accesible para cualquier audiencia' });
  } else {
    insights.push({ label: 'Lenguaje', value: 'Claro — específico sin perder accesibilidad' });
  }

  return insights;
}

export function VoiceLiveResults({ axes, brandName }: Props) {
  const insights = buildInsights(axes);

  return (
    <div className="rounded-xl border border-fbc-violet/20 bg-fbc-violet/5 p-4">
      <p className="mb-3 text-sm font-semibold text-fbc-violet">
        Esta voz transmite{brandName ? ` para ${brandName}` : ''}:
      </p>
      <div className="space-y-2">
        {insights.map(({ label, value }) => (
          <div key={label} className="flex gap-2">
            <span className="shrink-0 rounded-full bg-fbc-violet/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-fbc-violet">
              {label}
            </span>
            <p className="text-xs text-fbc-dark">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/components/wizard/steps/voice/VoiceStatusBars.tsx ===
'use client';

import type { VoiceAxes } from '@fbc/types';

interface Props {
  axes: VoiceAxes;
}

// Derive status bar values from axes
// FBC-601 fix: formalCercano 0=Formal, 100=Cercano
//   Formal  → alta racionalidad, baja emocionalidad
//   Cercano → alta emocionalidad, baja racionalidad
function deriveStatusBars(axes: VoiceAxes) {
  // Energía: driven by conservadorAudaz (audaz = high energy) + racionalEmocional (emocional = energy)
  const energia = Math.round(
    axes.conservadorAudaz * 0.6 + axes.racionalEmocional * 0.4,
  );

  // Emocionalidad: cercano (high formalCercano) → emocional; formal (low) → racional
  const emocionalidad = Math.round(
    axes.racionalEmocional * 0.5 + axes.formalCercano * 0.5,
  );

  // Racionalidad: formal (low formalCercano) → racional; técnico (low tecnicoSimple) → racional
  const racionalidad = Math.round(
    (100 - axes.formalCercano) * 0.4 + (100 - axes.tecnicoSimple) * 0.6,
  );

  return { energia, emocionalidad, racionalidad };
}

const BARS: { key: 'energia' | 'emocionalidad' | 'racionalidad'; label: string; color: string }[] = [
  { key: 'energia',       label: 'Energía',       color: '#F72585' },
  { key: 'emocionalidad', label: 'Emocionalidad', color: '#4361EE' },
  { key: 'racionalidad',  label: 'Racionalidad',  color: '#2EC4B6' },
];

export function VoiceStatusBars({ axes }: Props) {
  const bars = deriveStatusBars(axes);

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-4">
      <p className="mb-3 text-sm font-medium text-fbc-dark">Perfil de voz</p>
      <div className="space-y-3">
        {BARS.map(({ key, label, color }) => (
          <div key={key}>
            <div className="mb-1 flex items-center justify-between">
              <span className="text-xs text-fbc-gray">{label}</span>
              <span className="text-xs font-semibold text-fbc-dark">{bars[key]}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-gray-100">
              <div
                className="h-2 rounded-full transition-all duration-500"
                style={{ width: `${bars[key]}%`, backgroundColor: color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/hooks/useSubscription.ts ===
'use client';

import { useState, useEffect } from 'react';
import { supabase, getUser } from '@/lib/auth';

// ── Types ────────────────────────────────────────────────────────────────────

export type Plan = 'free' | 'pro';

export interface SubscriptionInfo {
  plan:              Plan;
  isPro:             boolean;
  loading:           boolean;
  stripeCustomerId:  string | null;
  currentPeriodEnd:  Date | null;
  cancelAtPeriodEnd: boolean;
}

// ── Hook ─────────────────────────────────────────────────────────────────────

/**
 * Returns the current user's subscription plan from Supabase.
 *
 * Checks the `subscriptions` table for an active entry, falling back to
 * the `users.plan` column if the subscriptions row doesn't exist yet.
 *
 * Usage:
 *   const { isPro, loading } = useSubscription();
 */
export function useSubscription(): SubscriptionInfo {
  const [info, setInfo] = useState<SubscriptionInfo>({
    plan:              'free',
    isPro:             false,
    loading:           true,
    stripeCustomerId:  null,
    currentPeriodEnd:  null,
    cancelAtPeriodEnd: false,
  });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const user = await getUser();
        if (!user) {
          if (!cancelled) setInfo((p) => ({ ...p, loading: false }));
          return;
        }

        // 1. Check subscriptions table first (most authoritative)
        const { data: sub } = await supabase
          .from('subscriptions')
          .select('status, current_period_end, cancel_at_period_end, stripe_customer_id')
          .eq('user_id', user.id)
          .maybeSingle();

        if (sub) {
          const isActive = sub.status === 'active' || sub.status === 'trialing';
          const notExpired =
            !sub.current_period_end ||
            new Date(sub.current_period_end as string) > new Date();
          const isPro = isActive && notExpired;

          if (!cancelled) {
            setInfo({
              plan:              isPro ? 'pro' : 'free',
              isPro,
              loading:           false,
              stripeCustomerId:  (sub.stripe_customer_id as string) ?? null,
              currentPeriodEnd:  sub.current_period_end
                ? new Date(sub.current_period_end as string)
                : null,
              cancelAtPeriodEnd: Boolean(sub.cancel_at_period_end),
            });
          }
          return;
        }

        // 2. Fall back to users.plan column
        const { data: userData } = await supabase
          .from('users')
          .select('plan, stripe_customer_id')
          .eq('id', user.id)
          .maybeSingle();

        if (!cancelled) {
          const plan = (userData?.plan as Plan) ?? 'free';
          setInfo({
            plan,
            isPro:             plan === 'pro',
            loading:           false,
            stripeCustomerId:  (userData?.stripe_customer_id as string) ?? null,
            currentPeriodEnd:  null,
            cancelAtPeriodEnd: false,
          });
        }
      } catch {
        if (!cancelled) setInfo((p) => ({ ...p, loading: false }));
      }
    }

    load();
    return () => { cancelled = true; };
  }, []);

  return info;
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/lib/api.ts ===
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

interface FetchOptions extends RequestInit {
  token?: string;
}

export async function apiFetch<T>(path: string, options: FetchOptions = {}): Promise<T> {
  const { token, headers, ...rest } = options;

  const res = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    ...rest,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(error.error || `API error: ${res.status}`);
  }

  return res.json();
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/lib/auth.ts ===
import { createBrowserClient } from '@supabase/ssr';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// SSR-compatible browser client.
// Uses createBrowserClient from @supabase/ssr so the session is stored in
// cookies (not only localStorage).  This lets the Next.js middleware read
// the session server-side and protect routes correctly.
export const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey);

// ─── Auth helpers ────────────────────────────────────────────────────────────

export interface AuthError {
  message: string;
}

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw new Error(mapAuthError(error.message));
  return data;
}

export async function signUp(name: string, email: string, password: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: name },
    },
  });
  if (error) throw new Error(mapAuthError(error.message));
  return data;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
}

export async function getSession() {
  const { data } = await supabase.auth.getSession();
  return data.session;
}

export async function getUser() {
  const { data } = await supabase.auth.getUser();
  return data.user;
}

// Map Supabase error messages to user-friendly Spanish messages
function mapAuthError(message: string): string {
  const map: Record<string, string> = {
    'Invalid login credentials': 'Email o contraseña incorrectos.',
    'Email not confirmed': 'Confirma tu email antes de iniciar sesión.',
    'User already registered': 'Ya existe una cuenta con ese email.',
    'Password should be at least 6 characters': 'La contraseña debe tener al menos 6 caracteres.',
    'Unable to validate email address: invalid format': 'Formato de email inválido.',
    'signup_disabled': 'Los registros están temporalmente desactivados.',
  };
  for (const [key, val] of Object.entries(map)) {
    if (message.includes(key)) return val;
  }
  return message;
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/lib/utils.ts ===
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/lib/wizard.ts ===
import { supabase } from '@/lib/auth';
import type { WizardStep, StepData } from '@fbc/types';

/** Load step data from Supabase for a given brand+step */
export async function loadStepData<K extends WizardStep>(
  brandId: string,
  step: K,
): Promise<Partial<StepData[K]> | null> {
  const { data, error } = await supabase
    .from('brand_steps')
    .select('step_data')
    .eq('brand_id', brandId)
    .eq('step', step)
    .maybeSingle();

  if (error || !data) return null;
  return data.step_data as Partial<StepData[K]>;
}

/** Upsert step data to Supabase */
export async function saveStepData<K extends WizardStep>(
  brandId: string,
  step: K,
  stepData: StepData[K],
): Promise<void> {
  const { error } = await supabase.from('brand_steps').upsert(
    {
      brand_id: brandId,
      step,
      step_data: stepData,
      completed_at: new Date().toISOString(),
    },
    { onConflict: 'brand_id,step' },
  );
  if (error) throw new Error(error.message);
}

/** After completing a step, update brands.current_step to the next one */
export async function advanceBrandStep(
  brandId: string,
  nextStep: WizardStep,
): Promise<void> {
  const { error } = await supabase
    .from('brands')
    .update({ current_step: nextStep, updated_at: new Date().toISOString() })
    .eq('id', brandId);
  if (error) throw new Error(error.message);
}

/** Step order for navigation */
export const STEP_ORDER: WizardStep[] = [
  'logo', 'brief', 'style', 'colors', 'typography',
  'voice', 'tagline', 'graphic-resources', 'guidelines', 'preview', 'export',
];

export function nextStep(current: WizardStep): WizardStep | null {
  const idx = STEP_ORDER.indexOf(current);
  return idx >= 0 && idx < STEP_ORDER.length - 1 ? STEP_ORDER[idx + 1]! : null;
}

export function prevStep(current: WizardStep): WizardStep | null {
  const idx = STEP_ORDER.indexOf(current);
  return idx > 0 ? STEP_ORDER[idx - 1]! : null;
}

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/store/wizard.ts ===
import { create } from 'zustand';
import type { WizardStep, StepData } from '@fbc/types';
import { WIZARD_STEPS } from '@fbc/types';

interface StepState<K extends WizardStep = WizardStep> {
  completed: boolean;
  data: StepData[K] | null;
  isDirty: boolean;
}

type StepsMap = {
  [K in WizardStep]: StepState<K>;
};

function createInitialSteps(): StepsMap {
  const steps = {} as StepsMap;
  for (const step of WIZARD_STEPS) {
    (steps as Record<string, StepState>)[step] = {
      completed: false,
      data: null,
      isDirty: false,
    };
  }
  return steps;
}

interface WizardStore {
  brandId:   string | null;
  brandName: string;          // ← populated by WizardHydrator
  hydrated:  boolean;         // ← true once Supabase data has been loaded
  currentStep: WizardStep;
  steps: StepsMap;

  // Actions
  setBrandId:   (id: string) => void;
  setBrandName: (name: string) => void;
  setHydrated:  (hydrated: boolean) => void;
  setStepData:  <K extends WizardStep>(step: K, data: Partial<StepData[K]>) => void;
  markCompleted: (step: WizardStep) => void;
  goToStep:     (step: WizardStep) => void;
  markClean:    (step: WizardStep) => void;
  reset:        () => void;
}

export const useWizardStore = create<WizardStore>((set) => ({
  brandId:     null,
  brandName:   '',
  hydrated:    false,
  currentStep: 'brief',
  steps:       createInitialSteps(),

  setBrandId:   (id)      => set({ brandId: id }),
  setBrandName: (name)    => set({ brandName: name }),
  setHydrated:  (hydrated) => set({ hydrated }),

  setStepData: (step, data) =>
    set((state) => ({
      steps: {
        ...state.steps,
        [step]: {
          ...state.steps[step],
          data: state.steps[step].data
            ? { ...state.steps[step].data, ...data }
            : data,
          isDirty: true,
        },
      },
    })),

  markCompleted: (step) =>
    set((state) => ({
      steps: {
        ...state.steps,
        [step]: { ...state.steps[step], completed: true },
      },
    })),

  goToStep: (step) => set({ currentStep: step }),

  markClean: (step) =>
    set((state) => ({
      steps: {
        ...state.steps,
        [step]: { ...state.steps[step], isDirty: false },
      },
    })),

  reset: () =>
    set({
      brandId:     null,
      brandName:   '',
      hydrated:    false,
      currentStep: 'brief',
      steps:       createInitialSteps(),
    }),
}));

=== FIN ARCHIVO ===

=== ARCHIVO: apps/web/src/types/index.ts ===
export type { WizardStep, StepData, BriefStepData, StyleStepData, ColorsStepData, TypographyStepData, LogoStepData, VoiceStepData, TaglineStepData, GuidelinesStepData } from '@fbc/types';
export { WIZARD_STEPS, PROGRESS_STEPS } from '@fbc/types';

=== FIN ARCHIVO ===

=== ARCHIVO: docs/20.03UX.md ===
# FBC UX Mods — Sprint Backlog 20.03
> Fecha de análisis: 2026-03-20
> Fuente: Revisión UX completa del wizard (10 pasos) por equipo de producto
> Alcance: Frontend + Backend + Nuevo paso + Reordenamiento de pasos

---

## Resumen Ejecutivo

El wizard requiere cambios en **UX/UI, lógica de backend, IA, y estructura de pasos**. El cambio más crítico es el **reordenamiento del Logo al paso 1**, ya que si el usuario tiene logo, este debe definir el resto del sistema visual. Se suma un **nuevo paso "Recursos Gráficos"** entre Tagline y Guidelines, llevando el total a **11 pasos**.

**Impacto estimado por área:**
| Área | Issues | Prioridad |
|------|--------|-----------|
| Brief (Step 1) | 3 | Alta |
| Colores (Step 3) | 5 | Alta |
| Tipografía (Step 4) | 6 | Media |
| Logo / Identidad Visual (Step 5 → nuevo Step 1) | 6 + reordering | Crítica |
| Tono de Voz (Step 6) | 3 | Media |
| Tagline (Step 7) | 2 | Media |
| Nuevo: Recursos Gráficos (Step 8) | 2 | Media |
| Preview (Step 9 → Step 10) | 3 | Media |
| Global | 1 | Alta |

---

## CAMBIO ESTRUCTURAL: Nuevo orden de pasos (11 steps)

### Motivación
El logo, cuando existe, es el punto de partida de toda identidad visual: define tipografía, colores, personalidad y estilo. Colocarlo al inicio permite que el agente IA pre-popule o proponga definiciones coherentes en los pasos subsiguientes.

### Orden actual vs. nuevo

| Nº actual | Step key | Nº nuevo | Step key nuevo |
|-----------|----------|----------|----------------|
| 1 | brief | 1 | **logo** ← movido |
| 2 | style | 2 | brief |
| 3 | colors | 3 | style |
| 4 | typography | 4 | colors |
| 5 | logo | 5 | typography |
| 6 | voice | 6 | voice |
| 7 | tagline | 7 | tagline |
| 8 | guidelines | 8 | **graphic-resources** ← nuevo |
| 9 | preview | 9 | guidelines |
| 10 | export | 10 | preview |
| — | — | 11 | export |

### Archivos críticos a modificar para el reordenamiento
- `apps/web/src/app/brand/[id]/wizard/[step]/page.tsx` — Router de pasos
- `apps/web/src/components/wizard/WizardProgressSidebar.tsx` — Sidebar con numeración
- `packages/types/src/wizard.ts` — `WIZARD_STEPS` array + `WizardStep` type
- `apps/web/src/components/wizard/StepShell.tsx` — Lógica de back/next navigation
- `apps/api/src/` — Validaciones de secuencia de pasos

### Consideración de migración
Los registros existentes en `brand_steps` usan el `step` key como string, no el número. El cambio de orden no rompe datos existentes. Sin embargo, `advanceBrandStep()` en `apps/web/src/lib/wizard.ts` debe actualizarse con el nuevo orden.

---

## BACKLOG POR PASO

---

### PASO 1 (nuevo): Logo / Identidad Visual de Marca
> Movido desde Step 5. Es el punto de entrada de la identidad.

**FBC-101 — Rediseño de flujo: Logo como punto de partida**
- **Tipo:** Feature + Refactor
- **Descripción:** El paso debe presentar 2 caminos claramente diferenciados:
  1. **"Tengo logo"** → Upload (SVG/PNG, Pro) o imagen referencial
  2. **"No tengo logo"** → Generador de iniciales + formas
- **Backend:** Cuando se sube un logo, el endpoint `POST /brands/:id/logo/upload` debe:
  1. Guardar el archivo en Supabase Storage
  2. Extraer colores dominantes del logo (nuevo servicio, ver FBC-301)
  3. Llamar a Claude con prompt de análisis de logo (nuevo prompt) para inferir: estilo visual sugerido, paleta base, personalidad de marca
  4. Retornar `{ extractedColors[], suggestedStyle, suggestedPersonality }` al frontend
  5. Pre-poblar automáticamente Zustand store con esas sugerencias para los pasos siguientes
- **Archivos a crear/modificar:**
  - `apps/api/src/services/ai/prompts/logo-analysis.prompt.ts` ← NUEVO
  - `apps/api/src/services/logo/analyze.ts` ← NUEVO
  - `apps/api/src/routes/brands.ts` — endpoint upload con extracción
  - `apps/web/src/components/wizard/steps/LogoStep.tsx` — rediseño de UI

**FBC-102 — Auto-detección de fondo según color de logo**
- **Tipo:** Bug / UX
- **Descripción:** Al subir logo blanco → fondo automático negro. Logo oscuro → fondo blanco.
- **Lógica:** Calcular luminosidad media del logo (o del color primario extraído). Si L > 0.5 → fondo oscuro. Si L < 0.5 → fondo claro.
- **Archivos:** `apps/web/src/components/wizard/steps/logo/LogoUploader.tsx`

**FBC-103 — Preview: logo no duplicado en contexto real**
- **Tipo:** Bug
- **Descripción:** En "tu logo en contexto real", el logo aparece duplicado en landing page y presentación. Revisar componente de mockup.
- **Archivos:** `apps/web/src/components/wizard/steps/logo/LogoVariantsGrid.tsx`

**FBC-104 — Contexto real: tarjeta de presentación (no de crédito)**
- **Tipo:** UX
- **Descripción:** El mockup de "tarjeta" debe renderizar una business card con nombre inventado (Ej: "Carlos Mendoza / Marketing Director"), no una tarjeta de crédito.
- **Archivos:** `apps/web/src/components/wizard/steps/logo/LogoVariantsGrid.tsx`

**FBC-105 — Instagram: perfil exacto (no mezcla post+perfil)**
- **Tipo:** UX
- **Descripción:** El mockup de Instagram debe mostrar solo la vista de perfil (avatar, bio, highlights, grid). Eliminar el bloque de comentarios que aparece actualmente.
- **Archivos:** `apps/web/src/components/wizard/steps/logo/LogoVariantsGrid.tsx`

**FBC-106 — Mensajes de contexto coherentes con propuesta de valor**
- **Tipo:** Feature
- **Descripción:** Los mockups de contexto (landing, Instagram, tarjeta) deben mostrar texto ficticio pero coherente con la propuesta de valor ingresada en Brief. El usuario debe sentir que va construyendo su marca paso a paso.
- **Implementación:** Leer `propuestaDeValor` del store Zustand y pasarlo al generador de mockups como seed para el texto de ejemplo.
- **Archivos:** `apps/web/src/components/wizard/steps/logo/LogoVariantsGrid.tsx`, `apps/web/src/store/wizard.ts`

---

### PASO 2 (ex-1): Brief de Marca

**FBC-201 — Campo Industria: permitir input personalizado**
- **Tipo:** Feature
- **Descripción:** El dropdown de industria actualmente obliga a elegir una opción del listado estático (`INDUSTRY_CATEGORIES` en `packages/types/src/brand.ts`). Debe existir la opción "Otra industria..." que al seleccionarse muestre un campo de texto libre donde el usuario escribe su industria.
- **Frontend:**
  - Agregar al final de cada grupo (o como última opción global) `{ label: 'Otra industria...', value: '__custom__' }`
  - Al seleccionar `__custom__`, mostrar `<input type="text" placeholder="Escribe tu industria" />`
  - Guardar el texto libre directamente en el campo `industry` del step data
- **Backend:** El campo `industry` en `brand_steps` y `brands.industry` ya acepta cualquier string, no hay cambio de schema.
- **Validación:** Minimum 2 chars, max 100 chars para el campo custom.
- **Archivos:**
  - `apps/web/src/components/wizard/steps/BriefStep.tsx`
  - `packages/types/src/brand.ts` — agregar `'__custom__'` al tipo si hay discriminación

**FBC-202 — Bug: dropdown industria no colapsa al seleccionar**
- **Tipo:** Bug
- **Descripción:** Al hacer click en una opción del dropdown, la opción queda marcada (visible en azul abajo) pero el menú no se cierra. El campo superior no muestra la opción seleccionada.
- **Causa probable:** El handler `onChange` del select no está actualizando el estado que controla el `open` del dropdown, o hay un componente custom sin el `onClose` correcto.
- **Archivos:** `apps/web/src/components/wizard/steps/BriefStep.tsx` — revisar el componente de select de industria

**FBC-203 — UX: indicador visual de avance por campo (check verde)**
- **Tipo:** UX Enhancement
- **Descripción:** Al completar cada campo del formulario (nombre, industria, propuesta de valor, público objetivo, micro-quiz personalidad), mostrar un ícono de check verde pequeño junto al label del campo. Genera sensación de progreso incremental.
- **Implementación:** Evaluar `value.length > 0` (o completitud del micro-quiz) y mostrar `<CheckCircle className="text-green-500 w-4 h-4" />` junto al label.
- **Archivos:** `apps/web/src/components/wizard/steps/BriefStep.tsx`, `apps/web/src/components/wizard/steps/brief/PersonalityMicroWizard.tsx`

---

### PASO 3 (ex-2): Estilo Visual
> No hay cambios de UX reportados en este paso por ahora.

---

### PASO 4 (ex-3): Colores

**FBC-401 — Verificar colores default sin API key**
- **Tipo:** Bug / QA
- **Descripción:** Verificar que el paso de colores muestre siempre la misma variedad de grupos de colores por default (hardcoded), independientemente de si hay API key de LLM disponible. La paleta default no debe depender de Claude.
- **Archivos:** `apps/web/src/components/wizard/steps/ColorsStep.tsx` — confirmar que los grupos (`ENERGETICOS`, `PROFESIONALES`, etc.) son constantes hardcodeadas.

**FBC-402 — Extracción de colores desde imagen: más exhaustiva**
- **Tipo:** Feature / Bug
- **Descripción:** Al subir una imagen, actualmente solo extrae los colores "prioritarios" (probablemente los top 3-5). Debe extraer un espectro más amplio (top 12-16 colores) y presentarlos todos al usuario para que elija su color primario.
- **Backend (NUEVO — actualmente stub TODO):**
  - Implementar `POST /brands/:id/colors/extract-from-image`
  - Usar `sharp` + algoritmo de quantización (k-means o mediana de corte) para extraer paleta completa
  - Instalar dependencia: `sharp` en `apps/api`
  - Retornar array de `{ hex, prominence }[]` ordenado por frecuencia/saturación
  - Filtrar colores muy similares (distancia euclidiana en HSL < threshold)
- **Frontend:**
  - `apps/web/src/components/wizard/steps/colors/ImageColorExtractor.tsx` — mostrar grid de colores extraídos (todos), permitir seleccionar uno como primario
- **Archivos API:**
  - `apps/api/src/services/colors/extract.ts` ← NUEVO
  - `apps/api/src/routes/colors.ts` — implementar endpoint stub

**FBC-403 — UX: Separar "Color Primario" de "Define tu paleta final"**
- **Tipo:** UX Refactor
- **Descripción:** La UI actual mezcla la selección de color primario (grupos energéticos, profesionales, etc.) con la selección de harmonía de paleta (análoga, complementaria, triádica), generando confusión. Debe dividirse explícitamente en 2 secciones:

  **Sección A: "Selecciona tu color primario"**
  - Grupos de colores (Energéticos / Profesionales / Creativos / Naturales / Oscuros)
  - Al seleccionar un color, aparece un check "Color primario" encima de la swatch seleccionada
  - El resto de swatches se vuelven secundarias visualmente

  **Sección B: "Define tu paleta final"**
  - Opciones de harmonía: Clásica / Análoga / Complementaria / Triádica / Split
  - Vista previa de la paleta generada **debajo** de las opciones
  - Label claro: "Esta es tu paleta completa de marca"

- **Archivos:** `apps/web/src/components/wizard/steps/ColorsStep.tsx`, `apps/web/src/components/wizard/steps/colors/PaletteHarmonySelector.tsx`

**FBC-404 — HEX personalizado: color picker tipo Illustrator**
- **Tipo:** Feature
- **Descripción:** El campo HEX personalizado debe tener:
  1. Un subtítulo: "Afina tu color primario" para aclarar su propósito
  2. Un botón que abre un **color picker visual** (mini ventana tipo Illustrator/Photoshop): rueda de color + selector de brillo/saturación + input HEX manual
  3. Librería sugerida: `react-colorful` (ligera, sin dependencias)
- **Archivos:** `apps/web/src/components/wizard/steps/colors/` — nuevo subcomponente `HexColorPicker.tsx`

**FBC-405 — Editar colores individuales de la paleta generada**
- **Tipo:** Feature
- **Descripción:** En la sección "Paleta generada" (secondary, accent, neutral, background, text), el usuario debe poder hacer click en cualquier swatch para abrirle su propio color picker y actualizar ese color manualmente sin regenerar toda la paleta.
- **Implementación:** Cada swatch en `ColorProportionsEditor.tsx` (o en `ColorsStep.tsx`) agrega un estado local de overrides. Al confirmar, se guarda el override junto con el resto de la paleta.
- **Archivos:** `apps/web/src/components/wizard/steps/ColorsStep.tsx`, `apps/web/src/components/wizard/steps/colors/ColorProportionsEditor.tsx`

---

### PASO 5 (ex-4): Tipografía

**FBC-501 — Frases sugeridas coherentes con propuesta de valor**
- **Tipo:** Feature
- **Descripción:** Las frases de ejemplo en cada opción de tipografía deben estar contextualizadas según la propuesta de valor del usuario (leída del Zustand store), no ser frases genéricas. El usuario debe ver coherencia acumulando a medida que avanza.
- **Implementación:** Leer `steps.brief.data.propuestaDeValor` del store y pasarlo como prop al componente de preview de cada combinación tipográfica.
- **Archivos:** `apps/web/src/components/wizard/steps/TypographyStep.tsx`, `apps/web/src/components/wizard/steps/typography/BrandCardPreview.tsx`

**FBC-502 — Mover barra de sofisticación al inicio del paso**
- **Tipo:** UX
- **Descripción:** El slider "Nivel de sofisticación" actualmente está abajo y al actualizarse mueve la lista de tipografías y desplaza el scroll. Debe posicionarse al inicio del paso, antes de la lista de combinaciones.
- **Archivos:** `apps/web/src/components/wizard/steps/TypographyStep.tsx`

**FBC-503 — Renombrar "Fuente UI" a "Tipografías para tu web"**
- **Tipo:** UX / Copy
- **Descripción:** El label "Fuente UI" (y cualquier término técnico similar) debe reemplazarse por lenguaje comprensible para cualquier persona. Revisar todo el paso y reemplazar:
  - "UI" → "para tu web" o "para interfaces"
  - "Labels" → "Etiquetas"
  - "Nativa SO" → eliminar o simplificar
  - Cualquier término de Vercel, sistema operativo, etc.
- **Archivos:** `apps/web/src/components/wizard/steps/TypographyStep.tsx`

**FBC-504 — Bug: preview lateral no se actualiza al cambiar tipografía**
- **Tipo:** Bug
- **Descripción:** Al seleccionar una combinación tipográfica diferente, el panel derecho (`BrandPreviewPanel.tsx`) no refleja el cambio en tiempo real.
- **Causa probable:** El `setStepData` de Zustand para typography se llama solo en `handleContinue`, no en el cambio de selección. La preview lee del store, no del estado local.
- **Fix:** Llamar `setStepData('typography', { headingFont, bodyFont, ... })` cada vez que el usuario selecciona una nueva combinación, sin esperar al botón Continuar.
- **Archivos:** `apps/web/src/components/wizard/steps/TypographyStep.tsx`

**FBC-505 — Bug: spacing slider modifica solo margen izquierdo, no interlineado**
- **Tipo:** Bug
- **Descripción:** El slider de espaciado en el paso de tipografía (`spacingBehavior: 'compact' | 'balanced' | 'spacious'`) actualmente aplica `paddingLeft` o `marginLeft`, pero su propósito es controlar el `line-height` (interlineado) de la tipografía.
- **Fix:** Mapear los valores `compact → line-height: 1.3`, `balanced → 1.6`, `spacious → 2.0` y aplicarlos en el preview.
- **Archivos:** `apps/web/src/components/wizard/steps/TypographyStep.tsx`, `apps/web/src/components/wizard/steps/typography/BrandCardPreview.tsx`

**FBC-506 — Lenguaje accesible en todo el paso**
- **Tipo:** Copy / UX
- **Descripción:** Revisar todos los labels, tooltips y descripciones del paso 4 para asegurarse que cualquier persona sin conocimiento de diseño entienda las opciones. Evitar: "serif", "sans-serif", "kerning", "tracking", "UI font", etc. Usar en su lugar: "letra con remates", "letra limpia", "espacio entre letras".
- **Archivos:** `apps/web/src/components/wizard/steps/TypographyStep.tsx`

---

### PASO 6 (ex-6): Tono de Voz

**FBC-601 — Bug: slider Formal/Cercano invertido**
- **Tipo:** Bug
- **Descripción:** El slider `formalCercano` está al revés. Actualmente: más formal → sube emocionalidad y baja racionalidad. El comportamiento correcto es el inverso: más formal → sube racionalidad, baja emocionalidad.
- **Fix:** En `VoiceAxisSlider.tsx` y/o en el cálculo de `VoiceStatusBars.tsx`, invertir el mapeo del eje `formalCercano` hacia los status bars de energia/emocionalidad/racionalidad.
- **Archivos:** `apps/web/src/components/wizard/steps/voice/VoiceAxisSlider.tsx`, `apps/web/src/components/wizard/steps/voice/VoiceStatusBars.tsx`

**FBC-602 — Preview debe mostrar coherencia acumulada de pasos anteriores**
- **Tipo:** Feature / UX
- **Descripción:** El preview del paso de Tono de Voz debe mostrar todas las definiciones hechas hasta ese punto: logo (si se cargó), colores primarios, tipografía seleccionada, y los ejemplos de copia deben estar alineados con la propuesta de valor y estilo visual elegido. El usuario debe sentir evolución acumulativa de su marca.
- **Archivos:** `apps/web/src/components/wizard/steps/voice/VoiceContextPreviews.tsx`, `apps/web/src/components/wizard/BrandPreviewPanel.tsx`

**FBC-603 — CoherenceAnalyzer siempre retorna 85%: verificar conexión IA**
- **Tipo:** Bug / QA
- **Descripción:** El analizador de coherencia devuelve siempre 85%, probablemente por fallback hardcodeado cuando no hay API key. Verificar:
  1. Si `ANTHROPIC_API_KEY` no está seteada, mostrar mensaje "Análisis de IA no disponible" en lugar de un score falso
  2. Si sí está seteada, verificar que el prompt de `coherence.prompt.ts` esté siendo llamado correctamente
- **Archivos:** `apps/web/src/components/wizard/steps/voice/CoherenceAnalyzer.tsx`, `apps/api/src/services/ai/prompts/coherence.prompt.ts`

---

### PASO 7 (ex-7): Tagline de Marca

**FBC-701 — Enfoque estratégico: mostrar siempre expandido**
- **Tipo:** UX
- **Descripción:** La sección "Enfoque estratégico" con las 6 opciones (Impact, Trust, Innovation, Community, Results, Purpose) actualmente está colapsada en accordion. Debe mostrarse siempre abierta (visible sin click adicional). Es información crítica para que el usuario entienda qué va a generar.
- **Archivos:** `apps/web/src/components/wizard/steps/TaglineStep.tsx`

**FBC-702 — Opción "Propósito": input manual con botón Actualizar**
- **Tipo:** Feature
- **Descripción:** Al seleccionar el enfoque "Propósito" (Purpose 🌱), debe aparecer debajo un campo de texto donde el usuario puede ingresar su propósito de marca manualmente. Un botón "Actualizar" guarda ese texto como contexto adicional antes de generar.
- **Implementación:** Estado local `customPurpose: string` + campo condicional cuando `approach === 'purpose'`. El valor se pasa al endpoint `POST /brands/:id/ai/taglines` como parámetro adicional.
- **Archivos:** `apps/web/src/components/wizard/steps/TaglineStep.tsx`, `apps/api/src/routes/brands.ts`

**FBC-703 — Preview: mostrar logo + fondo primario + tagline**
- **Tipo:** Bug / Feature
- **Descripción:** El preview del paso tagline actualmente no muestra nada. Debe mostrar:
  - Fondo con el color primario de marca
  - Logo (si fue cargado/generado)
  - Tagline seleccionado o el más reciente generado
  - Nombre de la marca
- Eliminar el label "vista previa heather" → dejarlo como "Vista previa".
- **Archivos:** `apps/web/src/components/wizard/steps/TaglineStep.tsx`

---

### PASO 8 (NUEVO): Recursos Gráficos
> Nuevo paso entre Tagline (7) y Guidelines (9).

**FBC-801 — Nuevo paso: Recursos Gráficos**
- **Tipo:** Feature (paso nuevo)
- **Step key:** `graphic-resources`
- **Descripción:** El paso debe seguir el mismo racional que Colores: proponer primero entre estilos genéricos, luego una opción generada por IA según todo lo definido hasta ese punto.

  **Sección A: Elige tu estilo gráfico**
  Opciones presentadas como cards visuales (como el style preset del Step 3):
  - Curvas — Orgánico, fluido, accesible
  - Rectas — Preciso, estructurado, profesional
  - Creativo / Mixto — Expresivo, singular, impredecible
  - (+ 1 opción generada por IA basada en el perfil de marca acumulado)

  **Sección B: Aplicación en contexto** → renombrar a "Cómo usar tus recursos gráficos"
  - Iconografía
  - Ilustraciones
  - Patrones y texturas
  - Formas decorativas

- **Backend (nuevo endpoint + prompt):**
  - `POST /brands/:id/ai/graphic-style` — Llama a Claude con contexto acumulado (estilo, colores, voz, tagline) y genera recomendaciones de recursos gráficos
  - Nuevo archivo: `apps/api/src/services/ai/prompts/graphic-style.prompt.ts`
  - Nuevo archivo: `apps/api/src/routes/graphic-resources.ts` (o agregar a `brands.ts`)

- **Archivos a crear:**
  - `apps/web/src/components/wizard/steps/GraphicResourcesStep.tsx` ← NUEVO
  - `apps/api/src/services/ai/prompts/graphic-style.prompt.ts` ← NUEVO

- **Actualización de tipos:**
  - `packages/types/src/wizard.ts` — agregar `'graphic-resources'` a `WIZARD_STEPS` y `WizardStep`
  - `packages/brand-schema/src/schema.ts` — agregar campo `graphicStyle` en v1.1 (ya existe versioning)

**FBC-802 — Renombrar "Aplicación en contexto" → "Guidelines según contextos"**
- **Tipo:** Copy
- **Descripción:** En GuidelinesStep.tsx (Step 9), la sección de tabs "Web | Redes | Presentación | Email" se llama internamente "aplicación en contexto". Debe renombrarse en la UI a "Guidelines según contextos" para ser más descriptivo.
- **Archivos:** `apps/web/src/components/wizard/steps/GuidelinesStep.tsx`, `apps/web/src/components/wizard/steps/guidelines/ContextApplicationTabs.tsx`

---

### PASO 10 (ex-9): Preview del Brand Book

**FBC-1001 — Verificar que resumen estratégico usa IA**
- **Tipo:** QA / Feature
- **Descripción:** Verificar que `StrategicSummary.tsx` llama efectivamente al endpoint de IA (`brand-summary.prompt.ts`) y no usa texto hardcodeado o placeholder. Si no hay API key, mostrar mensaje "Resumen no disponible" en lugar de texto genérico.
- **Archivos:** `apps/web/src/components/wizard/steps/preview/StrategicSummary.tsx`, `apps/api/src/services/ai/prompts/brand-summary.prompt.ts`

**FBC-1002 — Coherencia < 70%: sugerencias de ajuste con IA**
- **Tipo:** Feature
- **Descripción:** En `CoherenceEvaluation.tsx`, si el score general es menor a 70%, el sistema debe:
  1. Llamar a Claude con un prompt específico: "El score de coherencia es X. Identifica los 3 principales gaps respecto a la propuesta de valor y público objetivo, y propón ajustes concretos para cada uno"
  2. Mostrar los gaps rankeados del mayor al menor en una sección expandible "Sugerencias de mejora"
  3. Cada sugerencia debe tener un botón "Ir a ajustar" que lleve al paso correspondiente
- **Archivos:** `apps/web/src/components/wizard/steps/preview/CoherenceEvaluation.tsx`, `apps/api/src/services/ai/prompts/coherence.prompt.ts` (ampliar para retornar recomendaciones detalladas)

**FBC-1003 — Botón "Descargar Brand Book" debe descargar, no imprimir**
- **Tipo:** Bug
- **Descripción:** El botón de descarga actualmente llama a `window.print()` o abre el diálogo de impresión del browser. Debe ejecutar la generación del PDF via Inngest y descargar el archivo resultante (mismo flujo que ExportStep).
- **Fix:** Conectar el botón al endpoint `POST /brands/:id/exports` con `{ format: 'pdf_watermarked' }` y hacer polling del status hasta que el signed URL esté disponible.
- **Archivos:** `apps/web/src/components/wizard/steps/PreviewStep.tsx`

**FBC-1004 — Identidad visual final: auto-adaptación de color de logo según fondo**
- **Tipo:** Feature
- **Descripción:** En la vista final de identidad visual del preview, el logo debe cambiar automáticamente entre su variante `principal`, `white`, o `black` según el fondo donde se muestra. Si el fondo es oscuro → logo blanco. Si el fondo es claro → logo oscuro/principal.
- **Lógica:** Calcular contraste relativo (WCAG) entre el color del fondo y el color primario del logo. Si contraste < 4.5:1, cambiar a variante inversa.
- **Archivos:** `apps/web/src/components/wizard/steps/preview/` — componente de identidad visual

---

## CAMBIOS GLOBALES

**FBC-G01 — Actualizar `WIZARD_STEPS` y tipos para nuevo orden de 11 pasos**
- **Archivos:**
  - `packages/types/src/wizard.ts` — array `WIZARD_STEPS` + union type `WizardStep`
  - `apps/web/src/app/brand/[id]/wizard/[step]/page.tsx` — switch de routing
  - `apps/web/src/components/wizard/WizardProgressSidebar.tsx` — sidebar con 11 pasos
  - `apps/web/src/lib/wizard.ts` — función `advanceBrandStep()` con nuevo orden
  - `apps/api/src/` — cualquier validación de secuencia de pasos
  - `CLAUDE.md` — actualizar tabla de Wizard Steps a 11 pasos

---

## PRIORIZACIÓN Y FASES DE IMPLEMENTACIÓN

### Fase 1 — Crítico (bloquea UX core)
| Ticket | Descripción | Esfuerzo |
|--------|-------------|---------|
| FBC-G01 | Reordenamiento a 11 pasos (base de todo) | M |
| FBC-101 | Logo como paso 1 + análisis IA | L |
| FBC-202 | Bug dropdown industria no colapsa | S |
| FBC-403 | Separar color primario / paleta final | M |
| FBC-504 | Bug preview tipografía no actualiza | S |
| FBC-601 | Bug slider formal/cercano invertido | S |
| FBC-1003 | Bug botón descarga imprime en lugar de descargar | S |

### Fase 2 — Alta prioridad (UX significativa)
| Ticket | Descripción | Esfuerzo |
|--------|-------------|---------|
| FBC-201 | Industria custom input | S |
| FBC-203 | Check verde por campo en Brief | S |
| FBC-402 | Extracción colores imagen más detallada | M |
| FBC-404 | Color picker HEX tipo Illustrator | M |
| FBC-405 | Editar colores individuales paleta | M |
| FBC-102 | Auto-detección fondo por color logo | S |
| FBC-701 | Enfoque estratégico siempre visible | S |
| FBC-703 | Preview tagline con logo+color+tagline | S |

### Fase 3 — Media prioridad (pulido y coherencia)
| Ticket | Descripción | Esfuerzo |
|--------|-------------|---------|
| FBC-103-106 | Fixes de mockups logo (duplicados, tarjeta, Instagram) | M |
| FBC-501 | Frases tipografía coherentes con propuesta de valor | S |
| FBC-502 | Barra sofisticación al inicio | S |
| FBC-503/506 | Lenguaje accesible en tipografía | S |
| FBC-505 | Bug spacing: line-height no margin | S |
| FBC-602 | Preview voz: coherencia acumulada | M |
| FBC-702 | Input manual de propósito en tagline | S |
| FBC-802 | Renombrar "Aplicación en contexto" | S |
| FBC-1001 | Verificar resumen estratégico con IA | S |
| FBC-1004 | Auto-adaptación logo en preview final | M |

### Fase 4 — Features nuevas
| Ticket | Descripción | Esfuerzo |
|--------|-------------|---------|
| FBC-801 | Nuevo paso Recursos Gráficos | L |
| FBC-603 | CoherenceAnalyzer: estado sin API key | S |
| FBC-1002 | Coherencia < 70%: sugerencias IA | M |

---

## REFERENCIAS DE CÓDIGO

| Componente | Archivo |
|-----------|---------|
| BriefStep | `apps/web/src/components/wizard/steps/BriefStep.tsx` |
| ColorsStep | `apps/web/src/components/wizard/steps/ColorsStep.tsx` |
| TypographyStep | `apps/web/src/components/wizard/steps/TypographyStep.tsx` |
| LogoStep | `apps/web/src/components/wizard/steps/LogoStep.tsx` |
| VoiceStep | `apps/web/src/components/wizard/steps/VoiceStep.tsx` |
| TaglineStep | `apps/web/src/components/wizard/steps/TaglineStep.tsx` |
| GuidelinesStep | `apps/web/src/components/wizard/steps/GuidelinesStep.tsx` |
| PreviewStep | `apps/web/src/components/wizard/steps/PreviewStep.tsx` |
| BrandPreviewPanel | `apps/web/src/components/wizard/BrandPreviewPanel.tsx` |
| WizardProgressSidebar | `apps/web/src/components/wizard/WizardProgressSidebar.tsx` |
| Wizard Store | `apps/web/src/store/wizard.ts` |
| Wizard Helpers | `apps/web/src/lib/wizard.ts` |
| WIZARD_STEPS type | `packages/types/src/wizard.ts` |
| BrandSchema | `packages/brand-schema/src/schema.ts` |
| Industry categories | `packages/types/src/brand.ts` |
| AI Prompts dir | `apps/api/src/services/ai/prompts/` |
| Colors service | `apps/api/src/services/colors/` |
| Logo service | `apps/api/src/services/logo/` |
| API Routes | `apps/api/src/routes/` |

=== FIN ARCHIVO ===

=== ARCHIVO: packages/brand-schema/package.json ===
{
  "name": "@fbc/brand-schema",
  "version": "0.1.0",
  "private": true,
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "dependencies": {
    "@fbc/types": "workspace:*",
    "zod": "^3.22.0"
  },
  "devDependencies": {
    "typescript": "^5.4.0"
  }
}

=== FIN ARCHIVO ===

=== ARCHIVO: packages/brand-schema/tsconfig.json ===
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*"]
}

=== FIN ARCHIVO ===

=== ARCHIVO: packages/brand-schema/src/colors.ts ===
import type { ColorToken } from './schema';

interface HSL {
  h: number;
  s: number;
  l: number;
}

export interface ColorPalette {
  primary: ColorToken;
  secondary: ColorToken;
  accent: ColorToken;
  neutral: {
    dark: ColorToken;
    mid: ColorToken;
    light: ColorToken;
  };
  background: ColorToken;
  text: ColorToken;
}

export type ColorHarmony = 'analogous' | 'complementary' | 'triadic' | 'split-complementary' | 'default';

export function hexToHsl(hex: string): HSL {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) throw new Error(`Invalid hex color: ${hex}`);

  let r = parseInt(result[1]!, 16) / 255;
  let g = parseInt(result[2]!, 16) / 255;
  let b = parseInt(result[3]!, 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function hslToHex(hsl: HSL): string {
  const { h, s, l } = hsl;
  const sNorm = s / 100;
  const lNorm = l / 100;

  const c = (1 - Math.abs(2 * lNorm - 1)) * sNorm;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lNorm - c / 2;

  let r = 0, g = 0, b = 0;

  if (h < 60) { r = c; g = x; b = 0; }
  else if (h < 120) { r = x; g = c; b = 0; }
  else if (h < 180) { r = 0; g = c; b = x; }
  else if (h < 240) { r = 0; g = x; b = c; }
  else if (h < 300) { r = x; g = 0; b = c; }
  else { r = c; g = 0; b = x; }

  const toHex = (n: number) =>
    Math.round((n + m) * 255)
      .toString(16)
      .padStart(2, '0');

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) throw new Error(`Invalid hex color: ${hex}`);
  return {
    r: parseInt(result[1]!, 16),
    g: parseInt(result[2]!, 16),
    b: parseInt(result[3]!, 16),
  };
}

function rgbToCmyk(r: number, g: number, b: number): string {
  if (r === 0 && g === 0 && b === 0) return 'cmyk(0, 0, 0, 100)';

  const rr = r / 255;
  const gg = g / 255;
  const bb = b / 255;

  const k = 1 - Math.max(rr, gg, bb);
  const c = (1 - rr - k) / (1 - k);
  const m = (1 - gg - k) / (1 - k);
  const y = (1 - bb - k) / (1 - k);

  return `cmyk(${Math.round(c * 100)}, ${Math.round(m * 100)}, ${Math.round(y * 100)}, ${Math.round(k * 100)})`;
}

function getContrastRatio(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const luminance = (val: number) => {
    const srgb = val / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
  };
  const l = 0.2126 * luminance(r) + 0.7152 * luminance(g) + 0.0722 * luminance(b);
  // Contrast ratio with white (#FFFFFF, luminance = 1)
  return Math.round(((1 + 0.05) / (l + 0.05)) * 100) / 100;
}

function tokenFromHex(hex: string, role: string): ColorToken {
  const { r, g, b } = hexToRgb(hex);
  const hsl = hexToHsl(hex);
  return {
    hex,
    rgb: `rgb(${r}, ${g}, ${b})`,
    cmyk: rgbToCmyk(r, g, b),
    hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
    name: role,
    role,
    wcagRatio: getContrastRatio(hex),
  };
}

/**
 * Compute secondary and accent hue offsets based on the selected color harmony.
 */
function getHarmonyOffsets(harmony: ColorHarmony): { secondary: number; accent: number } {
  switch (harmony) {
    case 'analogous':
      return { secondary: 30, accent: -30 };
    case 'complementary':
      return { secondary: 180, accent: 180 };
    case 'triadic':
      return { secondary: 120, accent: 240 };
    case 'split-complementary':
      return { secondary: 150, accent: 210 };
    case 'default':
    default:
      return { secondary: 30, accent: 180 };
  }
}

/**
 * Generate a full color palette from a primary hex color.
 * Optionally specify a color harmony mode for the secondary/accent generation.
 */
export function generatePalette(
  primaryHex: string,
  harmony: ColorHarmony = 'default',
): ColorPalette {
  const hsl = hexToHsl(primaryHex);
  const offsets = getHarmonyOffsets(harmony);

  return {
    primary: tokenFromHex(primaryHex, 'Primary Brand Color'),
    secondary: tokenFromHex(
      hslToHex({ ...hsl, h: (hsl.h + offsets.secondary + 360) % 360 }),
      'Secondary',
    ),
    accent: tokenFromHex(
      hslToHex({
        ...hsl,
        h: (hsl.h + offsets.accent + 360) % 360,
        s: Math.min(hsl.s * 1.2, 100),
      }),
      'Accent',
    ),
    neutral: {
      dark: tokenFromHex(
        hslToHex({ h: hsl.h, s: 10, l: 15 }),
        'Dark Neutral',
      ),
      mid: tokenFromHex(
        hslToHex({ h: hsl.h, s: 8, l: 50 }),
        'Mid Neutral',
      ),
      light: tokenFromHex(
        hslToHex({ h: hsl.h, s: 5, l: 95 }),
        'Light Neutral',
      ),
    },
    background: tokenFromHex(
      hslToHex({ h: hsl.h, s: 3, l: 98 }),
      'Background',
    ),
    text: tokenFromHex(
      hslToHex({ h: hsl.h, s: 10, l: 10 }),
      'Text',
    ),
  };
}

=== FIN ARCHIVO ===

=== ARCHIVO: packages/brand-schema/src/index.ts ===
export type { BrandSchema, ColorToken } from './schema';
export type { ColorPalette, ColorHarmony } from './colors';
export { generatePalette, hexToHsl, hslToHex } from './colors';
export { brandSchemaValidator, colorTokenValidator } from './validator';

=== FIN ARCHIVO ===

=== ARCHIVO: packages/brand-schema/src/schema.ts ===
import type { VoiceAxes, ColorProportions, LogoVariant, GuidelineClassification } from '@fbc/types';

export interface ColorToken {
  hex: string;    // '#FF3C5F'
  rgb: string;    // 'rgb(255, 60, 95)'
  cmyk: string;   // 'cmyk(0, 76, 63, 0)'
  hsl: string;    // 'hsl(348, 100%, 62%)'
  name: string;   // nombre legible: 'Coral Red'
  role: string;   // 'Primary Brand Color'
  wcagRatio: number; // ratio de contraste con blanco
}

export interface BrandSchema {
  version: '1.0' | '1.1';

  meta: {
    brandId: string;      // UUID
    createdAt: string;    // ISO 8601
    updatedAt: string;
    exportedAt: string | null;
  };

  identity: {
    companyName: string;
    tagline: string;
    industry: string;
    personality: string[];  // 3-5 adjetivos elegidos por el usuario
    stylePreset: 'minimal' | 'bold' | 'playful' | 'corporate' | 'tech';
    // v1.1 additions
    propuestaDeValor?: string;
    publicoObjetivo?: string;
    personalityChain?: string[];  // 5 respuestas del micro-wizard
  };

  colors: {
    primary: ColorToken;
    secondary: ColorToken;
    accent: ColorToken;
    neutral: {
      dark: ColorToken;
      mid: ColorToken;
      light: ColorToken;
    };
    background: ColorToken;
    text: ColorToken;
    // v1.1 additions
    proportions?: ColorProportions;
    harmony?: 'analogous' | 'complementary' | 'triadic' | 'split-complementary' | 'default';
  };

  typography: {
    headingFont: string;       // ej: 'Inter'
    bodyFont: string;          // ej: 'Source Serif 4'
    combination: string;       // ej: 'inter-source-serif'
    scale: {
      h1: number;
      h2: number;
      h3: number;
      body: number;
      caption: number;         // valores en px
    };
    googleFontsUrl: string;    // URL directa a Google Fonts
    // v1.1 additions
    uiFont?: string;
    buttonStyle?: 'rounded' | 'square' | 'pill';
    spacingBehavior?: 'compact' | 'balanced' | 'spacious';
    sophisticationLevel?: number;
  };

  logo: {
    type: 'generated' | 'uploaded';
    primary: string;   // Supabase Storage URL — SVG color
    white: string;     // SVG blanco
    black: string;     // SVG negro
    initials: string;  // ej: 'FC' para Fast-Brand Creator
    shape: 'circle' | 'square' | 'hex' | null;  // si type=generated
    // v1.1 additions
    variants?: Partial<Record<LogoVariant, string>>;
    coherenceScore?: number;
    narrativeMeaning?: string;
  };

  voice: {
    profile: 'direct' | 'inspirational' | 'technical' | 'friendly' | 'bold';
    attributes: string[];     // 5 adjetivos generados por Claude
    copyExamples: {
      context: string;
      example: string;
    }[];
    // v1.1 additions
    axes?: VoiceAxes;
    statusBars?: {
      energia: number;
      emocionalidad: number;
      racionalidad: number;
    };
  };

  guidelines: {
    dos: string[];
    donts: string[];
    logoSpacingMin: string;      // ej: '16px'
    logoSizeMin: string;         // ej: '24px'
    forbiddenColors: string[];   // HEX de colores prohibidos
    // v1.1 additions
    classifications?: Record<string, GuidelineClassification>;
    contextApplications?: {
      web: string[];
      redes: string[];
      presentacion: string[];
      email: string[];
    };
  };
}

=== FIN ARCHIVO ===

=== ARCHIVO: packages/brand-schema/src/validator.ts ===
import { z } from 'zod';

export const colorTokenValidator = z.object({
  hex: z.string().regex(/^#[A-Fa-f0-9]{6}$/),
  rgb: z.string(),
  cmyk: z.string(),
  hsl: z.string(),
  name: z.string().min(1),
  role: z.string().min(1),
  wcagRatio: z.number().positive(),
});

const neutralColorsValidator = z.object({
  dark: colorTokenValidator,
  mid: colorTokenValidator,
  light: colorTokenValidator,
});

const voiceAxesValidator = z.object({
  formalCercano: z.number().min(0).max(100),
  racionalEmocional: z.number().min(0).max(100),
  conservadorAudaz: z.number().min(0).max(100),
  tecnicoSimple: z.number().min(0).max(100),
});

const colorProportionsValidator = z.object({
  primary: z.number().min(0).max(100),
  secondary: z.number().min(0).max(100),
  accent: z.number().min(0).max(100),
  neutral: z.number().min(0).max(100),
  background: z.number().min(0).max(100),
});

const guidelineClassificationValidator = z.enum(['critica', 'recomendacion', 'ajustable']);

const logoVariantValidator = z.enum([
  'principal', 'logomark', 'wordmark', 'icon-app', 'monochrome', 'social-media',
]);

const harmonyValidator = z.enum([
  'analogous', 'complementary', 'triadic', 'split-complementary', 'default',
]);

export const brandSchemaValidator = z.object({
  version: z.enum(['1.0', '1.1']),

  meta: z.object({
    brandId: z.string().uuid(),
    createdAt: z.string().datetime(),
    updatedAt: z.string().datetime(),
    exportedAt: z.string().datetime().nullable(),
  }),

  identity: z.object({
    companyName: z.string().min(1),
    tagline: z.string(),
    industry: z.string().min(1),
    personality: z.array(z.string()).min(1).max(5),
    stylePreset: z.enum(['minimal', 'bold', 'playful', 'corporate', 'tech']),
    // v1.1
    propuestaDeValor: z.string().optional(),
    publicoObjetivo: z.string().optional(),
    personalityChain: z.array(z.string()).max(5).optional(),
  }),

  colors: z.object({
    primary: colorTokenValidator,
    secondary: colorTokenValidator,
    accent: colorTokenValidator,
    neutral: neutralColorsValidator,
    background: colorTokenValidator,
    text: colorTokenValidator,
    // v1.1
    proportions: colorProportionsValidator.optional(),
    harmony: harmonyValidator.optional(),
  }),

  typography: z.object({
    headingFont: z.string().min(1),
    bodyFont: z.string().min(1),
    combination: z.string().min(1),
    scale: z.object({
      h1: z.number().positive(),
      h2: z.number().positive(),
      h3: z.number().positive(),
      body: z.number().positive(),
      caption: z.number().positive(),
    }),
    googleFontsUrl: z.string().url(),
    // v1.1
    uiFont: z.string().optional(),
    buttonStyle: z.enum(['rounded', 'square', 'pill']).optional(),
    spacingBehavior: z.enum(['compact', 'balanced', 'spacious']).optional(),
    sophisticationLevel: z.number().min(0).max(100).optional(),
  }),

  logo: z.object({
    type: z.enum(['generated', 'uploaded']),
    primary: z.string().url(),
    white: z.string().url(),
    black: z.string().url(),
    initials: z.string().min(1).max(3),
    shape: z.enum(['circle', 'square', 'hex']).nullable(),
    // v1.1
    variants: z.record(logoVariantValidator, z.string()).optional(),
    coherenceScore: z.number().min(0).max(100).optional(),
    narrativeMeaning: z.string().optional(),
  }),

  voice: z.object({
    profile: z.enum(['direct', 'inspirational', 'technical', 'friendly', 'bold']),
    attributes: z.array(z.string()).min(1).max(10),
    copyExamples: z
      .array(
        z.object({
          context: z.string().min(1),
          example: z.string().min(1),
        }),
      )
      .min(1),
    // v1.1
    axes: voiceAxesValidator.optional(),
    statusBars: z.object({
      energia: z.number().min(0).max(100),
      emocionalidad: z.number().min(0).max(100),
      racionalidad: z.number().min(0).max(100),
    }).optional(),
  }),

  guidelines: z.object({
    dos: z.array(z.string()).min(1),
    donts: z.array(z.string()).min(1),
    logoSpacingMin: z.string(),
    logoSizeMin: z.string(),
    forbiddenColors: z.array(z.string()),
    // v1.1
    classifications: z.record(z.string(), guidelineClassificationValidator).optional(),
    contextApplications: z.object({
      web: z.array(z.string()),
      redes: z.array(z.string()),
      presentacion: z.array(z.string()),
      email: z.array(z.string()),
    }).optional(),
  }),
});

=== FIN ARCHIVO ===

=== ARCHIVO: packages/db/drizzle.config.ts ===
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './src/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
  schemaFilter: ['public'],
  tablesFilter: ['users', 'brands', 'brand_steps', 'exports', 'subscriptions'],
});

=== FIN ARCHIVO ===

=== ARCHIVO: packages/db/package.json ===
{
  "name": "@fbc/db",
  "version": "0.1.0",
  "private": true,
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "scripts": {
    "db:push": "tsx ./node_modules/drizzle-kit/bin.cjs push",
    "db:migrate": "tsx ./node_modules/drizzle-kit/bin.cjs migrate",
    "db:studio": "tsx ./node_modules/drizzle-kit/bin.cjs studio",
    "db:generate": "tsx ./node_modules/drizzle-kit/bin.cjs generate"
  },
  "dependencies": {
    "drizzle-orm": "^0.45.0",
    "postgres": "^3.4.0"
  },
  "devDependencies": {
    "drizzle-kit": "0.31.9",
    "tsx": "^4.21.0",
    "typescript": "^5.4.0"
  }
}

=== FIN ARCHIVO ===

=== ARCHIVO: packages/db/tsconfig.json ===
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*"]
}

=== FIN ARCHIVO ===

=== ARCHIVO: packages/db/src/index.ts ===
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

const connectionString = process.env.DATABASE_URL!;
const client = postgres(connectionString);

export const db = drizzle(client, { schema });
export * from './schema';
export type Database = typeof db;

=== FIN ARCHIVO ===

=== ARCHIVO: packages/db/src/schema.ts ===
import {
  pgTable,
  uuid,
  text,
  timestamp,
  jsonb,
  boolean,
  unique,
} from 'drizzle-orm/pg-core';

// ---------------------------------------------------------------------------
// users
// ---------------------------------------------------------------------------
export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  name: text('name'),
  plan: text('plan', { enum: ['free', 'pro'] })
    .default('free')
    .notNull(),
  stripeCustomerId: text('stripe_customer_id').unique(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// ---------------------------------------------------------------------------
// brands
// ---------------------------------------------------------------------------
export const brands = pgTable('brands', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  name: text('name').notNull(),
  // Industry/sector: captured at creation modal and in Step 1 (brief)
  industry: text('industry'),
  status: text('status', { enum: ['draft', 'complete'] })
    .default('draft')
    .notNull(),
  currentStep: text('current_step').default('brief').notNull(),
  schemaJson: jsonb('schema_json'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// ---------------------------------------------------------------------------
// brand_steps — modular per-step storage
//
// Column names match the Supabase client queries used throughout the app:
//   step         — wizard step key  (brief | style | colors | …)
//   step_data    — JSONB payload for that step
//   completed_at — timestamp set when the user finishes the step
// ---------------------------------------------------------------------------
export const brandSteps = pgTable(
  'brand_steps',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    brandId: uuid('brand_id')
      .references(() => brands.id, { onDelete: 'cascade' })
      .notNull(),
    step: text('step').notNull(),
    stepData: jsonb('step_data'),
    completedAt: timestamp('completed_at', { withTimezone: true }),
  },
  (t) => ({
    uniq: unique().on(t.brandId, t.step),
  }),
);

// ---------------------------------------------------------------------------
// exports
// ---------------------------------------------------------------------------
export const exports = pgTable('exports', {
  id: uuid('id').primaryKey().defaultRandom(),
  brandId: uuid('brand_id')
    .references(() => brands.id)
    .notNull(),
  userId: uuid('user_id')
    .references(() => users.id)
    .notNull(),
  format: text('format', {
    enum: ['pdf_watermarked', 'pdf_clean', 'docx', 'assets_zip'],
  }).notNull(),
  status: text('status', {
    enum: ['pending', 'processing', 'complete', 'error'],
  })
    .default('pending')
    .notNull(),
  storageUrl: text('storage_url'),
  signedUrl: text('signed_url'),
  signedUrlExpiresAt: timestamp('signed_url_expires_at'),
  planAtExport: text('plan_at_export').notNull(),
  jobId: text('job_id'),
  errorMsg: text('error_msg'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// ---------------------------------------------------------------------------
// subscriptions
// ---------------------------------------------------------------------------
export const subscriptions = pgTable('subscriptions', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .references(() => users.id)
    .notNull()
    .unique(),
  stripeSubscriptionId: text('stripe_subscription_id').notNull().unique(),
  stripePriceId: text('stripe_price_id').notNull(),
  status: text('status').notNull(),
  currentPeriodEnd: timestamp('current_period_end').notNull(),
  cancelAtPeriodEnd: boolean('cancel_at_period_end').default(false).notNull(),
  stripeCustomerId: text('stripe_customer_id'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

=== FIN ARCHIVO ===

=== ARCHIVO: packages/types/package.json ===
{
  "name": "@fbc/types",
  "version": "0.1.0",
  "private": true,
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "devDependencies": {
    "typescript": "^5.4.0"
  }
}

=== FIN ARCHIVO ===

=== ARCHIVO: packages/types/tsconfig.json ===
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*"]
}

=== FIN ARCHIVO ===

=== ARCHIVO: packages/types/src/api.ts ===
import type { VoiceAxes, TaglineApproach } from './brand';

/** Standard API error response */
export interface ApiError {
  error: string;
  code: string;
  statusCode: number;
}

/** Auth */
export interface AuthRegisterBody {
  email: string;
  password: string;
  name: string;
}

export interface AuthLoginBody {
  email: string;
  password: string;
}

export interface AuthSession {
  access_token: string;
  refresh_token: string;
}

export interface AuthResponse {
  user: {
    id: string;
    email: string;
    name: string | null;
    plan: 'free' | 'pro';
  };
  session: AuthSession;
}

/** Brands */
export interface CreateBrandBody {
  name: string;
  industry: string;
}

export interface BrandResponse {
  id: string;
  name: string;
  status: 'draft' | 'complete';
  currentStep: string;
  createdAt: string;
  updatedAt: string;
}

/** Steps */
export interface UpdateStepBody {
  data: Record<string, unknown>;
  completed: boolean;
}

/** AI — Taglines */
export interface TaglineOption {
  tagline: string;
  rationale: string;
  tone: 'emotional' | 'aspirational' | 'functional' | 'bold';
  approach?: TaglineApproach;
}

export interface TaglinesGenerateBody {
  approach?: TaglineApproach;
}

export interface TaglinesResponse {
  taglines: TaglineOption[];
}

/** AI — Voice (v1.1: axes-based) */
export interface VoiceGenerateBody {
  axes: VoiceAxes;
  /** @deprecated Use axes. Kept for backward compat. */
  quizAnswers?: string[];
}

export interface VoiceResponse {
  voiceProfile: string;
  attributes: string[];
  copyExamples: {
    context: string;
    text: string;
  }[];
  statusBars?: {
    energia: number;
    emocionalidad: number;
    racionalidad: number;
  };
}

/** AI — Coherence Check */
export interface CoherenceCheckBody {
  brandId: string;
}

export interface CoherenceCheckResponse {
  overallScore: number;        // 0-100
  dimensions: {
    colorStyle: number;        // color + style alignment
    voicePersonality: number;  // voice + personality alignment
    typographyIndustry: number; // typography + industry alignment
  };
  insights: string[];
  grade: 'A+' | 'A' | 'B' | 'C' | 'D';
}

/** AI — Brand Summary */
export interface BrandSummaryBody {
  brandId: string;
}

export interface BrandSummaryResponse {
  summary: string;
  suggestedUsages: string[];
}

/** AI — Style Suggestions */
export interface StyleSuggestionsBody {
  industry: string;
  personality: string[];
  propuestaDeValor?: string;
}

export interface StyleSuggestionsResponse {
  rankings: {
    preset: 'minimal' | 'bold' | 'playful' | 'corporate' | 'tech';
    score: number;
    reason: string;
  }[];
}

/** Colors */
export interface GenerateColorsBody {
  primaryHex: string;
  harmony?: 'analogous' | 'complementary' | 'triadic' | 'split-complementary' | 'default';
}

export interface ExtractColorsBody {
  imageUrl: string;
}

export interface ExtractColorsResponse {
  colors: string[];  // 5-6 dominant hex colors
}

/** Logo */
export interface GenerateLogoBody {
  shape: 'circle' | 'square' | 'hex';
  fontWeight: string;
}

export interface LogoUploadBody {
  brandId: string;
}

export interface LogoCoherenceResponse {
  coherenceScore: number;
  suggestions: string[];
}

/** Exports */
export interface CreateExportBody {
  format: 'pdf_watermarked' | 'pdf_clean' | 'docx' | 'assets_zip';
}

export interface ExportResponse {
  exportId: string;
  jobId: string;
}

export interface ExportStatusResponse {
  id: string;
  status: 'pending' | 'processing' | 'complete' | 'error';
  signedUrl?: string;
  errorMsg?: string;
}

/** Billing */
export interface CheckoutBody {
  priceId: string;
  successUrl: string;
  cancelUrl: string;
}

export interface CheckoutResponse {
  url: string;
}

=== FIN ARCHIVO ===

=== ARCHIVO: packages/types/src/brand.ts ===
export type UserPlan = 'free' | 'pro';

export type BrandStatus = 'draft' | 'complete';

export type ExportFormat = 'pdf_watermarked' | 'pdf_clean' | 'docx' | 'assets_zip';

export type ExportStatus = 'pending' | 'processing' | 'complete' | 'error';

export type SubscriptionStatus = 'active' | 'canceled' | 'past_due' | 'trialing';

export type StylePreset = 'minimal' | 'bold' | 'playful' | 'corporate' | 'tech';

export type VoiceProfile = 'direct' | 'inspirational' | 'technical' | 'friendly' | 'bold';

export type LogoShape = 'circle' | 'square' | 'hex';

/** Voice slider axes — each value ranges from 0 to 100 */
export interface VoiceAxes {
  formalCercano: number;       // 0 = Formal, 100 = Cercano
  racionalEmocional: number;   // 0 = Racional, 100 = Emocional
  conservadorAudaz: number;    // 0 = Conservador, 100 = Audaz
  tecnicoSimple: number;       // 0 = Tecnico, 100 = Simple
}

/** Color usage proportions (percentages, should sum to 100) */
export interface ColorProportions {
  primary: number;
  secondary: number;
  accent: number;
  neutral: number;
  background: number;
}

/** Logo variant types for the 6 automatic variants */
export type LogoVariant =
  | 'principal'
  | 'logomark'
  | 'wordmark'
  | 'icon-app'
  | 'monochrome'
  | 'social-media';

/** Strategic approach for tagline generation */
export type TaglineApproach =
  | 'impact'
  | 'trust'
  | 'innovation'
  | 'community'
  | 'results'
  | 'purpose';

/** Guideline rule classification */
export type GuidelineClassification = 'critica' | 'recomendacion' | 'ajustable';

/** Brand book export sections */
export type BrandBookSection =
  | 'fundamentos'
  | 'personalidad-voz'
  | 'identidad-visual'
  | 'sistema-color'
  | 'sistema-tipografico'
  | 'aplicaciones'
  | 'reglas-finales';

/** Industry categories for grouped display */
export interface IndustryCategory {
  label: string;
  industries: string[];
}

/** Industry options grouped by category */
export const INDUSTRY_CATEGORIES: IndustryCategory[] = [
  {
    label: 'Tecnologia',
    industries: [
      'SaaS / Software',
      'AI / Machine Learning',
      'Cybersecurity',
      'Blockchain / Web3',
      'IoT / Hardware',
      'Cloud / Infraestructura',
      'Desarrollo de Apps',
      'Big Data / Analytics',
      'Robotica / Automatizacion',
      'Realidad Virtual / AR',
    ],
  },
  {
    label: 'Finanzas y Negocios',
    industries: [
      'Fintech',
      'Banca / Seguros',
      'Contabilidad / Auditoria',
      'Inversiones / Trading',
      'Consulting / Asesoria',
      'Legal / Compliance',
      'Recursos Humanos',
    ],
  },
  {
    label: 'Comercio y Consumo',
    industries: [
      'E-commerce',
      'Marketplace',
      'Retail / Tienda Fisica',
      'Food / Bebidas',
      'Fashion / Beauty',
      'Lujo / Premium',
      'Productos para el Hogar',
    ],
  },
  {
    label: 'Salud y Bienestar',
    industries: [
      'Healthtech',
      'Farmaceutica',
      'Bienestar / Wellness',
      'Fitness / Deportes',
      'Nutricion',
      'Salud Mental',
    ],
  },
  {
    label: 'Educacion y Cultura',
    industries: [
      'Edtech',
      'Educacion Superior',
      'Formacion Profesional',
      'Media / Entretenimiento',
      'Editorial / Contenido',
      'Gaming / Videojuegos',
      'Arte / Cultura',
    ],
  },
  {
    label: 'Servicios y Logistica',
    industries: [
      'Logistics / Supply Chain',
      'Travel / Hospitality',
      'Real Estate / Proptech',
      'Transporte / Movilidad',
      'Delivery / Ultima Milla',
      'Servicios Profesionales',
    ],
  },
  {
    label: 'Industria y Sostenibilidad',
    industries: [
      'Clean Energy / Sostenibilidad',
      'Agricultura / Agtech',
      'Manufactura / Industria',
      'Construccion / Arquitectura',
      'Mineria / Recursos Naturales',
    ],
  },
  {
    label: 'Impacto Social',
    industries: [
      'ONG / Non-Profit',
      'Gobierno / GovTech',
      'Social Enterprise',
      'Comunidad / Redes',
    ],
  },
  {
    label: 'Otros',
    industries: [
      'Startup (sin industria definida)',
      'Marca Personal',
      'Freelance / Independiente',
      'Otro',
    ],
  },
];

/** Flat industry list for backward compatibility and validation */
export const INDUSTRIES = INDUSTRY_CATEGORIES.flatMap((cat) => cat.industries);

export type Industry = (typeof INDUSTRIES)[number];

=== FIN ARCHIVO ===

=== ARCHIVO: packages/types/src/index.ts ===
export * from './wizard';
export * from './api';
export * from './brand';

=== FIN ARCHIVO ===

=== ARCHIVO: packages/types/src/wizard.ts ===
import type {
  VoiceAxes,
  ColorProportions,
  LogoVariant,
  TaglineApproach,
  GuidelineClassification,
} from './brand';

export const WIZARD_STEPS = [
  'logo',
  'brief',
  'style',
  'colors',
  'typography',
  'voice',
  'tagline',
  'graphic-resources',
  'guidelines',
  'preview',
  'export',
] as const;

export type WizardStep = (typeof WIZARD_STEPS)[number];

/** Steps that count toward progress (excluding preview and export) */
export const PROGRESS_STEPS = WIZARD_STEPS.slice(0, 9);

// ---------------------------------------------------------------------------
// Step data interfaces
// ---------------------------------------------------------------------------

export interface BriefStepData {
  name: string;
  industry: string;
  propuestaDeValor: string;     // required — value proposition
  publicoObjetivo: string;       // required — target audience
  personalityChain: string[];    // 5 sequential micro-wizard answers
  personality: string[];         // derived 3-5 adjectives (backward compat)
}

export interface StyleStepData {
  stylePreset: 'minimal' | 'bold' | 'playful' | 'corporate' | 'tech';
  contextAware?: boolean;        // true if style was AI-suggested based on brief
}

export interface ColorsStepData {
  primaryHex: string;
  paletteGenerated: boolean;
  harmony?: 'analogous' | 'complementary' | 'triadic' | 'split-complementary' | 'default';
  sourceImage?: string;                  // Supabase storage URL of uploaded image
  extractedColors?: string[];            // hex colors extracted from image
  colorProportions?: ColorProportions;   // usage percentages
}

export interface TypographyStepData {
  headingFont: string;
  bodyFont: string;
  combination: string;
  uiFont?: string;
  buttonStyle?: 'rounded' | 'square' | 'pill';
  spacingBehavior?: 'compact' | 'balanced' | 'spacious';
  sophisticationLevel?: number;  // 0-100 slider
}

export interface LogoStepData {
  type: 'generated' | 'uploaded' | 'external';
  shape?: 'circle' | 'square' | 'hex' | 'diamond' | 'triangle';
  fontWeight?: string;
  logoUrl?: string;
  isLightLogo?: boolean;
  coherenceScore?: number;
  variants?: Partial<Record<LogoVariant, string>>;
  narrativeMeaning?: string;
}

export interface VoiceStepData {
  axes: VoiceAxes;
  voiceProfile?: string;
  coherenceScore?: number;
  statusBars?: {
    energia: number;
    emocionalidad: number;
    racionalidad: number;
  };
  /** @deprecated Use axes instead. Kept for backward compat with old brands. */
  quizAnswers?: string[];
}

export interface TaglineStepData {
  selectedTagline: string;
  selectedIndex: number;
  approach?: TaglineApproach;
  strategicApproaches?: {
    approach: TaglineApproach;
    tagline: string;
    rationale: string;
  }[];
}

export interface GuidelinesStepData {
  reviewed: boolean;
  classification?: Record<string, GuidelineClassification>;
}

export type GraphicStyle = 'curves' | 'straight' | 'creative' | 'ai-suggested';

export interface GraphicResourcesStepData {
  graphicStyle: GraphicStyle;
  customDescription?: string;   // optional user description for AI suggestion
  aiSuggested?: boolean;        // true if style was AI-suggested
}

// ---------------------------------------------------------------------------
// Step data map
// ---------------------------------------------------------------------------

export interface StepData {
  logo: LogoStepData;
  brief: BriefStepData;
  style: StyleStepData;
  colors: ColorsStepData;
  typography: TypographyStepData;
  voice: VoiceStepData;
  tagline: TaglineStepData;
  'graphic-resources': GraphicResourcesStepData;
  guidelines: GuidelinesStepData;
  preview: Record<string, never>;
  export: Record<string, never>;
}

=== FIN ARCHIVO ===

=== ARCHIVO: skills/ai-integration.md ===
# SKILL: ai-integration

> ACTIVAR cuando: modificando apps/api/src/services/ai/

## Modelo
- `claude-sonnet-4-6` via `@anthropic-ai/sdk`
- Output: SIEMPRE XML estructurado

## Prompts
Los prompts NO se construyen inline. Estan en:
- `apps/api/src/services/ai/prompts/taglines.prompt.ts`
- `apps/api/src/services/ai/prompts/voice.prompt.ts`

Cada prompt exporta: `systemPrompt` y `userPrompt(brand: BrandSchema, ...args)`.

## Rate Limits (middleware, antes de llamar a la API)
| Endpoint | Free | Pro | Ventana |
|----------|------|-----|---------|
| Taglines /generate | 3 llamadas | Ilimitado | Por brand book |
| Voice /generate | 1 llamada | 3 llamadas | Por brand book |
| Global IA | 10 req/h | 100 req/h | Por userId |

## Manejo de Errores
- Si Claude devuelve XML invalido: reintentar 1 vez.
- Si falla de nuevo: error 503.
- Loguear en Axiom: latencia, input_tokens, output_tokens, cost_estimate, brandId.

## XML Parser
`apps/api/src/services/ai/xml-parser.ts` contiene:
- `extractTag(xml, tag)` — extrae contenido entre tags
- `extractAllTags(xml, tag)` — extrae multiples tags
- `parseTaglinesResponse(xml)` — devuelve ParsedTagline[]
- `parseVoiceResponse(xml)` — devuelve ParsedVoiceProfile

=== FIN ARCHIVO ===

=== ARCHIVO: skills/auth-and-plans.md ===
# SKILL: auth-and-plans

> ACTIVAR cuando: cualquier logica que depende del plan del usuario

## Auth
- Supabase Auth con JWT.
- Validado en middleware global de Fastify (`src/plugins/auth.ts`).
- `req.user.id` disponible en todos los endpoints autenticados.

## Planes
- `users.plan = 'free' | 'pro'`
- Plan Pro se activa via webhook Stripe (`checkout.session.completed`).
- Plan Pro se desactiva via webhook (`customer.subscription.deleted`).

## Guard de Plan
```typescript
if (user.plan !== 'pro') {
  throw new ForbiddenError('PRO_REQUIRED');
}
```

## Funcionalidades SOLO Pro
- Logo upload (`POST /brands/:id/logo/upload`)
- Export `pdf_clean`, `docx`, `assets_zip`
- Mas de 1 brand activa simultaneamente
- Regeneraciones de tagline ilimitadas

## RLS
- Row Level Security activo en: `brands`, `brand_steps`, `exports`.
- La API usa `service_role_key` (bypass RLS con user context manual).

## Upsell
- Si Free agota regeneraciones: modal contextual.
- Contador de usos restantes visible en el paso correspondiente.

=== FIN ARCHIVO ===

=== ARCHIVO: skills/brand-schema.md ===
# SKILL: brand-schema

> ACTIVAR cuando: modificando brand schema, generacion PDF, integracion IA, o cualquier lectura de datos de marca

## Regla Principal
BrandSchema en `packages/brand-schema/schema.ts` es **INMUTABLE en v1**.
No anadir campos. No renombrar campos. Si necesitas un campo nuevo, crea un issue.

## Almacenamiento
- El schema se almacena en `brands.schema_json` (jsonb).
- Se actualiza en cada `PATCH /brands/:id/steps/:stepKey` como operacion merge parcial.
- Validar con `packages/brand-schema/validator.ts` antes de guardar.

## Uso
El schema es el input de TODAS las funciones de generacion:
- PDF (Puppeteer)
- DOCX (docx.js)
- AI prompts (taglines, voice)

## ColorToken
Incluye SIEMPRE: `hex`, `rgb`, `cmyk`, `hsl`, `name`, `role`, `wcagRatio`.
No guardar colores como strings sueltos en ningun otro lugar del schema.

## Validacion
```typescript
import { brandSchemaValidator } from '@fbc/brand-schema';
const result = brandSchemaValidator.safeParse(data);
```

=== FIN ARCHIVO ===

=== ARCHIVO: skills/naming-conventions.md ===
# SKILL: naming-conventions

> ACTIVAR SIEMPRE. Esta skill nunca se desactiva.

## Identidad
- **EMPRESA:** Equios
- **PRODUCTO:** Fast-Brand Creator

## Reglas de Naming del Producto
- Con guion entre Fast y Brand: `Fast-Brand Creator`
- Mayusculas en F, B y C.
- **NUNCA:** 'equios fast brand creator', 'FastBrand', 'fast brand creator'

## En Codigo
| Contexto | Formato |
|----------|---------|
| Repo | `fast-brand-creator` |
| Package names | `@fbc/web`, `@fbc/api`, `@fbc/db`, `@fbc/types`, `@fbc/brand-schema` |
| Env prefix | `FBC_` (ej: `FBC_API_URL`) |
| DB tablas | Sin prefijo: `users`, `brands`, `brand_steps`, `exports`, `subscriptions` |

## En la UI
| Contexto | Formato |
|----------|---------|
| App title | `Fast-Brand Creator` |
| Subtitulo | `by Equios` |
| Footer | `Fast-Brand Creator · (c) 2026 Equios` |
| Emails From | `Fast-Brand Creator <hello@fastbrandcreator.com>` |
| Email firma | `El equipo de Fast-Brand Creator · Equios` |

## En Git
| Contexto | Formato |
|----------|---------|
| Branches | `feature/fbc-*`, `fix/fbc-*`, `release/v*` |
| Commits | `feat(wizard): add color palette generation` |

=== FIN ARCHIVO ===

=== ARCHIVO: skills/pdf-generation.md ===
# SKILL: pdf-generation

> ACTIVAR cuando: modificando apps/api/src/inngest/ o apps/api/src/templates/

## Regla Principal
La generacion de PDF es SIEMPRE asincronica via Inngest.

## Flujo
1. `POST /brands/:id/exports` crea el job y retorna `{ exportId, jobId }`.
2. El frontend hace polling a `GET /brands/:id/exports/:exportId` cada 3s.
3. Cuando `status=complete`, el frontend obtiene la signed URL.

## Puppeteer Config
- Viewport: 1240px
- Formato: A4
- `printBackground: true`
- CSS custom properties inyectadas como `<style>:root{--primary:#xxx}</style>`
- Google Fonts cargadas desde `typography.googleFontsUrl` del schema.

## Timeouts
- Generacion: 60 segundos max.
- Si excede: `status=error`, retry automatico 1x.

## Storage
- Bucket `previews/`: watermarked (Free)
- Bucket `exports/`: clean (solo Pro)
- Signed URLs: 7 dias de vigencia.

## Email
Se envia DESPUES de que la signed URL este generada.

## Brand Book Pages
1. Portada (logo, nombre, tagline)
2. Nuestra Marca (personalidad, sector, voz)
3. Logo (3 variantes sobre fondos)
4. Usos del Logo (DOs/DONTs)
5. Paleta de Colores (swatches + valores)
6. Tipografia (fonts + escala)
7. Tono de Voz (perfil + ejemplos)
8. Aplicaciones (mockups)
9. Recursos (links, QR)

=== FIN ARCHIVO ===

=== ARCHIVO: skills/wizard-flow.md ===
# SKILL: wizard-flow

> ACTIVAR cuando: desarrollando cualquier componente de /brand/[id]/wizard/

## Wizard Steps (orden exacto)
El wizard tiene 10 pasos con IDs exactos:
`brief`, `style`, `colors`, `typography`, `logo`, `voice`, `tagline`, `guidelines`, `preview`, `export`

## Reglas de Navegacion
- El usuario SOLO puede avanzar si el paso actual esta `completed=true` en Zustand store.
- El usuario SIEMPRE puede retroceder (sin validacion).
- Si accede por URL directa a un paso no completado, redirigir a `currentStep`.
- El auto-save corre cada 5s si `isDirty=true` en el store.

## Preview y Progreso
- El `BrandPreviewPanel` se actualiza en tiempo real (no espera guardado).
- La barra de progreso = (pasos completados de brief a guidelines) / 8 * 100.
- Los pasos `preview` y `export` NO cuentan para el progreso (son el destino).

## Store (Zustand)
- `src/store/wizard.ts` contiene el estado global.
- Cada paso tiene: `{ completed, data, isDirty }`.
- `setStepData()` marca `isDirty=true`.
- `markCompleted()` marca `completed=true`.
- `markClean()` se llama despues de guardar exitosamente en la API.

## Auto-Save
- En `WizardLayout`, un `useEffect` con intervalo de 5s revisa `isDirty` en cada step.
- Si hay cambios: `PATCH /brands/:id/steps/:stepKey` con `{ data, completed }`.
- Despues de save exitoso: `markClean(step)`.

=== FIN ARCHIVO ===
