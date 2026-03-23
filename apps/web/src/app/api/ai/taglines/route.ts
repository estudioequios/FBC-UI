import { NextRequest, NextResponse } from 'next/server';
import { callAI, AIUnavailableError } from '@/lib/ai-client';
import { buildTaglinesPrompts } from '@/lib/ai-prompts';
import { parseTaglinesResponse } from '@/lib/ai-xml-parser';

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

function fallbackTaglines(brand: TaglineRequest): TaglineOption[] {
  const { brandName, industry, voiceProfile } = brand;

  const toneMap: Record<string, TaglineOption[]> = {
    direct: [
      {
        tagline: `${brandName}. Resultados, no promesas.`,
        rationale: 'Directo y sin adornos, transmite confianza inmediata.',
        tone: 'bold',
      },
      {
        tagline: `Tu ${industry} al siguiente nivel.`,
        rationale: 'Simple, claro y centrado en el beneficio del cliente.',
        tone: 'functional',
      },
      {
        tagline: 'Menos ruido. Mas impacto.',
        rationale: 'Captura el posicionamiento minimalista y efectivo.',
        tone: 'bold',
      },
    ],
    inspirational: [
      {
        tagline: 'Construye el futuro que imaginaste.',
        rationale: 'Aspiracional y universal, apela al potencial del cliente.',
        tone: 'aspirational',
      },
      {
        tagline: `${brandName}. Donde empiezan los grandes cambios.`,
        rationale: 'Posiciona la marca como catalizador de transformacion.',
        tone: 'aspirational',
      },
      {
        tagline: 'Mas alla de los limites.',
        rationale: 'Breve y poderoso, evoca superacion y ambicion.',
        tone: 'emotional',
      },
    ],
    technical: [
      {
        tagline: 'Precision que impulsa resultados.',
        rationale: 'Combina rigor tecnico con orientacion a negocio.',
        tone: 'functional',
      },
      {
        tagline: `${brandName}. Datos que deciden.`,
        rationale: 'Resalta el enfoque basado en evidencia y metricas.',
        tone: 'functional',
      },
      {
        tagline: 'La inteligencia detras del crecimiento.',
        rationale: 'Tecnico pero accesible, sugiere sofisticacion analitica.',
        tone: 'aspirational',
      },
    ],
    friendly: [
      {
        tagline: `${brandName}. Contigo en cada paso.`,
        rationale: 'Cercano y empatico, refuerza la relacion de apoyo.',
        tone: 'emotional',
      },
      {
        tagline: 'Simples soluciones para equipos reales.',
        rationale: 'Accesible, sin pretensiones, orientado a las personas.',
        tone: 'functional',
      },
      {
        tagline: 'Juntos lo hacemos posible.',
        rationale: 'Colaborativo y calido, crea sentido de comunidad.',
        tone: 'emotional',
      },
    ],
  };

  return toneMap[voiceProfile] ?? toneMap.direct!;
}

export async function POST(req: NextRequest) {
  const body: TaglineRequest = await req.json();
  const { brandName, industry, personality, style, voiceProfile } = body;

  try {
    const { systemPrompt, userPrompt } = buildTaglinesPrompts({
      brandName,
      industry,
      personality,
      style,
      voiceProfile,
    });

    const text = await callAI(systemPrompt, userPrompt, { maxTokens: 1024 });
    const taglines = parseTaglinesResponse(text);

    if (taglines.length < 3) {
      return NextResponse.json({ taglines: fallbackTaglines(body), fallback: true });
    }

    return NextResponse.json({ taglines, fallback: false });
  } catch (err) {
    if (err instanceof AIUnavailableError) {
      return NextResponse.json({ taglines: fallbackTaglines(body), fallback: true });
    }
    console.error('Tagline route error:', err);
    return NextResponse.json({ error: 'Error generando taglines' }, { status: 500 });
  }
}
