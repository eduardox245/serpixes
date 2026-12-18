import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Award,
  BarChart3,
  Brain,
  Check,
  Crown,
  Download,
  ExternalLink,
  Heart,
  Layers,
  RefreshCw,
  ShieldCheck,
  Snowflake,
  Sparkles,
} from 'lucide-react';
import { BRAND } from '@/config/brand';
import {
  computeAnnualSavingsPercent,
  GOOGLE_PLAY_SUBSCRIPTIONS_URL,
  PRO_FEATURES,
  type ProFeatureId,
} from '@/config/proConfig';
import {
  fetchStoreOfferings,
  getBillingPlatformMode,
  getFallbackOfferings,
  type StoreOfferingProduct,
} from '@/core/entitlements/revenueCatService';
import {
  isEntitlementProActive,
  useEntitlementStore,
} from '@/core/store/useEntitlementStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { Button } from '@/shared/components/Button';
import { Mascot } from '@/shared/components/Mascot';
import { useToastStore } from '@/shared/components/useToastStore';
import { soundEngine } from '@/shared/audio/soundEngine';

export type PaywallContext = 'profile' | 'hearts' | 'course' | 'accessory';

interface ProPaywallModalProps {
  open: boolean;
  onClose: () => void;
  context?: PaywallContext;
}

const CONTEXT_COPY: Record<PaywallContext, { title: string; subtitle: string }> = {
  profile: {
    title: 'Aprende más, llega más lejos',
    subtitle:
      'Desbloquea todo el potencial de Serpixes con vidas ilimitadas, repaso inteligente, certificados y a Byte Pro.',
  },
  hearts: {
    title: 'Sigue practicando sin pausas',
    subtitle:
      'Con Serpixes Pro tienes vidas ilimitadas para equivocarte, experimentar y aprender a tu ritmo.',
  },
  course: {
    title: 'Desbloquea proyectos y cursos Pro',
    subtitle:
      'Tu cuenta gratuita sigue siendo completa; Pro añade rutas avanzadas, repaso inteligente y certificados.',
  },
  accessory: {
    title: 'Trajes y temas exclusivos de Byte',
    subtitle:
      'Equipa la corona dorada, la capa Pro y estilos especiales para tu compañera de aprendizaje.',
  },
};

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

