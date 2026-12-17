import { useMemo, useState } from 'react';
import { RotateCcw, ShieldCheck } from 'lucide-react';
import { useProgressStore } from '@/core/store/useProgressStore';
import { SandboxView } from '@/features/sandbox/SandboxView';
import { Card } from '@/shared/components/Card';
import { Mascot } from '@/shared/components/Mascot';
import { Tabs } from '@/shared/components/Tabs';

type PracticeSubTab = 'review' | 'sandbox';

export function ReviewView() {
  const [subTab, setSubTab] = useState<PracticeSubTab>('review');
  const reviewQueue = useProgressStore((s) => s.reviewQueue);

  const { dueCount, totalQueued } = useMemo(() => {
    const items = Object.values(reviewQueue);
    const nowMs = Date.now();
    return {
      dueCount: items.filter((item) => new Date(item.nextReviewAt).getTime() <= nowMs).length,
      totalQueued: items.length,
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
            mood={dueCount > 0 ? 'encouraging' : 'happy'}
            size={68}
            className="mx-auto"
          />
          <div className="space-y-1">
            <h2 className="text-lg font-extrabold">
              {dueCount > 0
                ? `Tienes ${dueCount} ejercicios listos para repasar`
                : 'Todo al día por hoy'}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
              {totalQueued > 0
                ? `Hay ${totalQueued} ejercicios en tu calendario de repaso espaciado.`
                : 'Cuando cometas un error durante una lección, aparecerá aquí para practicarlo sin perder vidas.'}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[var(--semantic-success-soft)] text-[var(--semantic-success)] text-xs font-extrabold">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Modo práctica: nunca pierdes vidas al repasar</span>
          </div>

          <div className="pt-2 flex justify-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold text-[var(--text-muted)]">
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Sesiones interactivas conectadas al motor de ejercicios en la siguiente fase
            </span>
          </div>
        </Card>
      ) : (
        <SandboxView />
      )}
    </div>
  );
}
