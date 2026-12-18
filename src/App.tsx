import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { migrateLegacyProgressIfNeeded } from '@/core/storage/legacyMigration';
import { useProfileStore } from '@/core/store/useProfileStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { AchievementsView } from '@/features/achievements/AchievementsView';
import { ByteLabView } from '@/features/byte-lab/ByteLabView';
import { LessonPlayer } from '@/features/exercises/LessonPlayer';
import type { Lesson } from '@/features/exercises/schema';
import { LearningPathView } from '@/features/learning-path/LearningPathView';
import { AppShell, type NavTab } from '@/features/navigation/AppShell';
import { LocalAuthView } from '@/features/onboarding/LocalAuthView';
import { OnboardingFlow } from '@/features/onboarding/OnboardingFlow';
import { ProfileView } from '@/features/profile/ProfileView';
import { ReviewView } from '@/features/review/ReviewView';
import { ambientMusic } from '@/shared/audio/ambientMusic';
import { SplashScreen } from '@/shared/components/SplashScreen';
import { ToastViewport } from '@/shared/components/Toast';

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
  const [activeTab, setActiveTab] = useState<NavTab>('learn');
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [activeSession, setActiveSession] = useState<{
    lesson: Lesson;
    isPracticeMode: boolean;
  } | null>(null);

  const activeProfileId = useProfileStore((s) => s.activeProfileId);
  const musicEnabled = useSettingsStore((s) => s.musicEnabled);
  const reducedMotion = useSettingsStore((s) => s.reducedMotion);

  useEffect(() => {
    void migrateLegacyProgressIfNeeded();
  }, []);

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
              {activeTab === 'learn' && (
                <LearningPathView onStartLesson={handleStartLesson} />
              )}
              {activeTab === 'practice' && (
                <ReviewView onStartLesson={handleStartLesson} />
              )}
              {activeTab === 'achievements' && <AchievementsView />}
              {activeTab === 'profile' && <ProfileView />}
            </motion.div>
          </AnimatePresence>
        </AppShell>
      )}
    </MotionConfig>
  );
}

export default App;