export function ProPaywallModal({
  open,
  onClose,
  context = 'profile',
}: ProPaywallModalProps) {
  const entitlement = useEntitlementStore();
  const reducedMotion = useSettingsStore((s) => s.reducedMotion);
  const pushToast = useToastStore((s) => s.push);

  const [offerings, setOfferings] = useState<StoreOfferingProduct[]>(() =>
    getFallbackOfferings()
  );
  const [selectedId, setSelectedId] = useState<'pro_anual' | 'pro_mensual'>('pro_anual');
  const [justPurchased, setJustPurchased] = useState(false);

  const platformMode = getBillingPlatformMode();
  const isPro = isEntitlementProActive(entitlement);

  useEffect(() => {
    if (!open) {
      setJustPurchased(false);
      return;
    }
    void fetchStoreOfferings().then(setOfferings);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const annual = offerings.find((p) => p.id === 'pro_anual') ?? offerings[0];
  const monthly = offerings.find((p) => p.id === 'pro_mensual') ?? offerings[1];
  const savingsPct =
    monthly && annual
      ? computeAnnualSavingsPercent(monthly.priceAmount, annual.priceAmount)
      : 0;
  const selectedProduct =
    offerings.find((p) => p.id === selectedId) ?? annual ?? offerings[0];

  const activeFeatures = Object.values(PRO_FEATURES).filter((f) => f.enabled);
  const copy = CONTEXT_COPY[context];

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
            colors: ['#FFC93C', '#F2A600', '#7C5CFF', '#FF8A24', '#2ED69E'],
          });
        } catch {
          // Ignore confetti in headless test environments
        }
      }
      pushToast('¡Bienvenido a Serpixes Pro!', 'success');
    }
  };

  const handleRestore = async () => {
    soundEngine.tap();
    const ok = await entitlement.restorePurchases();
    if (ok) {
      pushToast('¡Suscripción Pro restaurada correctamente!', 'success');
    } else {
      pushToast('No se encontraron compras previas activas.', 'info');
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Serpixes Pro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[60] overflow-y-auto bg-[#0B1222] text-white"
        >
          {/* Ambient premium gold & navy glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed -top-32 right-0 w-[440px] h-[440px] rounded-full bg-[#FFC93C]/14 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed bottom-0 -left-24 w-[380px] h-[380px] rounded-full bg-[#2ED69E]/10 blur-[120px]"
          />

          <div className="relative z-10 max-w-[1040px] mx-auto px-4 sm:px-8 pt-[calc(1.25rem+env(safe-area-inset-top,0px))] pb-[calc(3rem+env(safe-area-inset-bottom,0px))] space-y-8">
            {/* Top Bar: Serpixes Brand + Back button */}
            <header className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <img
                  src="./icons/app-icon-small.svg"
                  alt=""
                  width={32}
                  height={32}
                  className="rounded-[9px]"
                  aria-hidden="true"
                />
                <span className="font-display font-black text-lg tracking-tight">
                  {BRAND.appName}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundEngine.tap();
                  onClose();
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#152038] hover:bg-[#1D2C4D] border border-[#2B3E66] text-xs sm:text-sm font-extrabold text-[#C8D6F0] hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Volver</span>
              </button>
            </header>

            {/* HERO SECTION: Serpixes Pro + Byte with Golden Crown */}
            <section className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center py-2">
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="md:col-span-7 space-y-3 text-center md:text-left"
              >
                <div className="inline-flex items-center gap-2.5">
                  <Crown className="w-9 h-9 text-[#FFC93C] fill-[#FFC93C] drop-shadow-[0_0_14px_rgba(255,201,60,0.45)]" aria-hidden="true" />
                  <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight">
                    Serpixes <span className="text-[#FFC93C]">Pro</span>
                  </h1>
                </div>

                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                  {justPurchased || isPro ? '¡Ya eres miembro de Serpixes Pro!' : copy.title}
                </h2>
                <p className="text-sm sm:text-base font-medium text-[#A9B9D8] max-w-xl mx-auto md:mx-0 leading-relaxed">
                  {justPurchased || isPro
                    ? 'Tienes todos los beneficios activos y a Byte Pro con su corona dorada desbloqueados.'
                    : copy.subtitle}
                </p>
              </motion.div>

              <motion.div
                initial={reducedMotion ? false : { opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="md:col-span-5 flex items-center justify-center relative"
              >
                <div className="relative flex items-center justify-center">
                  {/* Golden aura behind Byte */}
                  <div
                    aria-hidden="true"
                    className="absolute w-44 h-44 rounded-full bg-gradient-to-tr from-[#FFC93C]/25 via-[#FF8A24]/15 to-transparent blur-2xl"
                  />
                  {/* Floating Crown Emblem */}
                  <motion.div
                    aria-hidden="true"
                    animate={reducedMotion ? undefined : { y: [0, -6, 0], rotate: [-4, 4, -4] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute -right-2 bottom-8 z-20 w-14 h-14 rounded-full bg-gradient-to-b from-[#FFE066] to-[#F2A600] border-4 border-[#0B1222] shadow-[0_8px_22px_rgba(255,201,60,0.45)] flex items-center justify-center text-[#2A1B00]"
                  >
                    <Crown className="w-7 h-7 fill-current" />
                  </motion.div>
                  <Mascot
                    mood={justPurchased || isPro ? 'completa_unidad' : 'happy'}
                    size={196}
                    followCursor
                  />
                </div>
              </motion.div>
            </section>

            {/* ACTIVE PRO STATUS */}
            {isPro ? (
              <section className="rounded-[24px] bg-gradient-to-br from-[#1C2238] to-[#141B2F] border-2 border-[#FFC93C]/60 p-6 sm:p-8 space-y-5 shadow-[0_12px_36px_rgba(255,201,60,0.12)]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-black uppercase tracking-wider text-[#FFC93C]">
                      Suscripción activa
                    </p>
                    <h3 className="font-display text-2xl font-black mt-0.5">
                      {entitlement.activeProductId === 'pro_anual'
                        ? 'Serpixes Pro Anual'
                        : 'Serpixes Pro Mensual'}
                    </h3>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full text-xs font-black bg-[#2ED69E] text-[#06211A]">
                    {entitlement.status === 'cancelled'
                      ? 'Cancelado (activo hasta fin)'
                      : entitlement.status === 'grace_period'
                      ? 'Periodo de gracia'
                      : 'Activo'}
                  </span>
                </div>

                <p className="text-sm text-[#B8C7E2]">
                  {entitlement.willRenew ? 'Próxima renovación: ' : 'Disponible hasta: '}
                  <strong className="text-white">{formatDateEs(entitlement.expiresAt)}</strong>
                </p>
                {entitlement.mode === 'test' && (
                  <p className="text-xs font-bold text-[#9B82FF]">
                    Modo prueba local activo (sin cobro real).
                  </p>
                )}

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={GOOGLE_PLAY_SUBSCRIPTIONS_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[16px] border border-[#2F436E] bg-[#152038] hover:bg-[#1C2B4A] text-sm font-extrabold text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>Administrar suscripción en Google Play</span>
                  </a>
                  <Button variant="primary" size="md" onClick={onClose}>
                    Seguir aprendiendo
                  </Button>
                </div>
              </section>
            ) : (
              <>
                {/* 6-8 BENEFIT CARDS GRID (3 columns on desktop matching reference) */}
                <section aria-label="Beneficios de Serpixes Pro">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {activeFeatures.slice(0, 6).map((feat, idx) => {
                      const Icon = FEATURE_ICONS[feat.id];
                      return (
                        <motion.div
                          key={feat.id}
                          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.04 }}
                          className="rounded-[20px] bg-[#131F36] border border-[#243456] hover:border-[#FFC93C]/40 p-4 flex items-start gap-3.5 transition-colors"
                        >
                          <div className="w-11 h-11 rounded-[14px] bg-[#FFC93C]/16 border border-[#FFC93C]/30 text-[#FFC93C] flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <div className="min-w-0 space-y-0.5">
                            <p className="font-display text-sm font-extrabold text-white leading-snug">
                              {feat.title}
                            </p>
                            <p className="text-xs font-medium text-[#9DB0D4] leading-snug">
                              {feat.description}
                            </p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </section>

                {/* SIDE-BY-SIDE COMPARISON: GRATIS vs PRO (Reference Image 3 exact layout) */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch pt-2">
                  {/* LEFT CARD: GRATIS */}
                  <div className="rounded-[26px] bg-[#121D34] border border-[#243456] p-6 sm:p-7 flex flex-col justify-between space-y-6">
                    <div className="space-y-5">
                      <div className="text-center space-y-1">
                        <h3 className="font-display text-2xl font-black text-white">Gratis</h3>
                        <p className="text-sm font-semibold text-[#98ABC9]">
                          Aprende lo esencial
                        </p>
                      </div>

                      <ul className="space-y-3 text-sm font-semibold text-[#D6E2F5]">
                        {[
                          'Cursos esenciales completos',
                          'Rachas, XP y logros diarios',
                          'Sin anuncios ni rastreadores',
                          'Progreso guardado en tu dispositivo',
                        ].map((item) => (
                          <li key={item} className="flex items-center gap-3">
                            <Check className="w-5 h-5 text-[#2ED69E] shrink-0 stroke-[2.8]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2">
                      <div className="w-full py-3.5 px-4 rounded-[16px] bg-[#1C2A47] border border-[#2C3E66] text-center text-sm font-extrabold text-[#9DB0D4]">
                        Tu plan actual
                      </div>
                    </div>
                  </div>

                  {/* RIGHT CARD: PRO (GOLDEN HIGHLIGHTED) */}
                  <div className="relative rounded-[26px] bg-gradient-to-b from-[#232136] via-[#191F36] to-[#141B30] border-2 border-[#FFC93C] p-6 sm:p-7 flex flex-col justify-between space-y-6 shadow-[0_14px_40px_rgba(255,201,60,0.16)]">
                    {/* Floating "Más popular" golden badge */}
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#FFC93C] text-[#231700] text-xs font-black uppercase tracking-wider shadow-md whitespace-nowrap">
                      Más popular
                    </span>

                    <div className="space-y-5">
                      <div className="text-center space-y-1 pt-1">
                        <h3 className="font-display text-2xl font-black text-[#FFC93C]">Pro</h3>
                        <p className="text-sm font-semibold text-[#D9E2F5]">
                          Aprende sin límites
                        </p>
                      </div>

                      <ul className="space-y-3 text-sm font-semibold text-white">
                        {[
                          'Todo lo incluido en Gratis',
                          'Vidas ilimitadas para aprender sin pausas',
                          'Repaso inteligente y certificados descargables',
                          'Trajes exclusivos de Byte y congelaciones extra',
                        ].map((item) => (
                          <li key={item} className="flex items-center gap-3">
                            <Check className="w-5 h-5 text-[#FFC93C] shrink-0 stroke-[2.8]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Real Plan Selector (Annual vs Monthly) when purchasable */}
                      {platformMode !== 'desktop_readonly' && platformMode !== 'ios_disabled' && (
                        <div className="grid grid-cols-2 gap-2.5 pt-1">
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
                                  'relative rounded-[16px] p-3 text-left border-2 transition-all cursor-pointer',
                                  isSel
                                    ? 'bg-[#FFC93C]/14 border-[#FFC93C] text-white'
                                    : 'bg-[#121C33] border-[#293B63] text-[#B8C7E2] hover:border-[#FFC93C]/50',
                                ].join(' ')}
                              >
                                {isAnnual && savingsPct > 0 && (
                                  <span className="inline-block mb-1 px-2 py-0.5 rounded-full bg-[#2ED69E] text-[#06211A] text-[10px] font-black">
                                    Ahorra {savingsPct}%
                                  </span>
                                )}
                                <p className="text-xs font-extrabold">{prod.title}</p>
                                <p className="font-display text-lg font-black text-[#FFC93C]">
                                  {prod.priceString}
                                </p>
                                <p className="text-[10px] font-semibold text-[#9DB0D4]">
                                  {prod.periodLabel}
                                  {prod.freeTrialDays > 0
                                    ? ` · ${prod.freeTrialDays} días gratis`
                                    : ''}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Action Area (Platform-compliant) */}
                    <div className="space-y-3 pt-1">
                      {platformMode === 'desktop_readonly' ? (
                        <div className="p-3.5 rounded-[16px] bg-[#121D34] border border-[#2C416E] text-xs text-[#C4D3F0] space-y-1">
                          <p className="font-extrabold text-white">
                            Actívalo desde tu celular Android
                          </p>
                          <p>
                            En Windows no procesamos cobros dentro de la app. Si activas Serpixes Pro en Android con tu misma cuenta de Google, se sincroniza aquí automáticamente.
                          </p>
                        </div>
                      ) : platformMode === 'ios_disabled' ? (
                        <div className="p-3.5 rounded-[16px] bg-[#121D34] border border-[#2C416E] text-xs text-[#C4D3F0]">
                          Las suscripciones en iOS se habilitarán al publicar en App Store. Si ya tienes Pro en Android con tu cuenta de Google, se reconocerá aquí.
                        </div>
                      ) : (
                        <>
                          <button
                            type="button"
                            disabled={entitlement.busy}
                            onClick={() => void handlePurchase()}
                            className="w-full py-4 px-5 rounded-[18px] bg-gradient-to-b from-[#FFD452] to-[#F5B014] hover:brightness-105 border-b-[4px] border-[#BD7F00] active:translate-y-[2px] active:border-b-[2px] text-[#231700] font-display font-black text-base shadow-[0_10px_26px_rgba(255,201,60,0.32)] transition-all cursor-pointer disabled:opacity-60"
                          >
                            {entitlement.busy
                              ? 'Procesando...'
                              : selectedProduct?.freeTrialDays
                              ? `Probar ${selectedProduct.freeTrialDays} días gratis · ${selectedProduct.priceString}`
                              : `Suscribirse a Pro · ${selectedProduct?.priceString ?? ''}`}
                          </button>

                          <div className="flex items-center justify-between gap-2 text-[11px] text-[#9DB0D4] px-1">
                            <span className="inline-flex items-center gap-1">
                              <ShieldCheck className="w-3.5 h-3.5 text-[#2ED69E]" />
                              Cancela cuando quieras
                            </span>
                            <button
                              type="button"
                              onClick={() => void handleRestore()}
                              className="inline-flex items-center gap-1 font-bold text-[#C8D6F0] hover:text-white cursor-pointer"
                            >
                              <RefreshCw className="w-3 h-3" />
                              Restaurar compras
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </section>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
