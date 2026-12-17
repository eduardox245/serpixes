import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';

interface StreakFlameProps {
  days: number;
  showLabel?: boolean;
}

export function StreakFlame({ days, showLabel = false }: StreakFlameProps) {
  const isActive = days > 0;

  return (
    <div
      className={[
        'inline-flex items-center gap-1.5 font-extrabold text-sm select-none',
        isActive ? 'text-[var(--accent-streak)]' : 'text-[var(--text-muted)]',
      ].join(' ')}
      aria-label={`Racha de ${days} ${days === 1 ? 'día' : 'días'}`}
    >
      <motion.span
        animate={isActive ? { scale: [1, 1.12, 1] } : undefined}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="inline-flex items-center"
      >
        <Flame
          className={`w-5 h-5 ${isActive ? 'fill-current' : ''}`}
          aria-hidden="true"
        />
      </motion.span>
      <span>{days}</span>
      {showLabel && (
        <span className="text-xs font-bold opacity-85">
          {days === 1 ? 'día' : 'días'}
        </span>
      )}
    </div>
  );
}
