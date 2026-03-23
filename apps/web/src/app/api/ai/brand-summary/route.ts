import { NextRequest, NextResponse } from 'next/server';
import { callAI, AIUnavailableError } from '@/lib/ai-client';
import { buildBrandSummaryPrompts } from '@/lib/ai-prompts';
import { parseBrandSummaryResponse } from '@/lib/ai-xml-parser';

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

export async function POST(req: NextRequest) {
  try {
    const body: BrandSummaryRequest = await req.json();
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
    } = body;

    const { systemPrompt, userPrompt } = buildBrandSummaryPrompts({
      brandName,
      industry,
      personality,
      stylePreset,
      primaryHex,
      headingFont,
      voiceProfile,
      tagline,
      propuestaDeValor,
      publicoObjetivo,
    });

    const text = await callAI(systemPrompt, userPrompt, { maxTokens: 1500 });
    const { paragraphs, oneLiner } = parseBrandSummaryResponse(text);

    if (paragraphs.length < 3) {
      return NextResponse.json({ fallback: true });
    }

    return NextResponse.json({ paragraphs, oneLiner, fallback: false });
  } catch (err) {
    if (err instanceof AIUnavailableError) {
      return NextResponse.json({ fallback: true });
    }
    console.error('Brand summary route error:', err);
    return NextResponse.json({ fallback: true });
  }
}
