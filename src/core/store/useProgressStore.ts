import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { BRAND } from '@/config/brand';
import { indexedDBStorage } from '@/core/storage/indexedDbStorage';

export const HEART_REGEN_MS = 20 * 60 * 1000; // 20 minutes per heart
export const STREAK_FREEZE_COST_GEMS = 50;

export interface ReviewItem {
  exerciseId: string;
  lessonId: string;
  courseId: string;
  mistakeCount: number;
  intervalDays: number;
  nextReviewAt: string; // ISO string
  lastMistakeAt: string;
}

export interface CompletedLessonRecord {
  completedAt: string;
  bestAccuracy: number;
  completions: number;
  masteryLevel: 1 | 2; // 2 = Crown / Mastery (100% accuracy or 2+ completions)
}

export interface ProgressState {
  activeCourseId: string;
  xp: number;
  dailyXp: number;
  dailyXpDate: string; // local YYYY-MM-DD
  streakDays: number;
  streakFreezes: number;
  lastActiveDate: string | null; // local YYYY-MM-DD
  activeDaysHistory: string[]; // local YYYY-MM-DD[]
  frozenDaysHistory: string[]; // local YYYY-MM-DD[]
  hearts: number;
  maxHearts: number;
  lastHeartLostAt: string | null;
  gems: number;
  completedLessons: Record<string, CompletedLessonRecord>;
  claimedChests: string[];
  unlockedAchievements: string[];
  achievementUnlockedAt: Record<string, string>;
  equippedCardId: string | null;
  pendingAchievementUnlocks: string[];
  reviewQueue: Record<string, ReviewItem>;
  reviewsCompletedCount: number;

  setActiveCourse: (courseId: string) => void;
  equipProfileCard: (achievementId: string | null) => void;
  consumeNextPendingAchievement: () => void;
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
  consumeHeart: (now?: Date) => void;
  refillHearts: () => void;
  syncHeartRegeneration: (now?: Date) => { regenerated: number; nextHeartInSeconds: number | null };
  buyStreakFreeze: () => boolean;
  claimChest: (chestId: string, rewardGems: number) => boolean;
  skipLessonsByPlacement: (lessonIds: string[], now?: Date) => void;
  getDueReviewItems: (now?: Date) => ReviewItem[];
  resetProgress: () => void;
}

/**
 * Local-timezone calendar date key (YYYY-MM-DD), avoiding UTC midnight drift.
 */
export function toLocalDayKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** Returns XP earned strictly today (0 if dailyXpDate is from an earlier day). */
export function getTodayXp(dailyXp: number, dailyXpDate: string, now = new Date()): number {
  return dailyXpDate === toLocalDayKey(now) ? Math.max(0, dailyXp) : 0;
}

export function localDaysBetween(dayA: string, dayB: string): number {
  const [yA, mA, dA] = dayA.split('-').map(Number);
  const [yB, mB, dB] = dayB.split('-').map(Number);
  const utcA = Date.UTC(yA, mA - 1, dA);
  const utcB = Date.UTC(yB, mB - 1, dB);
  return Math.round((utcB - utcA) / 86_400_000);
}

function addDaysToLocalKey(dayKey: string, delta: number): string {
  const [y, m, d] = dayKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d + delta);
  return toLocalDayKey(dt);
}

const initialProgressData = () => ({
  activeCourseId: 'fundamentos',
  xp: 0,
  dailyXp: 0,
  dailyXpDate: toLocalDayKey(new Date()),
  streakDays: 0,
  streakFreezes: 1,
  lastActiveDate: null as string | null,
  activeDaysHistory: [] as string[],
  frozenDaysHistory: [] as string[],
  hearts: 5,
  maxHearts: 5,
  lastHeartLostAt: null as string | null,
  gems: 50,
  completedLessons: {} as Record<string, CompletedLessonRecord>,
  claimedChests: [] as string[],
  unlockedAchievements: [] as string[],
  achievementUnlockedAt: {} as Record<string, string>,
  equippedCardId: null as string | null,
  pendingAchievementUnlocks: [] as string[],
  reviewQueue: {} as Record<string, ReviewItem>,
  reviewsCompletedCount: 0,
});

