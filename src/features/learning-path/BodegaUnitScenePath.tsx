import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  Box,
  Calculator,
  Check,
  Crown,
  Flag,
  Footprints,
  Gift,
  Lock,
  MessageSquare,
  Play,
  ShoppingBag,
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

interface BodegaUnitScenePathProps {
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

const LESSON_ICONS = [Footprints, MessageSquare, Box, Tag, Calculator, ShoppingBag];

interface TrailWaypoint {
  kind: 'lesson' | 'mid_chest' | 'end_chest';
  x: number;
  y: number;
  lesson?: Lesson;
  lessonIdx?: number;
}

export function BodegaUnitScenePath({
  unit,
  allCourseLessons,
  activeLessonIndex,
  completedLessons,
  claimedChests,
  streakDays,
  onSelectLesson,
  onClaimChest,
}: BodegaUnitScenePathProps) {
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

  // Scene palette: Day (Light) vs Dusk/Night with warm glowing Bodega lights (Dark)
  const skyTop = isDark ? '#181A38' : '#C4DCFF';
  const skyBottom = isDark ? '#2C2358' : '#EAF4FF';
  const hillBack = isDark ? '#202B48' : '#A8E4B6';
  const hillFront = isDark ? '#19223B' : '#85D59B';
  const groundFill = isDark ? '#221E3D' : '#DCF0C9';
  const dirtBorder = isDark ? '#141126' : '#9B764F';
  const dirtFill = isDark ? '#453A68' : '#ECCFA5';
  const dirtDash = isDark ? '#9888CC' : '#FFF5DF';
  const nextGroundFill = isDark ? '#1B1A33' : '#CBE5D4';

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden select-none"
      style={{ height: totalHeight, backgroundColor: groundFill }}
    >
      {/* 1. Sky, Horizon Hills & Bodega de Don Pepe (aspect-ratio preserved, subtle parallax) */}
      <motion.div
        className="absolute inset-x-0 top-0 h-[240px] pointer-events-none"
        style={{ y: bgParallaxY }}
        aria-hidden="true"
      >
        {/* Full-bleed sky & rolling hills */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 640 240"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="bodegaSkyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={skyTop} />
              <stop offset="100%" stopColor={skyBottom} />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="640" height="210" fill="url(#bodegaSkyGrad)" />
          <path d="M0 165 Q160 120 340 160 T640 150 L640 220 L0 220 Z" fill={hillBack} />
          <path d="M0 188 Q200 158 410 188 T640 178 L640 240 L0 240 Z" fill={hillFront} />
        </svg>

        {/* Crisp non-distorted Bodega storefront + sky details centered at top */}
        <svg
          className="relative mx-auto w-full max-w-[640px] h-full"
          viewBox="0 0 640 240"
          preserveAspectRatio="xMidYMin meet"
        >
          {isDark ? (
            <g fill="#FFC93C" opacity="0.9">
              <circle cx="72" cy="36" r="2.2" />
              <circle cx="145" cy="24" r="1.6" />
              <circle cx="510" cy="34" r="2.4" />
              <circle cx="576" cy="58" r="1.8" />
              <circle cx="445" cy="20" r="1.5" />
              <path d="M556 26A14 14 0 1 1 540 42A11 11 0 1 0 556 26Z" fill="#FFF3D6" />
            </g>
          ) : (
            <g fill="#FFFFFF" opacity="0.88">
              <ellipse cx="95" cy="42" rx="36" ry="14" />
              <ellipse cx="116" cy="36" rx="22" ry="12" />
              <ellipse cx="535" cy="48" rx="40" ry="14" />
              <ellipse cx="512" cy="42" rx="24" ry="12" />
            </g>
          )}

          {/* === BODEGA DE DON PEPE STOREFRONT === */}
          <g transform="translate(170, 34)">
            {/* Ground shadow */}
            <ellipse cx="150" cy="176" rx="146" ry="14" fill="#12152A" fillOpacity="0.22" />
            {/* Building body */}
            <rect
              x="34"
              y="58"
              width="232"
              height="116"
              rx="14"
              fill={isDark ? '#322C59' : '#FFF3D6'}
              stroke="#18214A"
              strokeWidth="4.5"
            />
            {/* Wooden Sign: BODEGA DE DON PEPE */}
            <rect
              x="58"
              y="8"
              width="184"
              height="34"
              rx="9"
              fill="#6A4FE8"
              stroke="#18214A"
              strokeWidth="4"
            />
            <text
              x="150"
              y="30"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="13.5"
              fontWeight="800"
              fontFamily="sans-serif"
            >
              BODEGA DE DON PEPE
            </text>
            {/* Orange & White Striped Awning */}
            <path
              d="M22 68L36 42H264L278 68Z"
              fill="#FF8A24"
              stroke="#18214A"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <path
              d="M68 42L62 68M112 42L110 68M150 42V68M188 42L190 68M232 42L238 68"
              stroke="#FFF3D6"
              strokeWidth="10"
            />
            {/* Warm glowing shop window in dark mode */}
            <rect
              x="54"
              y="84"
              width="92"
              height="58"
              rx="8"
              fill={isDark ? '#FFC93C' : '#D9EBFF'}
              stroke="#18214A"
              strokeWidth="4"
            />
            {isDark && (
              <rect x="54" y="84" width="92" height="58" rx="8" fill="#FF8A24" fillOpacity="0.25" />
            )}
            {/* Fresh bread buns inside window */}
            <ellipse cx="82" cy="128" rx="13" ry="8" fill="#E88B28" stroke="#8F4200" strokeWidth="2.5" />
            <ellipse cx="106" cy="128" rx="13" ry="8" fill="#F2A600" stroke="#8F4200" strokeWidth="2.5" />
            <ellipse cx="128" cy="128" rx="11" ry="7" fill="#E88B28" stroke="#8F4200" strokeWidth="2.5" />

            {/* Bodega Door */}
            <rect
              x="168"
              y="84"
              width="54"
              height="90"
              rx="8"
              fill="#3D8BFF"
              stroke="#18214A"
              strokeWidth="4"
            />
            <rect
              x="178"
              y="95"
              width="34"
              height="32"
              rx="5"
              fill={isDark ? '#FFC93C' : '#EAF4FF'}
              stroke="#18214A"
              strokeWidth="3"
            />
            <circle cx="212" cy="138" r="4" fill="#FFC93C" stroke="#18214A" strokeWidth="2" />

            {/* Sacks of rice/flour grounded next to door */}
            <ellipse cx="248" cy="162" rx="18" ry="14" fill="#E6C79C" stroke="#18214A" strokeWidth="3.5" />
            <ellipse cx="236" cy="166" rx="15" ry="11" fill="#F5DFC0" stroke="#18214A" strokeWidth="3.5" />

            {/* Wooden fruit crate grounded on left */}
            <rect x="6" y="144" width="38" height="28" rx="5" fill="#C97E36" stroke="#18214A" strokeWidth="3.5" />
            <circle cx="18" cy="142" r="7" fill="#FF5A6E" stroke="#18214A" strokeWidth="2.5" />
            <circle cx="32" cy="142" r="7" fill="#34D399" stroke="#18214A" strokeWidth="2.5" />
          </g>
        </svg>
      </motion.div>

      {/* 2. Grounded Everyday Bodega Props flanking the path (non-distorted, subtle parallax) */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: propsParallaxY }}
        aria-hidden="true"
      >
        {/* Vintage Bodega Scale (left mid) */}
        <svg
          className="hidden sm:block absolute left-5 top-[440px] w-[76px] h-[76px]"
          viewBox="0 0 76 76"
        >
          <ellipse cx="38" cy="68" rx="30" ry="7" fill="#12152A" fillOpacity="0.16" />
          <rect x="18" y="38" width="40" height="28" rx="7" fill="#3D8BFF" stroke="#18214A" strokeWidth="3.5" />
          <circle cx="38" cy="52" r="9" fill="#FFFFFF" stroke="#18214A" strokeWidth="2.5" />
          <path d="M38 52L43 48" stroke="#E8434F" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M16 28H60L54 38H22Z" fill="#FFC93C" stroke="#18214A" strokeWidth="3.5" strokeLinejoin="round" />
        </svg>

        {/* Cash Register (right mid) */}
        <svg
          className="hidden sm:block absolute right-5 top-[770px] w-[82px] h-[78px]"
          viewBox="0 0 82 78"
        >
          <ellipse cx="41" cy="69" rx="34" ry="7" fill="#12152A" fillOpacity="0.16" />
          <rect x="11" y="39" width="60" height="28" rx="6" fill="#6A4FE8" stroke="#18214A" strokeWidth="3.5" />
          <rect x="17" y="21" width="48" height="20" rx="5" fill="#7C63FF" stroke="#18214A" strokeWidth="3.5" />
          <rect x="25" y="25" width="32" height="10" rx="3" fill="#34D399" stroke="#18214A" strokeWidth="2" />
          <rect x="27" y="49" width="28" height="8" rx="3" fill="#FFC93C" stroke="#18214A" strokeWidth="2" />
        </svg>

        {/* Flour Sacks & Bread Basket (left lower) */}
        <svg
          className="hidden sm:block absolute left-6 top-[1110px] w-[80px] h-[74px]"
          viewBox="0 0 80 74"
        >
          <ellipse cx="40" cy="65" rx="32" ry="7" fill="#12152A" fillOpacity="0.16" />
          <ellipse cx="30" cy="51" rx="20" ry="15" fill="#E6C79C" stroke="#18214A" strokeWidth="3.5" />
          <ellipse cx="52" cy="53" rx="18" ry="13" fill="#F5DFC0" stroke="#18214A" strokeWidth="3.5" />
          <rect x="28" y="27" width="24" height="14" rx="4" fill="#FF8A24" stroke="#18214A" strokeWidth="3" />
        </svg>
      </motion.div>

      {/* 3. Thick Winding Dirt Trail SVG (40px surface + 48px border, exact coordinate match with waypoints) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox={`0 0 ${VIEW_W} ${totalHeight}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* Entrance path from Bodega door down to the first node */}
        <path
          d={`M 320 212 C 320 250, ${waypoints[0].x} 250, ${waypoints[0].x} ${waypoints[0].y}`}
          fill="none"
          stroke={dirtBorder}
          strokeWidth="48"
          strokeLinecap="round"
        />
        <path
          d={`M 320 212 C 320 250, ${waypoints[0].x} 250, ${waypoints[0].x} ${waypoints[0].y}`}
          fill="none"
          stroke={dirtFill}
          strokeWidth="40"
          strokeLinecap="round"
        />

        {/* Main trail outer border */}
        {pathSegments.map((seg, i) => (
          <path
            key={`b-${i}`}
            d={seg.d}
            fill="none"
            stroke={dirtBorder}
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
            stroke={dirtFill}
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
            stroke={seg.completed ? unit.accentHex : dirtDash}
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
                <div className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#6A4FE8] text-white text-[11px] font-extrabold uppercase tracking-wider shadow-xs">
                  <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Meta de Unidad 1</span>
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
        const TopicIcon = LESSON_ICONS[idx % LESSON_ICONS.length];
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

            {/* Tactile Node Circle with Progress/Mastery Ring (keeps own TopicIcon!) */}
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
                className={[
                  'relative rounded-full flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC93C] focus-visible:ring-offset-2',
                  isCurrent ? 'w-[94px] h-[94px]' : 'w-[86px] h-[86px]',
                  isMastered
                    ? 'bg-[#6A4FE8] text-white border-4 border-[#FFC93C] shadow-[0_7px_0_#4930B8]'
                    : isCompleted
                    ? 'bg-[#6A4FE8] text-white border-2 border-[#7C63FF] shadow-[0_6px_0_#4930B8]'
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

      {/* 5. Organic Scene Transition Band at the bottom leading to Unit 2 */}
      <div
        className="absolute inset-x-0 bottom-0 h-14 flex items-center justify-center border-t-2 border-dashed border-black/15"
        style={{ backgroundColor: nextGroundFill }}
      >
        <span className="px-3.5 py-1 rounded-full bg-[var(--bg-surface-elevated)]/90 border border-[var(--border-subtle)] text-xs font-extrabold text-[var(--text-secondary)] shadow-xs">
          Siguiente escena · Unidad 2: En mototaxi por el barrio
        </span>
      </div>
    </div>
  );
}
