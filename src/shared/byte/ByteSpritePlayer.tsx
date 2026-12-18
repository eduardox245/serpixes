import { useEffect, useRef } from 'react';
import {
  BYTE_SPRITE_ANIMATIONS,
  getOrLoadSpriteSheet,
  preloadByteSpriteSheets,
  type ByteSpriteAnimationName,
} from './byteSpriteManifest';

export interface ByteSpritePlayerProps {
  animation: ByteSpriteAnimationName;
  size: number;
  /** Playback speed multiplier (1 = native 24 fps). */
  speed?: number;
  /** Override default loop behavior for this animation. */
  loop?: boolean;
  /** Respect reduced-motion preference by freezing on key expressive frame. */
  reducedMotion?: boolean;
  /** Pause playback (e.g. for frame-by-frame inspection). */
  paused?: boolean;
  /** Callback invoked when a non-looping animation finishes. */
  onComplete?: (animation: ByteSpriteAnimationName) => void;
  className?: string;
}

const CROSSFADE_MS = 130;

/**
 * Reusable high-fluidity 2D Sprite Sheet player for Byte.
 * Renders preloaded 256x256 transparent PNG sprite sheets onto a DPR-aware canvas
 * with 130ms cross-fade state transitions, natural idle cadence variation,
 * zero flicker, zero layout shift, and mobile-optimized memory usage.
 */
export function ByteSpritePlayer({
  animation,
  size,
  speed = 1,
  loop,
  reducedMotion = false,
  paused = false,
  onComplete,
  className = '',
}: ByteSpritePlayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const stateRef = useRef({
    currentAnim: animation,
    currentFrame: 0,
    prevAnim: null as ByteSpriteAnimationName | null,
    prevFrame: 0,
    blendProgress: 1,
    elapsedMs: 0,
    idleCycleSpeed: 1,
    completedNotified: false,
  });

  const propsRef = useRef({ animation, size, speed, loop, reducedMotion, paused, onComplete });
  propsRef.current = { animation, size, speed, loop, reducedMotion, paused, onComplete };

  // Preload all 8 sprite sheets once on first mount
  useEffect(() => {
    preloadByteSpriteSheets();
  }, []);

  // Trigger smooth cross-fade when target animation changes
  useEffect(() => {
    const st = stateRef.current;
    if (st.currentAnim !== animation) {
      st.prevAnim = st.currentAnim;
      st.prevFrame = Math.floor(st.currentFrame);
      st.currentAnim = animation;
      st.currentFrame = 0;
      st.elapsedMs = 0;
      st.blendProgress = reducedMotion ? 1 : 0;
      st.completedNotified = false;
      getOrLoadSpriteSheet(animation);
    }
  }, [animation, reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      return;
    }
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();
    let isVisible = typeof document === 'undefined' ? true : document.visibilityState === 'visible';

    const onVisibilityChange = () => {
      isVisible = document.visibilityState === 'visible';
      lastTime = performance.now();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const drawFrame = (
      animName: ByteSpriteAnimationName,
      frameIdx: number,
      alpha: number,
      targetSize: number
    ) => {
      const img = getOrLoadSpriteSheet(animName);
      if (!img || !img.complete || img.naturalWidth === 0) return false;
      const meta = BYTE_SPRITE_ANIMATIONS[animName];
      const clamped = Math.max(0, Math.min(meta.frameCount - 1, Math.floor(frameIdx)));
      const sx = clamped * meta.frameWidth;

      ctx!.save();
      ctx!.globalAlpha = alpha;
      ctx!.imageSmoothingEnabled = true;
      ctx!.imageSmoothingQuality = 'high';
      ctx!.drawImage(
        img,
        sx,
        0,
        meta.frameWidth,
        meta.frameHeight,
        0,
        0,
        targetSize,
        targetSize
      );
      ctx!.restore();
      return true;
    };

    const renderTick = (now: number) => {
      rafId = window.requestAnimationFrame(renderTick);
      if (!isVisible) return;

      const dtMs = Math.min(80, Math.max(0, now - lastTime));
      lastTime = now;

      const p = propsRef.current;
      const st = stateRef.current;
      const meta = BYTE_SPRITE_ANIMATIONS[st.currentAnim];
      const shouldLoop = p.loop ?? meta.loop;

      // Advance animation frame clock
      if (!p.paused && !p.reducedMotion) {
        const effectiveSpeed =
          Math.max(0.1, p.speed) * (st.currentAnim === 'idle' ? st.idleCycleSpeed : 1);
        const framesPerMs = (meta.fps * effectiveSpeed) / 1000;
        st.currentFrame += dtMs * framesPerMs;

        if (st.currentFrame >= meta.frameCount) {
          if (shouldLoop) {
            st.currentFrame = st.currentFrame % meta.frameCount;
            // Subtle organic speed variation in idle so it never feels robotic
            if (st.currentAnim === 'idle') {
              st.idleCycleSpeed = 0.9 + Math.random() * 0.22;
            }
          } else {
            st.currentFrame = meta.frameCount - 1;
            if (!st.completedNotified) {
              st.completedNotified = true;
              p.onComplete?.(st.currentAnim);
            }
          }
        }
      } else if (p.reducedMotion) {
        // Freeze on the clearest expressive pose frame for reduced motion
        st.currentFrame = st.currentAnim === 'idle' ? 0 : Math.floor(meta.frameCount * 0.35);
      }

      // Advance cross-fade blend
      if (st.blendProgress < 1) {
        st.blendProgress = Math.min(1, st.blendProgress + dtMs / CROSSFADE_MS);
        if (st.blendProgress >= 1) {
          st.prevAnim = null;
        }
      }

      // Maintain crisp DPR-scaled backing store without layout shift
      const dpr = typeof window !== 'undefined' ? Math.min(2, window.devicePixelRatio || 1) : 1;
      const backingPx = Math.max(1, Math.round(p.size * dpr));
      if (canvas.width !== backingPx || canvas.height !== backingPx) {
        canvas.width = backingPx;
        canvas.height = backingPx;
      }

      ctx!.save();
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, p.size, p.size);

      if (st.prevAnim && st.blendProgress < 1) {
        drawFrame(st.prevAnim, st.prevFrame, 1 - st.blendProgress, p.size);
        drawFrame(st.currentAnim, st.currentFrame, st.blendProgress, p.size);
      } else {
        drawFrame(st.currentAnim, st.currentFrame, 1, p.size);
      }

      ctx!.restore();
    };

    rafId = window.requestAnimationFrame(renderTick);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={size}
      height={size}
      style={{ width: size, height: size, display: 'block' }}
      className={`select-none ${className}`}
    />
  );
}
