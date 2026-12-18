import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  BookOpen,
  CheckCircle2,
  Download,
  Flag,
  Flame,
  Lightbulb,
  Loader2,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Terminal,
  X,
  XCircle,
} from 'lucide-react';
import { runCode } from '@/core/runners';
import type { Exercise, Lesson } from './schema';
import {
  validateExercise,
  type ExerciseSubmission,
  type ValidationResult,
} from './validator';
import { InlineCodeText } from './components/InlineCodeText';
import { TapFillExerciseView } from './components/TapFillExerciseView';
import { MultipleChoiceExerciseView } from './components/MultipleChoiceExerciseView';
import { ReorderExerciseView } from './components/ReorderExerciseView';
import { PredictOutputExerciseView } from './components/PredictOutputExerciseView';
import { FindBugExerciseView } from './components/FindBugExerciseView';
import { TypeCodeExerciseView } from './components/TypeCodeExerciseView';
import { MatchPairsExerciseView } from './components/MatchPairsExerciseView';
import { MiniProjectExerciseView } from './components/MiniProjectExerciseView';
import { LessonSummary, type LessonSummaryStats } from './LessonSummary';
import { useProgressStore } from '@/core/store/useProgressStore';
import { downloadReportsJsonFile, useReportStore } from '@/core/store/useReportStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { Button } from '@/shared/components/Button';
import { HeartsIndicator } from '@/shared/components/HeartsIndicator';
import { Mascot } from '@/shared/components/Mascot';
import { Modal } from '@/shared/components/Modal';
import { ProgressBar } from '@/shared/components/ProgressBar';
import { useToastStore } from '@/shared/components/useToastStore';
import { soundEngine } from '@/shared/audio/soundEngine';
import { byteAudio } from '@/shared/byte/byteAudio';
import { haptics } from '@/shared/haptics/haptics';

interface LessonPlayerProps {
  lesson: Lesson;
  isPracticeMode?: boolean;
  onExit: () => void;
}

function getInitialBlankCount(exercise: Exercise): number {
  if (exercise.type !== 'tap_fill') return 0;
  return exercise.codeTemplate.split('___').length - 1;
}

