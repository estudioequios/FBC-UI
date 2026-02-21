export type UserPlan = 'free' | 'pro';

export type BrandStatus = 'draft' | 'complete';

export type ExportFormat = 'pdf_watermarked' | 'pdf_clean' | 'docx' | 'assets_zip';

export type ExportStatus = 'pending' | 'processing' | 'complete' | 'error';

export type SubscriptionStatus = 'active' | 'canceled' | 'past_due' | 'trialing';

export type StylePreset = 'minimal' | 'bold' | 'playful' | 'corporate' | 'tech';

export type VoiceProfile = 'direct' | 'inspirational' | 'technical' | 'friendly' | 'bold';

export type LogoShape = 'circle' | 'square' | 'hex';

/** Industry options for the brief step dropdown */
export const INDUSTRIES = [
  'SaaS / Software',
  'Fintech',
  'Healthtech',
  'Edtech',
  'E-commerce',
  'Marketplace',
  'AI / Machine Learning',
  'Cybersecurity',
  'Blockchain / Web3',
  'IoT / Hardware',
  'Media / Entertainment',
  'Travel / Hospitality',
  'Food / Beverage',
  'Real Estate / Proptech',
  'Logistics / Supply Chain',
  'Clean Energy / Sustainability',
  'Fashion / Beauty',
  'Sports / Fitness',
  'Legal / Compliance',
  'Other',
] as const;

export type Industry = (typeof INDUSTRIES)[number];
