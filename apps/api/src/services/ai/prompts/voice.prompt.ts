import type { BrandSchema } from '@fbc/brand-schema';

export const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es analizar el perfil de voz de una marca basandote en las respuestas de un quiz.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.`;

export function userPrompt(brand: BrandSchema, quizAnswers: string[]): string {
  return `
<brand_context>
  <company_name>${brand.identity.companyName}</company_name>
  <industry>${brand.identity.industry}</industry>
  <personality>${brand.identity.personality.join(', ')}</personality>
  <quiz_answers>${quizAnswers.join(',')}</quiz_answers>
</brand_context>

Analiza las respuestas del quiz y determina el perfil de voz de esta marca.

<response>
  <voice_profile>direct | inspirational | technical | friendly | bold</voice_profile>
  <attributes>
    <attr>adjetivo 1</attr>
    <!-- 5 atributos total -->
  </attributes>
  <copy_examples>
    <example>
      <context>CTA principal de landing page</context>
      <text>Ejemplo de copy usando el nombre real: ${brand.identity.companyName}</text>
    </example>
    <!-- 3 ejemplos: CTA, headline de email, descripcion corta -->
  </copy_examples>
</response>`;
}
