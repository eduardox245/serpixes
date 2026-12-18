import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { migrateLegacyProgressIfNeeded } from '@/core/storage/legacyMigration';
import { subscriptionManager } from '@/core/billing';
import { useAuthStore } from '@/core/store/useAuthStore';
import { useProfileStore } from '@/core/store/useProfileStore';
import { useProgressStore } from '@/core/store/useProgressStore';
import { useSyncStore } from '@/core/store/useSyncStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { AchievementsView } from '@/features/achievements/AchievementsView';
import { AccountMergeModal } from '@/features/auth/AccountMergeModal';
import { ByteLabView } from '@/features/byte-lab/ByteLabView';
import { LessonPlayer } from '@/features/exercises/LessonPlayer';
import type { Lesson } from '@/features/exercises/schema';
import { HomeDashboardView } from '@/features/home/HomeDashboardView';
import { LearningPathView } from '@/features/learning-path/LearningPathView';
import { AppShell, type NavTab } from '@/features/navigation/AppShell';
import { LocalAuthView } from '@/features/onboarding/LocalAuthView';
import { OnboardingFlow } from '@/features/onboarding/OnboardingFlow';
import { ProfileView } from '@/features/profile/ProfileView';
import { ProPageView } from '@/features/pro/ProPageView';
import { ReviewView } from '@/features/review/ReviewView';
import { ambientMusic } from '@/shared/audio/ambientMusic';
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
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [selectedCourseToOpen, setSelectedCourseToOpen] = useState<string | null>(null);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [activeSession, setActiveSession] = useState<{
    lesson: Lesson;
    isPracticeMode: boolean;
  } | null>(null);

  const activeProfileId = useProfileStore((s) => s.activeProfileId);
  const authUid = useAuthStore((s) => s.user?.uid ?? null);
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
    return () => {
      unsubKeyboard();
      unsubAuth();
      unsubSync();
      subscriptionManager.stop();
    };
  }, []);

  // Keep Firestore `users/{uid}/entitlements/main` reactive listener bound to the authenticated Google account
  useEffect(() => {
    subscriptionManager.start(authUid);
  }, [authUid]);

  useEffect(() => {
    const resolved: 'light' | 'dark' =
      theme === 'dark' ||
      (theme === 'system' &&
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-color-scheme: dark)').matches)
        ? 'dark'
        : 'light';
    void syncNativeStatusBar(resolved);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', resolved === 'dark' ? '#131F24' : '#FFFFFF');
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
      if (activeTab !== 'home') {
        setActiveTab('home');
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

  if (showByteLab && import.meta.env.DEV) {
    return (
      <MotionConfig reducedMotion="user">
        <ByteLabView
          onBack={() => {
            setShowByteLab(false);
            if (typeof window !== 'undefined') {
              window.history.replaceState(null, '', '/');
            }
          }}
        />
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
        <LessonPlayer
          lesson={activeSession.lesson}
          isPracticeMode={activeSession.isPracticeMode}
          onExit={() => setActiveSession(null)}
        />
      ) : (
        <AppShell activeTab={activeTab} onSelectTab={setActiveTab}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              {activeTab === 'home' && (
                <HomeDashboardView
                  onNavigate={(tab) => {
                    if (tab === 'learn') setSelectedCourseToOpen(null);
                    setActiveTab(tab);
                  }}
                  onStartLesson={handleStartLesson}
                  onOpenCourse={(courseId) => {
                    useProgressStore.getState().setActiveCourse(courseId);
                    setSelectedCourseToOpen(courseId);
                    setActiveTab('learn');
                  }}
                />
              )}
              {activeTab === 'learn' && (
                <LearningPathView
                  initialCourseId={selectedCourseToOpen}
                  onStartLesson={handleStartLesson}
                />
              )}
              {activeTab === 'practice' && (
                <ReviewView onStartLesson={handleStartLesson} />
              )}
              {activeTab === 'achievements' && <AchievementsView />}
              {activeTab === 'profile' && <ProfileView />}
              {activeTab === 'pro' && <ProPageView onBack={() => setActiveTab('home')} />}
            </motion.div>
          </AnimatePresence>
        </AppShell>
      )}
    </MotionConfig>
  );
}

export default App;
