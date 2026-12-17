import { motion } from 'framer-motion';
import { BRAND } from '@/config/brand';

export type MascotMood =
  | 'idle'
  | 'greeting'
  | 'thinking'
  | 'celebrating'
  | 'encouraging'
  | 'sleeping'
  | 'happy';

interface MascotProps {
  mood?: MascotMood;
  size?: number;
  className?: string;
}

const MOOD_LABELS: Record<MascotMood, string> = {
  idle: 'en reposo',
  greeting: 'saludando',
  thinking: 'pensando',
  celebrating: 'celebrando',
  encouraging: 'dando ánimo',
  sleeping: 'dormido',
  happy: 'feliz',
};

export function Mascot({ mood = 'idle', size = 64, className = '' }: MascotProps) {
  const antennaColor =
    mood === 'celebrating' || mood === 'happy'
      ? '#14B8A6'
      : mood === 'encouraging'
      ? '#FB7185'
      : mood === 'sleeping'
      ? '#94A3B8'
      : '#F97316';

  const eyeColor =
    mood === 'happy' || mood === 'celebrating'
      ? '#34D399'
      : mood === 'sleeping'
      ? '#94A3B8'
      : '#38BDF8';

  const bodyAnimation =
    mood === 'celebrating'
      ? { y: [0, -7, 0], rotate: [0, -4, 4, 0] }
      : mood === 'greeting'
      ? { rotate: [0, -6, 6, -3, 0], y: [0, -3, 0] }
      : mood === 'sleeping'
      ? { scaleY: [1, 0.97, 1] }
      : mood === 'idle'
      ? { y: [0, -2.5, 0] }
      : undefined;

  return (
    <motion.div
      className={`inline-flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
      animate={bodyAnimation}
      transition={{
        duration: mood === 'celebrating' ? 0.85 : mood === 'greeting' ? 1.4 : 3.2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      role="img"
      aria-label={`${BRAND.mascotName} ${MOOD_LABELS[mood]}`}
    >
      <svg viewBox="0 0 88 84" width={size} height={size} fill="none">
        {/* Celebrating sparkles */}
        {mood === 'celebrating' && (
          <>
            <path d="M12 14l2-5 2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FACC15" />
            <path d="M74 12l1.5-4 1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" fill="#14B8A6" />
          </>
        )}

        {/* Thinking dots */}
        {mood === 'thinking' && (
          <>
            <circle cx="68" cy="14" r="3" fill="#38BDF8" />
            <circle cx="76" cy="9" r="4" fill="#38BDF8" />
          </>
        )}

        {/* Sleeping Zzz */}
        {mood === 'sleeping' && (
          <g fill="#94A3B8" fontFamily="sans-serif" fontWeight="800">
            <text x="64" y="18" fontSize="11">z</text>
            <text x="72" y="11" fontSize="14">Z</text>
          </g>
        )}

        {/* Top antenna */}
        <rect x="35" y="8" width="18" height="8" rx="4" fill={antennaColor} />
        <rect x="41" y="15" width="6" height="5" fill="#1E40AF" />

        {/* Outer rounded chassis */}
        <rect x="14" y="20" width="60" height="50" rx="16" fill="#2563EB" />
        <path
          d="M14 56h60v2c0 6.627-5.373 12-12 12H26c-6.627 0-12-5.373-12-12v-2z"
          fill="#1D4ED8"
        />

        {/* Visor screen */}
        <rect x="21" y="27" width="46" height="33" rx="10" fill="#0F172A" />

        {/* Eyes by mood */}
        {mood === 'happy' || mood === 'celebrating' || mood === 'greeting' ? (
          <>
            <path
              d="M31 41c1.8-3.2 5.2-3.2 7 0"
              stroke={eyeColor}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M50 41c1.8-3.2 5.2-3.2 7 0"
              stroke={eyeColor}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </>
        ) : mood === 'sleeping' ? (
          <>
            <path d="M30 41c2 2.2 6 2.2 8 0" stroke={eyeColor} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M50 41c2 2.2 6 2.2 8 0" stroke={eyeColor} strokeWidth="2.8" strokeLinecap="round" />
          </>
        ) : mood === 'thinking' ? (
          <>
            <circle cx="35" cy="40" r="3.6" fill={eyeColor} />
            <rect x="50" y="38.5" width="8" height="3" rx="1.5" fill={eyeColor} />
          </>
        ) : mood === 'encouraging' ? (
          <>
            <circle cx="35" cy="41" r="3.4" fill={eyeColor} />
            <circle cx="53" cy="41" r="3.4" fill={eyeColor} />
            <path d="M30 35l7 2" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
            <path d="M58 35l-7 2" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="35" cy="40" r="3.8" fill={eyeColor} />
            <circle cx="53" cy="40" r="3.8" fill={eyeColor} />
          </>
        )}

        {/* Mouth by mood */}
        {mood === 'encouraging' ? (
          <path d="M38 52c2.5-2 9.5-2 12 0" stroke="#FB7185" strokeWidth="2.8" strokeLinecap="round" />
        ) : mood === 'sleeping' ? (
          <circle cx="44" cy="51" r="2.2" fill="#94A3B8" />
        ) : mood === 'thinking' ? (
          <circle cx="48" cy="51" r="2.6" fill="#F97316" />
        ) : (
          <path d="M35 49c2.8 3.2 15.2 3.2 18 0" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
        )}

        {/* Side ear tabs / greeting wave */}
        <rect x="9" y="36" width="5" height="14" rx="2.5" fill="#1E40AF" />
        {mood === 'greeting' ? (
          <rect
            x="74"
            y="26"
            width="6"
            height="16"
            rx="3"
            transform="rotate(22 74 26)"
            fill="#F97316"
          />
        ) : (
          <rect x="74" y="36" width="5" height="14" rx="2.5" fill="#1E40AF" />
        )}
      </svg>
    </motion.div>
  );
}
