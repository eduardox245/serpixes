import { useEffect, useRef, useState } from 'react';
import { BRAND } from '@/config/brand';
import { useByteStore } from '@/core/store/useByteStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { byteAudio } from '@/shared/byte/byteAudio';
import { ByteRigCanvas } from '@/shared/byte/ByteRigCanvas';
import { ByteSpritePlayer } from '@/shared/byte/ByteSpritePlayer';
import {
  mapPoseToSpriteAnimation,
  type ByteSpriteAnimationName,
} from '@/shared/byte/byteSpriteManifest';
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
  | 'animo'
  | 'leyendo'
  | 'racha_fuego';

export interface ByteProps {
  /** High-level state (sets body pose + matching face unless overridden). */
  state?: ByteState;
  /** Layer 1: Body pose & locomotion (46 states). */
  bodyPose?: ByteBodyPose;
  /** Layer 2: Independent face expression override. */
  faceExpression?: ByteFaceExpression;
  /** Layer 3: Layered accessories moving with Byte. */
  accessories?: ByteAccessory[];
  /** Optional external attention point (-1..1). */
  attentionTarget?: AttentionPoint | null;
  /** Enables cursor/touch attention tracking. */
  followCursor?: boolean;
  /** Interactive tap, double-tap, long-press, and drag-stretch. Defaults to true. */
  interactive?: boolean;
  /** Direct 2D Sprite Sheet animation override (idle, happy, celebrate, sad, thinking, sleep, surprised, greeting). */
  spriteAnimation?: ByteSpriteAnimationName;
  /** Override loop behavior on the sprite player. */
  loop?: boolean;
  /** Play Byte's short synthesized vocalization when pose changes. */
  playSoundOnChange?: boolean;
  timeScale?: number;
  paused?: boolean;
  stepFrameToken?: number;
  idleTrigger?: { behavior: ByteIdleBehavior; nonce: number } | null;
  size?: number;
  className?: string;
  onFps?: (fps: number) => void;
  onIdleChange?: (behavior: ByteIdleBehavior) => void;
  onInteraction?: (kind: 'tocado' | 'doble_toque' | 'mantener_presionado' | 'arrastrar') => void;
}

const LEGACY_TO_POSE: Record<string, ByteBodyPose> = {
  acierto_grande: 'acierto_combo',
  animo: 'error_repetido',
  leyendo: 'leyendo_lupa',
  racha_fuego: 'racha_aumenta',
};

function resolvePose(state: ByteState): ByteBodyPose {
  return LEGACY_TO_POSE[state] ?? (state as ByteBodyPose);
}

