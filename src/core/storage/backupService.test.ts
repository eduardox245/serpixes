import { beforeEach, describe, expect, it } from 'vitest';
import { useProfileStore } from '@/core/store/useProfileStore';
import { useProgressStore } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import {
  exportProgressJson,
  importProgressJson,
  wipeAllLocalData,
} from './backupService';

describe('backupService (JSON export / import / wipe)', () => {
  beforeEach(() => {
    wipeAllLocalData();
  });

  it('exports and restores full profile, progress, and settings cleanly', () => {
    const profile = useProfileStore.getState().createProfile({
      name: 'Diego',
      goal: 'projects',
      experienceLevel: 'zero',
      dailyGoalXp: 100,
    });
    useProgressStore.getState().recordLessonCompleted({
      lessonId: 'fund-u1-l1',
      earnedXp: 40,
      accuracy: 100,
    });
    useSettingsStore.getState().setTheme('dark');

    const exported = exportProgressJson();

    wipeAllLocalData();
    expect(useProfileStore.getState().profiles).toHaveLength(0);
    expect(useProgressStore.getState().xp).toBe(0);

    const restored = importProgressJson(exported);
    expect(restored.ok).toBe(true);
    expect(useProfileStore.getState().activeProfileId).toBe(profile.id);
    expect(useProgressStore.getState().xp).toBe(40);
    expect(useSettingsStore.getState().theme).toBe('dark');
  });

  it('rejects malformed or invalid backup files safely', () => {
    expect(importProgressJson('not json').ok).toBe(false);
    expect(importProgressJson('{"schemaVersion": 99}').ok).toBe(false);
  });
});
