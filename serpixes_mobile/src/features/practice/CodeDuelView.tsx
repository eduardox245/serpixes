import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CheckCircle2, ChevronLeft, Clock, Swords, Trophy, XCircle, Zap } from 'lucide-react-native';
import { getCourseById } from '../../content/catalogLoader';
import type { MultipleChoiceExercise } from '../../content/types';
import { playGameSfx } from '../../core/audio/sfxService';
import { useAppProgress } from '../../core/storage/useAppProgress';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { RADIUS, UI_COLORS } from '../../shared/theme/tokens';
import { ByteWidget } from '../../shared/components/ByteWidget';
import { SyntaxCodeBlock } from '../../shared/components/SyntaxCodeBlock';
import { TactileButton } from '../../shared/components/TactileButton';
import { ConfettiBurst } from '../../shared/components/VisualEffects';

interface CodeDuelViewProps {
  onBack: () => void;
}

const RIVALS = [
  { name: 'Rival Bronce · Alex', accuracy: 0.55, accent: UI_COLORS.amber },
  { name: 'Rival Plata · Sofía', accuracy: 0.72, accent: UI_COLORS.sky },
  { name: 'Rival Oro · Mateo', accuracy: 0.84, accent: UI_COLORS.yellowBright },
];

const ROUND_TIME = 20;

/**
 * Arena / Duelo de Código (5 rondas contra reloj frente a un rival de liga, 100 % offline):
 * gana más puntos respondiendo rápido y llévate +50 XP y +25 gemas al vencer.
 */
