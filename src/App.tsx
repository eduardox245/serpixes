import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { migrateLegacyProgressIfNeeded } from '@/core/storage/legacyMigration';
import { useAuthStore } from '@/core/store/useAuthStore';
import { useProfileStore } from '@/core/store/useProfileStore';
import { useProgressStore } from '@/core/store/useProgressStore';
import { useSyncStore } from '@/core/store/useSyncStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import type { BadgeArtworkId } from '@/features/achievements/achievementsCatalog';
import { AccountMergeModal } from '@/features/auth/AccountMergeModal';
import type { Lesson } from '@/features/exercises/schema';
import { LearningPathView } from '@/features/learning-path/LearningPathView';
import { AppShell, type NavTab } from '@/features/navigation/AppShell';
import { LocalAuthView } from '@/features/onboarding/LocalAuthView';
import { OnboardingFlow } from '@/features/onboarding/OnboardingFlow';
import { ambientMusic } from '@/shared/audio/ambientMusic';
import { unlockAchievementAudio } from '@/features/achievements/achievementAudio';

const AchievementsView = lazy(() =>
  import('@/features/achievements/AchievementsView').then((m) => ({
    default: m.AchievementsView,
  }))
);
const AchievementUnlockModal = lazy(() =>
  import('@/features/achievements/AchievementUnlockModal').then((m) => ({
    default: m.AchievementUnlockModal,
  }))
);
const ByteLabView = lazy(() =>
  import('@/features/byte-lab/ByteLabView').then((m) => ({ default: m.ByteLabView }))
);
const DesignLabView = lazy(() =>
  import('@/features/design-lab/DesignLabView').then((m) => ({
    default: m.DesignLabView,
  }))
);
const LessonPlayer = lazy(() =>
  import('@/features/exercises/LessonPlayer').then((m) => ({
    default: m.LessonPlayer,
  }))
);
const ProfileView = lazy(() =>
  import('@/features/profile/ProfileView').then((m) => ({ default: m.ProfileView }))
);
const ReviewView = lazy(() =>
  import('@/features/review/ReviewView').then((m) => ({ default: m.ReviewView }))
);

function ViewLoadingSkeleton() {
  return (
    <div
      role="status"
      aria-label="Cargando vista"
      className="max-w-[760px] mx-auto px-4 py-8 space-y-4 animate-pulse"
    >
      <div className="h-8 w-44 rounded-xl bg-[var(--bg-surface-muted)]" />
      <div className="h-28 w-full rounded-[20px] bg-[var(--bg-surface-muted)]" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="h-24 rounded-[20px] bg-[var(--bg-surface-muted)]" />
        <div className="h-24 rounded-[20px] bg-[var(--bg-surface-muted)]" />
      </div>
    </div>
  );
}
import { preloadByteSpriteSheets } from '@/shared/byte/byteSpriteManifest';
import { ByteStageOverlay } from '@/shared/byte/ByteStageOverlay';
import { SplashScreen } from '@/shared/components/SplashScreen';
import { ToastViewport } from '@/shared/components/Toast';
import { useToastStore } from '@/shared/components/useToastStore';
import {
  hideNativeSplash,
  registerAndroidBackHandler,
  registerNativeKeyboardListeners,
  syncNativeStatusBar,
} from '@/shared/mobile/nativeMobileBridge';

interface AppProps {
  skipSplash?: boolean;
}

