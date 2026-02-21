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
