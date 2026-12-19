import fs from 'node:fs';
import path from 'node:path';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
} from 'firebase/firestore';

const PROJECT_ID = 'serpixes-rules-test';
const RULES_PATH = path.resolve(__dirname, '../firestore.rules');

function parseEmulatorHost(): { host: string; port: number } {
  const raw = process.env.FIRESTORE_EMULATOR_HOST ?? '127.0.0.1:8080';
  const [host, portStr] = raw.split(':');
  return { host: host || '127.0.0.1', port: Number(portStr) || 8080 };
}

const VALID_PROFILE = {
  displayName: 'Eduardo',
  email: 'eduardo@example.com',
  photoURL: null,
  goal: 'projects',
  experienceLevel: 'zero',
  updatedAt: 1_760_000_000_000,
};

const VALID_PROGRESS = {
  activeCourseId: 'fundamentos',
  xp: 120,
  dailyXp: 40,
  dailyXpDate: '2026-12-18',
  streakDays: 2,
  streakFreezes: 1,
  lastActiveDate: '2026-12-18',
  activeDaysHistory: ['2026-12-17', '2026-12-18'],
  frozenDaysHistory: [],
  gems: 70,
  completedLessons: {
    'fund-u1-l1': { completedAt: '2026-12-18', bestAccuracy: 100, completions: 1, masteryLevel: 2 },
  },
  claimedChests: ['chest-1'],
  unlockedAchievements: ['first_lesson'],
  reviewQueue: {},
  reviewsCompletedCount: 1,
  updatedAt: 1_760_000_000_000,
};

const VALID_SETTINGS = {
  theme: 'dark',
  soundEnabled: true,
  soundVolume: 0.7,
  byteSoundEnabled: true,
  bytePresence: 'full',
  musicEnabled: false,
  hapticsEnabled: true,
  heartsEnabled: true,
  reducedMotion: false,
  dailyGoalXp: 50,
  reminderEnabled: false,
  reminderHour: 20,
  reminderMinute: 0,
  ownedAccessories: [],
  equippedAccessories: [],
  updatedAt: 1_760_000_000_000,
};

