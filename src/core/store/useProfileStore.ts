import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { BRAND } from '@/config/brand';
import { indexedDBStorage } from '@/core/storage/indexedDbStorage';

export type LearningGoal = 'career' | 'projects' | 'automation' | 'curiosity';
export type ExperienceLevel = 'zero' | 'basics' | 'some_code';

export interface LocalProfile {
  id: string;
  name: string;
  goal: LearningGoal;
  experienceLevel: ExperienceLevel;
  dailyGoalXp: number;
  createdAt: string;
}

interface ProfileStoreState {
  profiles: LocalProfile[];
  activeProfileId: string | null;
  createProfile: (input: {
    name: string;
    goal: LearningGoal;
    experienceLevel: ExperienceLevel;
    dailyGoalXp: number;
  }) => LocalProfile;
  selectProfile: (profileId: string) => void;
  signOut: () => void;
  deleteProfile: (profileId: string) => void;
}

export const useProfileStore = create<ProfileStoreState>()(
  persist(
    (set) => ({
      profiles: [],
      activeProfileId: null,

      createProfile: ({ name, goal, experienceLevel, dailyGoalXp }) => {
        const profile: LocalProfile = {
          id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name: name.trim(),
          goal,
          experienceLevel,
          dailyGoalXp,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          profiles: [...state.profiles, profile],
          activeProfileId: profile.id,
        }));
        return profile;
      },

      selectProfile: (profileId) => set({ activeProfileId: profileId }),

      signOut: () => set({ activeProfileId: null }),

      deleteProfile: (profileId) =>
        set((state) => ({
          profiles: state.profiles.filter((p) => p.id !== profileId),
          activeProfileId:
            state.activeProfileId === profileId ? null : state.activeProfileId,
        })),
    }),
    {
      name: `${BRAND.storagePrefix}:profiles`,
      storage: createJSONStorage(() => indexedDBStorage),
    }
  )
);
