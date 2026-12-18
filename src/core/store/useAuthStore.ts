import { create } from 'zustand';
import {
  authService,
  AuthServiceError,
  type AccountMergeChoice,
  type AuthUser,
  type ProgressSnapshotSummary,
} from '@/core/auth';
import { useProgressStore } from './useProgressStore';

export interface PendingAccountMerge {
  user: AuthUser;
  localSummary: ProgressSnapshotSummary;
  cloudSummary: ProgressSnapshotSummary | null;
}

interface AuthStoreState {
  user: AuthUser | null;
  status: 'idle' | 'loading' | 'authenticated' | 'unauthenticated';
  error: string | null;
  isConfigured: boolean;
  linkedUid: string | null;
  pendingMerge: PendingAccountMerge | null;

  initAuthListener: () => () => void;
  signInWithGoogle: (cloudSummaryOverride?: ProgressSnapshotSummary | null) => Promise<AuthUser | null>;
  resolvePendingMerge: (choice: AccountMergeChoice) => void;
  dismissPendingMerge: () => void;
  signOut: () => Promise<void>;
  clearError: () => void;
}

function getCurrentLocalSummary(): ProgressSnapshotSummary {
  const s = useProgressStore.getState();
  return {
    xp: s.xp,
    streakDays: s.streakDays,
    completedLessonsCount: Object.keys(s.completedLessons).length,
    gems: s.gems,
  };
}

function hasMeaningfulLocalProgress(summary: ProgressSnapshotSummary): boolean {
  return summary.xp > 0 || summary.completedLessonsCount > 0 || summary.streakDays > 0;
}

export const useAuthStore = create<AuthStoreState>((set, get) => ({
  user: null,
  status: 'idle',
  error: null,
  isConfigured: authService.isConfigured(),
  linkedUid: null,
  pendingMerge: null,

  initAuthListener() {
    set({ isConfigured: authService.isConfigured() });
    return authService.onAuthStateChanged((user) => {
      set({
        user,
        status: user ? 'authenticated' : 'unauthenticated',
        linkedUid: user ? user.uid : get().linkedUid,
      });
    });
  },

  async signInWithGoogle(cloudSummaryOverride = null) {
    set({ status: 'loading', error: null });
    try {
      const user = await authService.signInWithGoogle();
      const localSummary = getCurrentLocalSummary();
      const prevLinked = get().linkedUid;

      const needsMergePrompt =
        prevLinked !== user.uid &&
        (hasMeaningfulLocalProgress(localSummary) || cloudSummaryOverride !== null);

      set({
        user,
        status: 'authenticated',
        error: null,
        pendingMerge: needsMergePrompt
          ? {
              user,
              localSummary,
              cloudSummary: cloudSummaryOverride,
            }
          : null,
        linkedUid: needsMergePrompt ? prevLinked : user.uid,
      });
      return user;
    } catch (err) {
      const msg =
        err instanceof AuthServiceError
          ? err.message
          : 'No se pudo iniciar sesión con Google.';
      set({
        status: get().user ? 'authenticated' : 'unauthenticated',
        error: msg,
      });
      return null;
    }
  },

  resolvePendingMerge(choice) {
    const pending = get().pendingMerge;
    if (!pending) return;
    // In Etapa 1 we record the user's choice and link the local progress to the Google uid;
    // Etapa 2 (Firestore sync) will execute the actual cloud write/merge based on this choice.
    void choice;
    set({
      linkedUid: pending.user.uid,
      pendingMerge: null,
    });
  },

  dismissPendingMerge() {
    set({ pendingMerge: null });
  },

  async signOut() {
    set({ status: 'loading', error: null });
    try {
      await authService.signOut();
      set({
        user: null,
        status: 'unauthenticated',
        pendingMerge: null,
        error: null,
      });
    } catch (err) {
      const msg =
        err instanceof AuthServiceError
          ? err.message
          : 'No se pudo cerrar sesión ahora.';
      set({
        status: get().user ? 'authenticated' : 'unauthenticated',
        error: msg,
      });
    }
  },

  clearError() {
    set({ error: null });
  },
}));
