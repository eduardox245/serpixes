import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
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
import { ByteWidget } from './ByteWidget';
import { GemCrystalSprite } from './GameHudSprites';
import { UI_COLORS } from '../theme/tokens';

const CONFETTI_COLORS = [UI_COLORS.violetRoyal, UI_COLORS.mint, UI_COLORS.sky, UI_COLORS.gold, UI_COLORS.pinkSoft, UI_COLORS.violetSoft];

const CONFETTI_PIECES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  leftPct: 6 + ((i * 19) % 88),
  delay: (i % 7) * 55,
  duration: 1150 + (i % 5) * 180,
  driftX: (i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 12),
  color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
  size: 7 + (i % 3) * 3,
}));

function ConfettiPiece({
  leftPct,
  delay,
  duration,
  driftX,
  color,
  size,
}: (typeof CONFETTI_PIECES)[number]) {
  const y = useSharedValue(-20);
  const x = useSharedValue(0);
  const rot = useSharedValue(0);
  const op = useSharedValue(0);

  useEffect(() => {
    op.value = withDelay(
      delay,
      withSequence(
        withTiming(1, { duration: 120 }),
        withDelay(duration - 380, withTiming(0, { duration: 260 }))
      )
    );
    y.value = withDelay(
      delay,
      withTiming(380, { duration, easing: Easing.out(Easing.quad) })
    );
    x.value = withDelay(
      delay,
      withTiming(driftX, { duration, easing: Easing.inOut(Easing.sin) })
    );
    rot.value = withDelay(delay, withTiming(360 * (driftX > 0 ? 1 : -1), { duration }));
  }, [delay, duration, driftX, op, rot, x, y]);

  const animStyle = useAnimatedStyle(() => ({
    opacity: op.value,
    transform: [
      { translateY: y.value },
      { translateX: x.value },
      { rotate: `${rot.value}deg` },
    ],
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.confettiPiece,
        {
          left: `${leftPct}%`,
          width: size,
          height: size * 0.65,
          backgroundColor: color,
        },
        animStyle,
      ]}
    />
  );
}

export function ConfettiBurst() {
  const { reducedMotion } = useSelvaTheme();
  if (reducedMotion) return null;
  return (
    <View style={styles.confettiWrap} pointerEvents="none">
      {CONFETTI_PIECES.map((p) => (
        <ConfettiPiece key={p.id} {...p} />
      ))}
    </View>
  );
}

export function ShimmerBarOverlay({ active }: { active: boolean }) {
  const { reducedMotion } = useSelvaTheme();
  const translateX = useSharedValue(-120);

  useEffect(() => {
    if (!active || reducedMotion) return;
    translateX.value = -120;
    translateX.value = withRepeat(
      withSequence(
        withTiming(340, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
        withDelay(1400, withTiming(-120, { duration: 0 }))
      ),
      -1,
      false
    );
  }, [active, reducedMotion, translateX]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }, { skewX: '-20deg' }],
  }));

  if (!active || reducedMotion) return null;

  return <Animated.View pointerEvents="none" style={[styles.shimmerBeam, animStyle]} />;
}

export function FlyingGemsOverlay({ triggerKey }: { triggerKey: number }) {
  const { reducedMotion } = useSelvaTheme();
  if (triggerKey <= 0 || reducedMotion) return null;
  return (
    <View style={styles.flyWrap} pointerEvents="none">
      {[0, 1, 2, 3, 4].map((idx) => (
        <FlyingGem key={`${triggerKey}-${idx}`} index={idx} />
      ))}
    </View>
  );
}

function FlyingGem({ index }: { index: number }) {
  const y = useSharedValue(0);
  const x = useSharedValue((index - 2) * 18);
  const scale = useSharedValue(0.4);
  const opacity = useSharedValue(0);

  useEffect(() => {
    const delay = index * 55;
    opacity.value = withDelay(
      delay,
      withSequence(
        withTiming(1, { duration: 120 }),
        withDelay(460, withTiming(0, { duration: 220 }))
      )
    );
    scale.value = withDelay(delay, withSpring(1, { damping: 14, stiffness: 260 }));
    y.value = withDelay(
      delay,
      withTiming(-155 - index * 10, { duration: 760, easing: Easing.out(Easing.cubic) })
    );
    x.value = withDelay(
      delay,
      withTiming(70 + index * 6, { duration: 760, easing: Easing.inOut(Easing.quad) })
    );
  }, [index, opacity, scale, x, y]);

  const animStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { translateX: x.value },
      { translateY: y.value },
      { scale: scale.value },
    ],
  }));

  return (
    <Animated.View style={[styles.flyItem, animStyle]}>
      <GemCrystalSprite size={22} />
    </Animated.View>
  );
}

export function SplashIntroOverlay({ onDone }: { onDone: () => void }) {
  const { reducedMotion } = useSelvaTheme();
  const opacity = useSharedValue(1);
  const scale = useSharedValue(reducedMotion ? 1 : 0.88);
  const haloScale = useSharedValue(0.85);

  useEffect(() => {
    if (reducedMotion) {
      const t = setTimeout(onDone, 350);
      return () => clearTimeout(t);
    }
    scale.value = withSpring(1, { damping: 16, stiffness: 210 });
    haloScale.value = withSequence(
      withTiming(1.12, { duration: 550, easing: Easing.out(Easing.quad) }),
      withTiming(1, { duration: 400 })
    );
    const fadeTimer = setTimeout(() => {
      opacity.value = withTiming(0, { duration: 280, easing: Easing.out(Easing.quad) });
    }, 850);
    const doneTimer = setTimeout(onDone, 1150);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [haloScale, onDone, opacity, reducedMotion, scale]);

  const rootStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const contentStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const haloStyle = useAnimatedStyle(() => ({
    transform: [{ scale: haloScale.value }],
  }));

  return (
    <Animated.View style={[styles.splashRoot, rootStyle]} pointerEvents="none">
      <Animated.View style={[styles.splashHalo, haloStyle]} />
      <Animated.View style={[styles.splashCenter, contentStyle]}>
        <ByteWidget mood="celebrando" size={136} />
        <Text style={styles.splashBrand}>Serpixes</Text>
        <Text style={styles.splashTag}>Aprende a programar jugando</Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  confettiWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 360,
    overflow: 'hidden',
    zIndex: 20,
  },
  confettiPiece: {
    position: 'absolute',
    top: 0,
    borderRadius: 3,
  },
  shimmerBeam: {
    position: 'absolute',
    top: -6,
    bottom: -6,
    width: 44,
    backgroundColor: 'rgba(255,255,255,0.34)',
  },
  flyWrap: {
    position: 'absolute',
    top: 120,
    right: 48,
    width: 100,
    height: 120,
    zIndex: 40,
  },
  flyItem: {
    position: 'absolute',
    top: 70,
    left: 20,
  },
  splashRoot: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: UI_COLORS.inkDark,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
  },
  splashHalo: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: 'rgba(126, 75, 219, 0.24)',
  },
  splashCenter: {
    alignItems: 'center',
    gap: 10,
  },
  splashBrand: {
    color: UI_COLORS.surfaceLight,
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: -0.8,
  },
  splashTag: {
    color: UI_COLORS.inkLavenderMuted,
    fontSize: 14,
    fontWeight: '700',
  },
});
