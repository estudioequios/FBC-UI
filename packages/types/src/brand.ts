export type UserPlan = 'free' | 'pro';

export type BrandStatus = 'draft' | 'complete';

export type ExportFormat = 'pdf_watermarked' | 'pdf_clean' | 'docx' | 'assets_zip';

export type ExportStatus = 'pending' | 'processing' | 'complete' | 'error';

export type SubscriptionStatus = 'active' | 'canceled' | 'past_due' | 'trialing';

export type StylePreset = 'minimal' | 'bold' | 'playful' | 'corporate' | 'tech';

export type VoiceProfile = 'direct' | 'inspirational' | 'technical' | 'friendly' | 'bold';

export type LogoShape = 'circle' | 'square' | 'hex';

/** Voice slider axes — each value ranges from 0 to 100 */
export interface VoiceAxes {
  formalCercano: number;       // 0 = Formal, 100 = Cercano
  racionalEmocional: number;   // 0 = Racional, 100 = Emocional
  conservadorAudaz: number;    // 0 = Conservador, 100 = Audaz
  tecnicoSimple: number;       // 0 = Tecnico, 100 = Simple
}

/** Color usage proportions (percentages, should sum to 100) */
export interface ColorProportions {
  primary: number;
  secondary: number;
  accent: number;
  neutral: number;
  background: number;
}

/** Logo variant types for the 5 automatic variants */
export type LogoVariant =
  | 'principal'     // logo completo a color
  | 'isotipo'       // solo el ícono
  | 'monochrome'    // logo full negro sobre blanco
  | 'social-media'  // isotipo sobre fondo
  | 'dark-bg';      // logo blanco sobre fondo oscuro

/** Strategic approach for tagline generation */
export type TaglineApproach =
  | 'impact'
  | 'trust'
  | 'innovation'
  | 'community'
  | 'results'
  | 'purpose';

/** Guideline rule classification */
export type GuidelineClassification = 'critica' | 'recomendacion' | 'ajustable';

/** Brand book export sections */
export type BrandBookSection =
  | 'fundamentos'
  | 'personalidad-voz'
  | 'identidad-visual'
  | 'sistema-color'
  | 'sistema-tipografico'
  | 'aplicaciones'
  | 'reglas-finales';

/** Industry categories for grouped display */
export interface IndustryCategory {
  label: string;
  industries: string[];
}

/** Industry options grouped by category */
export const INDUSTRY_CATEGORIES: IndustryCategory[] = [
  {
    label: 'Tecnologia',
    industries: [
      'SaaS / Software',
      'AI / Machine Learning',
      'Cybersecurity',
      'Blockchain / Web3',
      'IoT / Hardware',
      'Cloud / Infraestructura',
      'Desarrollo de Apps',
      'Big Data / Analytics',
      'Robotica / Automatizacion',
      'Realidad Virtual / AR',
    ],
  },
  {
    label: 'Finanzas y Negocios',
    industries: [
      'Fintech',
      'Banca / Seguros',
      'Contabilidad / Auditoria',
      'Inversiones / Trading',
      'Consulting / Asesoria',
      'Legal / Compliance',
      'Recursos Humanos',
    ],
  },
  {
    label: 'Comercio y Consumo',
    industries: [
      'E-commerce',
      'Marketplace',
      'Retail / Tienda Fisica',
      'Food / Bebidas',
      'Fashion / Beauty',
      'Lujo / Premium',
      'Productos para el Hogar',
    ],
  },
  {
    label: 'Salud y Bienestar',
    industries: [
      'Healthtech',
      'Farmaceutica',
      'Bienestar / Wellness',
      'Fitness / Deportes',
      'Nutricion',
      'Salud Mental',
    ],
  },
  {
    label: 'Educacion y Cultura',
    industries: [
      'Edtech',
      'Educacion Superior',
      'Formacion Profesional',
      'Media / Entretenimiento',
      'Editorial / Contenido',
      'Gaming / Videojuegos',
      'Arte / Cultura',
    ],
  },
  {
    label: 'Servicios y Logistica',
    industries: [
      'Logistics / Supply Chain',
      'Travel / Hospitality',
      'Real Estate / Proptech',
      'Transporte / Movilidad',
      'Delivery / Ultima Milla',
      'Servicios Profesionales',
    ],
  },
  {
    label: 'Industria y Sostenibilidad',
    industries: [
      'Clean Energy / Sostenibilidad',
      'Agricultura / Agtech',
      'Manufactura / Industria',
      'Construccion / Arquitectura',
      'Mineria / Recursos Naturales',
    ],
  },
  {
    label: 'Impacto Social',
    industries: [
      'ONG / Non-Profit',
      'Gobierno / GovTech',
      'Social Enterprise',
      'Comunidad / Redes',
    ],
  },
  {
    label: 'Otros',
    industries: [
      'Startup (sin industria definida)',
      'Marca Personal',
      'Freelance / Independiente',
      'Otro',
    ],
  },
];

/** Flat industry list for backward compatibility and validation */
export const INDUSTRIES = INDUSTRY_CATEGORIES.flatMap((cat) => cat.industries);

export type Industry = (typeof INDUSTRIES)[number];
