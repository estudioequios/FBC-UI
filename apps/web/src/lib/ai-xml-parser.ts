export function extractTag(xml: string, tag: string): string {
  const m = xml.match(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`, 'i'));
  return m ? m[1]!.trim() : '';
}

export function extractAllTags(xml: string, tag: string): string[] {
  const re = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`, 'gi');
  const results: string[] = [];
  let m;
  while ((m = re.exec(xml)) !== null) results.push(m[1]!.trim());
  return results;
}

export interface ParsedTagline {
  tagline: string;
  rationale: string;
  tone: string;
}

export function parseTaglinesResponse(xml: string): ParsedTagline[] {
  return extractAllTags(xml, 'option').map((opt) => ({
    tagline: extractTag(opt, 'tagline'),
    rationale: extractTag(opt, 'rationale'),
    tone: extractTag(opt, 'tone'),
  }));
}

export interface ParsedVoiceResponse {
  voiceProfile: string;
  voiceSummary: string | null;
  attributes: string[];
  copyExamples: { context: string; text: string }[];
  doSay: string[];
  dontSay: string[];
}

export function parseVoiceResponse(xml: string): ParsedVoiceResponse {
  const voiceProfile = extractTag(xml, 'voice_profile');
  const voiceSummary = extractTag(xml, 'voice_summary') || null;
  const attributes = extractAllTags(xml, 'attr').filter(Boolean);

  const exampleBlocks = extractAllTags(xml, 'example');
  const copyExamples = exampleBlocks
    .map((ex) => ({ context: extractTag(ex, 'context'), text: extractTag(ex, 'text') }))
    .filter((e) => e.text);

  const doSayBlock = extractTag(xml, 'do_say');
  const dontSayBlock = extractTag(xml, 'dont_say');
  const doSay = extractAllTags(doSayBlock, 'phrase').filter(Boolean);
  const dontSay = extractAllTags(dontSayBlock, 'phrase').filter(Boolean);

  return { voiceProfile, voiceSummary, attributes, copyExamples, doSay, dontSay };
}

export interface ParsedCoherenceDimension {
  id: string;
  label: string;
  score: number;
  reasoning: string;
  tension: string;
}

export interface ParsedCoherenceRecommendation {
  priority: string;
  text: string;
}

export interface ParsedCoherenceResponse {
  overallScore: number;
  overallLabel: string;
  dimensions: ParsedCoherenceDimension[];
  recommendations: ParsedCoherenceRecommendation[];
}

export function parseCoherenceResponse(xml: string): ParsedCoherenceResponse {
  const overallScore = parseInt(extractTag(xml, 'overall_score'), 10) || 75;
  const overallLabel = extractTag(xml, 'overall_label') || 'Buena';

  const dimMatches = [...xml.matchAll(/<dimension id="([^"]*)">([\s\S]*?)<\/dimension>/gi)];
  const dimensions = dimMatches.map((m) => ({
    id: m[1]!,
    label: extractTag(m[2]!, 'label'),
    score: parseInt(extractTag(m[2]!, 'score'), 10) || 75,
    reasoning: extractTag(m[2]!, 'reasoning'),
    tension: extractTag(m[2]!, 'tension'),
  }));

  const recMatches = [...xml.matchAll(/<rec priority="([^"]*)">([\s\S]*?)<\/rec>/gi)];
  const recommendations = recMatches.map((m) => ({
    priority: m[1]!,
    text: m[2]!.trim(),
  }));

  return { overallScore, overallLabel, dimensions, recommendations };
}

export interface ParsedSummaryParagraph {
  id: string;
  title: string;
  text: string;
}

export interface ParsedBrandSummaryResponse {
  paragraphs: ParsedSummaryParagraph[];
  oneLiner: string;
}

export function parseBrandSummaryResponse(xml: string): ParsedBrandSummaryResponse {
  const paraMatches = [...xml.matchAll(/<paragraph id="([^"]*)">([\s\S]*?)<\/paragraph>/gi)];
  const paragraphs = paraMatches
    .map((m) => ({
      id: m[1]!,
      title: extractTag(m[2]!, 'title'),
      text: extractTag(m[2]!, 'text'),
    }))
    .filter((p) => p.text);

  const oneLiner = extractTag(xml, 'one_liner');

  return { paragraphs, oneLiner };
}

export interface ParsedGraphicStyleResponse {
  recommendedStyle: string;
  rationale: string;
  description: string;
}

export function parseGraphicStyleResponse(xml: string): ParsedGraphicStyleResponse {
  return {
    recommendedStyle: extractTag(xml, 'recommended_style'),
    rationale: extractTag(xml, 'rationale'),
    description: extractTag(xml, 'description'),
  };
}
