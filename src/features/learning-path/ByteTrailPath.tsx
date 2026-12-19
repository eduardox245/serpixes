import { useId, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Braces,
  Check,
  Code2,
  Compass,
  Cpu,
  Layers,
  Lock,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type { Lesson, Unit } from '@/features/exercises/schema';
import type { CompletedLessonRecord } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import {
  BotanicalSprig,
  CeramicChestSeal,
  CourseGoalTrophy,
  MudaDePielRing,
  UnitBannerLeaves,
} from '@/shared/components/CeramicAssets';
import { Mascot } from '@/shared/components/Mascot';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

interface ByteTrailPathProps {
  unit: Unit;
  unitIndex: number;
  isLastUnit: boolean;
  courseAccent?: { bg: string; depth: string; text: string };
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
const STEP_GAP = 132;
const TOP_PAD = 76;
const BOTTOM_PAD = 104;

/** Matte ceramic glaze tones for unit headers (AA contrast verified) */
const UNIT_TONES = [
  { bg: '#169E74', depth: '#0F7A59', text: '#FFFFFF' },
  { bg: '#C97B22', depth: '#9C5C14', text: '#FFFFFF' },
  { bg: '#2B7AD9', depth: '#1E5CA8', text: '#FFFFFF' },
  { bg: '#D65236', depth: '#A83A22', text: '#FFFFFF' },
];

const LESSON_ICONS = [Code2, Braces, Terminal, Layers, Compass, Cpu, Sparkles];

interface NodePoint {
  x: number;
  y: number;
}

function getNodeX(index: number): number {
  const pattern = [0, 1, 0, -1];
  const phase = pattern[index % pattern.length];
  return CENTER_X + phase * AMPLITUDE;
}

function buildSegmentCurve(p0: NodePoint, p1: NodePoint): string {
  const midY = (p0.y + p1.y) / 2;
  return `M ${p0.x} ${p0.y} C ${p0.x} ${midY}, ${p1.x} ${midY}, ${p1.x} ${p1.y}`;
}

function buildSmoothRibbonPath(points: NodePoint[]): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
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
 * "Serpiente de Cerámica Botánica":
 * Fusion of modular matte ceramic snake-body segments (Concept B)
 * and warm cotton-paper botanical flourishes & ceramic seals (Concept A).
 */
export function ByteTrailPath({
  unit,
  unitIndex,
  isLastUnit,
  courseAccent,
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
  const inlayPatternId = `ceramic-inlay-${uid}`;
  const progressMaskId = `ceramic-mask-${uid}`;

  const tone =
    unitIndex === 0 && courseAccent
      ? courseAccent
      : UNIT_TONES[unitIndex % UNIT_TONES.length];

  const { points, segments, completedPath, totalHeight, lastCompletedIdx } = useMemo(() => {
    const pts: NodePoint[] = unit.lessons.map((_, idx) => ({
      x: getNodeX(idx),
      y: TOP_PAD + idx * STEP_GAP,
    }));

    // End-of-unit milestone point ("Muda de piel" or "Meta del curso")
    const milestoneY = TOP_PAD + unit.lessons.length * STEP_GAP;
    pts.push({ x: CENTER_X, y: milestoneY });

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

    const segs = [];
    for (let i = 0; i < pts.length - 1; i += 1) {
      segs.push({
        id: `seg-${i}`,
        d: buildSegmentCurve(pts[i], pts[i + 1]),
        isCompleted: i < furthest,
        midX: (pts[i].x + pts[i + 1].x) / 2,
        midY: (pts[i].y + pts[i + 1].y) / 2,
      });
    }

    const completedPts = furthest > 0 ? pts.slice(0, furthest + 1) : [];

    return {
      points: pts,
      segments: segs,
      completedPath: buildSmoothRibbonPath(completedPts),
      totalHeight: milestoneY + BOTTOM_PAD,
      lastCompletedIdx: furthest,
    };
  }, [unit.lessons, completedLessons, currentLessonId, isUnitComplete]);

  const completedInUnit = unit.lessons.filter((l) => Boolean(completedLessons[l.id])).length;

  return (
    <section aria-label={`Unidad ${unitIndex + 1}: ${unit.title}`} className="space-y-2">
      {/* Matte Ceramic + Botanical Unit Header */}
      <header
        className="relative overflow-hidden rounded-[22px] px-5 py-4.5 border-b-[4px] flex items-center justify-between gap-4"
        style={{
          backgroundColor: tone.bg,
          borderBottomColor: tone.depth,
          color: tone.text,
        }}
      >
        <UnitBannerLeaves />

        <div className="relative z-10 min-w-0">
          <p className="text-xs font-extrabold uppercase tracking-wider opacity-85">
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
          className="relative z-10 shrink-0 min-h-[44px] px-4 py-2 rounded-[14px] bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] border-b-[3px] border-b-[var(--border-strong)] active:translate-y-[1px] active:border-b-[2px] inline-flex items-center gap-1.5 text-sm font-extrabold hover:brightness-98 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <BookOpen className="w-4 h-4 text-[var(--trail-progress)]" aria-hidden="true" />
          <span>Guía</span>
        </button>
      </header>

      {/* Modular Ceramic Snake-Body Canvas */}
      <div
        className="relative w-full max-w-[440px] mx-auto select-none"
        style={{ height: totalHeight }}
      >
        {/* SVG Modular Ceramic Snake Body */}
        <svg
          viewBox={`0 0 ${SVG_WIDTH} ${totalHeight}`}
          className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            {/* Geometric ceramic diamond inlay visible strictly on completed scales */}
            <pattern
              id={inlayPatternId}
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M12 3 L19 12 L12 21 L5 12 Z"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.22"
                strokeWidth="1.6"
              />
              <circle cx="12" cy="12" r="2.1" fill="#FFFFFF" fillOpacity="0.2" />
            </pattern>
            <mask id={progressMaskId}>
              {completedPath && (
                <path
                  d={completedPath}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth={38}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </mask>
          </defs>

          {/* Individual modular ceramic snake segments with tactile 4px bottom depth + clean ceramic joints */}
          {segments.map((seg, sIdx) => {
            const p0 = points[sIdx];
            const p1 = points[sIdx + 1];
            const angleDeg = (Math.atan2(p1.y - p0.y, p1.x - p0.x) * 180) / Math.PI;
            return (
              <g key={seg.id}>
                {/* Tactile ceramic bottom thickness */}
                <path
                  d={seg.d}
                  transform="translate(0, 4.5)"
                  fill="none"
                  stroke={seg.isCompleted ? 'var(--trail-progress-depth)' : 'var(--trail-empty-depth)'}
                  strokeWidth={42}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Main matte ceramic tile body */}
                <path
                  d={seg.d}
                  fill="none"
                  stroke={seg.isCompleted ? 'var(--trail-progress)' : 'var(--trail-empty)'}
                  strokeWidth={40}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Subtle top specular ceramic lip */}
                <path
                  d={seg.d}
                  transform="translate(0, -1)"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity={seg.isCompleted ? '0.2' : '0.32'}
                  strokeWidth={3}
                  strokeLinecap="round"
                />
                {/* Crisp modular ceramic joint cut at segment midpoint */}
                <g transform={`translate(${seg.midX}, ${seg.midY}) rotate(${angleDeg})`}>
                  <line
                    x1="0"
                    y1="-23"
                    x2="0"
                    y2="25"
                    stroke="var(--bg-canvas)"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </g>
              </g>
            );
          })}

          {/* Animated glaze wave + geometric ceramic diamond inlay on completed stretch */}
          {completedPath && lastCompletedIdx > 0 && (
            <>
              <motion.path
                d={completedPath}
                fill="none"
                stroke="var(--trail-progress-inlay)"
                strokeOpacity={0.35}
                strokeWidth={12}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={reducedMotion ? false : { pathLength: 0.75, opacity: 0.5 }}
                animate={{ pathLength: 1, opacity: 0.35 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />
              <rect
                x="0"
                y="0"
                width={SVG_WIDTH}
                height={totalHeight}
                fill={`url(#${inlayPatternId})`}
                mask={`url(#${progressMaskId})`}
              />
            </>
          )}
        </svg>

        {/* Opening botanical sprig near the start of the unit */}
        {points[0] && (
          <div
            className="absolute pointer-events-none"
            style={{
              left: '50%',
              top: points[0].y - 18,
              transform: 'translate(-185%, -50%)',
            }}
          >
            <BotanicalSprig side="left" bloomed={lastCompletedIdx >= 0} />
          </div>
        )}

        {/* Botanical Leaf Flourishes sprouting along the outer elbows of the S-curve */}
        {unit.lessons.map((lesson, idx) => {
          const pt = points[idx];
          if (pt.x === CENTER_X) return null;
          const isLeftElbow = pt.x < CENTER_X;
          const bloomed = Boolean(completedLessons[lesson.id]) || idx <= lastCompletedIdx;
          const leftPct = (pt.x / SVG_WIDTH) * 100;

          return (
            <div
              key={`sprig-${lesson.id}`}
              className="absolute pointer-events-none"
              style={{
                left: `${leftPct}%`,
                top: pt.y - 26,
                transform: isLeftElbow ? 'translate(-155%, -50%)' : 'translate(55%, -50%)',
              }}
            >
              <BotanicalSprig side={isLeftElbow ? 'left' : 'right'} bloomed={bloomed} />
            </div>
          );
        })}

        {/* Interactive Lesson Step Nodes */}
        {unit.lessons.map((lesson, idx) => {
          const pt = points[idx];
          const rec = completedLessons[lesson.id];
          const isCompleted = Boolean(rec);
          const isCurrent = lesson.id === currentLessonId;
          const prevCompleted =
            idx === 0 ? isUnitUnlocked : Boolean(completedLessons[unit.lessons[idx - 1].id]);
          const isUnlocked = isCompleted || isCurrent || prevCompleted;
          const stars = getStarCount(rec);

          const leftPct = (pt.x / SVG_WIDTH) * 100;
          const isLeftSide = pt.x < CENTER_X;
          const isHovered = hoveredLessonId === lesson.id;

          // Position Byte cleanly on the side with more horizontal room
          const byteOnLeft = pt.x > CENTER_X;
          const LessonIcon = LESSON_ICONS[(unitIndex * 3 + idx) % LESSON_ICONS.length];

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
              {/* CURRENT LESSON: Byte companion perched beside the active ceramic tile */}
              {isCurrent && (
                <div
                  className={`absolute top-1/2 -translate-y-[56%] pointer-events-none z-10 ${
                    byteOnLeft ? 'right-[calc(100%+8px)] sm:right-[calc(100%+12px)]' : 'left-[calc(100%+8px)] sm:left-[calc(100%+12px)]'
                  }`}
                  aria-hidden="true"
                >
                  <Mascot mood="happy" size={106} interactive={false} />
                </div>
              )}

              {/* Subtle pulsing ceramic halo for current lesson (respects reducedMotion) */}
              {isCurrent && !reducedMotion && (
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0, 0.45] }}
                  transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -inset-2.5 rounded-[24px] border-[3px] border-[var(--action-primary)] pointer-events-none"
                />
              )}

              {/* Tactile Ceramic Node Button (min 48px touch target) */}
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
                  'relative flex items-center justify-center transition-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-primary)]',
                  isCurrent
                    ? 'w-[76px] h-[70px] rounded-[20px] bg-[var(--action-primary)] text-[var(--action-primary-text)] border-b-[5px] border-[var(--action-primary-depth)] active:translate-y-[2px] active:border-b-[3px] cursor-pointer z-10'
                    : isCompleted
                    ? 'w-[60px] h-[60px] rounded-full bg-[var(--bg-surface-elevated)] text-[var(--trail-progress)] border-2 border-[var(--trail-progress)] border-b-[5px] border-b-[var(--trail-progress-depth)] hover:scale-105 active:translate-y-[2px] cursor-pointer'
                    : isUnlocked
                    ? 'w-[58px] h-[58px] rounded-full bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] border-2 border-[var(--trail-empty-depth)] border-b-[5px] hover:scale-105 active:translate-y-[2px] cursor-pointer'
                    : 'w-[50px] h-[50px] rounded-full bg-[var(--trail-empty)] text-[var(--text-muted)] border-b-[4px] border-[var(--trail-empty-depth)] cursor-not-allowed',
                ].join(' ')}
              >
                {isCompleted ? (
                  <Check className="w-7 h-7" strokeWidth={3} aria-hidden="true" />
                ) : isCurrent ? (
                  <LessonIcon className="w-8 h-8" strokeWidth={2.3} aria-hidden="true" />
                ) : isUnlocked ? (
                  <LessonIcon className="w-6 h-6" strokeWidth={2.2} aria-hidden="true" />
                ) : (
                  <Lock className="w-4 h-4 opacity-75" aria-hidden="true" />
                )}
              </button>

              {/* 1 to 3 honey-gold ceramic star dots under completed nodes */}
              {isCompleted && stars > 0 && (
                <div
                  className="flex items-center justify-center gap-1 mt-1.5"
                  aria-label={`${stars} de 3 estrellas`}
                >
                  {[0, 1, 2].map((s) => (
                    <span
                      key={s}
                      className={`w-2 h-2 rounded-full ${
                        s < stars ? 'bg-[var(--accent-warm)]' : 'bg-[var(--trail-empty-depth)]'
                      }`}
                    />
                  ))}
                </div>
              )}

              {/* Current step full title pill (always visible, never truncated, wraps cleanly on 390px) */}
              {isCurrent && (
                <div className="absolute left-1/2 -translate-x-1/2 top-[calc(100%+10px)] z-20 pointer-events-none w-max max-w-[220px] sm:max-w-[260px]">
                  <div className="px-3.5 py-1.5 rounded-[12px] bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs sm:text-sm font-extrabold text-center leading-snug shadow-[var(--shadow-sm)]">
                    {lesson.title}
                  </div>
                </div>
              )}

              {/* Hover/Focus tooltip for completed & unlocked nodes */}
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

        {/* END-OF-UNIT MILESTONE: "Muda de piel" Golden Ceramic Ring or Course Goal Trophy */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${(points[points.length - 1].x / SVG_WIDTH) * 100}%`,
            top: points[points.length - 1].y,
          }}
        >
          {isLastUnit ? (
            <button
              type="button"
              disabled={!isUnitComplete || chestClaimed}
              onClick={() => {
                if (!isUnitComplete || chestClaimed) return;
                soundEngine.levelUp();
                haptics.success();
                onClaimChest();
              }}
              aria-label={
                chestClaimed
                  ? 'Meta del curso completada'
                  : isUnitComplete
                  ? 'Reclamar recompensa final del curso'
                  : 'Meta del curso (completa las lecciones anteriores)'
              }
              className={`flex flex-col items-center gap-1.5 transition-transform ${
                isUnitComplete && !chestClaimed
                  ? 'cursor-pointer hover:scale-105 active:scale-95'
                  : 'cursor-default'
              }`}
            >
              <CourseGoalTrophy completed={isUnitComplete} size={74} />
              <span className="text-xs font-extrabold text-[var(--text-secondary)] whitespace-nowrap">
                {chestClaimed ? 'Curso completado' : 'Meta del curso'}
              </span>
            </button>
          ) : (
            <button
              type="button"
              disabled={!isUnitComplete || chestClaimed}
              onClick={() => {
                if (!isUnitComplete || chestClaimed) return;
                soundEngine.levelUp();
                haptics.success();
                onClaimChest();
              }}
              aria-label={
                chestClaimed
                  ? 'Muda de piel reclamada'
                  : isUnitComplete
                  ? 'Abrir recompensa Muda de piel'
                  : 'Muda de piel (completa la unidad para desbloquear)'
              }
              className={`flex flex-col items-center gap-1.5 transition-transform ${
                isUnitComplete && !chestClaimed
                  ? 'cursor-pointer hover:scale-105 active:scale-95'
                  : 'cursor-default'
              }`}
            >
              {unitIndex % 2 === 0 ? (
                <MudaDePielRing
                  state={chestClaimed ? 'claimed' : isUnitComplete ? 'ready' : 'locked'}
                  size={68}
                />
              ) : (
                <CeramicChestSeal
                  state={chestClaimed ? 'claimed' : isUnitComplete ? 'ready' : 'locked'}
                  size={66}
                />
              )}
              <span className="text-xs font-extrabold text-[var(--text-secondary)] whitespace-nowrap">
                {chestClaimed
                  ? 'Muda completada'
                  : isUnitComplete
                  ? 'Reclamar Muda de piel'
                  : 'Muda de piel'}
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
