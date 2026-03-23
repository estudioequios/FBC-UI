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
