import React, { useEffect } from 'react';
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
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
import { useSelvaTheme } from '../theme/ThemeProvider';

// Curva de resorte ultra ágil estilo iOS / iPhone (respuesta instantánea a 60-120 fps)
const IOS_SPRING = { damping: 22, stiffness: 400, mass: 0.65 };
const IOS_PRESS_IN = { damping: 20, stiffness: 560, mass: 0.5 };
const IOS_PRESS_OUT = { damping: 16, stiffness: 420, mass: 0.6 };

interface ScreenTransitionProps {
  children: React.ReactNode;
  direction?: 'right' | 'left' | 'up' | 'zoom';
  style?: StyleProp<ViewStyle>;
}

/**
 * Transición fluida estilo iPhone (100 % en hilo nativo de UI con resorte iOS).
 */
export function ScreenTransition({
  children,
  direction = 'right',
  style,
}: ScreenTransitionProps) {
  const { reducedMotion } = useSelvaTheme();
  const progress = useSharedValue(reducedMotion ? 1 : 0);

  useEffect(() => {
    if (reducedMotion) {
      progress.value = 1;
      return;
    }
    progress.value = 0;
    progress.value = withSpring(1, IOS_SPRING);
  }, [reducedMotion, progress]);

  const animStyle = useAnimatedStyle(() => {
    const p = progress.value;
    if (direction === 'up') {
      return {
        opacity: 0.3 + 0.7 * p,
        transform: [{ translateY: (1 - p) * 26 }, { scale: 0.98 + 0.02 * p }],
      };
    }
    if (direction === 'zoom') {
      return {
        opacity: p,
        transform: [{ scale: 0.96 + 0.04 * p }],
      };
    }
    const offset = direction === 'right' ? 24 : -24;
    return {
      opacity: 0.4 + 0.6 * p,
      transform: [{ translateX: (1 - p) * offset }],
    };
  });

  return <Animated.View style={[{ flex: 1 }, style, animStyle]}>{children}</Animated.View>;
}

interface SpringPressableProps extends Omit<PressableProps, 'style'> {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  pressScale?: number;
  haptic?: boolean;
}

/**
 * Toque físico estilo iOS en hilo nativo UI (sin atenuar en gris opaco).
 */
export function SpringPressable({
  children,
  style,
  containerStyle,
  pressScale = 0.95,
  haptic = true,
  disabled,
  onPress,
  onPressIn,
  onPressOut,
  ...rest
}: SpringPressableProps) {
  const { reducedMotion } = useSelvaTheme();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Pressable
      disabled={disabled}
      style={containerStyle}
      onPressIn={(e) => {
        if (!disabled && !reducedMotion) {
          scale.value = withSpring(pressScale, IOS_PRESS_IN);
        }
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        if (!reducedMotion) {
          scale.value = withSpring(1, IOS_PRESS_OUT);
        }
        onPressOut?.(e);
      }}
      onPress={(e) => {
        if (!disabled && haptic) {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
        }
        onPress?.(e);
      }}
      {...rest}
    >
      <Animated.View style={[style, animStyle]}>{children}</Animated.View>
    </Pressable>
  );
}

interface StaggerCardProps {
  index: number;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

/**
 * Entrada escalonada 100 % en hilo UI (cero setTimeout en JS, 60 fps constantes).
 */
export function StaggerCard({ index, children, style }: StaggerCardProps) {
  const { reducedMotion } = useSelvaTheme();
  const shouldAnimate = !reducedMotion && index < 6;
  const progress = useSharedValue(shouldAnimate ? 0 : 1);

  useEffect(() => {
    if (!shouldAnimate) {
      progress.value = 1;
      return;
    }
    progress.value = 0;
    progress.value = withDelay(index * 36, withSpring(1, IOS_SPRING));
  }, [index, shouldAnimate, progress]);

  const animStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [
      { translateY: (1 - progress.value) * 14 },
      { scale: 0.97 + 0.03 * progress.value },
    ],
  }));

  return <Animated.View style={[style, animStyle]}>{children}</Animated.View>;
}

/**
 * Flotación suave continua en hilo nativo UI (60 fps constantes, ideal para
 * trofeos, cofres e íconos protagonistas).
 */
export function FloatingBob({
  children,
  amplitude = 5,
  duration = 2200,
  style,
}: {
  children: React.ReactNode;
  amplitude?: number;
  duration?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const { reducedMotion } = useSelvaTheme();
  const offset = useSharedValue(0);

  useEffect(() => {
    if (reducedMotion) {
      offset.value = 0;
      return;
    }
    offset.value = withRepeat(
      withSequence(
        withTiming(-amplitude, { duration, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      false
    );
  }, [amplitude, duration, reducedMotion, offset]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: offset.value }],
  }));

  return <Animated.View style={[style, animStyle]}>{children}</Animated.View>;
}

/**
 * Rebote suave cada vez que cambia un valor (gemas, XP, racha o contador).
 */
export function PopOnChange({
  value,
  children,
  style,
}: {
  value: string | number;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const { reducedMotion } = useSelvaTheme();
  const scale = useSharedValue(1);

  useEffect(() => {
    if (reducedMotion) return;
    scale.value = withSequence(
      withSpring(1.16, { damping: 12, stiffness: 460 }),
      withSpring(1, { damping: 15, stiffness: 320 })
    );
  }, [value, reducedMotion, scale]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return <Animated.View style={[style, animStyle]}>{children}</Animated.View>;
}
