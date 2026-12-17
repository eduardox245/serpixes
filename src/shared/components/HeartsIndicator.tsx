import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Infinity as InfinityIcon } from 'lucide-react';

interface HeartsIndicatorProps {
  hearts: number;
  maxHearts?: number;
  unlimited?: boolean;
  compact?: boolean;
}

export function HeartsIndicator({
  hearts,
  maxHearts = 5,
  unlimited = false,
  compact = false,
}: HeartsIndicatorProps) {
  const prevHeartsRef = useRef(hearts);
  const [lostPulseKey, setLostPulseKey] = useState(0);

  useEffect(() => {
    if (!unlimited && hearts < prevHeartsRef.current) {
      setLostPulseKey((k) => k + 1);
    }
    prevHeartsRef.current = hearts;
  }, [hearts, unlimited]);

  const ariaLabel = unlimited
    ? 'Vidas ilimitadas'
    : `${hearts} de ${maxHearts} vidas disponibles`;

  return (
    <motion.div
      key={lostPulseKey}
      animate={
        lostPulseKey > 0
          ? { x: [0, -5, 5, -3, 3, 0], scale: [1, 1.24, 0.92, 1] }
          : undefined
      }
      transition={{ duration: 0.28 }}
      className="inline-flex items-center gap-1.5 text-[var(--semantic-danger)] font-extrabold text-sm select-none"
      aria-label={ariaLabel}
    >
      <motion.span
        key={unlimited ? 'inf' : hearts}
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 420, damping: 20 }}
        className="inline-flex items-center"
      >
        <Heart
          className={`w-5 h-5 ${hearts > 0 || unlimited ? 'fill-current' : 'opacity-35'}`}
          aria-hidden="true"
        />
      </motion.span>

      {unlimited ? (
        <InfinityIcon className="w-4 h-4" aria-hidden="true" />
      ) : compact ? (
        <span>{hearts}</span>
      ) : (
        <span>
          {hearts}/{maxHearts}
        </span>
      )}
    </motion.div>
  );
}