export function LessonPlayer({
  lesson,
  isPracticeMode: initialPracticeMode = false,
  onExit,
}: LessonPlayerProps) {
  const [practiceMode, setPracticeMode] = useState(initialPracticeMode);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [validation, setValidation] = useState<ValidationResult | null>(null);
  const [hintLevel, setHintLevel] = useState(0);
  const [combo, setCombo] = useState(0);
  const [comboBonusXp, setComboBonusXp] = useState(0);
  const [correctFirstTryCount, setCorrectFirstTryCount] = useState(0);
  const [hadMistakeOnCurrent, setHadMistakeOnCurrent] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [showOutOfHearts, setShowOutOfHearts] = useState(false);
  const [summaryStats, setSummaryStats] = useState<LessonSummaryStats | null>(null);
  const [isRunningCode, setIsRunningCode] = useState(false);
  const [runnerStatusMsg, setRunnerStatusMsg] = useState<string | null>(null);
  const [useAltAnalogy, setUseAltAnalogy] = useState(false);
  const [showCommentedExample, setShowCommentedExample] = useState(true);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportText, setReportText] = useState('');
  const [idlePeekHint, setIdlePeekHint] = useState(false);

  const addReport = useReportStore((s) => s.addReport);
  const savedReportsCount = useReportStore((s) => s.reports.length);
  const pushToast = useToastStore((s) => s.push);

  const startedAtRef = useRef(Date.now());

  const heartsEnabled = useSettingsStore((s) => s.heartsEnabled);
  const bytePresence = useSettingsStore((s) => s.bytePresence);
  const hearts = useProgressStore((s) => s.hearts);
  const maxHearts = useProgressStore((s) => s.maxHearts);
  const consumeHeart = useProgressStore((s) => s.consumeHeart);
  const refillHearts = useProgressStore((s) => s.refillHearts);
  const recordExerciseMistake = useProgressStore((s) => s.recordExerciseMistake);
  const recordReviewSuccess = useProgressStore((s) => s.recordReviewSuccess);
  const recordLessonCompleted = useProgressStore((s) => s.recordLessonCompleted);

  const exercise = lesson.exercises[currentIndex];
  const usesHearts = heartsEnabled && !practiceMode;

  // Per-exercise interactive states
  const [filledBlanks, setFilledBlanks] = useState<(string | null)[]>(() =>
    Array(getInitialBlankCount(exercise)).fill(null)
  );
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [reorderItems, setReorderItems] = useState<string[]>(() =>
    exercise.type === 'reorder' ? [...exercise.items] : []
  );
  const [selectedOutput, setSelectedOutput] = useState<string | null>(null);
  const [selectedBugLine, setSelectedBugLine] = useState<number | null>(null);
  const [typedCode, setTypedCode] = useState<string>(() =>
    exercise.type === 'type_code' || exercise.type === 'mini_project'
      ? exercise.starterCode
      : ''
  );
  const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>({});
  const [projectChecklist, setProjectChecklist] = useState<number[]>([]);

  // Reset per-exercise state whenever currentIndex changes
  useEffect(() => {
    const ex = lesson.exercises[currentIndex];
    setStatus('idle');
    setValidation(null);
    setHintLevel(0);
    setHadMistakeOnCurrent(false);
    setFilledBlanks(Array(getInitialBlankCount(ex)).fill(null));
    setSelectedChoice(null);
    setReorderItems(ex.type === 'reorder' ? [...ex.items] : []);
    setSelectedOutput(null);
    setSelectedBugLine(null);
    setTypedCode(
      ex.type === 'type_code' || ex.type === 'mini_project' ? ex.starterCode : ''
    );
    setMatchedPairs({});
    setProjectChecklist([]);
    setIdlePeekHint(false);
  }, [currentIndex, lesson.exercises]);

  // After 15s without answering, Byte peeks out offering a friendly hint
  useEffect(() => {
    if (status !== 'idle' || hintLevel > 0 || bytePresence === 'summary_only') {
      setIdlePeekHint(false);
      return;
    }
    const id = window.setTimeout(() => {
      setIdlePeekHint(true);
    }, 15_000);
    return () => window.clearTimeout(id);
  }, [currentIndex, status, hintLevel, bytePresence]);

  const canCheck = useMemo(() => {
    switch (exercise.type) {
      case 'tap_fill':
        return filledBlanks.every((slot) => slot !== null);
      case 'multiple_choice':
        return selectedChoice !== null;
      case 'reorder':
        return reorderItems.length > 0;
      case 'predict_output':
        return selectedOutput !== null;
      case 'find_bug':
        return selectedBugLine !== null;
      case 'type_code':
        return typedCode.trim().length > 0;
      case 'match_pairs':
        return Object.keys(matchedPairs).length === exercise.pairs.length;
      case 'mini_project':
        return typedCode.trim().length > 0;
    }
  }, [
    exercise,
    filledBlanks,
    selectedChoice,
    reorderItems,
    selectedOutput,
    selectedBugLine,
    typedCode,
    matchedPairs,
  ]);

  const buildSubmission = (): ExerciseSubmission => {
    switch (exercise.type) {
      case 'tap_fill':
        return {
          type: 'tap_fill',
          filled: filledBlanks.map((v) => v ?? ''),
        };
      case 'multiple_choice':
        return {
          type: 'multiple_choice',
          selectedOptionId: selectedChoice ?? '',
        };
      case 'reorder':
        return { type: 'reorder', order: reorderItems };
      case 'predict_output':
        return { type: 'predict_output', selectedOutput: selectedOutput ?? '' };
      case 'find_bug':
        return { type: 'find_bug', selectedLineIndex: selectedBugLine ?? -1 };
      case 'type_code':
        return { type: 'type_code', code: typedCode };
      case 'match_pairs':
        return { type: 'match_pairs', matchedPairs };
      case 'mini_project':
        return {
          type: 'mini_project',
          code: typedCode,
          checkedItems: projectChecklist,
        };
    }
  };

  const triggerMiniConfetti = () => {
    try {
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (!reduced) {
        confetti({
          particleCount: 24,
          spread: 50,
          origin: { y: 0.78 },
          colors: ['#0D9488', '#2563EB', '#F97316'],
        });
      }
    } catch {
      // Ignore canvas error in headless tests
    }
  };

  const handleCheck = async () => {
    if (!canCheck || status !== 'idle' || isRunningCode) return;

    let result: ValidationResult;

    if (exercise.type === 'type_code' || exercise.type === 'mini_project') {
      setIsRunningCode(true);
      setRunnerStatusMsg('Ejecutando código...');
      try {
        const runRes = await runCode({
          language: exercise.language,
          code: typedCode,
          tests: exercise.tests,
          onStatusChange: (_st, msg) => {
            if (msg) setRunnerStatusMsg(msg);
          },
        });

        if (runRes.stderr && !runRes.ok) {
          result = {
            isCorrect: false,
            message: runRes.friendlyError ?? exercise.feedbackWrong,
            output: runRes.stdout,
            passedTests: runRes.testResults?.map((t) => ({
              id: t.id,
              description: t.description,
              passed: t.passed,
            })),
          };
        } else {
          const submission: ExerciseSubmission =
            exercise.type === 'type_code'
              ? { type: 'type_code', code: typedCode, runnerStdout: runRes.stdout }
              : {
                  type: 'mini_project',
                  code: typedCode,
                  checkedItems: projectChecklist,
                  runnerStdout: runRes.stdout,
                };
          result = validateExercise(exercise, submission);
        }
      } finally {
        setIsRunningCode(false);
        setRunnerStatusMsg(null);
      }
    } else {
      result = validateExercise(exercise, buildSubmission());
    }

    setValidation(result);

    if (result.isCorrect) {
      setStatus('correct');
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      if (nextCombo >= 2) {
        setComboBonusXp((prev) => prev + 5);
        soundEngine.streak();
      } else {
        soundEngine.correct();
      }
      if (!hadMistakeOnCurrent) {
        setCorrectFirstTryCount((prev) => prev + 1);
      }
      if (practiceMode) {
        recordReviewSuccess(exercise.id);
      }
      haptics.success();
      triggerMiniConfetti();
    } else {
      setStatus('wrong');
      setCombo(0);
      setHadMistakeOnCurrent(true);
      setShakeKey((k) => k + 1);
      soundEngine.wrong();
      haptics.error();
      recordExerciseMistake({
        exerciseId: exercise.id,
        lessonId: lesson.id,
        courseId: lesson.courseId,
      });

      if (usesHearts) {
        const nextHearts = Math.max(0, hearts - 1);
        consumeHeart();
        if (nextHearts === 0) {
          setShowOutOfHearts(true);
        }
      }
    }
  };

  const handleTryAgain = () => {
    setStatus('idle');
    setValidation(null);
  };

  const handleAdvance = () => {
    const isLast = currentIndex >= lesson.exercises.length - 1;
    if (!isLast) {
      setCurrentIndex((i) => i + 1);
      return;
    }

    const totalExercises = lesson.exercises.length;
    const accuracy = Math.round((correctFirstTryCount / Math.max(1, totalExercises)) * 100);
    const totalXp = lesson.xpReward + comboBonusXp;
    const elapsedSeconds = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));

    const prevXp = useProgressStore.getState().xp;
    const prevLevel = Math.floor(prevXp / 100) + 1;

    recordLessonCompleted({
      lessonId: lesson.id,
      earnedXp: totalXp,
      accuracy,
    });
    soundEngine.lessonComplete();

    const updatedState = useProgressStore.getState();
    const newLevel = Math.floor(updatedState.xp / 100) + 1;

    setSummaryStats({
      lessonTitle: lesson.title,
      earnedXp: totalXp,
      comboBonusXp,
      accuracy,
      elapsedSeconds,
      streakDays: updatedState.streakDays,
      isPracticeMode: practiceMode,
      leveledUpTo: newLevel > prevLevel ? newLevel : undefined,
      learnedPoints: lesson.resumen?.learnedPoints,
      nextLessonTeaser: lesson.resumen?.nextLessonTeaser,
    });
  };

  // Desktop keyboard shortcuts: 1-4 select option, Enter check/continue, Esc exit confirm
  useEffect(() => {
    if (summaryStats || showReportModal || showOutOfHearts) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable ||
        Boolean(target?.closest('.cm-editor, .monaco-editor'));

      if (e.key === 'Escape') {
        if (showExitConfirm) {
          setShowExitConfirm(false);
        } else {
          setShowExitConfirm(true);
        }
        return;
      }
      if (isEditable || showExitConfirm) return;

      if (status === 'idle' && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (exercise.type === 'multiple_choice' && exercise.options[idx]) {
          e.preventDefault();
          setSelectedChoice(exercise.options[idx].id);
        } else if (exercise.type === 'predict_output' && exercise.options[idx]) {
          e.preventDefault();
          setSelectedOutput(exercise.options[idx]);
        }
        return;
      }

      if (e.key === 'Enter') {
        if (status === 'idle' && canCheck && !isRunningCode) {
          e.preventDefault();
          void handleCheck();
        } else if (status === 'correct') {
          e.preventDefault();
          handleAdvance();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (summaryStats) {
    return <LessonSummary stats={summaryStats} onFinish={onExit} />;
  }

  const progressPct =
    ((currentIndex + (status === 'correct' ? 1 : 0)) / lesson.exercises.length) * 100;
  const activeAnalogyText =
    exercise.analogy ??
    (currentIndex === 0
      ? useAltAnalogy && lesson.analogiaAlternativa
        ? lesson.analogiaAlternativa
        : lesson.conceptAnalogy
      : undefined);

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Top Bar: Close + Progress + Hearts / Practice Badge (solid, no glassmorphism) */}
      <header className="sticky top-0 z-20 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-2xl mx-auto px-4 h-16 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowExitConfirm(true)}
            aria-label="Salir de la lección"
            className="p-2 rounded-full text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="flex-1">
            <ProgressBar
              value={progressPct}
              label={`Ejercicio ${currentIndex + 1} de ${lesson.exercises.length}`}
              colorVar={
                status === 'correct'
                  ? 'var(--semantic-success)'
                  : 'var(--brand-secondary)'
              }
            />
          </div>

          {practiceMode ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--semantic-success-soft)] text-[var(--semantic-success)] text-xs font-extrabold shrink-0">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sin vidas</span>
            </span>
          ) : (
            <HeartsIndicator
              hearts={hearts}
              maxHearts={maxHearts}
              unlimited={!heartsEnabled}
              compact
            />
          )}
        </div>
      </header>

      {/* Main Exercise Area */}
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 pt-5 pb-44">
        <AnimatePresence mode="wait">
        <motion.div
          key={`${exercise.id}-${shakeKey}`}
          initial={{ opacity: 0, x: 18 }}
          animate={
            shakeKey > 0 && status === 'wrong'
              ? { opacity: 1, x: [0, -10, 10, -7, 7, -3, 3, 0] }
              : { opacity: 1, x: 0 }
          }
          exit={{ opacity: 0, x: -18 }}
          transition={{ duration: shakeKey > 0 && status === 'wrong' ? 0.38 : 0.2 }}
          className="space-y-5"
        >
          {/* Meta row: step counter + report button + in-lesson combo pill */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
              Ejercicio {currentIndex + 1} de {lesson.exercises.length}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.tap();
                  setShowReportModal(true);
                }}
                aria-label="Reportar problema en este ejercicio"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] transition-colors cursor-pointer min-h-[36px]"
              >
                <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reportar</span>
              </button>

              <AnimatePresence>
                {combo >= 2 && (
                  <motion.span
                    key={combo}
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.7, opacity: 0 }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--accent-streak-soft)] text-[var(--accent-streak)] text-xs font-extrabold"
                  >
                    <Flame className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    <span>Racha x{combo}</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Everyday Hook + Analogy Callout + "Explícamelo de otra forma" */}
          {activeAnalogyText && (
            <div className="p-4 rounded-[var(--radius-lg)] bg-[var(--bg-surface-elevated)] border-2 border-[var(--brand-secondary)]/25 border-l-4 border-l-[var(--brand-secondary)] shadow-[var(--shadow-sm)] space-y-2.5">
              {currentIndex === 0 && lesson.gancho && (
                <p className="text-xs font-extrabold text-[var(--brand-secondary)] leading-snug">
                  <InlineCodeText text={lesson.gancho} />
                </p>
              )}
              <div className="flex items-start gap-3">
                {bytePresence !== 'summary_only' && (
                  <Mascot
                    mood={
                      status === 'correct'
                        ? combo >= 3
                          ? 'acierto_combo'
                          : 'acierto'
                        : status === 'wrong'
                        ? hadMistakeOnCurrent
                          ? 'error_repetido'
                          : 'error'
                        : idlePeekHint
                        ? 'asomarse_pista'
                        : hintLevel > 0
                        ? 'cartel_pista'
                        : exercise.type === 'find_bug' || exercise.type === 'predict_output'
                        ? 'leyendo_lupa'
                        : exercise.type === 'tap_fill' || exercise.type === 'reorder'
                        ? 'senalando'
                        : 'neutral'
                    }
                    size={bytePresence === 'discreet' ? 42 : 56}
                    followCursor
                  />
                )}
                <div className="flex-1 space-y-2">
                  <p className="text-xs sm:text-sm font-bold text-[var(--text-primary)] leading-relaxed">
                    <InlineCodeText text={activeAnalogyText} />
                  </p>
                  {currentIndex === 0 && lesson.analogiaAlternativa && (
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.tap();
                        setUseAltAnalogy((v) => !v);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--brand-primary)] hover:underline cursor-pointer min-h-[44px]"
                    >
                      <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {useAltAnalogy
                          ? 'Volver a la primera explicación'
                          : 'Explícamelo de otra forma'}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Commented Line-by-Line Worked Example (shown on first exercise or toggleable) */}
          {currentIndex === 0 && lesson.ejemploComentado && (
            <div className="rounded-[18px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden shadow-[var(--shadow-sm)]">
              <button
                type="button"
                onClick={() => setShowCommentedExample((v) => !v)}
                className="w-full px-4 py-2.5 bg-[var(--bg-surface-muted)] flex items-center justify-between text-xs font-extrabold text-[var(--text-primary)] cursor-pointer min-h-[44px]"
              >
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[var(--brand-primary)]" aria-hidden="true" />
                  <span>Ejemplo explicado: {lesson.ejemploComentado.title}</span>
                </span>
                <span className="text-[var(--text-muted)]">
                  {showCommentedExample ? 'Ocultar' : 'Ver'}
                </span>
              </button>
              {showCommentedExample && (
                <div className="p-3.5 space-y-2 bg-[var(--bg-code)] text-[var(--text-code)]">
                  {lesson.ejemploComentado.lines.map((line, i) => (
                    <div
                      key={i}
                      className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 text-xs sm:text-sm"
                    >
                      <code className="font-mono font-bold text-sky-300 shrink-0">
                        {line.code}
                      </code>
                      <span className="text-slate-300">
                        <InlineCodeText text={line.explanation} />
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Prompt with highlighted inline code */}
          <h1 className="text-lg sm:text-xl font-extrabold leading-snug tracking-tight">
            <InlineCodeText text={exercise.prompt} />
          </h1>

          {/* Exercise Type Renderer */}
          {exercise.type === 'tap_fill' && (
            <TapFillExerciseView
              exercise={exercise}
              filled={filledBlanks}
              onChangeFilled={setFilledBlanks}
              disabled={status !== 'idle'}
              status={status}
            />
          )}

          {exercise.type === 'multiple_choice' && (
            <MultipleChoiceExerciseView
              exercise={exercise}
              selectedOptionId={selectedChoice}
              onSelect={setSelectedChoice}
              disabled={status !== 'idle'}
              status={status}
            />
          )}

          {exercise.type === 'reorder' && (
            <ReorderExerciseView
              exercise={exercise}
              order={reorderItems}
              onChangeOrder={setReorderItems}
              disabled={status !== 'idle'}
            />
          )}

          {exercise.type === 'predict_output' && (
            <PredictOutputExerciseView
              exercise={exercise}
              selectedOutput={selectedOutput}
              onSelect={setSelectedOutput}
              disabled={status !== 'idle'}
              status={status}
            />
          )}

          {exercise.type === 'find_bug' && (
            <FindBugExerciseView
              exercise={exercise}
              selectedLineIndex={selectedBugLine}
              onSelectLine={setSelectedBugLine}
              disabled={status !== 'idle'}
              status={status}
            />
          )}

          {exercise.type === 'type_code' && (
            <TypeCodeExerciseView
              exercise={exercise}
              code={typedCode}
              onChangeCode={setTypedCode}
              disabled={status !== 'idle'}
              passedTests={validation?.passedTests}
            />
          )}

          {exercise.type === 'match_pairs' && (
            <MatchPairsExerciseView
              exercise={exercise}
              matchedPairs={matchedPairs}
              onChangeMatched={setMatchedPairs}
              disabled={status !== 'idle'}
            />
          )}

          {exercise.type === 'mini_project' && (
            <MiniProjectExerciseView
              exercise={exercise}
              code={typedCode}
              onChangeCode={setTypedCode}
              checkedItems={projectChecklist}
              onToggleCheck={(idx) =>
                setProjectChecklist((prev) =>
                  prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
                )
              }
              disabled={status !== 'idle'}
            />
          )}

          {/* Output Panel: animates into view when checking */}
          <AnimatePresence>
            {validation?.output && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                className="rounded-[18px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] overflow-hidden"
              >
                <div className="px-4 py-2 bg-[var(--bg-surface-muted)] border-b border-[var(--border-subtle)] flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
                  <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Salida</span>
                </div>
                <pre className="p-4 text-sm font-mono text-[var(--text-primary)] whitespace-pre-wrap min-h-[44px]">
                  {validation.output}
                </pre>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Progressive Hints powered by Byte (with 15s idle peek) */}
          {exercise.hints.length > 0 && status !== 'correct' && (
            <div className="space-y-2 pt-1">
              {hintLevel < exercise.hints.length && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.tap();
                    byteAudio.playForPose('cartel_pista');
                    setIdlePeekHint(false);
                    setHintLevel((lvl) => Math.min(exercise.hints.length, lvl + 1));
                  }}
                  className={[
                    'inline-flex items-center gap-2.5 px-3.5 py-2 min-h-[48px] rounded-[var(--radius-md)] border-2 text-xs font-extrabold transition-all cursor-pointer',
                    idlePeekHint
                      ? 'bg-[var(--accent-xp-soft)] border-[var(--accent-streak)] text-[var(--accent-streak-text)] shadow-[var(--shadow-sm)]'
                      : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--brand-secondary)]',
                  ].join(' ')}
                >
                  {bytePresence !== 'summary_only' ? (
                    <Mascot
                      mood={idlePeekHint ? 'asomarse_pista' : 'cartel_pista'}
                      size={32}
                      interactive={false}
                    />
                  ) : (
                    <Lightbulb className="w-4 h-4 text-[var(--accent-streak)]" aria-hidden="true" />
                  )}
                  <span>
                    {idlePeekHint
                      ? '¿Necesitas una pista? Toca a Byte'
                      : hintLevel === 0
                      ? 'Pedir pista a Byte (1/3)'
                      : `Otra pista de Byte (${hintLevel + 1}/${exercise.hints.length})`}
                  </span>
                </button>
              )}

              {hintLevel > 0 && (
                <div className="space-y-2">
                  {exercise.hints.slice(0, hintLevel).map((hint, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-[var(--radius-md)] bg-[var(--semantic-warning-soft)] border border-[var(--semantic-warning)]/30 text-xs sm:text-sm font-bold text-[var(--text-primary)]"
                    >
                      <span className="text-[var(--semantic-warning)] mr-1.5">
                        Pista {idx + 1}:
                      </span>
                      <InlineCodeText text={hint} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </motion.div>
        </AnimatePresence>
      </main>

      {/* Fixed Bottom Action / Animated Feedback Sheet */}
      <div className="fixed bottom-0 inset-x-0 z-30">
        <AnimatePresence mode="wait">
          {status === 'idle' ? (
            <motion.div
              key="action-bar"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] px-4 py-3.5"
            >
              <div className="max-w-2xl mx-auto">
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  disabled={!canCheck || isRunningCode}
                  onClick={() => {
                    void handleCheck();
                  }}
                >
                  {isRunningCode ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                      <span>{runnerStatusMsg ?? 'Preparando entorno...'}</span>
                    </>
                  ) : (
                    'Comprobar'
                  )}
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={`feedback-${status}`}
              initial={{ y: 90, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 90, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              role="status"
              aria-live="assertive"
              className={[
                'border-t-2 px-4 py-4 shadow-[var(--shadow-lg)]',
                status === 'correct'
                  ? 'bg-[var(--semantic-success-soft)] border-[var(--semantic-success)]'
                  : 'bg-[var(--semantic-danger-soft)] border-[var(--semantic-danger)]',
              ].join(' ')}
            >
              <div className="max-w-2xl mx-auto space-y-3.5">
                <div className="flex items-start gap-3">
                  <Mascot
                    mood={
                      status === 'correct'
                        ? combo >= 3
                          ? 'acierto_grande'
                          : 'acierto'
                        : usesHearts
                        ? 'pierde_corazon'
                        : 'error'
                    }
                    size={46}
                  />
                  {status === 'correct' ? (
                    <CheckCircle2
                      className="w-5 h-5 text-[var(--semantic-success)] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      className="w-5 h-5 text-[var(--semantic-danger)] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                  )}
                  <div className="space-y-0.5 flex-1">
                    <div className="flex items-center gap-2">
                      <p
                        className={[
                          'text-base font-extrabold',
                          status === 'correct'
                            ? 'text-[var(--semantic-success)]'
                            : 'text-[var(--semantic-danger)]',
                        ].join(' ')}
                      >
                        {status === 'correct' ? '¡Correcto!' : 'Casi lo tienes'}
                      </p>
                      {status === 'correct' && (
                        <motion.span
                          initial={{ y: 8, opacity: 0, scale: 0.8 }}
                          animate={{ y: 0, opacity: 1, scale: 1 }}
                          transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                          className="px-2 py-0.5 rounded-full bg-[var(--accent-xp-soft)] text-[var(--accent-xp)] text-xs font-extrabold"
                        >
                          +{exercise.xp} XP
                        </motion.span>
                      )}
                    </div>
                    <p className="text-sm font-bold text-[var(--text-primary)] leading-snug">
                      <InlineCodeText text={validation?.message ?? ''} />
                    </p>
                  </div>
                </div>

                {status === 'correct' ? (
                  <Button variant="success" size="lg" fullWidth onClick={handleAdvance}>
                    {currentIndex >= lesson.exercises.length - 1
                      ? 'Ver resumen'
                      : 'Continuar'}
                  </Button>
                ) : (
                  <div className="flex gap-3">
                    <Button
                      variant="secondary"
                      size="lg"
                      className="flex-1"
                      onClick={handleAdvance}
                    >
                      Saltar
                    </Button>
                    <Button
                      variant="danger"
                      size="lg"
                      className="flex-[1.5]"
                      onClick={handleTryAgain}
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>Intentar de nuevo</span>
                    </Button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Report Problem Modal */}
      <Modal
        open={showReportModal}
        onClose={() => setShowReportModal(false)}
        title="Reportar un problema"
      >
        <div className="space-y-4">
          <div className="rounded-xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] px-3.5 py-2.5 text-xs space-y-0.5">
            <p className="font-extrabold text-[var(--text-primary)]">{lesson.title}</p>
            <p className="text-[var(--text-muted)]">
              Lección `{lesson.id}` · Ejercicio {currentIndex + 1} (`{exercise.id}`)
            </p>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-extrabold text-[var(--text-secondary)]">
              ¿Qué estuvo confuso o falló?
            </span>
            <textarea
              value={reportText}
              onChange={(e) => setReportText(e.target.value)}
              rows={3}
              placeholder="Ejemplo: No entendí la pista, faltó una coma o la respuesta correcta no quedó clara..."
              className="w-full rounded-xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] p-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--brand-primary)]"
            />
          </label>

          <div className="flex flex-col gap-2">
            <Button
              variant="primary"
              fullWidth
              disabled={reportText.trim().length < 3}
              onClick={() => {
                addReport({
                  lessonId: lesson.id,
                  lessonTitle: lesson.title,
                  exerciseId: exercise.id,
                  exerciseIndex: currentIndex + 1,
                  message: reportText,
                });
                setReportText('');
                setShowReportModal(false);
                pushToast('Reporte guardado localmente. Puedes exportarlo en JSON.', 'success');
              }}
            >
              Guardar reporte
            </Button>

            {savedReportsCount > 0 && (
              <Button
                variant="secondary"
                fullWidth
                onClick={() => {
                  downloadReportsJsonFile();
                  pushToast('Archivo JSON de reportes descargado.', 'info');
                }}
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Exportar {savedReportsCount} reportes (JSON)</span>
              </Button>
            )}
          </div>
        </div>
      </Modal>

      {/* Exit Confirmation Modal */}
      <Modal
        open={showExitConfirm}
        onClose={() => setShowExitConfirm(false)}
        title="¿Salir de esta lección?"
      >
        <div className="space-y-4">
          <p className="text-sm text-[var(--text-secondary)]">
            Si sales ahora perderás el progreso de esta sesión. Puedes retomarla cuando quieras.
          </p>
          <div className="flex gap-3">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => setShowExitConfirm(false)}
            >
              Seguir aquí
            </Button>
            <Button variant="danger" className="flex-1" onClick={onExit}>
              Salir
            </Button>
          </div>
        </div>
      </Modal>

      {/* Out of Hearts Modal */}
      <Modal
        open={showOutOfHearts}
        onClose={() => setShowOutOfHearts(false)}
        title="Te quedaste sin corazones"
      >
        <div className="space-y-4 text-center">
          <Mascot mood="pierde_corazon" size={72} className="mx-auto" />
          <p className="text-sm text-[var(--text-secondary)]">
            Equivocarse es parte de aprender. Puedes recargar tus corazones o continuar esta sesión en modo práctica sin perder vidas.
          </p>
          <div className="flex flex-col gap-2.5">
            <Button
              variant="primary"
              fullWidth
              onClick={() => {
                setPracticeMode(true);
                setShowOutOfHearts(false);
                handleTryAgain();
              }}
            >
              Seguir en modo práctica (sin vidas)
            </Button>
            <Button
              variant="secondary"
              fullWidth
              onClick={() => {
                refillHearts();
                setShowOutOfHearts(false);
                handleTryAgain();
              }}
            >
              Recargar corazones y continuar
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
