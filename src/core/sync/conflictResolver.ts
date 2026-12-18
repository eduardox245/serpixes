import {
  localDaysBetween,
  toLocalDayKey,
  type CompletedLessonRecord,
  type ReviewItem,
} from '@/core/store/useProgressStore';
import type {
  CloudProfileDoc,
  CloudProgressDoc,
  CloudSettingsDoc,
} from './types';

function uniqueSorted(items: string[]): string[] {
  return Array.from(new Set(items.filter(Boolean))).sort();
}

function addDays(dayKey: string, delta: number): string {
  const [y, m, d] = dayKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d + delta);
  return toLocalDayKey(dt);
}

/**
 * Recomputes streakDays deterministically from the union of active and frozen calendar dates.
 * - Active days increment the streak.
 * - Frozen days bridge gaps without breaking the streak (nor artificially inflating beyond active days).
 */
export function recomputeStreakFromDates(
  activeDaysHistory: string[],
  frozenDaysHistory: string[],
  now = new Date()
): { streakDays: number; lastActiveDate: string | null } {
  const activeSet = new Set(activeDaysHistory);
  const frozenSet = new Set(frozenDaysHistory);
  const sortedActive = uniqueSorted(activeDaysHistory);
  const lastActiveDate = sortedActive.length > 0 ? sortedActive[sortedActive.length - 1] : null;

  if (!lastActiveDate) {
    return { streakDays: 0, lastActiveDate: null };
  }

  const today = toLocalDayKey(now);
  const yesterday = addDays(today, -1);

  // Determine the latest valid anchor day (today if active/frozen, else yesterday if active/frozen)
  let cursor: string | null = null;
  if (activeSet.has(today) || frozenSet.has(today)) {
    cursor = today;
  } else if (activeSet.has(yesterday) || frozenSet.has(yesterday)) {
    cursor = yesterday;
  } else {
    // Gap of 2+ days without activity or freeze -> streak expired
    return { streakDays: 0, lastActiveDate };
  }

  let streakDays = 0;
  let guard = 0;
  while (cursor && guard < 3650) {
    guard += 1;
    if (activeSet.has(cursor)) {
      streakDays += 1;
      cursor = addDays(cursor, -1);
    } else if (frozenSet.has(cursor)) {
      // Frozen day keeps the chain alive without counting as an extra active day
      cursor = addDays(cursor, -1);
    } else {
      break;
    }
  }

  // Edge case: if cursor is today/yesterday and lastActiveDate is strictly in the future (clock skew)
  if (streakDays === 0 && localDaysBetween(lastActiveDate, today) <= 1) {
    return { streakDays: 1, lastActiveDate };
  }

  return { streakDays, lastActiveDate };
}

function mergeLessonRecords(
  a: CompletedLessonRecord,
  b: CompletedLessonRecord
): CompletedLessonRecord {
  const earliestCompletedAt =
    a.completedAt && b.completedAt
      ? a.completedAt <= b.completedAt
        ? a.completedAt
        : b.completedAt
      : a.completedAt || b.completedAt;

  return {
    completedAt: earliestCompletedAt,
    bestAccuracy: Math.max(a.bestAccuracy, b.bestAccuracy),
    completions: Math.max(a.completions, b.completions),
    masteryLevel: Math.max(a.masteryLevel, b.masteryLevel) as 1 | 2,
  };
}

function mergeReviewQueues(
  localQueue: Record<string, ReviewItem>,
  cloudQueue: Record<string, ReviewItem>
): Record<string, ReviewItem> {
  const keys = new Set([...Object.keys(localQueue), ...Object.keys(cloudQueue)]);
  const merged: Record<string, ReviewItem> = {};
  for (const key of keys) {
    const a = localQueue[key];
    const b = cloudQueue[key];
    if (a && !b) {
      merged[key] = a;
    } else if (!a && b) {
      merged[key] = b;
    } else if (a && b) {
      const newer = a.lastMistakeAt >= b.lastMistakeAt ? a : b;
      merged[key] = {
        ...newer,
        mistakeCount: Math.max(a.mistakeCount, b.mistakeCount),
      };
    }
  }
  return merged;
}

