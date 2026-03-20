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
