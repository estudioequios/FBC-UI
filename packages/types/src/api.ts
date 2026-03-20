import type { VoiceAxes, TaglineApproach } from './brand';

/** Standard API error response */
export interface ApiError {
  error: string;
  code: string;
  statusCode: number;
}

/** Auth */
export interface AuthRegisterBody {
  email: string;
  password: string;
  name: string;
}

export interface AuthLoginBody {
  email: string;
  password: string;
}

export interface AuthSession {
  access_token: string;
  refresh_token: string;
}

export interface AuthResponse {
  user: {
    id: string;
    email: string;
    name: string | null;
    plan: 'free' | 'pro';
  };
  session: AuthSession;
}

/** Brands */
export interface CreateBrandBody {
  name: string;
  industry: string;
}

export interface BrandResponse {
  id: string;
  name: string;
  status: 'draft' | 'complete';
  currentStep: string;
  createdAt: string;
  updatedAt: string;
}

/** Steps */
export interface UpdateStepBody {
  data: Record<string, unknown>;
  completed: boolean;
}

/** AI — Taglines */
export interface TaglineOption {
  tagline: string;
  rationale: string;
  tone: 'emotional' | 'aspirational' | 'functional' | 'bold';
  approach?: TaglineApproach;
}

export interface TaglinesGenerateBody {
  approach?: TaglineApproach;
}

export interface TaglinesResponse {
  taglines: TaglineOption[];
}

/** AI — Voice (v1.1: axes-based) */
export interface VoiceGenerateBody {
  axes: VoiceAxes;
  /** @deprecated Use axes. Kept for backward compat. */
  quizAnswers?: string[];
}

export interface VoiceResponse {
  voiceProfile: string;
  attributes: string[];
  copyExamples: {
    context: string;
    text: string;
  }[];
  statusBars?: {
    energia: number;
    emocionalidad: number;
    racionalidad: number;
  };
}

/** AI — Coherence Check */
export interface CoherenceCheckBody {
  brandId: string;
}

export interface CoherenceCheckResponse {
  overallScore: number;        // 0-100
  dimensions: {
    colorStyle: number;        // color + style alignment
    voicePersonality: number;  // voice + personality alignment
    typographyIndustry: number; // typography + industry alignment
  };
  insights: string[];
  grade: 'A+' | 'A' | 'B' | 'C' | 'D';
}

/** AI — Brand Summary */
export interface BrandSummaryBody {
  brandId: string;
}

export interface BrandSummaryResponse {
  summary: string;
  suggestedUsages: string[];
}

/** AI — Style Suggestions */
export interface StyleSuggestionsBody {
  industry: string;
  personality: string[];
  propuestaDeValor?: string;
}

export interface StyleSuggestionsResponse {
  rankings: {
    preset: 'minimal' | 'bold' | 'playful' | 'corporate' | 'tech';
    score: number;
    reason: string;
  }[];
}

/** Colors */
export interface GenerateColorsBody {
  primaryHex: string;
  harmony?: 'analogous' | 'complementary' | 'triadic' | 'split-complementary' | 'default';
}

export interface ExtractColorsBody {
  imageUrl: string;
}

export interface ExtractColorsResponse {
  colors: string[];  // 5-6 dominant hex colors
}

/** Logo */
export interface GenerateLogoBody {
  shape: 'circle' | 'square' | 'hex';
  fontWeight: string;
}

export interface LogoUploadBody {
  brandId: string;
}

export interface LogoCoherenceResponse {
  coherenceScore: number;
  suggestions: string[];
}

/** Exports */
export interface CreateExportBody {
  format: 'pdf_watermarked' | 'pdf_clean' | 'docx' | 'assets_zip';
}

export interface ExportResponse {
  exportId: string;
  jobId: string;
}

export interface ExportStatusResponse {
  id: string;
  status: 'pending' | 'processing' | 'complete' | 'error';
  signedUrl?: string;
  errorMsg?: string;
}

/** Billing */
export interface CheckoutBody {
  priceId: string;
  successUrl: string;
  cancelUrl: string;
}

export interface CheckoutResponse {
  url: string;
}
