import { NextRequest, NextResponse } from 'next/server';
import { callAI, AIUnavailableError } from '@/lib/ai-client';
import { buildCoherencePrompts } from '@/lib/ai-prompts';
import { parseCoherenceResponse } from '@/lib/ai-xml-parser';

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

export async function POST(req: NextRequest) {
  try {
    const body: CoherenceRequest = await req.json();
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
    } = body;

    const { systemPrompt, userPrompt } = buildCoherencePrompts({
      brandName,
      industry,
      personality,
      stylePreset,
      primaryHex,
      headingFont,
      voiceProfile,
      voiceAxes,
      tagline,
      propuestaDeValor,
    });

    const text = await callAI(systemPrompt, userPrompt, { maxTokens: 1500 });
    const { overallScore, overallLabel, dimensions, recommendations } = parseCoherenceResponse(text);

    if (dimensions.length === 0) {
      return NextResponse.json({ fallback: true });
    }

    return NextResponse.json({ overallScore, overallLabel, dimensions, recommendations, fallback: false });
  } catch (err) {
    if (err instanceof AIUnavailableError) {
      return NextResponse.json({ fallback: true });
    }
    console.error('Coherence route error:', err);
    return NextResponse.json({ fallback: true });
  }
}
