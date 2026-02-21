import type { BrandSchema } from '@fbc/brand-schema';

export const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es generar taglines autenticos y memorables para startups.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.`;

export function userPrompt(brand: BrandSchema): string {
  return `
<brand_context>
  <company_name>${brand.identity.companyName}</company_name>
  <industry>${brand.identity.industry}</industry>
  <personality>${brand.identity.personality.join(', ')}</personality>
  <style>${brand.identity.stylePreset}</style>
  <voice_profile>${brand.voice.profile}</voice_profile>
</brand_context>

Genera exactamente 3 opciones de tagline para esta empresa.
Reglas: maximo 8 palabras, en el idioma detectado del nombre de empresa,
diferente estructura gramatical en cada opcion, orientado a startups B2B/B2C.

<response>
  <taglines>
    <option id='1'>
      <tagline>TAGLINE AQUI</tagline>
      <rationale>Por que encaja (1 frase)</rationale>
      <tone>emotional | aspirational | functional | bold</tone>
    </option>
    <!-- 3 opciones total -->
  </taglines>
</response>`;
}
