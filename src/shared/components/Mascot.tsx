import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { BRAND } from '@/config/brand';

export type MascotMood =
  | 'idle'
  | 'greeting'
  | 'thinking'
  | 'celebrating'
  | 'encouraging'
  | 'sleeping'
  | 'pointing'
  | 'magnifying'
  | 'happy';

interface MascotProps {
  mood?: MascotMood;
  size?: number;
  className?: string;
  /** Enables eye pupil tracking toward the pointer/finger (ideal for welcome & onboarding). */
  followCursor?: boolean;
}

const MOOD_LABELS: Record<MascotMood, string> = {
  idle: 'neutral',
  greeting: 'saludando',
  thinking: 'pensando',
  celebrating: 'celebrando',
  encouraging: 'dando ánimo',
  sleeping: 'dormida',
  pointing: 'señalando',
  magnifying: 'leyendo código con lupa',
  happy: 'feliz',
};

/**
 * Byte — Original friendly young snake mascot.
 * Limited palette (3 colors + 1 accent):
 *  - Body: Deep Mint Teal (#0F766E / #14B8A6) + Soft Belly (#CCFBF1)
 *  - Crest `{ }`: Bright Indigo (#4F46E5)
 *  - Scarf accent: Coral Amber (#F97316 / #EA580C)
 *
 * Layered SVG structure (<g data-layer="...">) ready for CSS/Framer Motion/Lottie animation.
 */
