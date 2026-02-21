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
