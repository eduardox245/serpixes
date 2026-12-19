import { create } from 'zustand';
import { isFirebaseConfigured, type AccountMergeChoice } from '@/core/auth';
import {
  mergeProfileDocs,
  mergeProgressDocs,
  mergeSettingsDocs,
} from '@/core/sync/conflictResolver';
import {
  fetchCloudBundle,
  pushCloudBundle,
} from '@/core/sync/firestoreSyncService';
import type {
  CloudProfileDoc,
  CloudProgressDoc,
  CloudSettingsDoc,
  CloudUserBundle,
  SyncStatus,
} from '@/core/sync/types';
import { useAuthStore } from './useAuthStore';
import { useByteStore } from './useByteStore';
import { useProfileStore } from './useProfileStore';
import { useProgressStore } from './useProgressStore';
import { useSettingsStore } from './useSettingsStore';

interface SyncStoreState {
  status: SyncStatus;
  lastSyncedAt: number | null;
  lastError: string | null;
  isOnline: boolean;

  syncWithCloud: (mode?: AccountMergeChoice) => Promise<void>;
  startSyncEngine: () => () => void;
}

function buildLocalProfileDoc(now: number): CloudProfileDoc {
  const authUser = useAuthStore.getState().user;
  const profileState = useProfileStore.getState();
  const active = profileState.profiles.find((p) => p.id === profileState.activeProfileId);

  return {
    displayName: authUser?.displayName || active?.name || 'Estudiante',
    email: authUser?.email ?? null,
    photoURL: authUser?.photoURL ?? null,
    goal: active?.goal ?? 'curiosity',
    experienceLevel: active?.experienceLevel ?? 'zero',
    updatedAt: now,
  };
}

function buildLocalProgressDoc(now: number): CloudProgressDoc {
  const p = useProgressStore.getState();
  return {
    activeCourseId: p.activeCourseId,
    xp: p.xp,
    dailyXp: p.dailyXp,
    dailyXpDate: p.dailyXpDate,
    streakDays: p.streakDays,
    streakFreezes: p.streakFreezes,
    lastActiveDate: p.lastActiveDate,
    activeDaysHistory: p.activeDaysHistory,
    frozenDaysHistory: p.frozenDaysHistory,
    gems: p.gems,
    completedLessons: p.completedLessons,
    claimedChests: p.claimedChests,
    unlockedAchievements: p.unlockedAchievements,
    reviewQueue: p.reviewQueue,
    reviewsCompletedCount: p.reviewsCompletedCount,
    updatedAt: now,
  };
}

function buildLocalSettingsDoc(now: number): CloudSettingsDoc {
  const s = useSettingsStore.getState();
  const b = useByteStore.getState();
  return {
    theme: s.theme,
    soundEnabled: s.soundEnabled,
    soundVolume: s.soundVolume,
    byteSoundEnabled: s.byteSoundEnabled,
    bytePresence: s.bytePresence,
    musicEnabled: s.musicEnabled,
    hapticsEnabled: s.hapticsEnabled,
    heartsEnabled: s.heartsEnabled,
    reducedMotion: s.reducedMotion,
    dailyGoalXp: s.dailyGoalXp,
    reminderEnabled: s.reminderEnabled,
    reminderHour: s.reminderHour,
    reminderMinute: s.reminderMinute,
    ownedAccessories: b.ownedAccessories,
    equippedAccessories: b.equippedAccessories,
    updatedAt: now,
  };
}

function applyProgressDocLocally(doc: CloudProgressDoc): void {
  useProgressStore.setState({
    activeCourseId: doc.activeCourseId,
    xp: doc.xp,
    dailyXp: doc.dailyXp,
    dailyXpDate: doc.dailyXpDate,
    streakDays: doc.streakDays,
    streakFreezes: doc.streakFreezes,
    lastActiveDate: doc.lastActiveDate,
    activeDaysHistory: doc.activeDaysHistory,
    frozenDaysHistory: doc.frozenDaysHistory,
    gems: doc.gems,
    completedLessons: doc.completedLessons,
    claimedChests: doc.claimedChests,
    unlockedAchievements: doc.unlockedAchievements,
    reviewQueue: doc.reviewQueue,
    reviewsCompletedCount: doc.reviewsCompletedCount,
  });
}

function applySettingsDocLocally(doc: CloudSettingsDoc): void {
  useSettingsStore.setState({
    theme: doc.theme,
    soundEnabled: doc.soundEnabled,
    soundVolume: doc.soundVolume,
    byteSoundEnabled: doc.byteSoundEnabled,
    bytePresence: doc.bytePresence,
    musicEnabled: doc.musicEnabled,
    hapticsEnabled: doc.hapticsEnabled,
    heartsEnabled: doc.heartsEnabled,
    reducedMotion: doc.reducedMotion,
    dailyGoalXp: doc.dailyGoalXp,
    reminderEnabled: doc.reminderEnabled,
    reminderHour: doc.reminderHour,
    reminderMinute: doc.reminderMinute,
  });
  useByteStore.setState({
    ownedAccessories: doc.ownedAccessories,
    equippedAccessories: doc.equippedAccessories,
  });
}

let isApplyingRemote = false;

