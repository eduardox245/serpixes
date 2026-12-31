import { getCourseById, getAvailableCourseIds } from '../../content/catalogLoader';
import { splitExercisesIntoBlocks } from '../../content/types';
import {
  importMergedProgress,
  type LessonProgressRecord,
  type UserProgressSnapshot,
} from './database';

export interface SerpixesBackupV1 {
  schemaVersion: 1;
  exportedAt: string;
  profiles: Array<{
    id: string;
    name: string;
    goal: 'career' | 'projects' | 'automation' | 'curiosity';
    experienceLevel: 'zero' | 'basics' | 'some_code';
    dailyGoalXp: number;
    createdAt: string;
  }>;
  activeProfileId: string | null;
  progress: {
    activeCourseId: string;
    xp: number;
    dailyXp: number;
    dailyXpDate: string;
    streakDays: number;
    streakFreezes: number;
    lastActiveDate: string | null;
    activeDaysHistory: string[];
    frozenDaysHistory: string[];
    hearts: number;
    maxHearts: number;
    lastHeartLostAt: string | null;
    gems: number;
    completedLessons: Record<
      string,
      {
        completedAt: string;
        bestAccuracy: number;
        completions: number;
        masteryLevel: 1 | 2;
      }
    >;
    claimedChests: string[];
    unlockedAchievements: string[];
    reviewQueue: Record<string, unknown>;
    reviewsCompletedCount: number;
  };
  settings: {
    theme: 'light' | 'dark' | 'system';
    soundEnabled: boolean;
    hapticsEnabled: boolean;
    heartsEnabled: boolean;
    dailyGoalXp: number;
    reminderEnabled: boolean;
    reminderHour: number;
    reminderMinute: number;
  };
}

function getLessonBlockCountMap(): Record<string, number> {
  const map: Record<string, number> = {};
  for (const courseId of getAvailableCourseIds()) {
    const course = getCourseById(courseId);
    for (const unit of course.units) {
      for (const lesson of unit.lessons) {
        map[lesson.id] = splitExercisesIntoBlocks(lesson.exercises).length;
      }
    }
  }
  return map;
}

export function exportProgressJsonV1(
  snapshot: UserProgressSnapshot,
  themeMode: 'light' | 'dark'
): string {
  const completedLessons: SerpixesBackupV1['progress']['completedLessons'] = {};
  for (const [lessonId, rec] of Object.entries(snapshot.lessons)) {
    if (rec.completedAt) {
      completedLessons[lessonId] = {
        completedAt: rec.completedAt,
        bestAccuracy: rec.bestAccuracy,
        completions: Math.max(1, rec.completions),
        masteryLevel: rec.bestAccuracy >= 0.9 ? 2 : 1,
      };
    }
  }

  const payload: SerpixesBackupV1 = {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    profiles: [
      {
        id: snapshot.profile.id,
        name: snapshot.profile.name,
        goal: 'curiosity',
        experienceLevel: 'zero',
        dailyGoalXp: snapshot.profile.dailyGoalXp,
        createdAt: snapshot.profile.createdAt,
      },
    ],
    activeProfileId: snapshot.profile.id,
    progress: {
      activeCourseId: snapshot.activeCourseId,
      xp: snapshot.xp,
      dailyXp: snapshot.dailyXp,
      dailyXpDate: snapshot.dailyXpDate,
      streakDays: snapshot.streakDays,
      streakFreezes: snapshot.streakFreezes,
      lastActiveDate: snapshot.lastActiveDate,
      activeDaysHistory: snapshot.lastActiveDate ? [snapshot.lastActiveDate] : [],
      frozenDaysHistory: [],
      hearts: 5,
      maxHearts: 5,
      lastHeartLostAt: null,
      gems: snapshot.gems,
      completedLessons,
      claimedChests: snapshot.claimedChests,
      unlockedAchievements: snapshot.unlockedAchievements,
      reviewQueue: {},
      reviewsCompletedCount: snapshot.practiceSessionsCount,
    },
    settings: {
      theme: themeMode,
      soundEnabled: true,
      hapticsEnabled: true,
      heartsEnabled: false,
      dailyGoalXp: snapshot.profile.dailyGoalXp,
      reminderEnabled: false,
      reminderHour: 19,
      reminderMinute: 0,
    },
  };

  return JSON.stringify(payload, null, 2);
}

export function importProgressJsonV1(
  rawJson: string
): { ok: true; snapshot: UserProgressSnapshot; importedLessons: number } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(rawJson) as Partial<SerpixesBackupV1>;
    if (parsed.schemaVersion !== 1 || !parsed.progress || typeof parsed.progress !== 'object') {
      return {
        ok: false,
        error: 'El archivo no tiene el formato de respaldo Serpixes (schemaVersion 1).',
      };
    }

    const activeProfile =
      parsed.profiles?.find((p) => p.id === parsed.activeProfileId) ?? parsed.profiles?.[0];

    const blockCounts = getLessonBlockCountMap();
    const incomingLessons: Record<string, LessonProgressRecord> = {};
    const rawCompleted = parsed.progress.completedLessons ?? {};
    for (const [lessonId, item] of Object.entries(rawCompleted)) {
      if (!item || typeof item !== 'object') continue;
      const totalBlocks = blockCounts[lessonId] ?? 2;
      incomingLessons[lessonId] = {
        lessonId,
        completedBlocks: totalBlocks,
        totalBlocks,
        completedAt: typeof item.completedAt === 'string' ? item.completedAt : new Date().toISOString(),
        bestAccuracy: typeof item.bestAccuracy === 'number' ? item.bestAccuracy : 1,
        completions: typeof item.completions === 'number' ? item.completions : 1,
      };
    }

    const validCourses = new Set(getAvailableCourseIds());
    const incomingCourse =
      typeof parsed.progress.activeCourseId === 'string' &&
      validCourses.has(parsed.progress.activeCourseId)
        ? parsed.progress.activeCourseId
        : undefined;

    const merged = importMergedProgress({
      name: activeProfile?.name,
      dailyGoalXp: activeProfile?.dailyGoalXp ?? parsed.settings?.dailyGoalXp,
      activeCourseId: incomingCourse,
      xp: typeof parsed.progress.xp === 'number' ? parsed.progress.xp : 0,
      dailyXp: typeof parsed.progress.dailyXp === 'number' ? parsed.progress.dailyXp : 0,
      dailyXpDate:
        typeof parsed.progress.dailyXpDate === 'string' ? parsed.progress.dailyXpDate : undefined,
      streakDays: typeof parsed.progress.streakDays === 'number' ? parsed.progress.streakDays : 0,
      streakFreezes:
        typeof parsed.progress.streakFreezes === 'number' ? parsed.progress.streakFreezes : 0,
      lastActiveDate: parsed.progress.lastActiveDate ?? null,
      gems: typeof parsed.progress.gems === 'number' ? parsed.progress.gems : 0,
      claimedChests: Array.isArray(parsed.progress.claimedChests)
        ? parsed.progress.claimedChests
        : [],
      unlockedAchievements: Array.isArray(parsed.progress.unlockedAchievements)
        ? parsed.progress.unlockedAchievements
        : [],
      lessons: incomingLessons,
    });

    return {
      ok: true,
      snapshot: merged,
      importedLessons: Object.keys(incomingLessons).length,
    };
  } catch {
    return {
      ok: false,
      error: 'No se pudo leer el texto JSON. Verifica que copiaste el respaldo completo.',
    };
  }
}
