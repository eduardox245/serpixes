import React, { useEffect } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { X } from 'lucide-react-native';
import { ByteWidget } from './ByteWidget';
import { TactileButton } from './TactileButton';
import { RADIUS, UI_COLORS } from '../theme/tokens';

interface StreakCelebrationModalProps {
  visible: boolean;
  streakDays: number;
  dailyXp: number;
  dailyGoalXp: number;
  onClose: () => void;
}

const WEEK_DAYS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

export function StreakCelebrationModal({
  visible,
  streakDays,
  dailyXp,
  dailyGoalXp,
  onClose,
}: StreakCelebrationModalProps) {
  const burstScale = useSharedValue(0.3);
  const burstOpacity = useSharedValue(0);
  const numScale = useSharedValue(0.4);
  const numOpacity = useSharedValue(0);

  // Secuencia sincronizada con Byte (carga -> explosión de fuego -> contador y gafas)
  useEffect(() => {
    if (!visible) return;
    burstScale.value = 0.35;
    burstOpacity.value = 0;
    numScale.value = 0.5;
    numOpacity.value = 0;

    // Explosión dorada exactamente al pasar de carga a fuego (620 ms)
    burstOpacity.value = withDelay(
      620,
      withTiming(0.85, { duration: 120 }, () => {
        burstOpacity.value = withTiming(0, { duration: 480 });
      })
    );
    burstScale.value = withDelay(
      620,
      withTiming(1.65, { duration: 580, easing: Easing.out(Easing.cubic) })
    );

    // Contador gigante aparece con rebote cuando caen las gafas
    numOpacity.value = withDelay(720, withTiming(1, { duration: 220 }));
    numScale.value = withDelay(720, withSpring(1, { damping: 9, stiffness: 190 }));
  }, [visible, burstScale, burstOpacity, numScale, numOpacity]);

  const burstStyle = useAnimatedStyle(() => ({
    transform: [{ scale: burstScale.value }],
    opacity: burstOpacity.value,
  }));

  const numStyle = useAnimatedStyle(() => ({
    opacity: numOpacity.value,
    transform: [{ scale: numScale.value }],
  }));

  if (!visible) return null;

  const activeWeekCount = Math.min(7, Math.max(streakDays > 0 ? 1 : 0, streakDays % 8));
  const isAtRisk = dailyXp === 0;

  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <Pressable
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Cerrar ventana de racha"
            style={styles.closeBtn}
          >
            <X size={22} color={UI_COLORS.inkLightMuted} strokeWidth={2.6} />
          </Pressable>

          {/* Byte animado según la situación real: súplica si llevas 0 XP, fuego con gafas si ya practicaste */}
          <View style={styles.heroWrap}>
            <Animated.View pointerEvents="none" style={[styles.shockwave, burstStyle]} />
            {visible && (
              <ByteWidget
                mood={isAtRisk && streakDays === 0 ? 'suplica' : 'fuego'}
                size={182}
              />
            )}
          </View>

          <Animated.View style={[styles.numWrap, numStyle]}>
            <Text style={styles.bigNumber}>{streakDays}</Text>
            <Text style={styles.bigLabel}>
              {streakDays === 1 ? 'día de racha' : 'días de racha'}
            </Text>
          </Animated.View>

          <Text style={styles.subMessage}>
            {isAtRisk
              ? 'Completa 1 bloque corto hoy (4 min) para encender tu racha.'
              : 'Racha activa hoy. Sigue de poco en poco para mantenerla.'}
          </Text>

          <View style={styles.weekRow}>
            {WEEK_DAYS.map((day, idx) => {
              const lit = idx < activeWeekCount;
              return (
                <View key={day} style={styles.dayCol}>
                  <View style={[styles.dayDot, lit && styles.dayDotLit]} />
                  <Text style={[styles.dayText, lit && styles.dayTextLit]}>{day}</Text>
                </View>
              );
            })}
          </View>

          <Text style={styles.xpFoot}>
            Hoy llevas {dailyXp} / {dailyGoalXp} XP
          </Text>

          <View style={styles.actions}>
            <TactileButton label="SEGUIR APRENDIENDO" variant="sky" onPress={onClose} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(6, 10, 18, 0.94)',
    justifyContent: 'center',
    padding: 20,
  },
  sheet: {
    backgroundColor: UI_COLORS.bgSlateDeep,
    borderRadius: 28,
    borderWidth: 1.5,
    borderColor: UI_COLORS.surfaceViolet,
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 22,
    alignItems: 'center',
  },
  closeBtn: {
    alignSelf: 'flex-end',
    padding: 6,
  },
  heroWrap: {
    marginTop: -6,
    marginBottom: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shockwave: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 999,
    borderWidth: 4,
    borderColor: UI_COLORS.yellow,
    backgroundColor: 'rgba(255, 150, 0, 0.16)',
  },
  numWrap: {
    alignItems: 'center',
  },
  bigNumber: {
    fontSize: 64,
    fontWeight: '900',
    color: UI_COLORS.yellow,
    letterSpacing: -2,
    lineHeight: 68,
  },
  bigLabel: {
    fontSize: 18,
    fontWeight: '900',
    color: UI_COLORS.bgIce,
    marginTop: 2,
  },
  subMessage: {
    marginTop: 12,
    fontSize: 13.5,
    color: UI_COLORS.inkOnDarkMuted,
    textAlign: 'center',
    lineHeight: 19,
    fontWeight: '600',
    paddingHorizontal: 8,
  },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 18,
    paddingHorizontal: 6,
  },
  dayCol: { alignItems: 'center', gap: 6 },
  dayDot: {
    width: 28,
    height: 28,
    borderRadius: 999,
    backgroundColor: UI_COLORS.surfaceSlate,
    borderWidth: 2,
    borderColor: UI_COLORS.borderSlate,
  },
  dayDotLit: {
    backgroundColor: UI_COLORS.amber,
    borderColor: UI_COLORS.yellow,
  },
  dayText: { fontSize: 11.5, fontWeight: '800', color: UI_COLORS.inkSubtle },
  dayTextLit: { color: UI_COLORS.yellow },
  xpFoot: {
    marginTop: 12,
    fontSize: 12,
    fontWeight: '700',
    color: UI_COLORS.inkLightMuted,
  },
  actions: {
    width: '100%',
    marginTop: 16,
  },
});
