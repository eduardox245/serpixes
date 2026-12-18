import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { BRAND } from '@/config/brand';
import { indexedDBStorage } from '@/core/storage/indexedDbStorage';

export type ThemeMode = 'light' | 'dark' | 'system';
export type BytePresenceMode = 'full' | 'discreet' | 'summary_only';

export interface SettingsState {
  theme: ThemeMode;
  soundEnabled: boolean;
  soundVolume: number; // 0..1
  byteSoundEnabled: boolean;
  bytePresence: BytePresenceMode;
  musicEnabled: boolean;
  hapticsEnabled: boolean;
  heartsEnabled: boolean;
  reducedMotion: boolean;
  sidebarCollapsed: boolean;
  placementDismissed: boolean;
  dailyGoalXp: number;
  reminderEnabled: boolean;
  reminderHour: number;
  reminderMinute: number;
  courseWaitlist: string[];
  setTheme: (theme: ThemeMode) => void;
  setSoundEnabled: (enabled: boolean) => void;
  setSoundVolume: (volume: number) => void;
  setByteSoundEnabled: (enabled: boolean) => void;
  setBytePresence: (mode: BytePresenceMode) => void;
  setMusicEnabled: (enabled: boolean) => void;
  setHapticsEnabled: (enabled: boolean) => void;
  setHeartsEnabled: (enabled: boolean) => void;
  setReducedMotion: (reduced: boolean) => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  dismissPlacement: () => void;
  setDailyGoalXp: (xp: number) => void;
  setReminder: (enabled: boolean, hour?: number, minute?: number) => void;
  toggleCourseWaitlist: (courseId: string) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'light',
      soundEnabled: true,
      soundVolume: 0.7,
      byteSoundEnabled: true,
      bytePresence: 'full',
      musicEnabled: false,
      hapticsEnabled: true,
      heartsEnabled: true,
      reducedMotion: false,
      sidebarCollapsed: false,
      placementDismissed: false,
      dailyGoalXp: 50,
      reminderEnabled: false,
      reminderHour: 19,
      reminderMinute: 0,
      courseWaitlist: [],
      setTheme: (theme) => set({ theme }),
      setSoundEnabled: (soundEnabled) => set({ soundEnabled }),
      setSoundVolume: (soundVolume) =>
        set({ soundVolume: Math.max(0, Math.min(1, soundVolume)) }),
      setByteSoundEnabled: (byteSoundEnabled) => set({ byteSoundEnabled }),
      setBytePresence: (bytePresence) => set({ bytePresence }),
      setMusicEnabled: (musicEnabled) => set({ musicEnabled }),
      setHapticsEnabled: (hapticsEnabled) => set({ hapticsEnabled }),
      setHeartsEnabled: (heartsEnabled) => set({ heartsEnabled }),
      setReducedMotion: (reducedMotion) => set({ reducedMotion }),
      setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),
      dismissPlacement: () => set({ placementDismissed: true }),
      setDailyGoalXp: (dailyGoalXp) =>
        set({ dailyGoalXp: Math.max(10, Math.min(300, dailyGoalXp)) }),
      setReminder: (reminderEnabled, hour, minute) =>
        set((state) => ({
          reminderEnabled,
          reminderHour: hour ?? state.reminderHour,
          reminderMinute: minute ?? state.reminderMinute,
        })),
      toggleCourseWaitlist: (courseId) =>
        set((state) => {
          const exists = state.courseWaitlist.includes(courseId);
          return {
            courseWaitlist: exists
              ? state.courseWaitlist.filter((id) => id !== courseId)
              : [...state.courseWaitlist, courseId],
          };
        }),
    }),
    {
      name: `${BRAND.storagePrefix}:settings`,
      storage: createJSONStorage(() => indexedDBStorage),
    }
  )
);
