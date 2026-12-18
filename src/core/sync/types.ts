import type { CompletedLessonRecord, ReviewItem } from '@/core/store/useProgressStore';
import type { BytePresenceMode, ThemeMode } from '@/core/store/useSettingsStore';
import type { ExperienceLevel, LearningGoal } from '@/core/store/useProfileStore';
import type { ByteAccessory } from '@/shared/byte/types';

export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'offline' | 'error';

export interface CloudProfileDoc {
  displayName: string;
  email: string | null;
  photoURL: string | null;
  goal: LearningGoal;
  experienceLevel: ExperienceLevel;
  updatedAt: number;
}

export interface CloudProgressDoc {
  activeCourseId: string;
  xp: number;
  dailyXp: number;
  dailyXpDate: string;
  streakDays: number;
  streakFreezes: number;
  lastActiveDate: string | null;
  activeDaysHistory: string[];
  frozenDaysHistory: string[];
  gems: number;
  completedLessons: Record<string, CompletedLessonRecord>;
  claimedChests: string[];
  unlockedAchievements: string[];
  reviewQueue: Record<string, ReviewItem>;
  reviewsCompletedCount: number;
  updatedAt: number;
}

export interface CloudSettingsDoc {
  theme: ThemeMode;
  soundEnabled: boolean;
  soundVolume: number;
  byteSoundEnabled: boolean;
  bytePresence: BytePresenceMode;
  musicEnabled: boolean;
  hapticsEnabled: boolean;
  heartsEnabled: boolean;
  reducedMotion: boolean;
  dailyGoalXp: number;
  reminderEnabled: boolean;
  reminderHour: number;
  reminderMinute: number;
  ownedAccessories: ByteAccessory[];
  equippedAccessories: ByteAccessory[];
  updatedAt: number;
}

/** Read-only for the client; written exclusively by server / payment webhook. */
export interface CloudEntitlementsDoc {
  plan: 'free' | 'pro';
  status: 'active' | 'grace_period' | 'cancelled' | 'expired' | 'free';
  expiresAt?: number | null;
  updatedAt: number;
}

export interface CloudUserBundle {
  profile: CloudProfileDoc | null;
  progress: CloudProgressDoc | null;
  settings: CloudSettingsDoc | null;
  entitlements: CloudEntitlementsDoc | null;
}
