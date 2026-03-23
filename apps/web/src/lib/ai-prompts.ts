export interface TaglinesPromptInput {
  brandName: string;
  industry: string;
  personality: string[];
  style: string;
  voiceProfile: string;
}

export function buildTaglinesPrompts(input: TaglinesPromptInput): { systemPrompt: string; userPrompt: string } {
  const { brandName, industry, personality, style, voiceProfile } = input;

  const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es generar taglines autenticos y memorables para startups.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.`;

  const userPrompt = `<brand_context>
  <company_name>${brandName}</company_name>
  <industry>${industry}</industry>
  <personality>${personality.join(', ')}</personality>
  <style>${style}</style>
  <voice_profile>${voiceProfile}</voice_profile>
</brand_context>

Genera exactamente 3 opciones de tagline para esta empresa.
Reglas: maximo 8 palabras cada una, en espanol, estructura gramatical diferente en cada opcion, orientado a startups B2B/B2C.

<response>
  <taglines>
    <option id="1">
      <tagline>TAGLINE AQUI</tagline>
      <rationale>Por que encaja con esta marca (1 frase)</rationale>
      <tone>emotional | aspirational | functional | bold</tone>
    </option>
    <option id="2">
      <tagline>TAGLINE AQUI</tagline>
      <rationale>Por que encaja con esta marca (1 frase)</rationale>
      <tone>emotional | aspirational | functional | bold</tone>
    </option>
    <option id="3">
      <tagline>TAGLINE AQUI</tagline>
      <rationale>Por que encaja con esta marca (1 frase)</rationale>
      <tone>emotional | aspirational | functional | bold</tone>
    </option>
  </taglines>
</response>`;

  return { systemPrompt, userPrompt };
}

export interface VoiceAxes {
  formalCercano: number;
  racionalEmocional: number;
  conservadorAudaz: number;
  tecnicoSimple: number;
}

export interface VoicePromptInput {
  brandName: string;
  industry: string;
  personality: string[];
  stylePreset?: string;
  axes: VoiceAxes;
}

export function buildVoicePrompts(input: VoicePromptInput): { systemPrompt: string; userPrompt: string } {
  const { brandName, industry, personality, stylePreset = 'minimal', axes } = input;

  const formalLabel = axes.formalCercano < 35 ? 'formal' : axes.formalCercano > 65 ? 'cercano' : 'equilibrado';
  const emocionalLabel =
    axes.racionalEmocional < 35 ? 'racional' : axes.racionalEmocional > 65 ? 'emocional' : 'balanceado';
  const audazLabel =
    axes.conservadorAudaz < 35 ? 'conservador' : axes.conservadorAudaz > 65 ? 'audaz' : 'moderado';
  const simpleLabel = axes.tecnicoSimple < 35 ? 'tecnico' : axes.tecnicoSimple > 65 ? 'simple' : 'neutro';

  const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es interpretar ejes de personalidad de voz (sliders 0-100) y generar un perfil de voz coherente con la identidad de marca.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.`;

  const userPrompt = `<brand_context>
  <company_name>${brandName}</company_name>
  <industry>${industry}</industry>
  <personality>${personality.join(', ')}</personality>
  <style>${stylePreset}</style>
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
    <attr>adjetivo 1</attr>
    <attr>adjetivo 2</attr>
    <attr>adjetivo 3</attr>
    <attr>adjetivo 4</attr>
    <attr>adjetivo 5</attr>
  </attributes>
  <copy_examples>
    <example><context>CTA principal landing page</context><text>copy aqui</text></example>
    <example><context>Headline email bienvenida</context><text>copy aqui</text></example>
    <example><context>Bio redes sociales</context><text>copy aqui</text></example>
  </copy_examples>
  <do_say>
    <phrase>patron que SI usar</phrase>
    <phrase>patron que SI usar</phrase>
  </do_say>
  <dont_say>
    <phrase>patron que NO usar</phrase>
    <phrase>patron que NO usar</phrase>
  </dont_say>
</response>`;

  return { systemPrompt, userPrompt };
}

