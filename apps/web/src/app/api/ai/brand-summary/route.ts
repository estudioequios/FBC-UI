import { NextRequest, NextResponse } from 'next/server';

// ── Types ────────────────────────────────────────────────────────────────────

interface BrandSummaryRequest {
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

// ── Route handler ─────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const body: BrandSummaryRequest = await req.json();
    const {
      brandName,
      industry         = '',
      personality      = [],
      stylePreset      = 'minimal',
      primaryHex       = '',
      headingFont      = '',
      voiceProfile     = 'direct',
      tagline          = '',
      propuestaDeValor = '',
      publicoObjetivo  = '',
    } = body;

    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ fallback: true });
    }

    const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu función es redactar un resumen estratégico de identidad de marca en 3 párrafos distintos.
Escribe en español, en tono profesional pero accesible, como si fuera el Brand Book de la empresa.
Responde ÚNICAMENTE en XML. Sin preámbulos, sin explicaciones fuera del XML.`;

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

Genera 3 párrafos para el Brand Book de ${brandName}:
1. ESENCIA: quién es la marca, su propósito, personalidad y posicionamiento (50-70 palabras)
2. IDENTIDAD VISUAL: descripción de las decisiones visuales y por qué reflejan la marca (50-70 palabras)
3. POSICIONAMIENTO: cómo se diferencia, a quién habla y qué transformación ofrece (50-70 palabras)

Usa el nombre real de la empresa. No uses placeholders. Sé específico y estratégico.

<response>
  <paragraphs>
    <paragraph id="essence">
      <title>Esencia de Marca</title>
      <text>párrafo de 50-70 palabras aquí</text>
    </paragraph>
    <paragraph id="visual_identity">
      <title>Identidad Visual</title>
      <text>párrafo de 50-70 palabras aquí</text>
    </paragraph>
    <paragraph id="market_positioning">
      <title>Posicionamiento</title>
      <text>párrafo de 50-70 palabras aquí</text>
    </paragraph>
  </paragraphs>
  <one_liner>descripción de la marca en 1 sola frase (max 15 palabras)</one_liner>
</response>`;

    const anthropicRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1500,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }],
      }),
    });

    if (!anthropicRes.ok) {
      return NextResponse.json({ fallback: true });
    }

    const data = await anthropicRes.json();
    const text: string = data.content?.[0]?.text ?? '';

    function extractTag(xml: string, tag: string): string {
      const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i'));
      return m ? m[1]!.trim() : '';
    }

    const paraMatches = [...text.matchAll(/<paragraph id="([^"]*)">([\s\S]*?)<\/paragraph>/gi)];
    const paragraphs = paraMatches
      .map((m) => ({
        id:    m[1]!,
        title: extractTag(m[2]!, 'title'),
        text:  extractTag(m[2]!, 'text'),
      }))
      .filter((p) => p.text);

    const oneLiner = extractTag(text, 'one_liner');

    if (paragraphs.length < 3) {
      return NextResponse.json({ fallback: true });
    }

    return NextResponse.json({ paragraphs, oneLiner, fallback: false });
  } catch (err) {
    console.error('Brand summary route error:', err);
    return NextResponse.json({ fallback: true });
  }
}
