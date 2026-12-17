import { useState } from 'react';
import { AppShell, type NavTab } from '@/features/navigation/AppShell';
import { LearningPathView } from '@/features/learning-path/LearningPathView';
import { ReviewView } from '@/features/review/ReviewView';
import { SandboxView } from '@/features/sandbox/SandboxView';
import { ProfileView } from '@/features/profile/ProfileView';

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('learn');

  return (
    <AppShell activeTab={activeTab} onSelectTab={setActiveTab}>
      {activeTab === 'learn' && <LearningPathView />}
      {activeTab === 'review' && <ReviewView />}
      {activeTab === 'sandbox' && <SandboxView />}
      {activeTab === 'profile' && <ProfileView />}
    </AppShell>
  );
}

export default App;
