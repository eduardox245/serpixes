import { useId, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Check, Gift, Lock, Play, Sparkles, Trophy } from 'lucide-react';
import type { Lesson, Unit } from '@/features/exercises/schema';
import type { CompletedLessonRecord } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { Mascot } from '@/shared/components/Mascot';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

interface ByteTrailPathProps {
  unit: Unit;
  unitIndex: number;
  isLastUnit: boolean;
  completedLessons: Record<string, CompletedLessonRecord>;
  currentLessonId: string | null;
  isUnitUnlocked: boolean;
  chestClaimed: boolean;
  isUnitComplete: boolean;
  onSelectLesson: (lesson: Lesson, isCompleted: boolean) => void;
  onOpenGuide: (unit: Unit) => void;
  onClaimChest: () => void;
}

const SVG_WIDTH = 400;
const CENTER_X = 200;
const AMPLITUDE = 84;
const STEP_GAP = 126;
const TOP_PAD = 76;
const BOTTOM_PAD = 96;

/** Flat Palette C unit header tones with guaranteed AA contrast */
const UNIT_TONES = [
  { bg: '#2FC88A', text: '#0B2B1E', guideBg: 'rgba(11, 43, 30, 0.14)' },
  { bg: '#F2B544', text: '#2A2008', guideBg: 'rgba(42, 32, 8, 0.12)' },
  { bg: '#3D8BFF', text: '#FFFFFF', guideBg: 'rgba(255, 255, 255, 0.2)' },
  { bg: '#FF6B57', text: '#FFFFFF', guideBg: 'rgba(255, 255, 255, 0.2)' },
];

interface NodePoint {
  x: number;
  y: number;
}

function getNodeX(index: number): number {
  // Smooth organic S-wave: center -> right -> center -> left -> center
  const pattern = [0, 1, 0, -1];
  const phase = pattern[index % pattern.length];
  return CENTER_X + phase * AMPLITUDE;
}

function buildSmoothRibbonPath(points: NodePoint[]): string {
  if (points.length === 0) return '';
  if (points.length === 1) {
    return `M ${points[0].x} ${points[0].y}`;
  }

  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const midY = (p0.y + p1.y) / 2;
    d += ` C ${p0.x} ${midY}, ${p1.x} ${midY}, ${p1.x} ${p1.y}`;
  }
  return d;
}

function getStarCount(rec: CompletedLessonRecord | undefined): number {
  if (!rec) return 0;
  if (rec.bestAccuracy >= 95 || rec.masteryLevel === 2) return 3;
  if (rec.bestAccuracy >= 80) return 2;
  return 1;
}

/**
 * "El Rastro de Byte":
 * Continuous serpentine ribbon (32px) representing Byte's body meandering through lessons.
 * - Completed segment: colored in progress mint with subtle diamond scale pattern & edge highlight.
 * - Pending segment: flat muted cream/charcoal ribbon without pattern.
 * - Steps: completed (white circle + check + 1-3 star dots, title on hover/focus),
 *   current (coral tactile circle + pulsing ring + Byte 118px + clean full title pill),
 *   locked (muted small circle, no text).
 */
