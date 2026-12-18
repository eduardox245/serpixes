import { useEffect, useReducer, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { BRAND } from '@/config/brand';

export type ByteState =
  | 'neutral'
  | 'saludo'
  | 'pensando'
  | 'acierto'
  | 'acierto_grande'
  | 'error'
  | 'animo'
  | 'pierde_corazon'
  | 'sube_nivel'
  | 'dormido'
  | 'senalando'
  | 'leyendo'
  | 'tocado'
  | 'racha_fuego';

export const ALL_BYTE_STATES: { id: ByteState; label: string }[] = [
  { id: 'neutral', label: 'Neutral' },
  { id: 'saludo', label: 'Saludo' },
  { id: 'pensando', label: 'Pensando' },
  { id: 'acierto', label: 'Acierto' },
  { id: 'acierto_grande', label: 'Acierto grande' },
  { id: 'error', label: 'Error' },
  { id: 'animo', label: 'Ánimo' },
  { id: 'pierde_corazon', label: 'Pierde corazón' },
  { id: 'sube_nivel', label: 'Sube de nivel' },
  { id: 'dormido', label: 'Dormido' },
  { id: 'senalando', label: 'Señalando' },
  { id: 'leyendo', label: 'Leyendo con lupa' },
  { id: 'tocado', label: 'Tocado (reacción)' },
  { id: 'racha_fuego', label: 'Racha de fuego' },
];

export interface ByteProps {
  state?: ByteState;
  size?: number;
  className?: string;
  /** Enables smooth eye gaze tracking toward cursor/finger (welcome, onboarding, summary). */
  followCursor?: boolean;
  /** Allows user tap/click on Byte to trigger a playful reaction. Defaults to true. */
  interactive?: boolean;
}

interface MachineState {
  base: ByteState;
  active: ByteState;
  tapVariant: 0 | 1; // 0 = giggle, 1 = surprised
  errorRecovered: boolean;
}

type MachineAction =
  | { type: 'SET_BASE'; state: ByteState }
  | { type: 'TAP'; variant: 0 | 1 }
  | { type: 'TAP_DONE' }
  | { type: 'ERROR_RECOVER' };

function byteStateReducer(current: MachineState, action: MachineAction): MachineState {
  switch (action.type) {
    case 'SET_BASE':
      if (current.base === action.state && current.active === action.state) {
        return current;
      }
      return {
        ...current,
        base: action.state,
        active: action.state,
        errorRecovered: false,
      };
    case 'TAP':
      return {
        ...current,
        active: 'tocado',
        tapVariant: action.variant,
      };
    case 'TAP_DONE':
      return {
        ...current,
        active: current.base,
      };
    case 'ERROR_RECOVER':
      if (current.active !== 'error') return current;
      return {
        ...current,
        errorRecovered: true,
      };
    default:
      return current;
  }
}

const STATE_LABELS: Record<ByteState, string> = {
  neutral: 'neutral',
  saludo: 'saludando',
  pensando: 'pensando',
  acierto: 'feliz por el acierto',
  acierto_grande: 'celebrando en grande',
  error: 'preocupada pero dando ánimo',
  animo: 'animándote',
  pierde_corazon: 'sintiendo la pérdida de un corazón',
  sube_nivel: 'subiendo de nivel',
  dormido: 'dormida',
  senalando: 'señalando',
  leyendo: 'leyendo con lupa',
  tocado: 'riendo por tu toque',
  racha_fuego: 'en racha de fuego',
};

/**
 * Byte — Official Serpixes mascot.
 * Friendly young rounded snake with:
 *  - Body: Mint Green (#3DDC97), shading (#25B37A), thick outline (#146E4A)
 *  - Belly: Cream (#FFF3D6)
 *  - Scarf: Orange (#FF8A24), shading (#E06D08), outline (#8F4200)
 *  - Crest `{ }`: Violet (#7C63FF), outline (#4632A8)
 *
 * Layered SVG with explicit IDs for independent part animation.
 * Uses GPU-friendly transforms & opacity only, pauses in background, respects reduced motion.
 */
export function Byte({
  state = 'neutral',
  size = 64,
  className = '',
  followCursor = false,
  interactive = true,
}: ByteProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [machine, dispatch] = useReducer(byteStateReducer, {
    base: state,
    active: state,
    tapVariant: 0,
    errorRecovered: false,
  });
  const [isBlinking, setIsBlinking] = useState(false);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });
  const [isPageVisible, setIsPageVisible] = useState(
    typeof document === 'undefined' ? true : document.visibilityState === 'visible'
  );
  const [reducedMotion, setReducedMotion] = useState(false);

  // Sync external prop into state machine
  useEffect(() => {
    dispatch({ type: 'SET_BASE', state });
  }, [state]);

  // Error choreography: brief shrink + worried brow, then warm recovery
  useEffect(() => {
    if (machine.active !== 'error' || machine.errorRecovered) return;
    const timer = window.setTimeout(() => {
      dispatch({ type: 'ERROR_RECOVER' });
    }, 900);
    return () => window.clearTimeout(timer);
  }, [machine.active, machine.errorRecovered]);

  // Tap reaction auto-returns smoothly to base state
  useEffect(() => {
    if (machine.active !== 'tocado' || machine.base === 'tocado') return;
    const timer = window.setTimeout(() => {
      dispatch({ type: 'TAP_DONE' });
    }, 950);
    return () => window.clearTimeout(timer);
  }, [machine.active, machine.base]);

  // Pause idle loops when app is in background
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVisibility = () => setIsPageVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // Respect prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const current = machine.active;
  const animationsActive = isPageVisible && !reducedMotion;

  // Random natural blink every 3 to 6 seconds
  useEffect(() => {
    if (!animationsActive || current === 'dormido' || current === 'acierto_grande') {
      setIsBlinking(false);
      return;
    }
    let timeoutId = 0;
    let blinkOffId = 0;

    const scheduleBlink = () => {
      const delay = 3000 + Math.random() * 3000;
      timeoutId = window.setTimeout(() => {
        setIsBlinking(true);
        blinkOffId = window.setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 135);
      }, delay);
    };

    scheduleBlink();
    return () => {
      window.clearTimeout(timeoutId);
      window.clearTimeout(blinkOffId);
    };
  }, [animationsActive, current]);

  // Smooth pupil gaze tracking toward pointer/touch
  useEffect(() => {
    if (!followCursor || !animationsActive || typeof window === 'undefined') return;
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
  }, [followCursor, animationsActive]);

  const handleTap = () => {
    if (!interactive) return;
    const variant: 0 | 1 = Math.random() < 0.5 ? 0 : 1;
    dispatch({ type: 'TAP', variant });
  };

  // Choreographed body animation per state (anticipation -> action -> settle)
  const getBodyAnimation = () => {
    if (!animationsActive) return {};
    switch (current) {
      case 'saludo':
        return { y: [0, 2, -5, 0], rotate: [0, -5, 5, -3, 0] };
      case 'pensando':
        return { rotate: [0, -5, -4, -5], y: [0, -1, 0] };
      case 'acierto':
        return { y: [0, 3, -7, 1, 0], scale: [1, 0.96, 1.06, 1] };
      case 'acierto_grande':
        return { y: [0, 4, -12, 2, 0], rotate: [0, -8, 8, -4, 0], scale: [1, 0.94, 1.1, 1] };
      case 'error':
        return machine.errorRecovered
          ? { scale: [0.95, 1.02, 1], y: [2, -1, 0] }
          : { scale: [1, 0.9, 0.94], y: [0, 4, 2], x: [0, -4, 4, -2, 0] };
      case 'animo':
        return { scale: [1, 1.08, 1.04, 1.08, 1], y: [0, -2, 0] };
      case 'pierde_corazon':
        return { x: [0, -7, 7, -5, 5, -2, 0], y: [0, 2, 0] };
      case 'sube_nivel':
        return { scale: [0.95, 1.12, 1.04, 1.08, 1], y: [0, -8, -3, -5, 0] };
      case 'dormido':
        return { scaleY: [1, 0.95, 1], y: [0, 2, 0] };
      case 'senalando':
        return { x: [0, 2, 0], y: [0, -1.5, 0] };
      case 'leyendo':
        return { rotate: [0, 2.5, 0], y: [0, -1, 0] };
      case 'tocado':
        return machine.tapVariant === 0
          ? { scale: [1, 0.9, 1.12, 0.98, 1], rotate: [0, -6, 6, 0] }
          : { y: [0, -9, 1, 0], scale: [1, 1.08, 1] };
      case 'racha_fuego':
        return { y: [0, -4, 0], scale: [1, 1.04, 1] };
      default:
        return { scaleY: [1, 1.024, 1], y: [0, -1.5, 0] };
    }
  };

  const isLooping =
    current === 'neutral' ||
    current === 'dormido' ||
    current === 'pensando' ||
    current === 'saludo' ||
    current === 'racha_fuego' ||
    current === 'animo' ||
    current === 'acierto_grande' ||
    current === 'sube_nivel';

  const duration =
    current === 'dormido'
      ? 4.2
      : current === 'neutral'
      ? 3.4
      : current === 'acierto_grande' || current === 'sube_nivel'
      ? 1.1
      : current === 'pierde_corazon' || current === 'tocado'
      ? 0.55
      : 1.6;

  // Pupil target offset
  const pupilX =
    current === 'pensando'
      ? 2.2
      : current === 'senalando'
      ? 3.2
      : current === 'leyendo'
      ? 2.6
      : gaze.x;

  const pupilY =
    current === 'pensando'
      ? -2.8
      : current === 'error' && !machine.errorRecovered
      ? 1.8
      : current === 'pierde_corazon'
      ? 2
      : gaze.y;

  const eyesClosed = current === 'dormido' || isBlinking;
  const eyesHappyArcs =
    current === 'acierto_grande' ||
    current === 'sube_nivel' ||
    (current === 'tocado' && machine.tapVariant === 0);

  return (
    <motion.div
      ref={containerRef}
      onClick={handleTap}
      className={[
        'inline-flex items-center justify-center shrink-0 select-none',
        interactive ? 'cursor-pointer' : '',
        className,
      ].join(' ')}
      style={{ width: size, height: size }}
      animate={getBodyAnimation()}
      transition={{
        duration,
        repeat: isLooping && animationsActive ? Infinity : 0,
        ease: 'easeInOut',
      }}
      role="img"
      aria-label={`${BRAND.mascotName} (${STATE_LABELS[current]})`}
    >
      <svg viewBox="0 0 128 128" width={size} height={size} fill="none">
        {/* Background ambient layer: flames, aura, confetti, thought bubble, Zzz, broken heart */}
        <g id="byte-ambiente">
          {current === 'racha_fuego' && (
            <motion.g
              animate={animationsActive ? { scale: [0.96, 1.06, 0.96], opacity: [0.85, 1, 0.85] } : undefined}
              transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '64px', originY: '84px' }}
            >
              <path
                d="M24 92C16 70 28 50 38 42C36 54 44 58 46 48C56 26 74 22 82 44C86 54 94 46 94 38C106 52 112 72 104 92C96 108 32 108 24 92Z"
                fill="#FF8A24"
                fillOpacity="0.32"
              />
              <path
                d="M32 94C26 78 36 62 46 56C48 66 56 64 62 46C70 60 80 58 84 50C94 64 98 80 92 94Z"
                fill="#FFC93C"
                fillOpacity="0.45"
              />
            </motion.g>
          )}

          {current === 'sube_nivel' && (
            <motion.g
              animate={animationsActive ? { scale: [0.92, 1.08, 0.92], opacity: [0.55, 0.95, 0.55] } : undefined}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '64px', originY: '64px' }}
            >
              <circle cx="64" cy="64" r="54" fill="#FFC93C" fillOpacity="0.22" />
              <path d="M22 28l2.5-6 2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fill="#FFC93C" />
              <path d="M104 22l2-5 2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#7C63FF" />
              <path d="M106 86l2-4.5 2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2z" fill="#3DDC97" />
            </motion.g>
          )}

          {(current === 'acierto_grande' || current === 'acierto') && (
            <g>
              <circle cx="18" cy="28" r="4" fill="#FF8A24" />
              <rect x="102" y="20" width="7" height="7" rx="2" transform="rotate(20 102 20)" fill="#7C63FF" />
              <circle cx="109" cy="48" r="3.5" fill="#3D8BFF" />
              {current === 'acierto_grande' && (
                <>
                  <rect x="14" y="52" width="7" height="7" rx="2" transform="rotate(-18 14 52)" fill="#FFC93C" />
                  <path d="M64 8l2-5 2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFC93C" />
                  <circle cx="24" cy="84" r="3.5" fill="#34D399" />
                </>
              )}
            </g>
          )}

          {current === 'pensando' && (
            <g>
              <circle cx="96" cy="30" r="3.5" fill="#7C63FF" />
              <rect x="98" y="8" width="24" height="16" rx="8" fill="#7C63FF" />
              <circle cx="105" cy="16" r="1.8" fill="#FFFFFF" />
              <circle cx="110" cy="16" r="1.8" fill="#FFFFFF" />
              <circle cx="115" cy="16" r="1.8" fill="#FFFFFF" />
            </g>
          )}

          {current === 'dormido' && (
            <motion.g
              fill="#7C63FF"
              fontFamily="var(--font-display), sans-serif"
              fontWeight="800"
              animate={animationsActive ? { y: [0, -5, 0], opacity: [0.6, 1, 0.6] } : undefined}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <text x="90" y="34" fontSize="14">z</text>
              <text x="102" y="22" fontSize="19">Z</text>
            </motion.g>
          )}

          {current === 'pierde_corazon' && (
            <g transform="translate(92, 12)">
              <path
                d="M12 6C10 2 4 2 2 6C0 10 4 15 11 20L10 13L13 10L11 6Z"
                fill="#FF5A6E"
                stroke="#9E1C2D"
                strokeWidth="1.5"
              />
              <path
                d="M15 6C17 2 23 2 25 6C27 10 23 15 16 20L17 13L14 10L16 6Z"
                fill="#FF5A6E"
                stroke="#9E1C2D"
                strokeWidth="1.5"
                transform="translate(2, 1) rotate(8 20 12)"
              />
            </g>
          )}
        </g>

        {/* Layer: Tail with independent sway / wave / point */}
        <motion.g
          id="byte-cola"
          animate={
            !animationsActive
              ? undefined
              : current === 'saludo'
              ? { rotate: [0, 14, -10, 12, 0] }
              : current === 'senalando'
              ? { rotate: [0, 4, 0] }
              : { rotate: [0, 4, -3, 0] }
          }
          transition={{
            duration: current === 'saludo' ? 0.85 : 2.8,
            repeat: animationsActive ? Infinity : 0,
            ease: 'easeInOut',
          }}
          style={{ originX: '92px', originY: '88px' }}
        >
          {current === 'saludo' ? (
            <path
              d="M90 90C105 84 114 70 109 56"
              stroke="#146E4A"
              strokeWidth="16"
              strokeLinecap="round"
            />
          ) : current === 'senalando' ? (
            <path
              d="M90 88C104 82 114 74 120 64"
              stroke="#146E4A"
              strokeWidth="15"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M90 92C102 92 110 85 107 75"
              stroke="#146E4A"
              strokeWidth="15"
              strokeLinecap="round"
            />
          )}

          {current === 'saludo' ? (
            <path
              d="M90 90C105 84 114 70 109 56"
              stroke="#3DDC97"
              strokeWidth="10"
              strokeLinecap="round"
            />
          ) : current === 'senalando' ? (
            <path
              d="M90 88C104 82 114 74 120 64"
              stroke="#3DDC97"
              strokeWidth="9.5"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M90 92C102 92 110 85 107 75"
              stroke="#3DDC97"
              strokeWidth="9.5"
              strokeLinecap="round"
            />
          )}
        </motion.g>

        {/* Layer: Coiled body + shading */}
        <g id="byte-cuerpo" data-layer="body">
          <path
            d="M28 92C28 77 44 69 64 69C84 69 100 77 100 92C100 107 85 116 64 116C43 116 28 107 28 92Z"
            fill="#25B37A"
            stroke="#146E4A"
            strokeWidth="3.5"
          />
          {/* Upper body highlight */}
          <path
            d="M33 88C35 78 48 73 64 73C80 73 93 78 95 88"
            stroke="#3DDC97"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>

        {/* Layer: Cream belly */}
        <g id="byte-vientre">
          <path
            d="M44 96C44 88 53 84 64 84C75 84 84 88 84 96C84 104 75 109 64 109C53 109 44 104 44 96Z"
            fill="#FFF3D6"
            stroke="#C9B282"
            strokeWidth="2"
          />
          <path d="M51 94H77" stroke="#E8D4A8" strokeWidth="2" strokeLinecap="round" />
          <path d="M53 101H75" stroke="#E8D4A8" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Layer: Neck + Head */}
        <g id="byte-cabeza">
          <rect
            x="46"
            y="58"
            width="36"
            height="24"
            rx="14"
            fill="#3DDC97"
            stroke="#146E4A"
            strokeWidth="3.5"
          />
          <rect
            x="26"
            y="26"
            width="76"
            height="54"
            rx="27"
            fill="#3DDC97"
            stroke="#146E4A"
            strokeWidth="3.5"
          />
          {/* Subtle lower-head shading */}
          <path
            d="M34 64C42 74 86 74 94 64"
            stroke="#25B37A"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.55"
          />
          {/* Single clean top highlight */}
          <path
            d="M44 33C52 30 76 30 84 33"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.38"
          />
        </g>

        {/* Layer: Violet `{ }` Crest */}
        <g id="byte-cresta" data-layer="crest">
          <path
            d="M55 26C55 18 50 16 46 16C50 16 55 14 55 8"
            stroke="#4632A8"
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M55 26C55 18 50 16 46 16C50 16 55 14 55 8"
            stroke="#7C63FF"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M73 26C73 18 78 16 82 16C78 16 73 14 73 8"
            stroke="#4632A8"
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M73 26C73 18 78 16 82 16C78 16 73 14 73 8"
            stroke="#7C63FF"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="64" cy="16" r="3.8" fill="#FF8A24" stroke="#8F4200" strokeWidth="1.8" />
        </g>

        {/* Layer: Orange Scarf (waves on level-up / celebration) */}
        <g id="byte-bufanda" data-layer="scarf">
          <rect
            x="38"
            y="71"
            width="52"
            height="13"
            rx="6.5"
            fill="#FF8A24"
            stroke="#8F4200"
            strokeWidth="3"
          />
          <motion.path
            d="M75 81L86 98C88 101 84 105 80 103L69 94Z"
            fill="#E06D08"
            stroke="#8F4200"
            strokeWidth="2.8"
            strokeLinejoin="round"
            animate={
              animationsActive && (current === 'sube_nivel' || current === 'acierto_grande' || current === 'racha_fuego')
                ? { rotate: [0, 12, -8, 10, 0] }
                : undefined
            }
            transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '75px', originY: '81px' }}
          />
          <rect x="47" y="75" width="34" height="3.2" rx="1.6" fill="#FFC93C" fillOpacity="0.65" />
        </g>

        {/* Layer: Cheek blush */}
        <g id="byte-mejillas">
          <ellipse cx="37" cy="58" rx="6" ry="3.6" fill="#FF7A90" fillOpacity="0.45" />
          <ellipse cx="91" cy="58" rx="6" ry="3.6" fill="#FF7A90" fillOpacity="0.45" />
        </g>

        {/* Layer: Eyes, Pupils & Eyelids */}
        <g id="byte-ojos" data-layer="eyes">
          {eyesClosed ? (
            <g id="byte-parpados">
              <path d="M40 50C44 54 52 54 56 50" stroke="#12152A" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M72 50C76 54 84 54 88 50" stroke="#12152A" strokeWidth="3.5" strokeLinecap="round" />
            </g>
          ) : eyesHappyArcs ? (
            <g id="byte-parpados">
              <path d="M40 51C44 44 52 44 56 51" stroke="#12152A" strokeWidth="3.8" strokeLinecap="round" />
              <path d="M72 51C76 44 84 44 88 51" stroke="#12152A" strokeWidth="3.8" strokeLinecap="round" />
            </g>
          ) : (
            <>
              <g id="byte-ojo-izq">
                <circle cx="48" cy="49" r="10.5" fill="#FFFFFF" stroke="#146E4A" strokeWidth="2.5" />
                <g id="byte-pupila-izq">
                  <circle cx={48 + pupilX} cy={49 + pupilY} r="5.8" fill="#12152A" />
                  <circle cx={45.8 + pupilX * 0.6} cy={46.6 + pupilY * 0.6} r="2.2" fill="#FFFFFF" />
                  <circle cx={50.5 + pupilX * 0.5} cy={51.5 + pupilY * 0.5} r="1" fill="#FFFFFF" />
                </g>
              </g>
              <g id="byte-ojo-der">
                <circle cx="80" cy="49" r="10.5" fill="#FFFFFF" stroke="#146E4A" strokeWidth="2.5" />
                <g id="byte-pupila-der">
                  <circle cx={80 + pupilX} cy={49 + pupilY} r="5.8" fill="#12152A" />
                  <circle cx={77.8 + pupilX * 0.6} cy={46.6 + pupilY * 0.6} r="2.2" fill="#FFFFFF" />
                  <circle cx={82.5 + pupilX * 0.5} cy={51.5 + pupilY * 0.5} r="1" fill="#FFFFFF" />
                </g>
              </g>
            </>
          )}
        </g>

        {/* Layer: Expressive Eyebrows */}
        <g id="byte-cejas">
          {current === 'error' && !machine.errorRecovered ? (
            <>
              <path d="M40 37L55 34" stroke="#146E4A" strokeWidth="3" strokeLinecap="round" />
              <path d="M88 37L73 34" stroke="#146E4A" strokeWidth="3" strokeLinecap="round" />
            </>
          ) : current === 'pierde_corazon' ? (
            <>
              <path d="M40 36L55 33" stroke="#146E4A" strokeWidth="3" strokeLinecap="round" />
              <path d="M88 36L73 33" stroke="#146E4A" strokeWidth="3" strokeLinecap="round" />
            </>
          ) : current === 'pensando' ? (
            <>
              <path d="M41 35C45 33 51 33 55 35" stroke="#146E4A" strokeWidth="3" strokeLinecap="round" />
              <path d="M73 33C77 30 83 30 87 33" stroke="#146E4A" strokeWidth="3" strokeLinecap="round" />
            </>
          ) : current === 'leyendo' ? (
            <>
              <path d="M41 36H55" stroke="#146E4A" strokeWidth="3" strokeLinecap="round" />
              <path d="M73 36H87" stroke="#146E4A" strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <>
              <path d="M41 35C45 32 51 32 55 35" stroke="#146E4A" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M73 35C77 32 83 32 87 35" stroke="#146E4A" strokeWidth="2.8" strokeLinecap="round" />
            </>
          )}
        </g>

        {/* Layer: Mouth (5 distinct expressive shapes) */}
        <g id="byte-boca">
          {current === 'acierto_grande' || current === 'sube_nivel' || (current === 'tocado' && machine.tapVariant === 0) ? (
            /* Laugh / big happy mouth */
            <path
              d="M54 61C57 69 71 69 74 61Z"
              fill="#12152A"
              stroke="#12152A"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          ) : current === 'tocado' && machine.tapVariant === 1 ? (
            /* Playful "o" surprised mouth */
            <circle cx="64" cy="64" r="4.2" fill="#12152A" />
          ) : current === 'pierde_corazon' || (current === 'error' && !machine.errorRecovered) ? (
            /* Sad / worried mouth */
            <path
              d="M56 66C60 61 68 61 72 66"
              stroke="#12152A"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          ) : current === 'pensando' || current === 'leyendo' ? (
            /* Focused small line / slight curve */
            <path
              d="M58 63.5C62 63.5 66 62.5 70 63.5"
              stroke="#12152A"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          ) : current === 'dormido' ? (
            <ellipse cx="64" cy="64" rx="3.5" ry="2.6" fill="#12152A" />
          ) : (
            /* Warm friendly smile (neutral, saludo, acierto, animo, senalando, racha_fuego) */
            <path
              d="M54 61C58 67 70 67 74 61"
              stroke="#12152A"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          )}
        </g>

        {/* Optional Prop: Magnifying glass for leyendo state */}
        {current === 'leyendo' && (
          <g id="byte-lupa">
            <circle
              cx="84"
              cy="50"
              r="14"
              fill="#3D8BFF"
              fillOpacity="0.18"
              stroke="#7C63FF"
              strokeWidth="3.5"
            />
            <path d="M94 60L106 72" stroke="#4632A8" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M94 60L106 72" stroke="#7C63FF" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </motion.div>
  );
}
