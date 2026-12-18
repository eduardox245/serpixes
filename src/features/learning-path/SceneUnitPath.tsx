import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  Box,
  Calculator,
  Check,
  Code2,
  Crown,
  Flag,
  Footprints,
  Gift,
  GitBranch,
  List,
  Lock,
  MessageSquare,
  Play,
  Repeat,
  Rocket,
  ShoppingBag,
  Sliders,
  Sparkles,
  Star,
  Tag,
} from 'lucide-react';
import type { Lesson, Unit } from '@/features/exercises/schema';
import type { CompletedLessonRecord } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { Mascot } from '@/shared/components/Mascot';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';
import { getSceneConfig, SceneHeaderArt, SceneSideProps } from './sceneArtwork';

interface SceneUnitPathProps {
  unit: Unit;
  allCourseLessons: Lesson[];
  activeLessonIndex: number;
  completedLessons: Record<string, CompletedLessonRecord>;
  claimedChests: string[];
  streakDays: number;
  onSelectLesson: (lesson: Lesson) => void;
  onClaimChest: (chestId: string, gems: number, unlocked: boolean, label: string) => void;
}

const VIEW_W = 640;
const SCENE_HEADER_H = 232;
const STEP_Y = 178; // > 150px minimum vertical gap so labels + stars NEVER overlap

/** Regular zigzag waypoints (Left -> Center -> Right -> Center -> Left -> Center -> Right) */
const ZIGZAG_X = [205, 320, 440, 320, 195, 320, 435, 320];

const FALLBACK_ICONS = [Footprints, MessageSquare, Box, Tag, Calculator, ShoppingBag, Code2, Sparkles];

function getLessonTopicIcon(lesson: Lesson, index: number) {
  if (lesson.isMiniProject) return ShoppingBag;
  const t = lesson.title.toLowerCase();
  if (t.includes('paso a paso') || t.includes('algoritmo')) return Footprints;
  if (t.includes('print') || t.includes('mensaje') || t.includes('f-string') || t.includes('saludo')) {
    return MessageSquare;
  }
  if (t.includes('variable') || t.includes('guardar') || t.includes('caja')) return Box;
  if (t.includes('tipo') || t.includes('texto') || t.includes('número') || t.includes('etiqueta')) {
    return Tag;
  }
  if (t.includes('cuenta') || t.includes('presupuesto') || t.includes('calcul') || t.includes('vuelto')) {
    return Calculator;
  }
  if (t.includes('compar') || t.includes('if') || t.includes('elif') || t.includes('decisi')) {
    return GitBranch;
  }
  if (t.includes('for') || t.includes('while') || t.includes('bucle') || t.includes('repetir')) {
    return Repeat;
  }
  if (t.includes('lista') || t.includes('compra')) return List;
  if (t.includes('función') || t.includes('funcion') || t.includes('def') || t.includes('return')) {
    return Sliders;
  }
  if (t.includes('proyecto') || t.includes('recibo') || t.includes('ticket')) return Rocket;
  return FALLBACK_ICONS[index % FALLBACK_ICONS.length];
}

interface TrailWaypoint {
  kind: 'lesson' | 'mid_chest' | 'end_chest';
  x: number;
  y: number;
  lesson?: Lesson;
  lessonIdx?: number;
}