/**
 * Deterministic conflict resolution for user progress:
 * - XP, gems, streakFreezes, reviewsCompletedCount: monotonic max
 * - completedLessons: union of IDs + max mastery/accuracy/completions
 * - claimedChests, unlockedAchievements: union
 * - streak: recomputed from the union of activeDaysHistory + frozenDaysHistory
 * - activeCourseId: last-write-wins by updatedAt
 */
export function mergeProgressDocs(
  local: CloudProgressDoc,
  cloud: CloudProgressDoc,
  now = new Date()
): CloudProgressDoc {
  const lessonIds = new Set([
    ...Object.keys(local.completedLessons),
    ...Object.keys(cloud.completedLessons),
  ]);
  const completedLessons: Record<string, CompletedLessonRecord> = {};
  for (const id of lessonIds) {
    const l = local.completedLessons[id];
    const c = cloud.completedLessons[id];
    if (l && c) {
      completedLessons[id] = mergeLessonRecords(l, c);
    } else if (l) {
      completedLessons[id] = l;
    } else if (c) {
      completedLessons[id] = c;
    }
  }

  const activeDaysHistory = uniqueSorted([
    ...local.activeDaysHistory,
    ...cloud.activeDaysHistory,
  ]);
  const frozenDaysHistory = uniqueSorted([
    ...local.frozenDaysHistory,
    ...cloud.frozenDaysHistory,
  ]);
  const { streakDays, lastActiveDate } = recomputeStreakFromDates(
    activeDaysHistory,
    frozenDaysHistory,
    now
  );

  let dailyXpDate = local.dailyXpDate;
  let dailyXp = local.dailyXp;
  if (cloud.dailyXpDate === local.dailyXpDate) {
    dailyXp = Math.max(local.dailyXp, cloud.dailyXp);
  } else if (cloud.dailyXpDate > local.dailyXpDate) {
    dailyXpDate = cloud.dailyXpDate;
    dailyXp = cloud.dailyXp;
  }

  const cloudIsNewer = cloud.updatedAt > local.updatedAt;

  return {
    activeCourseId: cloudIsNewer ? cloud.activeCourseId : local.activeCourseId,
    xp: Math.max(local.xp, cloud.xp),
    dailyXp,
    dailyXpDate,
    streakDays,
    streakFreezes: Math.max(local.streakFreezes, cloud.streakFreezes),
    lastActiveDate,
    activeDaysHistory,
    frozenDaysHistory,
    gems: Math.max(local.gems, cloud.gems),
    completedLessons,
    claimedChests: uniqueSorted([...local.claimedChests, ...cloud.claimedChests]),
    unlockedAchievements: uniqueSorted([
      ...local.unlockedAchievements,
      ...cloud.unlockedAchievements,
    ]),
    reviewQueue: mergeReviewQueues(local.reviewQueue, cloud.reviewQueue),
    reviewsCompletedCount: Math.max(
      local.reviewsCompletedCount,
      cloud.reviewsCompletedCount
    ),
    updatedAt: Math.max(local.updatedAt, cloud.updatedAt, now.getTime()),
  };
}

/**
 * Deterministic conflict resolution for settings & Byte accessories:
 * - ownedAccessories: set union (never lose purchased items)
 * - Preferences & equippedAccessories: last-write-wins by updatedAt
 */
export function mergeSettingsDocs(
  local: CloudSettingsDoc,
  cloud: CloudSettingsDoc
): CloudSettingsDoc {
  const ownedAccessories = Array.from(
    new Set([...local.ownedAccessories, ...cloud.ownedAccessories])
  );
  const winner = cloud.updatedAt > local.updatedAt ? cloud : local;

  return {
    ...winner,
    ownedAccessories,
    equippedAccessories: winner.equippedAccessories.filter((acc) =>
      ownedAccessories.includes(acc)
    ),
    updatedAt: Math.max(local.updatedAt, cloud.updatedAt),
  };
}

/**
 * Last-write-wins by updatedAt for profile metadata.
 */
export function mergeProfileDocs(
  local: CloudProfileDoc,
  cloud: CloudProfileDoc
): CloudProfileDoc {
  return cloud.updatedAt > local.updatedAt ? cloud : local;
}
