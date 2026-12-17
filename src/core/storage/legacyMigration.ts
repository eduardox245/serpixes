import { BRAND } from '@/config/brand';
import { useProfileStore } from '@/core/store/useProfileStore';
import { useProgressStore, toLocalDayKey } from '@/core/store/useProgressStore';
import { indexedDBStorage } from './indexedDbStorage';

const MIGRATION_FLAG_KEY = `${BRAND.storagePrefix}:legacy_migrated`;
const LEGACY_LOCALSTORAGE_KEY = 'neonbyte_save_v1';

interface LegacySaveShape {
  xp?: number;
  streak?: number;
  streakDays?: number;
  gems?: number;
  coins?: number;
  playerName?: string;
  completedLevels?: string[];
  completedLessons?: string[] | Record<string, unknown>;
}

/**
 * Migrates user progress from older app versions (localStorage key `neonbyte_save_v1`
 * or legacy Electron userData folder `neonbyte-data/coderunner-save.json`) once.
 */
export async function migrateLegacyProgressIfNeeded(): Promise<boolean> {
  const alreadyMigrated = await indexedDBStorage.getItem(MIGRATION_FLAG_KEY);
  if (alreadyMigrated === '1') return false;

  // Do not overwrite if user already has progress in Serpixes
  const currentXp = useProgressStore.getState().xp;
  if (currentXp > 0) {
    await indexedDBStorage.setItem(MIGRATION_FLAG_KEY, '1');
    return false;
  }

  let legacy: LegacySaveShape | null = null;

  // 1. Check Electron legacy userData folder
  if (typeof window !== 'undefined' && window.desktopBridge?.readLegacySave) {
    try {
      const diskLegacy = await window.desktopBridge.readLegacySave();
      if (diskLegacy && typeof diskLegacy === 'object') {
        legacy = diskLegacy as LegacySaveShape;
      }
    } catch {
      // Ignore read errors
    }
  }

  // 2. Check legacy browser localStorage key
  if (!legacy && typeof window !== 'undefined' && window.localStorage) {
    try {
      const raw = window.localStorage.getItem(LEGACY_LOCALSTORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          legacy = parsed as LegacySaveShape;
        }
      }
    } catch {
      // Ignore malformed legacy localStorage
    }
  }

  if (!legacy) {
    await indexedDBStorage.setItem(MIGRATION_FLAG_KEY, '1');
    return false;
  }

  const migratedXp = typeof legacy.xp === 'number' && legacy.xp > 0 ? Math.round(legacy.xp) : 0;
  const migratedStreak =
    typeof legacy.streakDays === 'number'
      ? legacy.streakDays
      : typeof legacy.streak === 'number'
      ? legacy.streak
      : 0;
  const migratedGems =
    typeof legacy.gems === 'number'
      ? legacy.gems
      : typeof legacy.coins === 'number'
      ? legacy.coins
      : 50;

  const today = toLocalDayKey(new Date());

  useProgressStore.setState((state) => ({
    xp: state.xp + migratedXp,
    streakDays: Math.max(state.streakDays, migratedStreak),
    gems: Math.max(state.gems, migratedGems),
    lastActiveDate: migratedStreak > 0 ? today : state.lastActiveDate,
  }));

  if (
    legacy.playerName &&
    typeof legacy.playerName === 'string' &&
    useProfileStore.getState().profiles.length === 0
  ) {
    useProfileStore.getState().createProfile({
      name: legacy.playerName.slice(0, 32),
      goal: 'curiosity',
      experienceLevel: 'basics',
      dailyGoalXp: 50,
    });
  }

  await indexedDBStorage.setItem(MIGRATION_FLAG_KEY, '1');
  return true;
}
