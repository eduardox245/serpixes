import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';

interface XPBadgeProps {
  xp: number;
  size?: 'sm' | 'md';
  prefix?: string;
}

export function XPBadge({ xp, size = 'md', prefix = '' }: XPBadgeProps) {
  return (
    <motion.div
      key={xp}
      initial={{ scale: 0.92 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 380, damping: 22 }}
      className={[
        'inline-flex items-center gap-1 rounded-full bg-[var(--accent-xp-soft)] text-[var(--accent-xp)] font-extrabold select-none',
        size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-sm',
      ].join(' ')}
      aria-label={`${prefix}${xp} puntos de experiencia`}
    >
      <Zap className={size === 'sm' ? 'w-3.5 h-3.5 fill-current' : 'w-4 h-4 fill-current'} aria-hidden="true" />
      <span>
        {prefix}
        <AnimatedCounter value={xp} /> XP
      </span>
    </motion.div>
  );
}
