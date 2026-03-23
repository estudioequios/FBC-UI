import { NextRequest, NextResponse } from 'next/server';
import { callAI, AIUnavailableError } from '@/lib/ai-client';

// ── Types ────────────────────────────────────────────────────────────────────

interface GraphicStyleRequest {
  brandName: string;
  industry?: string;
  personality?: string[];
  stylePreset?: string;
  primaryHex?: string;
  voiceProfile?: string;
  tagline?: string;
}

// ── Fallback ──────────────────────────────────────────────────────────────────

function fallbackStyle(stylePreset?: string): string {
  if (stylePreset === 'bold' || stylePreset === 'playful') return 'creative';
  if (stylePreset === 'minimal' || stylePreset === 'corporate') return 'straight';
  return 'curves';
}

// ── Route handler ─────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  const body: GraphicStyleRequest = await req.json();
  const {
    brandName,
    industry     = '',
    personality  = [],
    stylePreset  = 'minimal',
    primaryHex   = '',
    voiceProfile = 'direct',
    tagline      = '',
  } = body;

  try {

    const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu función es recomendar el estilo gráfico más coherente para una marca dados sus atributos de identidad.
Responde ÚNICAMENTE en XML. Sin preámbulos, sin explicaciones fuera del XML.`;

    const userPrompt = `<brand_context>
  <company_name>${brandName}</company_name>
  <industry>${industry}</industry>
  <personality>${personality.join(', ')}</personality>
  <style_preset>${stylePreset}</style_preset>
  <primary_color>${primaryHex}</primary_color>
  <voice_profile>${voiceProfile}</voice_profile>
  <tagline>${tagline}</tagline>
</brand_context>

Recomienda el estilo gráfico más coherente para esta marca.
Los estilos disponibles son:
- curves: Orgánico, fluido, accesible — curvas y formas naturales
- straight: Preciso, estructurado, profesional — líneas rectas y geometría
- creative: Expresivo, singular, experimental — mezcla libre de formas

<response>
  <recommended_style>curves | straight | creative</recommended_style>
  <rationale>Por qué este estilo encaja con la identidad de marca (1-2 frases)</rationale>
  <description>Cómo se vería aplicado en la marca (1 frase)</description>
</response>`;

    const text = await callAI(systemPrompt, userPrompt, { maxTokens: 512 });

    function extractTag(xml: string, tag: string): string {
      const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i'));
      return m ? m[1]!.trim() : '';
    }

    const rawStyle   = extractTag(text, 'recommended_style');
    const validStyles = ['curves', 'straight', 'creative'];
    const style      = validStyles.includes(rawStyle) ? rawStyle : fallbackStyle(stylePreset);
    const rationale  = extractTag(text, 'rationale');
    const description = extractTag(text, 'description');

    return NextResponse.json({ style, rationale, description, fallback: false });
  } catch (err) {
    if (err instanceof AIUnavailableError) {
      return NextResponse.json({ style: fallbackStyle(stylePreset), rationale: '', description: '', fallback: true });
    }
    console.error('Graphic style route error:', err);
    return NextResponse.json({ style: fallbackStyle(), rationale: '', description: '', fallback: true });
  }
}
