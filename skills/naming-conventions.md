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
