import React, { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Award, Compass, Dumbbell, ShoppingBag, User } from 'lucide-react-native';
import { useSelvaTheme } from '../theme/ThemeProvider';
import { TOUCH_MIN, UI_COLORS } from '../theme/tokens';

export type MainTabId = 'home' | 'practice' | 'shop' | 'achievements' | 'profile';

interface BottomTabBarProps {
  activeTab: MainTabId;
  onSelectTab: (tab: MainTabId) => void;
}

const TABS: Array<{
  id: MainTabId;
  label: string;
  Icon: typeof Compass;
}> = [
  { id: 'home', label: 'Inicio', Icon: Compass },
  { id: 'practice', label: 'Práctica', Icon: Dumbbell },
  { id: 'shop', label: 'Tienda', Icon: ShoppingBag },
  { id: 'achievements', label: 'Logros', Icon: Award },
  { id: 'profile', label: 'Perfil', Icon: User },
];

function AnimatedTabItem({
  label,
  Icon,
  active,
  onPress,
}: {
  label: string;
  Icon: typeof Compass;
  active: boolean;
  onPress: () => void;
}) {
  const { palette, reducedMotion } = useSelvaTheme();
  const scale = useSharedValue(1);
  const activeColor = palette.mode === 'dark' ? UI_COLORS.mintSoft : UI_COLORS.mintShadow;
  const color = active ? activeColor : palette.textMuted;

  useEffect(() => {
    if (active && !reducedMotion) {
      scale.value = withSequence(
        withSpring(0.86, { damping: 16, stiffness: 520 }),
        withSpring(1.12, { damping: 11, stiffness: 320 }),
        withSpring(1, { damping: 14, stiffness: 280 })
      );
    }
  }, [active, reducedMotion, scale]);

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Pressable
      onPressIn={() => {
        if (!reducedMotion) {
          scale.value = withSpring(0.84, { damping: 18, stiffness: 580, mass: 0.5 });
        }
      }}
      onPressOut={() => {
        if (!reducedMotion) {
          scale.value = withSpring(1, { damping: 14, stiffness: 380, mass: 0.6 });
        }
      }}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
        onPress();
      }}
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
      style={styles.tab}
    >
      <Animated.View
        style={[
          styles.iconPill,
          iconStyle,
          active && {
            backgroundColor:
              palette.mode === 'dark' ? 'rgba(46, 224, 134, 0.16)' : UI_COLORS.mintBg,
          },
        ]}
      >
        <Icon size={20} color={color} strokeWidth={active ? 2.5 : 1.9} />
      </Animated.View>
      <Text
        style={[
          styles.label,
          {
            color: active ? activeColor : palette.textMuted,
            fontWeight: active ? '800' : '600',
          },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function BottomTabBar({ activeTab, onSelectTab }: BottomTabBarProps) {
  const { palette } = useSelvaTheme();

  return (
    <View style={[styles.dockWrap, { backgroundColor: palette.bg }]}>
      <View
        style={[
          styles.floatingPill,
          {
            backgroundColor: palette.surface,
            borderColor: palette.border,
            borderBottomColor: palette.borderStrong,
          },
        ]}
      >
        {TABS.map(({ id, label, Icon }) => (
          <AnimatedTabItem
            key={id}
            label={label}
            Icon={Icon}
            active={activeTab === id}
            onPress={() => onSelectTab(id)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  dockWrap: {
    paddingHorizontal: 14,
    paddingTop: 6,
    paddingBottom: 10,
  },
  floatingPill: {
    flexDirection: 'row',
    borderRadius: 28,
    borderWidth: 1.5,
    borderBottomWidth: 4,
    paddingVertical: 6,
    paddingHorizontal: 6,
    shadowColor: UI_COLORS.inkDark,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 14,
    elevation: 6,
  },
  tab: {
    flex: 1,
    minHeight: TOUCH_MIN,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  iconPill: {
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 999,
  },
  label: {
    fontSize: 10.5,
  },
});
