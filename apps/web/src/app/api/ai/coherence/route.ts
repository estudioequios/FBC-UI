import { NextRequest, NextResponse } from 'next/server';

// ── Types ────────────────────────────────────────────────────────────────────

interface CoherenceRequest {
  brandName: string;
  industry?: string;
  personality?: string[];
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
  propuestaDeValor?: string;
}

// ── Route handler ─────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const body: CoherenceRequest = await req.json();
    const {
      brandName,
      industry        = '',
      personality     = [],
      stylePreset     = '',
      primaryHex      = '',
      headingFont     = '',
      voiceProfile    = '',
      voiceAxes,
      tagline         = '',
      propuestaDeValor = '',
    } = body;

    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ fallback: true });
    }

    const axesXml = voiceAxes
      ? `  <voice_axes>
    <formal_cercano>${voiceAxes.formalCercano}</formal_cercano>
    <racional_emocional>${voiceAxes.racionalEmocional}</racional_emocional>
    <conservador_audaz>${voiceAxes.conservadorAudaz}</conservador_audaz>
    <tecnico_simple>${voiceAxes.tecnicoSimple}</tecnico_simple>
  </voice_axes>`
      : '';

    const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu función es evaluar la coherencia global de una identidad de marca, analizando si todos sus elementos visuales, verbales y estratégicos trabajan en conjunto de forma armoniosa.
Responde ÚNICAMENTE en XML. Sin preámbulos, sin explicaciones fuera del XML.
Los scores son números enteros del 1 al 100.`;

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

Evalúa la coherencia de esta identidad de marca en 4 dimensiones. Para cada dimensión asigna un score y explica en 1 frase el razonamiento.
Luego calcula un score global ponderado y da 2-3 recomendaciones concretas.

<response>
  <overall_score>número del 1 al 100</overall_score>
  <overall_label>Excelente | Buena | Aceptable | Necesita revisión</overall_label>
  <dimensions>
    <dimension id="color_estilo">
      <label>Color + Estilo visual</label>
      <score>número</score>
      <reasoning>1 frase explicando el score</reasoning>
      <tension>descripción de tensión o "ninguna"</tension>
    </dimension>
    <dimension id="voz_personalidad">
      <label>Voz + Personalidad</label>
      <score>número</score>
      <reasoning>1 frase explicando el score</reasoning>
      <tension>descripción de tensión o "ninguna"</tension>
    </dimension>
    <dimension id="tipografia_industria">
      <label>Tipografía + Industria</label>
      <score>número</score>
      <reasoning>1 frase explicando el score</reasoning>
      <tension>descripción de tensión o "ninguna"</tension>
    </dimension>
    <dimension id="tagline_propuesta">
      <label>Tagline + Propuesta de valor</label>
      <score>número</score>
      <reasoning>1 frase explicando el score</reasoning>
      <tension>descripción de tensión o "ninguna"</tension>
    </dimension>
  </dimensions>
  <recommendations>
    <rec priority="alta">recomendación concreta 1</rec>
    <rec priority="media">recomendación concreta 2</rec>
    <rec priority="baja">recomendación concreta 3</rec>
  </recommendations>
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

    const overallScore = parseInt(extractTag(text, 'overall_score'), 10) || 75;
    const overallLabel = extractTag(text, 'overall_label') || 'Buena';

    // Parse dimensions
    const dimMatches = [...text.matchAll(/<dimension id="([^"]*)">([\s\S]*?)<\/dimension>/gi)];
    const dimensions = dimMatches.map((m) => ({
      id:        m[1]!,
      label:     extractTag(m[2]!, 'label'),
      score:     parseInt(extractTag(m[2]!, 'score'), 10) || 75,
      reasoning: extractTag(m[2]!, 'reasoning'),
      tension:   extractTag(m[2]!, 'tension'),
    }));

    // Parse recommendations
    const recMatches = [...text.matchAll(/<rec priority="([^"]*)">([\s\S]*?)<\/rec>/gi)];
    const recommendations = recMatches.map((m) => ({
      priority: m[1]!,
      text:     m[2]!.trim(),
    }));

    if (dimensions.length === 0) {
      return NextResponse.json({ fallback: true });
    }

    return NextResponse.json({ overallScore, overallLabel, dimensions, recommendations, fallback: false });
  } catch (err) {
    console.error('Coherence route error:', err);
    return NextResponse.json({ fallback: true });
  }
}