export function Byte({
  state = 'neutral',
  bodyPose,
  faceExpression = 'auto',
  accessories,
  attentionTarget = null,
  followCursor = false,
  interactive = true,
  spriteAnimation,
  loop,
  playSoundOnChange = false,
  timeScale = 1,
  paused = false,
  stepFrameToken = 0,
  idleTrigger = null,
  size = 64,
  className = '',
  onFps,
  onIdleChange,
  onInteraction,
}: ByteProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [pointerAttention, setPointerAttention] = useState<AttentionPoint | null>(null);
  const [interactionPose, setInteractionPose] = useState<
    'tocado' | 'doble_toque' | 'mantener_presionado' | 'arrastrar' | null
  >(null);
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number } | null>(null);
  const [osReducedMotion, setOsReducedMotion] = useState(false);
  const [isUserInactive, setIsUserInactive] = useState(false);

  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const lastTapAtRef = useRef<number>(0);
  const wasDraggingRef = useRef(false);

  const settingsReducedMotion = useSettingsStore((s) => s.reducedMotion);
  const theme = useSettingsStore((s) => s.theme);
  const equippedAccessories = useByteStore((s) => s.equippedAccessories);
  const effectiveAccessories = accessories ?? equippedAccessories;
  const reducedMotion = settingsReducedMotion || osReducedMotion;

  const isDarkTheme =
    theme === 'dark' ||
    (theme === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-color-scheme: dark)').matches);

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
      setPointerAttention({ x: (dx / dist) * mag, y: (dy / dist) * mag });
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [followCursor, reducedMotion]);

  // Auto-sleep after 45 seconds of inactivity when Byte is idle
  useEffect(() => {
    if (typeof window === 'undefined' || import.meta.env.MODE === 'test') return;
    let idleTimer: number | null = null;

    const resetInactivity = () => {
      setIsUserInactive(false);
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        setIsUserInactive(true);
      }, 45_000);
    };

    resetInactivity();
    window.addEventListener('pointerdown', resetInactivity, { passive: true });
    window.addEventListener('keydown', resetInactivity, { passive: true });
    return () => {
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      window.removeEventListener('pointerdown', resetInactivity);
      window.removeEventListener('keydown', resetInactivity);
    };
  }, []);

  // Auto-recover transient tap / double-tap reactions
  useEffect(() => {
    if (interactionPose !== 'tocado' && interactionPose !== 'doble_toque') return;
    const id = window.setTimeout(() => setInteractionPose(null), 1100);
    return () => window.clearTimeout(id);
  }, [interactionPose]);

  const effectivePose: ByteBodyPose =
    interactionPose ?? bodyPose ?? resolvePose(state);
  const resolvedSpriteAnimation: ByteSpriteAnimationName =
    spriteAnimation ??
    (isUserInactive && effectivePose === 'neutral'
      ? 'sleep'
      : mapPoseToSpriteAnimation(effectivePose));

  // Optional synthesized vocalization on pose changes
  const prevPoseRef = useRef<ByteBodyPose>(effectivePose);
  useEffect(() => {
    if (prevPoseRef.current !== effectivePose) {
      prevPoseRef.current = effectivePose;
      if (playSoundOnChange && effectivePose !== 'neutral') {
        byteAudio.playForPose(effectivePose);
      }
    }
  }, [effectivePose, playSoundOnChange]);

  const clearHoldTimer = () => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    wasDraggingRef.current = false;
    clearHoldTimer();
    holdTimerRef.current = window.setTimeout(() => {
      setInteractionPose('mantener_presionado');
      byteAudio.playForPose('mantener_presionado');
      onInteraction?.('mantener_presionado');
    }, 420);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.hypot(dx, dy) > 12) {
      clearHoldTimer();
      wasDraggingRef.current = true;
      setInteractionPose('arrastrar');
      setDragOffset({ x: dx, y: dy });
    }
  };

  const handlePointerUpOrCancel = () => {
    if (!interactive) return;
    clearHoldTimer();
    if (wasDraggingRef.current) {
      setDragOffset(null);
      setInteractionPose(null);
      onInteraction?.('arrastrar');
    } else if (interactionPose === 'mantener_presionado') {
      setInteractionPose(null);
    }
    dragStartRef.current = null;
  };

  const handleClick = () => {
    if (!interactive || wasDraggingRef.current) return;
    const now = Date.now();
    if (now - lastTapAtRef.current < 320) {
      lastTapAtRef.current = 0;
      setInteractionPose('doble_toque');
      byteAudio.playForPose('doble_toque');
      onInteraction?.('doble_toque');
    } else {
      lastTapAtRef.current = now;
      setInteractionPose('tocado');
      byteAudio.playForPose('tocado');
      onInteraction?.('tocado');
    }
  };

  const ariaLabel =
    effectivePose === 'tocado'
      ? `${BRAND.mascotName} (riendo por tu toque)`
      : `${BRAND.mascotName} (${effectivePose})`;

  return (
    <div
      ref={wrapperRef}
      role="img"
      aria-label={ariaLabel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUpOrCancel}
      onPointerCancel={handlePointerUpOrCancel}
      onPointerLeave={handlePointerUpOrCancel}
      onClick={handleClick}
      className={[
        'relative inline-flex items-center justify-center shrink-0 select-none',
        interactive ? 'cursor-pointer touch-none' : '',
        className,
      ].join(' ')}
      style={{ width: size, height: size }}
    >
      {onFps ? (
        <ByteRigCanvas
          bodyPose={effectivePose}
          faceExpression={faceExpression}
          accessories={effectiveAccessories}
          attentionTarget={attentionTarget ?? pointerAttention}
          dragOffset={dragOffset}
          isDarkTheme={isDarkTheme}
          timeScale={timeScale}
          paused={paused}
          stepFrameToken={stepFrameToken}
          idleTrigger={idleTrigger}
          reducedMotion={reducedMotion}
          size={size}
          onFps={onFps}
          onIdleChange={onIdleChange}
        />
      ) : (
        <ByteSpritePlayer
          animation={resolvedSpriteAnimation}
          size={size}
          speed={timeScale}
          loop={loop}
          paused={paused}
          reducedMotion={reducedMotion}
        />
      )}

      <span className="sr-only" aria-hidden="true">
        <span data-layer="body" />
        <span data-layer="crest" />
        <span data-layer="scarf" />
        <span data-layer="eyes" />
      </span>
    </div>
  );
}
