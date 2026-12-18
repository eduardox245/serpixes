import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Box, Pause, Play, SkipBack, SkipForward, Terminal } from 'lucide-react';
import type { CommentedExample, SlowMoStep } from '../schema';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { soundEngine } from '@/shared/audio/soundEngine';

interface SlowMotionCodeViewerProps {
  example: CommentedExample;
  steps: SlowMoStep[];
  accentHex?: string;
}

const SPEEDS = [
  { label: '0.5x', ms: 2600 },
  { label: '1x', ms: 1600 },
  { label: '1.5x', ms: 1000 },
];

export function SlowMotionCodeViewer({
  example,
  steps,
  accentHex = '#6A4FE8',
}: SlowMotionCodeViewerProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(1);
  const reducedMotionPref = useSettingsStore((s) => s.reducedMotion);
  const systemReduced = useReducedMotion();
  const reduceMotion = reducedMotionPref || Boolean(systemReduced);

  const safeIdx = Math.min(stepIdx, Math.max(0, steps.length - 1));
  const current = steps[safeIdx];

  useEffect(() => {
    if (!playing || steps.length <= 1) return;
    const onVis = () => {
      if (document.hidden) setPlaying(false);
    };
    document.addEventListener('visibilitychange', onVis);

    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev + 1 >= steps.length) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, SPEEDS[speedIdx].ms);

    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [playing, speedIdx, steps.length]);

  if (!current) return null;

  const varEntries = Object.entries(current.variables ?? {});

  return (
    <div className="rounded-[20px] bg-[var(--bg-surface-elevated)] border-2 border-[var(--border-subtle)] p-4 space-y-3.5 shadow-xs">
      {/* Header + Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: accentHex }}
            aria-hidden="true"
          />
          <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-secondary)]">
            Cámara lenta · Paso {safeIdx + 1} de {steps.length}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              soundEngine.tap();
              setPlaying(false);
              setStepIdx((i) => Math.max(0, i - 1));
            }}
            disabled={safeIdx === 0}
            aria-label="Paso anterior"
            className="p-2 min-h-[38px] min-w-[38px] rounded-[10px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] disabled:opacity-40 flex items-center justify-center cursor-pointer"
          >
            <SkipBack className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.tap();
              if (!playing && safeIdx >= steps.length - 1) setStepIdx(0);
              setPlaying((p) => !p);
            }}
            aria-label={playing ? 'Pausar cámara lenta' : 'Reproducir cámara lenta'}
            style={{ backgroundColor: accentHex }}
            className="px-3 min-h-[38px] rounded-[10px] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
          >
            {playing ? (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pausa</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>Ver</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.tap();
              setPlaying(false);
              setStepIdx((i) => Math.min(steps.length - 1, i + 1));
            }}
            disabled={safeIdx >= steps.length - 1}
            aria-label="Paso siguiente"
            className="p-2 min-h-[38px] min-w-[38px] rounded-[10px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] disabled:opacity-40 flex items-center justify-center cursor-pointer"
          >
            <SkipForward className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.tap();
              setSpeedIdx((i) => (i + 1) % SPEEDS.length);
            }}
            aria-label="Cambiar velocidad"
            className="px-2.5 min-h-[38px] rounded-[10px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-extrabold text-[var(--text-secondary)] cursor-pointer"
          >
            {SPEEDS[speedIdx].label}
          </button>
        </div>
      </div>

      {/* Code lines with highlighted active line */}
      <div className="rounded-[14px] bg-[#141830] text-[#F1F3FF] p-3 font-mono text-xs sm:text-sm space-y-1">
        {example.lines.map((line, i) => {
          const active = i === current.lineIndex;
          return (
            <div
              key={i}
              style={active ? { backgroundColor: `${accentHex}55` } : undefined}
              className={[
                'flex items-center gap-2.5 px-2.5 py-1.5 rounded-[9px] transition-colors',
                active ? 'ring-2 ring-[#FFC93C] font-bold' : 'opacity-70',
              ].join(' ')}
            >
              <span className="text-[11px] opacity-60 w-4 text-right shrink-0">{i + 1}</span>
              <code className="break-all">{line.code}</code>
            </div>
          );
        })}
      </div>

      {/* Plain-Spanish narration for the active step */}
      <motion.div
        key={safeIdx}
        initial={reduceMotion ? false : { opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-3 rounded-[14px] bg-[var(--brand-secondary-soft)] text-sm font-bold text-[var(--text-primary)]"
      >
        {current.explanation}
      </motion.div>

      {/* Animated Labeled Variable Boxes + Live Output Screen */}
      {(varEntries.length > 0 || current.output) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {varEntries.length > 0 && (
            <div className="p-3 rounded-[14px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-2">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--text-secondary)] flex items-center gap-1.5">
                <Box className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Cajas (variables)</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {varEntries.map(([name, val]) => (
                  <motion.div
                    key={`${name}-${String(val)}`}
                    initial={reduceMotion ? false : { scale: 0.9, opacity: 0.6 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                    className="px-3 py-2 rounded-[12px] bg-[var(--bg-surface-elevated)] border-2 border-[#FF8A24] text-center min-w-[74px]"
                  >
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--text-secondary)]">
                      {name}
                    </p>
                    <p className="font-mono text-sm font-extrabold text-[var(--text-primary)]">
                      {String(val)}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {current.output && (
            <div className="p-3 rounded-[14px] bg-[#141830] text-[#34D399] space-y-1.5">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#98A0C8] flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pantalla de salida</span>
              </p>
              <pre className="font-mono text-xs sm:text-sm whitespace-pre-wrap">{current.output}</pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
