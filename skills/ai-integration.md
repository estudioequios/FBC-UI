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
