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

/** AI */
export interface TaglineOption {
  tagline: string;
  rationale: string;
  tone: 'emotional' | 'aspirational' | 'functional' | 'bold';
}

export interface TaglinesResponse {
  taglines: TaglineOption[];
}

export interface VoiceGenerateBody {
  quizAnswers: string[];
}

export interface VoiceResponse {
  voiceProfile: string;
  attributes: string[];
  copyExamples: {
    context: string;
    text: string;
  }[];
}

/** Colors */
export interface GenerateColorsBody {
  primaryHex: string;
}

/** Logo */
export interface GenerateLogoBody {
  shape: 'circle' | 'square' | 'hex';
  fontWeight: string;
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
