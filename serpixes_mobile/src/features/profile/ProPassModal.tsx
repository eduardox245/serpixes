import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import {
  Check,
  Crown,
  Infinity as InfinityIcon,
  RotateCcw,
  ShieldCheck,
  X,
} from 'lucide-react-native';
import {
  MONETIZATION_ENABLED,
  PRO_PASS_BENEFITS,
  STORE_CHANNEL,
  SUBSCRIPTION_PLANS,
  type SubscriptionSku,
} from '../../core/entitlements/entitlements';
import {
  restoreAmazonSubscriptions,
  subscribeWithAmazonIap,
} from '../../core/billing/amazonIapBridge';
import {
  restoreSamsungSubscriptions,
  subscribeWithSamsungIap,
} from '../../core/billing/samsungIapBridge';
import { playGameSfx } from '../../core/audio/sfxService';
import { useAppProgress } from '../../core/storage/useAppProgress';
import { InteractiveByte } from '../../shared/components/InteractiveByte';
import { FloatingBob, SpringPressable } from '../../shared/components/MotionPrimitives';

interface ProPassModalProps {
  visible: boolean;
  onClose: () => void;
}

const COMPARE_ROWS = [
  { label: 'Catálogo de cursos', free: '9 base', pro: '24 completos' },
  { label: 'Vidas en lecciones', free: '5 vidas', pro: 'Infinitas ∞' },
  { label: 'Repaso inteligente', free: 'Básico', pro: 'Ilimitado' },
  { label: 'Diplomas oficiales', free: '—', pro: 'Incluidos' },
  { label: 'Auras y accesorios', free: 'Con gemas', pro: 'Acceso Pro' },
];

/**
 * Pantalla del Pase Serpixes Pro — Diseño #6 "Pastel Kawaii Vibrante"
 * Fondo degradado lavanda → rosa pastel → menta suave, tarjetas perladas 3D,
 * Byte con corona interactivo y planes Mensual / Anual claros sin letras pequeñas.
 */
