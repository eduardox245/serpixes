import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Path,
  Polygon,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';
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
import { useSelvaTheme } from '../theme/ThemeProvider';
import { useOptionalAppProgress } from '../../core/storage/useAppProgress';

/**
 * Estados situacionales de ByteWidget.
 * Interfaz limpia compatible con Rive si el usuario aporta archivos .riv más adelante.
 */
export type ByteMood =
  | 'idle'
  | 'feliz'
  | 'pensando'
  | 'celebrando'
  | 'equivocado'
  | 'suplica'
  | 'fuego';

interface ByteWidgetProps {
  mood?: ByteMood;
  size?: number;
  auraId?: string | null;
  accessoryId?: string | null;
  accessibilityLabel?: string;
}

const AURA_COLORS: Record<string, { ring: string; core: string; spark: string }> = {
  aura_streak_fire: { ring: '#FF8A00', core: '#FDE047', spark: '#FFF3B0' },
  aura_emerald_code: { ring: '#19E3A0', core: '#38BDF8', spark: '#C9FFEA' },
  aura_galaxy_neon: { ring: '#E879F9', core: '#7E4BDB', spark: '#F5D0FE' },
  aura_gold_crown: { ring: '#FBBF24', core: '#FEF08A', spark: '#FFFFFF' },
};

/**
 * Byte cartoon sin contornos negros, animado 100 % en el hilo nativo de UI (Reanimated)
 * sin intervalos en JS ni re-renders periódicos, para fluidez constante de 60 fps.
 */