export function App({ skipSplash = import.meta.env.MODE === 'test' }: AppProps = {}) {
  const [showSplash, setShowSplash] = useState(!skipSplash);
  const [showByteLab, setShowByteLab] = useState(
    () =>
      import.meta.env.DEV &&
      typeof window !== 'undefined' &&
      (window.location.pathname === '/byte-lab' || window.location.hash === '#/byte-lab')
  );
  const [showDesignLab, setShowDesignLab] = useState(
    () =>
      import.meta.env.DEV &&
      typeof window !== 'undefined' &&
      (window.location.pathname === '/design-lab' || window.location.hash === '#/design-lab')
  );
  const [activeTab, setActiveTab] = useState<NavTab>('learn');
  const [coursePickerRequest, setCoursePickerRequest] = useState(0);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [activeSession, setActiveSession] = useState<{
    lesson: Lesson;
    isPracticeMode: boolean;
  } | null>(null);

  const activeProfileId = useProfileStore((s) => s.activeProfileId);
  const pendingAchievementUnlocks = useProgressStore((s) => s.pendingAchievementUnlocks ?? []);
  const consumeNextPendingAchievement = useProgressStore((s) => s.consumeNextPendingAchievement);
  const musicEnabled = useSettingsStore((s) => s.musicEnabled);
  const reducedMotion = useSettingsStore((s) => s.reducedMotion);
  const theme = useSettingsStore((s) => s.theme);
  const lastBackPressRef = useRef<number>(0);

  useEffect(() => {
    preloadByteSpriteSheets();
    void migrateLegacyProgressIfNeeded();
    void hideNativeSplash();
    const unsubKeyboard = registerNativeKeyboardListeners();
    const unsubAuth = useAuthStore.getState().initAuthListener();
    const unsubSync = useSyncStore.getState().startSyncEngine();
    const onFirstGesture = () => {
      unlockAchievementAudio();
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('touchstart', onFirstGesture);
    };
    window.addEventListener('pointerdown', onFirstGesture, { passive: true });
    window.addEventListener('touchstart', onFirstGesture, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('touchstart', onFirstGesture);
      unsubKeyboard();
      unsubAuth();
      unsubSync();
    };
  }, []);

  useEffect(() => {
    const resolved: 'light' | 'dark' =
      theme === 'dark' ||
      (theme === 'system' &&
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-color-scheme: dark)').matches)
        ? 'dark'
        : 'light';
    document.documentElement.setAttribute('data-theme', resolved);
    void syncNativeStatusBar(resolved);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', resolved === 'dark' ? '#151817' : '#FAF5EC');
    }
  }, [theme]);

  useEffect(() => {
    return registerAndroidBackHandler(() => {
      const openDialog = document.querySelector('[role="dialog"]');
      if (openDialog) {
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
        return true;
      }
      if (activeSession) {
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
        return true;
      }
      if (showOnboarding) {
        setShowOnboarding(false);
        return true;
      }
      if (activeTab !== 'learn') {
        setActiveTab('learn');
        return true;
      }
      const now = Date.now();
      if (now - lastBackPressRef.current < 2000) {
        return false;
      }
      lastBackPressRef.current = now;
      useToastStore.getState().push('Toca atrás de nuevo para salir de Serpixes.', 'info');
      return true;
    });
  }, [activeSession, showOnboarding, activeTab]);

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-reduced-motion',
      reducedMotion ? 'true' : 'false'
    );
  }, [reducedMotion]);

  useEffect(() => {
    if (musicEnabled) {
      ambientMusic.start();
    } else {
      ambientMusic.stop();
    }
    return () => {
      ambientMusic.stop();
    };
  }, [musicEnabled]);

  const handleStartLesson = (lesson: Lesson, isPracticeMode = false) => {
    setActiveSession({ lesson, isPracticeMode });
  };

  if (showDesignLab && import.meta.env.DEV) {
    return (
      <MotionConfig reducedMotion="user">
        <Suspense fallback={<ViewLoadingSkeleton />}>
          <DesignLabView
            onBack={() => {
              setShowDesignLab(false);
              if (typeof window !== 'undefined') {
                window.history.replaceState(null, '', '/');
              }
            }}
          />
        </Suspense>
      </MotionConfig>
    );
  }

  if (showByteLab && import.meta.env.DEV) {
    return (
      <MotionConfig reducedMotion="user">
        <Suspense fallback={<ViewLoadingSkeleton />}>
          <ByteLabView
            onBack={() => {
              setShowByteLab(false);
              if (typeof window !== 'undefined') {
                window.history.replaceState(null, '', '/');
              }
            }}
          />
        </Suspense>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <ToastViewport />
      <ByteStageOverlay />
      <AccountMergeModal />

      <AnimatePresence>
        {showSplash && <SplashScreen onDone={() => setShowSplash(false)} />}
      </AnimatePresence>

      {!activeProfileId ? (
        <AnimatePresence mode="wait">
          {showOnboarding ? (
            <motion.div
              key="onboarding"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <OnboardingFlow
                onCancel={() => setShowOnboarding(false)}
                onComplete={() => setShowOnboarding(false)}
              />
            </motion.div>
          ) : (
            <motion.div
              key="local-auth"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <LocalAuthView onStartOnboarding={() => setShowOnboarding(true)} />
            </motion.div>
          )}
        </AnimatePresence>
      ) : activeSession ? (
        <Suspense fallback={<ViewLoadingSkeleton />}>
          <LessonPlayer
            lesson={activeSession.lesson}
            isPracticeMode={activeSession.isPracticeMode}
            onExit={() => setActiveSession(null)}
          />
        </Suspense>
      ) : (
        <AppShell
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onOpenCoursePicker={() => setCoursePickerRequest((n) => n + 1)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
            >
              {activeTab === 'learn' && (
                <LearningPathView
                  openCoursePickerSignal={coursePickerRequest}
                  onStartLesson={handleStartLesson}
                />
              )}
              {activeTab === 'practice' && (
                <Suspense fallback={<ViewLoadingSkeleton />}>
                  <ReviewView onStartLesson={handleStartLesson} />
                </Suspense>
              )}
              {activeTab === 'achievements' && (
                <Suspense fallback={<ViewLoadingSkeleton />}>
                  <AchievementsView />
                </Suspense>
              )}
              {activeTab === 'profile' && (
                <Suspense fallback={<ViewLoadingSkeleton />}>
                  <ProfileView />
                </Suspense>
              )}
            </motion.div>
          </AnimatePresence>
        </AppShell>
      )}

      {!activeSession && !showSplash && pendingAchievementUnlocks.length > 0 && (
        <Suspense fallback={null}>
          <AchievementUnlockModal
            achievementId={pendingAchievementUnlocks[0] as BadgeArtworkId}
            onClose={consumeNextPendingAchievement}
          />
        </Suspense>
      )}
    </MotionConfig>
  );
}

export default App;
