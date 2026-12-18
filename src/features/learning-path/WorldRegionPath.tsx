import { useEffect, useMemo, useRef, useState } from 'react';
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
import { getWorldRegionConfig } from './worldRegions';

interface WorldRegionPathProps {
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
const HERO_H = 305;
const STEP_Y = 178; // >= 160px vertical spacing so labels, stars & curves never collide

/** Organic alternating left/right zigzag so EVERY lesson has wide open space on the opposite side for its label */
const ZIGZAG_X = [190, 440, 200, 445, 190, 440, 205, 435];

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

interface SampledPoint {
  x: number;
  y: number;
  angleDeg: number;
  completed: boolean;
  index: number;
}

function sampleCubicBezier(
  x0: number,
  y0: number,
  cx1: number,
  cy1: number,
  cx2: number,
  cy2: number,
  x1: number,
  y1: number,
  steps: number,
  completed: boolean,
  startIdx: number
): SampledPoint[] {
  const pts: SampledPoint[] = [];
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const mt = 1 - t;
    const x =
      mt * mt * mt * x0 + 3 * mt * mt * t * cx1 + 3 * mt * t * t * cx2 + t * t * t * x1;
    const y =
      mt * mt * mt * y0 + 3 * mt * mt * t * cy1 + 3 * mt * t * t * cy2 + t * t * t * y1;
    const dx =
      3 * mt * mt * (cx1 - x0) + 6 * mt * t * (cx2 - cx1) + 3 * t * t * (x1 - cx2);
    const dy =
      3 * mt * mt * (cy1 - y0) + 6 * mt * t * (cy2 - cy1) + 3 * t * t * (y1 - cy2);
    const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
    pts.push({ x, y, angleDeg, completed, index: startIdx + i });
  }
  return pts;
}

const AMBIENT_MOTES = [
  { x: 10, y: 16, size: 6, dur: 4.8, delay: 0.2 },
  { x: 86, y: 24, size: 5, dur: 5.4, delay: 1.1 },
  { x: 18, y: 36, size: 7, dur: 6.0, delay: 0.6 },
  { x: 82, y: 46, size: 5, dur: 4.5, delay: 1.7 },
  { x: 12, y: 58, size: 6, dur: 5.8, delay: 0.4 },
  { x: 88, y: 68, size: 7, dur: 5.1, delay: 1.3 },
  { x: 20, y: 78, size: 5, dur: 6.2, delay: 0.9 },
  { x: 78, y: 88, size: 6, dur: 4.9, delay: 2.0 },
];

const VILLA_COBBLE_COLORS = ['#FF8A24', '#3DDC97', '#7C63FF', '#FFC93C', '#3D8BFF'];

