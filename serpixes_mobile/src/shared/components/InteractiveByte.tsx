import React, { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { playGameSfx } from '../../core/audio/sfxService';
import { useSelvaTheme } from '../theme/ThemeProvider';
import { ByteWidget, type ByteMood } from './ByteWidget';
import { UI_COLORS } from '../theme/tokens';

interface InteractiveByteProps {
  mood?: ByteMood;
  size?: number;
  auraId?: string | null;
  accessoryId?: string | null;
  phrases?: string[];
  showBubble?: boolean;
}

const DEFAULT_PHRASES = [
  'A darle al código.',
  'Un paso hoy vale oro',
  'Vamos paso a paso.',
  'Tócame cuando quieras',
  'Vamos, tú puedes con esto.',
];

/**
 * Envuelve al ByteWidget original (sin cambiar su diseño) y le añade
 * rebote elástico squash-and-stretch a 60 fps, sonido suave y burbuja al tocarlo.
 */
export const InteractiveByte = React.memo(function InteractiveByte({
  mood = 'feliz',
  size = 96,
  auraId,
  accessoryId,
  phrases = DEFAULT_PHRASES,
  showBubble = true,
}: InteractiveByteProps) {
  const { palette, reducedMotion } = useSelvaTheme();
  const [bubbleText, setBubbleText] = useState<string | null>(null);
  const phraseIdxRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scaleX = useSharedValue(1);
  const scaleY = useSharedValue(1);
  const translateY = useSharedValue(0);
  const ringScale = useSharedValue(0.6);
  const ringOpacity = useSharedValue(0);
  const bubbleOpacity = useSharedValue(0);
  const bubbleY = useSharedValue(6);

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    playGameSfx('correct');

    if (!reducedMotion) {
      scaleX.value = withSequence(
        withTiming(1.18, { duration: 85 }),
        withSpring(0.88, { damping: 12, stiffness: 420 }),
        withSpring(1.05, { damping: 14, stiffness: 360 }),
        withSpring(1, { damping: 16, stiffness: 320 })
      );
      scaleY.value = withSequence(
        withTiming(0.82, { duration: 85 }),
        withSpring(1.15, { damping: 12, stiffness: 420 }),
        withSpring(0.95, { damping: 14, stiffness: 360 }),
        withSpring(1, { damping: 16, stiffness: 320 })
      );
      translateY.value = withSequence(
        withTiming(4, { duration: 85 }),
        withSpring(-15, { damping: 12, stiffness: 360 }),
        withSpring(0, { damping: 14, stiffness: 300 })
      );

      ringScale.value = 0.6;
      ringOpacity.value = 0.7;
      ringScale.value = withTiming(1.45, { duration: 420 });
      ringOpacity.value = withTiming(0, { duration: 420 });
    }

    if (showBubble && phrases.length > 0) {
      const next = phrases[phraseIdxRef.current % phrases.length];
      phraseIdxRef.current += 1;
      setBubbleText(next);
      bubbleOpacity.value = withTiming(1, { duration: 150 });
      bubbleY.value = withSpring(0, { damping: 16, stiffness: 360 });

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        bubbleOpacity.value = withTiming(0, { duration: 220 });
        setTimeout(() => setBubbleText(null), 230);
      }, 2400);
    }
  };

  const byteAnimStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { scaleX: scaleX.value },
      { scaleY: scaleY.value },
    ],
  }));

  const ringAnimStyle = useAnimatedStyle(() => ({
    opacity: ringOpacity.value,
    transform: [{ scale: ringScale.value }],
  }));

  const bubbleAnimStyle = useAnimatedStyle(() => ({
    opacity: bubbleOpacity.value,
    transform: [{ translateY: bubbleY.value }],
  }));

  return (
    <View style={styles.wrap}>
      {bubbleText && (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.bubble,
            bubbleAnimStyle,
            {
              backgroundColor: palette.surface,
              borderColor: palette.primary,
            },
          ]}
        >
          <Text style={[styles.bubbleText, { color: palette.text }]} numberOfLines={2}>
            {bubbleText}
          </Text>
        </Animated.View>
      )}

      <Pressable
        onPress={handlePress}
        accessibilityRole="button"
        accessibilityLabel="Tocar a Byte"
        style={styles.pressArea}
      >
        <Animated.View
          pointerEvents="none"
          style={[
            styles.ring,
            ringAnimStyle,
            {
              width: size * 0.85,
              height: size * 0.85,
              borderRadius: size,
              borderColor: palette.primary,
            },
          ]}
        />
        <Animated.View style={byteAnimStyle}>
          <ByteWidget
            mood={mood}
            size={size}
            auraId={auraId}
            accessoryId={accessoryId}
          />
        </Animated.View>
      </Pressable>
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressArea: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    borderWidth: 3,
  },
  bubble: {
    position: 'absolute',
    bottom: '100%',
    marginBottom: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    borderWidth: 1.5,
    minWidth: 112,
    maxWidth: 165,
    zIndex: 20,
    shadowColor: UI_COLORS.black,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.14,
    shadowRadius: 6,
    elevation: 4,
  },
  bubbleText: {
    fontSize: 11,
    fontWeight: '800',
    textAlign: 'center',
  },
});
