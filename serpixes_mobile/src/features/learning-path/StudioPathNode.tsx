import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import { Check } from 'lucide-react-native';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { UI_COLORS } from '../../shared/theme/tokens';
import { CourseIcon } from '../../shared/components/CourseEmblem';

export interface StudioPathNodeProps {
  courseId: string;
  accentBg: string;
  accentShadow: string;
  completed: boolean;
  isActive: boolean;
  unlocked: boolean;
  lessonNumber: number;
  blockProgress: number;
}

export function StudioPathNode({
  courseId,
  accentBg,
  accentShadow,
  completed,
  isActive,
  unlocked,
  lessonNumber,
  blockProgress,
}: StudioPathNodeProps) {
  const { palette, mode, reducedMotion } = useSelvaTheme();
  const size = isActive ? 74 : 64;
  const pulse = useSharedValue(1);

  useEffect(() => {
    if (!isActive || reducedMotion) return;
    pulse.value = withRepeat(
      withSequence(
        withTiming(1.06, { duration: 1100, easing: Easing.inOut(Easing.sin) }),
        withTiming(1, { duration: 1100, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      false
    );
  }, [isActive, reducedMotion, pulse]);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
  }));

  const faceColor = completed
    ? UI_COLORS.mint
    : isActive
    ? accentBg
    : mode === 'dark'
    ? UI_COLORS.surfaceViolet
    : UI_COLORS.borderLight;

  const shadowColor = completed
    ? UI_COLORS.mintShadow
    : isActive
    ? accentShadow
    : mode === 'dark'
    ? UI_COLORS.inkDark
    : UI_COLORS.inkOnDarkMuted;

  const disc = (
    <View style={[nodeStyles.nodeShadow, { backgroundColor: shadowColor }]}>
      <View
        style={[
          nodeStyles.nodeDisc,
          {
            width: size,
            height: size,
            backgroundColor: faceColor,
          },
        ]}
      >
        {(isActive || completed) && <View style={nodeStyles.nodeHighlight} pointerEvents="none" />}

        {completed ? (
          <Check size={28} color={UI_COLORS.white} strokeWidth={3.2} />
        ) : (
          <CourseIcon
            courseId={courseId}
            size={isActive ? 29 : 23}
            color={unlocked ? UI_COLORS.white : palette.textMuted}
            locked={!unlocked}
          />
        )}

        {!isActive && !completed && (
          <View
            style={[
              nodeStyles.numPill,
              {
                backgroundColor: palette.surface,
                borderColor: palette.border,
              },
            ]}
          >
            <Text style={[nodeStyles.numPillText, { color: palette.textMuted }]}>
              {lessonNumber}
            </Text>
          </View>
        )}
      </View>
    </View>
  );

  if (isActive) {
    const ringSize = 98;
    const strokeW = 4.5;
    const r = (ringSize - strokeW) / 2;
    const circ = 2 * Math.PI * r;
    const ratio = Math.max(0.14, Math.min(1, blockProgress));
    const dashOffset = circ * (1 - ratio);

    return (
      <View style={{ width: ringSize, height: ringSize, alignItems: 'center', justifyContent: 'center' }}>
        <Animated.View
          pointerEvents="none"
          style={[
            {
              position: 'absolute',
              width: ringSize,
              height: ringSize,
              borderRadius: ringSize / 2,
              backgroundColor:
                mode === 'dark' ? 'rgba(126, 75, 219, 0.22)' : 'rgba(109, 59, 214, 0.12)',
            },
            pulseStyle,
          ]}
        />
        <Svg
          width={ringSize}
          height={ringSize}
          style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}
          pointerEvents="none"
        >
          <Circle
            cx={ringSize / 2}
            cy={ringSize / 2}
            r={r}
            stroke={mode === 'dark' ? 'rgba(255,255,255,0.14)' : 'rgba(109,59,214,0.18)'}
            strokeWidth={strokeW}
            fill="none"
          />
          <Circle
            cx={ringSize / 2}
            cy={ringSize / 2}
            r={r}
            stroke={blockProgress > 0 ? UI_COLORS.mint : UI_COLORS.violetSoft}
            strokeWidth={strokeW}
            strokeDasharray={`${circ}`}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            fill="none"
          />
        </Svg>
        {disc}
      </View>
    );
  }
  return disc;
}

const nodeStyles = StyleSheet.create({
  nodeShadow: {
    borderRadius: 999,
    paddingBottom: 4,
  },
  nodeDisc: {
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  nodeHighlight: {
    position: 'absolute',
    top: 7,
    width: '56%',
    height: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.24)',
  },
  numPill: {
    position: 'absolute',
    bottom: -3,
    right: -3,
    minWidth: 22,
    height: 22,
    borderRadius: 999,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  numPillText: { fontSize: 10, fontWeight: '900' },
});
