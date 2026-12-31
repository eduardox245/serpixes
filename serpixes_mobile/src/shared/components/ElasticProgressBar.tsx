import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useSelvaTheme } from '../theme/ThemeProvider';
import { RADIUS } from '../theme/tokens';

interface ElasticProgressBarProps {
  /** Valor entre 0 y 1 */
  progress: number;
  height?: number;
  color?: string;
}

export function ElasticProgressBar({
  progress,
  height = 12,
  color,
}: ElasticProgressBarProps) {
  const { palette, reducedMotion } = useSelvaTheme();
  const clamped = Math.max(0, Math.min(1, progress));
  const animatedProgress = useSharedValue(clamped);

  useEffect(() => {
    animatedProgress.value = reducedMotion
      ? clamped
      : withSpring(clamped, { damping: 14, stiffness: 180 });
  }, [clamped, reducedMotion, animatedProgress]);

  const fillStyle = useAnimatedStyle(() => ({
    width: `${Math.round(animatedProgress.value * 1000) / 10}%`,
  }));

  return (
    <View
      style={[
        styles.track,
        {
          height,
          borderRadius: RADIUS.pill,
          backgroundColor: palette.trackBg,
        },
      ]}
    >
      <Animated.View
        style={[
          styles.fill,
          fillStyle,
          {
            height,
            borderRadius: RADIUS.pill,
            backgroundColor: color ?? palette.primaryBright,
          },
        ]}
      />
    </View>
  );
}

interface SegmentedBlockProgressProps {
  total: number;
  completed: number;
}

export function SegmentedBlockProgress({ total, completed }: SegmentedBlockProgressProps) {
  const { palette } = useSelvaTheme();
  return (
    <View style={styles.segmentRow}>
      {Array.from({ length: total }).map((_, idx) => {
        const filled = idx < completed;
        return (
          <View
            key={idx}
            style={[
              styles.segment,
              {
                backgroundColor: filled ? palette.primaryBright : palette.trackBg,
              },
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    overflow: 'hidden',
  },
  fill: {
    minWidth: 0,
  },
  segmentRow: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
  },
  segment: {
    flex: 1,
    height: 12,
    borderRadius: RADIUS.pill,
  },
});