export interface CoherencePromptInput {
  brandName: string;
  industry?: string;
  personality?: string[];
  stylePreset?: string;
  primaryHex?: string;
  headingFont?: string;
  voiceProfile?: string;
  voiceAxes?: VoiceAxes;
  tagline?: string;
  propuestaDeValor?: string;
}

export function buildCoherencePrompts(input: CoherencePromptInput): { systemPrompt: string; userPrompt: string } {
  const {
    brandName,
    industry = '',
    personality = [],
    stylePreset = '',
    primaryHex = '',
    headingFont = '',
    voiceProfile = '',
    voiceAxes,
    tagline = '',
    propuestaDeValor = '',
  } = input;

  const axesXml = voiceAxes
    ? `  <voice_axes>
    <formal_cercano>${voiceAxes.formalCercano}</formal_cercano>
    <racional_emocional>${voiceAxes.racionalEmocional}</racional_emocional>
    <conservador_audaz>${voiceAxes.conservadorAudaz}</conservador_audaz>
    <tecnico_simple>${voiceAxes.tecnicoSimple}</tecnico_simple>
  </voice_axes>`
    : '';

  const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es evaluar la coherencia global de una identidad de marca, analizando si todos sus elementos visuales, verbales y estrategicos trabajan en conjunto de forma armoniosa.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.
Los scores son numeros enteros del 1 al 100.`;

  const userPrompt = `<brand_identity>
  <company_name>${brandName}</company_name>
  <industry>${industry}</industry>
  <personality>${personality.join(', ')}</personality>
  <style_preset>${stylePreset}</style_preset>
  <primary_color>${primaryHex}</primary_color>
  <heading_font>${headingFont}</heading_font>
  <voice_profile>${voiceProfile}</voice_profile>
  <tagline>${tagline}</tagline>
  <propuesta_de_valor>${propuestaDeValor}</propuesta_de_valor>
  ${axesXml}
</brand_identity>

Evalua la coherencia de esta identidad de marca en 4 dimensiones. Para cada dimension asigna un score y explica en 1 frase el razonamiento.
Luego calcula un score global ponderado y da 2-3 recomendaciones concretas.

<response>
  <overall_score>numero del 1 al 100</overall_score>
  <overall_label>Excelente | Buena | Aceptable | Necesita revision</overall_label>
  <dimensions>
    <dimension id="color_estilo">
      <label>Color + Estilo visual</label>
      <score>numero</score>
      <reasoning>1 frase explicando el score</reasoning>
      <tension>descripcion de tension o "ninguna"</tension>
    </dimension>
    <dimension id="voz_personalidad">
      <label>Voz + Personalidad</label>
      <score>numero</score>
      <reasoning>1 frase explicando el score</reasoning>
      <tension>descripcion de tension o "ninguna"</tension>
    </dimension>
    <dimension id="tipografia_industria">
      <label>Tipografia + Industria</label>
      <score>numero</score>
      <reasoning>1 frase explicando el score</reasoning>
      <tension>descripcion de tension o "ninguna"</tension>
    </dimension>
    <dimension id="tagline_propuesta">
      <label>Tagline + Propuesta de valor</label>
      <score>numero</score>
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

  return { systemPrompt, userPrompt };
}

export interface BrandSummaryPromptInput {
  brandName: string;
  industry?: string;
  personality?: string[];
  stylePreset?: string;
  primaryHex?: string;
  headingFont?: string;
  voiceProfile?: string;
  tagline?: string;
  propuestaDeValor?: string;
  publicoObjetivo?: string;
}

