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
