import { NextRequest, NextResponse } from 'next/server';

// ── Types ───────────────────────────────────────────────────────────────────

interface TaglineOption {
  tagline: string;
  rationale: string;
  tone: string;
}

interface TaglineRequest {
  brandName: string;
  industry: string;
  personality: string[];
  style: string;
  voiceProfile: string;
}

// ── Simple XML parser ────────────────────────────────────────────────────────

function extractTag(xml: string, tag: string): string {
  const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i'));
  return m ? m[1]!.trim() : '';
}

function extractAllTags(xml: string, tag: string): string[] {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'gi');
  const results: string[] = [];
  let m;
  while ((m = re.exec(xml)) !== null) results.push(m[1]!.trim());
  return results;
}

function parseTaglines(xml: string): TaglineOption[] {
  return extractAllTags(xml, 'option').map((opt) => ({
    tagline: extractTag(opt, 'tagline'),
    rationale: extractTag(opt, 'rationale'),
    tone: extractTag(opt, 'tone'),
  }));
}

// ── Fallback taglines (when no API key) ──────────────────────────────────────

function fallbackTaglines(brand: TaglineRequest): TaglineOption[] {
  const { brandName, industry, voiceProfile } = brand;

  const toneMap: Record<string, TaglineOption[]> = {
    direct: [
      { tagline: `${brandName}. Resultados, no promesas.`, rationale: 'Directo y sin adornos, transmite confianza inmediata.', tone: 'bold' },
      { tagline: `Tu ${industry} al siguiente nivel.`, rationale: 'Simple, claro y centrado en el beneficio del cliente.', tone: 'functional' },
      { tagline: `Menos ruido. Más impacto.`, rationale: 'Captura el posicionamiento minimalista y efectivo.', tone: 'bold' },
    ],
    inspirational: [
      { tagline: `Construye el futuro que imaginaste.`, rationale: 'Aspiracional y universal, apela al potencial del cliente.', tone: 'aspirational' },
      { tagline: `${brandName}. Donde empiezan los grandes cambios.`, rationale: 'Posiciona la marca como catalizador de transformación.', tone: 'aspirational' },
      { tagline: `Más allá de los límites.`, rationale: 'Breve y poderoso, evoca superación y ambición.', tone: 'emotional' },
    ],
    technical: [
      { tagline: `Precisión que impulsa resultados.`, rationale: 'Combina rigor técnico con orientación a negocio.', tone: 'functional' },
      { tagline: `${brandName}. Datos que deciden.`, rationale: 'Resalta el enfoque basado en evidencia y métricas.', tone: 'functional' },
      { tagline: `La inteligencia detrás del crecimiento.`, rationale: 'Técnico pero accesible, sugiere sofisticación analítica.', tone: 'aspirational' },
    ],
    friendly: [
      { tagline: `${brandName}. Contigo en cada paso.`, rationale: 'Cercano y empático, refuerza la relación de apoyo.', tone: 'emotional' },
      { tagline: `Simples soluciones para equipos reales.`, rationale: 'Accesible, sin pretensiones, orientado a las personas.', tone: 'functional' },
      { tagline: `Juntos lo hacemos posible.`, rationale: 'Colaborativo y cálido, crea sentido de comunidad.', tone: 'emotional' },
    ],
  };

  return toneMap[voiceProfile] ?? toneMap['direct']!;
}

// ── Route handler ────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const body: TaglineRequest = await req.json();
    const { brandName, industry, personality, style, voiceProfile } = body;

    const apiKey = process.env.ANTHROPIC_API_KEY;

    // Without API key → return deterministic fallbacks
    if (!apiKey) {
      return NextResponse.json({ taglines: fallbackTaglines(body), fallback: true });
    }

    const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu función es generar taglines auténticos y memorables para startups.
Responde ÚNICAMENTE en XML. Sin preámbulos, sin explicaciones fuera del XML.`;

    const userPrompt = `<brand_context>
  <company_name>${brandName}</company_name>
  <industry>${industry}</industry>
  <personality>${personality.join(', ')}</personality>
  <style>${style}</style>
  <voice_profile>${voiceProfile}</voice_profile>
</brand_context>

Genera exactamente 3 opciones de tagline para esta empresa.
Reglas: máximo 8 palabras cada una, en español, estructura gramatical diferente en cada opción, orientado a startups B2B/B2C.

<response>
  <taglines>
    <option id="1">
      <tagline>TAGLINE AQUÍ</tagline>
      <rationale>Por qué encaja con esta marca (1 frase)</rationale>
      <tone>emotional | aspirational | functional | bold</tone>
    </option>
    <option id="2">
      <tagline>TAGLINE AQUÍ</tagline>
      <rationale>Por qué encaja con esta marca (1 frase)</rationale>
      <tone>emotional | aspirational | functional | bold</tone>
    </option>
    <option id="3">
      <tagline>TAGLINE AQUÍ</tagline>
      <rationale>Por qué encaja con esta marca (1 frase)</rationale>
      <tone>emotional | aspirational | functional | bold</tone>
    </option>
  </taglines>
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
        max_tokens: 1024,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }],
      }),
    });

    if (!anthropicRes.ok) {
      console.error('Anthropic API error:', anthropicRes.status);
      return NextResponse.json({ taglines: fallbackTaglines(body), fallback: true });
    }

    const data = await anthropicRes.json();
    const text: string = data.content?.[0]?.text ?? '';
    const taglines = parseTaglines(text);

    if (taglines.length < 3) {
      return NextResponse.json({ taglines: fallbackTaglines(body), fallback: true });
    }

    return NextResponse.json({ taglines, fallback: false });
  } catch (err) {
    console.error('Tagline route error:', err);
    return NextResponse.json(
      { error: 'Error generando taglines' },
      { status: 500 },
    );
  }
}
