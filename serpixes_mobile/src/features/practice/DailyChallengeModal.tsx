import React, { useEffect, useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CheckCircle2, Clock, Sparkles, X, XCircle, Zap } from 'lucide-react-native';
import { getCourseById } from '../../content/catalogLoader';
import type { MultipleChoiceExercise } from '../../content/types';
import { playGameSfx } from '../../core/audio/sfxService';
import { getTodayIso } from '../../core/storage/database';
import { useAppProgress } from '../../core/storage/useAppProgress';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { RADIUS, UI_COLORS } from '../../shared/theme/tokens';
import { ByteWidget } from '../../shared/components/ByteWidget';
import { SyntaxCodeBlock } from '../../shared/components/SyntaxCodeBlock';
import { TactileButton } from '../../shared/components/TactileButton';
import { ConfettiBurst } from '../../shared/components/VisualEffects';

interface DailyChallengeModalProps {
  visible: boolean;
  onClose: () => void;
}

const CHALLENGE_DURATION_SEC = 120;

/**
 * Reto del Día relámpago (2 minutos, 4 preguntas):
 * toma preguntas reales del curso activo y de Fundamentos de forma determinista por fecha,
 * premia con +35 XP y +20 gemas (y +50 gemas extra al encadenar 7 días).
 */
