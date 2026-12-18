import { useMemo, useState } from 'react';
import { BookOpen, Layers, Play, ShieldCheck } from 'lucide-react';
import { COURSES, getAllLessons } from '@content/catalog';
import type { Lesson } from '@/features/exercises/schema';
import { useProgressStore } from '@/core/store/useProgressStore';
import { ByteCompanionView } from '@/features/byte-companion/ByteCompanionView';
import { GlossaryView } from '@/features/glossary/GlossaryView';
import { SandboxView } from '@/features/sandbox/SandboxView';
import { Button } from '@/shared/components/Button';
import { Card } from '@/shared/components/Card';
import { Mascot } from '@/shared/components/Mascot';
import { Tabs } from '@/shared/components/Tabs';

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
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-[24px] bg-[#694EF2] text-white border-b-[6px] border-[#4A31B5] p-5 sm:p-6 shadow-[var(--shadow-md)] space-y-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4 min-w-0">
            <div className="shrink-0">
              <Mascot mood="magnifying" size={80} />
            </div>
            <div className="min-w-0">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-extrabold uppercase tracking-wide mb-1">
                Sin perder vidas
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Práctica</h1>
              <p className="text-xs sm:text-sm text-[#E4DEFF] mt-0.5">
                Refuerza errores con repaso espaciado, juega con Byte o experimenta en el Laboratorio.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-start">
        <Tabs
          ariaLabel="Modo de práctica"
          layoutGroupId="practice-tabs"
          value={subTab}
          onChange={setSubTab}
          options={[
            { id: 'review', label: 'Repaso', badge: dueCount },
            { id: 'byte', label: 'Byte' },
            { id: 'glossary', label: 'Glosario' },
            { id: 'sandbox', label: 'Laboratorio' },
          ]}
        />
      </div>

      {subTab === 'byte' ? (
        <ByteCompanionView />
      ) : subTab === 'glossary' ? (
        <GlossaryView />
      ) : subTab === 'review' ? (
        <div className="space-y-6">
          {/* Error Review Card */}
          <Card className="p-6 text-center space-y-4">
            <Mascot
              mood={totalQueued > 0 ? 'encouraging' : 'happy'}
              size={68}
              className="mx-auto"
            />
            <div className="space-y-1">
              <h2 className="text-lg font-extrabold">
                {totalQueued > 0
                  ? `Tienes ${totalQueued} ${totalQueued === 1 ? 'ejercicio' : 'ejercicios'} para reforzar`
                  : 'Todo al día por hoy'}
              </h2>
              <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
                {totalQueued > 0
                  ? 'Practica los ejercicios donde te equivocaste recientemente sin preocuparte por los corazones.'
                  : 'No tienes errores pendientes. Cuando falles un ejercicio en una lección aparecerá aquí automáticamente.'}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[var(--semantic-success-soft)] text-[var(--semantic-success)] text-xs font-extrabold">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Modo práctica: nunca pierdes vidas al repasar</span>
            </div>

            {mistakeLesson && (
              <div className="pt-2 flex justify-center">
                <Button
                  variant="primary"
                  onClick={() => onStartLesson?.(mistakeLesson, true)}
                >
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span>Practicar mis errores (sin vidas)</span>
                </Button>
              </div>
            )}
          </Card>

          {/* Practice by Topic */}
          <section aria-labelledby="practice-topics-heading" className="space-y-3">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-[var(--brand-primary)]" aria-hidden="true" />
              <h2 id="practice-topics-heading" className="text-base font-extrabold">
                Práctica por tema
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {topicDecks.map((deck) => (
                <Card key={deck.id} className="p-4 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold text-white"
                      style={{ backgroundColor: deck.accentHex }}
                    >
                      <BookOpen className="w-3 h-3" aria-hidden="true" />
                      {deck.courseTitle}
                    </span>
                    <h3 className="text-base font-extrabold">{deck.title}</h3>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {deck.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-xs font-bold text-[var(--text-muted)]">
                      {deck.exerciseCount} ejercicios
                    </span>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => onStartLesson?.(deck.lesson, true)}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      <span>Practicar</span>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        </div>
      ) : (
        <SandboxView />
      )}
    </div>
  );
}
