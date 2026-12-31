import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useSelvaTheme } from '../theme/ThemeProvider';
import { RADIUS, TOUCH_MIN } from '../theme/tokens';

interface ChipOption {
  id: string;
  label: string;
}

interface AnswerChipGridProps {
  options: ChipOption[];
  selectedId: string | null;
  locked?: boolean;
  correctId?: string | null;
  onSelect: (id: string) => void;
}

function TactileChip({
  option,
  selected,
  state,
  disabled,
  onPress,
}: {
  option: ChipOption;
  selected: boolean;
  state: 'neutral' | 'correct' | 'wrong';
  disabled: boolean;
  onPress: () => void;
}) {
  const { palette, reducedMotion } = useSelvaTheme();
  const pressed = useSharedValue(0);

  const colors = (() => {
    if (state === 'correct') {
      return {
        face: palette.successBg,
        border: palette.primary,
        shadow: palette.primaryShadow,
        text: palette.mode === 'dark' ? palette.success : palette.primaryShadow,
      };
    }
    if (state === 'wrong') {
      return {
        face: palette.dangerBg,
        border: palette.danger,
        shadow: palette.dangerShadow,
        text: palette.danger,
      };
    }
    if (selected) {
      return {
        face: palette.skyBg,
        border: palette.sky,
        shadow: palette.skyShadow,
        text: palette.mode === 'dark' ? palette.sky : palette.skyShadow,
      };
    }
    return {
      face: palette.surface,
      border: palette.borderStrong,
      shadow: palette.borderStrong,
      text: palette.text,
    };
  })();

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: pressed.value * 3 }],
  }));

  return (
    <Pressable
      disabled={disabled}
      onPressIn={() => {
        if (disabled) return;
        pressed.value = reducedMotion ? 1 : withSpring(1, { damping: 18, stiffness: 450 });
      }}
      onPressOut={() => {
        pressed.value = reducedMotion ? 0 : withSpring(0, { damping: 16, stiffness: 360 });
      }}
      onPress={() => {
        if (disabled) return;
        void Haptics.selectionAsync().catch(() => {});
        onPress();
      }}
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      style={styles.chipWrap}
    >
      <View style={[styles.chipShadow, { backgroundColor: colors.shadow }]}>
        <Animated.View
          style={[
            styles.chipFace,
            animStyle,
            { backgroundColor: colors.face, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.chipText, { color: colors.text }]}>{option.label}</Text>
        </Animated.View>
      </View>
    </Pressable>
  );
}

export function AnswerChipGrid({
  options,
  selectedId,
  locked = false,
  correctId = null,
  onSelect,
}: AnswerChipGridProps) {
  return (
    <View style={styles.grid}>
      {options.map((opt) => {
        const isSelected = selectedId === opt.id;
        let state: 'neutral' | 'correct' | 'wrong' = 'neutral';
        if (locked && correctId) {
          if (opt.id === correctId) state = 'correct';
          else if (isSelected) state = 'wrong';
        }
        return (
          <TactileChip
            key={opt.id}
            option={opt}
            selected={isSelected}
            state={state}
            disabled={locked}
            onPress={() => onSelect(opt.id)}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chipWrap: {
    width: '48%',
    minHeight: TOUCH_MIN + 8,
  },
  chipShadow: {
    borderRadius: RADIUS.lg,
    paddingBottom: 4,
  },
  chipFace: {
    minHeight: TOUCH_MIN + 6,
    borderRadius: RADIUS.lg,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  chipText: {
    fontSize: 18,
    fontWeight: '800',
    fontFamily: 'monospace',
  },
});
