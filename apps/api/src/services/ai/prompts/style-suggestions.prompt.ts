export interface StyleSuggestionsInput {
  companyName: string;
  industry: string;
  personality: string[];
  propuestaDeValor?: string;
  publicoObjetivo?: string;
}

export const AVAILABLE_PRESETS = [
  'minimal',
  'bold',
  'playful',
  'corporate',
  'tech',
  'luxury',
  'organic',
  'retro',
] as const;

export type StylePreset = typeof AVAILABLE_PRESETS[number];

export const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu funcion es recomendar los estilos visuales mas adecuados para una marca basandote en su brief.
Los estilos disponibles son: minimal, bold, playful, corporate, tech, luxury, organic, retro.
Responde UNICAMENTE en XML. Sin preambulos, sin explicaciones fuera del XML.`;

export function userPrompt(input: StyleSuggestionsInput): string {
  const { companyName, industry, personality, propuestaDeValor, publicoObjetivo } = input;

  return `
<brief>
  <company_name>${companyName}</company_name>
  <industry>${industry}</industry>
  <personality>${personality.join(', ')}</personality>
  <propuesta_de_valor>${propuestaDeValor ?? 'no especificada'}</propuesta_de_valor>
  <publico_objetivo>${publicoObjetivo ?? 'no especificado'}</publico_objetivo>
</brief>

<available_styles>
  <style id="minimal">Clean, espacioso, elegante. Tipografia fina. Mucho espacio en blanco. Paleta reducida.</style>
  <style id="bold">Fuerte, expresivo, dinamico. Tipografia pesada. Colores saturados. Alto contraste.</style>
  <style id="playful">Divertido, colorido, accesible. Formas redondeadas. Ilustraciones. Gradientes.</style>
  <style id="corporate">Serio, confiable, refinado. Paleta neutral. Tipografia clasica. Estructura ordenada.</style>
  <style id="tech">Moderno, geometrico, preciso. Lineas limpias. Colores frios. Iconografia tecnica.</style>
  <style id="luxury">Premium, exclusivo, atemporal. Tipografia serif. Dorados o neutros. Espaciado amplio.</style>
  <style id="organic">Natural, calido, sostenible. Texturas. Verdes y tierra. Tipografia humanista.</style>
  <style id="retro">Nostalgico, distintivo, artesanal. Paleta vintage. Tipografia display. Texturas envejecidas.</style>
</available_styles>

Analiza el brief y clasifica los 8 estilos del mejor al peor ajuste para esta marca.
Para los 3 primeros, explica en 1 frase concisa por que encajan.
Para los ultimos 2, explica brevemente por que NO encajan.

<response>
  <ranked_styles>
    <style rank="1" id="ESTILO_ID" recommended="true">
      <reason>Por que este estilo es el mejor fit (1 frase, max 20 palabras)</reason>
    </style>
    <style rank="2" id="ESTILO_ID" recommended="true">
      <reason>Por que este estilo es el segundo mejor fit (1 frase, max 20 palabras)</reason>
    </style>
    <style rank="3" id="ESTILO_ID" recommended="true">
      <reason>Por que este estilo es buen fit (1 frase, max 20 palabras)</reason>
    </style>
    <style rank="4" id="ESTILO_ID" recommended="false"/>
    <style rank="5" id="ESTILO_ID" recommended="false"/>
    <style rank="6" id="ESTILO_ID" recommended="false"/>
    <style rank="7" id="ESTILO_ID" recommended="false">
      <reason>Por que no encaja (1 frase)</reason>
    </style>
    <style rank="8" id="ESTILO_ID" recommended="false">
      <reason>Por que no encaja (1 frase)</reason>
    </style>
  </ranked_styles>
  <top_pick>ESTILO_ID del rank 1</top_pick>
  <brand_archetype>El arquetipo de marca que mejor describe a ${companyName} (1 palabra: Heroe | Sabio | Explorador | Creador | Cuidador | Gobernante | Bufon | Amante | Mago | Inocente | Forajido | Vecino)</brand_archetype>
</response>`;
}
