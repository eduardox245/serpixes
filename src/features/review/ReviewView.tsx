import { Suspense, lazy, useMemo, useState } from 'react';
import { BookOpen, Layers, Play, ShieldCheck } from 'lucide-react';
import { COURSES, getAllLessons } from '@content/catalog';
import type { Lesson } from '@/features/exercises/schema';
import { useProgressStore } from '@/core/store/useProgressStore';
import { Button } from '@/shared/components/Button';
import { Mascot } from '@/shared/components/Mascot';
import { Tabs } from '@/shared/components/Tabs';

const ByteCompanionView = lazy(() =>
  import('@/features/byte-companion/ByteCompanionView').then((m) => ({
    default: m.ByteCompanionView,
  }))
);
const GlossaryView = lazy(() =>
  import('@/features/glossary/GlossaryView').then((m) => ({
    default: m.GlossaryView,
  }))
);
const SandboxView = lazy(() =>
  import('@/features/sandbox/SandboxView').then((m) => ({ default: m.SandboxView }))
);

function SubTabSkeleton() {
  return (
    <div className="space-y-3 animate-pulse" role="status" aria-label="Cargando sección">
      <div className="h-24 rounded-[20px] bg-[var(--bg-surface-muted)]" />
      <div className="h-32 rounded-[20px] bg-[var(--bg-surface-muted)]" />
    </div>
  );
}

type PracticeSubTab = 'review' | 'byte' | 'glossary' | 'sandbox';

interface ReviewViewProps {
  onStartLesson?: (lesson: Lesson, isPracticeMode?: boolean) => void;
}