export function DailyChallengeModal({ visible, onClose }: DailyChallengeModalProps) {
  const { palette } = useSelvaTheme();
  const insets = useSafeAreaInsets();
  const { progress, completeDailyChallenge } = useAppProgress();

  const [index, setIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(CHALLENGE_DURATION_SEC);
  const [finished, setFinished] = useState(false);

  const todayIso = getTodayIso();
  const alreadyDoneToday = progress.dailyChallengeDate === todayIso;

  const questions = useMemo(() => {
    const active = getCourseById(progress.activeCourseId);
    const fallback = getCourseById('fundamentos');
    const pool: MultipleChoiceExercise[] = [];

    for (const c of [active, fallback]) {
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

    // Selección determinista según el día del año para que cambie cada día
    let seed = 0;
    for (let i = 0; i < todayIso.length; i++) {
      seed = (seed * 31 + todayIso.charCodeAt(i)) >>> 0;
    }
    const picked: MultipleChoiceExercise[] = [];
    const copy = [...pool];
    while (picked.length < 4 && copy.length > 0) {
      const idx = seed % copy.length;
      picked.push(copy.splice(idx, 1)[0]);
      seed = (seed * 17 + 13) >>> 0;
    }
    return picked;
  }, [progress.activeCourseId, todayIso]);

  // Reiniciar estado al abrir
  useEffect(() => {
    if (visible) {
      setIndex(0);
      setSelectedId(null);
      setChecked(false);
      setCorrectCount(0);
      setSecondsLeft(CHALLENGE_DURATION_SEC);
      setFinished(false);
    }
  }, [visible]);

  // Temporizador de 2 minutos
  useEffect(() => {
    if (!visible || finished) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [visible, finished]);

  if (!visible || questions.length === 0) return null;

  const currentQ = questions[index];
  const isCorrect = checked && selectedId === currentQ.correctOptionId;
  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const handleCheck = () => {
    if (!selectedId) return;
    setChecked(true);
    if (selectedId === currentQ.correctOptionId) {
      setCorrectCount((c) => c + 1);
      playGameSfx('correct');
    } else {
      playGameSfx('wrong');
    }
  };

  const handleNext = () => {
    if (index + 1 >= questions.length) {
      if (!alreadyDoneToday) {
        completeDailyChallenge();
      }
      playGameSfx('chest');
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setSelectedId(null);
      setChecked(false);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View
        style={[
          styles.root,
          { backgroundColor: palette.bg, paddingBottom: insets.bottom },
        ]}
      >
        {/* Barra superior con reloj de 2 min */}
        <View
          style={[
            styles.header,
            {
              backgroundColor: palette.surface,
              borderBottomColor: palette.border,
              paddingTop: Math.max(14, insets.top + 8),
            },
          ]}
        >
          <Pressable
            onPress={onClose}
            accessibilityLabel="Salir del reto del día"
            style={[
              styles.closeBtn,
              { backgroundColor: palette.surfaceAlt, borderColor: palette.border },
            ]}
          >
            <X size={20} color={palette.text} />
          </Pressable>

          <View style={styles.progressBarWrap}>
            <View style={[styles.progressTrack, { backgroundColor: palette.trackBg }]}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${Math.round(((finished ? questions.length : index) / questions.length) * 100)}%`,
                  },
                ]}
              />
            </View>
            <Text style={[styles.stepText, { color: palette.textMuted }]}>
              Reto del Día · {Math.min(index + 1, questions.length)}/{questions.length}
            </Text>
          </View>

          <View
            style={[
              styles.timerPill,
              {
                backgroundColor: secondsLeft <= 20 ? 'rgba(239,68,68,0.16)' : palette.surfaceAlt,
                borderColor: secondsLeft <= 20 ? UI_COLORS.danger : palette.border,
              },
            ]}
          >
            <Clock size={14} color={secondsLeft <= 20 ? UI_COLORS.danger : UI_COLORS.sky} />
            <Text
              style={[
                styles.timerText,
                { color: secondsLeft <= 20 ? UI_COLORS.danger : palette.text },
              ]}
            >
              {mins}:{secs}
            </Text>
          </View>
        </View>

        {finished ? (
          <View style={styles.finishWrap}>
            <ConfettiBurst />
            <ByteWidget
              mood={correctCount >= 2 ? 'celebrando' : 'feliz'}
              size={130}
            />
            <Text style={[styles.finishTitle, { color: palette.text }]}>
              {secondsLeft === 0 ? 'Se acabó el tiempo' : 'Reto del Día completado'}
            </Text>
            <Text style={[styles.finishSub, { color: palette.textMuted }]}>
              Acertaste {correctCount} de {questions.length} preguntas relámpago.
            </Text>

            <View style={styles.rewardRow}>
              <View
                style={[
                  styles.rewardBox,
                  { backgroundColor: palette.surface, borderColor: palette.border },
                ]}
              >
                <Zap size={20} color={UI_COLORS.amber} />
                <Text style={[styles.rewardVal, { color: palette.text }]}>
                  {alreadyDoneToday ? 'Práctica' : '+35 XP'}
                </Text>
              </View>
              <View
                style={[
                  styles.rewardBox,
                  { backgroundColor: palette.surface, borderColor: palette.border },
                ]}
              >
                <Sparkles size={20} color={UI_COLORS.sky} />
                <Text style={[styles.rewardVal, { color: palette.text }]}>
                  {alreadyDoneToday ? 'Racha al día' : '+20 gemas'}
                </Text>
              </View>
            </View>

            <View style={{ width: '100%', marginTop: 12 }}>
              <TactileButton label="VOLVER AL CAMINO" variant="primary" onPress={onClose} />
            </View>
          </View>
        ) : (
          <>
            <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
              <View style={styles.promptRow}>
                <ByteWidget
                  mood={checked ? (isCorrect ? 'celebrando' : 'pensando') : 'feliz'}
                  size={68}
                />
                <View
                  style={[
                    styles.bubble,
                    { backgroundColor: palette.surface, borderColor: palette.border },
                  ]}
                >
                  <Text style={[styles.promptText, { color: palette.text }]}>
                    {currentQ.prompt}
                  </Text>
                </View>
              </View>

              {currentQ.codeSnippet ? (
                <SyntaxCodeBlock
                  code={currentQ.codeSnippet}
                  language={currentQ.language || 'python'}
                />
              ) : null}

              <View style={styles.optionsWrap}>
                {currentQ.options.map((opt) => {
                  const isSel = selectedId === opt.id;
                  const isRightOpt = checked && opt.id === currentQ.correctOptionId;
                  const isWrongSel = checked && isSel && opt.id !== currentQ.correctOptionId;

                  return (
                    <Pressable
                      key={opt.id}
                      disabled={checked}
                      onPress={() => setSelectedId(opt.id)}
                      style={[
                        styles.optionBtn,
                        {
                          backgroundColor: isRightOpt
                            ? 'rgba(25, 227, 160, 0.16)'
                            : isWrongSel
                              ? 'rgba(239, 68, 68, 0.16)'
                              : isSel
                                ? palette.skyBg
                                : palette.surface,
                          borderColor: isRightOpt
                            ? UI_COLORS.mint
                            : isWrongSel
                              ? UI_COLORS.danger
                              : isSel
                                ? palette.primary
                                : palette.border,
                        },
                      ]}
                    >
                      <Text style={[styles.optionLabel, { color: palette.text }]}>{opt.label}</Text>
                      {isRightOpt && <CheckCircle2 size={18} color={UI_COLORS.mint} />}
                      {isWrongSel && <XCircle size={18} color={UI_COLORS.danger} />}
                    </Pressable>
                  );
                })}
              </View>

              {checked && (
                <View
                  style={[
                    styles.feedbackBox,
                    {
                      backgroundColor: isCorrect
                        ? 'rgba(25, 227, 160, 0.14)'
                        : 'rgba(245, 158, 11, 0.14)',
                      borderColor: isCorrect ? UI_COLORS.mint : UI_COLORS.amber,
                    },
                  ]}
                >
                  <Text style={[styles.feedbackText, { color: palette.text }]}>
                    {isCorrect ? currentQ.feedbackCorrect : currentQ.feedbackWrong}
                  </Text>
                </View>
              )}
            </ScrollView>

            <View
              style={[
                styles.footer,
                { backgroundColor: palette.surface, borderTopColor: palette.border },
              ]}
            >
              {!checked ? (
                <TactileButton
                  label="COMPROBAR"
                  variant="primary"
                  disabled={!selectedId}
                  onPress={handleCheck}
                />
              ) : (
                <TactileButton
                  label={index + 1 >= questions.length ? 'VER RECOMPENSA' : 'SIGUIENTE'}
                  variant={isCorrect ? 'primary' : 'sky'}
                  onPress={handleNext}
                />
              )}
            </View>
          </>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 46,
    paddingBottom: 14,
    borderBottomWidth: 1.5,
  },
  closeBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressBarWrap: { flex: 1, gap: 4 },
  progressTrack: { height: 8, borderRadius: 99, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: UI_COLORS.mint, borderRadius: 99 },
  stepText: { fontSize: 11, fontWeight: '800' },
  timerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 99,
    borderWidth: 1.5,
  },
  timerText: { fontSize: 12.5, fontWeight: '900' },
  body: { padding: 16, gap: 14, paddingBottom: 32 },
  promptRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  bubble: {
    flex: 1,
    padding: 13,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
  },
  promptText: { fontSize: 14.5, lineHeight: 20, fontWeight: '800' },
  optionsWrap: { gap: 10 },
  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    borderRadius: RADIUS.lg,
    borderWidth: 2,
    gap: 10,
  },
  optionLabel: { flex: 1, fontSize: 14, fontWeight: '700', lineHeight: 19 },
  feedbackBox: {
    padding: 13,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
  },
  feedbackText: { fontSize: 13, lineHeight: 19, fontWeight: '700' },
  footer: {
    padding: 16,
    paddingBottom: 24,
    borderTopWidth: 1.5,
  },
  finishWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  finishTitle: { fontSize: 23, fontWeight: '900', textAlign: 'center' },
  finishSub: { fontSize: 14, fontWeight: '600', textAlign: 'center' },
  rewardRow: { flexDirection: 'row', gap: 12, width: '100%', marginTop: 8 },
  rewardBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
  },
  rewardVal: { fontSize: 15, fontWeight: '900' },
});
