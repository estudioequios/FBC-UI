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