export function ProPassModal({ visible, onClose }: ProPassModalProps) {
  const insets = useSafeAreaInsets();
  const { progress, setProSubscription } = useAppProgress();
  const [selectedSku, setSelectedSku] = useState<SubscriptionSku>('serpixes_pro_annual_v1');
  const [busy, setBusy] = useState(false);
  const [billingMsg, setBillingMsg] = useState<string | null>(null);

  if (!visible) return null;

  const isProActive = progress.proPlanActive;

  const handleSubscribe = async () => {
    if (!MONETIZATION_ENABLED) {
      setBillingMsg('Las compras se activan en la versión publicada de tienda.');
      return;
    }
    setBusy(true);
    setBillingMsg(null);
    try {
      const res =
        STORE_CHANNEL === 'amazon_appstore'
          ? await subscribeWithAmazonIap(selectedSku)
          : await subscribeWithSamsungIap(selectedSku);
      setBillingMsg(res.message);
      if (res.ok && res.activeSku) {
        setProSubscription(true, res.activeSku);
        playGameSfx('chest');
      }
    } finally {
      setBusy(false);
    }
  };

  const handleRestore = async () => {
    if (!MONETIZATION_ENABLED) {
      setBillingMsg('Restaurar compra está disponible en la versión de tienda.');
      return;
    }
    setBusy(true);
    setBillingMsg(null);
    try {
      const res =
        STORE_CHANNEL === 'amazon_appstore'
          ? await restoreAmazonSubscriptions()
          : await restoreSamsungSubscriptions();
      setBillingMsg(res.message);
      if (res.ok && res.activeSku) {
        setProSubscription(true, res.activeSku);
        playGameSfx('chest');
      }
    } finally {
      setBusy(false);
    }
  };

  const selectedPlan =
    SUBSCRIPTION_PLANS.find((p) => p.sku === selectedSku) ?? SUBSCRIPTION_PLANS[0];

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={styles.root}>
        {/* Fondo degradado Pastel Kawaii Vibrante (Lavanda → Rosa → Menta) */}
        <View pointerEvents="none" style={StyleSheet.absoluteFill}>
          <Svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100">
            <Defs>
              <LinearGradient id="kawaiiProBg" x1="0" y1="0" x2="0.2" y2="1">
                <Stop offset="0%" stopColor="#E0E7FF" />
                <Stop offset="50%" stopColor="#FCE7F3" />
                <Stop offset="100%" stopColor="#DCFCE7" />
              </LinearGradient>
            </Defs>
            <Rect x="0" y="0" width="100" height="100" fill="url(#kawaiiProBg)" />
          </Svg>
        </View>

        {/* Barra superior con SafeArea */}
        <View style={[styles.topBar, { paddingTop: Math.max(14, insets.top + 8) }]}>
          <View style={styles.proPillTag}>
            <Crown size={14} color="#FFFFFF" strokeWidth={2.6} />
            <Text style={styles.proPillTagText}>SERPIXES PRO</Text>
          </View>

          <Pressable
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Cerrar Pase Pro"
            style={styles.closeBtn}
          >
            <X size={20} color="#4C4F7A" strokeWidth={2.6} />
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={[
            styles.scroll,
            { paddingBottom: Math.max(24, insets.bottom + 20) },
          ]}
          showsVerticalScrollIndicator={false}
        >
          {/* Hero con Byte con corona flotando en halo perlado */}
          <View style={styles.heroCenter}>
            <View style={styles.byteHalo}>
              <FloatingBob amplitude={5} duration={2300}>
                <InteractiveByte
                  mood="celebrando"
                  size={112}
                  accessoryId="acc_crown"
                  auraId="aura_gold_crown"
                  phrases={[
                    '¡24 cursos sin límites!',
                    '¡Vidas infinitas ∞!',
                    '¡Vamos a ser Pro!',
                  ]}
                />
              </FloatingBob>
            </View>
            <Text style={styles.heroTitle}>Programa sin límites</Text>
            <Text style={styles.heroSub}>
              Desbloquea los 24 cursos completos, vidas infinitas y diplomas oficiales sin internet.
            </Text>
          </View>

          {/* Estado activo o Selector de planes Mensual / Anual */}
          {isProActive ? (
            <View style={styles.activeProCard}>
              <ShieldCheck size={24} color="#0E9F60" strokeWidth={2.5} />
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={styles.activeProTitle}>¡Tu Pase Serpixes Pro está activo!</Text>
                <Text style={styles.activeProSub}>
                  Tienes los 24 cursos y vidas infinitas ∞ desbloqueados.
                </Text>
              </View>
            </View>
          ) : (
            <View style={styles.plansWrap}>
              <View style={styles.plansGrid}>
                {SUBSCRIPTION_PLANS.map((plan) => {
                  const selected = plan.sku === selectedSku;
                  return (
                    <SpringPressable
                      key={plan.sku}
                      pressScale={0.96}
                      containerStyle={{ flex: 1 }}
                      onPress={() => setSelectedSku(plan.sku)}
                      style={[
                        styles.planCard,
                        selected ? styles.planCardSelected : styles.planCardIdle,
                      ]}
                    >
                      {plan.badge && (
                        <View style={styles.saveBadge}>
                          <Text style={styles.saveBadgeText}>{plan.badge}</Text>
                        </View>
                      )}
                      <Text style={styles.planTitle}>{plan.title.toUpperCase()}</Text>
                      <Text style={styles.planPrice}>{plan.priceLabel}</Text>
                      <Text style={styles.planSub}>{plan.periodLabel}</Text>
                    </SpringPressable>
                  );
                })}
              </View>

              {/* Botón principal 3D violeta vibrante */}
              <SpringPressable
                disabled={busy}
                pressScale={0.97}
                onPress={() => void handleSubscribe()}
                style={[styles.ctaBtn, busy && { opacity: 0.7 }]}
              >
                <Crown size={18} color="#FFFFFF" strokeWidth={2.5} />
                <Text style={styles.ctaBtnText}>
                  {busy
                    ? 'PROCESANDO...'
                    : `EMPEZAR PRO · ${selectedPlan.priceLabel}`}
                </Text>
              </SpringPressable>

              <Pressable
                disabled={busy}
                onPress={() => void handleRestore()}
                style={styles.restoreRow}
              >
                <RotateCcw size={14} color="#5B3FD9" />
                <Text style={styles.restoreText}>Restaurar compra</Text>
              </Pressable>
            </View>
          )}

          {billingMsg && (
            <View style={styles.noticeBox}>
              <Text style={styles.noticeText}>{billingMsg}</Text>
            </View>
          )}

          {/* Tarjeta perlada de beneficios */}
          <View style={styles.pearlCard}>
            <Text style={styles.cardHeading}>TODO LO QUE INCLUYE PRO</Text>
            {PRO_PASS_BENEFITS.map((b, i) => (
              <View
                key={b.id}
                style={[
                  styles.benefitRow,
                  i > 0 && styles.benefitDivider,
                ]}
              >
                <View style={styles.checkBadge}>
                  <Check size={14} color="#0E9F60" strokeWidth={3} />
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={styles.benefitTitle}>{b.title}</Text>
                  <Text style={styles.benefitDesc}>{b.desc}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Comparativa limpia Gratis vs Pro */}
          <View style={styles.pearlCard}>
            <View style={styles.tableHead}>
              <Text style={[styles.colFeat, styles.tableHeadText]}>FUNCIÓN</Text>
              <Text style={[styles.colVal, styles.tableHeadText]}>GRATIS</Text>
              <Text style={[styles.colVal, styles.tableHeadPro]}>PRO</Text>
            </View>
            {COMPARE_ROWS.map((row, idx) => (
              <View
                key={idx}
                style={[
                  styles.tableRow,
                  idx < COMPARE_ROWS.length - 1 && styles.tableDivider,
                ]}
              >
                <Text style={[styles.colFeat, styles.tableFeat]}>{row.label}</Text>
                <Text style={[styles.colVal, styles.tableFree]}>{row.free}</Text>
                <Text style={[styles.colVal, styles.tablePro]}>{row.pro}</Text>
              </View>
            ))}
          </View>

          {/* Estado actual de vidas (solo informativo, sin botón gratis) */}
          <View style={styles.heartsPillCard}>
            <InfinityIcon size={18} color="#7C5CFF" strokeWidth={2.5} />
            <Text style={styles.heartsPillText}>
              {progress.unlimitedHearts
                ? 'Vidas infinitas activadas en tu cuenta.'
                : `Ahora tienes ${progress.hearts} / ${progress.maxHearts} vidas · Con Pro son infinitas.`}
            </Text>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingBottom: 10,
  },
  proPillTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#7C5CFF',
    paddingHorizontal: 13,
    paddingVertical: 6,
    borderRadius: 999,
    borderBottomWidth: 3,
    borderBottomColor: '#5B3FD9',
  },
  proPillTagText: {
    color: '#FFFFFF',
    fontSize: 11.5,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderWidth: 1.5,
    borderColor: '#C7D2FE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    paddingHorizontal: 18,
    gap: 16,
  },
  heroCenter: {
    alignItems: 'center',
    gap: 8,
    paddingTop: 4,
  },
  byteHalo: {
    width: 136,
    height: 136,
    borderRadius: 68,
    backgroundColor: 'rgba(255, 255, 255, 0.78)',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#7C5CFF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 5,
  },
  heroTitle: {
    color: '#1E1B4B',
    fontSize: 27,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: -0.6,
  },
  heroSub: {
    color: '#4C4F7A',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    maxWidth: 300,
    fontWeight: '600',
  },
  plansWrap: {
    gap: 12,
  },
  plansGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  planCard: {
    borderRadius: 22,
    padding: 15,
    gap: 4,
    minHeight: 112,
    justifyContent: 'center',
  },
  planCardSelected: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2.5,
    borderColor: '#7C5CFF',
    borderBottomWidth: 5,
    borderBottomColor: '#5B3FD9',
  },
  planCardIdle: {
    backgroundColor: 'rgba(255, 255, 255, 0.78)',
    borderWidth: 1.5,
    borderColor: '#C7D2FE',
    borderBottomWidth: 4,
    borderBottomColor: '#A5B4FC',
  },
  saveBadge: {
    position: 'absolute',
    top: -11,
    right: 10,
    backgroundColor: '#EC4899',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  saveBadgeText: {
    color: '#FFFFFF',
    fontSize: 9.5,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  planTitle: {
    color: '#5B3FD9',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  planPrice: {
    color: '#1E1B4B',
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: -0.4,
  },
  planSub: {
    color: '#4C4F7A',
    fontSize: 11.5,
    fontWeight: '600',
  },
  ctaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#7C5CFF',
    borderRadius: 20,
    paddingVertical: 16,
    borderBottomWidth: 5,
    borderBottomColor: '#4338CA',
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 14,
    elevation: 6,
  },
  ctaBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  restoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 6,
  },
  restoreText: {
    color: '#5B3FD9',
    fontSize: 13,
    fontWeight: '800',
  },
  activeProCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#18C97E',
    borderBottomWidth: 5,
    borderBottomColor: '#0E9F60',
    padding: 16,
  },
  activeProTitle: {
    color: '#065F46',
    fontSize: 15,
    fontWeight: '900',
  },
  activeProSub: {
    color: '#4C4F7A',
    fontSize: 13,
    fontWeight: '600',
  },
  noticeBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#C7D2FE',
    padding: 12,
  },
  noticeText: {
    color: '#4338CA',
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
  },
  pearlCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#C7D2FE',
    borderBottomWidth: 4,
    borderBottomColor: '#A5B4FC',
    padding: 16,
    gap: 10,
  },
  cardHeading: {
    color: '#5B3FD9',
    fontSize: 11.5,
    fontWeight: '900',
    letterSpacing: 0.7,
    marginBottom: 2,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
  },
  benefitDivider: {
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#E0E7FF',
  },
  checkBadge: {
    width: 26,
    height: 26,
    borderRadius: 9,
    backgroundColor: '#DCFCE7',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  benefitTitle: {
    color: '#1E1B4B',
    fontSize: 14,
    fontWeight: '800',
  },
  benefitDesc: {
    color: '#4C4F7A',
    fontSize: 12.5,
    lineHeight: 17,
    fontWeight: '500',
  },
  tableHead: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 8,
    borderBottomWidth: 1.5,
    borderBottomColor: '#E0E7FF',
  },
  tableHeadText: {
    color: '#64748B',
    fontSize: 10.5,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  tableHeadPro: {
    color: '#7C5CFF',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  tableDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2FF',
  },
  colFeat: { flex: 1.5 },
  colVal: { flex: 0.85, textAlign: 'center' },
  tableFeat: { color: '#1E1B4B', fontSize: 13, fontWeight: '700' },
  tableFree: { color: '#64748B', fontSize: 12, fontWeight: '600' },
  tablePro: { color: '#0E9F60', fontSize: 12.5, fontWeight: '900' },
  heartsPillCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.82)',
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: '#C7D2FE',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  heartsPillText: {
    flex: 1,
    color: '#4C4F7A',
    fontSize: 12.5,
    fontWeight: '700',
  },
});
