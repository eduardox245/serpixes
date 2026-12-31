import { getRNFBAuth, getRNFBFirestore } from './nativeLoader';
import { getAvailableCourseIds, getCourseById } from '../../content/catalogLoader';
import { splitExercisesIntoBlocks } from '../../content/types';
import {
  getTodayIso,
  importMergedProgress,
  resetAllLocalData,
  type LessonProgressRecord,
  type UserProgressSnapshot,
} from '../storage/database';
import { signOutFirebase } from './firebaseService';

function getLessonBlockCountMap(): Record<string, number> {
  const map: Record<string, number> = {};
  for (const cid of getAvailableCourseIds()) {
    const course = getCourseById(cid);
    for (const u of course.units) {
      for (const l of u.lessons) {
        map[l.id] = splitExercisesIntoBlocks(l.exercises).length;
      }
    }
  }
  return map;
}

export async function syncWithFirestore(
  local: UserProgressSnapshot,
  themeMode: 'light' | 'dark'
): Promise<{ ok: boolean; message: string; snapshot: UserProgressSnapshot }> {
  const authMod = getRNFBAuth();
  const fsMod = getRNFBFirestore();
  if (!authMod || !fsMod) {
    return {
      ok: false,
      message: 'Modo sin conexión activo (tu progreso sigue guardado localmente).',
      snapshot: local,
    };
  }
  const { doc, getDoc, getFirestore, setDoc } = fsMod;
  const user = authMod.getAuth().currentUser;
  if (!user || !user.email) {
    return {
      ok: false,
      message: 'Inicia sesión con Google primero para sincronizar en la nube.',
      snapshot: local,
    };
  }

  const db = getFirestore();
  const emailLower = user.email.toLowerCase();

  // 1. Verificar invitación (authorized_users/{email})
  const inviteSnap = await getDoc(doc(db, 'authorized_users', emailLower));
  const inviteData = inviteSnap.data() as { enabled?: boolean } | undefined;
  if (!inviteSnap.exists() || inviteData?.enabled !== true) {
    return {
      ok: false,
      message: `Tu correo (${emailLower}) no está en la lista de invitaciones. Tu progreso sigue guardado localmente.`,
      snapshot: local,
    };
  }

  // 2. Leer progreso remoto si existe y fusionar de forma determinista
  const progressRef = doc(db, 'users', user.uid, 'progress', 'main');
  const profileRef = doc(db, 'users', user.uid, 'profile', 'main');
  const settingsRef = doc(db, 'users', user.uid, 'settings', 'main');

  const cloudSnap = await getDoc(progressRef);
  let merged = local;

  if (cloudSnap.exists()) {
    const cloud = cloudSnap.data() as Record<string, unknown>;
    const blockCounts = getLessonBlockCountMap();
    const cloudLessons: Record<string, LessonProgressRecord> = {};
    const rawMap = (cloud.completedLessons as Record<string, Record<string, unknown>>) ?? {};
    for (const [lid, item] of Object.entries(rawMap)) {
      const tb = blockCounts[lid] ?? 2;
      cloudLessons[lid] = {
        lessonId: lid,
        completedBlocks: tb,
        totalBlocks: tb,
        completedAt:
          typeof item?.completedAt === 'string' ? item.completedAt : new Date().toISOString(),
        bestAccuracy: typeof item?.bestAccuracy === 'number' ? item.bestAccuracy : 1,
        completions: typeof item?.completions === 'number' ? item.completions : 1,
      };
    }

    merged = importMergedProgress({
      activeCourseId:
        typeof cloud.activeCourseId === 'string' ? cloud.activeCourseId : local.activeCourseId,
      xp: typeof cloud.xp === 'number' ? cloud.xp : 0,
      dailyXp: typeof cloud.dailyXp === 'number' ? cloud.dailyXp : 0,
      dailyXpDate: typeof cloud.dailyXpDate === 'string' ? cloud.dailyXpDate : undefined,
      streakDays: typeof cloud.streakDays === 'number' ? cloud.streakDays : 0,
      streakFreezes: typeof cloud.streakFreezes === 'number' ? cloud.streakFreezes : 0,
      lastActiveDate: typeof cloud.lastActiveDate === 'string' ? cloud.lastActiveDate : null,
      gems: typeof cloud.gems === 'number' ? cloud.gems : 0,
      claimedChests: Array.isArray(cloud.claimedChests)
        ? (cloud.claimedChests as string[])
        : [],
      unlockedAchievements: Array.isArray(cloud.unlockedAchievements)
        ? (cloud.unlockedAchievements as string[])
        : [],
      lessons: cloudLessons,
    });
  }

  // 3. Subir estado fusionado respetando estrictamente firestore.rules
  const completedLessonsMap: Record<
    string,
    { completedAt: string; bestAccuracy: number; completions: number; masteryLevel: 1 | 2 }
  > = {};
  for (const [lid, rec] of Object.entries(merged.lessons)) {
    if (rec.completedAt) {
      completedLessonsMap[lid] = {
        completedAt: rec.completedAt,
        bestAccuracy: rec.bestAccuracy,
        completions: Math.max(1, rec.completions),
        masteryLevel: rec.bestAccuracy >= 0.9 ? 2 : 1,
      };
    }
  }

  const now = Date.now();
  await setDoc(profileRef, {
    displayName: merged.profile.name.slice(0, 80),
    email: user.email,
    photoURL: user.photoURL ?? null,
    goal: 'curiosity',
    experienceLevel: 'zero',
    updatedAt: now,
  });

  await setDoc(progressRef, {
    activeCourseId: merged.activeCourseId.slice(0, 60),
    xp: Math.min(10000000, Math.max(0, Math.round(merged.xp))),
    dailyXp: Math.min(100000, Math.max(0, Math.round(merged.dailyXp))),
    dailyXpDate: (merged.dailyXpDate || getTodayIso()).slice(0, 12),
    streakDays: Math.min(10000, Math.max(0, Math.round(merged.streakDays))),
    streakFreezes: Math.min(20, Math.max(0, Math.round(merged.streakFreezes))),
    lastActiveDate: merged.lastActiveDate ? merged.lastActiveDate.slice(0, 12) : null,
    activeDaysHistory:
      merged.activeDaysHistory.length > 0
        ? merged.activeDaysHistory.slice(-120)
        : merged.lastActiveDate
          ? [merged.lastActiveDate]
          : [],
    frozenDaysHistory: merged.frozenDaysHistory.slice(-60),
    gems: Math.min(1000000, Math.max(0, Math.round(merged.gems))),
    completedLessons: completedLessonsMap,
    claimedChests: merged.claimedChests.slice(0, 300),
    unlockedAchievements: merged.unlockedAchievements.slice(0, 200),
    reviewQueue: {},
    reviewsCompletedCount: Math.max(0, Math.round(merged.practiceSessionsCount)),
    updatedAt: now,
  });

  await setDoc(settingsRef, {
    theme: themeMode,
    soundEnabled: true,
    soundVolume: 0.8,
    byteSoundEnabled: true,
    bytePresence: 'full',
    musicEnabled: false,
    hapticsEnabled: true,
    heartsEnabled: false,
    reducedMotion: false,
    dailyGoalXp: Math.min(300, Math.max(10, Math.round(merged.profile.dailyGoalXp))),
    reminderEnabled: false,
    reminderHour: 19,
    reminderMinute: 0,
    ownedAccessories: merged.ownedItems.slice(0, 50),
    equippedAccessories: [merged.equippedAura, merged.equippedTitle].filter(Boolean) as string[],
    updatedAt: now,
  });

  return {
    ok: true,
    message: 'Sincronización completada y fusionada correctamente con Firestore.',
    snapshot: merged,
  };
}

