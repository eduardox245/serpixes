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
  /** Optional Firebase Auth UID once linked to a Google account. */
  linkedUid?: string | null;
  /** Optional Google account email associated with this profile. */
  linkedEmail?: string | null;
}

export type LinkGoogleProfileResult =
  | {
      status: 'existing_linked';
      profile: LocalProfile;
      switchedFromProfileId: string | null;
    }
  | {
      status: 'linked_active';
      profile: LocalProfile;
    }
  | {
      status: 'created_linked';
      profile: LocalProfile;
    }
  | {
      status: 'conflict_different_account';
      conflictProfile: LocalProfile;
    };

interface ProfileStoreState {
  profiles: LocalProfile[];
  activeProfileId: string | null;
  createProfile: (input: {
    name: string;
    goal: LearningGoal;
    experienceLevel: ExperienceLevel;
    dailyGoalXp: number;
    linkedUid?: string | null;
    linkedEmail?: string | null;
  }) => LocalProfile;
  selectProfile: (profileId: string) => void;
  signOut: () => void;
  deleteProfile: (profileId: string) => void;
  findProfileByLinkedUid: (uid: string) => LocalProfile | undefined;
  /**
   * Safely links a Firebase Google account (`uid`, `email`) to a local profile:
   * - Reuses an already-linked profile with the same `uid` (prevents duplicates).
   * - Never overwrites a profile already linked to a different Google account.
   * - Preserves all existing local profile metadata.
   */
  linkProfileToGoogle: (input: {
    uid: string;
    email?: string | null;
    displayName?: string | null;
  }) => LinkGoogleProfileResult;
  unlinkProfileGoogle: (uid: string) => void;
}

export const useProfileStore = create<ProfileStoreState>()(
  persist(
    (set, get) => ({
      profiles: [],
      activeProfileId: null,

      createProfile: ({
        name,
        goal,
        experienceLevel,
        dailyGoalXp,
        linkedUid = null,
        linkedEmail = null,
      }) => {
        const profile: LocalProfile = {
          id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name: name.trim(),
          goal,
          experienceLevel,
          dailyGoalXp,
          createdAt: new Date().toISOString(),
          linkedUid,
          linkedEmail,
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

      findProfileByLinkedUid: (uid) =>
        get().profiles.find((p) => p.linkedUid === uid),

      linkProfileToGoogle: ({ uid, email = null, displayName = null }) => {
        const state = get();

        // 1. Check if a profile is already linked to this Firebase UID (prevent duplicates)
        const existingLinked = state.profiles.find((p) => p.linkedUid === uid);
        if (existingLinked) {
          const updated: LocalProfile = {
            ...existingLinked,
            linkedEmail: email ?? existingLinked.linkedEmail ?? null,
          };
          const switchedFromProfileId =
            state.activeProfileId !== existingLinked.id ? state.activeProfileId : null;
          set({
            profiles: state.profiles.map((p) =>
              p.id === existingLinked.id ? updated : p
            ),
            activeProfileId: existingLinked.id,
          });
          return {
            status: 'existing_linked',
            profile: updated,
            switchedFromProfileId,
          };
        }

        // 2. Check active local profile
        const active = state.profiles.find((p) => p.id === state.activeProfileId);
        if (active) {
          // Guard: do NOT overwrite a profile linked to a different Google account
          if (active.linkedUid && active.linkedUid !== uid) {
            return {
              status: 'conflict_different_account',
              conflictProfile: active,
            };
          }

          const linked: LocalProfile = {
            ...active,
            linkedUid: uid,
            linkedEmail: email ?? active.linkedEmail ?? null,
          };
          set({
            profiles: state.profiles.map((p) => (p.id === active.id ? linked : p)),
          });
          return {
            status: 'linked_active',
            profile: linked,
          };
        }

        // 3. No active profile -> create a single linked local profile cleanly
        const fallbackName =
          displayName?.trim() ||
          email?.split('@')[0]?.trim() ||
          'Estudiante';
        const created = get().createProfile({
          name: fallbackName,
          goal: 'curiosity',
          experienceLevel: 'zero',
          dailyGoalXp: 50,
          linkedUid: uid,
          linkedEmail: email,
        });
        return {
          status: 'created_linked',
          profile: created,
        };
      },

      unlinkProfileGoogle: (uid) =>
        set((state) => ({
          profiles: state.profiles.map((p) =>
            p.linkedUid === uid ? { ...p, linkedUid: null, linkedEmail: null } : p
          ),
        })),
    }),
    {
      name: `${BRAND.storagePrefix}:profiles`,
      storage: createJSONStorage(() => indexedDBStorage),
    }
  )
);