export function WorldRegionPath({
  unit,
  allCourseLessons,
  activeLessonIndex,
  completedLessons,
  claimedChests,
  streakDays,
  onSelectLesson,
  onClaimChest,
}: WorldRegionPathProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const theme = useSettingsStore((s) => s.theme);
  const bytePresence = useSettingsStore((s) => s.bytePresence);
  const reducedMotionPref = useSettingsStore((s) => s.reducedMotion);
  const systemReduced = useReducedMotion();
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const reduceMotion = reducedMotionPref || Boolean(systemReduced) || tabHidden;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const heroParallaxY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-10, 14]);
  const midParallaxY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [12, -16]);
  const fgParallaxY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [20, -24]);

  const isDark =
    theme === 'dark' ||
    (theme === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-color-scheme: dark)').matches);

  const region = getWorldRegionConfig(unit.id, unit.courseId);
  const heroImageSrc = isDark ? region.nightImage : region.dayImage;
  const groundGradient = isDark ? region.nightGround : region.dayGround;
  const moteColor = isDark ? region.moteNightColor : region.moteDayColor;

  const unitCompletedCount = unit.lessons.filter((l) => Boolean(completedLessons[l.id])).length;
  const unitAllDone = unit.lessons.length > 0 && unitCompletedCount === unit.lessons.length;
  const midPointIdx = unit.lessons.length >= 4 ? Math.floor(unit.lessons.length / 2) - 1 : -1;

  const midChestId = `chest-mid-${unit.id}`;
  const midChestUnlocked = midPointIdx >= 0 && unitCompletedCount > midPointIdx;
  const midChestClaimed = claimedChests.includes(midChestId);

  const endChestId = `chest-${unit.id}`;
  const endChestClaimed = claimedChests.includes(endChestId);

  const waypoints = useMemo<TrailWaypoint[]>(() => {
    const list: TrailWaypoint[] = [];
    unit.lessons.forEach((lesson, idx) => {
      const wpIdx = list.length;
      list.push({
        kind: 'lesson',
        x: ZIGZAG_X[wpIdx % ZIGZAG_X.length],
        y: HERO_H + 54 + wpIdx * STEP_Y,
        lesson,
        lessonIdx: idx,
      });
      if (idx === midPointIdx) {
        const chestWpIdx = list.length;
        list.push({
          kind: 'mid_chest',
          x: ZIGZAG_X[chestWpIdx % ZIGZAG_X.length],
          y: HERO_H + 54 + chestWpIdx * STEP_Y,
        });
      }
    });
    const endWpIdx = list.length;
    list.push({
      kind: 'end_chest',
      x: 320,
      y: HERO_H + 54 + endWpIdx * STEP_Y,
    });
    return list;
  }, [unit.lessons, midPointIdx]);

  const totalHeight = waypoints[waypoints.length - 1].y + 190;

  const { pathSegments, trailDetails } = useMemo(() => {
    const segs: { d: string; completed: boolean }[] = [];
    const details: SampledPoint[] = [];

    const first = waypoints[0];
    const entryStartY = HERO_H - 36;
    const entryMidY = (entryStartY + first.y) / 2;
    const entryDone = unitCompletedCount > 0;
    segs.push({
      d: `M 320 ${entryStartY} C 320 ${entryMidY}, ${first.x} ${entryMidY}, ${first.x} ${first.y}`,
      completed: entryDone,
    });
    details.push(
      ...sampleCubicBezier(
        320,
        entryStartY,
        320,
        entryMidY,
        first.x,
        entryMidY,
        first.x,
        first.y,
        5,
        entryDone,
        0
      )
    );

    const stepDensity =
      region.trailKind === 'plank_bridge' || region.trailKind === 'harbor_boardwalk' ? 9 : 7;

    waypoints.slice(0, -1).forEach((pt, i) => {
      const next = waypoints[i + 1];
      const midY = (pt.y + next.y) / 2;
      const d = `M ${pt.x} ${pt.y} C ${pt.x} ${midY}, ${next.x} ${midY}, ${next.x} ${next.y}`;
      const completed =
        pt.kind === 'lesson' && pt.lesson
          ? Boolean(completedLessons[pt.lesson.id])
          : pt.kind === 'mid_chest'
          ? midChestUnlocked
          : false;
      segs.push({ d, completed });
      details.push(
        ...sampleCubicBezier(
          pt.x,
          pt.y,
          pt.x,
          midY,
          next.x,
          midY,
          next.x,
          next.y,
          stepDensity,
          completed,
          (i + 1) * 10
        )
      );
    });

    return { pathSegments: segs, trailDetails: details };
  }, [waypoints, completedLessons, midChestUnlocked, unitCompletedCount, region.trailKind]);

  const patternId = `groundTex-${unit.id}-${isDark ? 'd' : 'l'}`;
  const dappleGradId = `dapple-${unit.id}-${isDark ? 'd' : 'l'}`;

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden select-none"
      style={{ height: totalHeight, background: groundGradient }}
    >
      {/* LAYER 0: Seamless Vertically-Repeating Illustrated Ground Texture (Grass, Moss, Flowers, Pebbles & Dappled Shade) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={patternId}
            width="220"
            height="220"
            patternUnits="userSpaceOnUse"
          >
            {/* Soft organic shade patches for subtle tone variation */}
            <ellipse
              cx="52"
              cy="46"
              rx="42"
              ry="24"
              fill={isDark ? '#0B1410' : '#4C5E26'}
              opacity={isDark ? '0.16' : '0.12'}
            />
            <ellipse
              cx="168"
              cy="152"
              rx="48"
              ry="26"
              fill={isDark ? '#FFFFFF' : '#DDE89E'}
              opacity={isDark ? '0.04' : '0.13'}
            />
            <ellipse
              cx="46"
              cy="178"
              rx="34"
              ry="18"
              fill={isDark ? '#0B1410' : '#4C5E26'}
              opacity={isDark ? '0.14' : '0.10'}
            />

            {/* Illustrated grass tufts */}
            <g
              stroke={isDark ? '#213626' : '#485E24'}
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              opacity={isDark ? '0.55' : '0.42'}
            >
              <path d="M28 84Q26 76 22 72M28 84Q29 75 31 70M28 84Q32 77 36 74" />
              <path d="M138 38Q136 31 132 27M138 38Q139 30 142 25M138 38Q143 32 146 29" />
              <path d="M188 118Q185 110 181 106M188 118Q189 109 192 104" />
              <path d="M84 196Q82 188 78 184M84 196Q85 187 88 182M84 196Q89 189 92 186" />
            </g>

            {/* Tiny grounded woodland pebbles */}
            <ellipse cx="102" cy="112" rx="7" ry="4.5" fill={isDark ? '#2D3847' : '#8D967A'} opacity="0.55" />
            <ellipse cx="114" cy="116" rx="4.5" ry="3" fill={isDark ? '#3A4657' : '#A4AC8F'} opacity="0.5" />
            <ellipse cx="176" cy="48" rx="6" ry="3.8" fill={isDark ? '#2D3847' : '#8D967A'} opacity="0.48" />

            {/* Tiny clover / fallen leaves */}
            <circle cx="58" cy="134" r="3.5" fill={isDark ? '#2C4A36' : '#8CA64B'} opacity="0.55" />
            <circle cx="64" cy="137" r="3" fill={isDark ? '#34573E' : '#9EB856'} opacity="0.5" />

            {/* Delicate tiny wildflowers (subtle in day, soft bioluminescent tint in night) */}
            <circle cx="152" cy="86" r="2.6" fill={isDark ? '#FFC93C' : '#FFF4C2'} opacity={isDark ? '0.45' : '0.72'} />
            <circle cx="42" cy="36" r="2.2" fill={isDark ? '#7C63FF' : '#EDE4FF'} opacity={isDark ? '0.45' : '0.68'} />
            <circle cx="196" cy="184" r="2.4" fill={isDark ? '#3DDC97' : '#FFE89E'} opacity={isDark ? '0.45' : '0.7'} />
          </pattern>

          <radialGradient id={dappleGradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={isDark ? '#9BB4FF' : '#FFF7C4'} stopOpacity={isDark ? '0.10' : '0.18'} />
            <stop offset="100%" stopColor={isDark ? '#9BB4FF' : '#FFF7C4'} stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      {/* LAYER 1: Illustrated Hero Backdrop with Soft Bottom Alpha Mask (ZERO Straight Horizontal Cut!) */}
      <motion.div
        className="absolute inset-x-0 top-0 pointer-events-none overflow-hidden"
        style={{
          height: HERO_H + 56,
          y: heroParallaxY,
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 56%, transparent 100%)',
          maskImage: 'linear-gradient(to bottom, black 0%, black 56%, transparent 100%)',
        }}
        aria-hidden="true"
      >
        <img
          src={heroImageSrc}
          alt=""
          loading="lazy"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Region story badge (outside mask so it stays crisp) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 z-10 px-3 py-1 rounded-full bg-black/48 text-white text-[11px] font-extrabold tracking-wide backdrop-blur-[2px] border border-white/15"
      >
        {region.regionBadge}
      </div>

      {/* LAYER 2: Ultra-Soft Diffused Dappled Canopy Light Pools (NO Hard Diagonal Polygons!) */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: midParallaxY }}
        aria-hidden="true"
      >
        <svg className="w-full h-full" viewBox={`0 0 ${VIEW_W} ${totalHeight}`} preserveAspectRatio="none">
          <ellipse cx="170" cy="480" rx="190" ry="130" fill={`url(#${dappleGradId})`} />
          <ellipse cx="470" cy="820" rx="200" ry="140" fill={`url(#${dappleGradId})`} />
          <ellipse cx="210" cy="1180" rx="185" ry="125" fill={`url(#${dappleGradId})`} />
          <ellipse cx="440" cy="1500" rx="190" ry="130" fill={`url(#${dappleGradId})`} />
        </svg>
      </motion.div>

      {/* LAYER 3: Organic Region-Specific Trail (Mossy Stones / Plank Bridge / Temple Flagstones / etc.) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox={`0 0 ${VIEW_W} ${totalHeight}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`byteGlow-${unit.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3DDC97" />
            <stop offset="100%" stopColor={unit.accentHex} />
          </linearGradient>
        </defs>

        {(region.trailKind === 'plank_bridge' || region.trailKind === 'harbor_boardwalk') && (
          <>
            {pathSegments.map((seg, i) => (
              <path
                key={`water-bank-${i}`}
                d={seg.d}
                fill="none"
                stroke={isDark ? '#182A3A' : '#587A6E'}
                strokeWidth="74"
                strokeLinecap="round"
                opacity="0.52"
              />
            ))}
            {pathSegments.map((seg, i) => (
              <path
                key={`water-fill-${i}`}
                d={seg.d}
                fill="none"
                stroke={isDark ? '#204569' : '#5AA9E0'}
                strokeWidth="56"
                strokeLinecap="round"
                opacity="0.72"
              />
            ))}
            {pathSegments.map((seg, i) => (
              <path
                key={`bridge-shadow-${i}`}
                d={seg.d}
                fill="none"
                stroke="#12152A"
                strokeOpacity="0.28"
                strokeWidth="42"
                strokeLinecap="round"
              />
            ))}
            {pathSegments.map((seg, i) =>
              seg.completed ? (
                <path
                  key={`bridge-glow-${i}`}
                  d={seg.d}
                  fill="none"
                  stroke={`url(#byteGlow-${unit.id})`}
                  strokeWidth="46"
                  strokeLinecap="round"
                  opacity="0.34"
                />
              ) : null
            )}
            {trailDetails.map((pt) => (
              <g
                key={`plank-${pt.index}`}
                transform={`translate(${pt.x}, ${pt.y}) rotate(${pt.angleDeg})`}
              >
                <rect
                  x="-5"
                  y="-19"
                  width="10"
                  height="38"
                  rx="3"
                  fill={pt.completed ? '#C98A4B' : isDark ? '#5A4A3E' : '#A97B50'}
                  stroke="#2B1D14"
                  strokeWidth="2"
                />
                {pt.completed && (
                  <rect x="-2" y="-15" width="4" height="30" rx="1.5" fill="#FFE29A" opacity="0.55" />
                )}
              </g>
            ))}
          </>
        )}

        {region.trailKind === 'temple_flagstones' && (
          <>
            {pathSegments.map((seg, i) => (
              <path
                key={`flag-shadow-${i}`}
                d={seg.d}
                fill="none"
                stroke={isDark ? '#141D1B' : '#3E4837'}
                strokeWidth="54"
                strokeLinecap="round"
                opacity="0.52"
              />
            ))}
            {pathSegments.map((seg, i) => (
              <path
                key={`flag-bed-${i}`}
                d={seg.d}
                fill="none"
                stroke={isDark ? '#273532' : '#B5AA88'}
                strokeWidth="44"
                strokeLinecap="round"
                opacity="0.86"
              />
            ))}
            {pathSegments.map((seg, i) =>
              seg.completed ? (
                <path
                  key={`flag-glow-${i}`}
                  d={seg.d}
                  fill="none"
                  stroke={`url(#byteGlow-${unit.id})`}
                  strokeWidth="38"
                  strokeLinecap="round"
                  opacity="0.36"
                />
              ) : null
            )}
            {trailDetails.map((pt) => (
              <g
                key={`slab-${pt.index}`}
                transform={`translate(${pt.x}, ${pt.y}) rotate(${pt.angleDeg})`}
              >
                <rect
                  x="-11"
                  y="-16"
                  width="22"
                  height="32"
                  rx="5"
                  fill={
                    pt.completed
                      ? isDark
                        ? '#3E5C57'
                        : '#E6DCB3'
                      : isDark
                      ? '#2C3D3D'
                      : '#C9C09C'
                  }
                  stroke={isDark ? '#121E20' : '#57523A'}
                  strokeWidth="2.5"
                />
                <path
                  d="M-4 -6H4M-3 0H3M-4 6H4"
                  stroke={pt.completed ? '#3DDC97' : '#7B8A68'}
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity={pt.completed ? 0.88 : 0.45}
                />
              </g>
            ))}
          </>
        )}

        {(region.trailKind === 'moss_stones' ||
          region.trailKind === 'sand_tracks' ||
          region.trailKind === 'color_cobbles' ||
          region.trailKind === 'crystal_walkway') && (
          <>
            {pathSegments.map((seg, i) => (
              <path
                key={`earth-shadow-${i}`}
                d={seg.d}
                fill="none"
                stroke={isDark ? '#18241C' : '#4C5C28'}
                strokeWidth="52"
                strokeLinecap="round"
                opacity="0.48"
              />
            ))}
            {pathSegments.map((seg, i) => (
              <path
                key={`earth-bed-${i}`}
                d={seg.d}
                fill="none"
                stroke={
                  region.trailKind === 'sand_tracks'
                    ? isDark
                      ? '#3C2E52'
                      : '#DFB668'
                    : isDark
                    ? '#2F3D34'
                    : '#A69D7C'
                }
                strokeWidth="42"
                strokeLinecap="round"
                opacity="0.82"
              />
            ))}
            {pathSegments.map((seg, i) =>
              seg.completed ? (
                <path
                  key={`moss-glow-${i}`}
                  d={seg.d}
                  fill="none"
                  stroke={`url(#byteGlow-${unit.id})`}
                  strokeWidth="36"
                  strokeLinecap="round"
                  opacity="0.38"
                />
              ) : null
            )}
            {trailDetails.map((pt) => {
              const rx = 11 + (pt.index % 3) * 2;
              const ry = 14 + ((pt.index + 1) % 3) * 2;
              const accentColor =
                region.trailKind === 'color_cobbles'
                  ? VILLA_COBBLE_COLORS[pt.index % VILLA_COBBLE_COLORS.length]
                  : region.trailKind === 'crystal_walkway'
                  ? '#3D8BFF'
                  : pt.completed
                  ? '#3DDC97'
                  : '#6C8F4B';
              return (
                <g
                  key={`stone-${pt.index}`}
                  transform={`translate(${pt.x}, ${pt.y}) rotate(${pt.angleDeg})`}
                >
                  <ellipse cx="0" cy="2" rx={rx} ry={ry} fill="#12152A" fillOpacity="0.24" />
                  <ellipse
                    cx="0"
                    cy="0"
                    rx={rx}
                    ry={ry}
                    fill={
                      pt.completed
                        ? isDark
                          ? '#55685F'
                          : '#DFE3D3'
                        : isDark
                        ? '#3B4843'
                        : '#C4C8B4'
                    }
                    stroke={isDark ? '#1A2422' : '#4E5B3F'}
                    strokeWidth="2.5"
                  />
                  <ellipse
                    cx="-2"
                    cy="-4"
                    rx={rx * 0.48}
                    ry={ry * 0.35}
                    fill={accentColor}
                    opacity={pt.completed ? 0.72 : 0.45}
                  />
                </g>
              );
            })}
          </>
        )}
      </svg>

      {/* LAYER 4: Grounded Woodland Flora, Bushes, Mushrooms & Mossy Rocks along the ENTIRE Trail */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: fgParallaxY }}
        aria-hidden="true"
      >
        {/* 1. Left upper-mid: Fern cluster + mossy boulder */}
        <motion.svg
          animate={reduceMotion ? undefined : { rotate: [-1.5, 1.5, -1.5] }}
          transition={reduceMotion ? undefined : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: 'left bottom' }}
          className="hidden sm:block absolute -left-3 top-[410px] w-[88px] h-[96px]"
          viewBox="0 0 88 96"
        >
          <path d="M4 90C18 60 36 42 66 28C48 52 32 72 22 92Z" fill={isDark ? '#244C3B' : '#4E7D34'} stroke="#1A2E1E" strokeWidth="3" />
          <path d="M2 88C14 52 24 26 42 10C34 40 24 68 14 90Z" fill={isDark ? '#32664C' : '#65963E'} stroke="#1A2E1E" strokeWidth="3" />
          <ellipse cx="24" cy="84" rx="22" ry="11" fill={isDark ? '#445258' : '#96A087'} stroke="#232E28" strokeWidth="3" />
        </motion.svg>

        {/* 2. Right mid: Woodland shrub + tiny red/glowing mushrooms */}
        <svg
          className="hidden sm:block absolute -right-2 top-[670px] w-[92px] h-[86px]"
          viewBox="0 0 92 86"
        >
          <ellipse cx="64" cy="74" rx="30" ry="9" fill="#12152A" fillOpacity="0.22" />
          <circle cx="68" cy="54" r="24" fill={isDark ? '#214235' : '#4C7A33'} stroke="#1A2E1E" strokeWidth="3" />
          <circle cx="48" cy="60" r="17" fill={isDark ? '#2C5944' : '#62913E'} stroke="#1A2E1E" strokeWidth="3" />
          {/* Two little woodland mushrooms */}
          <rect x="26" y="61" width="6" height="12" rx="2" fill="#FFF3D6" stroke="#2B1D14" strokeWidth="2" />
          <path d="M18 62C18 53 39 53 39 62Z" fill={isDark ? '#3DDC97' : '#E8534A'} stroke="#2B1D14" strokeWidth="2.4" />
          <circle cx="26" cy="58" r="1.8" fill="#FFF3D6" />
          <circle cx="32" cy="59" r="1.4" fill="#FFF3D6" />
        </svg>

        {/* 3. Left lower-mid: Mossy stones + wildflowers */}
        <svg
          className="hidden sm:block absolute left-2 top-[960px] w-[84px] h-[72px]"
          viewBox="0 0 84 72"
        >
          <ellipse cx="36" cy="60" rx="30" ry="8" fill="#12152A" fillOpacity="0.22" />
          <ellipse cx="30" cy="48" rx="22" ry="15" fill={isDark ? '#445059' : '#969E86'} stroke="#232E28" strokeWidth="3" />
          <path d="M16 42Q30 32 44 40" stroke={isDark ? '#3DDC97' : '#7CA846'} strokeWidth="5" strokeLinecap="round" opacity="0.7" />
          <ellipse cx="54" cy="54" rx="14" ry="10" fill={isDark ? '#38434D' : '#858E76'} stroke="#232E28" strokeWidth="2.8" />
          <circle cx="58" cy="40" r="4" fill="#FFC93C" stroke="#5A3A00" strokeWidth="1.8" />
          <circle cx="66" cy="46" r="3.5" fill="#FFF4D6" stroke="#5A3A00" strokeWidth="1.6" />
        </svg>

        {/* 4. Right lower: Swaying fern fronds + bush */}
        <motion.svg
          animate={reduceMotion ? undefined : { rotate: [1.5, -1.5, 1.5] }}
          transition={reduceMotion ? undefined : { duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: 'right bottom' }}
          className="hidden sm:block absolute -right-3 top-[1230px] w-[90px] h-[96px]"
          viewBox="0 0 90 96"
        >
          <path d="M86 90C70 60 52 40 22 26C40 52 56 72 66 92Z" fill={isDark ? '#244C3B' : '#4E7D34'} stroke="#1A2E1E" strokeWidth="3" />
          <path d="M88 88C74 52 64 24 46 10C54 40 64 68 74 90Z" fill={isDark ? '#32664C' : '#65963E'} stroke="#1A2E1E" strokeWidth="3" />
          <ellipse cx="66" cy="84" rx="22" ry="11" fill={isDark ? '#445258' : '#96A087'} stroke="#232E28" strokeWidth="3" />
        </motion.svg>
      </motion.div>

      {/* LAYER 5: Ambient Fireflies (Night) / Butterflies & Sunlit Motes (Day) — Paused in background & reducedMotion */}
      {!reduceMotion && (
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          {AMBIENT_MOTES.map((mote, i) => (
            <motion.span
              key={i}
              animate={{
                y: [0, -18, 4, 0],
                x: [0, i % 2 === 0 ? 10 : -10, 0],
                opacity: isDark ? [0.28, 0.95, 0.35, 0.28] : [0.22, 0.7, 0.25, 0.22],
                scale: [0.85, 1.2, 0.9, 0.85],
              }}
              transition={{
                duration: mote.dur,
                delay: mote.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full"
              style={{
                left: `${mote.x}%`,
                top: `${mote.y}%`,
                width: mote.size,
                height: mote.size,
                backgroundColor: moteColor,
                boxShadow: `0 0 ${isDark ? '12px 3px' : '8px 2px'} ${moteColor}99`,
              }}
            />
          ))}

          {/* Gentle fluttering woodland butterfly in Day mode */}
          {!isDark && (
            <motion.svg
              animate={{ x: [0, 34, 12, -20, 0], y: [0, -24, -10, -28, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute left-[14%] top-[46%] w-7 h-7 opacity-85"
              viewBox="0 0 28 28"
            >
              <ellipse cx="10" cy="12" rx="6" ry="4.5" transform="rotate(-22 10 12)" fill="#FFC93C" stroke="#4D2E00" strokeWidth="1.6" />
              <ellipse cx="18" cy="12" rx="6" ry="4.5" transform="rotate(22 18 12)" fill="#FF8A24" stroke="#4D2E00" strokeWidth="1.6" />
              <ellipse cx="14" cy="14" rx="1.6" ry="5" fill="#2A1500" />
            </motion.svg>
          )}
        </div>
      )}

      {/* LAYER 6: Interactive Waypoints (Side-Aligned Labels with Extra Breathing Margin from Trail, Chests & Byte) */}
      {waypoints.map((wp, wpIdx) => {
        const leftPct = `${(wp.x / VIEW_W) * 100}%`;

        if (wp.kind === 'mid_chest' || wp.kind === 'end_chest') {
          const isEnd = wp.kind === 'end_chest';
          const chestId = isEnd ? endChestId : midChestId;
          const unlocked = isEnd ? unitAllDone : midChestUnlocked;
          const claimed = isEnd ? endChestClaimed : midChestClaimed;
          const gems = isEnd ? unit.chestRewardGems : 15;
          const label = isEnd ? region.chestTitle : `Cofre escondido · Unidad ${unit.order}`;
          const chestOnLeft = wp.x < 300;

          return (
            <div
              key={chestId}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center"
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
                    : 'bg-[var(--bg-surface-elevated)] border-[var(--border-strong)] text-[var(--text-muted)] opacity-90 cursor-not-allowed',
                ].join(' ')}
              >
                <Gift className="w-9 h-9" aria-hidden="true" />
              </motion.button>

              {isEnd ? (
                <div className="absolute top-[86px] flex flex-col items-center gap-1.5 whitespace-nowrap">
                  <span className="px-3 py-1 rounded-[12px] bg-[var(--bg-surface-elevated)]/92 backdrop-blur-[2px] border border-[var(--border-subtle)] text-xs font-extrabold text-[var(--text-primary)] shadow-xs">
                    {claimed ? 'Tesoro reclamado' : `+${gems} gemas`}
                  </span>
                  <div
                    className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-white text-[11px] font-extrabold uppercase tracking-wider shadow-sm"
                    style={{ backgroundColor: unit.accentHex }}
                  >
                    <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{region.landmarkTitle}</span>
                  </div>
                </div>
              ) : (
                <span
                  className={[
                    'absolute top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-[12px] bg-[var(--bg-surface-elevated)]/92 backdrop-blur-[2px] border border-[var(--border-subtle)] text-xs font-extrabold text-[var(--text-primary)] whitespace-nowrap shadow-xs',
                    chestOnLeft ? 'left-[104px]' : 'right-[104px]',
                  ].join(' ')}
                >
                  {claimed ? 'Cofre abierto' : `Cofre escondido · +${gems} gemas`}
                </span>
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
        const nodeIsLeft = wp.x < 320;

        return (
          <div
            key={lesson.id}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center"
            style={{ left: leftPct, top: wp.y }}
          >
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

            <div className="relative flex items-center justify-center">
              {isCurrent && !reduceMotion && (
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 1.26, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-0 rounded-full bg-[#3DDC97]/45 pointer-events-none"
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
                        boxShadow: `0 7px 0 ${region.accentDepth}`,
                      }
                    : isCompleted
                    ? {
                        backgroundColor: unit.accentHex,
                        boxShadow: `0 6px 0 ${region.accentDepth}`,
                      }
                    : undefined
                }
                className={[
                  'relative rounded-full flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC93C] focus-visible:ring-offset-2',
                  isCurrent ? 'w-[94px] h-[94px]' : 'w-[86px] h-[86px]',
                  isMastered
                    ? 'text-white border-4 border-[#FFC93C]'
                    : isCompleted
                    ? 'text-white border-2 border-white/35'
                    : isCurrent
                    ? 'bg-[#2672F0] text-white border-4 border-white shadow-[0_7px_0_#174EB0]'
                    : 'bg-[var(--bg-surface-elevated)]/92 text-[var(--text-muted)] border-2 border-[var(--border-strong)] shadow-[0_5px_0_var(--border-strong)] cursor-not-allowed',
                ].join(' ')}
              >
                {isUnlocked ? (
                  <>
                    {isCurrent ? (
                      <Play className="w-9 h-9 fill-current ml-1" aria-hidden="true" />
                    ) : (
                      <TopicIcon className="w-9 h-9" aria-hidden="true" />
                    )}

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

            {/* Side-Aligned Label + Stars with clean breathing margin so it NEVER touches or covers the trail */}
            {isCurrent && bytePresence !== 'summary_only' ? (
              <div
                className={[
                  'absolute top-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5',
                  nodeIsLeft
                    ? 'left-[114px] sm:left-[126px]'
                    : 'right-[114px] sm:right-[126px]',
                ].join(' ')}
              >
                <div className="hidden sm:block">
                  <Mascot
                    mood={streakDays >= 3 ? 'racha_aumenta' : 'saludo'}
                    size={136}
                    followCursor
                  />
                </div>
                <div className="sm:hidden">
                  <Mascot
                    mood={streakDays >= 3 ? 'racha_aumenta' : 'saludo'}
                    size={94}
                    followCursor={false}
                  />
                </div>
                <span className="px-3 py-1.5 rounded-[12px] bg-[var(--bg-surface-elevated)]/92 backdrop-blur-[3px] border border-[var(--border-subtle)] text-xs sm:text-sm font-extrabold text-[var(--text-primary)] text-center leading-tight max-w-[155px] sm:max-w-[210px] shadow-xs">
                  {lesson.title}
                </span>
              </div>
            ) : (
              <div
                className={[
                  'absolute top-1/2 -translate-y-1/2 flex flex-col gap-1',
                  nodeIsLeft
                    ? 'left-[110px] sm:left-[122px] items-start text-left'
                    : 'right-[110px] sm:right-[122px] items-end text-right',
                ].join(' ')}
              >
                <span
                  className={[
                    'px-3 py-1.5 rounded-[14px] backdrop-blur-[3px] border text-xs sm:text-sm font-extrabold leading-tight w-[144px] sm:w-[205px] shadow-xs',
                    isDark
                      ? 'bg-[#1D243C]/88 border-white/15 text-[#F1F3FF]'
                      : 'bg-[#FFFFFF]/90 border-[#18214A]/14 text-[#18214A]',
                    !isUnlocked ? 'opacity-80' : '',
                  ].join(' ')}
                >
                  {lesson.title}
                </span>
                {isCompleted && (
                  <div className="flex items-center gap-0.5 px-1">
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
            )}
          </div>
        );
      })}

      {/* Soft Gradient Region Transition Footer (No Hard Cut Line!) */}
      <div
        className="absolute inset-x-0 bottom-0 h-20 flex items-end justify-center pb-4 px-4"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, transparent 0%, rgba(12, 18, 28, 0.72) 100%)'
            : 'linear-gradient(180deg, transparent 0%, rgba(28, 38, 18, 0.34) 100%)',
        }}
      >
        <span className="px-4 py-1.5 rounded-full bg-[var(--bg-surface-elevated)]/94 backdrop-blur-[2px] border border-[var(--border-subtle)] text-xs font-extrabold text-[var(--text-primary)] text-center truncate max-w-full shadow-sm">
          {region.nextRegionLabel}
        </span>
      </div>
    </div>
  );
}
