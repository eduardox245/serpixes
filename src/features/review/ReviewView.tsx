import { useMemo } from 'react';
import { RotateCcw, ShieldCheck } from 'lucide-react';
import { useProgressStore } from '@/core/store/useProgressStore';
import { Card } from '@/shared/components/Card';
import { Mascot } from '@/shared/components/Mascot';

export function ReviewView() {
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
      <header>
        <h1 className="text-2xl font-extrabold tracking-tight">Repaso inteligente</h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Los ejercicios donde te equivocas vuelven aquí automáticamente en intervalos crecientes.
        </p>
      </header>

      <Card className="p-6 text-center space-y-4">
        <Mascot mood={dueCount > 0 ? 'encouraging' : 'happy'} size={68} className="mx-auto" />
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
            Sesiones interactivas conectadas al motor de ejercicios en Fase 2
          </span>
        </div>
      </Card>
    </div>
  );
}
