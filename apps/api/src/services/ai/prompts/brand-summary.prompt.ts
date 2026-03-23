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