export function ByteWidget({
  mood = 'idle',
  size = 104,
  auraId,
  accessoryId,
  accessibilityLabel,
}: ByteWidgetProps) {
  const { reducedMotion } = useSelvaTheme();
  const appProgress = useOptionalAppProgress();
  const resolvedAura = auraId !== undefined ? auraId : appProgress?.progress.equippedAura ?? null;
  const resolvedAccessory =
    accessoryId !== undefined ? accessoryId : appProgress?.progress.equippedAccessory ?? null;
  const aura = resolvedAura ? AURA_COLORS[resolvedAura] : null;
  const [fireStage, setFireStage] = useState<'charge' | 'blaze' | 'cool'>('cool');

  const bodyY = useSharedValue(0);
  const bodyScaleX = useSharedValue(1);
  const bodyScaleY = useSharedValue(1);
  const headRotate = useSharedValue(0);
  const tailRotate = useSharedValue(0);
  const beanieY = useSharedValue(0);

  const eyeScaleY = useSharedValue(1);
  const pupilX = useSharedValue(0);
  const tongueScaleY = useSharedValue(0);

  const flameScale = useSharedValue(0.95);
  const auraRotate = useSharedValue(0);
  const auraPulse = useSharedValue(1);
  const shadesY = useSharedValue(-60);
  const shadesOpacity = useSharedValue(0);
  const sweatY = useSharedValue(-4);
  const sweatOpacity = useSharedValue(0);

  // Secuencia animada de 3 fases en modo "fuego" (lentes, calor y sudor) para celebrar rachas activas
  useEffect(() => {
    if (mood !== 'fuego') {
      setFireStage('cool');
      shadesOpacity.value = 0;
      shadesY.value = -60;
      return;
    }
    if (reducedMotion) {
      setFireStage('cool');
      shadesOpacity.value = 1;
      shadesY.value = 0;
      return;
    }

    setFireStage('charge');
    shadesOpacity.value = 0;
    shadesY.value = -60;

    const t1 = setTimeout(() => setFireStage('blaze'), 580);
    const t2 = setTimeout(() => {
      setFireStage('cool');
      shadesOpacity.value = withTiming(1, { duration: 120 });
      shadesY.value = withSpring(0, { damping: 11, stiffness: 220 });
    }, 1220);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [mood, reducedMotion, shadesOpacity, shadesY]);

  // Rotación y pulso suave del aura en hilo nativo UI (60 fps)
  useEffect(() => {
    if (!resolvedAura || reducedMotion) {
      auraRotate.value = 0;
      auraPulse.value = 1;
      return;
    }
    auraRotate.value = 0;
    auraRotate.value = withRepeat(
      withTiming(360, { duration: 9000, easing: Easing.linear }),
      -1,
      false
    );
    auraPulse.value = withRepeat(
      withSequence(
        withTiming(1.07, { duration: 1200, easing: Easing.inOut(Easing.sin) }),
        withTiming(0.96, { duration: 1200, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      false
    );
  }, [resolvedAura, reducedMotion, auraRotate, auraPulse]);

  // Todas las animaciones continuas corren 100 % en UI thread (0 setState, 0 trabas)
  useEffect(() => {
    if (reducedMotion) {
      bodyY.value = 0;
      bodyScaleX.value = 1;
      bodyScaleY.value = 1;
      headRotate.value = 0;
      tailRotate.value = 0;
      beanieY.value = 0;
      eyeScaleY.value = 1;
      pupilX.value = 0;
      tongueScaleY.value = 0;
      sweatOpacity.value = 0;
      return;
    }

    sweatOpacity.value = 0;
    tongueScaleY.value = 0;

    // Parpadeo orgánico 100 % en hilo UI
    if (mood === 'idle' || mood === 'suplica' || mood === 'pensando') {
      eyeScaleY.value = withRepeat(
        withSequence(
          withDelay(2700, withTiming(0.06, { duration: 65, easing: Easing.in(Easing.quad) })),
          withTiming(1, { duration: 85, easing: Easing.out(Easing.quad) })
        ),
        -1,
        false
      );
    } else {
      eyeScaleY.value = 1;
    }

    // Colita moviéndose suavemente siempre en hilo UI
    tailRotate.value = withRepeat(
      withSequence(
        withTiming(9, {
          duration: mood === 'celebrando' ? 260 : 900,
          easing: Easing.inOut(Easing.sin),
        }),
        withTiming(-7, {
          duration: mood === 'celebrando' ? 260 : 900,
          easing: Easing.inOut(Easing.sin),
        })
      ),
      -1,
      true
    );

    if (mood === 'fuego') {
      flameScale.value = withRepeat(
        withSequence(
          withTiming(1.07, { duration: 320, easing: Easing.inOut(Easing.sin) }),
          withTiming(0.96, { duration: 320, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        true
      );
      bodyY.value = withRepeat(
        withSequence(
          withTiming(-6, { duration: 540, easing: Easing.inOut(Easing.sin) }),
          withTiming(0, { duration: 540, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        false
      );
      bodyScaleX.value = withSpring(fireStage === 'charge' ? 0.88 : 1.02, { damping: 12 });
      bodyScaleY.value = withSpring(fireStage === 'charge' ? 0.88 : 1.02, { damping: 12 });
      headRotate.value = withTiming(0, { duration: 220 });
      beanieY.value = withDelay(
        80,
        withRepeat(
          withSequence(withTiming(-3, { duration: 540 }), withTiming(0.5, { duration: 540 })),
          -1,
          false
        )
      );
      pupilX.value = 0;
    } else if (mood === 'celebrando' || mood === 'feliz') {
      const h = mood === 'celebrando' ? -11 : -6;
      const dur = mood === 'celebrando' ? 300 : 480;
      bodyY.value = withRepeat(
        withSequence(
          withTiming(h, { duration: dur, easing: Easing.out(Easing.cubic) }),
          withTiming(0, { duration: dur, easing: Easing.in(Easing.cubic) })
        ),
        -1,
        false
      );
      bodyScaleX.value = withRepeat(
        withSequence(withTiming(0.95, { duration: dur }), withTiming(1.05, { duration: dur })),
        -1,
        false
      );
      bodyScaleY.value = withRepeat(
        withSequence(withTiming(1.06, { duration: dur }), withTiming(0.94, { duration: dur })),
        -1,
        false
      );
      headRotate.value = withRepeat(
        withSequence(
          withTiming(-3.5, { duration: dur, easing: Easing.inOut(Easing.sin) }),
          withTiming(3.5, { duration: dur, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        true
      );
      beanieY.value = withDelay(
        70,
        withRepeat(
          withSequence(withTiming(-4, { duration: dur }), withTiming(1, { duration: dur })),
          -1,
          false
        )
      );
      pupilX.value = 0;
    } else if (mood === 'equivocado') {
      bodyY.value = withTiming(3, { duration: 180 });
      bodyScaleX.value = withSpring(1.05, { damping: 12 });
      bodyScaleY.value = withSpring(0.94, { damping: 12 });
      headRotate.value = withRepeat(
        withSequence(
          withTiming(-5, { duration: 180, easing: Easing.inOut(Easing.sin) }),
          withTiming(5, { duration: 180, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        true
      );
      sweatOpacity.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 180 }),
          withTiming(1, { duration: 550 }),
          withTiming(0, { duration: 250 })
        ),
        -1,
        false
      );
      sweatY.value = withRepeat(
        withSequence(
          withTiming(-4, { duration: 10 }),
          withTiming(15, { duration: 960, easing: Easing.in(Easing.quad) })
        ),
        -1,
        false
      );
      beanieY.value = 0;
      pupilX.value = 0;
    } else if (mood === 'pensando') {
      bodyY.value = withRepeat(
        withSequence(
          withTiming(-3, { duration: 1200, easing: Easing.inOut(Easing.sin) }),
          withTiming(0, { duration: 1200, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        false
      );
      pupilX.value = withRepeat(
        withSequence(
          withTiming(3.4, { duration: 900, easing: Easing.inOut(Easing.sin) }),
          withTiming(-2.2, { duration: 1000, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        true
      );
      headRotate.value = withRepeat(
        withSequence(
          withTiming(-4, { duration: 1200, easing: Easing.inOut(Easing.sin) }),
          withTiming(2, { duration: 1200, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        true
      );
      bodyScaleX.value = 1;
      bodyScaleY.value = 1;
      beanieY.value = 0;
    } else {
      // Idle / Suplica: respiración súper fluida + mirada suave + lengüita periódica (100 % hilo UI)
      bodyY.value = withRepeat(
        withSequence(
          withTiming(mood === 'suplica' ? -5 : -3.5, {
            duration: 1350,
            easing: Easing.inOut(Easing.sin),
          }),
          withTiming(0, { duration: 1350, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        false
      );
      bodyScaleX.value = withRepeat(
        withSequence(
          withTiming(0.985, { duration: 1350, easing: Easing.inOut(Easing.sin) }),
          withTiming(1.018, { duration: 1350, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        false
      );
      bodyScaleY.value = withRepeat(
        withSequence(
          withTiming(1.018, { duration: 1350, easing: Easing.inOut(Easing.sin) }),
          withTiming(0.985, { duration: 1350, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        false
      );
      beanieY.value = withDelay(
        90,
        withRepeat(
          withSequence(
            withTiming(-2, { duration: 1350, easing: Easing.inOut(Easing.sin) }),
            withTiming(0.5, { duration: 1350, easing: Easing.inOut(Easing.sin) })
          ),
          -1,
          false
        )
      );
      pupilX.value = withRepeat(
        withSequence(
          withDelay(2400, withTiming(3.2, { duration: 380, easing: Easing.inOut(Easing.cubic) })),
          withDelay(1100, withTiming(0, { duration: 380, easing: Easing.inOut(Easing.cubic) })),
          withDelay(2200, withTiming(-2.6, { duration: 380, easing: Easing.inOut(Easing.cubic) })),
          withDelay(900, withTiming(0, { duration: 380, easing: Easing.inOut(Easing.cubic) }))
        ),
        -1,
        false
      );
      headRotate.value = withRepeat(
        withSequence(
          withDelay(2400, withTiming(3.5, { duration: 420, easing: Easing.inOut(Easing.cubic) })),
          withDelay(1100, withTiming(0, { duration: 420, easing: Easing.inOut(Easing.cubic) })),
          withDelay(2200, withTiming(-3, { duration: 420, easing: Easing.inOut(Easing.cubic) })),
          withDelay(900, withTiming(0, { duration: 420, easing: Easing.inOut(Easing.cubic) }))
        ),
        -1,
        false
      );
      tongueScaleY.value = withRepeat(
        withSequence(
          withDelay(4200, withTiming(1, { duration: 140, easing: Easing.out(Easing.cubic) })),
          withDelay(480, withTiming(0, { duration: 160, easing: Easing.in(Easing.cubic) }))
        ),
        -1,
        false
      );
    }
  }, [
    mood,
    fireStage,
    reducedMotion,
    bodyY,
    bodyScaleX,
    bodyScaleY,
    headRotate,
    tailRotate,
    beanieY,
    eyeScaleY,
    pupilX,
    tongueScaleY,
    flameScale,
    sweatOpacity,
    sweatY,
  ]);

  const bodyAnim = useAnimatedStyle(() => ({
    transform: [
      { translateY: bodyY.value },
      { scaleX: bodyScaleX.value },
      { scaleY: bodyScaleY.value },
    ],
  }));
  const headAnim = useAnimatedStyle(() => ({
    transform: [{ rotate: `${headRotate.value}deg` }],
  }));
  const tailAnim = useAnimatedStyle(() => ({
    transform: [{ rotate: `${tailRotate.value}deg` }],
  }));
  const beanieAnim = useAnimatedStyle(() => ({
    transform: [{ translateY: beanieY.value }],
  }));
  const eyesAnim = useAnimatedStyle(() => ({
    transform: [{ translateX: pupilX.value }, { scaleY: eyeScaleY.value }],
  }));
  const tongueAnim = useAnimatedStyle(() => ({
    transform: [{ scaleY: tongueScaleY.value }],
    opacity: tongueScaleY.value > 0.05 ? 1 : 0,
  }));
  const flameAnim = useAnimatedStyle(() => ({
    transform: [{ scale: flameScale.value }],
  }));
  const auraSpinAnim = useAnimatedStyle(() => ({
    transform: [{ rotate: `${auraRotate.value}deg` }],
  }));
  const auraPulseAnim = useAnimatedStyle(() => ({
    transform: [{ scale: auraPulse.value }],
  }));
  const shadesAnim = useAnimatedStyle(() => ({
    opacity: shadesOpacity.value,
    transform: [{ translateY: shadesY.value }],
  }));
  const sweatAnim = useAnimatedStyle(() => ({
    opacity: sweatOpacity.value,
    transform: [{ translateY: sweatY.value }],
  }));
  const shadowAnim = useAnimatedStyle(() => {
    const s = 1 + bodyY.value * 0.015;
    return {
      transform: [{ scaleX: s }, { scaleY: s }],
      opacity: Math.max(0.08, 0.16 + bodyY.value * 0.008),
    };
  });

  const isFire = mood === 'fuego';
  const isFireGlowing = isFire && fireStage !== 'charge';
  const skinMain = isFire ? '#FF8A00' : '#34E89E';
  const skinDeep = isFire ? '#EA580C' : '#15BA77';
  const skinLight = isFire ? '#FDE047' : '#7BF5C2';
  const bellyMain = isFire ? '#FEF08A' : '#FFF7D6';
  const bellyLine = isFire ? '#F59E0B' : '#E7D69C';

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel ?? `Byte en estado ${mood}`}
      style={[styles.outer, { width: size, height: size }]}
    >
      {aura && !isFire && (
        <Animated.View
          pointerEvents="none"
          style={[
            {
              position: 'absolute',
              width: size * 1.24,
              height: size * 1.24,
              alignItems: 'center',
              justifyContent: 'center',
            },
            auraPulseAnim,
          ]}
        >
          {/* Resplandor radial luminoso */}
          <Svg
            width={size * 1.24}
            height={size * 1.24}
            viewBox="0 0 140 140"
            style={StyleSheet.absoluteFill}
          >
            <Defs>
              <RadialGradient id={`auraGlow_${resolvedAura}`} cx="50%" cy="50%" rx="50%" ry="50%">
                <Stop offset="0%" stopColor={aura.core} stopOpacity="0.62" />
                <Stop offset="55%" stopColor={aura.ring} stopOpacity="0.34" />
                <Stop offset="100%" stopColor={aura.ring} stopOpacity="0" />
              </RadialGradient>
            </Defs>
            <Circle cx="70" cy="70" r="66" fill={`url(#auraGlow_${resolvedAura})`} />
          </Svg>

          {/* Anillo energético giratorio único por cada aura */}
          <Animated.View style={[StyleSheet.absoluteFill, auraSpinAnim]}>
            <Svg width={size * 1.24} height={size * 1.24} viewBox="0 0 140 140" fill="none">
              {resolvedAura === 'aura_streak_fire' && (
                <G>
                  <Circle
                    cx="70"
                    cy="70"
                    r="52"
                    stroke="#FF8A00"
                    strokeWidth="2.8"
                    strokeDasharray="18 10 6 10"
                    strokeLinecap="round"
                  />
                  <Circle
                    cx="70"
                    cy="70"
                    r="44"
                    stroke="#FDE047"
                    strokeWidth="1.8"
                    strokeDasharray="8 16"
                    opacity={0.85}
                  />
                  <Circle cx="70" cy="14" r="4.5" fill="#FDE047" />
                  <Circle cx="122" cy="70" r="3.5" fill="#FF8A00" />
                  <Circle cx="70" cy="126" r="4" fill="#FBBF24" />
                  <Circle cx="18" cy="70" r="3.2" fill="#FFF3B0" />
                </G>
              )}

              {resolvedAura === 'aura_emerald_code' && (
                <G>
                  <Polygon
                    points="70,14 119,42 119,98 70,126 21,98 21,42"
                    stroke="#19E3A0"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                    opacity={0.9}
                  />
                  <Circle
                    cx="70"
                    cy="70"
                    r="46"
                    stroke="#38BDF8"
                    strokeWidth="2"
                    strokeDasharray="12 10"
                    strokeLinecap="round"
                  />
                  <Circle cx="70" cy="14" r="4" fill="#C9FFEA" />
                  <Circle cx="119" cy="42" r="3.5" fill="#38BDF8" />
                  <Circle cx="119" cy="98" r="4" fill="#19E3A0" />
                  <Circle cx="70" cy="126" r="3.5" fill="#38BDF8" />
                  <Circle cx="21" cy="98" r="4" fill="#C9FFEA" />
                  <Circle cx="21" cy="42" r="3.5" fill="#19E3A0" />
                </G>
              )}

              {resolvedAura === 'aura_galaxy_neon' && (
                <G>
                  <Ellipse
                    cx="70"
                    cy="70"
                    rx="58"
                    ry="40"
                    stroke="#E879F9"
                    strokeWidth="2.4"
                    opacity={0.9}
                  />
                  <Ellipse
                    cx="70"
                    cy="70"
                    rx="40"
                    ry="58"
                    stroke="#38BDF8"
                    strokeWidth="2"
                    strokeDasharray="14 8"
                    opacity={0.85}
                  />
                  <Polygon points="70,8 73,16 81,19 73,22 70,30 67,22 59,19 67,16" fill="#F5D0FE" />
                  <Polygon points="122,64 124,69 129,71 124,73 122,78 120,73 115,71 120,69" fill="#38BDF8" />
                  <Circle cx="24" cy="96" r="3.8" fill="#E879F9" />
                  <Circle cx="108" cy="28" r="3.2" fill="#FFFFFF" />
                </G>
              )}

              {resolvedAura === 'aura_gold_crown' && (
                <G>
                  <Circle
                    cx="70"
                    cy="70"
                    r="52"
                    stroke="#FBBF24"
                    strokeWidth="2.8"
                  />
                  <Circle
                    cx="70"
                    cy="70"
                    r="44"
                    stroke="#FEF08A"
                    strokeWidth="1.6"
                    strokeDasharray="4 8"
                  />
                  <Polygon points="70,7 73,16 82,19 73,22 70,31 67,22 58,19 67,16" fill="#FFFFFF" />
                  <Polygon points="70,109 73,118 82,121 73,124 70,133 67,124 58,121 67,118" fill="#FEF08A" />
                  <Polygon points="19,61 21,67 27,69 21,71 19,77 17,71 11,69 17,67" fill="#FBBF24" />
                  <Polygon points="121,61 123,67 129,69 123,71 121,77 119,71 113,69 119,67" fill="#FBBF24" />
                </G>
              )}
            </Svg>
          </Animated.View>
        </Animated.View>
      )}

      {isFire && (
        <Animated.View style={[StyleSheet.absoluteFill, flameAnim]} pointerEvents="none">
          <Svg width={size} height={size} viewBox="0 0 128 128" fill="none">
            {fireStage === 'charge' ? (
              <G>
                <Circle cx="64" cy="68" r="46" fill="#FDE047" opacity={0.92} />
                <Circle cx="64" cy="68" r="37" fill="#FF9600" />
              </G>
            ) : (
              <G>
                <Path
                  d="M58 8C86 5 112 18 119 37C107 43 105 51 111 60C117 70 113 86 102 98C90 112 72 117 52 115C28 112 14 92 17 65C19 36 35 12 58 8Z"
                  fill="#FFE047"
                />
                <Path
                  d="M60 21C80 19 98 30 103 47C108 63 99 86 85 98C71 108 51 109 37 99C24 89 23 68 30 50C37 32 48 23 60 21Z"
                  fill="#FF9600"
                />
              </G>
            )}
          </Svg>
        </Animated.View>
      )}

      {!isFire && (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.groundShadow,
            shadowAnim,
            {
              width: size * 0.6,
              height: Math.max(7, size * 0.085),
              bottom: size * 0.03,
            },
          ]}
        />
      )}

      <Animated.View style={[StyleSheet.absoluteFill, bodyAnim]}>
        <Animated.View style={[StyleSheet.absoluteFill, tailAnim]}>
          <Svg width={size} height={size} viewBox="0 0 128 128" fill="none">
            <Path
              d="M84 96C98 96 109 86 110 73C111 66 106 62 102 65C98 68 100 77 94 82C89 86 84 86 80 86Z"
              fill={skinDeep}
            />
            <Path
              d="M86 93C97 93 105 85 106 74C106 69 103 67 101 69C98 72 99 79 93 84C89 87 85 87 82 87Z"
              fill={skinMain}
            />
          </Svg>
        </Animated.View>

        <Svg width={size} height={size} viewBox="0 0 128 128" fill="none">
          <Defs>
            <LinearGradient id="coilGrad" x1="24" y1="74" x2="100" y2="116" gradientUnits="userSpaceOnUse">
              <Stop offset="0" stopColor={skinMain} />
              <Stop offset="1" stopColor={skinDeep} />
            </LinearGradient>
          </Defs>
          <Ellipse cx="62" cy="100" rx="35" ry="15" fill={skinDeep} />
          <Ellipse cx="60" cy="97" rx="33" ry="13.5" fill="url(#coilGrad)" />
          <Path
            d="M44 74C44 68 80 68 80 74L83 96C83 105 73 110 62 110C51 110 41 105 41 96Z"
            fill={skinDeep}
          />
          <Path
            d="M46 74C46 69 78 69 78 74L80 95C80 103 72 108 62 108C52 108 44 103 44 95Z"
            fill={skinMain}
          />
          <Path
            d="M52 77C52 74 72 74 72 77L74 96C74 102 68 106 62 106C56 106 50 102 50 96Z"
            fill={bellyMain}
          />
          <Path d="M53 86Q62 89 71 86" stroke={bellyLine} strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <Path d="M52 94Q62 97 72 94" stroke={bellyLine} strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <Path d="M54 101Q62 104 70 101" stroke={bellyLine} strokeWidth="2.2" strokeLinecap="round" fill="none" />

          {/* Bufanda Dev alrededor del cuello */}
          {resolvedAccessory === 'acc_scarf' && (
            <G>
              <Rect x="40" y="73" width="48" height="11" rx="5.5" fill="#7E4BDB" />
              <Rect x="47" y="73" width="7" height="11" fill="#19E3A0" />
              <Rect x="64" y="73" width="7" height="11" fill="#19E3A0" />
              <Path d="M74 81L85 83L82 100L72 98Z" fill="#6D3BD6" />
              <Path d="M73 91L83.5 92.5" stroke="#19E3A0" strokeWidth="3.2" />
            </G>
          )}
        </Svg>

        <Animated.View style={[StyleSheet.absoluteFill, headAnim]}>
          <Svg width={size} height={size} viewBox="0 0 128 128" fill="none">
            <Path
              d="M27 59C27 42 42 33 64 33C86 33 101 42 101 59C101 73 87 82 64 82C41 82 27 73 27 59Z"
              fill={skinDeep}
            />
            <Path
              d="M28 57C28 41 42 32 64 32C86 32 100 41 100 57C100 70 86 78 64 78C42 78 28 70 28 57Z"
              fill={skinMain}
            />
            <Ellipse cx="50" cy="43" rx="11" ry="4.5" fill={skinLight} opacity={0.55} />
            <Path
              d="M36 65C36 59 48 58 64 58C80 58 92 59 92 65C92 73 79 77 64 77C49 77 36 73 36 65Z"
              fill={bellyMain}
              opacity={0.78}
            />
            <Circle cx="59.5" cy="61.5" r="1.5" fill={skinDeep} />
            <Circle cx="68.5" cy="61.5" r="1.5" fill={skinDeep} />

            {!isFire && (
              <G>
                <Ellipse
                  cx="39"
                  cy="65"
                  rx={mood === 'suplica' ? 6.5 : 5}
                  ry={mood === 'suplica' ? 3.8 : 2.8}
                  fill="#FB7185"
                  opacity={mood === 'suplica' ? 0.72 : 0.45}
                />
                <Ellipse
                  cx="89"
                  cy="65"
                  rx={mood === 'suplica' ? 6.5 : 5}
                  ry={mood === 'suplica' ? 3.8 : 2.8}
                  fill="#FB7185"
                  opacity={mood === 'suplica' ? 0.72 : 0.45}
                />
              </G>
            )}

            {mood === 'feliz' || mood === 'celebrando' ? (
              <G>
                <Path d="M54 66H74C74 73 69.5 76 64 76C58.5 76 54 73 54 66Z" fill="#0F172A" />
                <Ellipse cx="64" cy="73.5" rx="5.5" ry="2.5" fill="#FB7185" />
              </G>
            ) : mood === 'equivocado' ? (
              <Path
                d="M55 70Q59.5 66 64 70Q68.5 74 73 70"
                stroke="#0F172A"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
            ) : mood === 'suplica' ? (
              <Path
                d="M59 69Q64 66.5 69 69"
                stroke="#0F172A"
                strokeWidth="2.8"
                strokeLinecap="round"
                fill="none"
              />
            ) : isFire ? (
              <Path
                d="M55 68Q64 74 74 67"
                stroke="#FFFBEB"
                strokeWidth="3.2"
                strokeLinecap="round"
                fill="none"
              />
            ) : (
              <Path
                d="M56 67Q64 73 72 67"
                stroke="#0F172A"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
            )}
          </Svg>

          <Animated.View style={[StyleSheet.absoluteFill, tongueAnim]} pointerEvents="none">
            <Svg width={size} height={size} viewBox="0 0 128 128" fill="none">
              <Path d="M61.5 69H66.5V77L69 81L64 78.2L59 81L61.5 77Z" fill="#FB7185" />
            </Svg>
          </Animated.View>

          <Animated.View style={[StyleSheet.absoluteFill, eyesAnim]}>
            <Svg width={size} height={size} viewBox="0 0 128 128" fill="none">
              {isFire && fireStage === 'charge' ? (
                <G>
                  <Path
                    d="M42 52L52 56L42 60"
                    stroke="#7C2D12"
                    strokeWidth="3.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <Path
                    d="M86 52L76 56L86 60"
                    stroke="#7C2D12"
                    strokeWidth="3.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </G>
              ) : isFireGlowing ? (
                <G>
                  <Ellipse cx="48" cy="54" rx="7.5" ry="5" fill="#FFFFFF" />
                  <Ellipse cx="80" cy="54" rx="7.5" ry="5" fill="#FFFFFF" />
                </G>
              ) : mood === 'feliz' || mood === 'celebrando' ? (
                <G>
                  <Path d="M41 56Q48 47 55 56" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" fill="none" />
                  <Path d="M73 56Q80 47 87 56" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" fill="none" />
                </G>
              ) : mood === 'equivocado' ? (
                <G>
                  <Path d="M43 50L53 60M53 50L43 60" stroke="#0F172A" strokeWidth="3.6" strokeLinecap="round" />
                  <Path d="M75 50L85 60M85 50L75 60" stroke="#0F172A" strokeWidth="3.6" strokeLinecap="round" />
                </G>
              ) : mood === 'suplica' ? (
                <G>
                  <Circle cx="48" cy="54" r="10.5" fill="#FFFFFF" />
                  <Circle cx="80" cy="54" r="10.5" fill="#FFFFFF" />
                  <Circle cx="48.5" cy="54" r="8.2" fill="#0F172A" />
                  <Circle cx="79.5" cy="54" r="8.2" fill="#0F172A" />
                  <Circle cx="45.5" cy="50.8" r="3.2" fill="#FFFFFF" />
                  <Circle cx="76.5" cy="50.8" r="3.2" fill="#FFFFFF" />
                  <Circle cx="51.5" cy="57.2" r="1.6" fill="#FFFFFF" />
                  <Circle cx="82.5" cy="57.2" r="1.6" fill="#FFFFFF" />
                </G>
              ) : mood === 'pensando' ? (
                <G>
                  <Circle cx="48" cy="54" r="9.5" fill="#FFFFFF" />
                  <Circle cx="50" cy="53" r="6.2" fill="#0F172A" />
                  <Circle cx="48" cy="50.8" r="2.2" fill="#FFFFFF" />
                  <Circle cx="80" cy="54" r="9.5" fill="#FFFFFF" />
                  <Circle cx="82" cy="53" r="6.2" fill="#0F172A" />
                  <Circle cx="80" cy="50.8" r="2.2" fill="#FFFFFF" />
                  <Path d="M70 46H90L88 52H72Z" fill={skinMain} />
                </G>
              ) : (
                <G>
                  <Circle cx="48" cy="54" r="9.8" fill="#FFFFFF" />
                  <Circle cx="80" cy="54" r="9.8" fill="#FFFFFF" />
                  <Circle cx="48.5" cy="54" r="6.8" fill="#0F172A" />
                  <Circle cx="79.5" cy="54" r="6.8" fill="#0F172A" />
                  <Circle cx="46.2" cy="51.5" r="2.6" fill="#FFFFFF" />
                  <Circle cx="77.2" cy="51.5" r="2.6" fill="#FFFFFF" />
                  <Circle cx="51" cy="56.8" r="1.3" fill="#FFFFFF" />
                  <Circle cx="82" cy="56.8" r="1.3" fill="#FFFFFF" />
                </G>
              )}
            </Svg>
          </Animated.View>

          <Animated.View style={[StyleSheet.absoluteFill, beanieAnim]}>
            <Svg width={size} height={size} viewBox="0 0 128 128" fill="none">
              <Path d="M35 42C36 21 48 12 64 12C80 12 92 21 93 42Z" fill="#8B5CF6" />
              <Path d="M48 18C46 25 45 32 45 38" stroke="#A78BFA" strokeWidth="2.4" strokeLinecap="round" opacity={0.55} />
              <Path d="M64 14V38" stroke="#A78BFA" strokeWidth="2.4" strokeLinecap="round" opacity={0.45} />
              <Path d="M80 18C82 25 83 32 83 38" stroke="#A78BFA" strokeWidth="2.4" strokeLinecap="round" opacity={0.55} />
              <Rect x="32" y="33" width="64" height="13" rx="6.5" fill="#7C3AED" />
              <Polygon points="64,35.5 68.5,39.5 64,43.5 59.5,39.5" fill="#FBBF24" />

              {/* Corona Real */}
              {resolvedAccessory === 'acc_crown' && (
                <G>
                  <Path
                    d="M44 26L48 9L57 18L64 5L71 18L80 9L84 26Z"
                    fill="#FBBF24"
                  />
                  <Rect x="44" y="23" width="40" height="5.5" rx="2.5" fill="#D97706" />
                  <Circle cx="64" cy="18" r="3" fill="#FF5E7E" />
                  <Circle cx="52" cy="20" r="2" fill="#38BDF8" />
                  <Circle cx="76" cy="20" r="2" fill="#38BDF8" />
                </G>
              )}

              {/* Audífonos Gamer */}
              {resolvedAccessory === 'acc_headphones' && (
                <G>
                  <Path
                    d="M25 56C25 22 40 9 64 9C88 9 103 22 103 56"
                    stroke="#38BDF8"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <Path
                    d="M29 52C29 24 43 13 64 13C85 13 99 24 99 52"
                    stroke="#7E4BDB"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <Rect x="18" y="45" width="12" height="22" rx="6" fill="#1E1B4B" />
                  <Rect x="21" y="48" width="5" height="16" rx="2.5" fill="#38BDF8" />
                  <Rect x="98" y="45" width="12" height="22" rx="6" fill="#1E1B4B" />
                  <Rect x="102" y="48" width="5" height="16" rx="2.5" fill="#38BDF8" />
                </G>
              )}
            </Svg>
          </Animated.View>

          {/* Lentes Pro equipados (cuando no está en animación de fuego) */}
          {!isFire && resolvedAccessory === 'acc_shades' && (
            <View style={StyleSheet.absoluteFill} pointerEvents="none">
              <Svg width={size} height={size} viewBox="0 0 128 128" fill="none">
                <Path
                  d="M32 47H96L92 63C91 66 88 67 83 67H70C67 67 65 64 64 60C63 64 61 67 58 67H45C40 67 37 66 36 63L32 47Z"
                  fill="#0F172A"
                />
                <Path d="M42 50L49 63" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" opacity={0.9} />
                <Path d="M73 50L80 63" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" opacity={0.9} />
              </Svg>
            </View>
          )}

          {/* Monóculo Detective */}
          {!isFire && resolvedAccessory === 'acc_monocle' && (
            <View style={StyleSheet.absoluteFill} pointerEvents="none">
              <Svg width={size} height={size} viewBox="0 0 128 128" fill="none">
                <Circle
                  cx="80"
                  cy="54"
                  r="12"
                  fill="rgba(56, 189, 248, 0.22)"
                  stroke="#FBBF24"
                  strokeWidth="3.2"
                />
                <Path
                  d="M91 58C95 66 93 74 88 79"
                  stroke="#FBBF24"
                  strokeWidth="2"
                  strokeDasharray="2.5 2.5"
                  fill="none"
                />
              </Svg>
            </View>
          )}

          {isFire && (
            <Animated.View style={[StyleSheet.absoluteFill, shadesAnim]} pointerEvents="none">
              <Svg width={size} height={size} viewBox="0 0 128 128" fill="none">
                <Path
                  d="M32 47H96L92 63C91 66 88 67 83 67H70C67 67 65 64 64 60C63 64 61 67 58 67H45C40 67 37 66 36 63L32 47Z"
                  fill="#0F172A"
                />
                <Path d="M42 50L49 63" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity={0.85} />
                <Path d="M73 50L80 63" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity={0.85} />
              </Svg>
            </Animated.View>
          )}

          {mood === 'equivocado' && (
            <Animated.View style={[StyleSheet.absoluteFill, sweatAnim]} pointerEvents="none">
              <Svg width={size} height={size} viewBox="0 0 128 128" fill="none">
                <Path
                  d="M98 40C98 40 105 50 105 55C105 59 102 62 98 62C94 62 91 59 91 55C91 50 98 40 98 40Z"
                  fill="#38BDF8"
                />
              </Svg>
            </Animated.View>
          )}
        </Animated.View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },
  auraRing: {
    position: 'absolute',
    borderWidth: 2.5,
  },
  groundShadow: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: '#0F172A',
  },
});