export const useSyncStore = create<SyncStoreState>((set) => ({
  status: typeof navigator !== 'undefined' && navigator.onLine === false ? 'offline' : 'idle',
  lastSyncedAt: null,
  lastError: null,
  isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,

  async syncWithCloud(mode = 'merge') {
    const authState = useAuthStore.getState();
    const user = authState.user;
    if (!user || !isFirebaseConfigured()) {
      set({ status: 'idle' });
      return;
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      set({ status: 'offline', isOnline: false });
      return;
    }

    // 1. Block unverified email BEFORE making any Firestore progress/profile reads
    if (user.emailVerified === false) {
      useAuthStore.setState({ accessStatus: 'unverified_email' });
      set({
        status: 'error',
        lastError: 'Verifica tu correo electrónico antes de sincronizar tu progreso en la nube.',
      });
      return;
    }

    // 2. Always complete invite authorization check BEFORE calling fetchCloudBundle
    let accessStatus = authState.accessStatus;
    if (accessStatus === 'unknown' || accessStatus === 'checking') {
      set({ status: 'syncing', lastError: null, isOnline: true });
      accessStatus = await useAuthStore.getState().refreshAccessStatus();
      // Abort if the authenticated user changed while authorization was checking
      if (useAuthStore.getState().user?.uid !== user.uid) {
        set({ status: 'idle' });
        return;
      }
    }

    if (accessStatus === 'offline') {
      set({ status: 'offline', isOnline: false, lastError: null });
      return;
    }

    if (accessStatus === 'unverified_email') {
      set({
        status: 'error',
        lastError: 'Verifica tu correo electrónico antes de sincronizar tu progreso en la nube.',
      });
      return;
    }

    if (accessStatus !== 'authorized') {
      set({
        status: 'error',
        lastError: 'Tu cuenta aún no está en la lista de invitaciones para sincronizar en la nube.',
      });
      return;
    }

    set({ status: 'syncing', lastError: null, isOnline: true });

    try {
      const now = Date.now();
      const localProfile = buildLocalProfileDoc(now);
      const localProgress = buildLocalProgressDoc(now);
      const localSettings = buildLocalSettingsDoc(now);

      const cloud: CloudUserBundle | null = await fetchCloudBundle(user.uid);
      // Abort if account switched while Firestore request was in flight
      if (useAuthStore.getState().user?.uid !== user.uid) {
        set({ status: 'idle' });
        return;
      }
      if (!cloud) {
        set({ status: 'idle' });
        return;
      }

      let finalProfile = localProfile;
      let finalProgress = localProgress;
      let finalSettings = localSettings;

      if (mode === 'use_cloud') {
        finalProfile = cloud.profile ?? localProfile;
        finalProgress = cloud.progress ?? localProgress;
        finalSettings = cloud.settings ?? localSettings;
      } else if (mode === 'merge') {
        finalProfile = cloud.profile
          ? mergeProfileDocs(localProfile, cloud.profile)
          : localProfile;
        finalProgress = cloud.progress
          ? mergeProgressDocs(localProgress, cloud.progress)
          : localProgress;
        finalSettings = cloud.settings
          ? mergeSettingsDocs(localSettings, cloud.settings)
          : localSettings;
      }
      // mode === 'keep_local' keeps local docs as source of truth

      isApplyingRemote = true;
      try {
        applyProgressDocLocally(finalProgress);
        applySettingsDocLocally(finalSettings);
      } finally {
        isApplyingRemote = false;
      }

      await pushCloudBundle(user.uid, {
        profile: finalProfile,
        progress: finalProgress,
        settings: finalSettings,
      });

      set({
        status: 'synced',
        lastSyncedAt: Date.now(),
        lastError: null,
      });
    } catch {
      const offlineNow = typeof navigator !== 'undefined' && navigator.onLine === false;
      set({
        status: offlineNow ? 'offline' : 'error',
        isOnline: !offlineNow,
        lastError: offlineNow ? null : 'No se pudo sincronizar ahora; se reintentará al conectar.',
      });
    }
  },

  startSyncEngine() {
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;

    const scheduleSync = () => {
      if (isApplyingRemote) return;
      if (!useAuthStore.getState().user) return;
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        void useSyncStore.getState().syncWithCloud('merge');
      }, 1500);
    };

    const unsubProgress = useProgressStore.subscribe(scheduleSync);
    const unsubSettings = useSettingsStore.subscribe(scheduleSync);
    const unsubByte = useByteStore.subscribe(scheduleSync);

    let lastUid = useAuthStore.getState().user?.uid ?? null;
    const unsubAuth = useAuthStore.subscribe((state) => {
      const nextUid = state.user?.uid ?? null;
      if (nextUid && nextUid !== lastUid && !state.pendingMerge) {
        lastUid = nextUid;
        void useSyncStore.getState().syncWithCloud('merge');
      } else if (!nextUid) {
        lastUid = null;
        set({ status: 'idle', lastSyncedAt: null });
      }
    });

    const handleOnline = () => {
      set({ isOnline: true });
      if (useAuthStore.getState().user) {
        void useSyncStore.getState().syncWithCloud('merge');
      }
    };
    const handleOffline = () => {
      set({ isOnline: false, status: useAuthStore.getState().user ? 'offline' : 'idle' });
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('online', handleOnline);
      window.addEventListener('offline', handleOffline);
    }

    // Initial background sync if already signed in
    if (useAuthStore.getState().user && !useAuthStore.getState().pendingMerge) {
      void useSyncStore.getState().syncWithCloud('merge');
    }

    return () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      unsubProgress();
      unsubSettings();
      unsubByte();
      unsubAuth();
      if (typeof window !== 'undefined') {
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
      }
    };
  },
}));
