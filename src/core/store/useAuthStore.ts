import { create } from 'zustand';
import {
  authService,
  AuthServiceError,
  type AccountMergeChoice,
  type AuthUser,
  type ProgressSnapshotSummary,
} from '@/core/auth';
import { useProfileStore } from './useProfileStore';
import { useProgressStore } from './useProgressStore';
import { fetchCloudBundle } from '@/core/sync/firestoreSyncService';

export interface PendingAccountMerge {
  user: AuthUser;
  localSummary: ProgressSnapshotSummary;
  cloudSummary: ProgressSnapshotSummary | null;
  /** True when the device has 2+ local profiles sharing global device progress. */
  multiProfileWarning?: boolean;
  /** Non-null when the active local profile was already linked to a different Google UID. */
  differentAccountEmail?: string | null;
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
  deleteAccountAndCloudData: () => Promise<{ ok: boolean; requiresRecentLogin?: boolean; error?: string }>;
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

      let cloudSummary = cloudSummaryOverride;
      if (cloudSummary === null) {
        try {
          const bundle = await fetchCloudBundle(user.uid);
          if (bundle?.progress) {
            cloudSummary = {
              xp: bundle.progress.xp,
              streakDays: bundle.progress.streakDays,
              completedLessonsCount: Object.keys(bundle.progress.completedLessons).length,
              gems: bundle.progress.gems,
            };
          }
        } catch {
          // Offline or Firestore not enabled yet — proceed gracefully
        }
      }

      const profileState = useProfileStore.getState();
      const activeLocalProfile = profileState.profiles.find(
        (p) => p.id === profileState.activeProfileId
      );
      const hasMultipleLocalProfiles = profileState.profiles.length > 1;
      const differentAccountConflict =
        Boolean(activeLocalProfile?.linkedUid) && activeLocalProfile?.linkedUid !== user.uid;

      const needsMergePrompt =
        differentAccountConflict ||
        (prevLinked !== user.uid &&
          (hasMeaningfulLocalProgress(localSummary) || cloudSummary !== null));

      if (!needsMergePrompt) {
        // Safe to link immediately without losing or mixing progress
        profileState.linkProfileToGoogle({
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
        });
      }

      set({
        user,
        status: 'authenticated',
        error: null,
        pendingMerge: needsMergePrompt
          ? {
              user,
              localSummary,
              cloudSummary,
              multiProfileWarning:
                hasMultipleLocalProfiles && hasMeaningfulLocalProgress(localSummary),
              differentAccountEmail: differentAccountConflict
                ? activeLocalProfile?.linkedEmail ?? activeLocalProfile?.linkedUid ?? null
                : null,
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

    // Safely associate or reuse the matching linked local profile without duplicates
    useProfileStore.getState().linkProfileToGoogle({
      uid: pending.user.uid,
      email: pending.user.email,
      displayName: pending.user.displayName,
    });

    set({
      linkedUid: pending.user.uid,
      pendingMerge: null,
    });
    void import('./useSyncStore').then(({ useSyncStore }) => {
      void useSyncStore.getState().syncWithCloud(choice);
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

  async deleteAccountAndCloudData() {
    const currentUser = get().user;
    if (!currentUser) {
      return { ok: false, error: 'No hay ninguna cuenta conectada.' };
    }
    set({ status: 'loading', error: null });
    try {
      const { deleteUserCloudData } = await import('@/core/sync/firestoreSyncService');
      await deleteUserCloudData(currentUser.uid);
      await authService.deleteAccount();
      useProfileStore.getState().unlinkProfileGoogle(currentUser.uid);
      set({
        user: null,
        status: 'unauthenticated',
        linkedUid: null,
        pendingMerge: null,
        error: null,
      });
      return { ok: true };
    } catch (err) {
      const authErr = err instanceof AuthServiceError ? err : null;
      const requiresRecentLogin = authErr?.code === 'requires_recent_login';
      const msg =
        authErr?.message ?? 'No se pudo eliminar la cuenta ahora. Intenta de nuevo.';
      set({
        status: get().user ? 'authenticated' : 'unauthenticated',
        error: msg,
      });
      return { ok: false, requiresRecentLogin, error: msg };
    }
  },

  clearError() {
    set({ error: null });
  },
}));
