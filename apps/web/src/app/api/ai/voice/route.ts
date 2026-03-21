import { NextRequest, NextResponse } from 'next/server';

// ── Types ────────────────────────────────────────────────────────────────────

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

// ── XML helpers ───────────────────────────────────────────────────────────────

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

// ── Fallback (no API key) ─────────────────────────────────────────────────────

function fallbackVoiceProfile(axes: VoiceAxes): string {
  if (axes.formalCercano > 65 && axes.racionalEmocional > 65) return 'friendly';
  if (axes.formalCercano < 35 && axes.racionalEmocional < 35) return 'technical';
  if (axes.conservadorAudaz > 65 && axes.racionalEmocional > 65) return 'inspirational';
  if (axes.conservadorAudaz > 65) return 'bold';
  if (axes.formalCercano < 35) return 'authoritative';
  return 'direct';
}

// ── Route handler ─────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const body: VoiceRequest = await req.json();
    const { brandName, industry, personality, stylePreset = 'minimal', axes } = body;

    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        voiceProfile: fallbackVoiceProfile(axes),
        voiceSummary: null,
        attributes: [],
        copyExamples: [],
        doSay: [],
        dontSay: [],
        fallback: true,
      });
    }

    const formalLabel      = axes.formalCercano < 35     ? 'formal'       : axes.formalCercano > 65     ? 'cercano'      : 'equilibrado';
    const emocionalLabel   = axes.racionalEmocional < 35 ? 'racional'     : axes.racionalEmocional > 65 ? 'emocional'    : 'balanceado';
    const audazLabel       = axes.conservadorAudaz < 35  ? 'conservador'  : axes.conservadorAudaz > 65  ? 'audaz'        : 'moderado';
    const simpleLabel      = axes.tecnicoSimple < 35     ? 'técnico'      : axes.tecnicoSimple > 65      ? 'simple'       : 'neutro';

    const systemPrompt = `Eres el AI de branding de Fast-Brand Creator, un producto de Equios.
Tu función es interpretar ejes de personalidad de voz (sliders 0-100) y generar un perfil de voz coherente con la identidad de marca.
Responde ÚNICAMENTE en XML. Sin preámbulos, sin explicaciones fuera del XML.`;

    const userPrompt = `<brand_context>
  <company_name>${brandName}</company_name>
  <industry>${industry}</industry>
  <personality>${personality.join(', ')}</personality>
  <style>${stylePreset}</style>
</brand_context>

<voice_axes>
  <formal_cercano value="${axes.formalCercano}" label="${formalLabel}"/>
  <racional_emocional value="${axes.racionalEmocional}" label="${emocionalLabel}"/>
  <conservador_audaz value="${axes.conservadorAudaz}" label="${audazLabel}"/>
  <tecnico_simple value="${axes.tecnicoSimple}" label="${simpleLabel}"/>
</voice_axes>

Basándote en los ejes de voz y el contexto de marca, genera un perfil de comunicación completo.
El perfil debe ser coherente con la industria y personalidad declaradas.
Para los copy_examples, usa el nombre real de la empresa.

<response>
  <voice_profile>direct | inspirational | technical | friendly | bold | premium | empathetic | authoritative</voice_profile>
  <voice_summary>1-2 frases describiendo cómo habla esta marca (max 25 palabras)</voice_summary>
  <attributes>
    <attr>adjetivo 1</attr>
    <attr>adjetivo 2</attr>
    <attr>adjetivo 3</attr>
    <attr>adjetivo 4</attr>
    <attr>adjetivo 5</attr>
  </attributes>
  <copy_examples>
    <example><context>CTA principal landing page</context><text>copy aquí</text></example>
    <example><context>Headline email bienvenida</context><text>copy aquí</text></example>
    <example><context>Bio redes sociales</context><text>copy aquí</text></example>
  </copy_examples>
  <do_say>
    <phrase>patrón que SÍ usar</phrase>
    <phrase>patrón que SÍ usar</phrase>
  </do_say>
  <dont_say>
    <phrase>patrón que NO usar</phrase>
    <phrase>patrón que NO usar</phrase>
  </dont_say>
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
      return NextResponse.json({ voiceProfile: fallbackVoiceProfile(axes), fallback: true });
    }

    const data = await anthropicRes.json();
    const text: string = data.content?.[0]?.text ?? '';

    const VALID_PROFILES = ['direct', 'inspirational', 'technical', 'friendly', 'bold', 'premium', 'empathetic', 'authoritative'];
    const rawProfile = extractTag(text, 'voice_profile');
    const voiceProfile = VALID_PROFILES.includes(rawProfile) ? rawProfile : fallbackVoiceProfile(axes);
    const voiceSummary = extractTag(text, 'voice_summary') || null;
    const attributes   = extractAllTags(text, 'attr').filter(Boolean);

    const exampleBlocks = extractAllTags(text, 'example');
    const copyExamples  = exampleBlocks
      .map((ex) => ({ context: extractTag(ex, 'context'), text: extractTag(ex, 'text') }))
      .filter((e) => e.text);

    const doSayBlock  = extractTag(text, 'do_say');
    const dontSayBlock = extractTag(text, 'dont_say');
    const doSay   = extractAllTags(doSayBlock, 'phrase').filter(Boolean);
    const dontSay = extractAllTags(dontSayBlock, 'phrase').filter(Boolean);

    return NextResponse.json({ voiceProfile, voiceSummary, attributes, copyExamples, doSay, dontSay, fallback: false });
  } catch (err) {
    console.error('Voice route error:', err);
    return NextResponse.json({ error: 'Error generando perfil de voz' }, { status: 500 });
  }
}
