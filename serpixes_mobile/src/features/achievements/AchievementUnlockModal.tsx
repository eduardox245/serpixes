import React, { useEffect, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { G, Path } from 'react-native-svg';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { X } from 'lucide-react-native';
import { ACHIEVEMENTS_CATALOG } from '../../content/catalogLoader';
import { playRankUnlockSound, stopRankUnlockSound } from '../../core/audio/sfxService';
import { useAppProgress } from '../../core/storage/useAppProgress';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { ByteWidget } from '../../shared/components/ByteWidget';
import { TactileButton } from '../../shared/components/TactileButton';
import {
  AchievementBadge,
  TIER_V3_PALETTE,
  getAchievementMeta,
} from './AchievementBadge';
import { UI_COLORS } from '../../shared/theme/tokens';

interface AchievementUnlockModalProps {
  achievementId: string | null;
  onClose: () => void;
}

const BLADE_PATH = 'M68,4 C100,-24 152,-28 236,-100 C204,-48 172,-4 132,14 C108,26 86,21 68,4 Z';

/**
 * Port fiel a 60 fps de la animación de desbloqueo de logros v3 de Serpixes:
 * 1) Roseta giratoria + rayos del tier
 * 2) Flash blanco + doble onda expansiva + impacto del escudo + título de rango
 * 3) +XP pop
 * 4) Tarjeta de Perfil coleccionable con Byte celebrando y barrido foil
 */
export function AchievementUnlockModal({ achievementId, onClose }: AchievementUnlockModalProps) {
  const { reducedMotion } = useSelvaTheme();
  const { progress } = useAppProgress();

  const [phase, setPhase] = useState<'riser' | 'impact' | 'card'>('riser');

  const rosetteRot = useSharedValue(0);
  const rosetteScale = useSharedValue(2.1);
  const raysRot = useSharedValue(0);

  const flashOpacity = useSharedValue(0);
  const shock1Scale = useSharedValue(0.2);
  const shock1Opacity = useSharedValue(0);
  const shock2Scale = useSharedValue(0.2);
  const shock2Opacity = useSharedValue(0);

  const badgeScale = useSharedValue(2.4);
  const badgeOpacity = useSharedValue(0);
  const titleScale = useSharedValue(0.3);
  const titleOpacity = useSharedValue(0);

  const xpPopY = useSharedValue(16);
  const xpPopOpacity = useSharedValue(0);

  const cardScale = useSharedValue(0.75);
  const cardOpacity = useSharedValue(0);
  const foilX = useSharedValue(-280);

  const def = achievementId
    ? ACHIEVEMENTS_CATALOG.find((a) => a.id === achievementId)
    : undefined;
  const meta = achievementId ? getAchievementMeta(achievementId) : null;
  const tier = meta ? TIER_V3_PALETTE[meta.rarity] : TIER_V3_PALETTE.oro;

  useEffect(() => {
    if (!achievementId || !def) return;

    // Reproducir el MP3 real del rango (bronce / plata / oro / diamante-mítico)
    playRankUnlockSound(meta?.rarity ?? 'oro');

    setPhase('riser');
    rosetteScale.value = reducedMotion ? 1 : 2.1;
    rosetteRot.value = 0;
    raysRot.value = 0;
    flashOpacity.value = 0;
    shock1Scale.value = 0.2;
    shock1Opacity.value = 0;
    shock2Scale.value = 0.2;
    shock2Opacity.value = 0;
    badgeScale.value = reducedMotion ? 1 : 2.4;
    badgeOpacity.value = 0;
    titleScale.value = reducedMotion ? 1 : 0.35;
    titleOpacity.value = 0;
    xpPopY.value = 16;
    xpPopOpacity.value = 0;
    cardScale.value = 0.78;
    cardOpacity.value = 0;
    foilX.value = -280;

    if (reducedMotion) {
      setPhase('card');
      cardScale.value = 1;
      cardOpacity.value = 1;
      return;
    }

    // Fase 1: Roseta entrando y girando
    rosetteScale.value = withTiming(1, { duration: 750, easing: Easing.out(Easing.cubic) });
    rosetteRot.value = withRepeat(
      withTiming(360, { duration: 24000, easing: Easing.linear }),
      -1,
      false
    );
    raysRot.value = withRepeat(
      withTiming(-360, { duration: 28000, easing: Easing.linear }),
      -1,
      false
    );

    // Fase 2: Impacto (650 ms)
    const tImpact = setTimeout(() => {
      setPhase('impact');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});

      flashOpacity.value = withSequence(
        withTiming(0.92, { duration: 60 }),
        withTiming(0, { duration: 380, easing: Easing.out(Easing.quad) })
      );

      shock1Opacity.value = withSequence(
        withTiming(0.95, { duration: 40 }),
        withTiming(0, { duration: 680 })
      );
      shock1Scale.value = withTiming(3.6, { duration: 720, easing: Easing.out(Easing.cubic) });

      shock2Opacity.value = withDelay(
        110,
        withSequence(withTiming(0.75, { duration: 40 }), withTiming(0, { duration: 680 }))
      );
      shock2Scale.value = withDelay(
        110,
        withTiming(3.9, { duration: 740, easing: Easing.out(Easing.cubic) })
      );

      badgeOpacity.value = withTiming(1, { duration: 120 });
      badgeScale.value = withSpring(1, { damping: 9, stiffness: 200, mass: 0.75 });

      titleOpacity.value = withDelay(130, withTiming(1, { duration: 180 }));
      titleScale.value = withDelay(130, withSpring(1, { damping: 9, stiffness: 210 }));

      // +XP pop
      xpPopOpacity.value = withDelay(
        350,
        withSequence(withTiming(1, { duration: 180 }), withDelay(750, withTiming(0, { duration: 260 })))
      );
      xpPopY.value = withDelay(350, withTiming(-26, { duration: 1150, easing: Easing.out(Easing.quad) }));
    }, 650);

    // Fase 3: Tarjeta coleccionable con Byte celebrando (2650 ms)
    const tCard = setTimeout(() => {
      setPhase('card');
      cardOpacity.value = withTiming(1, { duration: 280 });
      cardScale.value = withSpring(1, { damping: 11, stiffness: 190 });
      foilX.value = withDelay(
        260,
        withTiming(320, { duration: 950, easing: Easing.inOut(Easing.quad) })
      );
    }, 2650);

    return () => {
      clearTimeout(tImpact);
      clearTimeout(tCard);
      stopRankUnlockSound();
    };
  }, [
    achievementId,
    def,
    reducedMotion,
    rosetteScale,
    rosetteRot,
    raysRot,
    flashOpacity,
    shock1Scale,
    shock1Opacity,
    shock2Scale,
    shock2Opacity,
    badgeScale,
    badgeOpacity,
    titleScale,
    titleOpacity,
    xpPopY,
    xpPopOpacity,
    cardScale,
    cardOpacity,
    foilX,
  ]);

  const rosetteStyle = useAnimatedStyle(() => ({
    transform: [{ scale: rosetteScale.value }, { rotate: `${rosetteRot.value}deg` }],
  }));
  const raysStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${raysRot.value}deg` }],
  }));
  const flashStyle = useAnimatedStyle(() => ({ opacity: flashOpacity.value }));
  const shock1Style = useAnimatedStyle(() => ({
    opacity: shock1Opacity.value,
    transform: [{ scale: shock1Scale.value }],
  }));
  const shock2Style = useAnimatedStyle(() => ({
    opacity: shock2Opacity.value,
    transform: [{ scale: shock2Scale.value }],
  }));
  const badgeStyle = useAnimatedStyle(() => ({
    opacity: badgeOpacity.value,
    transform: [{ scale: badgeScale.value }],
  }));
  const titleStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
    transform: [{ scale: titleScale.value }, { rotate: '-2deg' }],
  }));
  const xpPopStyle = useAnimatedStyle(() => ({
    opacity: xpPopOpacity.value,
    transform: [{ translateY: xpPopY.value }],
  }));
  const cardStyle = useAnimatedStyle(() => ({
    opacity: cardOpacity.value,
    transform: [{ scale: cardScale.value }, { rotate: '-1.5deg' }],
  }));
  const foilStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: foilX.value }, { rotate: '22deg' }],
  }));

  if (!achievementId || !def || !meta) return null;

  return (
    <Modal visible animationType="fade" transparent onRequestClose={onClose}>
      <View
        style={[
          styles.stage,
          { backgroundColor: phase === 'card' ? UI_COLORS.bgNavyDeep : tier.c3 },
        ]}
      >
        {/* Botón cerrar arriba */}
        <Pressable
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Cerrar animación de logro"
          style={styles.closeBtn}
        >
          <X size={22} color={UI_COLORS.white} strokeWidth={2.6} />
        </Pressable>

        {/* Roseta giratoria de 8 pétalos del tier */}
        {phase !== 'card' && (
          <>
            <Animated.View style={[styles.rosetteWrap, rosetteStyle]} pointerEvents="none">
              <Svg width={560} height={560} viewBox="-260 -260 520 520">
                {Array.from({ length: 8 }).map((_, i) => (
                  <G key={i} rotation={i * 45}>
                    <Path
                      d={BLADE_PATH}
                      fill={tier.c2}
                      fillOpacity={0.78}
                      stroke={tier.cLight}
                      strokeWidth={3}
                    />
                  </G>
                ))}
              </Svg>
            </Animated.View>

            <Animated.View style={[styles.rosetteWrap, raysStyle]} pointerEvents="none">
              <Svg width={580} height={580} viewBox="-260 -260 520 520">
                {Array.from({ length: 12 }).map((_, i) => (
                  <G key={i} rotation={i * 30}>
                    <Path d="M0,0 L-18,-250 L18,-250 Z" fill={UI_COLORS.white} opacity={0.14} />
                  </G>
                ))}
              </Svg>
            </Animated.View>

            {/* Ondas expansivas */}
            <Animated.View
              pointerEvents="none"
              style={[styles.shockRing, { borderColor: tier.cLight }, shock1Style]}
            />
            <Animated.View
              pointerEvents="none"
              style={[styles.shockRingThin, { borderColor: tier.cLight }, shock2Style]}
            />

            {/* Escudo + título de rango */}
            <View style={styles.emblemPhase}>
              <Animated.View style={badgeStyle}>
                <AchievementBadge artwork={def.id} unlocked size={210} />
              </Animated.View>

              <Animated.View style={[styles.rankWrap, titleStyle]}>
                <Text style={[styles.rankTitle, { color: tier.cLight }]}>{meta.rankLabel}</Text>
              </Animated.View>

              <Text style={styles.emblemSub}>
                {def.title} · {def.description}
              </Text>

              <Animated.Text style={[styles.xpPop, xpPopStyle]}>
                +{meta.xpReward} XP · +{def.rewardGems} gemas
              </Animated.Text>
            </View>
          </>
        )}

        {/* Fase 4: Tarjeta coleccionable de Perfil con Byte celebrando */}
        {phase === 'card' && (
          <View style={styles.cardPhase}>
            <Text style={styles.cardHeading}>{tier.cardTitle}</Text>

            <Animated.View
              style={[
                styles.battleCard,
                { backgroundColor: tier.c1, borderColor: UI_COLORS.white },
                cardStyle,
              ]}
            >
              <View style={styles.cardCrest}>
                <AchievementBadge artwork={def.id} unlocked size={68} />
              </View>

              <View style={styles.cardByte}>
                <ByteWidget mood="celebrando" size={140} auraId={progress.equippedAura} />
              </View>

              <View style={[styles.nameplate, { borderTopColor: tier.cLight }]}>
                <Text style={[styles.nameplateTag, { color: tier.cLight }]}>{meta.shortTag}</Text>
                <Text style={styles.nameplateUser}>{progress.profile.name}</Text>
              </View>

              {/* Barrido foil brillante */}
              <Animated.View pointerEvents="none" style={[styles.foilSweep, foilStyle]} />
            </Animated.View>

            <Text style={styles.cardDesc}>{def.description}</Text>

            <View style={styles.cardActions}>
              <TactileButton label="CONTINUAR" variant="sky" onPress={onClose} />
            </View>
          </View>
        )}

        {/* Flash blanco de impacto */}
        <Animated.View pointerEvents="none" style={[styles.flashLayer, flashStyle]} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  stage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  closeBtn: {
    position: 'absolute',
    top: 46,
    right: 18,
    zIndex: 30,
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(10,8,16,0.62)',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.28)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rosetteWrap: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shockRing: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 999,
    borderWidth: 7,
  },
  shockRingThin: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 999,
    borderWidth: 3,
  },
  emblemPhase: {
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 10,
  },
  rankWrap: {
    marginTop: 4,
  },
  rankTitle: {
    fontSize: 42,
    fontWeight: '900',
    letterSpacing: 1.5,
    textShadowColor: UI_COLORS.bgPlumDark,
    textShadowOffset: { width: 0, height: 5 },
    textShadowRadius: 1,
  },
  emblemSub: {
    color: UI_COLORS.bgWarmPaper,
    fontSize: 15,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 21,
  },
  xpPop: {
    marginTop: 8,
    fontSize: 20,
    fontWeight: '900',
    color: UI_COLORS.yellow,
    textShadowColor: UI_COLORS.bgPlumDark,
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 1,
  },
  cardPhase: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 18,
  },
  cardHeading: {
    fontSize: 22,
    fontWeight: '900',
    color: UI_COLORS.bgWarmPaper,
    textAlign: 'center',
    letterSpacing: 0.4,
  },
  battleCard: {
    width: 258,
    height: 286,
    borderRadius: 22,
    borderWidth: 4,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 14,
    shadowColor: UI_COLORS.black,
    shadowOpacity: 0.55,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 12 },
    elevation: 10,
  },
  cardCrest: {
    zIndex: 4,
  },
  cardByte: {
    marginTop: -6,
    zIndex: 2,
  },
  nameplate: {
    width: '108%',
    backgroundColor: UI_COLORS.bgPlumDark,
    borderTopWidth: 3,
    paddingVertical: 11,
    alignItems: 'center',
    transform: [{ rotate: '-1.5deg' }],
    marginBottom: -4,
  },
  nameplateTag: {
    fontSize: 13.5,
    fontWeight: '900',
    letterSpacing: 1.3,
  },
  nameplateUser: {
    fontSize: 11.5,
    color: UI_COLORS.inkLavenderMuted,
    fontWeight: '700',
    marginTop: 2,
  },
  foilSweep: {
    position: 'absolute',
    top: -60,
    bottom: -60,
    width: 72,
    backgroundColor: 'rgba(255,255,255,0.45)',
    zIndex: 6,
  },
  cardDesc: {
    color: UI_COLORS.inkOnDarkMuted,
    fontSize: 13.5,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: 300,
  },
  cardActions: {
    width: '100%',
    maxWidth: 320,
  },
  flashLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: UI_COLORS.white,
    zIndex: 25,
  },
});
