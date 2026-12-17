import { motion } from 'framer-motion';
import { BRAND } from '@/config/brand';

export type MascotMood = 'idle' | 'happy' | 'thinking' | 'encouraging' | 'celebrating';

interface MascotProps {
  mood?: MascotMood;
  size?: number;
  className?: string;
}

export function Mascot({ mood = 'idle', size = 64, className = '' }: MascotProps) {
  const antennaColor =
    mood === 'celebrating'
      ? '#14B8A6'
      : mood === 'encouraging'
      ? '#FB7185'
      : '#F97316';

  const eyeColor = mood === 'happy' || mood === 'celebrating' ? '#34D399' : '#38BDF8';

  return (
    <motion.div
      className={`inline-flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
      animate={
        mood === 'celebrating'
          ? { y: [0, -6, 0], rotate: [0, -3, 3, 0] }
          : mood === 'idle'
          ? { y: [0, -2, 0] }
          : undefined
      }
      transition={{
        duration: mood === 'celebrating' ? 0.9 : 3.2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      role="img"
      aria-label={`${BRAND.mascotName} (${mood})`}
    >
      <svg viewBox="0 0 80 80" width={size} height={size} fill="none">
        {/* Top light bar / antenna */}
        <rect x="31" y="6" width="18" height="8" rx="4" fill={antennaColor} />
        <rect x="37" y="13" width="6" height="5" fill="#1E40AF" />

        {/* Outer rounded chassis */}
        <rect x="10" y="18" width="60" height="50" rx="16" fill="#2563EB" />
        {/* Subtle bottom depth band */}
        <path
          d="M10 54h60v2c0 6.627-5.373 12-12 12H22c-6.627 0-12-5.373-12-12v-2z"
          fill="#1D4ED8"
        />
        {/* Inner visor screen */}
        <rect x="17" y="25" width="46" height="33" rx="10" fill="#0F172A" />

        {/* Eyes */}
        {mood === 'happy' || mood === 'celebrating' ? (
          <>
            <path
              d="M27 39c1.8-3 5.2-3 7 0"
              stroke={eyeColor}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M46 39c1.8-3 5.2-3 7 0"
              stroke={eyeColor}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </>
        ) : mood === 'thinking' ? (
          <>
            <circle cx="31" cy="38" r="3.6" fill={eyeColor} />
            <rect x="46" y="36.5" width="8" height="3" rx="1.5" fill={eyeColor} />
          </>
        ) : (
          <>
            <circle cx="31" cy="38" r="3.8" fill={eyeColor} />
            <circle cx="49" cy="38" r="3.8" fill={eyeColor} />
          </>
        )}

        {/* Mouth */}
        {mood === 'encouraging' ? (
          <path
            d="M34 49h12"
            stroke="#F97316"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ) : mood === 'thinking' ? (
          <circle cx="44" cy="49" r="2.6" fill="#F97316" />
        ) : (
          <path
            d="M31 47c2.8 3.2 15.2 3.2 18 0"
            stroke="#F97316"
            strokeWidth="3"
            strokeLinecap="round"
          />
        )}

        {/* Side ear tabs */}
        <rect x="5" y="34" width="5" height="14" rx="2.5" fill="#1E40AF" />
        <rect x="70" y="34" width="5" height="14" rx="2.5" fill="#1E40AF" />
      </svg>
    </motion.div>
  );
}
