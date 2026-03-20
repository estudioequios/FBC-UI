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