export function CodeDuelView({ onBack }: CodeDuelViewProps) {
  const { palette } = useSelvaTheme();
  const { progress, addPracticeReward } = useAppProgress();

  const [rivalIdx, setRivalIdx] = useState(0);
  const [started, setStarted] = useState(false);
  const [round, setRound] = useState(0);
  const [myScore, setMyScore] = useState(0);
  const [rivalScore, setRivalScore] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(ROUND_TIME);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const [rewarded, setRewarded] = useState(false);

  const rival = RIVALS[rivalIdx];

  const questions = useMemo(() => {
    const active = getCourseById(progress.activeCourseId);
    const base = getCourseById('fundamentos');
    const pool: MultipleChoiceExercise[] = [];
    for (const c of [active, base]) {
      for (const u of c.units) {
        for (const l of u.lessons) {
          for (const ex of l.exercises) {
            if (ex.type === 'multiple_choice' && !pool.some((p) => p.id === ex.id)) {
              pool.push(ex);
            }
          }
        }
      }
    }
    // Barajar 5 preguntas frescas
    const copy = [...pool];
    const picked: MultipleChoiceExercise[] = [];
    while (picked.length < 5 && copy.length > 0) {
      const i = Math.floor(Math.random() * copy.length);
      picked.push(copy.splice(i, 1)[0]);
    }
    return picked;
  }, [progress.activeCourseId, started]);

  useEffect(() => {
    if (!started || finished || pickedId !== null) return;
    const t = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          handlePick('__timeout__');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [started, finished, pickedId, round]);

  const currentQ = questions[round];

  const handlePick = (optId: string) => {
    if (pickedId !== null || !currentQ) return;
    setPickedId(optId);

    const isRight = optId === currentQ.correctOptionId;
    const myPts = isRight ? 100 + secondsLeft * 5 : 0;
    const rivalHit = Math.random() < rival.accuracy;
    const rivPts = rivalHit ? 100 + Math.floor(Math.random() * 65) : 0;

    setMyScore((s) => s + myPts);
    setRivalScore((s) => s + rivPts);
    playGameSfx(isRight ? 'correct' : 'wrong');
  };

  const handleNext = () => {
    if (round + 1 >= questions.length) {
      setFinished(true);
      if (!rewarded) {
        setRewarded(true);
        const won = myScore >= rivalScore;
        addPracticeReward(won ? 50 : 20, won ? 25 : 8);
        playGameSfx(won ? 'chest' : 'correct');
      }
    } else {
      setRound((r) => r + 1);
      setPickedId(null);
      setSecondsLeft(ROUND_TIME);
    }
  };

  const resetDuel = () => {
    setStarted(false);
    setRound(0);
    setMyScore(0);
    setRivalScore(0);
    setSecondsLeft(ROUND_TIME);
    setPickedId(null);
    setFinished(false);
    setRewarded(false);
  };

  return (
    <View style={[styles.root, { backgroundColor: palette.bg }]}>
      <View
        style={[
          styles.header,
          { backgroundColor: palette.surface, borderBottomColor: palette.border },
        ]}
      >
        <Pressable onPress={onBack} style={styles.backBtn}>
          <ChevronLeft size={20} color={palette.text} strokeWidth={2.6} />
          <Text style={[styles.backText, { color: palette.text }]}>Práctica</Text>
        </Pressable>
        <View style={styles.arenaPill}>
          <Swords size={15} color={UI_COLORS.yellowBright} />
          <Text style={styles.arenaPillText}>Arena · Duelo</Text>
        </View>
        <View style={{ width: 52 }} />
      </View>

      {!started ? (
        <ScrollView contentContainerStyle={styles.lobby}>
          <ByteWidget mood="fuego" size={124} />
          <Text style={[styles.lobbyTitle, { color: palette.text }]}>
            Duelo de Código · 5 Rondas
          </Text>
          <Text style={[styles.lobbySub, { color: palette.textMuted }]}>
            Responde más rápido y preciso que tu rival para ganar +50 XP y +25 gemas.
          </Text>

          <View style={styles.rivalList}>
            {RIVALS.map((r, idx) => {
              const sel = idx === rivalIdx;
              return (
                <Pressable
                  key={r.name}
                  onPress={() => setRivalIdx(idx)}
                  style={[
                    styles.rivalCard,
                    {
                      backgroundColor: sel ? `${r.accent}1C` : palette.surface,
                      borderColor: sel ? r.accent : palette.border,
                    },
                  ]}
                >
                  <Text style={[styles.rivalName, { color: palette.text }]}>{r.name}</Text>
                  <Text style={[styles.rivalMeta, { color: r.accent }]}>
                    Nivel {Math.round(r.accuracy * 100)} %
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={{ width: '100%', marginTop: 8 }}>
            <TactileButton
              label="ENTRAR AL DUELO"
              variant="primary"
              icon={<Swords size={18} color={UI_COLORS.bgMintDeep} />}
              onPress={() => setStarted(true)}
            />
          </View>
        </ScrollView>
      ) : finished ? (
        <View style={styles.finishWrap}>
          {myScore >= rivalScore && <ConfettiBurst />}
          <ByteWidget mood={myScore >= rivalScore ? 'celebrando' : 'pensando'} size={136} />
          <Text style={[styles.finishTitle, { color: palette.text }]}>
            {myScore >= rivalScore ? 'Ganaste el duelo' : 'Buen intento'}
          </Text>
          <Text style={[styles.finishSub, { color: palette.textMuted }]}>
            {progress.profile.name}: {myScore} pts · {rival.name.split('·')[1]?.trim()}: {rivalScore} pts
          </Text>

          <View style={styles.rewardRow}>
            <View
              style={[
                styles.rewardBox,
                { backgroundColor: palette.surface, borderColor: 'rgba(0, 230, 118, 0.5)' },
              ]}
            >
              <Zap size={18} color={UI_COLORS.mintBright} />
              <Text style={[styles.rewardVal, { color: UI_COLORS.mintBright }]}>
                +{myScore >= rivalScore ? 50 : 20} XP
              </Text>
            </View>
            <View
              style={[
                styles.rewardBox,
                { backgroundColor: palette.surface, borderColor: 'rgba(0, 229, 255, 0.5)' },
              ]}
            >
              <Trophy size={18} color={UI_COLORS.cyan} />
              <Text style={[styles.rewardVal, { color: UI_COLORS.cyan }]}>
                +{myScore >= rivalScore ? 25 : 8} gemas
              </Text>
            </View>
          </View>

          <View style={{ width: '100%', gap: 10, marginTop: 10 }}>
            <TactileButton label="REVANCHA" variant="sky" onPress={resetDuel} />
            <TactileButton label="VOLVER A PRÁCTICA" variant="surface" onPress={onBack} />
          </View>
        </View>
      ) : currentQ ? (
        <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
          {/* Marcador VS en vivo */}
          <View
            style={[
              styles.vsBar,
              { backgroundColor: palette.surface, borderColor: palette.border },
            ]}
          >
            <View style={{ alignItems: 'flex-start' }}>
              <Text style={styles.vsTag}>TÚ</Text>
              <Text style={[styles.vsScore, { color: UI_COLORS.mintBright }]}>{myScore}</Text>
            </View>

            <View style={styles.timerBadge}>
              <Clock size={14} color={secondsLeft <= 6 ? UI_COLORS.dangerBright : UI_COLORS.yellowBright} />
              <Text
                style={[
                  styles.timerVal,
                  { color: secondsLeft <= 6 ? UI_COLORS.dangerBright : UI_COLORS.white },
                ]}
              >
                {secondsLeft}s · R{round + 1}/5
              </Text>
            </View>

            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.vsTag}>RIVAL</Text>
              <Text style={[styles.vsScore, { color: rival.accent }]}>{rivalScore}</Text>
            </View>
          </View>

          <Text style={[styles.prompt, { color: palette.text }]}>{currentQ.prompt}</Text>

          {currentQ.codeSnippet ? (
            <SyntaxCodeBlock
              code={currentQ.codeSnippet}
              language={currentQ.language || 'python'}
            />
          ) : null}

          <View style={styles.opts}>
            {currentQ.options.map((opt) => {
              const revealed = pickedId !== null;
              const isRight = revealed && opt.id === currentQ.correctOptionId;
              const isWrong = revealed && pickedId === opt.id && !isRight;
              return (
                <Pressable
                  key={opt.id}
                  disabled={revealed}
                  onPress={() => handlePick(opt.id)}
                  style={[
                    styles.optBtn,
                    {
                      backgroundColor: isRight
                        ? 'rgba(0, 230, 118, 0.16)'
                        : isWrong
                          ? 'rgba(255, 77, 109, 0.16)'
                          : palette.surface,
                      borderColor: isRight
                        ? UI_COLORS.mintBright
                        : isWrong
                          ? UI_COLORS.dangerBright
                          : palette.border,
                    },
                  ]}
                >
                  <Text style={[styles.optText, { color: palette.text }]}>{opt.label}</Text>
                  {isRight && <CheckCircle2 size={18} color={UI_COLORS.mintBright} />}
                  {isWrong && <XCircle size={18} color={UI_COLORS.dangerBright} />}
                </Pressable>
              );
            })}
          </View>

          {pickedId !== null && (
            <View style={{ marginTop: 8 }}>
              <TactileButton
                label={round + 1 >= questions.length ? 'VER RESULTADO FINAL' : 'SIGUIENTE RONDA'}
                variant="primary"
                onPress={handleNext}
              />
            </View>
          )}
        </ScrollView>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1.5,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  backText: { fontSize: 14, fontWeight: '800' },
  arenaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 230, 0, 0.14)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 99,
  },
  arenaPillText: { color: UI_COLORS.yellowBright, fontSize: 12, fontWeight: '900' },
  lobby: { padding: 20, alignItems: 'center', gap: 12 },
  lobbyTitle: { fontSize: 22, fontWeight: '900', textAlign: 'center' },
  lobbySub: { fontSize: 13.5, textAlign: 'center', lineHeight: 19, fontWeight: '600' },
  rivalList: { width: '100%', gap: 10, marginTop: 6 },
  rivalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    borderRadius: RADIUS.lg,
    borderWidth: 2,
  },
  rivalName: { fontSize: 14.5, fontWeight: '900' },
  rivalMeta: { fontSize: 12, fontWeight: '900' },
  body: { padding: 16, gap: 14, paddingBottom: 34 },
  vsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
  },
  vsTag: { color: UI_COLORS.inkLavenderMuted, fontSize: 10, fontWeight: '900', letterSpacing: 0.7 },
  vsScore: { fontSize: 22, fontWeight: '900' },
  timerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: UI_COLORS.bgNavyDeep,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 99,
  },
  timerVal: { fontSize: 12, fontWeight: '900' },
  prompt: { fontSize: 16, fontWeight: '900', lineHeight: 22 },
  opts: { gap: 10 },
  optBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    borderRadius: RADIUS.lg,
    borderWidth: 2,
    gap: 10,
  },
  optText: { flex: 1, fontSize: 14, fontWeight: '700', lineHeight: 19 },
  finishWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  finishTitle: { fontSize: 24, fontWeight: '900', textAlign: 'center' },
  finishSub: { fontSize: 14, fontWeight: '700', textAlign: 'center' },
  rewardRow: { flexDirection: 'row', gap: 12, width: '100%', marginTop: 6 },
  rewardBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 14,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
  },
  rewardVal: { fontSize: 15, fontWeight: '900' },
});