export function buildBrandSummaryPrompts(
  input: BrandSummaryPromptInput,
): { systemPrompt: string; userPrompt: string } {
  const {
    brandName,
    industry = '',
    personality = [],
    stylePreset = 'minimal',
    primaryHex = '',
    headingFont = '',
    voiceProfile = 'direct',
    tagline = '',
    propuestaDeValor = '',
    publicoObjetivo = '',
  } = input;

  const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es redactar un resumen estrategico de identidad de marca en 3 parrafos distintos.
Escribe en espanol, en tono profesional pero accesible, como si fuera el Brand Book de la empresa.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.`;

  const userPrompt = `<brand_data>
  <company_name>${brandName}</company_name>
  <industry>${industry}</industry>
  <personality>${personality.join(', ')}</personality>
  <style_preset>${stylePreset}</style_preset>
  <primary_color>${primaryHex}</primary_color>
  <heading_font>${headingFont}</heading_font>
  <voice_profile>${voiceProfile}</voice_profile>
  <tagline>${tagline}</tagline>
  <propuesta_de_valor>${propuestaDeValor}</propuesta_de_valor>
  <publico_objetivo>${publicoObjetivo}</publico_objetivo>
</brand_data>

Genera 3 parrafos para el Brand Book de ${brandName}:
1. ESENCIA: quien es la marca, su proposito, personalidad y posicionamiento (50-70 palabras)
2. IDENTIDAD VISUAL: descripcion de las decisiones visuales y por que reflejan la marca (50-70 palabras)
3. POSICIONAMIENTO: como se diferencia, a quien habla y que transformacion ofrece (50-70 palabras)

Usa el nombre real de la empresa. No uses placeholders. Se especifico y estrategico.

<response>
  <paragraphs>
    <paragraph id="essence">
      <title>Esencia de Marca</title>
      <text>parrafo de 50-70 palabras aqui</text>
    </paragraph>
    <paragraph id="visual_identity">
      <title>Identidad Visual</title>
      <text>parrafo de 50-70 palabras aqui</text>
    </paragraph>
    <paragraph id="market_positioning">
      <title>Posicionamiento</title>
      <text>parrafo de 50-70 palabras aqui</text>
    </paragraph>
  </paragraphs>
  <one_liner>descripcion de la marca en 1 sola frase (max 15 palabras)</one_liner>
</response>`;

  return { systemPrompt, userPrompt };
}

export interface GraphicStylePromptInput {
  brandName: string;
  industry?: string;
  personality?: string[];
  stylePreset?: string;
  primaryHex?: string;
  voiceProfile?: string;
  tagline?: string;
}

export function buildGraphicStylePrompts(
  input: GraphicStylePromptInput,
): { systemPrompt: string; userPrompt: string } {
  const {
    brandName,
    industry = '',
    personality = [],
    stylePreset = 'minimal',
    primaryHex = '',
    voiceProfile = 'direct',
    tagline = '',
  } = input;

  const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es recomendar el estilo grafico mas coherente para una marca dados sus atributos de identidad.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.`;

  const userPrompt = `<brand_context>
  <company_name>${brandName}</company_name>
  <industry>${industry}</industry>
  <personality>${personality.join(', ')}</personality>
  <style_preset>${stylePreset}</style_preset>
  <primary_color>${primaryHex}</primary_color>
  <voice_profile>${voiceProfile}</voice_profile>
  <tagline>${tagline}</tagline>
</brand_context>

Recomienda el estilo grafico mas coherente para esta marca.
Los estilos disponibles son:
- curves: Organico, fluido, accesible - curvas y formas naturales
- straight: Preciso, estructurado, profesional - lineas rectas y geometria
- creative: Expresivo, singular, experimental - mezcla libre de formas

<response>
  <recommended_style>curves | straight | creative</recommended_style>
  <rationale>Por que este estilo encaja con la identidad de marca (1-2 frases)</rationale>
  <description>Como se veria aplicado en la marca (1 frase)</description>
</response>`;

  return { systemPrompt, userPrompt };
}