export function ReviewView({ onStartLesson }: ReviewViewProps = {}) {
  const [subTab, setSubTab] = useState<PracticeSubTab>('review');
  const reviewQueue = useProgressStore((s) => s.reviewQueue);

  const { dueCount, totalQueued, mistakeLesson, topicDecks } = useMemo(() => {
    const items = Object.values(reviewQueue);
    const nowMs = Date.now();
    const due = items.filter((item) => new Date(item.nextReviewAt).getTime() <= nowMs);
    const allLessons = getAllLessons();

    const mistakeIds = new Set(items.map((i) => i.exerciseId));
    const mistakenExercises = allLessons
      .flatMap((l) => l.exercises)
      .filter((ex) => mistakeIds.has(ex.id));

    const generatedMistakeLesson: Lesson | undefined =
      mistakenExercises.length > 0
        ? {
            id: 'practice-review-session',
            courseId: 'fundamentos',
            unitId: 'practice',
            order: 1,
            title: 'Repaso de errores',
            subtitle: 'Vuelve a intentar los ejercicios donde fallaste, sin perder corazones.',
            conceptAnalogy:
              'Repasar tus errores es la forma más rápida de fijar un concepto en memoria.',
            estimatedMinutes: 3,
            xpReward: 20,
            isMiniProject: false,
            exercises: mistakenExercises.slice(0, 8),
          }
        : undefined;

    // Topic-based practice decks built from available lessons
    const decks = COURSES.filter((c) => c.units.length > 0).flatMap((course) =>
      course.units.map((unit) => {
        const exercises = unit.lessons.flatMap((l) => l.exercises).slice(0, 6);
        const lesson: Lesson = {
          id: `topic-practice-${unit.id}`,
          courseId: course.id,
          unitId: unit.id,
          order: 1,
          title: `Práctica: ${unit.title}`,
          subtitle: unit.description,
          conceptAnalogy: `Repasa los conceptos clave de ${course.shortTitle} sin perder corazones.`,
          estimatedMinutes: 4,
          xpReward: 20,
          isMiniProject: false,
          exercises,
        };
        return {
          id: unit.id,
          courseTitle: course.shortTitle,
          title: unit.title,
          description: unit.description,
          accentHex: unit.accentHex,
          exerciseCount: exercises.length,
          lesson,
        };
      })
    );

    return {
      dueCount: due.length,
      totalQueued: items.length,
      mistakeLesson: generatedMistakeLesson,
      topicDecks: decks,
    };
  }, [reviewQueue]);

  return (
    <div className="space-y-8">
      {/* Minimalist Header */}
      <header className="space-y-4">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Práctica
            </h1>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              Repasa sin perder vidas, consulta el glosario o prueba código libre.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--trail-progress)]">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            Sin perder vidas
          </span>
        </div>

        <Tabs
          ariaLabel="Modo de práctica"
          layoutGroupId="practice-tabs"
          value={subTab}
          onChange={setSubTab}
          options={[
            { id: 'review', label: 'Repaso', badge: dueCount },
            { id: 'glossary', label: 'Glosario' },
            { id: 'sandbox', label: 'Laboratorio' },
            { id: 'byte', label: 'Byte' },
          ]}
        />
      </header>

      {subTab === 'byte' ? (
        <Suspense fallback={<SubTabSkeleton />}>
          <ByteCompanionView />
        </Suspense>
      ) : subTab === 'glossary' ? (
        <Suspense fallback={<SubTabSkeleton />}>
          <GlossaryView />
        </Suspense>
      ) : subTab === 'review' ? (
        <div className="space-y-8">
          {/* Single Primary Action: Repasar tus errores */}
          <section className="rounded-[24px] bg-[var(--bg-surface)] p-6 sm:p-8 flex flex-col items-center text-center space-y-5">
            <Mascot
              mood={totalQueued > 0 ? 'encouraging' : 'happy'}
              size={96}
            />

            <div className="space-y-1.5 max-w-md">
              <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
                {totalQueued > 0
                  ? `Tienes ${totalQueued} ${totalQueued === 1 ? 'error' : 'errores'} por repasar`
                  : 'Todo al día por hoy'}
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {totalQueued > 0
                  ? 'Refuerza los ejercicios donde te equivocaste recientemente. En práctica nunca pierdes vidas.'
                  : 'No tienes errores pendientes. Cuando falles un ejercicio en una lección aparecerá aquí automáticamente.'}
              </p>
            </div>

            {mistakeLesson ? (
              <Button
                variant="primary"
                size="lg"
                onClick={() => onStartLesson?.(mistakeLesson, true)}
                className="w-full sm:w-auto min-w-[240px]"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Repasar tus errores</span>
              </Button>
            ) : (
              topicDecks[0] && (
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => onStartLesson?.(topicDecks[0].lesson, true)}
                  className="w-full sm:w-auto min-w-[240px]"
                >
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span>Práctica rápida</span>
                </Button>
              )
            )}
          </section>

          {/* Short, clean topic list */}
          <section aria-labelledby="practice-topics-heading" className="space-y-3">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[var(--text-secondary)]" aria-hidden="true" />
              <h2
                id="practice-topics-heading"
                className="text-sm font-extrabold uppercase tracking-wider text-[var(--text-secondary)]"
              >
                Práctica por tema
              </h2>
            </div>

            <div className="rounded-[20px] bg-[var(--bg-surface)] divide-y divide-[var(--border-subtle)] overflow-hidden">
              {topicDecks.map((deck) => (
                <div
                  key={deck.id}
                  className="p-4 sm:px-5 flex items-center justify-between gap-4 hover:bg-[var(--bg-surface-muted)]/60 transition-colors"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-secondary)]">
                      <BookOpen className="w-3.5 h-3.5 shrink-0 text-[var(--trail-progress)]" aria-hidden="true" />
                      <span>{deck.courseTitle}</span>
                      <span aria-hidden="true">·</span>
                      <span>{deck.exerciseCount} ejercicios</span>
                    </div>
                    <h3 className="text-base font-extrabold text-[var(--text-primary)] leading-snug">
                      {deck.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onStartLesson?.(deck.lesson, true)}
                    className="shrink-0 inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-[14px] bg-[var(--bg-surface-muted)] hover:bg-[var(--trail-empty)] text-[var(--text-primary)] text-sm font-extrabold transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    <span>Practicar</span>
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : (
        <Suspense fallback={<SubTabSkeleton />}>
          <SandboxView />
        </Suspense>
      )}
    </div>
  );
}