describe.skipIf(!process.env.FIRESTORE_EMULATOR_HOST)(
  'Firebase Emulator Suite — Pruebas de Integración de firestore.rules',
  () => {
  let testEnv: RulesTestEnvironment;

  beforeAll(async () => {
    const { host, port } = parseEmulatorHost();
    testEnv = await initializeTestEnvironment({
      projectId: PROJECT_ID,
      firestore: {
        host,
        port,
        rules: fs.readFileSync(RULES_PATH, 'utf8'),
      },
    });
  });

  beforeEach(async () => {
    await testEnv.clearFirestore();
    await testEnv.withSecurityRulesDisabled(async (ctx) => {
      const adminDb = ctx.firestore();
      await setDoc(doc(adminDb, 'authorized_users', 'eduardo@example.com'), {
        enabled: true,
        note: 'Invitado autorizado',
      });
      await setDoc(doc(adminDb, 'authorized_users', 'revocado@example.com'), {
        enabled: false,
        note: 'Invitación revocada',
      });
      await setDoc(doc(adminDb, 'authorized_users', 'amigo@example.com'), {
        enabled: true,
        note: 'Otro usuario autorizado',
      });
      await setDoc(doc(adminDb, 'users', 'uid-eduardo', 'progress', 'main'), VALID_PROGRESS);
      await setDoc(doc(adminDb, 'users', 'uid-amigo', 'progress', 'main'), {
        ...VALID_PROGRESS,
        xp: 500,
      });
    });
  });

  afterAll(async () => {
    if (testEnv) {
      await testEnv.cleanup();
    }
  });

  it('1. Usuario autorizado con correo verificado: acceso permitido a su invitación, perfil, progreso y ajustes', async () => {
    const db = testEnv
      .authenticatedContext('uid-eduardo', {
        email: 'Eduardo@Example.com',
        email_verified: true,
      })
      .firestore();

    const inviteSnap = await assertSucceeds(getDoc(doc(db, 'authorized_users', 'eduardo@example.com')));
    expect(inviteSnap.exists()).toBe(true);

    await assertSucceeds(setDoc(doc(db, 'users', 'uid-eduardo', 'profile', 'main'), VALID_PROFILE));
    await assertSucceeds(setDoc(doc(db, 'users', 'uid-eduardo', 'settings', 'main'), VALID_SETTINGS));
    const progSnap = await assertSucceeds(getDoc(doc(db, 'users', 'uid-eduardo', 'progress', 'main')));
    expect(progSnap.data()?.xp).toBe(120);
  });

  it('2. Usuario autorizado con correo NO verificado: acceso denegado', async () => {
    const db = testEnv
      .authenticatedContext('uid-eduardo', {
        email: 'eduardo@example.com',
        email_verified: false,
      })
      .firestore();

    await assertFails(getDoc(doc(db, 'authorized_users', 'eduardo@example.com')));
    await assertFails(getDoc(doc(db, 'users', 'uid-eduardo', 'progress', 'main')));
    await assertFails(setDoc(doc(db, 'users', 'uid-eduardo', 'progress', 'main'), VALID_PROGRESS));
  });

  it('3. Usuario NO autorizado (sin invitación o con enabled: false): acceso denegado', async () => {
    const uninvitedDb = testEnv
      .authenticatedContext('uid-intruso', {
        email: 'intruso@example.com',
        email_verified: true,
      })
      .firestore();

    await assertFails(getDoc(doc(uninvitedDb, 'users', 'uid-intruso', 'progress', 'main')));
    await assertFails(setDoc(doc(uninvitedDb, 'users', 'uid-intruso', 'progress', 'main'), VALID_PROGRESS));

    const revokedDb = testEnv
      .authenticatedContext('uid-revocado', {
        email: 'revocado@example.com',
        email_verified: true,
      })
      .firestore();

    await assertFails(getDoc(doc(revokedDb, 'users', 'uid-revocado', 'progress', 'main')));
    await assertFails(setDoc(doc(revokedDb, 'users', 'uid-revocado', 'progress', 'main'), VALID_PROGRESS));
  });

  it('4. Usuario sin autenticación: acceso denegado en todas las colecciones', async () => {
    const db = testEnv.unauthenticatedContext().firestore();
    await assertFails(getDoc(doc(db, 'authorized_users', 'eduardo@example.com')));
    await assertFails(getDoc(doc(db, 'users', 'uid-eduardo', 'progress', 'main')));
    await assertFails(setDoc(doc(db, 'users', 'uid-eduardo', 'progress', 'main'), VALID_PROGRESS));
  });

  it('5. Usuario autorizado intentando consultar o modificar datos de otro UID: acceso denegado', async () => {
    const db = testEnv
      .authenticatedContext('uid-eduardo', {
        email: 'eduardo@example.com',
        email_verified: true,
      })
      .firestore();

    await assertFails(getDoc(doc(db, 'users', 'uid-amigo', 'progress', 'main')));
    await assertFails(setDoc(doc(db, 'users', 'uid-amigo', 'progress', 'main'), VALID_PROGRESS));
    await assertFails(getDoc(doc(db, 'authorized_users', 'amigo@example.com')));
  });

  it('6. Usuario intentando listar authorized_users: acceso denegado', async () => {
    const db = testEnv
      .authenticatedContext('uid-eduardo', {
        email: 'eduardo@example.com',
        email_verified: true,
      })
      .firestore();

    await assertFails(getDocs(collection(db, 'authorized_users')));
  });

  it('7. Usuario intentando modificar authorized_users: acceso denegado', async () => {
    const db = testEnv
      .authenticatedContext('uid-eduardo', {
        email: 'eduardo@example.com',
        email_verified: true,
      })
      .firestore();

    await assertFails(
      updateDoc(doc(db, 'authorized_users', 'eduardo@example.com'), { enabled: false })
    );
    await assertFails(
      setDoc(doc(db, 'authorized_users', 'revocado@example.com'), { enabled: true })
    );
  });

  it('8. Usuario intentando crear invitaciones: acceso denegado', async () => {
    const db = testEnv
      .authenticatedContext('uid-intruso', {
        email: 'intruso@example.com',
        email_verified: true,
      })
      .firestore();

    await assertFails(
      setDoc(doc(db, 'authorized_users', 'intruso@example.com'), { enabled: true })
    );
  });

  it('9 y 10. Usuario autorizado leyendo y modificando su propio progreso: permitido', async () => {
    const db = testEnv
      .authenticatedContext('uid-eduardo', {
        email: 'eduardo@example.com',
        email_verified: true,
      })
      .firestore();

    const updated = { ...VALID_PROGRESS, xp: 250, updatedAt: 1_760_000_050_000 };
    await assertSucceeds(setDoc(doc(db, 'users', 'uid-eduardo', 'progress', 'main'), updated));
    const snap = await assertSucceeds(getDoc(doc(db, 'users', 'uid-eduardo', 'progress', 'main')));
    expect(snap.data()?.xp).toBe(250);
  });

  it('11. Documentos con campos inválidos, extras o docId distinto de main: rechazados', async () => {
    const db = testEnv
      .authenticatedContext('uid-eduardo', {
        email: 'eduardo@example.com',
        email_verified: true,
      })
      .firestore();

    // Campo extra no permitido
    await assertFails(
      setDoc(doc(db, 'users', 'uid-eduardo', 'progress', 'main'), {
        ...VALID_PROGRESS,
        isAdmin: true,
      })
    );
    // XP negativo
    await assertFails(
      setDoc(doc(db, 'users', 'uid-eduardo', 'progress', 'main'), {
        ...VALID_PROGRESS,
        xp: -50,
      })
    );
    // docId diferente de 'main'
    await assertFails(
      setDoc(doc(db, 'users', 'uid-eduardo', 'progress', 'otro'), VALID_PROGRESS)
    );
    // Colección arbitraria
    await assertFails(setDoc(doc(db, 'users', 'uid-eduardo', 'entitlements', 'main'), { plan: 'pro' }));
  });

  it('12. Usuario intentando borrar datos de otra cuenta: rechazado (y borrado propio permitido)', async () => {
    const db = testEnv
      .authenticatedContext('uid-eduardo', {
        email: 'eduardo@example.com',
        email_verified: true,
      })
      .firestore();

    await assertFails(deleteDoc(doc(db, 'users', 'uid-amigo', 'progress', 'main')));
    await assertSucceeds(deleteDoc(doc(db, 'users', 'uid-eduardo', 'progress', 'main')));
  });
});
