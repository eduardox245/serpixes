import React from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useSelvaTheme } from '../theme/ThemeProvider';
import { RADIUS, TOUCH_MIN } from '../theme/tokens';

export type TactileVariant = 'primary' | 'sky' | 'combo' | 'surface' | 'danger';

interface TactileButtonProps {
  label: string;
  onPress: () => void;
  variant?: TactileVariant;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

const DEPTH = 3;

export function TactileButton({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  icon,
  style,
  accessibilityLabel,
}: TactileButtonProps) {
  const { palette, reducedMotion } = useSelvaTheme();
  const pressed = useSharedValue(0);

  const colors = (() => {
    if (disabled) {
      return {
        face: palette.trackBg,
        shadow: palette.border,
        text: palette.textMuted,
        border: palette.border,
      };
    }
    switch (variant) {
      case 'sky':
        return {
          face: palette.sky,
          shadow: palette.skyShadow,
          text: palette.onSky,
          border: palette.sky,
        };
      case 'combo':
        return {
          face: palette.combo,
          shadow: palette.comboShadow,
          text: palette.onCombo,
          border: palette.combo,
        };
      case 'danger':
        return {
          face: palette.danger,
          shadow: palette.dangerShadow,
          text: palette.onDanger,
          border: palette.danger,
        };
      case 'surface':
        return {
          face: palette.surface,
          shadow: palette.borderStrong,
          text: palette.text,
          border: palette.borderStrong,
        };
      case 'primary':
      default:
        return {
          face: palette.primary,
          shadow: palette.primaryShadow,
          text: palette.onPrimary,
          border: palette.primary,
        };
    }
  })();

  const faceStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: pressed.value * DEPTH },
      { scale: 1 - pressed.value * 0.025 },
    ],
  }));

  const handlePressIn = () => {
    if (disabled) return;
    pressed.value = reducedMotion ? 1 : withSpring(1, { damping: 18, stiffness: 450 });
  };

  const handlePressOut = () => {
    pressed.value = reducedMotion ? 0 : withSpring(0, { damping: 16, stiffness: 360 });
  };

  const handlePress = () => {
    if (disabled) return;
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    onPress();
  };

  return (
    <Pressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled }}
      style={[styles.wrapper, style]}
    >
      <View
        style={[
          styles.base,
          { backgroundColor: colors.shadow, borderRadius: RADIUS.lg },
        ]}
      >
        <Animated.View
          style={[
            styles.face,
            faceStyle,
            {
              backgroundColor: colors.face,
              borderColor: colors.border,
              borderRadius: RADIUS.lg,
            },
          ]}
        >
          {icon}
          <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
        </Animated.View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    minHeight: TOUCH_MIN + DEPTH,
  },
  base: {
    paddingBottom: DEPTH,
  },
  face: {
    minHeight: TOUCH_MIN + 2,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  label: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
});
