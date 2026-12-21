import { Suspense, lazy } from 'react';
import { CheckSquare, Loader2, Rocket, Square } from 'lucide-react';
import type { MiniProjectExercise } from '../schema';
import { soundEngine } from '@/shared/audio/soundEngine';

const CodeMirrorEditor = lazy(() =>
  import('./CodeMirrorEditor').then((m) => ({ default: m.CodeMirrorEditor }))
);

interface MiniProjectExerciseViewProps {
  exercise: MiniProjectExercise;
  code: string;
  onChangeCode: (code: string) => void;
  checkedItems: number[];
  onToggleCheck: (idx: number) => void;
  disabled: boolean;
}

export function MiniProjectExerciseView({
  exercise,
  code,
  onChangeCode,
  checkedItems,
  onToggleCheck,
  disabled,
}: MiniProjectExerciseViewProps) {
  return (
    <div className="space-y-4">
      <div className="p-4 rounded-[var(--radius-lg)] bg-[var(--brand-primary-soft)] border border-[var(--brand-primary)]/25 space-y-1.5">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-primary)]">
          <Rocket className="w-4 h-4" aria-hidden="true" />
          <span>Mini proyecto · {exercise.title}</span>
        </div>
        <p className="text-sm text-[var(--text-primary)] leading-relaxed">
          {exercise.brief}
        </p>
      </div>

      <Suspense
        fallback={
          <div className="min-h-[160px] rounded-[var(--radius-md)] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] flex items-center justify-center gap-2 text-xs font-extrabold text-[var(--text-secondary)]">
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Preparando el editor...</span>
          </div>
        }
      >
        <CodeMirrorEditor
          value={code}
          onChange={onChangeCode}
          language={exercise.language}
          readOnly={disabled}
          minHeight="160px"
        />
      </Suspense>

      <div className="rounded-[var(--radius-md)] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3.5 space-y-2">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
          Lista de verificación
        </p>
        <div className="space-y-1.5">
          {exercise.checklist.map((item, idx) => {
            const checked = checkedItems.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                disabled={disabled}
                onClick={() => {
                  soundEngine.tap();
                  onToggleCheck(idx);
                }}
                aria-pressed={checked}
                className="w-full flex items-center gap-2.5 py-1.5 min-h-[40px] text-left text-xs sm:text-sm font-bold cursor-pointer"
              >
                {checked ? (
                  <CheckSquare className="w-5 h-5 text-[var(--semantic-success)] shrink-0" aria-hidden="true" />
                ) : (
                  <Square className="w-5 h-5 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
                )}
                <span className={checked ? 'line-through text-[var(--text-muted)]' : 'text-[var(--text-primary)]'}>
                  {item}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
