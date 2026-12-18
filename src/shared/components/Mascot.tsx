import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { Byte, type ByteState } from './Byte';

export type MascotMood =
  | 'idle'
  | 'greeting'
  | 'thinking'
  | 'celebrating'
  | 'encouraging'
  | 'sleeping'
  | 'pointing'
  | 'magnifying'
  | 'happy'
  | ByteState;

interface MascotProps {
  mood?: MascotMood;
  size?: number;
  className?: string;
  /** Enables eye pupil tracking toward the pointer/finger (ideal for welcome & summary). */
  followCursor?: boolean;
  interactive?: boolean;
}

const LEGACY_TO_BYTE_STATE: Record<string, ByteState> = {
  idle: 'neutral',
  greeting: 'saludo',
  thinking: 'pensando',
  celebrating: 'acierto_grande',
  encouraging: 'animo',
  sleeping: 'dormido',
  pointing: 'senalando',
  magnifying: 'leyendo',
  happy: 'acierto',
};

const PLAYFUL_TAP_REACTIONS: ByteState[] = [
  'acierto_grande',
  'risa',
  'orgullo',
  'sorpresa',
  'saludo',
  'doble_toque',
];

const SPARKLE_POSITIONS = [
  { x: -34, y: -32, color: '#3DDC97', label: '{' },
  { x: 34, y: -28, color: '#FF8A24', label: '}' },
  { x: -28, y: 18, color: '#FFC93C', label: '★' },
  { x: 30, y: 16, color: '#7C63FF', label: '✦' },
];

export function Mascot({
  mood = 'idle',
  size = 64,
  className = '',
  followCursor = false,
  interactive = true,
}: MascotProps) {
  const reducedMotion = useSettingsStore((s) => s.reducedMotion);
  const [tapOverride, setTapOverride] = useState<ByteState | null>(null);
  const [burstKey, setBurstKey] = useState(0);

  const baseState: ByteState = LEGACY_TO_BYTE_STATE[mood] ?? (mood as ByteState);
  const activeState = tapOverride ?? baseState;
  const isCelebratory =
    activeState === 'acierto_grande' ||
    activeState === 'racha_fuego' ||
    activeState === 'sube_nivel' ||
    activeState === 'completa_unidad';

  useEffect(() => {
    if (!tapOverride) return;
    const t = window.setTimeout(() => setTapOverride(null), 1600);
    return () => window.clearTimeout(t);
  }, [tapOverride, burstKey]);

  const handlePlayfulTap = () => {
    if (!interactive) return;
    const next =
      PLAYFUL_TAP_REACTIONS[Math.floor(Math.random() * PLAYFUL_TAP_REACTIONS.length)];
    setTapOverride(next);
    setBurstKey((k) => k + 1);
  };

  return (
    <motion.div
      className={`relative inline-flex items-center justify-center ${interactive ? 'cursor-pointer' : ''} ${className}`}
      onClick={handlePlayfulTap}
      whileHover={interactive && !reducedMotion ? { scale: 1.06 } : undefined}
      whileTap={interactive && !reducedMotion ? { scale: 0.92, y: 3 } : undefined}
      animate={
        !reducedMotion && burstKey > 0 && tapOverride
          ? { y: [0, -10, 0], scale: [1, 1.08, 0.96, 1] }
          : !reducedMotion && isCelebratory
          ? { y: [0, -6, 0] }
          : undefined
      }
      transition={
        tapOverride
          ? { duration: 0.45, ease: 'easeOut' }
          : isCelebratory
          ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
          : { type: 'spring', stiffness: 360, damping: 20 }
      }
    >
      {/* Destellos flotantes de Byte al tocarlo o celebrar */}
      <AnimatePresence>
        {!reducedMotion && (tapOverride || isCelebratory) && (
          <div
            key={`burst-${burstKey}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            {SPARKLE_POSITIONS.map((p, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.4, x: 0, y: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0.5, 1.15, 0.7],
                  x: p.x * (size / 96),
                  y: p.y * (size / 96),
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, delay: i * 0.05, ease: 'easeOut' }}
                style={{ color: p.color }}
                className="absolute text-sm font-black select-none drop-shadow-sm"
              >
                {p.label}
              </motion.span>
            ))}
          </div>
        )}
      </AnimatePresence>

      <Byte
        state={activeState}
        size={size}
        followCursor={followCursor}
        interactive={interactive}
      />
    </motion.div>
  );
}
