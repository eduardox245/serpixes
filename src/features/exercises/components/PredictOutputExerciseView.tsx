import { Terminal } from 'lucide-react';
import type { PredictOutputExercise } from '../schema';
import { SyntaxCode } from './SyntaxCode';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

interface PredictOutputExerciseViewProps {
  exercise: PredictOutputExercise;
  selectedOutput: string | null;
  onSelect: (output: string) => void;
  disabled: boolean;
  status: 'idle' | 'correct' | 'wrong';
}

export function PredictOutputExerciseView({
  exercise,
  selectedOutput,
  onSelect,
  disabled,
  status,
}: PredictOutputExerciseViewProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-[var(--radius-lg)] bg-[var(--bg-code)] text-[var(--text-code)] p-5 border border-slate-700/80 shadow-[var(--shadow-md)] overflow-x-auto">
        <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-800 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
          <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{exercise.language}</span>
        </div>
        <pre className="text-sm sm:text-base font-mono leading-relaxed whitespace-pre-wrap">
          <code>
            <SyntaxCode code={exercise.code} />
          </code>
        </pre>
      </div>

      <div className="space-y-2.5" role="radiogroup" aria-label="Posibles salidas en pantalla">
        {exercise.options.map((opt) => {
          const isSelected = selectedOutput === opt;
          const isCorrectChoice = status !== 'idle' && opt === exercise.correctOutput;
          const isWrongChoice = status === 'wrong' && isSelected && opt !== exercise.correctOutput;

          const style = isCorrectChoice
            ? 'bg-[var(--semantic-success-soft)] border-[var(--semantic-success)]'
            : isWrongChoice
            ? 'bg-[var(--semantic-danger-soft)] border-[var(--semantic-danger)]'
            : isSelected
            ? 'bg-[var(--brand-primary-soft)] border-[var(--brand-primary)]'
            : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] border-b-[var(--border-strong)] hover:border-[var(--brand-primary)]/60';

          return (
            <button
              key={opt}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={disabled}
              onClick={() => {
                soundEngine.tap();
                haptics.light();
                onSelect(opt);
              }}
              className={[
                'w-full p-4 rounded-[var(--radius-lg)] border-2 border-b-4 text-left font-mono text-sm font-bold whitespace-pre-wrap transition-all cursor-pointer disabled:cursor-default',
                style,
              ].join(' ')}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
