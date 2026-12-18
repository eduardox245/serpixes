import { motion } from 'framer-motion';

interface ProgressBarProps {
  value: number; // 0..100
  label?: string;
  colorVar?: string;
  heightClass?: string;
  showShine?: boolean;
}

export function ProgressBar({
  value,
  label = 'Progreso',
  colorVar = 'var(--brand-secondary)',
  heightClass = 'h-4',
  showShine = true,
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));

  return (
    <div
      className={`w-full overflow-hidden rounded-full bg-[var(--progress-track)] border border-black/5 ${heightClass}`}
      role="progressbar"
      aria-label={label}
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <motion.div
        className="relative h-full rounded-full overflow-hidden"
        initial={false}
        animate={{ width: `${clamped}%` }}
        transition={{ type: 'spring', stiffness: 280, damping: 26 }}
        style={{ backgroundColor: colorVar }}
      >
        {showShine && clamped > 4 && (
          <div className="absolute inset-x-2 top-[3px] h-[4px] rounded-full bg-white/35" />
        )}
      </motion.div>
    </div>
  );
}
