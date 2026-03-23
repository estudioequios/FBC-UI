import { NextRequest, NextResponse } from 'next/server';
import { callAI, AIUnavailableError } from '@/lib/ai-client';
import { buildVoicePrompts } from '@/lib/ai-prompts';
import { parseVoiceResponse } from '@/lib/ai-xml-parser';

// â”€â”€ Types â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

interface VoiceAxes {
  formalCercano: number;
  racionalEmocional: number;
  conservadorAudaz: number;
  tecnicoSimple: number;
}

interface VoiceRequest {
  brandName: string;
  industry: string;
  personality: string[];
  stylePreset?: string;
  axes: VoiceAxes;
}

// Fallback (no API key) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

function fallbackVoiceProfile(axes: VoiceAxes): string {
  if (axes.formalCercano > 65 && axes.racionalEmocional > 65) return 'friendly';
  if (axes.formalCercano < 35 && axes.racionalEmocional < 35) return 'technical';
  if (axes.conservadorAudaz > 65 && axes.racionalEmocional > 65) return 'inspirational';
  if (axes.conservadorAudaz > 65) return 'bold';
  if (axes.formalCercano < 35) return 'authoritative';
  return 'direct';
}

// â”€â”€ Route handler â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

export async function POST(req: NextRequest) {
  const body: VoiceRequest = await req.json();
  const { brandName, industry, personality, stylePreset = 'minimal', axes } = body;

  try {

    const { systemPrompt, userPrompt } = buildVoicePrompts({
      brandName,
      industry,
      personality,
      stylePreset,
      axes,
    });

    const text = await callAI(systemPrompt, userPrompt, { maxTokens: 1024 });

    const VALID_PROFILES = ['direct', 'inspirational', 'technical', 'friendly', 'bold', 'premium', 'empathetic', 'authoritative'];
    const parsed = parseVoiceResponse(text);
    const voiceProfile = VALID_PROFILES.includes(parsed.voiceProfile)
      ? parsed.voiceProfile
      : fallbackVoiceProfile(axes);
    const voiceSummary = parsed.voiceSummary;
    const attributes = parsed.attributes;
    const copyExamples = parsed.copyExamples;
    const doSay = parsed.doSay;
    const dontSay = parsed.dontSay;

    return NextResponse.json({ voiceProfile, voiceSummary, attributes, copyExamples, doSay, dontSay, fallback: false });
  } catch (err) {
    if (err instanceof AIUnavailableError) {
      return NextResponse.json({ voiceProfile: fallbackVoiceProfile(axes), voiceSummary: null, attributes: [], copyExamples: [], doSay: [], dontSay: [], fallback: true });
    }
    console.error('Voice route error:', err);
    return NextResponse.json({ error: 'Error generando perfil de voz' }, { status: 500 });
  }
}


