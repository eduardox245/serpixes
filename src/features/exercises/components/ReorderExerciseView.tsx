import { Reorder } from 'framer-motion';
import { ArrowDown, ArrowUp, GripVertical } from 'lucide-react';
import type { ReorderExercise } from '../schema';
import { soundEngine } from '@/shared/audio/soundEngine';

interface ReorderExerciseViewProps {
  exercise: ReorderExercise;
  order: string[];
  onChangeOrder: (next: string[]) => void;
  disabled: boolean;
}

export function ReorderExerciseView({
  exercise,
  order,
  onChangeOrder,
  disabled,
}: ReorderExerciseViewProps) {
  const moveItem = (from: number, to: number) => {
    if (disabled || to < 0 || to >= order.length) return;
    const next = [...order];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    soundEngine.tap();
    onChangeOrder(next);
  };

  return (
    <div className="space-y-3">
      <p className="text-xs font-bold text-[var(--text-muted)]">
        Arrastra las tarjetas o usa las flechas para colocar los pasos en el orden correcto.
      </p>

      <Reorder.Group
        axis="y"
        values={order}
        onReorder={(next) => {
          if (!disabled) onChangeOrder(next);
        }}
        className="space-y-2.5"
      >
        {order.map((item, idx) => (
          <Reorder.Item
            key={item}
            value={item}
            dragListener={!disabled}
            className="flex items-center gap-3 p-3.5 rounded-[var(--radius-lg)] bg-[var(--bg-surface)] border-2 border-[var(--border-subtle)] border-b-4 border-b-[var(--border-strong)] shadow-[var(--shadow-sm)] cursor-grab active:cursor-grabbing select-none"
          >
            <GripVertical className="w-5 h-5 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
            <span className="w-6 h-6 rounded-full bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] text-xs font-extrabold flex items-center justify-center shrink-0">
              {idx + 1}
            </span>
            <span
              className={[
                'flex-1 text-sm font-bold',
                exercise.language !== 'pseudocode' ? 'font-mono' : '',
              ].join(' ')}
            >
              {item}
            </span>

            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={disabled || idx === 0}
                onClick={() => moveItem(idx, idx - 1)}
                aria-label={`Subir "${item}"`}
                className="p-2 min-h-[38px] rounded-[var(--radius-sm)] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] disabled:opacity-30 cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={disabled || idx === order.length - 1}
                onClick={() => moveItem(idx, idx + 1)}
                aria-label={`Bajar "${item}"`}
                className="p-2 min-h-[38px] rounded-[var(--radius-sm)] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] disabled:opacity-30 cursor-pointer"
              >
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </Reorder.Item>
        ))}
      </Reorder.Group>
    </div>
  );
}
