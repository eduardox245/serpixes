import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Award,
  BarChart3,
  Brain,
  Crown,
  Download,
  ExternalLink,
  Heart,
  Layers,
  RefreshCw,
  ShieldCheck,
  Snowflake,
  Sparkles,
  X,
} from 'lucide-react';
import {
  APPLE_SUBSCRIPTIONS_URL,
  computeAnnualSavingsPercent,
  GOOGLE_PLAY_SUBSCRIPTIONS_URL,
  isRealBillingEnabled,
  MERCADOPAGO_SUBSCRIPTIONS_URL,
  PRO_FEATURES,
  type ProFeatureId,
} from '@/config/proConfig';
import { subscriptionManager } from '@/core/billing';
import {
  fetchStoreOfferings,
  getBillingPlatformMode,
  getFallbackOfferings,
  type StoreOfferingProduct,
} from '@/core/entitlements/revenueCatService';
import { useAuthStore } from '@/core/store/useAuthStore';
import {
  isEntitlementProActive,
  useEntitlementStore,
} from '@/core/store/useEntitlementStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { Mascot } from '@/shared/components/Mascot';
import { useToastStore } from '@/shared/components/useToastStore';
import { soundEngine } from '@/shared/audio/soundEngine';

export type PaywallContext = 'profile' | 'hearts' | 'course' | 'accessory';

interface ProPageViewProps {
  onBack?: () => void;
  context?: PaywallContext;
}

const FEATURE_ICONS: Record<ProFeatureId, typeof Heart> = {
  unlimited_hearts: Heart,
  pro_courses: Layers,
  certificates: Award,
  smart_review: Brain,
  full_offline_download: Download,
  advanced_stats: BarChart3,
  exclusive_byte_items: Crown,
  extra_streak_freezes: Snowflake,
  ai_tutor_byte: Sparkles,
};

