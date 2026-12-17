import { z } from 'zod';
import { useProfileStore } from '@/core/store/useProfileStore';
import { useProgressStore } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';

const BackupSchema = z.object({
  schemaVersion: z.literal(1),
  exportedAt: z.string(),
  profiles: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      goal: z.enum(['career', 'projects', 'automation', 'curiosity']),
      experienceLevel: z.enum(['zero', 'basics', 'some_code']),
      dailyGoalXp: z.number(),
      createdAt: z.string(),
    })
  ),
  activeProfileId: z.string().nullable(),
  progress: z.object({
    activeCourseId: z.string(),
    xp: z.number().min(0),
    dailyXp: z.number().min(0),
    dailyXpDate: z.string(),
    streakDays: z.number().min(0),
    streakFreezes: z.number().min(0),
    lastActiveDate: z.string().nullable(),
    activeDaysHistory: z.array(z.string()),
    frozenDaysHistory: z.array(z.string()),
    hearts: z.number().min(0),
    maxHearts: z.number().min(1),
    lastHeartLostAt: z.string().nullable(),
    gems: z.number().min(0),
    completedLessons: z.record(
      z.string(),
      z.object({
        completedAt: z.string(),
        bestAccuracy: z.number(),
        completions: z.number(),
        masteryLevel: z.union([z.literal(1), z.literal(2)]),
      })
    ),
    claimedChests: z.array(z.string()),
    unlockedAchievements: z.array(z.string()),
    reviewQueue: z.record(
      z.string(),
      z.object({
        exerciseId: z.string(),
        lessonId: z.string(),
        courseId: z.string(),
        mistakeCount: z.number(),
        intervalDays: z.number(),
        nextReviewAt: z.string(),
        lastMistakeAt: z.string(),
      })
    ),
    reviewsCompletedCount: z.number().min(0),
  }),
  settings: z.object({
    theme: z.enum(['light', 'dark', 'system']),
    soundEnabled: z.boolean(),
    hapticsEnabled: z.boolean(),
    heartsEnabled: z.boolean(),
    dailyGoalXp: z.number(),
    reminderEnabled: z.boolean(),
    reminderHour: z.number(),
    reminderMinute: z.number(),
  }),
});

export function exportProgressJson(): string {
  const profileState = useProfileStore.getState();
  const progressState = useProgressStore.getState();
  const settingsState = useSettingsStore.getState();

  const payload = {
    schemaVersion: 1 as const,
    exportedAt: new Date().toISOString(),
    profiles: profileState.profiles,
    activeProfileId: profileState.activeProfileId,
    progress: {
      activeCourseId: progressState.activeCourseId,
      xp: progressState.xp,
      dailyXp: progressState.dailyXp,
      dailyXpDate: progressState.dailyXpDate,
      streakDays: progressState.streakDays,
      streakFreezes: progressState.streakFreezes,
      lastActiveDate: progressState.lastActiveDate,
      activeDaysHistory: progressState.activeDaysHistory,
      frozenDaysHistory: progressState.frozenDaysHistory,
      hearts: progressState.hearts,
      maxHearts: progressState.maxHearts,
      lastHeartLostAt: progressState.lastHeartLostAt,
      gems: progressState.gems,
      completedLessons: progressState.completedLessons,
      claimedChests: progressState.claimedChests,
      unlockedAchievements: progressState.unlockedAchievements,
      reviewQueue: progressState.reviewQueue,
      reviewsCompletedCount: progressState.reviewsCompletedCount,
    },
    settings: {
      theme: settingsState.theme,
      soundEnabled: settingsState.soundEnabled,
      hapticsEnabled: settingsState.hapticsEnabled,
      heartsEnabled: settingsState.heartsEnabled,
      dailyGoalXp: settingsState.dailyGoalXp,
      reminderEnabled: settingsState.reminderEnabled,
      reminderHour: settingsState.reminderHour,
      reminderMinute: settingsState.reminderMinute,
    },
  };

  return JSON.stringify(payload, null, 2);
}

export function importProgressJson(rawJson: string): { ok: true } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(rawJson);
    const validated = BackupSchema.safeParse(parsed);
    if (!validated.success) {
      return {
        ok: false,
        error: 'El archivo no tiene un formato de respaldo válido.',
      };
    }

    const data = validated.data;
    useProfileStore.setState({
      profiles: data.profiles,
      activeProfileId: data.activeProfileId,
    });
    useProgressStore.setState({ ...data.progress });
    useSettingsStore.setState({ ...data.settings });

    return { ok: true };
  } catch {
    return {
      ok: false,
      error: 'No se pudo leer el archivo JSON. Verifica que no esté dañado.',
    };
  }
}

export function wipeAllLocalData(): void {
  useProgressStore.getState().resetProgress();
  useProfileStore.setState({ profiles: [], activeProfileId: null });
  useSettingsStore.setState({
    theme: 'light',
    soundEnabled: true,
    hapticsEnabled: true,
    heartsEnabled: true,
    dailyGoalXp: 50,
    reminderEnabled: false,
    reminderHour: 19,
    reminderMinute: 0,
  });
}