export async function deleteAccountAndAllData(): Promise<{
  ok: boolean;
  message: string;
  snapshot: UserProgressSnapshot;
}> {
  const authMod = getRNFBAuth();
  const fsMod = getRNFBFirestore();
  const user = authMod?.getAuth().currentUser ?? null;
  let cloudNote = '';

  if (user && authMod && fsMod) {
    const { deleteDoc, doc, getFirestore } = fsMod;
    try {
      const db = getFirestore();
      await Promise.allSettled([
        deleteDoc(doc(db, 'users', user.uid, 'profile', 'main')),
        deleteDoc(doc(db, 'users', user.uid, 'progress', 'main')),
        deleteDoc(doc(db, 'users', user.uid, 'settings', 'main')),
      ]);
      try {
        await authMod.deleteUser(user);
        cloudNote = ' Datos en la nube y cuenta eliminados.';
      } catch {
        await signOutFirebase();
        cloudNote = ' Datos en Firestore eliminados y sesión cerrada.';
      }
    } catch {
      await signOutFirebase().catch(() => {});
      cloudNote = ' Sesión cerrada (sin conexión para borrar nube).';
    }
  }

  const fresh = resetAllLocalData();
  return {
    ok: true,
    message: `Todos tus datos locales fueron eliminados.${cloudNote}`,
    snapshot: fresh,
  };
}
