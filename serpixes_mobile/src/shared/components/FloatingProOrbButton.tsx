import React, { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';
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
import { playGameSfx } from '../../core/audio/sfxService';
import { useSelvaTheme } from '../theme/ThemeProvider';
import { ByteWidget } from './ByteWidget';
import { UI_COLORS } from '../theme/tokens';

interface FloatingProOrbButtonProps {
  isProActive?: boolean;
  onPress: () => void;
}

/**
 * Orbe-Moneda 3D flotante de Byte PRO (fusión de Orbe luminoso + Moneda dorada 3D).
 * Animaciones coreografiadas 100 % en hilo nativo UI a 60 fps:
 * 1) Aro iridiscente dorado girando + aro interior contra-rotando
 * 2) Halo expansivo dorado cada 2.4 s
 * 3) Giro 3D de moneda + rebote elástico cada 4.5 s
 * 4) Destello diagonal (shimmer) cruzando la moneda y la pastilla PRO
 * 5) Estrellitas orbitando + Byte con corona vivo adentro
 */
export const FloatingProOrbButton = React.memo(function FloatingProOrbButton({
  isProActive = false,
  onPress,
}: FloatingProOrbButtonProps) {
  const { reducedMotion } = useSelvaTheme();

  const pressScale = useSharedValue(1);
  const floatY = useSharedValue(0);
  const ringRot = useSharedValue(0);
  const innerRingRot = useSharedValue(0);
  const coinTiltY = useSharedValue(0);
  const byteHopY = useSharedValue(0);
  const byteTilt = useSharedValue(0);
  const haloScale = useSharedValue(0.92);
  const haloOpacity = useSharedValue(0);
  const shimmerX = useSharedValue(-64);
  const spark1 = useSharedValue(0.3);
  const spark2 = useSharedValue(1);

  useEffect(() => {
    if (reducedMotion) return;

    // 1. Flotación suave constante
    floatY.value = withRepeat(
      withSequence(
        withTiming(-7, { duration: 1500, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 1500, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      false
    );

    // 2. Aro exterior iridiscente girando 360°
    ringRot.value = withRepeat(
      withTiming(360, { duration: 4200, easing: Easing.linear }),
      -1,
      false
    );

    // 3. Aro interior dorado contra-rotando
    innerRingRot.value = withRepeat(
      withTiming(-360, { duration: 6800, easing: Easing.linear }),
      -1,
      false
    );

    // 4. Halo pulsante dorado
    haloScale.value = withRepeat(
      withSequence(
        withTiming(0.92, { duration: 0 }),
        withTiming(1.34, { duration: 1650, easing: Easing.out(Easing.cubic) }),
        withDelay(850, withTiming(0.92, { duration: 0 }))
      ),
      -1,
      false
    );
    haloOpacity.value = withRepeat(
      withSequence(
        withTiming(0.6, { duration: 0 }),
        withTiming(0, { duration: 1650, easing: Easing.out(Easing.quad) }),
        withDelay(850, withTiming(0, { duration: 0 }))
      ),
      -1,
      false
    );

    // 5. Coreografía de Moneda 3D + saltito feliz de Byte cada ~4.2 s
    coinTiltY.value = withRepeat(
      withSequence(
        withDelay(2600, withTiming(22, { duration: 240, easing: Easing.out(Easing.quad) })),
        withTiming(-18, { duration: 260, easing: Easing.inOut(Easing.quad) }),
        withSpring(0, { damping: 12, stiffness: 220 }),
        withDelay(900, withTiming(0, { duration: 100 }))
      ),
      -1,
      false
    );

    byteHopY.value = withRepeat(
      withSequence(
        withDelay(2550, withTiming(-6, { duration: 200, easing: Easing.out(Easing.quad) })),
        withSpring(0, { damping: 10, stiffness: 260 }),
        withDelay(1200, withTiming(0, { duration: 100 }))
      ),
      -1,
      false
    );

    byteTilt.value = withRepeat(
      withSequence(
        withDelay(2550, withTiming(-7, { duration: 180 })),
        withTiming(7, { duration: 200 }),
        withSpring(0, { damping: 12, stiffness: 240 }),
        withDelay(1100, withTiming(0, { duration: 100 }))
      ),
      -1,
      false
    );

    // 6. Destello diagonal cruzando la pastilla PRO
    shimmerX.value = withRepeat(
      withSequence(
        withTiming(-64, { duration: 0 }),
        withDelay(1800, withTiming(92, { duration: 850, easing: Easing.inOut(Easing.quad) })),
        withDelay(1100, withTiming(-64, { duration: 0 }))
      ),
      -1,
      false
    );

    // 7. Estrellitas titilando alternadas
    spark1.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 900, easing: Easing.inOut(Easing.sin) }),
        withTiming(0.25, { duration: 900, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      false
    );
    spark2.value = withRepeat(
      withSequence(
        withTiming(0.25, { duration: 1050, easing: Easing.inOut(Easing.sin) }),
        withTiming(1, { duration: 1050, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      false
    );
  }, [
    reducedMotion,
    floatY,
    ringRot,
    innerRingRot,
    haloScale,
    haloOpacity,
    coinTiltY,
    byteHopY,
    byteTilt,
    shimmerX,
    spark1,
    spark2,
  ]);

  const containerStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: floatY.value },
      { scale: pressScale.value },
    ],
  }));

  const coin3dStyle = useAnimatedStyle(() => ({
    transform: [
      { perspective: 420 },
      { rotateY: `${coinTiltY.value}deg` },
    ],
  }));

  const outerRingStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${ringRot.value}deg` }],
  }));

  const innerRingStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${innerRingRot.value}deg` }],
  }));

  const haloStyle = useAnimatedStyle(() => ({
    opacity: haloOpacity.value,
    transform: [{ scale: haloScale.value }],
  }));

  const byteStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: byteHopY.value },
      { rotate: `${byteTilt.value}deg` },
    ],
  }));

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shimmerX.value }, { rotate: '22deg' }],
  }));

  const spark1Style = useAnimatedStyle(() => ({
    opacity: spark1.value,
    transform: [{ scale: 0.7 + 0.4 * spark1.value }],
  }));

  const spark2Style = useAnimatedStyle(() => ({
    opacity: spark2.value,
    transform: [{ scale: 0.7 + 0.4 * spark2.value }],
  }));

  return (
    <Pressable
      onPressIn={() => {
        pressScale.value = withSpring(0.88, { damping: 16, stiffness: 520 });
      }}
      onPressOut={() => {
        pressScale.value = withSpring(1, { damping: 12, stiffness: 360 });
      }}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
        playGameSfx('combo');
        onPress();
      }}
      accessibilityRole="button"
      accessibilityLabel="Abrir Pase Serpixes Pro"
    >
      <Animated.View style={[styles.wrap, containerStyle]}>
        {/* Halo dorado expansivo */}
        <Animated.View pointerEvents="none" style={[styles.halo, haloStyle]} />

        {/* Estrellitas vectoriales titilando en el borde */}
        <Animated.View pointerEvents="none" style={[styles.sparkTopRight, spark1Style]}>
          <Svg width={15} height={15} viewBox="0 0 24 24">
            <Path
              d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z"
              fill={UI_COLORS.yellow}
            />
          </Svg>
        </Animated.View>
        <Animated.View pointerEvents="none" style={[styles.sparkTopLeft, spark2Style]}>
          <Svg width={11} height={11} viewBox="0 0 24 24">
            <Path
              d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z"
              fill={UI_COLORS.sky}
            />
          </Svg>
        </Animated.View>

        {/* Cuerpo de la Moneda-Orbe 3D */}
        <Animated.View style={[styles.orbShadow, coin3dStyle]}>
          <View style={styles.orbOuter}>
            {/* Aro exterior iridiscente giratorio */}
            <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, outerRingStyle]}>
              <Svg width={68} height={68} viewBox="0 0 68 68">
                <Defs>
                  <LinearGradient id="proOrbGrad" x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0%" stopColor={UI_COLORS.yellow} />
                    <Stop offset="33%" stopColor={UI_COLORS.dangerSoft} />
                    <Stop offset="66%" stopColor={UI_COLORS.violet} />
                    <Stop offset="100%" stopColor={UI_COLORS.mint} />
                  </LinearGradient>
                </Defs>
                <Circle
                  cx="34"
                  cy="34"
                  r="31.5"
                  stroke="url(#proOrbGrad)"
                  strokeWidth="4.5"
                  fill="none"
                />
              </Svg>
            </Animated.View>

            {/* Disco interior oscuro-dorado + aro punteado contra-rotando */}
            <View style={styles.orbInner}>
              <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, innerRingStyle]}>
                <Svg width={60} height={60} viewBox="0 0 60 60">
                  <Circle
                    cx="30"
                    cy="30"
                    r="27"
                    stroke="rgba(255, 224, 102, 0.42)"
                    strokeWidth="1.6"
                    strokeDasharray="6 6"
                    fill="none"
                  />
                </Svg>
              </Animated.View>

              {/* Byte con corona vivo y alegre */}
              <Animated.View style={byteStyle}>
                <ByteWidget
                  mood="celebrando"
                  size={52}
                  accessoryId="acc_crown"
                  auraId={null}
                />
              </Animated.View>
            </View>
          </View>
        </Animated.View>

        {/* Pastilla PRO dorada con brillo animado */}
        <View style={styles.proPill}>
          <Animated.View pointerEvents="none" style={[styles.shimmerBar, shimmerStyle]} />
          <Text style={styles.proPillText}>{isProActive ? 'PRO ✓' : 'PRO'}</Text>
        </View>
      </Animated.View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  halo: {
    position: 'absolute',
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 3,
    borderColor: UI_COLORS.googleYellow,
  },
  sparkTopRight: {
    position: 'absolute',
    top: -4,
    right: -4,
    zIndex: 10,
  },
  sparkTopLeft: {
    position: 'absolute',
    top: 6,
    left: -5,
    zIndex: 10,
  },
  orbShadow: {
    borderRadius: 36,
    paddingBottom: 4,
    backgroundColor: UI_COLORS.amberBrown,
    shadowColor: UI_COLORS.amber,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.38,
    shadowRadius: 12,
    elevation: 8,
  },
  orbOuter: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: UI_COLORS.bgIndigoDeep,
  },
  orbInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: UI_COLORS.bgIndigoDeep,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  proPill: {
    marginTop: -11,
    paddingHorizontal: 11,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: UI_COLORS.googleYellow,
    borderWidth: 2,
    borderColor: UI_COLORS.white,
    borderBottomWidth: 3,
    borderBottomColor: UI_COLORS.amberShadow,
    overflow: 'hidden',
    elevation: 9,
  },
  shimmerBar: {
    position: 'absolute',
    top: -10,
    bottom: -10,
    width: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.62)',
  },
  proPillText: {
    color: UI_COLORS.bgIndigoDeep,
    fontSize: 10.5,
    fontWeight: '900',
    letterSpacing: 0.7,
  },
});
