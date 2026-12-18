import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';

interface StreakFlameProps {
  days: number;
  showLabel?: boolean;
}

export function StreakFlame({ days, showLabel = false }: StreakFlameProps) {
  const isActive = days > 0;
  const prevDaysRef = useRef(days);
  const [bumpKey, setBumpKey] = useState(0);

  useEffect(() => {
    if (days > prevDaysRef.current) {
      setBumpKey((k) => k + 1);
    }
    prevDaysRef.current = days;
  }, [days]);

  return (
    <motion.div
      key={bumpKey}
      animate={bumpKey > 0 ? { scale: [1, 1.28, 0.94, 1] } : undefined}
      transition={{ type: 'spring', stiffness: 420, damping: 18 }}
      className={[
        'relative inline-flex items-center gap-1.5 font-extrabold text-sm select-none',
        isActive ? 'text-[var(--accent-streak)]' : 'text-[var(--text-muted)] opacity-75',
      ].join(' ')}
      aria-label={`Racha de ${days} ${days === 1 ? 'día' : 'días'}`}
    >
      <span className="relative inline-flex items-center justify-center">
        {isActive && (
          <>
            <motion.span
              aria-hidden="true"
              className="absolute -top-1 left-1 w-1.5 h-1.5 rounded-full bg-[var(--action-primary)]"
              animate={{ y: [0, -7, -11], opacity: [0, 0.9, 0], scale: [0.6, 1, 0.4] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
            />
            <motion.span
              aria-hidden="true"
              className="absolute -top-0.5 right-0.5 w-1 h-1 rounded-full bg-[var(--accent-streak)]"
              animate={{ y: [0, -6, -10], opacity: [0, 0.85, 0], scale: [0.5, 1, 0.3] }}
              transition={{ duration: 1.7, repeat: Infinity, ease: 'easeOut', delay: 0.5 }}
            />
          </>
        )}
        <motion.span
          animate={
            isActive
              ? { scale: [1, 1.12, 0.98, 1.08, 1], rotate: [0, -4, 4, -2, 0] }
              : undefined
          }
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex items-center"
        >
          <Flame
            className={`w-5 h-5 ${isActive ? 'fill-current' : ''}`}
            aria-hidden="true"
          />
        </motion.span>
      </span>
      <motion.span
        key={days}
        initial={{ y: -6, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 24 }}
      >
        {days}
      </motion.span>
      {showLabel && (
        <span className="text-xs font-bold opacity-85">
          {days === 1 ? 'día' : 'días'}
        </span>
      )}
    </motion.div>
  );
}
