export type ProFeatureId =
  | 'unlimited_hearts'
  | 'pro_courses'
  | 'certificates'
  | 'smart_review'
  | 'full_offline_download'
  | 'advanced_stats'
  | 'exclusive_byte_items'
  | 'extra_streak_freezes'
  | 'ai_tutor_byte';

export interface ProFeatureConfig {
  id: ProFeatureId;
  title: string;
  description: string;
  /** False keeps the feature prepared in architecture without exposing it yet. */
  enabled: boolean;
}

export interface ProProductConfig {
  id: 'pro_mensual' | 'pro_anual';
  title: string;
  periodLabel: string;
  /** Fallback test-mode prices in PEN (soles). Live mode always reads real store prices. */
  fallbackPriceAmount: number;
  fallbackCurrencySymbol: string;
  freeTrialDays: number;
}

export const PRO_ENTITLEMENT_ID = 'pro';

/** 72 hours offline grace period for cached Pro entitlements. */
export const OFFLINE_GRACE_PERIOD_MS = 72 * 60 * 60 * 1000;

export const GOOGLE_PLAY_SUBSCRIPTIONS_URL =
  'https://play.google.com/store/account/subscriptions?package=com.serpixes.app';

export const APPLE_SUBSCRIPTIONS_URL =
  'https://apps.apple.com/account/subscriptions';

export const MERCADOPAGO_SUBSCRIPTIONS_URL =
  'https://www.mercadopago.com.pe/subscriptions';

export const PRO_PRODUCTS: Record<'pro_mensual' | 'pro_anual', ProProductConfig> = {
  pro_mensual: {
    id: 'pro_mensual',
    title: 'Plan Mensual',
    periodLabel: 'al mes',
    fallbackPriceAmount: 14.9,
    fallbackCurrencySymbol: 'S/',
    freeTrialDays: 0,
  },
  pro_anual: {
    id: 'pro_anual',
    title: 'Plan Anual',
    periodLabel: 'al año',
    fallbackPriceAmount: 119.0,
    fallbackCurrencySymbol: 'S/',
    freeTrialDays: 7,
  },
};

export const PRO_FEATURES: Record<ProFeatureId, ProFeatureConfig> = {
  unlimited_hearts: {
    id: 'unlimited_hearts',
    title: 'Vidas ilimitadas',
    description: 'Practica sin pausas aunque te equivoques al experimentar.',
    enabled: true,
  },
  pro_courses: {
    id: 'pro_courses',
    title: 'Cursos y proyectos avanzados',
    description: 'Acceso completo a proyectos guiados y rutas especializadas.',
    enabled: true,
  },
  certificates: {
    id: 'certificates',
    title: 'Certificados descargables',
    description: 'Descarga tu constancia personalizada al completar cada curso.',
    enabled: true,
  },
  smart_review: {
    id: 'smart_review',
    title: 'Repaso inteligente',
    description: 'Sesiones armadas automáticamente con tus errores recientes.',
    enabled: true,
  },
  full_offline_download: {
    id: 'full_offline_download',
    title: 'Descarga completa sin conexión',
    description: 'Estudia todos los cursos incluso en viajes o modo avión.',
    enabled: true,
  },
  advanced_stats: {
    id: 'advanced_stats',
    title: 'Estadísticas avanzadas',
    description: 'Mira tu precisión por tema, ritmo semanal y evolución real.',
    enabled: true,
  },
  exclusive_byte_items: {
    id: 'exclusive_byte_items',
    title: 'Trajes y temas exclusivos de Byte',
    description: 'Capa Pro, corona dorada y estilos especiales para tu compañero.',
    enabled: true,
  },
  extra_streak_freezes: {
    id: 'extra_streak_freezes',
    title: 'Congelaciones de racha extra',
    description: 'Protección adicional para los días en que no puedas estudiar.',
    enabled: true,
  },
  ai_tutor_byte: {
    id: 'ai_tutor_byte',
    title: 'Tutor Byte con IA',
    description: 'Preparado para futuras versiones.',
    enabled: false,
  },
};

/**
 * Calculates real annual savings percentage strictly from actual prices (never invented).
 */
export function computeAnnualSavingsPercent(
  monthlyPrice: number,
  annualPrice: number
): number {
  if (monthlyPrice <= 0 || annualPrice <= 0) return 0;
  const fullYear = monthlyPrice * 12;
  if (annualPrice >= fullYear) return 0;
  return Math.round(((fullYear - annualPrice) / fullYear) * 100);
}

export function getRevenueCatAndroidApiKey(): string {
  return String(import.meta.env.VITE_REVENUECAT_ANDROID_API_KEY ?? '').trim();
}

export function getRevenueCatIosApiKey(): string {
  return String(import.meta.env.VITE_REVENUECAT_IOS_API_KEY ?? '').trim();
}

export function getAppCheckSiteKey(): string {
  return String(import.meta.env.VITE_FIREBASE_APPCHECK_SITE_KEY ?? '').trim();
}

export function getFirebaseFunctionsBaseUrl(): string {
  const billingUrl = String(import.meta.env.VITE_BILLING_BACKEND_URL ?? '').trim();
  if (billingUrl) return billingUrl.replace(/\/+$/, '');
  const explicit = String(import.meta.env.VITE_FIREBASE_FUNCTIONS_URL ?? '').trim();
  if (explicit) return explicit.replace(/\/+$/, '');
  const projectId = String(import.meta.env.VITE_FIREBASE_PROJECT_ID ?? '').trim();
  if (!projectId) return '';
  return `https://us-central1-${projectId}.cloudfunctions.net`;
}

export function isRealBillingEnabled(): boolean {
  const flag = String(import.meta.env.VITE_ENABLE_REAL_BILLING ?? 'false')
    .trim()
    .toLowerCase();
  if (flag !== 'true') return false;
  return (
    getRevenueCatAndroidApiKey().length > 0 ||
    getRevenueCatIosApiKey().length > 0 ||
    getFirebaseFunctionsBaseUrl().length > 0
  );
}
