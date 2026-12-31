import React, { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import type { LessonData } from './src/content/types';
import { ProgressProvider, useAppProgress } from './src/core/storage/useAppProgress';
import { OfflineRunnerHost } from './src/core/runners/OfflineRunnerHost';
import { playGameSfx, setSfxEnabled } from './src/core/audio/sfxService';
import { ThemeProvider, useSelvaTheme } from './src/shared/theme/ThemeProvider';
import { BottomTabBar, type MainTabId } from './src/shared/components/BottomTabBar';
import { ScreenTransition } from './src/shared/components/MotionPrimitives';
import { NotificationPermissionModal } from './src/shared/components/NotificationPermissionModal';
import { SplashIntroOverlay } from './src/shared/components/VisualEffects';
import {
  hasByteNotificationPermission,
  requestByteNotificationPermission,
} from './src/core/notifications/byteNotificationsBridge';
import {
  hasSeenNotificationPrompt,
  markNotificationPromptSeen,
} from './src/core/storage/database';
import { LearningPathScreen } from './src/features/learning-path/LearningPathScreen';
import { LessonPlayerScreen } from './src/features/lessons/LessonPlayerScreen';
import { PracticeHubScreen } from './src/features/practice/PracticeHubScreen';
import { ShopScreen } from './src/features/shop/ShopScreen';
import { AchievementsScreen } from './src/features/achievements/AchievementsScreen';
import { AchievementUnlockModal } from './src/features/achievements/AchievementUnlockModal';
import { LocalProfileScreen } from './src/features/profile/LocalProfileScreen';
import { OnboardingScreen } from './src/features/onboarding/OnboardingScreen';

const TAB_ORDER: MainTabId[] = ['home', 'practice', 'shop', 'achievements', 'profile'];
const TAB_SPRING = { damping: 24, stiffness: 380, mass: 0.7 };

const MemoHome = React.memo(LearningPathScreen);
const MemoPractice = React.memo(PracticeHubScreen);
const MemoShop = React.memo(ShopScreen);
const MemoAchievements = React.memo(AchievementsScreen);
const MemoProfile = React.memo(LocalProfileScreen);

/**
 * Contenedor keep-alive de pestaña: mantiene la pantalla viva en memoria tras
 * la primera visita para que volver a ella sea instantáneo (0 ms) y con
 * transición fluida 100 % en el hilo nativo de UI.
 */
function KeepAliveTab({
  active,
  direction,
  children,
}: {
  active: boolean;
  direction: 'right' | 'left';
  children: React.ReactNode;
}) {
  const { reducedMotion } = useSelvaTheme();
  const progress = useSharedValue(active ? 1 : 0);
  const dirVal = useSharedValue(direction === 'right' ? 1 : -1);

  useEffect(() => {
    dirVal.value = direction === 'right' ? 1 : -1;
    if (active) {
      if (reducedMotion) {
        progress.value = 1;
      } else {
        progress.value = 0;
        progress.value = withSpring(1, TAB_SPRING);
      }
    } else {
      progress.value = 0;
    }
  }, [active, direction, reducedMotion, progress, dirVal]);

  const animStyle = useAnimatedStyle(() => {
    const p = progress.value;
    return {
      opacity: p,
      transform: [
        { translateX: (1 - p) * 18 * dirVal.value },
        { scale: 0.985 + 0.015 * p },
      ],
    };
  });

  return (
    <Animated.View
      pointerEvents={active ? 'auto' : 'none'}
      style={[
        StyleSheet.absoluteFill,
        animStyle,
        !active && styles.hiddenTab,
      ]}
    >
      {children}
    </Animated.View>
  );
}

function SerpixesShell() {
  const { palette, mode } = useSelvaTheme();
  const { progress, completeBlock, finishOnboarding, setReminderConfig } = useAppProgress();
  const [activeTab, setActiveTab] = useState<MainTabId>('home');
  const [mountedTabs, setMountedTabs] = useState<Record<MainTabId, boolean>>({
    home: true,
    practice: false,
    shop: false,
    achievements: false,
    profile: false,
  });
  const [tabDir, setTabDir] = useState<'right' | 'left'>('right');
  const prevTabRef = useRef<MainTabId>('home');
  const [splashDone, setSplashDone] = useState(false);
  const [notifPromptOpen, setNotifPromptOpen] = useState(false);
  const notifCheckedRef = useRef(false);

  const [activeSession, setActiveSession] = useState<{
    lesson: LessonData;
    startBlock: number;
  } | null>(null);

  const handleOpenLesson = useCallback((lesson: LessonData, startBlock: number) => {
    setActiveSession({ lesson, startBlock });
  }, []);

  // Detectar automáticamente nuevos logros desbloqueados y lanzar la animación v3
  const prevUnlockedRef = useRef<Set<string> | null>(null);
  const [newlyUnlockedId, setNewlyUnlockedId] = useState<string | null>(null);

  useEffect(() => {
    setSfxEnabled(progress.soundEnabled);
  }, [progress.soundEnabled]);

  // Pedir permiso de notificaciones UNA SOLA VEZ con tarjeta amigable de Byte
  useEffect(() => {
    if (!splashDone || !progress.profile.onboardingDone || notifCheckedRef.current) return;
    notifCheckedRef.current = true;
    if (hasSeenNotificationPrompt()) return;
    void hasByteNotificationPermission().then((granted) => {
      if (granted) {
        markNotificationPromptSeen();
      } else {
        setNotifPromptOpen(true);
      }
    });
  }, [splashDone, progress.profile.onboardingDone]);

  useEffect(() => {
    const current = progress.unlockedAchievements;
    if (prevUnlockedRef.current === null) {
      prevUnlockedRef.current = new Set(current);
      return;
    }
    const added = current.find((id) => !prevUnlockedRef.current!.has(id));
    prevUnlockedRef.current = new Set(current);
    if (added) {
      setNewlyUnlockedId(added);
    }
  }, [progress.unlockedAchievements]);

  const handleSelectTab = useCallback((nextTab: MainTabId) => {
    if (nextTab === prevTabRef.current) return;
    const prevIdx = TAB_ORDER.indexOf(prevTabRef.current);
    const nextIdx = TAB_ORDER.indexOf(nextTab);
    setTabDir(nextIdx >= prevIdx ? 'right' : 'left');
    prevTabRef.current = nextTab;
    setMountedTabs((prev) => (prev[nextTab] ? prev : { ...prev, [nextTab]: true }));
    setActiveTab(nextTab);
  }, []);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: palette.bg }]} edges={['top', 'bottom']}>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      {/* WebView oculto offline: se monta tras el splash para no frenar el arranque */}
      {splashDone && <OfflineRunnerHost />}

      {!progress.profile.onboardingDone ? (
        <ScreenTransition key="onboarding" direction="zoom">
          <OnboardingScreen onComplete={finishOnboarding} />
        </ScreenTransition>
      ) : activeSession ? (
        <ScreenTransition key={`lesson-${activeSession.lesson.id}`} direction="up">
          <LessonPlayerScreen
            lesson={activeSession.lesson}
            initialBlockIndex={activeSession.startBlock}
            onBlockFinished={completeBlock}
            onExit={() => setActiveSession(null)}
          />
        </ScreenTransition>
      ) : (
        <View style={styles.shell}>
          <View style={styles.content}>
            {mountedTabs.home && (
              <KeepAliveTab active={activeTab === 'home'} direction={tabDir}>
                <MemoHome onOpenLesson={handleOpenLesson} />
              </KeepAliveTab>
            )}
            {mountedTabs.practice && (
              <KeepAliveTab active={activeTab === 'practice'} direction={tabDir}>
                <MemoPractice />
              </KeepAliveTab>
            )}
            {mountedTabs.shop && (
              <KeepAliveTab active={activeTab === 'shop'} direction={tabDir}>
                <MemoShop />
              </KeepAliveTab>
            )}
            {mountedTabs.achievements && (
              <KeepAliveTab active={activeTab === 'achievements'} direction={tabDir}>
                <MemoAchievements />
              </KeepAliveTab>
            )}
            {mountedTabs.profile && (
              <KeepAliveTab active={activeTab === 'profile'} direction={tabDir}>
                <MemoProfile />
              </KeepAliveTab>
            )}
          </View>
          <BottomTabBar activeTab={activeTab} onSelectTab={handleSelectTab} />
        </View>
      )}

      {/* Modales montados bajo demanda para no cargar vistas ocultas en memoria */}
      {newlyUnlockedId !== null && (
        <AchievementUnlockModal
          achievementId={newlyUnlockedId}
          onClose={() => setNewlyUnlockedId(null)}
        />
      )}

      {notifPromptOpen && (
        <NotificationPermissionModal
          visible={notifPromptOpen}
          defaultHour={progress.reminderHour}
          onAllow={(hour) => {
            markNotificationPromptSeen();
            setNotifPromptOpen(false);
            void requestByteNotificationPermission().then((granted) => {
              if (granted) {
                setReminderConfig(true, hour);
              }
            });
          }}
          onDismiss={() => {
            markNotificationPromptSeen();
            setNotifPromptOpen(false);
          }}
        />
      )}

      {!splashDone && <SplashIntroOverlay onDone={() => setSplashDone(true)} />}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <ProgressProvider>
          <SerpixesShell />
        </ProgressProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  shell: { flex: 1 },
  content: { flex: 1 },
  hiddenTab: {
    zIndex: -1,
  },
});