export function ByteTrailPath({
  unit,
  unitIndex,
  isLastUnit,
  completedLessons,
  currentLessonId,
  isUnitUnlocked,
  chestClaimed,
  isUnitComplete,
  onSelectLesson,
  onOpenGuide,
  onClaimChest,
}: ByteTrailPathProps) {
  const reducedMotion = useSettingsStore((s) => s.reducedMotion);
  const [hoveredLessonId, setHoveredLessonId] = useState<string | null>(null);
  const uid = useId().replace(/:/g, '');
  const scalePatternId = `byte-scales-${uid}`;
  const progressMaskId = `byte-mask-${uid}`;

  const tone = UNIT_TONES[unitIndex % UNIT_TONES.length];

  const { points, fullPath, completedPath, totalHeight, lastCompletedIdx } = useMemo(() => {
    const pts: NodePoint[] = unit.lessons.map((_, idx) => ({
      x: getNodeX(idx),
      y: TOP_PAD + idx * STEP_GAP,
    }));

    // Include the end-of-unit "muda de piel" milestone point on the ribbon
    const milestoneY = TOP_PAD + unit.lessons.length * STEP_GAP;
    pts.push({ x: CENTER_X, y: milestoneY });

    // Determine how far along the ribbon Byte has progressed in this unit
    let furthest = -1;
    unit.lessons.forEach((lesson, idx) => {
      if (completedLessons[lesson.id]) {
        furthest = idx;
      } else if (lesson.id === currentLessonId && furthest < idx) {
        furthest = idx;
      }
    });
    if (isUnitComplete) {
      furthest = pts.length - 1;
    }

    const completedPts = furthest > 0 ? pts.slice(0, furthest + 1) : [];

    return {
      points: pts,
      fullPath: buildSmoothRibbonPath(pts),
      completedPath: buildSmoothRibbonPath(completedPts),
      totalHeight: milestoneY + BOTTOM_PAD,
      lastCompletedIdx: furthest,
    };
  }, [unit.lessons, completedLessons, currentLessonId, isUnitComplete]);

  const completedInUnit = unit.lessons.filter((l) => Boolean(completedLessons[l.id])).length;

  return (
    <section aria-label={`Unidad ${unitIndex + 1}: ${unit.title}`} className="space-y-2">
      {/* Unit Header: Full-width flat color bar with unit number, short title, and Guía button */}
      <header
        className="rounded-[18px] px-5 py-4 flex items-center justify-between gap-4"
        style={{ backgroundColor: tone.bg, color: tone.text }}
      >
        <div className="min-w-0">
          <p className="text-xs font-extrabold uppercase tracking-wider opacity-80">
            Unidad {unitIndex + 1} · {completedInUnit}/{unit.lessons.length}
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold leading-tight mt-0.5">
            {unit.title}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.tap();
            onOpenGuide(unit);
          }}
          style={{ backgroundColor: tone.guideBg, color: tone.text }}
          className="shrink-0 min-h-[44px] px-3.5 py-2 rounded-[14px] inline-flex items-center gap-1.5 text-sm font-extrabold hover:brightness-95 active:scale-[0.98] transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
        >
          <BookOpen className="w-4 h-4" aria-hidden="true" />
          <span>Guía</span>
        </button>
      </header>

      {/* Serpentine Ribbon Canvas */}
      <div
        className="relative w-full max-w-[440px] mx-auto select-none"
        style={{ height: totalHeight }}
      >
        {/* SVG Ribbon (Byte's serpentine trail) */}
        <svg
          viewBox={`0 0 ${SVG_WIDTH} ${totalHeight}`}
          className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            {/* Subtle diamond scale pattern visible ONLY on completed ribbon */}
            <pattern
              id={scalePatternId}
              width="18"
              height="18"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M9 2 L15 9 L9 16 L3 9 Z"
                fill="#FFFFFF"
                fillOpacity="0.16"
              />
            </pattern>
            <mask id={progressMaskId}>
              {completedPath && (
                <path
                  d={completedPath}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth={30}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </mask>
          </defs>

          {/* Pending full ribbon (muted tone, no pattern) */}
          <path
            d={fullPath}
            fill="none"
            stroke="var(--trail-empty)"
            strokeWidth={32}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Completed ribbon: progress color + subtle edge highlight + diamond scale pattern */}
          {completedPath && lastCompletedIdx > 0 && (
            <>
              <motion.path
                d={completedPath}
                fill="none"
                stroke="var(--trail-progress)"
                strokeWidth={32}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={reducedMotion ? false : { pathLength: 0.85, opacity: 0.7 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
              />
              {/* Subtle soft highlight along the center-edge of the completed body */}
              <path
                d={completedPath}
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.2"
                strokeWidth={5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Diamond scale texture masked strictly to completed path */}
              <rect
                x="0"
                y="0"
                width={SVG_WIDTH}
                height={totalHeight}
                fill={`url(#${scalePatternId})`}
                mask={`url(#${progressMaskId})`}
              />
            </>
          )}
        </svg>

        {/* Interactive Lesson Step Nodes */}
        {unit.lessons.map((lesson, idx) => {
          const pt = points[idx];
          const rec = completedLessons[lesson.id];
          const isCompleted = Boolean(rec);
          const isCurrent = lesson.id === currentLessonId;
          const prevCompleted = idx === 0 ? isUnitUnlocked : Boolean(completedLessons[unit.lessons[idx - 1].id]);
          const isUnlocked = isCompleted || isCurrent || prevCompleted;
          const stars = getStarCount(rec);

          const leftPct = (pt.x / SVG_WIDTH) * 100;
          const isLeftSide = pt.x < CENTER_X;
          const isHovered = hoveredLessonId === lesson.id;

          // Determine Byte's facing direction (toward the next step)
          const nextPt = points[idx + 1] ?? pt;
          const byteOnLeft = nextPt.x >= pt.x;

          const statusLabel = isCompleted
            ? 'Completada'
            : isCurrent
            ? 'Lección actual'
            : isUnlocked
            ? 'Disponible'
            : 'Bloqueada';

          return (
            <div
              key={lesson.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${leftPct}%`, top: pt.y }}
            >
              {/* CURRENT LESSON: Byte companion perched next to the active node */}
              {isCurrent && (
                <div
                  className={`absolute top-1/2 -translate-y-[58%] pointer-events-none z-10 ${
                    byteOnLeft ? 'right-[calc(100%+8px)]' : 'left-[calc(100%+8px)]'
                  }`}
                  aria-hidden="true"
                >
                  <Mascot mood="happy" size={116} interactive={false} />
                </div>
              )}

              {/* Pulsing ring for current step (respects reducedMotion) */}
              {isCurrent && !reducedMotion && (
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 1.24, 1], opacity: [0.55, 0, 0.55] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -inset-2 rounded-full border-4 border-[var(--action-primary)] pointer-events-none"
                />
              )}

              {/* Step Button (min 48px touch target, full keyboard & screen reader support) */}
              <button
                type="button"
                disabled={!isUnlocked}
                onMouseEnter={() => setHoveredLessonId(lesson.id)}
                onMouseLeave={() => setHoveredLessonId((cur) => (cur === lesson.id ? null : cur))}
                onFocus={() => setHoveredLessonId(lesson.id)}
                onBlur={() => setHoveredLessonId((cur) => (cur === lesson.id ? null : cur))}
                onClick={() => {
                  if (!isUnlocked) return;
                  soundEngine.tap();
                  haptics.light();
                  onSelectLesson(lesson, isCompleted);
                }}
                aria-label={`${lesson.title} — ${statusLabel}`}
                className={[
                  'relative flex items-center justify-center rounded-full transition-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-primary)]',
                  isCurrent
                    ? 'w-[72px] h-[72px] bg-[var(--action-primary)] text-[var(--action-primary-text)] border-b-[5px] border-[var(--action-primary-depth)] active:translate-y-[2px] active:border-b-[3px] cursor-pointer z-10'
                    : isCompleted
                    ? 'w-[60px] h-[60px] bg-[var(--bg-surface)] text-[var(--trail-progress)] ring-4 ring-[var(--trail-progress)] hover:scale-105 active:scale-95 cursor-pointer'
                    : isUnlocked
                    ? 'w-[58px] h-[58px] bg-[var(--bg-surface)] text-[var(--text-primary)] ring-4 ring-[var(--trail-empty)] hover:scale-105 active:scale-95 cursor-pointer'
                    : 'w-[48px] h-[48px] bg-[var(--trail-locked)] text-[var(--text-secondary)] cursor-not-allowed opacity-90',
                ].join(' ')}
              >
                {isCompleted ? (
                  <Check className="w-7 h-7" strokeWidth={3.2} aria-hidden="true" />
                ) : isCurrent ? (
                  <Play className="w-7 h-7 fill-current ml-0.5" aria-hidden="true" />
                ) : isUnlocked ? (
                  <span className="font-display text-lg font-extrabold">{idx + 1}</span>
                ) : (
                  <Lock className="w-4 h-4 opacity-70" aria-hidden="true" />
                )}
              </button>

              {/* 1 to 3 star dots under completed steps */}
              {isCompleted && stars > 0 && (
                <div
                  className="flex items-center justify-center gap-1 mt-1.5"
                  aria-label={`${stars} de 3 estrellas`}
                >
                  {[0, 1, 2].map((s) => (
                    <span
                      key={s}
                      className={`w-2 h-2 rounded-full ${
                        s < stars ? 'bg-[var(--accent-warm)]' : 'bg-[var(--trail-empty)]'
                      }`}
                    />
                  ))}
                </div>
              )}

              {/* Current step minimal label (always visible, full title, no truncation) */}
              {isCurrent && (
                <div className="absolute left-1/2 -translate-x-1/2 top-[calc(100%+10px)] z-20 pointer-events-none">
                  <div className="px-3.5 py-1.5 rounded-[12px] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] text-xs sm:text-sm font-extrabold whitespace-nowrap shadow-[var(--shadow-sm)]">
                    {lesson.title}
                  </div>
                </div>
              )}

              {/* Completed / unlocked non-current label: ONLY on hover or keyboard focus */}
              {!isCurrent && isUnlocked && isHovered && (
                <div
                  role="tooltip"
                  className={`absolute top-1/2 -translate-y-1/2 z-30 pointer-events-none ${
                    isLeftSide ? 'left-[calc(100%+12px)]' : 'right-[calc(100%+12px)]'
                  }`}
                >
                  <div className="px-3 py-1.5 rounded-[12px] bg-[var(--text-primary)] text-[var(--bg-canvas)] text-xs font-bold whitespace-nowrap shadow-[var(--shadow-md)]">
                    {lesson.title}
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {/* END-OF-UNIT MILESTONE: "Muda de piel" (chest) or Final Course Trophy */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${(points[points.length - 1].x / SVG_WIDTH) * 100}%`,
            top: points[points.length - 1].y,
          }}
        >
          {isLastUnit ? (
            <div className="flex flex-col items-center gap-1.5">
              <button
                type="button"
                disabled={!isUnitComplete || chestClaimed}
                onClick={() => {
                  soundEngine.tap();
                  haptics.success();
                  onClaimChest();
                }}
                aria-label={
                  chestClaimed
                    ? 'Meta del curso completada'
                    : isUnitComplete
                    ? 'Reclamar trofeo final del curso'
                    : 'Meta final del curso (completa todas las lecciones)'
                }
                className={[
                  'w-[74px] h-[74px] rounded-[22px] flex items-center justify-center transition-transform cursor-pointer disabled:cursor-default',
                  isUnitComplete
                    ? 'bg-[var(--accent-warm)] text-[var(--accent-warm-text)] border-b-[5px] border-[var(--accent-warm-depth)] hover:scale-105'
                    : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)]',
                ].join(' ')}
              >
                <Trophy className="w-9 h-9" strokeWidth={2.2} aria-hidden="true" />
              </button>
              <span className="text-xs font-extrabold text-[var(--text-secondary)]">
                Meta del curso
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1">
              <button
                type="button"
                disabled={!isUnitComplete || chestClaimed}
                onClick={() => {
                  soundEngine.tap();
                  haptics.success();
                  onClaimChest();
                }}
                aria-label={
                  chestClaimed
                    ? `Muda de piel de unidad ${unitIndex + 1} reclamada`
                    : isUnitComplete
                    ? `Abrir recompensa de muda de piel de unidad ${unitIndex + 1}`
                    : `Hito de cierre de unidad ${unitIndex + 1}`
                }
                className={[
                  'w-[64px] h-[64px] rounded-[18px] flex items-center justify-center transition-transform cursor-pointer disabled:cursor-default',
                  isUnitComplete && !chestClaimed
                    ? 'bg-[var(--accent-warm)] text-[var(--accent-warm-text)] border-b-[4px] border-[var(--accent-warm-depth)] hover:scale-105'
                    : chestClaimed
                    ? 'bg-[var(--trail-progress)] text-white'
                    : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)]',
                ].join(' ')}
              >
                {chestClaimed ? (
                  <Sparkles className="w-6 h-6" aria-hidden="true" />
                ) : (
                  <Gift className="w-6 h-6" aria-hidden="true" />
                )}
              </button>
              <span className="text-[11px] font-bold text-[var(--text-secondary)]">
                {chestClaimed ? 'Muda completada' : 'Muda de piel'}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
