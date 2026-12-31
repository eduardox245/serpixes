import React, { useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  BookOpen,
  CheckCircle2,
  Heart,
  Infinity as InfinityIcon,
  Lightbulb,
  Pause,
  Sparkles,
  X,
  XCircle,
  Zap,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import {
  splitExercisesIntoBlocks,
  type ExerciseData,
  type LessonData,
} from '../../content/types';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { RADIUS, TOUCH_MIN } from '../../shared/theme/tokens';
import { ByteWidget, type ByteMood } from '../../shared/components/ByteWidget';
import { SyntaxHighlightedLine } from '../../shared/components/SyntaxCodeBlock';
import { SegmentedBlockProgress } from '../../shared/components/ElasticProgressBar';
import { TactileButton } from '../../shared/components/TactileButton';
import { ScreenTransition } from '../../shared/components/MotionPrimitives';
import { ConfettiBurst } from '../../shared/components/VisualEffects';
import { offlineRunnerClient, type RunnerLanguage } from '../../core/runners/runnerClient';
import { playGameSfx } from '../../core/audio/sfxService';
import { MONETIZATION_ENABLED } from '../../core/entitlements/entitlements';
import { useAppProgress } from '../../core/storage/useAppProgress';
import { TheoryView } from './TheoryView';
import { ExerciseBody, type ExerciseDraft } from './ExerciseViews';

interface LessonPlayerScreenProps {
  lesson: LessonData;
  initialBlockIndex: number;
  onBlockFinished: (params: {
    lessonId: string;
    blockIndex: number;
    totalBlocks: number;
    earnedXp: number;
    accuracy: number;
  }) => { lessonJustCompleted: boolean; earnedGems: number };
  onExit: () => void;
}

function isDraftReady(exercise: ExerciseData, draft: ExerciseDraft): boolean {
  switch (exercise.type) {
    case 'tap_fill': {
      const blanks = Math.max(1, exercise.codeTemplate.split('___').length - 1);
      return (draft.tapFillValues?.length ?? 0) >= blanks;
    }
    case 'multiple_choice':
    case 'predict_output':
      return Boolean(draft.selectedOptionId);
    case 'reorder':
      return (draft.reorderSelected?.length ?? 0) === exercise.items.length;
    case 'find_bug':
      return draft.bugLineIndex !== null && draft.bugLineIndex !== undefined;
    case 'match_pairs':
      return Object.keys(draft.matchedPairs ?? {}).length === exercise.pairs.length;
    case 'type_code':
    case 'mini_project':
      return (draft.codeText ?? exercise.starterCode).trim().length > 0;
    case 'http_request':
      return (draft.httpPath ?? exercise.initialPath).trim().length > 0;
    case 'nosql_query':
      return (draft.nosqlQuery ?? exercise.initialQuery).trim().length > 0;
    case 'express_handler':
      return (draft.expressCode ?? exercise.starterCode).trim().length > 0;
  }
}

function checkSyncAnswer(exercise: ExerciseData, draft: ExerciseDraft): boolean {
  switch (exercise.type) {
    case 'tap_fill': {
      const expected = Array.isArray(exercise.answer) ? exercise.answer : [exercise.answer];
      const given = draft.tapFillValues ?? [];
      return (
        expected.length === given.length &&
        expected.every((val, i) => val.trim() === (given[i] ?? '').trim())
      );
    }
    case 'multiple_choice':
      return draft.selectedOptionId === exercise.correctOptionId;
    case 'predict_output':
      return draft.selectedOptionId === exercise.correctOutput;
    case 'reorder': {
      const given = draft.reorderSelected ?? [];
      return (
        given.length === exercise.correctOrder.length &&
        exercise.correctOrder.every((val, i) => given[i] === val)
      );
    }
    case 'find_bug':
      return draft.bugLineIndex === exercise.bugLineIndex;
    case 'match_pairs': {
      const matched = draft.matchedPairs ?? {};
      return exercise.pairs.every((p) => matched[p.id] === p.right);
    }
    case 'type_code':
    case 'mini_project':
    case 'http_request':
    case 'nosql_query':
    case 'express_handler':
      return draft.lastRunPassed === true;
  }
}

export function LessonPlayerScreen({
  lesson,
  initialBlockIndex,
  onBlockFinished,
  onExit,
}: LessonPlayerScreenProps) {
  const { palette } = useSelvaTheme();
  const insets = useSafeAreaInsets();
  const { progress, recordMistake, loseHeart, buyItem, setUnlimitedHearts } = useAppProgress();
  const [noHeartsOpen, setNoHeartsOpen] = useState(false);
  const [explainSheetOpen, setExplainSheetOpen] = useState(false);
  const blocks = useMemo(() => splitExercisesIntoBlocks(lesson.exercises), [lesson.exercises]);
  const totalBlocks = blocks.length;

  const [blockIndex, setBlockIndex] = useState(
    Math.min(Math.max(0, initialBlockIndex), totalBlocks - 1)
  );
  const [phase, setPhase] = useState<'theory' | 'exercise' | 'block_done'>(
    initialBlockIndex === 0 ? 'theory' : 'exercise'
  );
  const [exIndex, setExIndex] = useState(0);
  const [draft, setDraft] = useState<ExerciseDraft>({});
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [hintLevel, setHintLevel] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [blockXp, setBlockXp] = useState(0);
  const [runningCode, setRunningCode] = useState(false);
  const [blockReward, setBlockReward] = useState<{
    lessonJustCompleted: boolean;
    earnedGems: number;
  } | null>(null);

  const currentBlock = blocks[blockIndex] ?? [];
  const exercise = currentBlock[exIndex];

  if (phase === 'theory') {
    return (
      <TheoryView
        lesson={lesson}
        totalBlocks={totalBlocks}
        onStartBlock={() => setPhase('exercise')}
        onExit={onExit}
      />
    );
  }

  if (phase === 'block_done') {
    const hasMoreBlocks = blockIndex + 1 < totalBlocks;
    return (
      <ScreenTransition key={`done-${blockIndex}`} direction="zoom">
      <View style={[styles.root, styles.celebRoot, { backgroundColor: palette.bg }]}>
        <ConfettiBurst />
        <ScrollView contentContainerStyle={styles.celebCenter} showsVerticalScrollIndicator={false}>
          <ByteWidget mood="fuego" size={168} />
          <View style={[styles.badgePill, { backgroundColor: '#FFE600' }]}>
            <Sparkles size={15} color="#0A0B10" />
            <Text style={[styles.badgePillText, { color: '#0A0B10' }]}>
              {hasMoreBlocks
                ? `¡BLOQUE ${blockIndex + 1} DE ${totalBlocks} COMPLETADO!`
                : '¡LECCIÓN COMPLETADA!'}
            </Text>
          </View>
          <Text style={[styles.celebTitle, { color: palette.text }]}>
            {hasMoreBlocks ? '¡Excelente ritmo!' : `¡Dominaste "${lesson.title}"!`}
          </Text>
          <Text style={[styles.celebSub, { color: palette.textMuted }]}>
            {hasMoreBlocks
              ? 'Tu avance ya quedó guardado en tu dispositivo. Puedes hacer una pausa o seguir ahora.'
              : lesson.resumen?.nextLessonTeaser ?? 'Completaste todos los bloques de esta lección.'}
          </Text>

          <View style={styles.statsRow}>
            <View
              style={[
                styles.statBox,
                { backgroundColor: palette.surface, borderColor: 'rgba(0, 230, 118, 0.5)' },
              ]}
            >
              <Text style={[styles.statVal, { color: '#00E676' }]}>+{blockXp} XP</Text>
              <Text style={[styles.statLbl, { color: palette.textMuted }]}>Ganados</Text>
            </View>
            <View
              style={[
                styles.statBox,
                { backgroundColor: palette.surface, borderColor: 'rgba(0, 229, 255, 0.5)' },
              ]}
            >
              <Text style={[styles.statVal, { color: '#00E5FF' }]}>
                +{blockReward?.earnedGems ?? 5}
              </Text>
              <Text style={[styles.statLbl, { color: palette.textMuted }]}>Gemas</Text>
            </View>
            <View
              style={[
                styles.statBox,
                { backgroundColor: palette.surface, borderColor: 'rgba(255, 230, 0, 0.5)' },
              ]}
            >
              <Text style={[styles.statVal, { color: '#FFE600' }]}>x{maxCombo}</Text>
              <Text style={[styles.statLbl, { color: palette.textMuted }]}>Mejor combo</Text>
            </View>
          </View>

          {!hasMoreBlocks && lesson.resumen?.learnedPoints && (
            <View
              style={[
                styles.summaryCard,
                { backgroundColor: palette.surface, borderColor: palette.border },
              ]}
            >
              <Text style={[styles.summaryTitle, { color: palette.text }]}>
                Qué aprendiste hoy:
              </Text>
              {lesson.resumen.learnedPoints.map((pt, i) => (
                <Text key={i} style={[styles.summaryItem, { color: palette.textMuted }]}>
                  • {pt}
                </Text>
              ))}
            </View>
          )}
        </ScrollView>

        <View style={styles.celebActions}>
          {hasMoreBlocks ? (
            <>
              <TactileButton
                label={`SEGUIR AL BLOQUE ${blockIndex + 2} DE ${totalBlocks}`}
                variant="sky"
                onPress={() => {
                  setBlockIndex((b) => b + 1);
                  setExIndex(0);
                  setDraft({});
                  setStatus('idle');
                  setHintLevel(0);
                  setCorrectCount(0);
                  setBlockXp(0);
                  setPhase('exercise');
                }}
              />
              <TactileButton
                label="PAUSAR Y GUARDAR AVANCE"
                variant="surface"
                icon={<Pause size={17} color={palette.text} />}
                onPress={onExit}
              />
            </>
          ) : (
            <TactileButton
              label="VOLVER A EL RASTRO DE BYTE"
              variant="sky"
              onPress={onExit}
            />
          )}
        </View>
      </View>
      </ScreenTransition>
    );
  }

  if (!exercise) return null;

  const ready = isDraftReady(exercise, draft);
  const byteMood: ByteMood =
    status === 'correct'
      ? combo >= 3
        ? 'fuego'
        : 'celebrando'
      : status === 'wrong'
      ? 'equivocado'
      : ready
      ? 'pensando'
      : 'idle';
  const byteSize = status === 'correct' ? 136 : 100;

  const evaluateCodeExercise = async (): Promise<boolean> => {
    setRunningCode(true);
    try {
      if (exercise.type === 'http_request') {
        const method = draft.httpMethod ?? exercise.initialMethod ?? 'GET';
        const reqPath = (draft.httpPath ?? exercise.initialPath ?? '/api/productos').trim();
        let parsedBody: unknown = undefined;
        const rawBody = draft.httpBody ?? exercise.initialBody;
        if (rawBody && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
          try {
            parsedBody = JSON.parse(rawBody);
          } catch {
            setDraft((prev) => ({
              ...prev,
              lastRunOutput: 'JSON inválido en el cuerpo de la petición.',
              lastRunPassed: false,
            }));
            return false;
          }
        }
        const res = await offlineRunnerClient.runHttp(
          { method, path: reqPath, body: parsedBody, headers: exercise.initialHeaders },
          true
        );
        const bodyStr = JSON.stringify(res.body ?? '');
        const passed =
          method === exercise.expectedMethod &&
          res.status === exercise.expectedStatus &&
          (exercise.expectedJsonIncludes ?? []).every((tok) => bodyStr.includes(tok));
        setDraft((prev) => ({
          ...prev,
          lastRunOutput: `HTTP ${res.status} ${res.statusText}\n${bodyStr.slice(0, 320)}`,
          lastRunPassed: passed,
        }));
        return passed;
      }

      if (exercise.type === 'nosql_query') {
        const q = (draft.nosqlQuery ?? exercise.initialQuery).trim();
        const res = await offlineRunnerClient.runNoSql(q, true);
        const outStr = res.rawJson ?? JSON.stringify(res.data ?? '');
        let passed = res.ok;
        if (passed && exercise.requiredTokens) {
          passed = exercise.requiredTokens.every((t) => q.includes(t));
        }
        if (passed && exercise.expectedExactNumber !== undefined) {
          passed = res.data === exercise.expectedExactNumber;
        }
        if (passed && exercise.expectedArrayLength !== undefined && Array.isArray(res.data)) {
          passed = res.data.length === exercise.expectedArrayLength;
        }
        if (passed && exercise.expectedResultIncludes) {
          passed = exercise.expectedResultIncludes.every((t) => outStr.includes(t));
        }
        setDraft((prev) => ({
          ...prev,
          lastRunOutput: res.ok
            ? `${res.friendlyMessage ?? 'OK'}\n${outStr.slice(0, 320)}`
            : res.friendlyError ?? res.error ?? 'Error en la consulta.',
          lastRunPassed: passed,
        }));
        return passed;
      }

      if (exercise.type === 'express_handler') {
        const code = draft.expressCode ?? exercise.starterCode;
        const reqs = exercise.testCases.map((tc) => ({
          method: tc.request.method,
          path: tc.request.path,
          headers: tc.request.headers,
          body: tc.request.body ? JSON.parse(tc.request.body) : undefined,
        }));
        const res = await offlineRunnerClient.runExpress(code, reqs);
        let passed = res.ok && res.responses.length === exercise.testCases.length;
        if (passed && exercise.requiredTokens) {
          passed = exercise.requiredTokens.every((t) => code.includes(t));
        }
        if (passed) {
          passed = exercise.testCases.every((tc, i) => {
            const actual = res.responses[i];
            if (!actual || actual.status !== tc.expectedStatus) return false;
            const bodyStr = JSON.stringify(actual.body ?? '');
            return (tc.expectedJsonIncludes ?? []).every((tok) => bodyStr.includes(tok));
          });
        }
        const summary = res.responses
          .map((r, i) => `Caso ${i + 1}: HTTP ${r.status} ${JSON.stringify(r.body ?? '').slice(0, 80)}`)
          .join('\n');
        setDraft((prev) => ({
          ...prev,
          lastRunOutput: res.ok ? summary : res.friendlyError ?? 'Error en Express.',
          lastRunPassed: passed,
        }));
        return passed;
      }

      if (exercise.type !== 'type_code' && exercise.type !== 'mini_project') return false;
      const codeToRun = draft.codeText ?? exercise.starterCode;
      const lang: RunnerLanguage =
        exercise.language === 'javascript' ||
        exercise.language === 'typescript' ||
        exercise.language === 'sql' ||
        exercise.language === 'html' ||
        exercise.language === 'css'
          ? exercise.language
          : 'python';

      const res = await offlineRunnerClient.runCode(lang, codeToRun);
      const tests = exercise.tests ?? [];
      let passed = res.ok;
      if (passed && tests.length > 0) {
        const normOut = res.stdout.replace(/\r\n/g, '\n').trim();
        passed = tests.every((t) => {
          if (t.expectedStdout !== undefined) {
            const exp = t.expectedStdout.replace(/\r\n/g, '\n').trim();
            return normOut === exp || normOut.includes(exp);
          }
          if (t.assertionCode) {
            return codeToRun.includes(t.assertionCode.trim());
          }
          return true;
        });
      }
      setDraft((prev) => ({
        ...prev,
        lastRunOutput: res.ok ? res.stdout : res.friendlyError ?? res.stderr,
        lastRunPassed: passed,
      }));
      return passed;
    } catch (err) {
      setDraft((prev) => ({
        ...prev,
        lastRunOutput: err instanceof Error ? err.message : String(err),
        lastRunPassed: false,
      }));
      return false;
    } finally {
      setRunningCode(false);
    }
  };

  const isAsyncExercise =
    exercise.type === 'type_code' ||
    exercise.type === 'mini_project' ||
    exercise.type === 'http_request' ||
    exercise.type === 'nosql_query' ||
    exercise.type === 'express_handler';

  const handleCheck = async () => {
    if (!ready || runningCode) return;
    let passed = false;
    if (isAsyncExercise) {
      passed = draft.lastRunPassed === true ? true : await evaluateCodeExercise();
    } else {
      passed = checkSyncAnswer(exercise, draft);
    }

    if (passed) {
      setStatus('correct');
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setMaxCombo((m) => Math.max(m, nextCombo));
      setCorrectCount((c) => c + 1);
      setBlockXp((x) => x + (exercise.xp ?? 10));
      playGameSfx(nextCombo >= 3 ? 'combo' : 'correct', nextCombo);
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    } else {
      setStatus('wrong');
      setCombo(0);
      playGameSfx('wrong');
      recordMistake(exercise.id, lesson.id, lesson.courseId || 'fundamentos');
      if (!progress.unlimitedHearts) {
        const nextHearts = Math.max(0, progress.hearts - 1);
        loseHeart();
        if (nextHearts === 0) {
          setNoHeartsOpen(true);
        }
      }
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
    }
  };

  const handleContinue = () => {
    if (exIndex + 1 < currentBlock.length) {
      setExIndex((i) => i + 1);
      setDraft({});
      setStatus('idle');
      setHintLevel(0);
    } else {
      const accuracy = currentBlock.length > 0 ? correctCount / currentBlock.length : 1;
      const earnedXp = Math.max(15, blockXp);
      const reward = onBlockFinished({
        lessonId: lesson.id,
        blockIndex,
        totalBlocks,
        earnedXp,
        accuracy,
      });
      setBlockReward(reward);
      setPhase('block_done');
    }
  };

  const handleRetry = () => {
    setStatus('idle');
    if (!isAsyncExercise) {
      setDraft({});
    }
  };

  return (
    <View style={[styles.root, { backgroundColor: palette.bg }]}>
      {/* Cabecera: cerrar, progreso segmentado del bloque y combo */}
      <View style={styles.topRow}>
        <Pressable
          onPress={onExit}
          accessibilityRole="button"
          accessibilityLabel="Salir de la lección"
          style={[
            styles.closeBtn,
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          <X size={20} color={palette.textMuted} strokeWidth={2.5} />
        </Pressable>

        <SegmentedBlockProgress
          total={currentBlock.length}
          completed={exIndex + (status === 'correct' ? 1 : 0)}
        />

        <Pressable
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
            setExplainSheetOpen(true);
          }}
          accessibilityRole="button"
          accessibilityLabel="Ver explicación de la lección"
          style={[
            styles.closeBtn,
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          <BookOpen size={18} color={palette.primary} strokeWidth={2.4} />
        </Pressable>

        <View
          style={[
            styles.heartsPill,
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          {progress.unlimitedHearts ? (
            <>
              <InfinityIcon size={15} color="#FBBF24" />
              <Text style={[styles.heartsPillText, { color: '#FBBF24' }]}>Pro</Text>
            </>
          ) : (
            <>
              <Heart size={14} color="#FF4B6E" fill="#FF4B6E" />
              <Text style={[styles.heartsPillText, { color: '#FF4B6E' }]}>
                {progress.hearts}
              </Text>
            </>
          )}
        </View>

        {combo >= 2 && (
          <View style={[styles.comboPill, { backgroundColor: palette.combo }]}>
            <Zap size={13} color={palette.onCombo} fill={palette.onCombo} />
            <Text style={[styles.comboText, { color: palette.onCombo }]}>x{combo}</Text>
          </View>
        )}
      </View>

      <View style={styles.metaRow}>
        <Text style={[styles.metaText, { color: palette.textMuted }]}>
          Bloque {blockIndex + 1} de {totalBlocks} · Ejercicio {exIndex + 1} de {currentBlock.length}
        </Text>
        <Pressable
          onPress={() => setHintLevel((h) => Math.min(exercise.hints.length, h + 1))}
          style={styles.hintBtn}
        >
          <Lightbulb size={15} color={palette.sky} />
          <Text style={[styles.hintBtnText, { color: palette.sky }]}>
            Pista ({hintLevel}/{exercise.hints.length})
          </Text>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <ScreenTransition key={`ex-${blockIndex}-${exIndex}`} direction="right">
        {/* Byte acompañando y reaccionando */}
        <View style={styles.byteRow}>
          <ByteWidget mood={byteMood} size={byteSize} />
          <View
            style={[
              styles.promptBubble,
              { backgroundColor: palette.surface, borderColor: palette.borderStrong },
            ]}
          >
            <Text style={[styles.promptText, { color: palette.text }]}>
              {status === 'correct'
                ? exercise.feedbackCorrect
                : status === 'wrong'
                ? exercise.feedbackWrong
                : exercise.prompt}
            </Text>
          </View>
        </View>

        {hintLevel > 0 && status === 'idle' && (
          <View
            style={[
              styles.hintCard,
              { backgroundColor: palette.skyBg, borderColor: palette.sky },
            ]}
          >
            <Text style={[styles.hintCardText, { color: palette.text }]}>
              Pista {hintLevel}: {exercise.hints[hintLevel - 1]}
            </Text>
          </View>
        )}

        <ExerciseBody
          exercise={exercise}
          draft={draft}
          locked={status === 'correct'}
          runningCode={runningCode}
          onChangeDraft={(patch) => {
            setDraft((prev) => ({ ...prev, ...patch }));
            if (status === 'wrong') setStatus('idle');
          }}
          onRunCode={() => {
            void evaluateCodeExercise();
          }}
        />
        </ScreenTransition>
      </ScrollView>

      {/* Pie fijo: cajón de feedback con entrada fluida estilo Duolingo */}
      <ScreenTransition
        key={`fb-${status}`}
        direction={status === 'idle' ? 'zoom' : 'up'}
        style={{ flex: 0 }}
      >
      <View
        style={[
          styles.footer,
          {
            backgroundColor:
              status === 'correct'
                ? palette.successBg
                : status === 'wrong'
                ? palette.dangerBg
                : palette.surface,
            borderTopColor: palette.border,
          },
        ]}
      >
        {status === 'correct' && (
          <View style={styles.fbRow}>
            <CheckCircle2 size={20} color={palette.success} />
            <Text style={[styles.fbText, { color: palette.success }]}>
              ¡Correcto! +{exercise.xp} XP{combo >= 2 ? ` · Combo x${combo}` : ''}
            </Text>
          </View>
        )}
        {status === 'wrong' && (
          <View style={styles.fbRow}>
            <XCircle size={20} color={palette.danger} />
            <Text style={[styles.fbText, { color: palette.danger }]}>
              Revisa con calma y vuelve a intentarlo.
            </Text>
          </View>
        )}

        {status === 'correct' ? (
          <TactileButton label="CONTINUAR" variant="primary" onPress={handleContinue} />
        ) : status === 'wrong' ? (
          <TactileButton label="REINTENTAR" variant="danger" onPress={handleRetry} />
        ) : (
          <TactileButton
            label={runningCode ? 'COMPROBANDO...' : 'COMPROBAR'}
            variant="sky"
            disabled={!ready || runningCode}
            onPress={() => {
              void handleCheck();
            }}
          />
        )}
      </View>
      </ScreenTransition>

      {/* Modal cuando te quedas sin vidas */}
      <Modal
        visible={noHeartsOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setNoHeartsOpen(false)}
      >
        <View style={styles.noHeartsBackdrop}>
          <View
            style={[
              styles.noHeartsCard,
              { backgroundColor: palette.surface, borderColor: palette.border },
            ]}
          >
            <ByteWidget mood="suplica" size={110} />
            <Text style={[styles.noHeartsTitle, { color: palette.text }]}>
              ¡Te quedaste sin vidas!
            </Text>
            <Text style={[styles.noHeartsSub, { color: palette.textMuted }]}>
              Tus corazones se recargan cada 20 minutos, o puedes recargar ahora y seguir aprendiendo.
            </Text>

            <View style={{ width: '100%', gap: 9, marginTop: 6 }}>
              {!MONETIZATION_ENABLED && (
                <TactileButton
                  label="VIDAS INFINITAS GRATIS (EDICIÓN PERSONAL)"
                  variant="sky"
                  onPress={() => {
                    setUnlimitedHearts(true);
                    playGameSfx('chest');
                    setNoHeartsOpen(false);
                  }}
                />
              )}
              <TactileButton
                label={`RECARGAR 5 VIDAS (35 GEMAS · TIENES ${progress.gems})`}
                variant="primary"
                disabled={progress.gems < 35}
                onPress={() => {
                  const res = buyItem({
                    itemId: 'boost_refill_hearts',
                    priceGems: 35,
                    category: 'potenciadores',
                    consumable: true,
                  });
                  if (res.ok) {
                    playGameSfx('chest');
                    setNoHeartsOpen(false);
                  }
                }}
              />
              <TactileButton
                label="SALIR Y REPASAR ERRORES (+1 VIDA)"
                variant="surface"
                onPress={() => {
                  setNoHeartsOpen(false);
                  onExit();
                }}
              />
            </View>
          </View>
        </View>
      </Modal>

      {/* Panel rápido de explicación sin salir del ejercicio */}
      {explainSheetOpen && (
        <Modal
          visible={explainSheetOpen}
          transparent
          animationType="slide"
          onRequestClose={() => setExplainSheetOpen(false)}
        >
          <View style={styles.sheetBackdrop}>
            <View
              style={[
                styles.sheetCard,
                {
                  backgroundColor: palette.surface,
                  borderColor: palette.border,
                  paddingBottom: Math.max(18, insets.bottom + 10),
                },
              ]}
            >
              <View style={styles.sheetHeader}>
                <View style={styles.sheetTitleRow}>
                  <BookOpen size={18} color={palette.primary} />
                  <Text style={[styles.sheetTitle, { color: palette.text }]} numberOfLines={1}>
                    {lesson.title}
                  </Text>
                </View>
                <Pressable
                  onPress={() => setExplainSheetOpen(false)}
                  accessibilityRole="button"
                  accessibilityLabel="Cerrar explicación"
                  style={[
                    styles.closeBtn,
                    { backgroundColor: palette.bg, borderColor: palette.border },
                  ]}
                >
                  <X size={18} color={palette.textMuted} />
                </Pressable>
              </View>

              <ScrollView
                style={styles.sheetScroll}
                contentContainerStyle={styles.sheetScrollContent}
                showsVerticalScrollIndicator={false}
              >
                <Text style={[styles.sheetKicker, { color: palette.primary }]}>
                  LA IDEA SIMPLE
                </Text>
                <Text style={[styles.sheetBody, { color: palette.text }]}>
                  {lesson.conceptAnalogy}
                </Text>

                {lesson.paraQue && (
                  <>
                    <Text style={[styles.sheetKicker, { color: '#D97706' }]}>
                      ¿PARA QUÉ SIRVE?
                    </Text>
                    <Text style={[styles.sheetBody, { color: palette.text }]}>
                      {lesson.paraQue}
                    </Text>
                  </>
                )}

                {lesson.ejemploComentado && lesson.ejemploComentado.lines.length > 0 && (
                  <View style={styles.sheetCodeBox}>
                    <Text style={styles.sheetCodeTitle}>
                      {lesson.ejemploComentado.title}
                    </Text>
                    {lesson.ejemploComentado.lines.map((ln, idx) => (
                      <View key={idx} style={styles.sheetCodeRow}>
                        <SyntaxHighlightedLine code={ln.code.replace(/^\d+\.\s*/, '')} />
                        <Text style={styles.sheetCodeExplain}>{ln.explanation}</Text>
                      </View>
                    ))}
                  </View>
                )}

                {lesson.dondeDejaDeParecerse && (
                  <View
                    style={[
                      styles.sheetNoteBox,
                      {
                        backgroundColor: palette.bg,
                        borderColor: palette.border,
                      },
                    ]}
                  >
                    <Text style={[styles.sheetKicker, { color: '#D97706' }]}>
                      OJO CON ESTO
                    </Text>
                    <Text style={[styles.sheetBody, { color: palette.text }]}>
                      {lesson.dondeDejaDeParecerse}
                    </Text>
                  </View>
                )}
              </ScrollView>

              <TactileButton
                label="VOLVER AL EJERCICIO"
                variant="primary"
                onPress={() => setExplainSheetOpen(false)}
              />
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 6,
  },
  closeBtn: {
    width: TOUCH_MIN - 4,
    height: TOUCH_MIN - 4,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  comboPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
  },
  comboText: { fontSize: 12, fontWeight: '800' },
  heartsPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    borderWidth: 1.5,
  },
  heartsPillText: { fontSize: 12.5, fontWeight: '900' },
  noHeartsBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 17, 38, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 22,
  },
  noHeartsCard: {
    width: '100%',
    borderRadius: 26,
    borderWidth: 1.5,
    padding: 20,
    alignItems: 'center',
    gap: 10,
  },
  noHeartsTitle: { fontSize: 20, fontWeight: '900', textAlign: 'center' },
  noHeartsSub: { fontSize: 13.5, lineHeight: 20, textAlign: 'center', fontWeight: '500' },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  metaText: { fontSize: 12, fontWeight: '700' },
  hintBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingVertical: 4 },
  hintBtnText: { fontSize: 12, fontWeight: '800' },
  scroll: { paddingHorizontal: 16, paddingBottom: 24, gap: 14 },
  byteRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  promptBubble: {
    flex: 1,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    padding: 12,
  },
  promptText: { fontSize: 14, fontWeight: '700', lineHeight: 20 },
  hintCard: {
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    padding: 10,
  },
  hintCardText: { fontSize: 13, fontWeight: '700', lineHeight: 18 },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1.5,
    gap: 10,
  },
  fbRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  fbText: { fontSize: 14, fontWeight: '800', flex: 1 },
  celebRoot: { padding: 18, justifyContent: 'space-between' },
  celebCenter: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 16,
  },
  badgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
  },
  badgePillText: { fontSize: 12, fontWeight: '800' },
  celebTitle: { fontSize: 24, fontWeight: '900', textAlign: 'center' },
  celebSub: { fontSize: 14, textAlign: 'center', lineHeight: 20, maxWidth: 320 },
  statsRow: { flexDirection: 'row', gap: 10, marginTop: 4 },
  statBox: {
    minWidth: 96,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    paddingVertical: 12,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  statVal: { fontSize: 18, fontWeight: '900' },
  statLbl: { fontSize: 11, fontWeight: '700', marginTop: 2 },
  summaryCard: {
    width: '100%',
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    padding: 14,
    gap: 6,
    marginTop: 6,
  },
  summaryTitle: { fontSize: 14, fontWeight: '800' },
  summaryItem: { fontSize: 13, lineHeight: 19, fontWeight: '600' },
  celebActions: { gap: 10, paddingTop: 8 },
  sheetBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 17, 38, 0.72)',
    justifyContent: 'flex-end',
  },
  sheetCard: {
    maxHeight: '84%',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderWidth: 1.5,
    padding: 18,
    gap: 12,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  sheetTitleRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sheetTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: '900',
  },
  sheetScroll: {
    flexGrow: 0,
  },
  sheetScrollContent: {
    gap: 10,
    paddingBottom: 10,
  },
  sheetKicker: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.5,
    marginTop: 4,
  },
  sheetBody: {
    fontSize: 14.5,
    lineHeight: 22,
    fontWeight: '500',
  },
  sheetCodeBox: {
    backgroundColor: '#16182E',
    borderRadius: 16,
    padding: 13,
    gap: 10,
    marginTop: 4,
  },
  sheetCodeTitle: {
    color: '#A5B4FC',
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sheetCodeRow: {
    gap: 3,
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#282C54',
  },
  sheetCodeExplain: {
    color: '#CBD5E1',
    fontSize: 12.5,
    lineHeight: 18,
    fontWeight: '500',
  },
  sheetNoteBox: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
    gap: 4,
  },
});
