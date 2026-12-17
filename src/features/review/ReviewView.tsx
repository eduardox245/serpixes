import { useMemo, useState } from 'react';
import { Play, ShieldCheck } from 'lucide-react';
import { getAllLessons } from '@content/catalog';
import type { Lesson } from '@/features/exercises/schema';
import { useProgressStore } from '@/core/store/useProgressStore';
import { SandboxView } from '@/features/sandbox/SandboxView';
import { Button } from '@/shared/components/Button';
import { Card } from '@/shared/components/Card';
import { Mascot } from '@/shared/components/Mascot';
import { Tabs } from '@/shared/components/Tabs';

type PracticeSubTab = 'review' | 'sandbox';

interface ReviewViewProps {
  onStartLesson?: (lesson: Lesson, isPracticeMode?: boolean) => void;
}

export function ReviewView({ onStartLesson }: ReviewViewProps = {}) {
  const [subTab, setSubTab] = useState<PracticeSubTab>('review');
  const reviewQueue = useProgressStore((s) => s.reviewQueue);

  const { dueCount, totalQueued, practiceLesson } = useMemo(() => {
    const items = Object.values(reviewQueue);
    const nowMs = Date.now();
    const due = items.filter((item) => new Date(item.nextReviewAt).getTime() <= nowMs);
    const allLessons = getAllLessons();

    // Build a focused review lesson from mistaken exercises if available, otherwise quick practice
    const mistakeIds = new Set(items.map((i) => i.exerciseId));
    const mistakenExercises = allLessons
      .flatMap((l) => l.exercises)
      .filter((ex) => mistakeIds.has(ex.id));

    const generatedLesson: Lesson | undefined =
      mistakenExercises.length > 0
        ? {
            id: 'practice-review-session',
            courseId: 'fundamentos',
            unitId: 'practice',
            order: 1,
            title: 'Sesión de repaso inteligente',
            subtitle: 'Vuelve a intentar los ejercicios donde fallaste, sin perder corazones.',
            conceptAnalogy:
              'Repasar tus errores es la forma más rápida de fijar un concepto en memoria.',
            estimatedMinutes: 3,
            xpReward: 20,
            isMiniProject: false,
            exercises: mistakenExercises.slice(0, 8),
          }
        : allLessons[0];

    return {
      dueCount: due.length,
      totalQueued: items.length,
      practiceLesson: generatedLesson,
    };
  }, [reviewQueue]);

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Práctica</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Refuerza errores con repaso espaciado o experimenta en el laboratorio.
          </p>
        </div>

        <Tabs
          ariaLabel="Modo de práctica"
          layoutGroupId="practice-tabs"
          value={subTab}
          onChange={setSubTab}
          options={[
            { id: 'review', label: 'Repaso', badge: dueCount },
            { id: 'sandbox', label: 'Laboratorio' },
          ]}
        />
      </header>

      {subTab === 'review' ? (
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
                : 'Cuando cometas un error durante una lección aparecerá aquí. También puedes hacer una práctica rápida libre.'}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[var(--semantic-success-soft)] text-[var(--semantic-success)] text-xs font-extrabold">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Modo práctica: nunca pierdes vidas al repasar</span>
          </div>

          {practiceLesson && (
            <div className="pt-2 flex justify-center">
              <Button
                variant="primary"
                onClick={() => onStartLesson?.(practiceLesson, true)}
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>
                  {totalQueued > 0
                    ? 'Practicar mis errores (sin vidas)'
                    : 'Iniciar práctica libre (sin vidas)'}
                </span>
              </Button>
            </div>
          )}
        </Card>
      ) : (
        <SandboxView />
      )}
    </div>
  );
}
