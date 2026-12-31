/**
 * Arquitectura de planes y monetización ("Pase Serpixes Pro").
 *
 * - Canal "personal" (por defecto): APK personal gratuito, todo desbloqueado sin cobros.
 * - Canal "galaxy_store": APK para Samsung Galaxy Store con suscripciones Mensual y Anual
 *   mediante Samsung IAP (los 9 cursos base son gratis; los 15 avanzados y vidas infinitas
 *   se desbloquean con el Pase Serpixes Pro).
 */

export type StoreChannel = 'personal' | 'amazon_appstore' | 'galaxy_store';
export type PlanTier = 'free' | 'pro';
export type SubscriptionSku = 'serpixes_pro_monthly_v1' | 'serpixes_pro_annual_v1';

export type PremiumFeature =
  | 'unlimited_hearts'
  | 'unlimited_mistakes_review'
  | 'course_certificates'
  | 'cheat_sheet_full'
  | 'daily_challenge_bonus'
  | 'custom_byte_cosmetics';

export const STORE_CHANNEL: StoreChannel =
  process.env.EXPO_PUBLIC_STORE_CHANNEL === 'amazon_appstore'
    ? 'amazon_appstore'
    : process.env.EXPO_PUBLIC_STORE_CHANNEL === 'galaxy_store'
      ? 'galaxy_store'
      : 'personal';

export const STORE_DISPLAY_NAME =
  STORE_CHANNEL === 'amazon_appstore'
    ? 'Amazon Appstore'
    : STORE_CHANNEL === 'galaxy_store'
      ? 'Samsung Galaxy Store'
      : 'Edición Personal Gratuita';

export const MONETIZATION_ENABLED = STORE_CHANNEL !== 'personal';
export const IAP_SANDBOX_MODE = process.env.EXPO_PUBLIC_IAP_SANDBOX === 'true';

export interface SubscriptionPlanOption {
  sku: SubscriptionSku;
  title: string;
  priceLabel: string;
  periodLabel: string;
  badge?: string;
  subline: string;
  highlighted?: boolean;
}

export const SUBSCRIPTION_PLANS: SubscriptionPlanOption[] = [
  {
    sku: 'serpixes_pro_annual_v1',
    title: 'Plan Anual',
    priceLabel: '$19.99',
    periodLabel: '/ año',
    badge: 'AHORRA 44 %',
    subline: 'Equivale a $1.66 al mes · Cancela cuando quieras desde tu cuenta',
    highlighted: true,
  },
  {
    sku: 'serpixes_pro_monthly_v1',
    title: 'Plan Mensual',
    priceLabel: '$2.99',
    periodLabel: '/ mes',
    subline: 'Renovación mensual flexible · Cancela en cualquier momento',
    highlighted: false,
  },
];

export const PRO_COURSE_IDS = new Set<string>([
  'typescript',
  'react',
  'node-express',
  'apis-rest',
  'auth-seguridad',
  'sql',
  'modelado-bd',
  'nosql',
  'consumir-apis-ia',
  'java',
  'csharp',
  'cpp',
  'php',
  'go',
  'kotlin',
]);

export function isProCourse(courseId: string): boolean {
  return PRO_COURSE_IDS.has(courseId);
}

export function isCourseLockedForUser(courseId: string, hasActivePro: boolean): boolean {
  if (!MONETIZATION_ENABLED) return false;
  if (hasActivePro) return false;
  return isProCourse(courseId);
}

export const PRO_PASS_BENEFITS: Array<{
  id: PremiumFeature;
  title: string;
  desc: string;
}> = [
  {
    id: 'unlimited_hearts',
    title: 'Vidas infinitas sin interrupciones',
    desc: 'Equivócate y aprende a tu ritmo sin perder corazones en las lecciones.',
  },
  {
    id: 'unlimited_mistakes_review',
    title: '15 cursos avanzados desbloqueados',
    desc: 'Acceso total a React, TypeScript, Node, SQL, NoSQL, Java, C#, C++, Go, Kotlin y más.',
  },
  {
    id: 'course_certificates',
    title: 'Diplomas oficiales de cursos y Rutas',
    desc: 'Certificados compartibles al completar los 24 cursos y las 3 Rutas de Carrera.',
  },
  {
    id: 'cheat_sheet_full',
    title: 'Guía rápida y glosario offline completos',
    desc: 'Consulta instantánea de ejemplos de código y definiciones sin internet.',
  },
  {
    id: 'daily_challenge_bonus',
    title: 'Doble recompensa en Reto del Día',
    desc: 'Gana más XP y gemas en el desafío diario de 2 minutos.',
  },
  {
    id: 'custom_byte_cosmetics',
    title: 'Auras y accesorios exclusivos',
    desc: 'Acceso anticipado a nuevos estilos para el Vestidor de Byte.',
  },
];

export function hasFeatureAccess(
  _feature: PremiumFeature,
  plan: PlanTier = 'free'
): boolean {
  if (!MONETIZATION_ENABLED) return true;
  return plan === 'pro';
}
