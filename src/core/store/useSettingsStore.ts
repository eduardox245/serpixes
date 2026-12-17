import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { BRAND } from '@/config/brand';
import { indexedDBStorage } from '@/core/storage/indexedDbStorage';

export type ThemeMode = 'light' | 'dark' | 'system';

export interface SettingsState {
  theme: ThemeMode;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  heartsEnabled: boolean;
  dailyGoalXp: number;
  reminderEnabled: boolean;
  reminderHour: number;
  reminderMinute: number;
  setTheme: (theme: ThemeMode) => void;
  setSoundEnabled: (enabled: boolean) => void;
  setHapticsEnabled: (enabled: boolean) => void;
  setHeartsEnabled: (enabled: boolean) => void;
  setDailyGoalXp: (xp: number) => void;
  setReminder: (enabled: boolean, hour?: number, minute?: number) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'light',
      soundEnabled: true,
      hapticsEnabled: true,
      heartsEnabled: true,
      dailyGoalXp: 50,
      reminderEnabled: false,
      reminderHour: 19,
      reminderMinute: 0,
      setTheme: (theme) => set({ theme }),
      setSoundEnabled: (soundEnabled) => set({ soundEnabled }),
      setHapticsEnabled: (hapticsEnabled) => set({ hapticsEnabled }),
      setHeartsEnabled: (heartsEnabled) => set({ heartsEnabled }),
      setDailyGoalXp: (dailyGoalXp) =>
        set({ dailyGoalXp: Math.max(10, Math.min(300, dailyGoalXp)) }),
      setReminder: (reminderEnabled, hour, minute) =>
        set((state) => ({
          reminderEnabled,
          reminderHour: hour ?? state.reminderHour,
          reminderMinute: minute ?? state.reminderMinute,
        })),
    }),
    {
      name: `${BRAND.storagePrefix}:settings`,
      storage: createJSONStorage(() => indexedDBStorage),
    }
  )
);
