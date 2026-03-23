# Agents, Schemas y Prompts - Auditoria Tecnica

## Tabla de contenido
- [Objetivo y alcance](#objetivo-y-alcance)
- [Mapa global de agentes](#mapa-global-de-agentes)
- [Indice de intervencion](#indice-de-intervencion)
- [Arbol A (raiz)](#arbol-a-raiz)
- [Arbol B (fast-brand-creator)](#arbol-b-fast-brand-creator)
- [Matriz de divergencias A vs B](#matriz-de-divergencias-a-vs-b)
- [Checklist de hardening priorizado](#checklist-de-hardening-priorizado)
- [Convencion operativa](#convencion-operativa)
- [Pruebas y escenarios de verificacion](#pruebas-y-escenarios-de-verificacion)
- [Anexo: prompts completos](#anexo-prompts-completos)

## Objetivo y alcance
Documento fuente unico para auditar y robustecer el proceso alrededor de agentes IA del proyecto.

Alcance:
- Arbol A: raiz del repo (`apps/*`, `packages/*`, `docs/*`).
- Arbol B: subarbol `fast-brand-creator/*`.
- Inventario tecnico completo por agente: endpoints, callers, contratos, parseo, fallback, dependencias de schema, riesgos.
- Prompts completos (texto integro) de implementaciones modulares e inline.

Este documento ahora funciona como fuente de verdad y tablero de ejecucion para convergencia A/B.

## Mapa global de agentes
| Agente | Funcion | Endpoints reales (A) | Estado A | Endpoints reales (B) | Estado B |
|---|---|---|---|---|---|
| `voice` | Perfil de voz desde ejes | `apps/web/src/app/api/ai/voice/route.ts` | Activo (prompt builder) | `fast-brand-creator/apps/web/src/app/api/ai/voice/route.ts` | Activo (prompt builder) |
| `taglines` | Generacion de 3 taglines | `apps/web/src/app/api/ai/taglines/route.ts` | Activo (prompt builder) | `fast-brand-creator/apps/web/src/app/api/ai/taglines/route.ts` | Activo (prompt builder) |
| `coherence` | Evaluacion de coherencia de marca | `apps/web/src/app/api/ai/coherence/route.ts` | Activo (prompt builder) | `fast-brand-creator/apps/web/src/app/api/ai/coherence/route.ts` | Activo (prompt builder) |
| `brand-summary` | Resumen estrategico en 3 parrafos | `apps/web/src/app/api/ai/brand-summary/route.ts` | Activo (prompt builder) | `fast-brand-creator/apps/web/src/app/api/ai/brand-summary/route.ts` | Activo (prompt builder) |
| `graphic-style` | Recomendacion de estilo grafico | `apps/web/src/app/api/ai/graphic-style/route.ts` | Activo (prompt builder) | `fast-brand-creator/apps/web/src/app/api/ai/graphic-style/route.ts` | Activo (prompt builder) |
| `style-suggestions` | Ranking de presets visuales | N/A endpoint real | Solo prompt modular disponible | N/A endpoint real | Solo prompt modular disponible |

Nota de arquitectura:
- En ambos arboles existen prompts modulares API en `apps/api/src/services/ai/prompts/*.prompt.ts`.
- En ambos arboles, las rutas web usan builders centralizados en `apps/web/src/lib/ai-prompts.ts`.
- `apps/api/src/routes/ai.ts` sigue en `501 Not implemented` en A y B.

## Indice de intervencion
### Donde se invoca IA desde UI
- `apps/web/src/components/wizard/steps/VoiceStep.tsx` -> `fetch('/api/ai/voice')`
- `apps/web/src/components/wizard/steps/TaglineStep.tsx` -> `fetch('/api/ai/taglines')`
- `apps/web/src/components/wizard/steps/voice/CoherenceAnalyzer.tsx` -> `fetch('/api/ai/coherence')`
- `apps/web/src/components/wizard/steps/preview/CoherenceEvaluation.tsx` -> `fetch('/api/ai/coherence')`
- `apps/web/src/components/wizard/steps/preview/StrategicSummary.tsx` -> `fetch('/api/ai/brand-summary')`
- `apps/web/src/components/wizard/steps/GraphicResourcesStep.tsx` -> `fetch('/api/ai/graphic-style')`

### Donde se llama proveedor IA
- Arbol A (web runtime): `apps/web/src/lib/ai-client.ts` (`callAI`, cascada `anthropic -> openai -> deepseek`)
- Arbol A (api runtime): `apps/api/src/services/ai/client.ts` (`callClaude`, cascada con SDKs)
- Arbol B (web runtime): `fast-brand-creator/apps/web/src/lib/ai-client.ts` (`callAI`, cascada `anthropic -> openai -> deepseek`)
- Arbol B (api runtime): `fast-brand-creator/apps/api/src/services/ai/client.ts` (cascada con errores tipados)

### Donde se parsea XML
- Parser generico API:
  - `apps/api/src/services/ai/xml-parser.ts`
  - `fast-brand-creator/apps/api/src/services/ai/xml-parser.ts`
- Parser web compartido:
  - `apps/web/src/lib/ai-xml-parser.ts`
  - `fast-brand-creator/apps/web/src/lib/ai-xml-parser.ts`
- Parseo inline residual:
  - Sin hallazgos en rutas web IA activas de A/B (actualmente usan parser compartido).

### Donde impacta persistencia / steps / schema
- Steps y contratos wizard:
  - `packages/types/src/wizard.ts`
  - `packages/types/src/ai.ts`
  - `fast-brand-creator/packages/types/src/ai.ts`
- Schema de marca y validacion:
  - `packages/brand-schema/src/schema.ts`
  - `packages/brand-schema/src/validator.ts`
- Persistencia de steps:
  - `apps/web/src/lib/wizard.ts`
  - `apps/api/src/routes/brands.ts`

## Arbol A (raiz)
### 1) Agente `voice`
- Endpoint real: `apps/web/src/app/api/ai/voice/route.ts`
- Callers:
  - `apps/web/src/components/wizard/steps/VoiceStep.tsx`
- Input JSON esperado (route):
  - `brandName: string`
  - `industry: string`
  - `personality: string[]`
  - `stylePreset?: string`
  - `axes: { formalCercano, racionalEmocional, conservadorAudaz, tecnicoSimple }`
- Output JSON:
  - `voiceProfile: string`
  - `voiceSummary: string | null`
  - `attributes: string[]`
  - `copyExamples: { context: string; text: string }[]`
  - `doSay: string[]`
  - `dontSay: string[]`
  - `fallback: boolean`
- Parseo/normalizacion:
  - Regex XML local (`extractTag`, `extractAllTags`)
  - Lista blanca `VALID_PROFILES`; si invalido usa `fallbackVoiceProfile(axes)`
- Fallback:
  - Si `AIUnavailableError` o fallo de parseo funcional -> heuristica local de ejes
- Dependencias:
  - `apps/web/src/lib/ai-client.ts`
  - `packages/types/src/wizard.ts` (`VoiceStepData.axes`)
- Riesgos:
  - Duplicidad entre prompt builder web y prompt modular API (`voice-axes.prompt.ts`)
  - Parseo regex sin schema estricto de salida

### 2) Agente `taglines`
- Endpoint real: `apps/web/src/app/api/ai/taglines/route.ts`
- Callers:
  - `apps/web/src/components/wizard/steps/TaglineStep.tsx`
- Input JSON esperado (route):
  - `brandName: string`
  - `industry: string`
  - `personality: string[]`
  - `style: string`
  - `voiceProfile: string`
  - (caller envia ademas `approach`, `propuestaDeValor`; route actual no tipa esos campos)
- Output JSON:
  - `taglines: { tagline, rationale, tone }[]`
  - `fallback: boolean`
- Parseo/normalizacion:
  - Regex XML local (`option`, `tagline`, `rationale`, `tone`)
- Fallback:
  - `fallbackTaglines()` por `voiceProfile` si no hay 3 opciones validas o AI no disponible
- Dependencias:
  - `apps/web/src/lib/ai-client.ts`
  - `packages/types/src/wizard.ts` (`TaglineStepData`)
- Riesgos:
  - Desalineacion caller/route (campos extra no tipados en route)
  - Duplicidad entre prompt builder web y prompt modular API (`taglines.prompt.ts`)

### 3) Agente `coherence`
- Endpoint real: `apps/web/src/app/api/ai/coherence/route.ts`
- Callers:
  - `apps/web/src/components/wizard/steps/voice/CoherenceAnalyzer.tsx`
  - `apps/web/src/components/wizard/steps/preview/CoherenceEvaluation.tsx`
- Input JSON esperado (route):
  - `brandName` + opcionales (`industry`, `personality`, `stylePreset`, `primaryHex`, `headingFont`, `voiceProfile`, `voiceAxes`, `tagline`, `propuestaDeValor`)
- Output JSON:
  - `overallScore: number`
  - `overallLabel: string`
  - `dimensions: { id, label, score, reasoning, tension }[]`
  - `recommendations: { priority, text }[]`
  - `fallback: boolean`
- Parseo/normalizacion:
  - Regex tags y `matchAll` para `<dimension>` y `<rec>`
- Fallback:
  - Retorna `{ fallback: true }` ante AI no disponible o error
- Dependencias:
  - `apps/web/src/lib/ai-client.ts`
  - `packages/types/src/wizard.ts` (voice axes)
- Riesgos:
  - Fallback sin payload minimo estructurado (solo `fallback: true`)
  - Parseo regex sin validacion de shape

### 4) Agente `brand-summary`
- Endpoint real: `apps/web/src/app/api/ai/brand-summary/route.ts`
- Caller:
  - `apps/web/src/components/wizard/steps/preview/StrategicSummary.tsx`
- Input JSON esperado:
  - `brandName` + opcionales (`industry`, `personality`, `stylePreset`, `primaryHex`, `headingFont`, `voiceProfile`, `tagline`, `propuestaDeValor`, `publicoObjetivo`)
- Output JSON:
  - `paragraphs: { id, title, text }[]`
  - `oneLiner: string`
  - `fallback: boolean`
- Parseo/normalizacion:
  - `matchAll` de `<paragraph id="...">`
- Fallback:
  - `{ fallback: true }` si no hay 3 parrafos validos o AI falla
- Dependencias:
  - `apps/web/src/lib/ai-client.ts`
- Riesgos:
  - Duplicidad entre prompt builder web y prompt modular API
  - Sin validacion schema de salida

### 5) Agente `graphic-style`
- Endpoint real: `apps/web/src/app/api/ai/graphic-style/route.ts`
- Caller:
  - `apps/web/src/components/wizard/steps/GraphicResourcesStep.tsx`
- Input JSON esperado:
  - `brandName` + opcionales (`industry`, `personality`, `stylePreset`, `primaryHex`, `voiceProfile`, `tagline`)
- Output JSON:
  - `style: 'curves' | 'straight' | 'creative'`
  - `rationale: string`
  - `description: string`
  - `fallback: boolean`
- Parseo/normalizacion:
  - Regex tags (`recommended_style`, `rationale`, `description`)
  - Lista blanca de estilos
- Fallback:
  - Mapea `stylePreset` a estilo por funcion `fallbackStyle`
- Dependencias:
  - `apps/web/src/lib/ai-client.ts`
  - `packages/types/src/wizard.ts` (`GraphicStyle`)
- Riesgos:
  - No existe prompt modular equivalente exacto (hay `style-suggestions` distinto alcance)

### 6) Capa modular API (A) existente pero no conectada a endpoints reales
- Prompt files:
  - `apps/api/src/services/ai/prompts/taglines.prompt.ts`
  - `apps/api/src/services/ai/prompts/voice.prompt.ts`
  - `apps/api/src/services/ai/prompts/voice-axes.prompt.ts`
  - `apps/api/src/services/ai/prompts/coherence.prompt.ts`
  - `apps/api/src/services/ai/prompts/brand-summary.prompt.ts`
  - `apps/api/src/services/ai/prompts/style-suggestions.prompt.ts`
- Cliente IA API:
  - `apps/api/src/services/ai/client.ts` (cascada y errores tipados)
- Route API de IA:
  - `apps/api/src/routes/ai.ts` (501 en todos los handlers)

## Arbol B (fast-brand-creator)
### Estado real de agentes en web
- Endpoints IA presentes:
  - `fast-brand-creator/apps/web/src/app/api/ai/voice/route.ts`
  - `fast-brand-creator/apps/web/src/app/api/ai/taglines/route.ts`
  - `fast-brand-creator/apps/web/src/app/api/ai/coherence/route.ts`
  - `fast-brand-creator/apps/web/src/app/api/ai/brand-summary/route.ts`
  - `fast-brand-creator/apps/web/src/app/api/ai/graphic-style/route.ts`
- Fuente de prompts web B:
  - `fast-brand-creator/apps/web/src/lib/ai-prompts.ts`
- Parser web B:
  - `fast-brand-creator/apps/web/src/lib/ai-xml-parser.ts`

### Taglines (B)
- Convergido funcionalmente con A:
  - Usa `callAI` + `AIUnavailableError`.
  - Usa builder `buildTaglinesPrompts`.
  - Mantiene fallback local consistente.

### Capa API B
- `fast-brand-creator/apps/api/src/services/ai/client.ts`:
  - Cascada `anthropic -> openai -> deepseek`, con `AICallOptions` y errores tipados de `packages/types/src/ai.ts`.
- Prompts modulares en API B existen (mismos nombres de archivos).
- `fast-brand-creator/apps/api/src/routes/ai.ts` tambien en 501.

## Matriz de divergencias A vs B
| Area | A (raiz) | B (fast-brand-creator) | Estado |
|---|---|---|---|
| Web endpoints IA | `voice`, `taglines`, `coherence`, `brand-summary`, `graphic-style` | `voice`, `taglines`, `coherence`, `brand-summary`, `graphic-style` | Convergido |
| Web ai client | `apps/web/src/lib/ai-client.ts` (cascada 3 providers) | `fast-brand-creator/apps/web/src/lib/ai-client.ts` (cascada 3 providers) | Convergido funcional |
| Web prompt builders | `apps/web/src/lib/ai-prompts.ts` | `fast-brand-creator/apps/web/src/lib/ai-prompts.ts` | Convergido funcional |
| Web xml parser | `apps/web/src/lib/ai-xml-parser.ts` | `fast-brand-creator/apps/web/src/lib/ai-xml-parser.ts` | Convergido funcional |
| Taglines web route | Usa `callAI` y `AIUnavailableError` | Usa `callAI` y `AIUnavailableError` | Convergido funcional |
| API ai client | `apps/api/src/services/ai/client.ts` con cascada + errores tipados | `fast-brand-creator/apps/api/src/services/ai/client.ts` con cascada + errores tipados | Convergido funcional |
| Tipos IA compartidos | `packages/types/src/ai.ts` existe | `fast-brand-creator/packages/types/src/ai.ts` existe | Convergido funcional |
| Rutas API IA Fastify | `apps/api/src/routes/ai.ts` (501) | Igual (501) | Identica |
| Prompts modulares API | 6 archivos en `apps/api/src/services/ai/prompts/` | mismos 6 paths | Identica (contenido equivalente; cambia fin de linea/encoding) |
| XML parser API | `apps/api/src/services/ai/xml-parser.ts` | mismo path en B | Identica (contenido equivalente; cambia fin de linea/encoding) |
| Brand schema (`schema.ts`, `validator.ts`) | presentes en `packages/brand-schema/src/` | presentes en `fast-brand-creator/packages/brand-schema/src/` | Identica (contenido equivalente; cambia fin de linea/encoding) |
| Wizard types (`packages/types/src/wizard.ts`) | incluye `graphic-resources`, `PROGRESS_STEPS=9`, `logo.isLightLogo` | alineado con A | Convergido |
| Compilacion TypeScript | `apps/api` y `apps/web` compilan | `apps/api` y `apps/web` compilan | Convergido (smoke local) |

Estados para seguimiento:
- `identica`: misma logica y contrato.
- `divergente`: diferencia funcional o de contrato.
- `no usada`: existe pero no esta conectada.

## Matriz de convergencia A -> B
| Orden | Objetivo de convergencia | Fuente canonica | Cambios en B | Criterio de salida |
|---|---|---|---|---|
| 1 | Unificar contratos compartidos de IA | Arbol A (`packages/types/src/ai.ts`) | Crear `fast-brand-creator/packages/types/src/ai.ts` y alinear imports | B compila usando mismos tipos `AIProvider`, `AICallOptions` y errores |
| 2 | Unificar cliente IA de API | Arbol A (`apps/api/src/services/ai/client.ts`) | Migrar cliente B de Anthropic-only a cascada (anthropic/openai/deepseek) | `callClaude` de B acepta `options` y aplica fallback homog�neo |
| 3 | Unificar cliente IA de web | Arbol A (`apps/web/src/lib/ai-client.ts`) | Crear `fast-brand-creator/apps/web/src/lib/ai-client.ts` | Rutas web B consumen `callAI` y `AIUnavailableError` |
| 4 | Unificar endpoints IA web faltantes | Arbol A (`voice`, `coherence`, `brand-summary`, `graphic-style`) | Crear rutas faltantes en `fast-brand-creator/apps/web/src/app/api/ai/*` | B expone los 5 endpoints IA que existen en A |
| 5 | Homogeneizar `taglines` web route | Arbol A (`apps/web/src/app/api/ai/taglines/route.ts`) | Reemplazar fetch directo de Anthropic por `callAI` | Misma semantica de fallback y mismo contrato de salida |
| 6 | Alinear `wizard.ts` | Definir contrato objetivo (recomendado: A) | Incorporar `graphic-resources`, `PROGRESS_STEPS=9`, `logo.isLightLogo` en B | Tipos de step en B equivalentes a A y sin casting ad hoc |
| 7 | Unificar fuente de prompts | Prompt modular compartido | Reducir prompts inline y reutilizar prompts modulares | Cada agente consume una sola fuente de prompt |
| 8 | Cerrar drift operativo | Documento `docs/Agents.prompts.md` | Registrar equivalencias finales y remover filas divergentes resueltas | Matriz A/B queda en estado `identica` o `no usada` justificado |

### Dependencias recomendadas
1. Hacer 1 -> 2 -> 3 antes de tocar rutas, para evitar deuda de interfaces.
2. Ejecutar 4 y 5 juntas para no dejar half-migration en web B.
3. Ejecutar 6 antes de pruebas end-to-end del wizard.
4. Ejecutar 7 al final de estabilizacion para evitar doble refactor.

### Riesgo principal de secuencia
- Si se migra rutas web (4/5) antes de contratos y cliente (1/2/3), B quedara con wrappers temporales y mayor probabilidad de drift.

## Backlog tecnico (ejecutable)
### Supuestos de estimacion
- Estimaciones en horas netas de implementacion (sin tiempos de aprobacion externa).
- Incluyen codigo + smoke local + actualizacion de documentacion.
- No incluyen rediseno funcional, solo convergencia A -> B.

### Epic E1: Base comun de IA
| ID | Tarea | Alcance tecnico | Depende de | Esfuerzo |
|---|---|---|---|---|
| IA-001 | Crear tipos IA compartidos en B | Crear `fast-brand-creator/packages/types/src/ai.ts`, exportarlo en �ndice y alinear imports | - | 2-3 h |
| IA-002 | Migrar cliente IA API de B a cascada | Portar `apps/api/src/services/ai/client.ts` de A a B con `AICallOptions` y errores tipados | IA-001 | 4-6 h |
| IA-003 | Agregar cliente IA web en B | Crear `fast-brand-creator/apps/web/src/lib/ai-client.ts` igual a A | IA-001 | 3-4 h |

### Epic E2: Convergencia de endpoints web IA
| ID | Tarea | Alcance tecnico | Depende de | Esfuerzo |
|---|---|---|---|---|
| IA-004 | Homogeneizar route `taglines` en B | Reemplazar fetch directo por `callAI`, mantener fallback y contrato de salida | IA-003 | 2-3 h |
| IA-005 | Implementar route `voice` en B | Crear `fast-brand-creator/apps/web/src/app/api/ai/voice/route.ts` equivalente a A | IA-003 | 3-4 h |
| IA-006 | Implementar route `coherence` en B | Crear `.../coherence/route.ts` equivalente a A | IA-003 | 3-4 h |
| IA-007 | Implementar route `brand-summary` en B | Crear `.../brand-summary/route.ts` equivalente a A | IA-003 | 3-4 h |
| IA-008 | Implementar route `graphic-style` en B | Crear `.../graphic-style/route.ts` equivalente a A | IA-003 | 2-3 h |

### Epic E3: Alineacion de contratos de wizard y prompts
| ID | Tarea | Alcance tecnico | Depende de | Esfuerzo |
|---|---|---|---|---|
| IA-009 | Alinear `packages/types/src/wizard.ts` en B | Incluir `graphic-resources`, `PROGRESS_STEPS=9`, `logo.isLightLogo` y tipos asociados | IA-005, IA-008 | 2-3 h |
| IA-010 | Consolidar fuente de prompts | Extraer uso de prompts inline hacia fuente unica en web B (`ai-prompts.ts`) | IA-004..IA-008 | 4-6 h |
| IA-011 | Actualizar matriz y cierre de drift | Revalidar divergencias en `docs/Agents.prompts.md` y marcar estado final | IA-001..IA-010 | 1-2 h |

### Epic E4: Verificacion y calidad minima
| ID | Tarea | Alcance tecnico | Depende de | Esfuerzo |
|---|---|---|---|---|
| IA-012 | Pruebas smoke endpoints IA en B | Verificar 5 routes IA responden shape esperada y fallback consistente | IA-004..IA-009 | 2-3 h |
| IA-013 | Pruebas de parser/contrato | Casos minimos de XML valido/invalido por agente critico (`taglines`, `voice`) | IA-004..IA-010 | 3-5 h |

### Ruta critica recomendada
1. IA-001 -> IA-002 -> IA-003
2. IA-004 + IA-005 + IA-006 + IA-007 + IA-008
3. IA-009
4. IA-010
5. IA-012 + IA-013
6. IA-011

### Estimacion total
- Minimo: 36 h
- Maximo: 54 h
- Recomendacion operativa: 1 sprint corto (1 dev full-time) o 2-3 dias con 2 devs en paralelo.

## Board diario (To Do / In Progress / Done)
### Como usar este board
1. Mover cada item entre columnas al cierre del dia.
2. Mantener maximo 2 items en `In Progress` por dev.
3. Registrar bloqueo concreto en la columna `Bloqueo`.
4. Al pasar a `Done`, anexar evidencia (commit, PR, prueba).

### To Do
| ID | Tarea | Epic | Estimacion | Owner | Bloqueo | Evidencia |
|---|---|---|---|---|---|---|

### In Progress
| ID | Tarea | Epic | Estimacion | Owner | Bloqueo | Evidencia |
|---|---|---|---|---|---|---|
| - | - | - | - | - | - | - |

### Done
| ID | Tarea | Epic | Estimacion | Owner | Bloqueo | Evidencia |
|---|---|---|---|---|---|---|
| IA-001 | Crear tipos IA compartidos en B | E1 | 2-3 h | Codex | - | `fast-brand-creator/packages/types/src/ai.ts`, `fast-brand-creator/packages/types/src/index.ts` |
| IA-002 | Migrar cliente IA API de B a cascada | E1 | 4-6 h | Codex | IA-001 | `fast-brand-creator/apps/api/src/services/ai/client.ts`, `fast-brand-creator/apps/api/package.json` |
| IA-003 | Agregar cliente IA web en B | E1 | 3-4 h | Codex | IA-001 | `fast-brand-creator/apps/web/src/lib/ai-client.ts` |
| IA-004 | Homogeneizar route `taglines` en B | E2 | 2-3 h | Codex | IA-003 | `fast-brand-creator/apps/web/src/app/api/ai/taglines/route.ts` |
| IA-005 | Implementar route `voice` en B | E2 | 3-4 h | Codex | IA-003 | `fast-brand-creator/apps/web/src/app/api/ai/voice/route.ts` |
| IA-006 | Implementar route `coherence` en B | E2 | 3-4 h | Codex | IA-003 | `fast-brand-creator/apps/web/src/app/api/ai/coherence/route.ts` |
| IA-007 | Implementar route `brand-summary` en B | E2 | 3-4 h | Codex | IA-003 | `fast-brand-creator/apps/web/src/app/api/ai/brand-summary/route.ts` |
| IA-008 | Implementar route `graphic-style` en B | E2 | 2-3 h | Codex | IA-003 | `fast-brand-creator/apps/web/src/app/api/ai/graphic-style/route.ts` |
| IA-009 | Alinear `packages/types/src/wizard.ts` en B | E3 | 2-3 h | Codex | IA-005, IA-008 | `fast-brand-creator/packages/types/src/wizard.ts` |
| IA-010 | Consolidar fuente de prompts | E3 | 4-6 h | Codex | IA-004..IA-008 | `fast-brand-creator/apps/web/src/lib/ai-prompts.ts`, routes IA consumiendo `build*Prompts` |
| IA-011 | Actualizar matriz y cierre de drift | E3 | 1-2 h | Codex | IA-001..IA-010 | Seccion `Matriz de divergencias A vs B` actualizada con estado convergido |
| IA-012 | Pruebas smoke endpoints IA en B | E4 | 2-3 h | Codex | IA-004..IA-009 | Validacion estatica + compilacion: 5 routes IA presentes, sin prompts inline, usando builders (`build*Prompts`), `tsc --noEmit` OK en `apps/web` y `apps/api` de B |
| IA-013 | Pruebas de parser/contrato | E4 | 3-5 h | Codex | IA-004..IA-010 | `fast-brand-creator/apps/api/src/services/ai/xml-parser.test.ts`, `npm.cmd run test -- --run src/services/ai/xml-parser.test.ts` (8/8), fix regex en `xml-parser.ts` y `ai-xml-parser.ts` |
| IA-014 | Estabilizar tipado en A y cerrar smoke | E4 | 1-2 h | Codex | IA-011 | Fix `brand.identity.tagline` en prompts API (`coherence`, `brand-summary`), fix tipos `VoiceStepData/VoiceAxes` en `PreviewStep` y `CoherenceEvaluation`, `tsc --noEmit` OK en A (`apps/api`, `apps/web`) y B (`apps/api`, `apps/web`) |
| IA-015 | Eliminar parseo inline residual en web A/B | E4 | 2-3 h | Codex | IA-010, IA-013 | Nuevas funciones `parseCoherenceResponse`, `parseBrandSummaryResponse`, `parseGraphicStyleResponse` en `apps/web/src/lib/ai-xml-parser.ts` y mirror en B; rutas `coherence`, `brand-summary`, `graphic-style` en A/B consumen parser compartido; `tsc --noEmit` OK A/B |

### Rutina diaria sugerida
1. Inicio (10 min): priorizar `In Progress` y desbloqueos.
2. Mitad de jornada (5 min): actualizar bloqueos reales.
3. Cierre (10 min): mover tarjetas y registrar evidencia en `Done`.

## Checklist de hardening priorizado
### P0 (bloquea robustez)
1. Unificar fuente de verdad de prompts.
   - Evidencia: builders web ya unificados en `apps/web/src/lib/ai-prompts.ts` en ambos arboles; aun hay duplicidad entre builders web y prompts modulares API.
   - Accion: converger a una sola fuente compartida entre web y API (paquete comun).
2. Definir contratos tipados request/response por agente.
   - Evidencia: cada route define interfaces locales y parseo ad hoc.
   - Accion: crear tipos compartidos (`packages/types`) por endpoint IA.
3. Validar salida de IA con schema estricto antes de responder.
   - Evidencia: parseo regex permisivo.
   - Accion: agregar validadores Zod/JSON schema por respuesta IA (taglines/voice/coherence/summary/style).
4. Resolver drift entre A y B.
   - Evidencia: convergencia funcional completada en endpoints, clientes, prompts web y parser web compartido.
   - Accion: mantener smoke A/B por release para prevenir regresion.

### P1 (calidad y observabilidad)
1. Homogeneizar politica de fallback.
   - Evidencia: algunos endpoints devuelven payload rico; otros solo `{ fallback: true }`.
   - Accion: contrato uniforme con metadata de causa.
2. Homogeneizar manejo de errores y reintentos.
   - Evidencia: A y B ya usan cascada; aun no comparten un unico paquete/runtime de cliente.
   - Accion: extraer abstraccion comun para evitar drift futuro.
3. Instrumentar metricas por agente.
   - Accion: latencia, provider usado, fallback hit-rate, parse failures, invalid XML rate.

### P2 (mantenibilidad)
1. Reutilizar parser XML compartido.
   - Evidencia: resuelto en routes web IA activas A/B (uso de `ai-xml-parser.ts`).
2. Pruebas de regresion por prompt.
   - Accion: snapshots/golden de `systemPrompt` + template `userPrompt`.
3. Versionado explicito de prompts.
   - Accion: metadata (`promptVersion`) por agente para trazabilidad.

## Convencion operativa
1. Cualquier cambio en prompts, contratos IA, parseo o fallback debe actualizar este archivo (`docs/Agents.prompts.md`) en el mismo PR.
2. Checklist previo a merge:
   - Prompt actualizado (modular o inline).
   - Contrato request/response actualizado.
   - Parser/validador actualizado.
   - Matriz A/B revisada si aplica.
   - Tests/smoke de agente actualizados.
3. No introducir prompts inline nuevos sin justificar por que no aplica fuente de verdad modular.

## Pruebas y escenarios de verificacion
### Cobertura
- Cada endpoint IA existente en codigo tiene seccion en este documento.
- Cada prompt en `apps/api/src/services/ai/prompts/` aparece en anexo.
- Cada caller UI principal esta trazado en indice de intervencion.

### Consistencia A/B
- Registrar cada ruta duplicada como `identica`, `divergente` o `no usada`.
- Marcar explicitamente features presentes solo en uno de los arboles.

### Calidad de hardening
- Cada riesgo con severidad (P0/P1/P2), evidencia (ruta) y accion concreta.
- Sin recomendaciones abiertas que requieran decisiones no documentadas.

### Smoke documental
- TOC navegable.
- Secciones por agente consistentes.
- Anexo de prompts completo y util para inspeccion rapida.

## Anexo: prompts completos
> Nota: prompts documentados por fuente (modular API y inline web).

### A. Prompts modulares API (`apps/api/src/services/ai/prompts`)

#### A.1 `taglines.prompt.ts`
**systemPrompt**
```txt
Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es generar taglines autenticos y memorables para startups.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.
```

**userPrompt(brand, approach?)**
```xml
<brand_context>
  <company_name>{brand.identity.companyName}</company_name>
  <industry>{brand.identity.industry}</industry>
  <personality>{brand.identity.personality.join(', ')}</personality>
  <style>{brand.identity.stylePreset}</style>
  <voice_profile>{brand.voice.profile}</voice_profile>
  <strategic_approach id="{approach}">{APPROACH_INSTRUCTIONS[approach]}</strategic_approach> <!-- opcional -->
</brand_context>

Genera exactamente 3 opciones de tagline para esta empresa.
Reglas: maximo 8 palabras, en el idioma detectado del nombre de empresa,
diferente estructura gramatical en cada opcion, orientado a startups B2B/B2C.

<response>
  <taglines>
    <option id="1">
      <tagline>TAGLINE AQUI</tagline>
      <rationale>Por que encaja (1 frase)</rationale>
      <tone>emotional | aspirational | functional | bold | trust | purposeful</tone>
      <approach>{approach|general}</approach>
    </option>
    <option id="2">...</option>
    <option id="3">...</option>
  </taglines>
</response>
```

#### A.2 `voice.prompt.ts`
**systemPrompt**
```txt
Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es analizar el perfil de voz de una marca basandote en sus ejes de voz (sliders).
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.
```

**userPrompt(brand, axesOrQuiz)**
```xml
<brand_context>
  <company_name>{brand.identity.companyName}</company_name>
  <industry>{brand.identity.industry}</industry>
  <personality>{brand.identity.personality.join(', ')}</personality>
  <voice_axes>
    <formal_cercano value="{formalCercano}"/>
    <racional_emocional value="{racionalEmocional}"/>
    <conservador_audaz value="{conservadorAudaz}"/>
    <tecnico_simple value="{tecnicoSimple}"/>
  </voice_axes>
  <!-- o legacy -->
  <quiz_answers>{quizAnswers.join(',')}</quiz_answers>
</brand_context>

Analiza los ejes de voz o quiz y determina el perfil de voz.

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
    <example><context>CTA principal de landing page</context><text>Ejemplo usando nombre real</text></example>
    <example><context>Headline email bienvenida</context><text>Ejemplo usando nombre real</text></example>
    <example><context>Descripcion redes</context><text>Ejemplo usando nombre real</text></example>
  </copy_examples>
</response>
```

#### A.3 `voice-axes.prompt.ts`
**systemPrompt**
```txt
Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es interpretar ejes de personalidad de voz (sliders 0-100) y generar un perfil de voz
coherente con la identidad de marca.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.
```

**userPrompt(brand, axes)**
```xml
<brand_context>
  <company_name>{brand.identity.companyName}</company_name>
  <industry>{brand.identity.industry}</industry>
  <personality>{brand.identity.personality.join(', ')}</personality>
  <style>{brand.identity.stylePreset}</style>
</brand_context>

<voice_axes>
  <formal_cercano value="{formalCercano}" label="{formal|cercano|equilibrado}"/>
  <racional_emocional value="{racionalEmocional}" label="{racional|emocional|balanceado}"/>
  <conservador_audaz value="{conservadorAudaz}" label="{conservador|audaz|moderado}"/>
  <tecnico_simple value="{tecnicoSimple}" label="{tecnico|simple|neutro}"/>
</voice_axes>

Basandote en los ejes de voz y el contexto de marca, genera perfil completo.

<response>
  <voice_profile>direct | inspirational | technical | friendly | bold | premium | empathetic | authoritative</voice_profile>
  <voice_summary>1-2 frases (max 25 palabras)</voice_summary>
  <attributes>...</attributes>
  <copy_examples>...</copy_examples>
  <do_say><phrase>...</phrase></do_say>
  <dont_say><phrase>...</phrase></dont_say>
</response>
```

#### A.4 `coherence.prompt.ts`
**systemPrompt**
```txt
Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es evaluar la coherencia global de una identidad de marca, analizando si todos sus
elementos visuales, verbales y estrategicos trabajan en conjunto de forma armoniosa.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.
Los scores son numeros enteros del 1 al 100.
```

**userPrompt(input)**
```xml
<brand_identity>
  <company_name>{brand.identity.companyName}</company_name>
  <industry>{industry || brand.identity.industry}</industry>
  <personality>{personality || brand.identity.personality}</personality>
  <style_preset>{stylePreset || brand.identity.stylePreset}</style_preset>
  <primary_color>{primaryHex || 'no definido'}</primary_color>
  <heading_font>{headingFont || 'no definido'}</heading_font>
  <voice_profile>{voiceProfile || brand.voice?.profile || 'no definido'}</voice_profile>
  <tagline>{tagline || brand.identity.tagline || 'no definido'}</tagline>
  <voice_axes>...</voice_axes> <!-- opcional -->
</brand_identity>

Evalua coherencia en 4 dimensiones y score global.

<response>
  <overall_score>1..100</overall_score>
  <overall_label>Excelente | Buena | Aceptable | Necesita revision</overall_label>
  <dimensions>
    <dimension id="color_estilo"><label>...</label><score>...</score><reasoning>...</reasoning><tension>...</tension></dimension>
    <dimension id="voz_personalidad">...</dimension>
    <dimension id="tipografia_industria">...</dimension>
    <dimension id="tagline_propuesta">...</dimension>
  </dimensions>
  <recommendations>
    <rec priority="alta">...</rec>
    <rec priority="media">...</rec>
    <rec priority="baja">...</rec>
  </recommendations>
</response>
```

#### A.5 `brand-summary.prompt.ts`
**systemPrompt**
```txt
Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es redactar un resumen estrategico de identidad de marca en 3 parrafos distintos.
Escribe en espanol, en tono profesional pero accesible, como si fuera el Brand Book de la empresa.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.
```

**userPrompt(input)**
```xml
<brand_data>
  <company_name>{brand.identity.companyName}</company_name>
  <industry>{industry || brand.identity.industry}</industry>
  <personality>{personality || brand.identity.personality}</personality>
  <style_preset>{stylePreset || brand.identity.stylePreset}</style_preset>
  <primary_color>{primaryHex || 'no definido'}</primary_color>
  <heading_font>{headingFont || 'no definido'}</heading_font>
  <voice_profile>{voiceProfile || brand.voice?.profile || 'no definido'}</voice_profile>
  <tagline>{tagline || brand.identity.tagline || ''}</tagline>
  <propuesta_de_valor>{propuestaDeValor || ''}</propuesta_de_valor>
  <publico_objetivo>{publicoObjetivo || ''}</publico_objetivo>
</brand_data>

Genera 3 parrafos:
1. ESENCIA (50-70 palabras)
2. IDENTIDAD VISUAL (50-70 palabras)
3. POSICIONAMIENTO (50-70 palabras)

<response>
  <paragraphs>
    <paragraph id="essence"><title>Esencia de Marca</title><text>...</text></paragraph>
    <paragraph id="visual_identity"><title>Identidad Visual</title><text>...</text></paragraph>
    <paragraph id="market_positioning"><title>Posicionamiento</title><text>...</text></paragraph>
  </paragraphs>
  <one_liner>max 15 palabras</one_liner>
</response>
```

#### A.6 `style-suggestions.prompt.ts`
**systemPrompt**
```txt
Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es recomendar los estilos visuales mas adecuados para una marca basandote en su brief.
Los estilos disponibles son: minimal, bold, playful, corporate, tech, luxury, organic, retro.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.
```

**userPrompt(input)**
```xml
<brief>
  <company_name>{companyName}</company_name>
  <industry>{industry}</industry>
  <personality>{personality}</personality>
  <propuesta_de_valor>{propuestaDeValor || 'no especificada'}</propuesta_de_valor>
  <publico_objetivo>{publicoObjetivo || 'no especificado'}</publico_objetivo>
</brief>

<available_styles>
  <style id="minimal">...</style>
  <style id="bold">...</style>
  <style id="playful">...</style>
  <style id="corporate">...</style>
  <style id="tech">...</style>
  <style id="luxury">...</style>
  <style id="organic">...</style>
  <style id="retro">...</style>
</available_styles>

Clasifica 8 estilos del mejor al peor ajuste.

<response>
  <ranked_styles>
    <style rank="1" id="ESTILO_ID" recommended="true"><reason>...</reason></style>
    <style rank="2" id="ESTILO_ID" recommended="true"><reason>...</reason></style>
    <style rank="3" id="ESTILO_ID" recommended="true"><reason>...</reason></style>
    <style rank="4" id="ESTILO_ID" recommended="false"/>
    <style rank="5" id="ESTILO_ID" recommended="false"/>
    <style rank="6" id="ESTILO_ID" recommended="false"/>
    <style rank="7" id="ESTILO_ID" recommended="false"><reason>...</reason></style>
    <style rank="8" id="ESTILO_ID" recommended="false"><reason>...</reason></style>
  </ranked_styles>
  <top_pick>ESTILO_ID</top_pick>
  <brand_archetype>Heroe | Sabio | Explorador | Creador | Cuidador | Gobernante | Bufon | Amante | Mago | Inocente | Forajido | Vecino</brand_archetype>
</response>
```

### B. Prompts web A (builders en `apps/web/src/lib/ai-prompts.ts`)

#### B.1 `taglines/route.ts`
**systemPrompt**
```txt
Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es generar taglines autenticos y memorables para startups.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.
```

**userPrompt**
```xml
<brand_context>
  <company_name>{brandName}</company_name>
  <industry>{industry}</industry>
  <personality>{personality.join(', ')}</personality>
  <style>{style}</style>
  <voice_profile>{voiceProfile}</voice_profile>
</brand_context>

Genera exactamente 3 opciones de tagline para esta empresa.
Reglas: maximo 8 palabras cada una, en espanol, estructura gramatical diferente en cada opcion, orientado a startups B2B/B2C.

<response>
  <taglines>
    <option id="1"><tagline>...</tagline><rationale>...</rationale><tone>emotional | aspirational | functional | bold</tone></option>
    <option id="2"><tagline>...</tagline><rationale>...</rationale><tone>emotional | aspirational | functional | bold</tone></option>
    <option id="3"><tagline>...</tagline><rationale>...</rationale><tone>emotional | aspirational | functional | bold</tone></option>
  </taglines>
</response>
```

#### B.2 `voice/route.ts`
**systemPrompt**
```txt
Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es interpretar ejes de personalidad de voz (sliders 0-100) y generar un perfil de voz coherente con la identidad de marca.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.
```

**userPrompt**
```xml
<brand_context>
  <company_name>{brandName}</company_name>
  <industry>{industry}</industry>
  <personality>{personality.join(', ')}</personality>
  <style>{stylePreset}</style>
</brand_context>

<voice_axes>
  <formal_cercano value="{axes.formalCercano}" label="{formalLabel}"/>
  <racional_emocional value="{axes.racionalEmocional}" label="{emocionalLabel}"/>
  <conservador_audaz value="{axes.conservadorAudaz}" label="{audazLabel}"/>
  <tecnico_simple value="{axes.tecnicoSimple}" label="{simpleLabel}"/>
</voice_axes>

Basandote en los ejes de voz y el contexto de marca, genera perfil completo.

<response>
  <voice_profile>direct | inspirational | technical | friendly | bold | premium | empathetic | authoritative</voice_profile>
  <voice_summary>1-2 frases, max 25 palabras</voice_summary>
  <attributes><attr>...</attr></attributes>
  <copy_examples><example><context>...</context><text>...</text></example></copy_examples>
  <do_say><phrase>...</phrase></do_say>
  <dont_say><phrase>...</phrase></dont_say>
</response>
```

#### B.3 `coherence/route.ts`
**systemPrompt**
```txt
Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es evaluar la coherencia global de una identidad de marca.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.
Los scores son numeros enteros del 1 al 100.
```

**userPrompt**
```xml
<brand_identity>
  <company_name>{brandName}</company_name>
  <industry>{industry}</industry>
  <personality>{personality}</personality>
  <style_preset>{stylePreset}</style_preset>
  <primary_color>{primaryHex}</primary_color>
  <heading_font>{headingFont}</heading_font>
  <voice_profile>{voiceProfile}</voice_profile>
  <tagline>{tagline}</tagline>
  <propuesta_de_valor>{propuestaDeValor}</propuesta_de_valor>
  <voice_axes>...</voice_axes> <!-- opcional -->
</brand_identity>

Evalua 4 dimensiones y score global con recomendaciones.

<response>
  <overall_score>...</overall_score>
  <overall_label>Excelente | Buena | Aceptable | Necesita revision</overall_label>
  <dimensions>...</dimensions>
  <recommendations><rec priority="alta">...</rec></recommendations>
</response>
```

#### B.4 `brand-summary/route.ts`
**systemPrompt**
```txt
Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es redactar un resumen estrategico de identidad de marca en 3 parrafos distintos.
Escribe en espanol, en tono profesional pero accesible, como si fuera el Brand Book de la empresa.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.
```

**userPrompt**
```xml
<brand_data>
  <company_name>{brandName}</company_name>
  <industry>{industry}</industry>
  <personality>{personality}</personality>
  <style_preset>{stylePreset}</style_preset>
  <primary_color>{primaryHex}</primary_color>
  <heading_font>{headingFont}</heading_font>
  <voice_profile>{voiceProfile}</voice_profile>
  <tagline>{tagline}</tagline>
  <propuesta_de_valor>{propuestaDeValor}</propuesta_de_valor>
  <publico_objetivo>{publicoObjetivo}</publico_objetivo>
</brand_data>

Genera 3 parrafos (Esencia, Identidad Visual, Posicionamiento) y one_liner.

<response>
  <paragraphs>
    <paragraph id="essence"><title>Esencia de Marca</title><text>...</text></paragraph>
    <paragraph id="visual_identity"><title>Identidad Visual</title><text>...</text></paragraph>
    <paragraph id="market_positioning"><title>Posicionamiento</title><text>...</text></paragraph>
  </paragraphs>
  <one_liner>...</one_liner>
</response>
```

#### B.5 `graphic-style/route.ts`
**systemPrompt**
```txt
Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es recomendar el estilo grafico mas coherente para una marca dados sus atributos de identidad.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.
```

**userPrompt**
```xml
<brand_context>
  <company_name>{brandName}</company_name>
  <industry>{industry}</industry>
  <personality>{personality}</personality>
  <style_preset>{stylePreset}</style_preset>
  <primary_color>{primaryHex}</primary_color>
  <voice_profile>{voiceProfile}</voice_profile>
  <tagline>{tagline}</tagline>
</brand_context>

Recomienda el estilo grafico mas coherente.
Estilos: curves | straight | creative

<response>
  <recommended_style>curves | straight | creative</recommended_style>
  <rationale>...</rationale>
  <description>...</description>
</response>
```

### C. Prompts web B (builders en `fast-brand-creator/apps/web/src/lib/ai-prompts.ts`)
**systemPrompt**
```txt
Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es generar taglines autenticos y memorables para startups.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.
```

**userPrompt**
```xml
<brand_context>
  <company_name>{brandName}</company_name>
  <industry>{industry}</industry>
  <personality>{personality.join(', ')}</personality>
  <style>{style}</style>
  <voice_profile>{voiceProfile}</voice_profile>
</brand_context>

Genera exactamente 3 opciones de tagline para esta empresa.
Reglas: maximo 8 palabras cada una, en espanol, estructura gramatical diferente en cada opcion, orientado a startups B2B/B2C.

<response>
  <taglines>
    <option id="1"><tagline>...</tagline><rationale>...</rationale><tone>emotional | aspirational | functional | bold</tone></option>
    <option id="2"><tagline>...</tagline><rationale>...</rationale><tone>emotional | aspirational | functional | bold</tone></option>
    <option id="3"><tagline>...</tagline><rationale>...</rationale><tone>emotional | aspirational | functional | bold</tone></option>
  </taglines>
</response>
```


## Anexo: fuentes literales (texto integro)

Este bloque incluye la fuente literal de prompts y rutas IA para auditoria directa.


### apps/api/src/services/ai/prompts/taglines.prompt.ts

```ts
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

```

### apps/api/src/services/ai/prompts/voice.prompt.ts

```ts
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

```

### apps/api/src/services/ai/prompts/voice-axes.prompt.ts

```ts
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

```

### apps/api/src/services/ai/prompts/coherence.prompt.ts

```ts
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
  <tagline>${tagline ?? brand.identity.tagline ?? 'no definido'}</tagline>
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

```

### apps/api/src/services/ai/prompts/brand-summary.prompt.ts

```ts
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
  <tagline>${tagline ?? brand.identity.tagline ?? ''}</tagline>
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

```

### apps/api/src/services/ai/prompts/style-suggestions.prompt.ts

```ts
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

```

### apps/web/src/app/api/ai/taglines/route.ts

```ts
import { NextRequest, NextResponse } from 'next/server';
import { callAI, AIUnavailableError } from '@/lib/ai-client';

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
  const body: TaglineRequest = await req.json();
  const { brandName, industry, personality, style, voiceProfile } = body;

  try {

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

    const text = await callAI(systemPrompt, userPrompt, { maxTokens: 1024 });
    const taglines = parseTaglines(text);

    if (taglines.length < 3) {
      return NextResponse.json({ taglines: fallbackTaglines(body), fallback: true });
    }

    return NextResponse.json({ taglines, fallback: false });
  } catch (err) {
    if (err instanceof AIUnavailableError) {
      return NextResponse.json({ taglines: fallbackTaglines(body), fallback: true });
    }
    console.error('Tagline route error:', err);
    return NextResponse.json(
      { error: 'Error generando taglines' },
      { status: 500 },
    );
  }
}

```

### apps/web/src/app/api/ai/voice/route.ts

```ts
import { NextRequest, NextResponse } from 'next/server';
import { callAI, AIUnavailableError } from '@/lib/ai-client';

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
  const body: VoiceRequest = await req.json();
  const { brandName, industry, personality, stylePreset = 'minimal', axes } = body;

  try {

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

    const text = await callAI(systemPrompt, userPrompt, { maxTokens: 1024 });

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
    if (err instanceof AIUnavailableError) {
      return NextResponse.json({ voiceProfile: fallbackVoiceProfile(axes), voiceSummary: null, attributes: [], copyExamples: [], doSay: [], dontSay: [], fallback: true });
    }
    console.error('Voice route error:', err);
    return NextResponse.json({ error: 'Error generando perfil de voz' }, { status: 500 });
  }
}

```

### apps/web/src/app/api/ai/coherence/route.ts

```ts
import { NextRequest, NextResponse } from 'next/server';
import { callAI, AIUnavailableError } from '@/lib/ai-client';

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

    const text = await callAI(systemPrompt, userPrompt, { maxTokens: 1500 });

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
    if (err instanceof AIUnavailableError) {
      return NextResponse.json({ fallback: true });
    }
    console.error('Coherence route error:', err);
    return NextResponse.json({ fallback: true });
  }
}

```

### apps/web/src/app/api/ai/brand-summary/route.ts

```ts
import { NextRequest, NextResponse } from 'next/server';
import { callAI, AIUnavailableError } from '@/lib/ai-client';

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

    const text = await callAI(systemPrompt, userPrompt, { maxTokens: 1500 });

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
    if (err instanceof AIUnavailableError) {
      return NextResponse.json({ fallback: true });
    }
    console.error('Brand summary route error:', err);
    return NextResponse.json({ fallback: true });
  }
}

```

### apps/web/src/app/api/ai/graphic-style/route.ts

```ts
import { NextRequest, NextResponse } from 'next/server';
import { callAI, AIUnavailableError } from '@/lib/ai-client';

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

  try {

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

    const text = await callAI(systemPrompt, userPrompt, { maxTokens: 512 });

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
    if (err instanceof AIUnavailableError) {
      return NextResponse.json({ style: fallbackStyle(stylePreset), rationale: '', description: '', fallback: true });
    }
    console.error('Graphic style route error:', err);
    return NextResponse.json({ style: fallbackStyle(), rationale: '', description: '', fallback: true });
  }
}

```

### fast-brand-creator/apps/api/src/services/ai/prompts/taglines.prompt.ts

```ts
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

```

### fast-brand-creator/apps/api/src/services/ai/prompts/voice.prompt.ts

```ts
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

```

### fast-brand-creator/apps/api/src/services/ai/prompts/voice-axes.prompt.ts

```ts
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

```

### fast-brand-creator/apps/api/src/services/ai/prompts/coherence.prompt.ts

```ts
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
  <tagline>${tagline ?? brand.identity.tagline ?? 'no definido'}</tagline>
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

```

### fast-brand-creator/apps/api/src/services/ai/prompts/brand-summary.prompt.ts

```ts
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
  <tagline>${tagline ?? brand.identity.tagline ?? ''}</tagline>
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

```

### fast-brand-creator/apps/api/src/services/ai/prompts/style-suggestions.prompt.ts

```ts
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

```

### fast-brand-creator/apps/web/src/app/api/ai/taglines/route.ts

```ts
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

```

