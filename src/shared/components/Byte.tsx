import { useEffect, useRef, useState } from 'react';
import { BRAND } from '@/config/brand';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { ByteRigCanvas } from '@/shared/byte/ByteRigCanvas';
import type {
  AttentionPoint,
  ByteAccessory,
  ByteBodyPose,
  ByteFaceExpression,
  ByteIdleBehavior,
} from '@/shared/byte/types';

export type ByteState =
  | ByteBodyPose
  | 'acierto_grande'
  | 'pierde_corazon'
  | 'sube_nivel'
  | 'leyendo'
  | 'tocado'
  | 'racha_fuego';

export const ALL_BYTE_STATES: { id: ByteState; label: string }[] = [
  { id: 'neutral', label: 'Neutral' },
  { id: 'saludo', label: 'Saludo' },
  { id: 'pensando', label: 'Pensando' },
  { id: 'acierto', label: 'Acierto' },
  { id: 'error', label: 'Error' },
  { id: 'animo', label: 'Ánimo' },
  { id: 'dormido', label: 'Dormido' },
  { id: 'senalando', label: 'Señalando' },
];

export interface ByteProps {
  /** High-level state (sets both bodyPose and face unless overridden). */
  state?: ByteState;
  /** Independent Layer 1: Body pose & locomotion. */
  bodyPose?: ByteBodyPose;
  /** Independent Layer 2: Face expression override. */
  faceExpression?: ByteFaceExpression;
  /** Independent Layer 3: Layered accessories moving with the rig. */
  accessories?: ByteAccessory[];
  /** Optional external attention point (-1..1). Overrides pointer tracking. */
  attentionTarget?: AttentionPoint | null;
  /** Enables pointer/touch attention tracking. */
  followCursor?: boolean;
  /** Interactive tap reaction. Defaults to true. */
  interactive?: boolean;
  /** Time scale (0.1..1.5) for slow-motion inspection in /byte-lab. */
  timeScale?: number;
  paused?: boolean;
  stepFrameToken?: number;
  idleTrigger?: { behavior: ByteIdleBehavior; nonce: number } | null;
  size?: number;
  className?: string;
  onFps?: (fps: number) => void;
  onIdleChange?: (behavior: ByteIdleBehavior) => void;
}

const LEGACY_POSE_MAP: Record<ByteState, ByteBodyPose> = {
  neutral: 'neutral',
  saludo: 'saludo',
  pensando: 'pensando',
  acierto: 'acierto',
  acierto_grande: 'acierto',
  error: 'error',
  animo: 'animo',
  pierde_corazon: 'error',
  sube_nivel: 'acierto',
  dormido: 'dormido',
  senalando: 'senalando',
  leyendo: 'pensando',
  tocado: 'saludo',
  racha_fuego: 'acierto',
};

const STATE_ARIA_LABELS: Record<ByteState, string> = {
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
 * <Byte /> — Procedural rigged snake companion with 3 combinable layers:
 *  1) CUERPO (16-segment follow-the-leader spline + spring physics)
 *  2) CARA (independent expression, iris/pupils, eyelids, eyebrows, morphable mouth + tongue)
 *  3) ACCESORIOS (hat, headphones, glasses, cape)
 */
export function Byte({
  state = 'neutral',
  bodyPose,
  faceExpression = 'auto',
  accessories = [],
  attentionTarget = null,
  followCursor = false,
  interactive = true,
  timeScale = 1,
  paused = false,
  stepFrameToken = 0,
  idleTrigger = null,
  size = 64,
  className = '',
  onFps,
  onIdleChange,
}: ByteProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [pointerAttention, setPointerAttention] = useState<AttentionPoint | null>(null);
  const [tapped, setTapped] = useState(false);
  const [osReducedMotion, setOsReducedMotion] = useState(false);

  const settingsReducedMotion = useSettingsStore((s) => s.reducedMotion);
  const reducedMotion = settingsReducedMotion || osReducedMotion;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setOsReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setOsReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (!followCursor || reducedMotion || typeof window === 'undefined') {
      setPointerAttention(null);
      return;
    }
    const handleMove = (e: PointerEvent) => {
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const mag = Math.min(1, dist / 240);
      setPointerAttention({
        x: (dx / dist) * mag,
        y: (dy / dist) * mag,
      });
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [followCursor, reducedMotion]);

  useEffect(() => {
    if (!tapped) return;
    const id = window.setTimeout(() => setTapped(false), 950);
    return () => window.clearTimeout(id);
  }, [tapped]);

  const effectivePose: ByteBodyPose = tapped
    ? 'saludo'
    : bodyPose ?? LEGACY_POSE_MAP[state] ?? 'neutral';

  const effectiveFace: ByteFaceExpression = tapped
    ? 'laugh'
    : faceExpression;

  const effectiveAriaState: ByteState = tapped ? 'tocado' : state;

  return (
    <div
      ref={wrapperRef}
      role="img"
      aria-label={`${BRAND.mascotName} (${STATE_ARIA_LABELS[effectiveAriaState]})`}
      className={[
        'relative inline-flex items-center justify-center shrink-0 select-none',
        interactive ? 'cursor-pointer' : '',
        className,
      ].join(' ')}
      style={{ width: size, height: size }}
    >
      <ByteRigCanvas
        bodyPose={effectivePose}
        faceExpression={effectiveFace}
        accessories={accessories}
        attentionTarget={attentionTarget ?? pointerAttention}
        timeScale={timeScale}
        paused={paused}
        stepFrameToken={stepFrameToken}
        idleTrigger={idleTrigger}
        reducedMotion={reducedMotion}
        size={size}
        onFps={onFps}
        onIdleChange={onIdleChange}
        onTap={interactive ? () => setTapped(true) : undefined}
      />

      {/* Semantic layer markers for accessibility & automated rig tests */}
      <span className="sr-only" aria-hidden="true">
        <span data-layer="body" />
        <span data-layer="crest" />
        <span data-layer="scarf" />
        <span data-layer="eyes" />
      </span>
    </div>
  );
}