export function Mascot({
  mood = 'idle',
  size = 64,
  className = '',
  followCursor = false,
}: MascotProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isBlinking, setIsBlinking] = useState(false);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });

  const normalizedMood = mood === 'happy' ? 'celebrating' : mood;

  // Natural idle blink every 3.4 to 4.8 seconds (respecting reduced motion)
  useEffect(() => {
    if (normalizedMood === 'sleeping' || normalizedMood === 'celebrating') return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let timeoutId = 0;
    let blinkOffId = 0;

    const scheduleBlink = () => {
      const delay = 3200 + Math.random() * 1700;
      timeoutId = window.setTimeout(() => {
        setIsBlinking(true);
        blinkOffId = window.setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 140);
      }, delay);
    };

    scheduleBlink();
    return () => {
      window.clearTimeout(timeoutId);
      window.clearTimeout(blinkOffId);
    };
  }, [normalizedMood]);

  // Smooth pupil tracking toward finger/cursor on welcome & onboarding screens
  useEffect(() => {
    if (!followCursor || typeof window === 'undefined') return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const handlePointer = (e: PointerEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const maxOffset = 3.2;
      const ratio = Math.min(1, dist / 220);
      setGaze({
        x: (dx / dist) * maxOffset * ratio,
        y: (dy / dist) * maxOffset * ratio,
      });
    };

    window.addEventListener('pointermove', handlePointer, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointer);
  }, [followCursor]);

  const bodyMotion =
    normalizedMood === 'celebrating'
      ? { y: [0, -7, 0], rotate: [0, -3.5, 3.5, 0] }
      : normalizedMood === 'greeting'
      ? { y: [0, -3, 0], rotate: [0, -4, 4, 0] }
      : normalizedMood === 'sleeping'
      ? { scaleY: [1, 0.96, 1] }
      : { scaleY: [1, 1.022, 1], y: [0, -1.5, 0] };

  const pupilX =
    normalizedMood === 'thinking'
      ? 2.2
      : normalizedMood === 'pointing'
      ? 3
      : normalizedMood === 'magnifying'
      ? 2.6
      : gaze.x;

  const pupilY =
    normalizedMood === 'thinking'
      ? -2.2
      : normalizedMood === 'encouraging'
      ? 1.5
      : gaze.y;

  return (
    <motion.div
      ref={containerRef}
      className={`inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
      animate={bodyMotion}
      transition={{
        duration:
          normalizedMood === 'celebrating'
            ? 0.85
            : normalizedMood === 'greeting'
            ? 1.5
            : 3.4,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      role="img"
      aria-label={`${BRAND.mascotName} (${MOOD_LABELS[mood]})`}
    >
      <svg viewBox="0 0 120 120" width={size} height={size} fill="none">
        {/* Layer 1: Confetti / ambient pose cues */}
        <g data-layer="ambient">
          {normalizedMood === 'celebrating' && (
            <>
              <circle cx="18" cy="24" r="4" fill="#F97316" />
              <rect x="96" y="18" width="7" height="7" rx="2" transform="rotate(20 96 18)" fill="#4F46E5" />
              <circle cx="104" cy="46" r="3.5" fill="#14B8A6" />
              <rect x="14" y="48" width="6" height="6" rx="1.5" transform="rotate(-18 14 48)" fill="#FACC15" />
              <path d="M58 10l2-5 2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FACC15" />
            </>
          )}
          {normalizedMood === 'thinking' && (
            <>
              <circle cx="94" cy="26" r="3.5" fill="#818CF8" />
              <circle cx="104" cy="17" r="5" fill="#4F46E5" />
            </>
          )}
          {normalizedMood === 'sleeping' && (
            <g fill="#94A3B8" fontFamily="sans-serif" fontWeight="800">
              <text x="86" y="30" fontSize="13">z</text>
              <text x="97" y="20" fontSize="17">Z</text>
            </g>
          )}
        </g>

        {/* Layer 2: Coiled rounded snake body */}
        <g data-layer="body">
          {/* Lower coiled tail loop */}
          <path
            d="M28 84C28 71 42 64 60 64C78 64 92 71 92 84C92 98 79 106 60 106C41 106 28 98 28 84Z"
            fill="#0F766E"
          />
          {/* Soft mint belly highlight on coil */}
          <path
            d="M42 89C42 82 50 78 60 78C70 78 78 82 78 89C78 96 70 100 60 100C50 100 42 96 42 89Z"
            fill="#CCFBF1"
          />
          {/* Cute curled tail tip (waves when greeting, points when pointing) */}
          {normalizedMood === 'greeting' ? (
            <motion.path
              d="M90 80C102 76 108 64 103 54"
              stroke="#14B8A6"
              strokeWidth="12"
              strokeLinecap="round"
              animate={{ rotate: [0, 10, -8, 0] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '90px', originY: '80px' }}
            />
          ) : normalizedMood === 'pointing' ? (
            <path
              d="M88 78C100 74 108 68 113 60"
              stroke="#14B8A6"
              strokeWidth="11"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M88 86C98 86 104 80 101 72"
              stroke="#14B8A6"
              strokeWidth="10"
              strokeLinecap="round"
            />
          )}

          {/* Neck + chubby rounded head */}
          <rect x="44" y="54" width="32" height="24" rx="14" fill="#14B8A6" />
          <rect x="26" y="24" width="68" height="50" rx="25" fill="#14B8A6" />
          {/* Soft cheek blush */}
          <ellipse cx="36" cy="54" rx="5.5" ry="3.2" fill="#FB7185" fillOpacity="0.35" />
          <ellipse cx="84" cy="54" rx="5.5" ry="3.2" fill="#FB7185" fillOpacity="0.35" />
        </g>

        {/* Layer 3: `{ }` Curly-brace head crest */}
        <g data-layer="crest">
          <path
            d="M52 24C52 17 48 15 44 15C48 15 52 13 52 8"
            stroke="#4F46E5"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M68 24C68 17 72 15 76 15C72 15 68 13 68 8"
            stroke="#4F46E5"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="60" cy="15" r="3" fill="#F97316" />
        </g>

        {/* Layer 4: Signature Coral Scarf */}
        <g data-layer="scarf">
          <rect x="37" y="67" width="46" height="12" rx="6" fill="#F97316" />
          <path
            d="M68 74L79 74L76 92C75.5 94.5 72.5 95.5 70.5 94L66 90L68 74Z"
            fill="#EA580C"
          />
          {/* Subtle scarf stripe */}
          <line x1="43" y1="73" x2="76" y2="73" stroke="#FED7AA" strokeWidth="2.2" strokeLinecap="round" />
        </g>

        {/* Layer 5: Big Expressive Eyes */}
        <g data-layer="eyes">
          {normalizedMood === 'sleeping' ? (
            <>
              <path d="M38 47C41 51 47 51 50 47" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M70 47C73 51 79 51 82 47" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
            </>
          ) : normalizedMood === 'celebrating' ? (
            <>
              <path d="M38 47C41 41 47 41 50 47" stroke="#0F172A" strokeWidth="3.8" strokeLinecap="round" />
              <path d="M70 47C73 41 79 41 82 47" stroke="#0F172A" strokeWidth="3.8" strokeLinecap="round" />
            </>
          ) : isBlinking ? (
            <>
              <line x1="37" y1="46" x2="51" y2="46" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="69" y1="46" x2="83" y2="46" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
            </>
          ) : (
            <>
              {/* Left eye */}
              <circle cx="44" cy="46" r="10.5" fill="#FFFFFF" />
              <circle cx={44 + pupilX} cy={46 + pupilY} r="5.6" fill="#0F172A" />
              <circle cx={42 + pupilX * 0.6} cy={43.5 + pupilY * 0.6} r="2.2" fill="#FFFFFF" />

              {/* Right eye */}
              <circle cx="76" cy="46" r="10.5" fill="#FFFFFF" />
              <circle cx={76 + pupilX} cy={46 + pupilY} r="5.6" fill="#0F172A" />
              <circle cx={74 + pupilX * 0.6} cy={43.5 + pupilY * 0.6} r="2.2" fill="#FFFFFF" />

              {/* Expressive eyebrows for thinking / encouraging */}
              {normalizedMood === 'thinking' && (
                <>
                  <path d="M36 33L50 35" stroke="#0F766E" strokeWidth="2.8" strokeLinecap="round" />
                  <path d="M70 34L84 31" stroke="#0F766E" strokeWidth="2.8" strokeLinecap="round" />
                </>
              )}
              {normalizedMood === 'encouraging' && (
                <>
                  <path d="M36 35L49 32" stroke="#0F766E" strokeWidth="2.6" strokeLinecap="round" />
                  <path d="M84 35L71 32" stroke="#0F766E" strokeWidth="2.6" strokeLinecap="round" />
                </>
              )}
            </>
          )}
        </g>

        {/* Layer 6: Mouth */}
        <g data-layer="mouth">
          {normalizedMood === 'encouraging' ? (
            <path d="M54 61C57 58.5 63 58.5 66 61" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
          ) : normalizedMood === 'sleeping' ? (
            <circle cx="60" cy="60" r="2.6" fill="#0F172A" />
          ) : normalizedMood === 'thinking' ? (
            <path d="M55 60H65" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
          ) : (
            <path
              d="M51 58C54.5 63 65.5 63 69 58"
              stroke="#0F172A"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          )}
        </g>

        {/* Layer 7: Accessories (Magnifying glass when reading code) */}
        <g data-layer="accessories">
          {normalizedMood === 'magnifying' && (
            <g>
              <circle
                cx="89"
                cy="55"
                r="13"
                fill="#E0F2FE"
                fillOpacity="0.65"
                stroke="#4F46E5"
                strokeWidth="4"
              />
              <line
                x1="98"
                y1="65"
                x2="108"
                y2="76"
                stroke="#4F46E5"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path d="M84 51C86 48 90 48 92 50" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          )}
        </g>
      </svg>
    </motion.div>
  );
}
