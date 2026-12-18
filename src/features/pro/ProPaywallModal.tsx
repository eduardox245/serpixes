import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import {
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
import { Modal } from '@/shared/components/Modal';
import { useToastStore } from '@/shared/components/useToastStore';

export type PaywallContext = 'profile' | 'hearts' | 'course' | 'accessory';

interface ProPaywallModalProps {
  open: boolean;
  onClose: () => void;
  context?: PaywallContext;
}

const CONTEXT_COPY: Record<PaywallContext, { title: string; subtitle: string }> = {
  profile: {
    title: 'Aprende sin límites',
    subtitle: 'Desbloquea vidas ilimitadas, repaso inteligente, certificados y a Byte Pro.',
  },
  hearts: {
    title: 'Sigue practicando sin pausas',
    subtitle: 'Con Serpixes Pro tienes vidas ilimitadas para equivocarte y aprender a tu ritmo.',
  },
  course: {
    title: 'Desbloquea proyectos y cursos Pro',
    subtitle: 'Tu cuenta gratuita sigue siendo completa; Pro añade rutas avanzadas y certificados.',
  },
  accessory: {
    title: 'Trajes y temas exclusivos de Byte',
    subtitle: 'Equipa la capa Pro, la corona dorada y personaliza a tu compañero.',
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
    const ok = await entitlement.purchaseProduct(selectedProduct);
    if (ok) {
      setJustPurchased(true);
      if (!reducedMotion) {
        try {
          void confetti({
            particleCount: 70,
            spread: 75,
            origin: { y: 0.6 },
            colors: ['#FFC93C', '#F2A600', '#7C63FF', '#FF8A24', '#3DDC97'],
          });
        } catch {
          // Ignore confetti in headless test environments
        }
      }
      pushToast('¡Bienvenido a Serpixes Pro!', 'success');
    }
  };

  const handleRestore = async () => {
    const ok = await entitlement.restorePurchases();
    if (ok) {
      pushToast('¡Suscripción Pro restaurada correctamente!', 'success');
    } else {
      pushToast('No se encontraron compras previas activas.', 'info');
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Serpixes Pro">
      <div className="space-y-5">
        {/* Encabezado Serpixes Pro: violeta profundo + acento dorado + Byte Pro */}
        <div className="relative rounded-[20px] overflow-hidden p-5 text-white bg-[#23154E] border-2 border-[#FFC93C]/50">
          <div className="flex items-center gap-4">
            <div className="shrink-0 relative">
              <Mascot
                mood={justPurchased || isPro ? 'celebrating' : 'encouraging'}
                size={96}
              />
              <span
                className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-[#FFC93C] text-[#2A1B00] flex items-center justify-center shadow-md"
                aria-hidden="true"
              >
                <Crown className="w-4 h-4" />
              </span>
            </div>
            <div className="min-w-0 space-y-1">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wide bg-[#FFC93C] text-[#2A1B00]">
                <Crown className="w-3 h-3" aria-hidden="true" />
                <span>Serpixes Pro</span>
              </span>
              <h3 className="text-xl font-extrabold leading-tight">
                {justPurchased || isPro ? '¡Ya eres Serpixes Pro!' : copy.title}
              </h3>
              <p className="text-xs text-[#D5D0FF] leading-relaxed">
                {justPurchased || isPro
                  ? 'Tienes todos los beneficios activos y a Byte Pro desbloqueado.'
                  : copy.subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Estado ya activo ("Eres Pro") */}
        {isPro ? (
          <div className="space-y-4">
            <div className="p-4 rounded-[16px] bg-[var(--accent-streak-soft)] border-2 border-[var(--accent-streak)]/50 space-y-1.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-sm font-extrabold text-[var(--text-primary)]">
                  Plan activo:{' '}
                  {entitlement.activeProductId === 'pro_anual'
                    ? 'Pro Anual'
                    : 'Pro Mensual'}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-[var(--semantic-success)] text-white">
                  {entitlement.status === 'cancelled'
                    ? 'Cancelado (activo hasta fin)'
                    : entitlement.status === 'grace_period'
                    ? 'Periodo de gracia'
                    : 'Activo'}
                </span>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                {entitlement.willRenew ? 'Próxima renovación: ' : 'Disponible hasta: '}
                <strong>{formatDateEs(entitlement.expiresAt)}</strong>
              </p>
              {entitlement.mode === 'test' && (
                <p className="text-[11px] font-bold text-[var(--brand-secondary)]">
                  Modo prueba local activo (sin cobro real).
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={GOOGLE_PLAY_SUBSCRIPTIONS_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-[14px] border-2 border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-extrabold text-[var(--text-primary)] hover:border-[var(--brand-primary)]"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>Administrar suscripción en Google Play</span>
              </a>
              <Button variant="primary" size="sm" onClick={onClose}>
                Seguir aprendiendo
              </Button>
            </div>
          </div>
        ) : (
          <>
            {/* Beneficios como tarjetas ilustradas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {activeFeatures.map((feat, idx) => {
                const Icon = FEATURE_ICONS[feat.id];
                return (
                  <motion.div
                    key={feat.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.03 }}
                    className="p-3 rounded-[14px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-start gap-2.5"
                  >
                    <div className="w-8 h-8 rounded-[10px] bg-[#FFC93C]/20 text-[#C48200] dark:text-[#FFC93C] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-[var(--text-primary)]">
                        {feat.title}
                      </p>
                      <p className="text-[11px] text-[var(--text-secondary)] leading-snug">
                        {feat.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Comparativa honesta Gratis vs Pro */}
            <div className="rounded-[14px] border border-[var(--border-subtle)] overflow-hidden text-xs">
              <div className="grid grid-cols-3 bg-[var(--bg-surface-muted)] px-3 py-2 font-extrabold text-[var(--text-primary)]">
                <span>Beneficio</span>
                <span className="text-center">Gratis</span>
                <span className="text-center text-[#9A6500] dark:text-[#FFC93C]">Pro</span>
              </div>
              {[
                ['Cursos esenciales completos', true, true],
                ['Sin anuncios ni rastreadores', true, true],
                ['Vidas ilimitadas', false, true],
                ['Repaso inteligente y certificados', false, true],
                ['Byte Pro y congelaciones extra', false, true],
              ].map(([label, freeOk, proOk]) => (
                <div
                  key={String(label)}
                  className="grid grid-cols-3 px-3 py-2 border-t border-[var(--border-subtle)] items-center"
                >
                  <span className="font-semibold text-[var(--text-primary)]">{label}</span>
                  <span className="text-center text-[var(--text-muted)]">
                    {freeOk ? (
                      <Check className="w-4 h-4 mx-auto text-[var(--semantic-success)]" aria-label="Incluido" />
                    ) : (
                      '—'
                    )}
                  </span>
                  <span className="text-center">
                    {proOk ? (
                      <Check className="w-4 h-4 mx-auto text-[#C48200] dark:text-[#FFC93C]" aria-label="Incluido" />
                    ) : (
                      '—'
                    )}
                  </span>
                </div>
              ))}
            </div>

            {/* Regla por plataforma */}
            {platformMode === 'desktop_readonly' ? (
              <div className="p-4 rounded-[16px] bg-[var(--brand-primary-soft)]/50 border border-[var(--brand-primary)]/40 text-xs space-y-1.5">
                <p className="font-extrabold text-[var(--text-primary)]">
                  Gestiona tu plan desde la app de Android
                </p>
                <p className="text-[var(--text-secondary)]">
                  En Windows no vendemos suscripciones dentro de la app. Si activas Serpixes Pro en tu celular Android con tu misma cuenta de Google, tu plan se reconocerá aquí automáticamente.
                </p>
              </div>
            ) : platformMode === 'ios_disabled' ? (
              <div className="p-4 rounded-[16px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
                Las suscripciones en iOS se habilitarán cuando Serpixes se publique en la App Store. Mientras tanto, si tienes Pro en Android con la misma cuenta de Google, se sincronizará aquí.
              </div>
            ) : (
              <>
                {/* Selector de plan (anual destacado con ahorro calculado) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Elegir plan Pro">
                  {offerings.map((item) => {
                    const selected = selectedId === item.id;
                    const isAnnual = item.id === 'pro_anual';
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setSelectedId(item.id)}
                        className={`relative p-4 rounded-[16px] border-2 border-b-4 text-left transition-all cursor-pointer ${
                          selected
                            ? 'border-[#F2A600] bg-[var(--accent-streak-soft)]/60'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        {isAnnual && savingsPct > 0 && (
                          <span className="absolute -top-2.5 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-[#23154E] text-[#FFC93C]">
                            Ahorra {savingsPct} %
                          </span>
                        )}
                        <p className="text-sm font-extrabold text-[var(--text-primary)]">
                          {item.title}
                        </p>
                        <p className="text-xl font-extrabold text-[var(--text-primary)] mt-1">
                          {item.priceString}{' '}
                          <span className="text-xs font-bold text-[var(--text-secondary)]">
                            {item.periodLabel}
                          </span>
                        </p>
                        {item.freeTrialDays > 0 && (
                          <p className="text-[11px] font-extrabold text-[var(--semantic-success)] mt-1">
                            Incluye {item.freeTrialDays} días de prueba gratis
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>

                {entitlement.error && (
                  <p role="alert" className="text-xs font-bold text-[var(--semantic-danger)]">
                    {entitlement.error}
                  </p>
                )}

                <div className="space-y-2">
                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    disabled={entitlement.busy}
                    onClick={() => void handlePurchase()}
                  >
                    <Crown className="w-5 h-5" aria-hidden="true" />
                    <span>
                      {entitlement.busy
                        ? 'Procesando...'
                        : selectedProduct?.freeTrialDays
                        ? `Probar ${selectedProduct.freeTrialDays} días gratis`
                        : `Activar ${selectedProduct?.title ?? 'Serpixes Pro'}`}
                    </span>
                  </Button>

                  <div className="flex items-center justify-between gap-2 pt-1 flex-wrap">
                    <button
                      type="button"
                      onClick={() => void handleRestore()}
                      disabled={entitlement.busy}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--brand-primary)] hover:underline cursor-pointer min-h-[36px]"
                    >
                      <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Restaurar compras</span>
                    </button>

                    <button
                      type="button"
                      onClick={onClose}
                      className="text-xs font-bold text-[var(--text-secondary)] hover:underline cursor-pointer min-h-[36px]"
                    >
                      Seguir aprendiendo gratis
                    </button>
                  </div>
                </div>

                {/* Texto legal claro y legible */}
                <p className="text-[11px] text-[var(--text-muted)] leading-relaxed flex items-start gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {entitlement.mode === 'test'
                      ? 'Modo prueba activo: esta acción simula la suscripción localmente sin realizar ningún cobro. '
                      : ''}
                    Se renueva automáticamente al precio mostrado ({selectedProduct?.priceString}{' '}
                    {selectedProduct?.periodLabel}) salvo que canceles en cualquier momento desde Google Play → Suscripciones. Consulta los{' '}
                    <a href="./terminos.html" target="_blank" rel="noreferrer" className="underline font-bold">
                      Términos
                    </a>{' '}
                    y la{' '}
                    <a href="./politica-de-privacidad.html" target="_blank" rel="noreferrer" className="underline font-bold">
                      Política de privacidad
                    </a>
                    .
                  </span>
                </p>
              </>
            )}
          </>
        )}
      </div>
    </Modal>
  );
}
