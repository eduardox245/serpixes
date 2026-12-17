import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { BRAND } from '@/config/brand';
import { indexedDBStorage } from '@/core/storage/indexedDbStorage';

export interface ReviewItem {
  exerciseId: string;
  lessonId: string;
  courseId: string;
  mistakeCount: number;
  intervalDays: number;
  nextReviewAt: string; // ISO date string
  lastMistakeAt: string;
}

export interface ProgressState {
  activeCourseId: string;
  xp: number;
  dailyXp: number;
  dailyXpDate: string;
  streakDays: number;
  lastActiveDate: string | null;
  hearts: number;
  maxHearts: number;
  gems: number;
  completedLessons: Record<string, { completedAt: string; bestAccuracy: number }>;
  claimedChests: string[];
  unlockedAchievements: string[];
  reviewQueue: Record<string, ReviewItem>;

  setActiveCourse: (courseId: string) => void;
  recordLessonCompleted: (params: {
    lessonId: string;
    earnedXp: number;
    accuracy: number;
    earnedGems?: number;
    now?: Date;
  }) => void;
  recordExerciseMistake: (params: {
    exerciseId: string;
    lessonId: string;
    courseId: string;
    now?: Date;
  }) => void;
  recordReviewSuccess: (exerciseId: string, now?: Date) => void;
  consumeHeart: () => void;
  refillHearts: () => void;
  claimChest: (chestId: string, rewardGems: number) => boolean;
  getDueReviewItems: (now?: Date) => ReviewItem[];
}

function toDayKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function daysBetween(dayA: string, dayB: string): number {
  const a = new Date(`${dayA}T00:00:00.000Z`).getTime();
  const b = new Date(`${dayB}T00:00:00.000Z`).getTime();
  return Math.round((b - a) / 86_400_000);
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      activeCourseId: 'fundamentos',
      xp: 0,
      dailyXp: 0,
      dailyXpDate: toDayKey(new Date()),
      streakDays: 0,
      lastActiveDate: null,
      hearts: 5,
      maxHearts: 5,
      gems: 50,
      completedLessons: {},
      claimedChests: [],
      unlockedAchievements: [],
      reviewQueue: {},

      setActiveCourse: (activeCourseId) => set({ activeCourseId }),

      recordLessonCompleted: ({ lessonId, earnedXp, accuracy, earnedGems = 10, now = new Date() }) => {
        const today = toDayKey(now);
        const state = get();

        const isSameDay = state.dailyXpDate === today;
        const nextDailyXp = (isSameDay ? state.dailyXp : 0) + earnedXp;

        let nextStreak = state.streakDays;
        if (!state.lastActiveDate) {
          nextStreak = 1;
        } else {
          const diff = daysBetween(state.lastActiveDate, today);
          if (diff === 1) nextStreak = state.streakDays + 1;
          else if (diff > 1) nextStreak = 1;
        }

        const prevLesson = state.completedLessons[lessonId];
        const bestAccuracy = prevLesson ? Math.max(prevLesson.bestAccuracy, accuracy) : accuracy;

        const nextAchievements = new Set(state.unlockedAchievements);
        if (Object.keys(state.completedLessons).length === 0) {
          nextAchievements.add('first_lesson');
        }
        if (accuracy === 100) {
          nextAchievements.add('perfect_score');
        }
        if (nextStreak >= 3) {
          nextAchievements.add('streak_3');
        }

        set({
          xp: state.xp + earnedXp,
          dailyXp: nextDailyXp,
          dailyXpDate: today,
          streakDays: nextStreak,
          lastActiveDate: today,
          gems: state.gems + earnedGems,
          completedLessons: {
            ...state.completedLessons,
            [lessonId]: {
              completedAt: now.toISOString(),
              bestAccuracy,
            },
          },
          unlockedAchievements: Array.from(nextAchievements),
        });
      },

      recordExerciseMistake: ({ exerciseId, lessonId, courseId, now = new Date() }) => {
        const state = get();
        const existing = state.reviewQueue[exerciseId];
        const nextReview = new Date(now.getTime() + 24 * 60 * 60 * 1000);

        set({
          reviewQueue: {
            ...state.reviewQueue,
            [exerciseId]: {
              exerciseId,
              lessonId,
              courseId,
              mistakeCount: (existing?.mistakeCount ?? 0) + 1,
              intervalDays: 1,
              nextReviewAt: nextReview.toISOString(),
              lastMistakeAt: now.toISOString(),
            },
          },
        });
      },

      recordReviewSuccess: (exerciseId, now = new Date()) => {
        const state = get();
        const existing = state.reviewQueue[exerciseId];
        if (!existing) return;

        const nextInterval = existing.intervalDays * 2;
        if (nextInterval >= 16) {
          const updated = { ...state.reviewQueue };
          delete updated[exerciseId];
          set({ reviewQueue: updated });
          return;
        }

        const nextReview = new Date(now.getTime() + nextInterval * 24 * 60 * 60 * 1000);
        set({
          reviewQueue: {
            ...state.reviewQueue,
            [exerciseId]: {
              ...existing,
              intervalDays: nextInterval,
              nextReviewAt: nextReview.toISOString(),
            },
          },
        });
      },

      consumeHeart: () =>
        set((state) => ({ hearts: Math.max(0, state.hearts - 1) })),

      refillHearts: () =>
        set((state) => ({ hearts: state.maxHearts })),

      claimChest: (chestId, rewardGems) => {
        const state = get();
        if (state.claimedChests.includes(chestId)) return false;
        set({
          claimedChests: [...state.claimedChests, chestId],
          gems: state.gems + rewardGems,
        });
        return true;
      },

      getDueReviewItems: (now = new Date()) => {
        const nowMs = now.getTime();
        return Object.values(get().reviewQueue).filter(
          (item) => new Date(item.nextReviewAt).getTime() <= nowMs
        );
      },
    }),
    {
      name: `${BRAND.storagePrefix}:progress`,
      storage: createJSONStorage(() => indexedDBStorage),
    }
  )
);
