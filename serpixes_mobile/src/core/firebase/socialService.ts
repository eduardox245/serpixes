import { getRNFBAuth, getRNFBFirestore } from './nativeLoader';

export type LeagueDivision = 'Bronce' | 'Plata' | 'Oro' | 'Esmeralda' | 'Diamante';

export interface LeagueMember {
  uid: string;
  nickname: string;
  weeklyXp: number;
  streakDays: number;
  isCurrentUser?: boolean;
}

export interface FriendEntry {
  uid: string;
  nickname: string;
  division: LeagueDivision;
  weeklyXp: number;
  streakDays: number;
  friendCode: string;
  lastCheeredAt?: number;
}

export interface PairChallenge {
  id: string;
  partnerNickname: string;
  weekId: string;
  targetXp: number;
  myXp: number;
  partnerXp: number;
}

export function getCurrentIsoWeekId(date = new Date()): string {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

export function generateFriendCode(seedUid: string): string {
  let hash = 0;
  for (let i = 0; i < seedUid.length; i++) {
    hash = (hash * 31 + seedUid.charCodeAt(i)) >>> 0;
  }
  const num = String(1000 + (hash % 9000));
  return `SPX-${num}`;
}

export async function publishPublicProfileAndWeeklyXp(params: {
  nickname: string;
  weeklyXp: number;
  streakDays: number;
  division: LeagueDivision;
}): Promise<{ ok: boolean; friendCode?: string; message: string }> {
  const authMod = getRNFBAuth();
  const fsMod = getRNFBFirestore();
  if (!authMod || !fsMod) {
    return {
      ok: false,
      message: 'Las ligas online están disponibles en el build nativo.',
    };
  }
  const { doc, getFirestore, serverTimestamp, setDoc } = fsMod;
  const user = authMod.getAuth().currentUser;
  if (!user) {
    return {
      ok: false,
      message: 'Inicia sesión con Google en Perfil para participar en ligas y amigos.',
    };
  }

  const db = getFirestore();
  const friendCode = generateFriendCode(user.uid);
  const weekId = getCurrentIsoWeekId();
  const safeNickname = params.nickname.trim().slice(0, 32) || 'Estudiante';

  await setDoc(
    doc(db, 'public_profiles', user.uid),
    {
      nickname: safeNickname,
      division: params.division,
      weeklyXp: Math.min(10500, Math.max(0, Math.round(params.weeklyXp))),
      streakDays: Math.max(0, Math.round(params.streakDays)),
      friendCode,
      weekId,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );

  await setDoc(
    doc(db, 'leagues', weekId, 'groups', `${params.division.toLowerCase()}-1`, 'members', user.uid),
    {
      nickname: safeNickname,
      weeklyXp: Math.min(10500, Math.max(0, Math.round(params.weeklyXp))),
      streakDays: Math.max(0, Math.round(params.streakDays)),
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );

  return {
    ok: true,
    friendCode,
    message: `Perfil social activo (${friendCode}) en Liga ${params.division} (${weekId}).`,
  };
}

export async function fetchLeagueLeaderboard(
  division: LeagueDivision
): Promise<{ ok: boolean; weekId: string; members: LeagueMember[]; error?: string }> {
  const weekId = getCurrentIsoWeekId();
  const authMod = getRNFBAuth();
  const fsMod = getRNFBFirestore();
  if (!authMod || !fsMod) {
    return { ok: false, weekId, members: [], error: 'Modo sin conexión.' };
  }
  const { collection, getDocs, getFirestore, limit, orderBy, query } = fsMod;
  const user = authMod.getAuth().currentUser;
  if (!user) {
    return { ok: false, weekId, members: [], error: 'Requiere cuenta iniciada.' };
  }

  try {
    const db = getFirestore();
    const membersRef = collection(
      db,
      'leagues',
      weekId,
      'groups',
      `${division.toLowerCase()}-1`,
      'members'
    );
    const snap = await getDocs(query(membersRef, orderBy('weeklyXp', 'desc'), limit(30)));
    const members: LeagueMember[] = snap.docs.map((d) => {
      const data = d.data() as { nickname?: string; weeklyXp?: number; streakDays?: number };
      return {
        uid: d.id,
        nickname: data.nickname ?? 'Estudiante',
        weeklyXp: data.weeklyXp ?? 0,
        streakDays: data.streakDays ?? 0,
        isCurrentUser: d.id === user.uid,
      };
    });
    return { ok: true, weekId, members };
  } catch (err) {
    return {
      ok: false,
      weekId,
      members: [],
      error: err instanceof Error ? err.message : 'Sin conexión para leer la liga.',
    };
  }
}

export async function addFriendByCode(
  rawCode: string
): Promise<{ ok: boolean; friend?: FriendEntry; message: string }> {
  const authMod = getRNFBAuth();
  const fsMod = getRNFBFirestore();
  if (!authMod || !fsMod) {
    return { ok: false, message: 'Disponible en el build nativo con cuenta iniciada.' };
  }
  const { collection, doc, getDocs, getFirestore, limit, query, setDoc, where } = fsMod;
  const user = authMod.getAuth().currentUser;
  if (!user) {
    return { ok: false, message: 'Inicia sesión con Google para agregar amigos.' };
  }
  const code = rawCode.trim().toUpperCase();
  if (!/^SPX-\d{4}$/.test(code)) {
    return { ok: false, message: 'Escribe un código válido con formato SPX-1234.' };
  }

  try {
    const db = getFirestore();
    const q = query(
      collection(db, 'public_profiles'),
      where('friendCode', '==', code),
      limit(1)
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      return { ok: false, message: `No se encontró ningún amigo con el código ${code}.` };
    }
    const target = snap.docs[0];
    if (target.id === user.uid) {
      return { ok: false, message: 'Ese es tu propio código de amigo.' };
    }
    const data = target.data() as {
      nickname?: string;
      division?: LeagueDivision;
      weeklyXp?: number;
      streakDays?: number;
    };

    await setDoc(doc(db, 'users', user.uid, 'friends', target.id), {
      friendUid: target.id,
      nickname: data.nickname ?? 'Amigo',
      friendCode: code,
      addedAt: Date.now(),
    });

    return {
      ok: true,
      friend: {
        uid: target.id,
        nickname: data.nickname ?? 'Amigo',
        division: data.division ?? 'Bronce',
        weeklyXp: data.weeklyXp ?? 0,
        streakDays: data.streakDays ?? 0,
        friendCode: code,
      },
      message: `¡Agregaste a ${data.nickname ?? 'tu amigo'}!`,
    };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : 'No se pudo buscar el código sin internet.',
    };
  }
}

export async function sendCheerToFriend(
  friendUid: string,
  fromNickname: string
): Promise<{ ok: boolean; message: string }> {
  const authMod = getRNFBAuth();
  const fsMod = getRNFBFirestore();
  if (!authMod || !fsMod) return { ok: false, message: 'Requiere build nativo.' };
  const { doc, getFirestore, serverTimestamp, setDoc } = fsMod;
  const user = authMod.getAuth().currentUser;
  if (!user) return { ok: false, message: 'Requiere cuenta iniciada.' };
  try {
    const db = getFirestore();
    await setDoc(doc(db, 'cheers', `${user.uid}_${friendUid}_${getCurrentIsoWeekId()}`), {
      fromUid: user.uid,
      fromNickname: fromNickname.slice(0, 32),
      toUid: friendUid,
      createdAt: serverTimestamp(),
    });
    return { ok: true, message: '¡Felicitación enviada!' };
  } catch {
    return { ok: false, message: 'No se pudo enviar la felicitación en este momento.' };
  }
}

export async function disableSocialProfile(): Promise<void> {
  const authMod = getRNFBAuth();
  const fsMod = getRNFBFirestore();
  if (!authMod || !fsMod) return;
  const { deleteDoc, doc, getFirestore } = fsMod;
  const user = authMod.getAuth().currentUser;
  if (!user) return;
  try {
    const db = getFirestore();
    await deleteDoc(doc(db, 'public_profiles', user.uid));
  } catch {
    // Ignorar si no existe o sin conexión
  }
}

export async function loadMyFriends(): Promise<FriendEntry[]> {
  const authMod = getRNFBAuth();
  const fsMod = getRNFBFirestore();
  if (!authMod || !fsMod) return [];
  const { collection, doc, getDoc, getDocs, getFirestore } = fsMod;
  const user = authMod.getAuth().currentUser;
  if (!user) return [];
  try {
    const db = getFirestore();
    const snap = await getDocs(collection(db, 'users', user.uid, 'friends'));
    const results: FriendEntry[] = [];
    for (const d of snap.docs) {
      const f = d.data() as { friendUid?: string; nickname?: string; friendCode?: string };
      const pSnap = await getDoc(doc(db, 'public_profiles', d.id));
      const p = pSnap.exists()
        ? (pSnap.data() as {
            nickname?: string;
            division?: LeagueDivision;
            weeklyXp?: number;
            streakDays?: number;
          })
        : undefined;
      results.push({
        uid: d.id,
        nickname: p?.nickname ?? f.nickname ?? 'Amigo',
        division: p?.division ?? 'Bronce',
        weeklyXp: p?.weeklyXp ?? 0,
        streakDays: p?.streakDays ?? 0,
        friendCode: f.friendCode ?? 'SPX-0000',
      });
    }
    return results;
  } catch {
    return [];
  }
}
