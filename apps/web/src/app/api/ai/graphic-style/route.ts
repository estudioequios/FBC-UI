import { NextRequest, NextResponse } from 'next/server';
import { callAI, AIUnavailableError } from '@/lib/ai-client';
import { buildGraphicStylePrompts } from '@/lib/ai-prompts';
import { parseGraphicStyleResponse } from '@/lib/ai-xml-parser';

interface GraphicStyleRequest {
  brandName: string;
  industry?: string;
  personality?: string[];
  stylePreset?: string;
  primaryHex?: string;
  voiceProfile?: string;
  tagline?: string;
}

function fallbackStyle(stylePreset?: string): string {
  if (stylePreset === 'bold' || stylePreset === 'playful') return 'creative';
  if (stylePreset === 'minimal' || stylePreset === 'corporate') return 'straight';
  return 'curves';
}

export async function POST(req: NextRequest) {
  const body: GraphicStyleRequest = await req.json();
  const {
    brandName,
    industry = '',
    personality = [],
    stylePreset = 'minimal',
    primaryHex = '',
    voiceProfile = 'direct',
    tagline = '',
  } = body;

  try {
    const { systemPrompt, userPrompt } = buildGraphicStylePrompts({
      brandName,
      industry,
      personality,
      stylePreset,
      primaryHex,
      voiceProfile,
      tagline,
    });

    const text = await callAI(systemPrompt, userPrompt, { maxTokens: 512 });
    const parsed = parseGraphicStyleResponse(text);

    const validStyles = ['curves', 'straight', 'creative'];
    const style = validStyles.includes(parsed.recommendedStyle) ? parsed.recommendedStyle : fallbackStyle(stylePreset);

    return NextResponse.json({
      style,
      rationale: parsed.rationale,
      description: parsed.description,
      fallback: false,
    });
  } catch (err) {
    if (err instanceof AIUnavailableError) {
      return NextResponse.json({ style: fallbackStyle(stylePreset), rationale: '', description: '', fallback: true });
    }
    console.error('Graphic style route error:', err);
    return NextResponse.json({ style: fallbackStyle(), rationale: '', description: '', fallback: true });
  }
}
