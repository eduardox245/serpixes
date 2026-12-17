import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useProfileStore } from '@/core/store/useProfileStore';
import { AchievementsView } from '@/features/achievements/AchievementsView';
import { LearningPathView } from '@/features/learning-path/LearningPathView';
import { AppShell, type NavTab } from '@/features/navigation/AppShell';
import { LocalAuthView } from '@/features/onboarding/LocalAuthView';
import { OnboardingFlow } from '@/features/onboarding/OnboardingFlow';
import { ProfileView } from '@/features/profile/ProfileView';
import { ReviewView } from '@/features/review/ReviewView';
import { ToastViewport } from '@/shared/components/Toast';

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('learn');
  const [showOnboarding, setShowOnboarding] = useState(false);

  const activeProfileId = useProfileStore((s) => s.activeProfileId);

  return (
    <>
      <ToastViewport />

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
              {activeTab === 'learn' && <LearningPathView />}
              {activeTab === 'practice' && <ReviewView />}
              {activeTab === 'achievements' && <AchievementsView />}
              {activeTab === 'profile' && <ProfileView />}
            </motion.div>
          </AnimatePresence>
        </AppShell>
      )}
    </>
  );
}

export default App;