const COURSE_ACHIEVEMENT_TARGETS: Array<{ id: string; prefix: string; target: number }> = [
  { id: 'course_logica', prefix: 'fund-', target: 12 },
  { id: 'course_python', prefix: 'py-', target: 12 },
  { id: 'course_js', prefix: 'js-', target: 8 },
  { id: 'course_html', prefix: 'html-', target: 8 },
  { id: 'course_sql', prefix: 'sql-', target: 8 },
  { id: 'course_git', prefix: 'git-', target: 12 },
  { id: 'internet_navigator', prefix: 'net-', target: 12 },
  { id: 'ia_thinker', prefix: 'ia-', target: 12 },
  { id: 'data_architect', prefix: 'mod-', target: 12 },
  { id: 'prompt_crafter', prefix: 'prm-', target: 12 },
  { id: 'ia_guardian', prefix: 'eti-', target: 12 },
  { id: 'ts_guardian', prefix: 'ts-', target: 12 },
  { id: 'api_architect', prefix: 'api-', target: 17 },
  { id: 'nosql_builder', prefix: 'nosql-', target: 12 },
  { id: 'express_host', prefix: 'exp-', target: 12 },
  { id: 'sec_guardian', prefix: 'sec-', target: 12 },
];

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      ...initialProgressData(),

      setActiveCourse: (activeCourseId) => set({ activeCourseId }),

      equipProfileCard: (achievementId) => set({ equippedCardId: achievementId }),

      consumeNextPendingAchievement: () =>
        set((state) => ({
          pendingAchievementUnlocks: state.pendingAchievementUnlocks.slice(1),
        })),

      recordLessonCompleted: ({
        lessonId,
        earnedXp,
        accuracy,
        earnedGems = 10,
        now = new Date(),
      }) => {
        const today = toLocalDayKey(now);
        const state = get();

        const isSameDay = state.dailyXpDate === today;
        const nextDailyXp = (isSameDay ? state.dailyXp : 0) + earnedXp;

        let nextStreak = state.streakDays;
        let nextFreezes = state.streakFreezes;
        const nextFrozenHistory = [...state.frozenDaysHistory];

        if (!state.lastActiveDate) {
          nextStreak = 1;
        } else {
          const diff = localDaysBetween(state.lastActiveDate, today);
          if (diff === 1) {
            nextStreak = state.streakDays + 1;
          } else if (diff === 2 && nextFreezes > 0) {
            // Missed 1 day: consume a streak freeze and preserve the streak
            nextFreezes -= 1;
            nextStreak = state.streakDays + 1;
            const missedDay = addDaysToLocalKey(state.lastActiveDate, 1);
            if (!nextFrozenHistory.includes(missedDay)) {
              nextFrozenHistory.push(missedDay);
            }
          } else if (diff > 1) {
            nextStreak = 1;
          }
        }

        const nextActiveHistory = state.activeDaysHistory.includes(today)
          ? state.activeDaysHistory
          : [...state.activeDaysHistory, today];

        const prevLesson = state.completedLessons[lessonId];
        const completions = (prevLesson?.completions ?? 0) + 1;
        const bestAccuracy = prevLesson
          ? Math.max(prevLesson.bestAccuracy, accuracy)
          : accuracy;
        const masteryLevel: 1 | 2 = bestAccuracy === 100 || completions >= 2 ? 2 : 1;

        const nextXp = state.xp + earnedXp;
        const nextCompletedLessons: Record<string, CompletedLessonRecord> = {
          ...state.completedLessons,
          [lessonId]: {
            completedAt: now.toISOString(),
            bestAccuracy,
            completions,
            masteryLevel,
          },
        };

        const nextAchievements = new Set(state.unlockedAchievements);
        if (Object.keys(nextCompletedLessons).length >= 1) {
          nextAchievements.add('first_lesson');
        }
        if (accuracy === 100) {
          nextAchievements.add('perfect_score');
        }
        if (masteryLevel === 2) {
          nextAchievements.add('first_crown');
        }
        if (nextStreak >= 3) {
          nextAchievements.add('streak_3');
        }
        if (nextStreak >= 7) {
          nextAchievements.add('streak_7');
        }
        if (nextStreak >= 14) {
          nextAchievements.add('streak_14');
        }
        if (nextStreak >= 30) {
          nextAchievements.add('streak_30');
        }
        if (nextXp >= 250) {
          nextAchievements.add('xp_250');
        }

        // Check if lessons across 2+ distinct courses have been completed
        const lessonKeys = Object.keys(nextCompletedLessons);
        const prefixes = new Set(lessonKeys.map((id) => id.split('-')[0]));
        if (prefixes.size >= 2) {
          nextAchievements.add('explorer');
        }

        for (const c of COURSE_ACHIEVEMENT_TARGETS) {
          const count = lessonKeys.filter((id) => id.startsWith(c.prefix)).length;
          if (count >= c.target) {
            nextAchievements.add(c.id);
          }
        }

        const prevUnlockedSet = new Set(state.unlockedAchievements);
        const newlyUnlocked = Array.from(nextAchievements).filter((id) => !prevUnlockedSet.has(id));
        const nextUnlockedAt = { ...(state.achievementUnlockedAt ?? {}) };
        for (const id of newlyUnlocked) {
          if (!nextUnlockedAt[id]) {
            nextUnlockedAt[id] = now.toISOString();
          }
        }
        const nextPending = [
          ...(state.pendingAchievementUnlocks ?? []),
          ...newlyUnlocked.filter((id) => !(state.pendingAchievementUnlocks ?? []).includes(id)),
        ];

        set({
          xp: nextXp,
          dailyXp: nextDailyXp,
          dailyXpDate: today,
          streakDays: nextStreak,
          streakFreezes: nextFreezes,
          lastActiveDate: today,
          activeDaysHistory: nextActiveHistory,
          frozenDaysHistory: nextFrozenHistory,
          gems: state.gems + earnedGems,
          completedLessons: nextCompletedLessons,
          unlockedAchievements: Array.from(nextAchievements),
          achievementUnlockedAt: nextUnlockedAt,
          pendingAchievementUnlocks: nextPending,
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
        const wasUnlocked = state.unlockedAchievements.includes('first_review');
        const nextAchievements = new Set(state.unlockedAchievements);
        nextAchievements.add('first_review');
        const nextUnlockedAt = { ...(state.achievementUnlockedAt ?? {}) };
        if (!wasUnlocked && !nextUnlockedAt.first_review) {
          nextUnlockedAt.first_review = now.toISOString();
        }
        const nextPending =
          !wasUnlocked && !(state.pendingAchievementUnlocks ?? []).includes('first_review')
            ? [...(state.pendingAchievementUnlocks ?? []), 'first_review']
            : state.pendingAchievementUnlocks ?? [];

        if (!existing) {
          set({
            reviewsCompletedCount: state.reviewsCompletedCount + 1,
            unlockedAchievements: Array.from(nextAchievements),
            achievementUnlockedAt: nextUnlockedAt,
            pendingAchievementUnlocks: nextPending,
          });
          return;
        }

        const nextInterval = existing.intervalDays * 2;
        if (nextInterval >= 16) {
          const updated = { ...state.reviewQueue };
          delete updated[exerciseId];
          set({
            reviewQueue: updated,
            reviewsCompletedCount: state.reviewsCompletedCount + 1,
            unlockedAchievements: Array.from(nextAchievements),
          });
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
          reviewsCompletedCount: state.reviewsCompletedCount + 1,
          unlockedAchievements: Array.from(nextAchievements),
        });
      },

      consumeHeart: (now = new Date()) =>
        set((state) => {
          const nextHearts = Math.max(0, state.hearts - 1);
          return {
            hearts: nextHearts,
            lastHeartLostAt:
              state.hearts === state.maxHearts ? now.toISOString() : state.lastHeartLostAt ?? now.toISOString(),
          };
        }),

      refillHearts: () =>
        set((state) => ({ hearts: state.maxHearts, lastHeartLostAt: null })),

      syncHeartRegeneration: (now = new Date()) => {
        const state = get();
        if (state.hearts >= state.maxHearts || !state.lastHeartLostAt) {
          return { regenerated: 0, nextHeartInSeconds: null };
        }

        const elapsedMs = Math.max(0, now.getTime() - new Date(state.lastHeartLostAt).getTime());
        const gained = Math.floor(elapsedMs / HEART_REGEN_MS);

        if (gained > 0) {
          const nextHearts = Math.min(state.maxHearts, state.hearts + gained);
          if (nextHearts >= state.maxHearts) {
            set({ hearts: state.maxHearts, lastHeartLostAt: null });
            return { regenerated: nextHearts - state.hearts, nextHeartInSeconds: null };
          }
          const remainderMs = elapsedMs % HEART_REGEN_MS;
          const updatedAnchor = new Date(now.getTime() - remainderMs).toISOString();
          set({ hearts: nextHearts, lastHeartLostAt: updatedAnchor });
          return {
            regenerated: gained,
            nextHeartInSeconds: Math.ceil((HEART_REGEN_MS - remainderMs) / 1000),
          };
        }

        const remainingMs = HEART_REGEN_MS - (elapsedMs % HEART_REGEN_MS);
        return {
          regenerated: 0,
          nextHeartInSeconds: Math.ceil(remainingMs / 1000),
        };
      },

      buyStreakFreeze: () => {
        const state = get();
        if (state.gems < STREAK_FREEZE_COST_GEMS || state.streakFreezes >= 3) {
          return false;
        }
        set({
          gems: state.gems - STREAK_FREEZE_COST_GEMS,
          streakFreezes: state.streakFreezes + 1,
        });
        return true;
      },

      claimChest: (chestId, rewardGems) => {
        const state = get();
        if (state.claimedChests.includes(chestId)) return false;
        set({
          claimedChests: [...state.claimedChests, chestId],
          gems: state.gems + rewardGems,
        });
        return true;
      },

      skipLessonsByPlacement: (lessonIds, now = new Date()) => {
        if (lessonIds.length === 0) return;
        const state = get();
        const nextCompleted = { ...state.completedLessons };
        const iso = now.toISOString();
        for (const id of lessonIds) {
          if (!nextCompleted[id]) {
            nextCompleted[id] = {
              completedAt: iso,
              bestAccuracy: 100,
              completions: 1,
              masteryLevel: 1,
            };
          }
        }
        set({ completedLessons: nextCompleted });
      },

      getDueReviewItems: (now = new Date()) => {
        const nowMs = now.getTime();
        return Object.values(get().reviewQueue).filter(
          (item) => new Date(item.nextReviewAt).getTime() <= nowMs
        );
      },

      resetProgress: () => set(initialProgressData()),
    }),
    {
      name: `${BRAND.storagePrefix}:progress`,
      storage: createJSONStorage(() => indexedDBStorage),
      version: 2,
      migrate: (persistedState: unknown, version: number) => {
        if (!persistedState || typeof persistedState !== 'object') {
          return persistedState as ProgressState;
        }
        const state = persistedState as Partial<ProgressState>;
        if (version < 2 && state.completedLessons) {
          // Migrate legacy 2-unit apis-rest lesson IDs (v1) to 3-unit IDs (v2) without losing progress
          const LEGACY_API_MAP: Record<string, string> = {
            'api-u2-l4': 'api-u3-l1',
            'api-u2-l5': 'api-u3-l2',
            'api-u2-l6': 'api-u3-l3',
            'api-u2-l7': 'api-u3-l4',
            'api-u2-l8': 'api-u3-l5',
            'api-u2-l9': 'api-u3-l6',
            'api-u2-l10': 'api-u2-l4',
          };
          const migratedCompleted: Record<string, CompletedLessonRecord> = {};
          for (const [id, rec] of Object.entries(state.completedLessons)) {
            const nextId = LEGACY_API_MAP[id] ?? id;
            migratedCompleted[nextId] = rec;
          }
          state.completedLessons = migratedCompleted;

          if (state.reviewQueue) {
            const migratedReview: Record<string, ReviewItem> = {};
            for (const [exId, item] of Object.entries(state.reviewQueue)) {
              const nextLessonId = LEGACY_API_MAP[item.lessonId] ?? item.lessonId;
              migratedReview[exId] = { ...item, lessonId: nextLessonId };
            }
            state.reviewQueue = migratedReview;
          }
        }
        return state as ProgressState;
      },
    }
  )
);