export function SceneUnitPath({
  unit,
  allCourseLessons,
  activeLessonIndex,
  completedLessons,
  claimedChests,
  streakDays,
  onSelectLesson,
  onClaimChest,
}: SceneUnitPathProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const theme = useSettingsStore((s) => s.theme);
  const bytePresence = useSettingsStore((s) => s.bytePresence);
  const reducedMotionPref = useSettingsStore((s) => s.reducedMotion);
  const systemReduced = useReducedMotion();
  const reduceMotion = reducedMotionPref || Boolean(systemReduced);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-14, 18]);
  const propsParallaxY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [10, -14]);

  const isDark =
    theme === 'dark' ||
    (theme === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-color-scheme: dark)').matches);

  const scene = getSceneConfig(unit.id, unit.courseId);
  const palette = isDark ? scene.dark : scene.light;
  const skyGradId = `sceneSky-${unit.id}`;

  const unitCompletedCount = unit.lessons.filter((l) => Boolean(completedLessons[l.id])).length;
  const unitAllDone = unit.lessons.length > 0 && unitCompletedCount === unit.lessons.length;
  const midPointIdx = unit.lessons.length >= 4 ? Math.floor(unit.lessons.length / 2) - 1 : -1;

  const midChestId = `chest-mid-${unit.id}`;
  const midChestUnlocked = midPointIdx >= 0 && unitCompletedCount > midPointIdx;
  const midChestClaimed = claimedChests.includes(midChestId);

  const endChestId = `chest-${unit.id}`;
  const endChestClaimed = claimedChests.includes(endChestId);

  // Ordered waypoints strictly ON the winding dirt trail
  const waypoints: TrailWaypoint[] = [];
  unit.lessons.forEach((lesson, idx) => {
    const wpIdx = waypoints.length;
    waypoints.push({
      kind: 'lesson',
      x: ZIGZAG_X[wpIdx % ZIGZAG_X.length],
      y: SCENE_HEADER_H + 64 + wpIdx * STEP_Y,
      lesson,
      lessonIdx: idx,
    });
    if (idx === midPointIdx) {
      const chestWpIdx = waypoints.length;
      waypoints.push({
        kind: 'mid_chest',
        x: ZIGZAG_X[chestWpIdx % ZIGZAG_X.length],
        y: SCENE_HEADER_H + 64 + chestWpIdx * STEP_Y,
      });
    }
  });
  const endWpIdx = waypoints.length;
  waypoints.push({
    kind: 'end_chest',
    x: 320,
    y: SCENE_HEADER_H + 64 + endWpIdx * STEP_Y,
  });

  const totalHeight = waypoints[waypoints.length - 1].y + 165;

  // Smooth cubic Bezier trail segments connecting exact waypoint centers
  const pathSegments = waypoints.slice(0, -1).map((pt, i) => {
    const next = waypoints[i + 1];
    const midY = (pt.y + next.y) / 2;
    const d = `M ${pt.x} ${pt.y} C ${pt.x} ${midY}, ${next.x} ${midY}, ${next.x} ${next.y}`;
    const completed =
      pt.kind === 'lesson' && pt.lesson
        ? Boolean(completedLessons[pt.lesson.id])
        : pt.kind === 'mid_chest'
        ? midChestUnlocked
        : false;
    return { d, completed };
  });

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden select-none"
      style={{ height: totalHeight, backgroundColor: palette.groundFill }}
    >
      {/* 1. Sky, Horizon Hills & Everyday Unit Scene Header (non-distorted, subtle parallax) */}
      <motion.div
        className="absolute inset-x-0 top-0 h-[240px] pointer-events-none"
        style={{ y: bgParallaxY }}
        aria-hidden="true"
      >
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 640 240"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id={skyGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={palette.skyTop} />
              <stop offset="100%" stopColor={palette.skyBottom} />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="640" height="210" fill={`url(#${skyGradId})`} />
          <path d="M0 165 Q160 120 340 160 T640 150 L640 220 L0 220 Z" fill={palette.hillBack} />
          <path d="M0 188 Q200 158 410 188 T640 178 L640 240 L0 240 Z" fill={palette.hillFront} />
        </svg>

        <SceneHeaderArt themeId={scene.themeId} isDark={isDark} />
      </motion.div>

      {/* 2. Grounded Everyday Side Props flanking the trail (non-distorted, subtle parallax) */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: propsParallaxY }}
        aria-hidden="true"
      >
        <SceneSideProps themeId={scene.themeId} />
      </motion.div>

      {/* 3. Thick Winding Dirt Trail SVG (40px surface + 48px border, exact coordinate match with waypoints) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox={`0 0 ${VIEW_W} ${totalHeight}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* Entrance path from scene storefront down to the first node */}
        <path
          d={`M 320 212 C 320 250, ${waypoints[0].x} 250, ${waypoints[0].x} ${waypoints[0].y}`}
          fill="none"
          stroke={palette.dirtBorder}
          strokeWidth="48"
          strokeLinecap="round"
        />
        <path
          d={`M 320 212 C 320 250, ${waypoints[0].x} 250, ${waypoints[0].x} ${waypoints[0].y}`}
          fill="none"
          stroke={palette.dirtFill}
          strokeWidth="40"
          strokeLinecap="round"
        />

        {/* Main trail outer border */}
        {pathSegments.map((seg, i) => (
          <path
            key={`b-${i}`}
            d={seg.d}
            fill="none"
            stroke={palette.dirtBorder}
            strokeWidth="48"
            strokeLinecap="round"
          />
        ))}
        {/* Main trail dirt surface */}
        {pathSegments.map((seg, i) => (
          <path
            key={`f-${i}`}
            d={seg.d}
            fill="none"
            stroke={palette.dirtFill}
            strokeWidth="40"
            strokeLinecap="round"
          />
        ))}
        {/* Center line: solid vibrant unit color on completed segments, dashed on pending */}
        {pathSegments.map((seg, i) => (
          <path
            key={`d-${i}`}
            d={seg.d}
            fill="none"
            stroke={seg.completed ? unit.accentHex : palette.dirtDash}
            strokeWidth={seg.completed ? '6' : '4'}
            strokeLinecap="round"
            strokeDasharray={seg.completed ? undefined : '12 12'}
            opacity={seg.completed ? 0.92 : 0.78}
          />
        ))}
      </svg>

      {/* 4. Interactive Waypoints (Nodes & Chests) locked onto the trail */}
      {waypoints.map((wp, wpIdx) => {
        const leftPct = `${(wp.x / VIEW_W) * 100}%`;

        if (wp.kind === 'mid_chest' || wp.kind === 'end_chest') {
          const isEnd = wp.kind === 'end_chest';
          const chestId = isEnd ? endChestId : midChestId;
          const unlocked = isEnd ? unitAllDone : midChestUnlocked;
          const claimed = isEnd ? endChestClaimed : midChestClaimed;
          const gems = isEnd ? unit.chestRewardGems : 15;
          const label = isEnd
            ? `Cofre final · Unidad ${unit.order}`
            : `Cofre intermedio · Unidad ${unit.order}`;

          return (
            <div
              key={chestId}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center"
              style={{ left: leftPct, top: wp.y }}
            >
              <motion.button
                type="button"
                whileHover={unlocked && !claimed && !reduceMotion ? { scale: 1.08 } : undefined}
                whileTap={unlocked && !claimed && !reduceMotion ? { scale: 0.94 } : undefined}
                onClick={() => onClaimChest(chestId, gems, unlocked, label)}
                disabled={!unlocked || claimed}
                aria-label={`${label} (+${gems} gemas)`}
                className={[
                  'w-[78px] h-[78px] rounded-[22px] border-3 border-b-[6px] flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC93C] focus-visible:ring-offset-2',
                  claimed
                    ? 'bg-[var(--bg-surface-elevated)] border-[var(--border-strong)] text-[var(--text-muted)]'
                    : unlocked
                    ? 'bg-[#FFC93C] border-[#D98A00] border-b-[#9E6200] text-[#2A1B00] shadow-[var(--shadow-md)]'
                    : 'bg-[var(--bg-surface-elevated)] border-[var(--border-strong)] text-[var(--text-muted)] opacity-85 cursor-not-allowed',
                ].join(' ')}
              >
                <Gift className="w-9 h-9" aria-hidden="true" />
              </motion.button>
              <span className="mt-2 px-3 py-1 rounded-[12px] bg-[var(--bg-surface-elevated)]/95 border border-[var(--border-subtle)] text-xs font-extrabold text-[var(--text-primary)] whitespace-nowrap shadow-xs">
                {claimed ? 'Cofre abierto' : `+${gems} gemas`}
              </span>
              {isEnd && (
                <div
                  className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-white text-[11px] font-extrabold uppercase tracking-wider shadow-xs"
                  style={{ backgroundColor: unit.accentHex }}
                >
                  <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Meta de Unidad {unit.order}</span>
                </div>
              )}
            </div>
          );
        }

        const lesson = wp.lesson!;
        const idx = wp.lessonIdx!;
        const globalIdx = allCourseLessons.findIndex((l) => l.id === lesson.id);
        const record = completedLessons[lesson.id];
        const isCompleted = Boolean(record);
        const isMastered = record?.masteryLevel === 2;
        const isCurrent = globalIdx === activeLessonIndex && !isCompleted;
        const isUnlocked = isCompleted || globalIdx <= activeLessonIndex;
        const TopicIcon = getLessonTopicIcon(lesson, idx);
        const byteOnLeft = wp.x > 330;

        return (
          <div
            key={lesson.id}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center"
            style={{ left: leftPct, top: wp.y }}
          >
            {/* Floating orange "¡Empezar!" balloon above current node */}
            {isCurrent && (
              <motion.div
                animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
                transition={
                  reduceMotion ? undefined : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
                }
                className="absolute -top-11 px-3.5 py-1 rounded-full bg-[#FF8A24] text-[#2A1500] border-b-2 border-[#B85500] text-xs font-extrabold uppercase tracking-wider whitespace-nowrap shadow-[var(--shadow-sm)]"
              >
                ¡Empezar!
              </motion.div>
            )}

            {/* Protagonist Byte standing right beside the current node */}
            {isCurrent && bytePresence !== 'summary_only' && (
              <div
                className={[
                  'flex flex-col items-center gap-1 absolute top-1/2 -translate-y-1/2',
                  byteOnLeft
                    ? 'right-[96px] sm:right-[114px]'
                    : 'left-[96px] sm:left-[114px]',
                ].join(' ')}
              >
                <div className="px-2.5 sm:px-3 py-1 rounded-full bg-[var(--bg-surface-elevated)] border-2 border-[var(--border-subtle)] text-[11px] sm:text-xs font-extrabold text-[var(--text-primary)] whitespace-nowrap shadow-sm">
                  ¡Vamos allá!
                </div>
                <div className="hidden sm:block">
                  <Mascot
                    mood={streakDays >= 3 ? 'racha_aumenta' : 'saludo'}
                    size={142}
                    followCursor
                  />
                </div>
                <div className="sm:hidden">
                  <Mascot
                    mood={streakDays >= 3 ? 'racha_aumenta' : 'saludo'}
                    size={96}
                    followCursor={false}
                  />
                </div>
              </div>
            )}

            {/* Tactile Node Circle with Unit Color & Golden Mastery Ring (keeps own TopicIcon!) */}
            <div className="relative flex items-center justify-center">
              {isCurrent && !reduceMotion && (
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 1.24, 1], opacity: [0.45, 0, 0.45] }}
                  transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-0 rounded-full bg-[#2672F0]/40 pointer-events-none"
                />
              )}

              <motion.button
                type="button"
                initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={
                  isCurrent && !reduceMotion
                    ? { opacity: 1, scale: [1, 1.05, 1] }
                    : { opacity: 1, scale: 1 }
                }
                transition={
                  isCurrent && !reduceMotion
                    ? { duration: 2.1, repeat: Infinity, ease: 'easeInOut' }
                    : { type: 'spring', stiffness: 320, damping: 24, delay: wpIdx * 0.04 }
                }
                whileHover={isUnlocked && !reduceMotion ? { scale: 1.08 } : undefined}
                whileTap={isUnlocked && !reduceMotion ? { scale: 0.94 } : undefined}
                onClick={() => {
                  if (!isUnlocked) return;
                  soundEngine.tap();
                  haptics.light();
                  onSelectLesson(lesson);
                }}
                disabled={!isUnlocked}
                aria-label={`${lesson.title}${
                  isMastered
                    ? ', maestría con corona'
                    : isCompleted
                    ? ', completada'
                    : isCurrent
                    ? ', lección actual'
                    : ', bloqueada'
                }`}
                style={
                  isMastered
                    ? {
                        backgroundColor: unit.accentHex,
                        boxShadow: `0 7px 0 ${scene.accentDepth}`,
                      }
                    : isCompleted
                    ? {
                        backgroundColor: unit.accentHex,
                        boxShadow: `0 6px 0 ${scene.accentDepth}`,
                      }
                    : undefined
                }
                className={[
                  'relative rounded-full flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC93C] focus-visible:ring-offset-2',
                  isCurrent ? 'w-[94px] h-[94px]' : 'w-[86px] h-[86px]',
                  isMastered
                    ? 'text-white border-4 border-[#FFC93C]'
                    : isCompleted
                    ? 'text-white border-2 border-white/30'
                    : isCurrent
                    ? 'bg-[#2672F0] text-white border-4 border-white shadow-[0_7px_0_#174EB0]'
                    : 'bg-[var(--bg-surface-elevated)] text-[var(--text-muted)] border-2 border-[var(--border-strong)] shadow-[0_5px_0_var(--border-strong)] cursor-not-allowed',
                ].join(' ')}
              >
                {isUnlocked ? (
                  <>
                    {isCurrent ? (
                      <Play className="w-9 h-9 fill-current ml-1" aria-hidden="true" />
                    ) : (
                      <TopicIcon className="w-9 h-9" aria-hidden="true" />
                    )}

                    {/* Mastery golden crown + sparkle badge (preserves unique lesson icon!) */}
                    {isMastered && (
                      <>
                        <span className="absolute -top-2 -right-1 w-8 h-8 rounded-full bg-[#FFC93C] text-[#2A1B00] border-2 border-white flex items-center justify-center shadow-sm">
                          <Crown className="w-4 h-4 fill-current" aria-hidden="true" />
                        </span>
                        <Sparkles
                          className="absolute -bottom-1 -left-1 w-5 h-5 text-[#FFC93C]"
                          aria-hidden="true"
                        />
                      </>
                    )}

                    {/* Completed green check badge */}
                    {isCompleted && !isMastered && (
                      <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-[var(--semantic-success)] text-white border-2 border-white flex items-center justify-center shadow-xs">
                        <Check className="w-4 h-4 stroke-[3]" aria-hidden="true" />
                      </span>
                    )}
                  </>
                ) : (
                  <Lock className="w-7 h-7" aria-hidden="true" />
                )}
              </motion.button>
            </div>

            {/* Readable Label Pill + Stars (spaced cleanly, never colliding!) */}
            <div className="mt-2.5 flex flex-col items-center">
              <span className="px-2.5 sm:px-3 py-1 rounded-[12px] bg-[var(--bg-surface-elevated)]/95 border border-[var(--border-subtle)] text-xs sm:text-sm font-extrabold text-[var(--text-primary)] text-center leading-tight max-w-[156px] sm:max-w-[205px] shadow-xs">
                {lesson.title}
              </span>
              {isCompleted && (
                <div className="flex items-center justify-center gap-0.5 mt-1">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`w-3.5 h-3.5 ${
                        isMastered || s <= 2
                          ? 'text-[#F2A600] fill-current'
                          : 'text-[var(--border-strong)]'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}

      {/* 5. Organic Scene Transition Band at the bottom leading to the next unit/course */}
      <div
        className="absolute inset-x-0 bottom-0 h-14 flex items-center justify-center border-t-2 border-dashed border-black/15 px-4"
        style={{ backgroundColor: palette.nextGroundFill }}
      >
        <span className="px-3.5 py-1 rounded-full bg-[var(--bg-surface-elevated)]/90 border border-[var(--border-subtle)] text-xs font-extrabold text-[var(--text-secondary)] text-center truncate max-w-full shadow-xs">
          {scene.nextSceneLabel}
        </span>
      </div>
    </div>
  );
}