function formatDateEs(ms: number | null): string {
  if (!ms) return 'Sin fecha límite';
  return new Date(ms).toLocaleDateString('es-PE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function getManagementPortal(provider: string | undefined): {
  url: string;
  label: string;
} {
  switch (provider) {
    case 'app_store':
      return {
        url: APPLE_SUBSCRIPTIONS_URL,
        label: 'Administrar en App Store',
      };
    case 'mercadopago':
      return {
        url: MERCADOPAGO_SUBSCRIPTIONS_URL,
        label: 'Administrar en Mercado Pago',
      };
    case 'google_play':
    default:
      return {
        url: GOOGLE_PLAY_SUBSCRIPTIONS_URL,
        label: 'Administrar en Google Play',
      };
  }
}

function getStatusBadgeLabel(status: string): string {
  switch (status) {
    case 'trialing':
      return 'Prueba activa';
    case 'grace_period':
      return 'Periodo de gracia';
    case 'canceled':
    case 'cancelled':
      return 'Cancelado (activo)';
    default:
      return 'Activo';
  }
}

/**
 * High-fidelity Serpixes Pro view matching desktop-pro and mobile-pro references.
 * Uses real offerings, real savings calculation, real feature flags and entitlement state.
 */
export function ProPageView({ onBack }: ProPageViewProps) {
  const entitlement = useEntitlementStore();
  const authUser = useAuthStore((s) => s.user);
  const reducedMotion = useSettingsStore((s) => s.reducedMotion);
  const pushToast = useToastStore((s) => s.push);

  const [offerings, setOfferings] = useState<StoreOfferingProduct[]>(() =>
    getFallbackOfferings()
  );
  const [selectedId, setSelectedId] = useState<'pro_anual' | 'pro_mensual'>('pro_anual');
  const [justPurchased, setJustPurchased] = useState(false);

  const platformMode = getBillingPlatformMode();
  const realBilling = isRealBillingEnabled();
  const isPro = isEntitlementProActive(entitlement);
  const isMobilePlatform =
    platformMode === 'android_live' ||
    platformMode === 'ios_live' ||
    platformMode === 'android_test' ||
    platformMode === 'ios_test';
  const isWindowsPlatform =
    platformMode === 'windows_live' || platformMode === 'windows_test';
  const managementPortal = getManagementPortal(entitlement.provider);

  useEffect(() => {
    void fetchStoreOfferings(authUser?.uid ?? null).then(setOfferings);
  }, [authUser?.uid]);

  const annual = offerings.find((p) => p.id === 'pro_anual') ?? offerings[0];
  const monthly = offerings.find((p) => p.id === 'pro_mensual') ?? offerings[1];
  const savingsPct =
    monthly && annual
      ? computeAnnualSavingsPercent(monthly.priceAmount, annual.priceAmount)
      : 0;
  const selectedProduct =
    offerings.find((p) => p.id === selectedId) ?? annual ?? offerings[0];

  // Prioritize the 6 signature benefits from the reference while keeping real copy from PRO_FEATURES
  const orderedIds: ProFeatureId[] = [
    'certificates',
    'smart_review',
    'full_offline_download',
    'advanced_stats',
    'exclusive_byte_items',
    'extra_streak_freezes',
  ];
  const benefits = orderedIds
    .map((id) => PRO_FEATURES[id])
    .filter((f) => f && f.enabled);

  const handlePurchase = async () => {
    if (!selectedProduct) return;
    soundEngine.tap();
    const ok = await entitlement.purchaseProduct(selectedProduct);
    if (ok) {
      setJustPurchased(true);
      if (!reducedMotion) {
        try {
          void confetti({
            particleCount: 85,
            spread: 80,
            origin: { y: 0.55 },
            colors: ['#F3B93B', '#1FD2B2', '#7C5CFF', '#FF8A3D'],
          });
        } catch {
          // Ignore confetti in headless test environments
        }
      }
      pushToast('¡Bienvenido a Serpixes Pro!', 'success');
      return;
    }

    const latest = useEntitlementStore.getState();
    if (latest.purchaseStatus === 'pending_verification' && latest.statusMessage) {
      pushToast(latest.statusMessage, 'info');
      void subscriptionManager.refreshEntitlement();
    } else if (latest.purchaseStatus === 'cancelled' && latest.statusMessage) {
      pushToast(latest.statusMessage, 'info');
    } else if (latest.error) {
      pushToast(latest.error, 'error');
    }
  };

  const handleRestore = async () => {
    soundEngine.tap();
    const ok = await entitlement.restorePurchases();
    if (ok) {
      void subscriptionManager.refreshEntitlement();
      pushToast('Verificando tus compras restauradas con el servidor...', 'info');
    } else {
      const latest = useEntitlementStore.getState();
      pushToast(
        latest.error ?? latest.statusMessage ?? 'No se encontraron compras previas activas.',
        latest.error ? 'error' : 'info'
      );
    }
  };

  const handleRefreshCloud = async () => {
    soundEngine.tap();
    const doc = await subscriptionManager.refreshEntitlement();
    if (doc && doc.plan === 'pro') {
      pushToast('¡Tu suscripción Serpixes Pro está activa!', 'success');
    } else {
      pushToast('Estado de suscripción actualizado.', 'info');
    }
  };

  return (
    <div className="space-y-6">
      {/* Mobile Header Bar (mobile-pro) */}
      <div className="lg:hidden flex items-center justify-between py-1 border-b border-[var(--border-subtle)] pb-3">
        <button
          type="button"
          onClick={() => {
            soundEngine.tap();
            onBack?.();
          }}
          aria-label="Volver"
          className="w-10 h-10 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="inline-flex items-center gap-1.5 font-display font-black tracking-wide text-[#F3B93B]">
          <span>SERPIXES PRO</span>
          <Crown className="w-4 h-4 fill-current" aria-hidden="true" />
        </div>
        <button
          type="button"
          onClick={() => {
            soundEngine.tap();
            onBack?.();
          }}
          aria-label="Cerrar"
          className="w-10 h-10 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Desktop Top Hero Banner (desktop-pro exact) */}
      <header className="hidden lg:block rounded-[22px] bg-[#111A2E] border border-[#283B5E] px-6 py-5 text-center shadow-[var(--shadow-sm)]">
        <div className="inline-flex items-center justify-center gap-3">
          <Sparkles className="w-5 h-5 text-[#F3B93B]" aria-hidden="true" />
          <Crown className="w-7 h-7 text-[#F3B93B] fill-current" aria-hidden="true" />
          <h1 className="font-display text-3xl font-black tracking-wider uppercase text-[#F3B93B]">
            SERPIXES PRO
          </h1>
          <Sparkles className="w-5 h-5 text-[#F3B93B]" aria-hidden="true" />
        </div>
        <p className="text-sm font-semibold text-[#94A6C9] mt-1">
          Desbloquea el superpoder de programar sin límites
        </p>
      </header>

      {/* Main Hero Row: Left Byte Pro with Golden Crown | Right Plan Selector Card */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Byte Pro Protagonist with Crown */}
        <div className="lg:col-span-5 flex flex-col items-center text-center space-y-3">
          <span className="lg:hidden inline-block px-3 py-1 rounded-full bg-[#F3B93B] text-[#1A1205] text-[10px] font-black uppercase tracking-wider">
            ACCESO ILIMITADO
          </span>

          <div className="relative flex items-center justify-center py-2">
            <div
              aria-hidden="true"
              className="absolute w-48 h-48 rounded-full bg-[#F3B93B]/20 blur-3xl"
            />
            <motion.div
              aria-hidden="true"
              animate={reducedMotion ? undefined : { y: [0, -6, 0], rotate: [-5, 5, -5] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-1 z-20 w-12 h-12 rounded-full bg-gradient-to-b from-[#FFE074] to-[#F3B93B] border-4 border-[#090E1A] shadow-[0_6px_20px_rgba(243,185,59,0.5)] flex items-center justify-center text-[#1A1205]"
            >
              <Crown className="w-6 h-6 fill-current" />
            </motion.div>
            <Mascot
              mood={justPurchased || isPro ? 'completa_unidad' : 'happy'}
              size={200}
              followCursor
            />
          </div>

          <div className="lg:hidden space-y-1">
            <h1 className="font-display text-2xl font-black text-white">
              ¡Sube de nivel con Serpixes Pro!
            </h1>
            <p className="text-xs font-semibold text-[#94A6C9] max-w-xs mx-auto">
              Desbloquea certificados, práctica inteligente y aprendizaje sin límites
            </p>
          </div>
        </div>

        {/* Golden Plan Selector Card (desktop-pro & mobile-pro) */}
        <div className="lg:col-span-7">
          {isPro ? (
            <div className="rounded-[24px] bg-[#2A2112] border border-[#F3B93B]/50 p-6 space-y-4 shadow-[0_12px_32px_rgba(243,185,59,0.14)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-[#F3B93B]">
                    Suscripción activa
                  </span>
                  <h2 className="font-display text-2xl font-black text-white mt-0.5">
                    {entitlement.activeProductId === 'pro_anual'
                      ? 'Plan Anual Pro'
                      : 'Plan Mensual Pro'}
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#1FD2B2] text-[#06211C] text-xs font-black">
                  {getStatusBadgeLabel(entitlement.status)}
                </span>
              </div>

              <p className="text-sm text-[#DCE6F7]">
                {entitlement.willRenew ? 'Próxima renovación: ' : 'Disponible hasta: '}
                <strong>{formatDateEs(entitlement.expiresAt)}</strong>
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={managementPortal.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[14px] bg-[#111A2E] border border-[#283B5E] text-xs font-extrabold text-white hover:border-[#F3B93B]"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>{managementPortal.label}</span>
                </a>
                {!realBilling && entitlement.mode === 'test' && (
                  <button
                    type="button"
                    onClick={() => entitlement.resetToFree()}
                    className="px-4 py-2.5 rounded-[14px] bg-[#192642] border border-[#283B5E] text-xs font-extrabold text-[#94A6C9] hover:text-white cursor-pointer"
                  >
                    Cambiar a Gratis (Modo Prueba)
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="relative rounded-[24px] bg-[#2A2112] border border-[#F3B93B]/45 p-5 sm:p-6 space-y-5 shadow-[0_14px_36px_rgba(243,185,59,0.14)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-xl font-black text-[#F3B93B]">
                  Elige tu Plan Pro
                </h2>
                {savingsPct > 0 && (
                  <span className="px-3 py-1 rounded-full bg-[#F3B93B] text-[#1A1205] text-[11px] font-black uppercase tracking-wide">
                    ¡RECOMENDADO! {savingsPct}% DESCUENTO
                  </span>
                )}
              </div>

              {/* Annual vs Monthly Toggle Cards (real prices from offerings) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-stretch">
                {[annual, monthly].filter(Boolean).map((prod) => {
                  const isSel = selectedProduct?.id === prod.id;
                  const isAnnual = prod.id === 'pro_anual';
                  return (
                    <button
                      key={prod.id}
                      type="button"
                      onClick={() => {
                        soundEngine.tap();
                        setSelectedId(prod.id);
                      }}
                      className={[
                        'rounded-[16px] p-4 text-left border-2 transition-all cursor-pointer',
                        isSel
                          ? 'bg-[#362A16] border-[#F3B93B] text-white shadow-[0_0_20px_rgba(243,185,59,0.2)]'
                          : 'bg-[#111A2E] border-[#283B5E] text-[#94A6C9] hover:border-[#F3B93B]/50',
                      ].join(' ')}
                    >
                      <p className="text-xs font-extrabold uppercase tracking-wide text-[#F3B93B]">
                        {isAnnual ? 'Anual' : 'Mensual'}
                      </p>
                      <p className="font-display text-2xl font-black text-white mt-0.5">
                        {prod.priceString}{' '}
                        <span className="text-xs font-semibold text-[#94A6C9]">
                          / {prod.periodLabel}
                        </span>
                      </p>
                      <p className="text-[11px] font-semibold text-[#94A6C9] mt-1">
                        {prod.freeTrialDays > 0
                          ? `Incluye ${prod.freeTrialDays} días gratis`
                          : 'Facturación mensual flexible'}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Feedback / Pending Verification / Error Banner */}
              {entitlement.purchaseStatus === 'pending_verification' &&
                entitlement.statusMessage && (
                  <div
                    role="status"
                    className="p-3.5 rounded-[14px] bg-[#111A2E] border border-[#1FD2B2]/45 text-xs text-[#DCE6F7] flex items-center justify-between gap-3"
                  >
                    <span>{entitlement.statusMessage}</span>
                    <button
                      type="button"
                      onClick={() => void handleRefreshCloud()}
                      className="shrink-0 px-3 py-1.5 rounded-[10px] bg-[#192642] text-[#1FD2B2] font-extrabold hover:brightness-110 cursor-pointer"
                    >
                      Verificar
                    </button>
                  </div>
                )}

              {entitlement.error && (
                <div
                  role="alert"
                  className="p-3.5 rounded-[14px] bg-[#2D1420] border border-[#FF5A6E]/50 text-xs text-[#FFD6DC] flex items-center justify-between gap-3"
                >
                  <span>{entitlement.error}</span>
                  <button
                    type="button"
                    onClick={() => entitlement.clearPurchaseFeedback()}
                    className="shrink-0 font-extrabold text-white/80 hover:text-white cursor-pointer"
                  >
                    Cerrar
                  </button>
                </div>
              )}

              {/* CTA Area (Multiplatform: Android, iOS, Windows) */}
              <div className="space-y-3">
                {realBilling && !authUser && (
                  <div className="p-3 rounded-[14px] bg-[#111A2E] border border-[#283B5E] text-xs text-[#C7D4EC]">
                    Inicia sesión con tu cuenta de Google en <strong>Perfil</strong> para vincular tu suscripción Serpixes Pro en Windows, Android e iOS.
                  </div>
                )}

                <button
                  type="button"
                  disabled={entitlement.busy || (realBilling && !authUser)}
                  onClick={() => void handlePurchase()}
                  className="w-full py-4 px-5 rounded-[16px] bg-[#F3B93B] hover:brightness-105 border-b-[4px] border-[#BD8511] active:translate-y-[2px] active:border-b-[2px] text-[#1A1205] font-display font-black text-base shadow-[0_10px_24px_rgba(243,185,59,0.28)] transition-all cursor-pointer disabled:opacity-60"
                >
                  {entitlement.busy
                    ? 'Procesando...'
                    : isWindowsPlatform && realBilling
                    ? `Suscribirse con Mercado Pago · ${selectedProduct?.priceString ?? ''}`
                    : selectedProduct?.freeTrialDays
                    ? `Prueba ${selectedProduct.freeTrialDays} Días Gratis`
                    : `Suscribirse a Pro · ${selectedProduct?.priceString ?? ''}`}
                </button>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-[#C7D4EC] px-1">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#1FD2B2]" />
                    Cancela cuando quieras · Sincronizado en todos tus dispositivos
                  </span>
                  {isMobilePlatform ? (
                    <button
                      type="button"
                      disabled={entitlement.busy}
                      onClick={() => void handleRestore()}
                      className="inline-flex items-center gap-1 font-bold text-[#F3B93B] hover:underline cursor-pointer disabled:opacity-50"
                    >
                      <RefreshCw className="w-3 h-3" />
                      Restaurar compras
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={entitlement.busy}
                      onClick={() => void handleRefreshCloud()}
                      className="inline-flex items-center gap-1 font-bold text-[#F3B93B] hover:underline cursor-pointer disabled:opacity-50"
                    >
                      <RefreshCw className="w-3 h-3" />
                      Actualizar estado
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6 BENEFITS GRID (3x2 Desktop, 2x3 Mobile — exact to desktop-pro & mobile-pro) */}
      <section aria-label="Beneficios de Serpixes Pro">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5">
          {benefits.map((feat, idx) => {
            const Icon = FEATURE_ICONS[feat.id];
            return (
              <motion.div
                key={feat.id}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
                className="rounded-[18px] bg-[#111A2E] border border-[#283B5E] p-4 flex flex-col sm:flex-row items-start gap-3"
              >
                <div className="w-10 h-10 rounded-[12px] bg-[#2A2112] border border-[#F3B93B]/35 text-[#F3B93B] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-xs sm:text-sm font-extrabold text-[#EEF4FF] leading-snug">
                    {feat.title}
                  </p>
                  <p className="text-[11px] font-medium text-[#94A6C9] mt-0.5 leading-snug">
                    {feat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* BOTTOM COMPARISON BAR: PLAN GRATIS vs PLAN SERPIXES PRO */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-[18px] bg-[#111A2E] border border-[#283B5E] p-4 space-y-1">
          <p className="font-display text-xs font-black uppercase tracking-wider text-[#94A6C9]">
            PLAN GRATIS
          </p>
          <p className="text-xs font-semibold text-[#EEF4FF]/85 leading-relaxed">
            Cursos esenciales completos · Rachas y XP · Vidas limitadas · Estadísticas básicas · Sin anuncios
          </p>
        </div>
        <div className="rounded-[18px] bg-[#2A2112] border border-[#F3B93B]/45 p-4 space-y-1">
          <p className="font-display text-xs font-black uppercase tracking-wider text-[#F3B93B]">
            PLAN SERPIXES PRO
          </p>
          <p className="text-xs font-semibold text-[#EEF4FF] leading-relaxed">
            Aprendizaje ilimitado · Certificados oficiales · Repaso inteligente · Descarga sin conexión · Trajes exclusivos e insignia dorada
          </p>
        </div>
      </section>
    </div>
  );
}
