import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import {
  ArrowDown,
  ArrowUp,
  Flame,
  HeartHandshake,
  ShieldCheck,
  Trophy,
  UserPlus,
  Users,
} from 'lucide-react-native';
import { subscribeAuthState } from '../../core/firebase/firebaseService';
import {
  addFriendByCode,
  disableSocialProfile,
  fetchLeagueLeaderboard,
  generateFriendCode,
  getCurrentIsoWeekId,
  loadMyFriends,
  publishPublicProfileAndWeeklyXp,
  sendCheerToFriend,
  type FriendEntry,
  type LeagueDivision,
  type LeagueMember,
} from '../../core/firebase/socialService';
import { useAppProgress } from '../../core/storage/useAppProgress';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { RADIUS } from '../../shared/theme/tokens';
import { ByteWidget } from '../../shared/components/ByteWidget';
import { ElasticProgressBar } from '../../shared/components/ElasticProgressBar';
import { TactileButton } from '../../shared/components/TactileButton';

export function SocialScreen() {
  const { palette } = useSelvaTheme();
  const { progress } = useAppProgress();

  const [signedUid, setSignedUid] = useState<string | null>(null);
  const [socialEnabled, setSocialEnabled] = useState(false);
  const [division] = useState<LeagueDivision>('Bronce');
  const [weekId] = useState(getCurrentIsoWeekId());
  const [members, setMembers] = useState<LeagueMember[]>([]);
  const [friends, setFriends] = useState<FriendEntry[]>([]);
  const [friendCodeInput, setFriendCodeInput] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    return subscribeAuthState((u) => setSignedUid(u?.uid ?? null));
  }, []);

  const myCode = signedUid ? generateFriendCode(signedUid) : 'SPX-0000';

  const handleActivateSocial = async () => {
    setBusy(true);
    try {
      const res = await publishPublicProfileAndWeeklyXp({
        nickname: progress.profile.name,
        weeklyXp: progress.dailyXp,
        streakDays: progress.streakDays,
        division,
      });
      setStatusMsg(res.message);
      if (res.ok) {
        setSocialEnabled(true);
        const lb = await fetchLeagueLeaderboard(division);
        if (lb.ok) setMembers(lb.members);
        setFriends(await loadMyFriends());
      }
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Sin conexión para activar ligas.');
    } finally {
      setBusy(false);
    }
  };

  const handleAddFriend = async () => {
    setBusy(true);
    try {
      const res = await addFriendByCode(friendCodeInput);
      setStatusMsg(res.message);
      if (res.ok && res.friend) {
        setFriends((prev) => [...prev.filter((f) => f.uid !== res.friend!.uid), res.friend!]);
        setFriendCodeInput('');
      }
    } finally {
      setBusy(false);
    }
  };

  const handleCheer = async (friend: FriendEntry) => {
    const res = await sendCheerToFriend(friend.uid, progress.profile.name);
    setStatusMsg(res.message);
  };

  const handleDisable = async () => {
    await disableSocialProfile();
    setSocialEnabled(false);
    setStatusMsg('Perfil social desactivado. Tu aprendizaje sigue 100 % privado y offline.');
  };

  if (!signedUid || !socialEnabled) {
    return (
      <ScrollView
        style={[styles.root, { backgroundColor: palette.bg }]}
        contentContainerStyle={styles.content}
      >
        <View
          style={[
            styles.card,
            { backgroundColor: palette.surface, borderColor: palette.border, alignItems: 'center' },
          ]}
        >
          <ByteWidget mood="feliz" size={120} />
          <Text style={[styles.title, { color: palette.text, textAlign: 'center' }]}>
            Ligas semanales y Amigos (Opcional)
          </Text>
          <Text style={[styles.sub, { color: palette.textMuted, textAlign: 'center' }]}>
            Compite amistosamente por XP cada semana (ascenso y descenso), agrega amigos por código, felicítense y completen retos en pareja.
          </Text>

          <View style={[styles.privacyBox, { backgroundColor: palette.surfaceAlt, borderColor: palette.border }]}>
            <ShieldCheck size={18} color={palette.primary} />
            <Text style={[styles.privacyText, { color: palette.text }]}>
              Privacidad: solo se comparte tu apodo, división, racha y XP semanal. Nunca se muestra tu correo y puedes desactivarlo cuando quieras.
            </Text>
          </View>

          {statusMsg && (
            <Text style={[styles.notice, { color: palette.sky }]}>{statusMsg}</Text>
          )}

          {signedUid ? (
            <View style={{ width: '100%' }}>
              <TactileButton
                label={busy ? 'ACTIVANDO...' : 'ACTIVAR LIGAS Y AMIGOS'}
                variant="primary"
                disabled={busy}
                onPress={() => {
                  void handleActivateSocial();
                }}
              />
            </View>
          ) : (
            <Text style={[styles.needAccount, { color: palette.primary }]}>
              Para activarlo, vincula tu cuenta de Google desde la pestaña Perfil (opcional). Mientras tanto, toda la app sigue funcionando sin internet.
            </Text>
          )}
        </View>
      </ScrollView>
    );
  }

  const partner = friends[0];
  const pairTarget = 300;
  const pairCombined = progress.dailyXp + (partner?.weeklyXp ?? 0);

  return (
    <ScrollView
      style={[styles.root, { backgroundColor: palette.bg }]}
      contentContainerStyle={styles.content}
    >
      {/* Liga semanal */}
      <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.border }]}>
        <View style={styles.rowBetween}>
          <View style={styles.rowGap}>
            <Trophy size={20} color={palette.primary} />
            <Text style={[styles.cardTitle, { color: palette.text }]}>
              Liga {division} · {weekId}
            </Text>
          </View>
          <Text style={[styles.codeTag, { color: palette.sky }]}>{myCode}</Text>
        </View>
        <Text style={[styles.sub, { color: palette.textMuted }]}>
          Los 3 primeros suben de división al cerrar la semana; los 2 últimos descienden.
        </Text>

        {statusMsg && <Text style={[styles.notice, { color: palette.primary }]}>{statusMsg}</Text>}

        {members.length === 0 ? (
          <Text style={[styles.sub, { color: palette.textMuted }]}>
            Aún eres el primero en tu grupo esta semana ({progress.dailyXp} XP).
          </Text>
        ) : (
          members.map((m, idx) => {
            const rank = idx + 1;
            const zoneUp = rank <= 3;
            const zoneDown = members.length >= 6 && rank > members.length - 2;
            return (
              <View
                key={m.uid}
                style={[
                  styles.memberRow,
                  {
                    backgroundColor: m.isCurrentUser ? palette.skyBg : palette.bg,
                    borderColor: m.isCurrentUser ? palette.sky : palette.border,
                  },
                ]}
              >
                <Text style={[styles.rankNum, { color: palette.text }]}>#{rank}</Text>
                <Text style={[styles.memberName, { color: palette.text }]}>{m.nickname}</Text>
                <View style={styles.rowGap}>
                  <Flame size={14} color={palette.streak} />
                  <Text style={[styles.memberXp, { color: palette.primary }]}>{m.weeklyXp} XP</Text>
                  {zoneUp && <ArrowUp size={15} color={palette.primary} />}
                  {zoneDown && <ArrowDown size={15} color={palette.danger} />}
                </View>
              </View>
            );
          })
        )}
      </View>

      {/* Reto en pareja */}
      <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.border }]}>
        <View style={styles.rowGap}>
          <HeartHandshake size={20} color={palette.combo} />
          <Text style={[styles.cardTitle, { color: palette.text }]}>Reto en pareja semanal</Text>
        </View>
        {partner ? (
          <>
            <Text style={[styles.sub, { color: palette.textMuted }]}>
              Tú + {partner.nickname}: {pairCombined} / {pairTarget} XP juntos esta semana
            </Text>
            <ElasticProgressBar
              progress={Math.min(1, pairCombined / pairTarget)}
              color={palette.combo}
              height={10}
            />
          </>
        ) : (
          <Text style={[styles.sub, { color: palette.textMuted }]}>
            Agrega un amigo con su código para activar un reto semanal en pareja.
          </Text>
        )}
      </View>

      {/* Amigos por código */}
      <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.border }]}>
        <View style={styles.rowGap}>
          <Users size={20} color={palette.sky} />
          <Text style={[styles.cardTitle, { color: palette.text }]}>
            Amigos ({friends.length})
          </Text>
        </View>
        <TextInput
          value={friendCodeInput}
          onChangeText={setFriendCodeInput}
          autoCapitalize="characters"
          placeholder="Código de amigo (ej. SPX-4829)"
          placeholderTextColor={palette.textMuted}
          style={[
            styles.input,
            { backgroundColor: palette.bg, borderColor: palette.borderStrong, color: palette.text },
          ]}
        />
        <TactileButton
          label="AGREGAR AMIGO POR CÓDIGO"
          variant="sky"
          disabled={busy || !friendCodeInput.trim()}
          icon={<UserPlus size={16} color={palette.onSky} />}
          onPress={() => {
            void handleAddFriend();
          }}
        />

        {friends.map((f) => (
          <View
            key={f.uid}
            style={[styles.friendRow, { backgroundColor: palette.bg, borderColor: palette.border }]}
          >
            <View style={{ flex: 1 }}>
              <Text style={[styles.memberName, { color: palette.text }]}>{f.nickname}</Text>
              <Text style={[styles.sub, { color: palette.textMuted }]}>
                Liga {f.division} · {f.weeklyXp} XP · Racha {f.streakDays}
              </Text>
            </View>
            <Pressable
              onPress={() => {
                void handleCheer(f);
              }}
              style={[styles.cheerBtn, { backgroundColor: palette.successBg, borderColor: palette.primary }]}
            >
              <Text style={[styles.cheerText, { color: palette.primary }]}>Felicitar</Text>
            </Pressable>
          </View>
        ))}

        <TactileButton
          label="DESACTIVAR PERFIL SOCIAL"
          variant="surface"
          onPress={() => {
            void handleDisable();
          }}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: 16, gap: 14, paddingBottom: 28 },
  card: {
    borderRadius: RADIUS.xl,
    borderWidth: 1.5,
    borderBottomWidth: 4,
    padding: 16,
    gap: 10,
  },
  title: { fontSize: 20, fontWeight: '900' },
  cardTitle: { fontSize: 16, fontWeight: '800' },
  sub: { fontSize: 12, lineHeight: 18, fontWeight: '600' },
  privacyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    padding: 12,
  },
  privacyText: { fontSize: 12, lineHeight: 17, fontWeight: '600', flex: 1 },
  needAccount: { fontSize: 13, fontWeight: '700', textAlign: 'center', lineHeight: 19 },
  notice: { fontSize: 13, fontWeight: '800', textAlign: 'center' },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  rowGap: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  codeTag: { fontFamily: 'monospace', fontSize: 13, fontWeight: '900' },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  rankNum: { fontSize: 13, fontWeight: '900', width: 28 },
  memberName: { fontSize: 14, fontWeight: '800', flex: 1 },
  memberXp: { fontSize: 13, fontWeight: '800' },
  input: {
    minHeight: 48,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    paddingHorizontal: 14,
    fontSize: 14,
    fontWeight: '700',
  },
  friendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    padding: 10,
  },
  cheerBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
    borderWidth: 1.5,
  },
  cheerText: { fontSize: 12, fontWeight: '800' },
});
