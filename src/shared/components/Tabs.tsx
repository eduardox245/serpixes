import { motion } from 'framer-motion';
import { soundEngine } from '@/shared/audio/soundEngine';

export interface TabOption<T extends string> {
  id: T;
  label: string;
  badge?: number;
}

interface TabsProps<T extends string> {
  options: TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
  layoutGroupId?: string;
}

export function Tabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel = 'Secciones',
  layoutGroupId = 'tabs-pill',
}: TabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="inline-flex w-full sm:w-auto p-1.5 rounded-[var(--radius-md)] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] gap-1"
    >
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => {
              soundEngine.tap();
              onChange(opt.id);
            }}
            className={[
              'relative flex-1 sm:flex-initial px-4 py-2 min-h-[44px] rounded-[calc(var(--radius-md)-4px)] text-sm font-extrabold transition-colors cursor-pointer z-0',
              active
                ? 'text-[var(--brand-primary-text)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
            ].join(' ')}
          >
            {active && (
              <motion.span
                layoutId={layoutGroupId}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-[calc(var(--radius-md)-4px)] bg-[var(--brand-primary)] border-b-2 border-[var(--brand-primary-depth)] -z-10"
              />
            )}
            <span className="inline-flex items-center justify-center gap-1.5">
              <span>{opt.label}</span>
              {typeof opt.badge === 'number' && opt.badge > 0 && (
                <span
                  className={[
                    'px-1.5 py-0.5 text-[11px] rounded-full font-extrabold',
                    active
                      ? 'bg-black/15 text-[var(--brand-primary-text)]'
                      : 'bg-[var(--action-primary-soft)] text-[var(--action-primary)]',
                  ].join(' ')}
                >
                  {opt.badge}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
