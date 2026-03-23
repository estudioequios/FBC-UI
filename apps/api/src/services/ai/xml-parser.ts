/**
 * Simple XML parser for Claude API responses.
 * Extracts content between XML tags.
 */

export function extractTag(xml: string, tag: string): string | null {
  const regex = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`, 'i');
  const match = xml.match(regex);
  return match ? match[1]!.trim() : null;
}

export function extractAllTags(xml: string, tag: string): string[] {
  const regex = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`, 'gi');
  const matches: string[] = [];
  let match;
  while ((match = regex.exec(xml)) !== null) {
    matches.push(match[1]!.trim());
  }
  return matches;
}

export function extractAttribute(xml: string, tag: string, attr: string): string | null {
  const regex = new RegExp(`<${tag}\\b[^>]*\\b${attr}=['"]([^'"]*?)['"][^>]*>`, 'i');
  const match = xml.match(regex);
  return match ? match[1]! : null;
}

export interface ParsedTagline {
  tagline: string;
  rationale: string;
  tone: string;
}

export function parseTaglinesResponse(xml: string): ParsedTagline[] {
  const options = extractAllTags(xml, 'option');
  return options.map((optionXml) => ({
    tagline: extractTag(optionXml, 'tagline') || '',
    rationale: extractTag(optionXml, 'rationale') || '',
    tone: extractTag(optionXml, 'tone') || '',
  }));
}

export interface ParsedVoiceProfile {
  voiceProfile: string;
  attributes: string[];
  copyExamples: { context: string; text: string }[];
}

export function parseVoiceResponse(xml: string): ParsedVoiceProfile {
  const voiceProfile = extractTag(xml, 'voice_profile') || '';
  const attributes = extractAllTags(xml, 'attr');
  const examples = extractAllTags(xml, 'example');

  const copyExamples = examples.map((ex) => ({
    context: extractTag(ex, 'context') || '',
    text: extractTag(ex, 'text') || '',
  }));

  return { voiceProfile, attributes, copyExamples };
}
