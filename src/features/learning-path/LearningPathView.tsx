import { Fragment, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Box,
  Calculator,
  Check,
  ChevronRight,
  Clock,
  Code2,
  Compass,
  Crown,
  Database,
  Gift,
  GitBranch,
  Globe,
  Layout,
  Lock,
  MessageSquare,
  Play,
  Repeat,
  Rocket,
  Snowflake,
  Sparkles,
  Star,
  Terminal,
  X,
  Zap,
} from 'lucide-react';
import { COURSES, getCourseById } from '@content/catalog';
import { getRunnerForLanguage } from '@/core/runners';
import type { Lesson } from '@/features/exercises/schema';
import { PlacementTestModal } from '@/features/placement/PlacementTestModal';
import { BodegaUnitScenePath } from './BodegaUnitScenePath';
import { UnitSceneIllustration } from './UnitSceneIllustration';
import { getTodayXp, useProgressStore } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { Button } from '@/shared/components/Button';
import { Card } from '@/shared/components/Card';
import { ChestModal } from '@/shared/components/ChestModal';
import { Mascot } from '@/shared/components/Mascot';
import { Modal } from '@/shared/components/Modal';
import { XPBadge } from '@/shared/components/XPBadge';
import { useToastStore } from '@/shared/components/useToastStore';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

/** Winding S-curve horizontal offsets (px from center axis) */
const S_CURVE_OFFSETS = [0, -104, -76, 84, 108, 16, -84];
const ROW_STEP_PX = 148;

const COURSE_STYLE: Record<
  string,
  { color: string; depth: string; icon: typeof Sparkles }
> = {
  fundamentos: { color: '#6A4FE8', depth: '#4930B8', icon: Sparkles },
  python: { color: '#129A67', depth: '#0A6E48', icon: Terminal },
  javascript: { color: '#D98A00', depth: '#9E6200', icon: Zap },
  'html-css': { color: '#E86F0C', depth: '#A84B00', icon: Layout },
  sql: { color: '#2672F0', depth: '#174EB0', icon: Database },
  'apis-rest': { color: '#4B5BF0', depth: '#2F3DB5', icon: Globe },
};

function getLessonTopicIcon(lesson: Lesson, index: number) {
  if (lesson.isMiniProject) return Rocket;
  const t = lesson.title.toLowerCase();
  if (t.includes('print') || t.includes('mensaje')) return MessageSquare;
  if (t.includes('variable') || t.includes('guardar')) return Box;
  if (t.includes('cuenta') || t.includes('presupuesto')) return Calculator;
  if (t.includes('if') || t.includes('elif') || t.includes('decisi')) return GitBranch;
  if (t.includes('for') || t.includes('while') || t.includes('bucle') || t.includes('repetir')) {
    return Repeat;
  }
  const fallbacks = [Sparkles, MessageSquare, Box, Code2, GitBranch, Rocket];
  return fallbacks[index % fallbacks.length];
}

function darkenHex(hex: string): string {
  if (hex === '#6A4FE8') return '#4930B8';
  if (hex === '#2672F0') return '#174EB0';
  if (hex === '#15935F' || hex === '#129A67') return '#0A6E48';
  if (hex === '#D9640A' || hex === '#E86F0C') return '#9C4400';
  return '#18214A';
}

interface LearningPathViewProps {
  onStartLesson?: (lesson: Lesson, isPracticeMode?: boolean) => void;
}

export function LearningPathView({ onStartLesson }: LearningPathViewProps = {}) {
  const activeCourseId = useProgressStore((s) => s.activeCourseId);
  const setActiveCourse = useProgressStore((s) => s.setActiveCourse);
  const completedLessons = useProgressStore((s) => s.completedLessons);
  const claimedChests = useProgressStore((s) => s.claimedChests);
  const claimChest = useProgressStore((s) => s.claimChest);
  const dailyXp = useProgressStore((s) => s.dailyXp);
  const dailyXpDate = useProgressStore((s) => s.dailyXpDate);
  const streakDays = useProgressStore((s) => s.streakDays);
  const streakFreezes = useProgressStore((s) => s.streakFreezes);
  const syncHeartRegeneration = useProgressStore((s) => s.syncHeartRegeneration);

  const dailyGoalXp = useSettingsStore((s) => s.dailyGoalXp);
  const bytePresence = useSettingsStore((s) => s.bytePresence);
  const placementDismissed = useSettingsStore((s) => s.placementDismissed);
  const dismissPlacement = useSettingsStore((s) => s.dismissPlacement);

  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [openedChest, setOpenedChest] = useState<{ label: string; gems: number } | null>(null);
  const [showPlacement, setShowPlacement] = useState(false);
  const pushToast = useToastStore((s) => s.push);

  useEffect(() => {
    syncHeartRegeneration();
  }, [syncHeartRegeneration]);

  const course = getCourseById(activeCourseId);
  const isGuidedOnlyCourse =
    getRunnerForLanguage(course.language)?.id === 'remote-runner' ||
    course.language === 'http' ||
    course.language === 'pseudocode';

  const todayXp = getTodayXp(dailyXp, dailyXpDate);
  const cappedTodayXp = Math.min(todayXp, dailyGoalXp);
  const bonusTodayXp = Math.max(0, todayXp - dailyGoalXp);
  const dailyGoalPct = Math.min(100, (todayXp / Math.max(1, dailyGoalXp)) * 100);

  const allLessons = course.units.flatMap((u) => u.lessons);
  const firstUncompletedIndex = allLessons.findIndex((l) => !completedLessons[l.id]);
  const activeLessonIndex =
    firstUncompletedIndex === -1 ? Math.max(0, allLessons.length - 1) : firstUncompletedIndex;

  const totalCompletedAcrossAll = Object.keys(completedLessons).length;
  const showPlacementCard =
    !placementDismissed &&
    totalCompletedAcrossAll < 4 &&
    (course.id === 'fundamentos' || course.id === 'python');

  const handleClaimChest = (chestId: string, gems: number, unlocked: boolean, label: string) => {
    if (!unlocked) return;
    const claimed = claimChest(chestId, gems);
    if (claimed) {
      soundEngine.chestOpen();
      haptics.success();
      setOpenedChest({ label, gems });
      pushToast(`Cofre abierto: +${gems} gemas añadidas a tu cuenta.`, 'success');
    }
  };

  // Ring geometry for compact Daily Goal banner
  const miniRingR = 22;
  const miniRingC = 2 * Math.PI * miniRingR;
  const miniRingOffset = miniRingC * (1 - dailyGoalPct / 100);

  return (
    <div className="space-y-6">
      {/* 1. Vibrant Course Switcher Tabs with per-course color, icon & mini progress ring */}
      <section aria-label="Selector de curso y lenguaje">
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 -mx-1 px-1">
          {COURSES.map((item) => {
            const isSelected = item.id === course.id;
            const style = COURSE_STYLE[item.id] ?? COURSE_STYLE.fundamentos;
            const Icon = style.icon;
            const totalInCourse = item.units.reduce((acc, u) => acc + u.lessons.length, 0);
            const doneInCourse = item.units.reduce(
              (acc, u) => acc + u.lessons.filter((l) => Boolean(completedLessons[l.id])).length,
              0
            );
            const pct = totalInCourse > 0 ? Math.round((doneInCourse / totalInCourse) * 100) : 0;
            const r = 9;
            const c = 2 * Math.PI * r;
            const dashOffset = c * (1 - pct / 100);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundEngine.tap();
                  setActiveCourse(item.id);
                }}
                aria-pressed={isSelected}
                style={
                  isSelected
                    ? {
                        backgroundColor: style.color,
                        borderColor: style.color,
                        borderBottomColor: style.depth,
                      }
                    : undefined
                }
                className={[
                  'shrink-0 inline-flex items-center gap-2.5 px-4 py-2.5 min-h-[48px] rounded-[16px] text-sm font-extrabold border-2 border-b-4 transition-all cursor-pointer active:translate-y-[2px] active:border-b-2',
                  isSelected
                    ? 'text-white shadow-[var(--shadow-md)]'
                    : 'bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)] border-b-[var(--border-strong)] hover:-translate-y-0.5',
                ].join(' ')}
              >
                <Icon
                  className="w-4 h-4 shrink-0"
                  style={{ color: isSelected ? '#FFFFFF' : style.color }}
                  aria-hidden="true"
                />
                <span>{item.shortTitle}</span>

                {totalInCourse > 0 && (
                  <span
                    className="relative inline-flex items-center justify-center w-6 h-6 shrink-0"
                    title={`${pct}% completado`}
                  >
                    <svg className="w-6 h-6 -rotate-90" viewBox="0 0 24 24" aria-hidden="true">
                      <circle
                        cx="12"
                        cy="12"
                        r={r}
                        fill="none"
                        stroke={isSelected ? 'rgba(255,255,255,0.28)' : 'var(--progress-track)'}
                        strokeWidth="3"
                      />
                      <circle
                        cx="12"
                        cy="12"
                        r={r}
                        fill="none"
                        stroke={isSelected ? '#FFFFFF' : style.color}
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeDasharray={c}
                        strokeDashoffset={dashOffset}
                      />
                    </svg>
                    <span className="sr-only">{pct}%</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Daily Goal Strip with Orange Progress Ring (compact on desktop, prominent on mobile) */}
      <div className="xl:hidden rounded-[20px] bg-[var(--bg-surface-elevated)] border-2 border-[var(--border-subtle)] p-4 shadow-[var(--shadow-sm)] flex items-center gap-4">
        <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
          <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56" aria-hidden="true">
            <circle
              cx="28"
              cy="28"
              r={miniRingR}
              fill="none"
              stroke="var(--progress-track)"
              strokeWidth="6"
            />
            <circle
              cx="28"
              cy="28"
              r={miniRingR}
              fill="none"
              stroke="#F27A0E"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={miniRingC}
              strokeDashoffset={miniRingOffset}
            />
          </svg>
          <span className="absolute text-[11px] font-extrabold">{Math.round(dailyGoalPct)}%</span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-extrabold">Meta diaria</span>
            <div className="flex items-center gap-2">
              {streakFreezes > 0 && (
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[var(--brand-primary)]">
                  <Snowflake className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{streakFreezes}</span>
                </span>
              )}
              <span className="text-sm font-extrabold text-[var(--action-primary)]">
                {cappedTodayXp} / {dailyGoalXp} XP
              </span>
            </div>
          </div>
          <p className="text-xs font-semibold text-[var(--text-secondary)] mt-0.5">
            {bonusTodayXp > 0
              ? `¡Meta cumplida! +${bonusTodayXp} XP de bonus hoy.`
              : 'Completa una lección corta de 3 a 5 minutos hoy.'}
          </p>
        </div>
      </div>

      {/* 3. Dismissible Placement Test Card (auto-hides if dismissed or >= 4 lessons done) */}
      {showPlacementCard && (
        <div className="relative rounded-[20px] bg-[var(--brand-secondary-soft)] border-2 border-[var(--brand-secondary)]/35 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 pr-6 sm:pr-0">
            <div className="w-12 h-12 rounded-[14px] bg-[var(--brand-secondary)] text-white flex items-center justify-center shrink-0 shadow-sm">
              <Compass className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-base font-extrabold">¿Ya sabes algo de programación?</p>
              <p className="text-sm text-[var(--text-secondary)]">
                Haz la prueba opcional de 9 preguntas para saltar las lecciones que ya dominas.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                soundEngine.tap();
                setShowPlacement(true);
              }}
            >
              Prueba de nivel
            </Button>
            <button
              type="button"
              onClick={() => {
                soundEngine.tap();
                dismissPlacement();
              }}
              aria-label="Ocultar prueba de nivel"
              className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-black/10 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <PlacementTestModal open={showPlacement} onClose={() => setShowPlacement(false)} />

      {/* 4. Winding S-Curve Units Path */}
      {course.units.length === 0 ? (
        <Card variant="elevated" className="p-8 text-center space-y-4">
          <Mascot mood="pensando" size={110} className="mx-auto" />
          <h2 className="text-xl font-extrabold">{course.title}</h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md mx-auto">
            {course.description} Muy pronto podrás practicar esta ruta paso a paso con Byte.
          </p>
          <div className="pt-2">
            <Button variant="primary" onClick={() => setActiveCourse('fundamentos')}>
              Volver a Fundamentos
            </Button>
          </div>
        </Card>
      ) : (
        <div className="space-y-10">
          {course.units.map((unit) => {
            const unitCompletedCount = unit.lessons.filter(
              (l) => Boolean(completedLessons[l.id])
            ).length;
            const unitPct =
              unit.lessons.length > 0
                ? Math.round((unitCompletedCount / unit.lessons.length) * 100)
                : 0;
            const unitAllDone =
              unit.lessons.length > 0 && unitCompletedCount === unit.lessons.length;
            const unitDepth = darkenHex(unit.accentHex);

            const midPointIdx =
              unit.lessons.length >= 4 ? Math.floor(unit.lessons.length / 2) - 1 : -1;
            const midChestId = `chest-mid-${unit.id}`;
            const midChestUnlocked = midPointIdx >= 0 && unitCompletedCount > midPointIdx;
            const midChestClaimed = claimedChests.includes(midChestId);

            const endChestId = `chest-${unit.id}`;
            const endChestClaimed = claimedChests.includes(endChestId);

            // Build smooth cubic Bezier S-curve trail points connecting unit lessons
            const trailPoints = unit.lessons.map((_, idx) => ({
              x: 210 + S_CURVE_OFFSETS[idx % S_CURVE_OFFSETS.length],
              y: 54 + idx * ROW_STEP_PX,
            }));
            const svgHeight = Math.max(180, unit.lessons.length * ROW_STEP_PX);

            return (
              <section
                key={unit.id}
                aria-labelledby={`unit-title-${unit.id}`}
                className="rounded-[26px] border-2 border-[var(--border-subtle)] overflow-hidden shadow-[var(--shadow-sm)]"
                style={{
                  backgroundColor: `${unit.accentHex}10`,
                }}
              >
                {/* Sticky Vibrant Unit Header with Large Left Illustration */}
                <div
                  className="sticky top-14 lg:top-0 z-10 p-4 sm:p-5 text-white shadow-[var(--shadow-md)] border-b-4"
                  style={{
                    backgroundColor: unit.accentHex,
                    borderBottomColor: unitDepth,
                  }}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="shrink-0 p-1.5 rounded-[18px] bg-white/15 shadow-xs">
                        <UnitSceneIllustration unitId={unit.id} size={64} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold uppercase tracking-wider opacity-90 flex items-center gap-2">
                          <span>
                            Unidad {unit.order} · {course.shortTitle}
                          </span>
                          {isGuidedOnlyCourse && (
                            <span className="px-2 py-0.5 rounded-full bg-black/20 text-[10px] font-extrabold">
                              Práctica guiada
                            </span>
                          )}
                        </p>
                        <h2
                          id={`unit-title-${unit.id}`}
                          className="text-xl sm:text-2xl font-extrabold mt-0.5 truncate"
                        >
                          {unit.title}
                        </h2>
                        <p className="text-xs sm:text-sm opacity-90 mt-0.5 line-clamp-2 max-w-xl">
                          {unit.description}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 px-3.5 py-1.5 rounded-full bg-black/20 text-sm font-extrabold">
                      {unitCompletedCount}/{unit.lessons.length}
                    </span>
                  </div>

                  {/* Thick bright unit progress bar (white on unit color, NEVER green) */}
                  <div className="mt-3.5 h-3.5 w-full rounded-full bg-black/25 overflow-hidden p-0.5">
                    <div
                      className="h-full rounded-full bg-white transition-all duration-300"
                      style={{ width: `${Math.max(unitPct, 3)}%` }}
                    />
                  </div>
                </div>

                {/* Unit 1 (Fundamentos): Option C Illustrated Bodega Scene + Connected Zigzag Dirt Trail */}
                {unit.id === 'fund-u1' ? (
                  <BodegaUnitScenePath
                    unit={unit}
                    allCourseLessons={allLessons}
                    activeLessonIndex={activeLessonIndex}
                    completedLessons={completedLessons}
                    claimedChests={claimedChests}
                    streakDays={streakDays}
                    onSelectLesson={setSelectedLesson}
                    onClaimChest={handleClaimChest}
                  />
                ) : (
                  /* Winding S-Curve Trail Canvas + Flanking Everyday Scene Illustrations */
                  <div className="relative py-8 px-4">
                  {/* Side Scene Props on wide screens */}
                  <div
                    className="hidden sm:block absolute left-6 top-20 opacity-90 pointer-events-none"
                    aria-hidden="true"
                  >
                    <UnitSceneIllustration unitId={unit.id} size={86} />
                  </div>
                  <div
                    className="hidden sm:block absolute right-6 bottom-28 opacity-90 pointer-events-none"
                    aria-hidden="true"
                  >
                    <UnitSceneIllustration unitId={unit.id} size={86} />
                  </div>

                  <div
                    className="relative mx-auto w-full max-w-[420px]"
                    style={{ minHeight: svgHeight }}
                  >
                    {/* Smooth S-Curve SVG Trail behind nodes */}
                    <svg
                      className="absolute inset-0 w-full h-full pointer-events-none"
                      viewBox={`0 0 420 ${svgHeight}`}
                      preserveAspectRatio="xMidYMin meet"
                      aria-hidden="true"
                    >
                      {trailPoints.slice(0, -1).map((pt, i) => {
                        const next = trailPoints[i + 1];
                        const midY = (pt.y + next.y) / 2;
                        const d = `M ${pt.x} ${pt.y} C ${pt.x} ${midY}, ${next.x} ${midY}, ${next.x} ${next.y}`;
                        const segDone = Boolean(completedLessons[unit.lessons[i].id]);
                        return (
                          <path
                            key={i}
                            d={d}
                            fill="none"
                            stroke={unit.accentHex}
                            strokeWidth="12"
                            strokeLinecap="round"
                            strokeDasharray={segDone ? undefined : '14 14'}
                            opacity={segDone ? 0.85 : 0.28}
                          />
                        );
                      })}
                    </svg>

                    {/* Lesson Nodes positioned along the S-curve */}
                    <div className="relative z-10 flex flex-col items-center">
                      {unit.lessons.map((lesson, idx) => {
                        const globalIdx = allLessons.findIndex((l) => l.id === lesson.id);
                        const record = completedLessons[lesson.id];
                        const isCompleted = Boolean(record);
                        const isMastered = record?.masteryLevel === 2;
                        const isCurrent = globalIdx === activeLessonIndex && !isCompleted;
                        const isUnlocked = isCompleted || globalIdx <= activeLessonIndex;
                        const offsetX = S_CURVE_OFFSETS[idx % S_CURVE_OFFSETS.length];
                        const TopicIcon = getLessonTopicIcon(lesson, idx);
                        const byteOnLeft = offsetX > 15;

                        return (
                          <Fragment key={lesson.id}>
                            <motion.div
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{
                                type: 'spring',
                                stiffness: 300,
                                damping: 24,
                                delay: idx * 0.04,
                              }}
                              className="relative flex flex-col items-center justify-center"
                              style={{
                                height: ROW_STEP_PX,
                                transform: `translateX(${offsetX}px)`,
                              }}
                            >
                              {/* Floating "¡Empezar!" balloon above current node */}
                              {isCurrent && (
                                <motion.div
                                  animate={{ y: [0, -5, 0] }}
                                  transition={{
                                    duration: 1.8,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                  }}
                                  className="mb-2 px-3.5 py-1 rounded-full bg-[var(--action-primary)] text-[var(--action-primary-text)] border-b-2 border-[var(--action-primary-depth)] text-xs font-extrabold uppercase tracking-wider shadow-[var(--shadow-sm)]"
                                >
                                  ¡Empezar!
                                </motion.div>
                              )}

                              {/* Large Protagonist Byte standing right beside the current node! */}
                              {isCurrent && bytePresence !== 'summary_only' && (
                                <div
                                  className={[
                                    'hidden sm:flex flex-col items-center gap-1 absolute top-1/2 -translate-y-1/2 pointer-events-auto',
                                    byteOnLeft ? 'right-[108px]' : 'left-[108px]',
                                  ].join(' ')}
                                >
                                  <div className="px-3 py-1 rounded-full bg-[var(--bg-surface-elevated)] border-2 border-[var(--border-subtle)] text-xs font-extrabold text-[var(--text-primary)] whitespace-nowrap shadow-[var(--shadow-sm)]">
                                    ¡Vamos allá!
                                  </div>
                                  <Mascot
                                    mood={streakDays >= 3 ? 'racha_aumenta' : 'saludo'}
                                    size={132}
                                    followCursor
                                  />
                                </div>
                              )}

                              {/* Large 88px 3D Tactile Node Button with Topic Icon */}
                              <motion.button
                                type="button"
                                animate={isCurrent ? { scale: [1, 1.05, 1] } : undefined}
                                transition={
                                  isCurrent
                                    ? { duration: 2.1, repeat: Infinity, ease: 'easeInOut' }
                                    : undefined
                                }
                                whileHover={isUnlocked ? { scale: 1.07 } : undefined}
                                whileTap={isUnlocked ? { scale: 0.94 } : undefined}
                                onClick={() => {
                                  if (!isUnlocked) return;
                                  soundEngine.tap();
                                  haptics.light();
                                  setSelectedLesson(lesson);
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
                                  isCompleted && !isMastered
                                    ? {
                                        backgroundColor: unit.accentHex,
                                        boxShadow: `0 6px 0 ${unitDepth}`,
                                      }
                                    : isCurrent
                                    ? {
                                        backgroundColor: unit.accentHex,
                                        boxShadow: `0 7px 0 ${unitDepth}`,
                                      }
                                    : undefined
                                }
                                className={[
                                  'relative w-[88px] h-[88px] rounded-full flex items-center justify-center transition-all cursor-pointer',
                                  isMastered
                                    ? 'bg-[#FFC93C] text-[#2A1B00] shadow-[0_7px_0_#C48200]'
                                    : isCompleted || isCurrent
                                    ? 'text-white'
                                    : 'bg-[var(--bg-surface-elevated)] text-[var(--text-muted)] border-2 border-[var(--border-strong)] shadow-[0_5px_0_var(--border-strong)] cursor-not-allowed',
                                ].join(' ')}
                              >
                                {isMastered ? (
                                  <Crown className="w-9 h-9 fill-current" aria-hidden="true" />
                                ) : isCurrent ? (
                                  <Play className="w-9 h-9 fill-current ml-1" aria-hidden="true" />
                                ) : isCompleted ? (
                                  <>
                                    <TopicIcon className="w-8 h-8" aria-hidden="true" />
                                    <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-[var(--semantic-success)] text-white border-2 border-white flex items-center justify-center shadow-xs">
                                      <Check className="w-4 h-4 stroke-[3]" aria-hidden="true" />
                                    </span>
                                  </>
                                ) : (
                                  <Lock className="w-7 h-7" aria-hidden="true" />
                                )}
                              </motion.button>

                              {/* Clear 14-15px Node Label + Stars */}
                              <div className="mt-2.5 text-center max-w-[210px]">
                                <p
                                  className={[
                                    'text-sm font-extrabold leading-tight',
                                    isUnlocked
                                      ? 'text-[var(--text-primary)]'
                                      : 'text-[var(--text-muted)]',
                                  ].join(' ')}
                                >
                                  {lesson.title}
                                </p>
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
                            </motion.div>

                            {/* Mid-unit Treasure Chest */}
                            {idx === midPointIdx && (
                              <motion.button
                                type="button"
                                whileHover={midChestUnlocked && !midChestClaimed ? { scale: 1.07 } : undefined}
                                whileTap={midChestUnlocked && !midChestClaimed ? { scale: 0.94 } : undefined}
                                onClick={() =>
                                  handleClaimChest(
                                    midChestId,
                                    15,
                                    midChestUnlocked,
                                    `Cofre intermedio · Unidad ${unit.order}`
                                  )
                                }
                                disabled={!midChestUnlocked || midChestClaimed}
                                className={[
                                  'my-2 flex items-center gap-2.5 px-5 py-2.5 rounded-[16px] border-2 border-b-4 text-sm font-extrabold transition-all cursor-pointer',
                                  midChestClaimed
                                    ? 'bg-[var(--bg-surface-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)]'
                                    : midChestUnlocked
                                    ? 'bg-[#FFC93C] border-[#F2A600] border-b-[#C48200] text-[#2A1B00] shadow-[var(--shadow-sm)]'
                                    : 'bg-[var(--bg-surface-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)] opacity-75 cursor-not-allowed',
                                ].join(' ')}
                              >
                                <Gift className="w-5 h-5" aria-hidden="true" />
                                <span>
                                  {midChestClaimed
                                    ? 'Cofre intermedio abierto'
                                    : midChestUnlocked
                                    ? 'Abrir cofre (+15 gemas)'
                                    : 'Cofre intermedio (+15 gemas)'}
                                </span>
                              </motion.button>
                            )}
                          </Fragment>
                        );
                      })}

                      {/* End-of-Unit Treasure Chest */}
                      <motion.button
                        type="button"
                        whileHover={unitAllDone && !endChestClaimed ? { scale: 1.07 } : undefined}
                        whileTap={unitAllDone && !endChestClaimed ? { scale: 0.94 } : undefined}
                        onClick={() =>
                          handleClaimChest(
                            endChestId,
                            unit.chestRewardGems,
                            unitAllDone,
                            `Cofre final · Unidad ${unit.order}`
                          )
                        }
                        disabled={!unitAllDone || endChestClaimed}
                        className={[
                          'mt-3 flex items-center gap-3 px-6 py-3 rounded-[18px] border-2 border-b-4 text-sm font-extrabold transition-all cursor-pointer',
                          endChestClaimed
                            ? 'bg-[var(--bg-surface-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)]'
                            : unitAllDone
                            ? 'bg-[#FFC93C] border-[#F2A600] border-b-[#C48200] text-[#2A1B00] shadow-[var(--shadow-md)]'
                            : 'bg-[var(--bg-surface-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)] opacity-80 cursor-not-allowed',
                        ].join(' ')}
                      >
                        <Gift className="w-5 h-5" aria-hidden="true" />
                        <span>
                          {endChestClaimed
                            ? 'Cofre de unidad abierto'
                            : unitAllDone
                            ? `Abrir cofre final (+${unit.chestRewardGems} gemas)`
                            : `Cofre final (+${unit.chestRewardGems} gemas)`}
                        </span>
                      </motion.button>
                    </div>
                  </div>
                </div>
                )}
              </section>
            );
          })}
        </div>
      )}

      {/* Lesson Preview Modal */}
      <Modal
        open={Boolean(selectedLesson)}
        onClose={() => setSelectedLesson(null)}
        title={selectedLesson?.title}
      >
        {selectedLesson && (
          <div className="space-y-4">
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              {selectedLesson.subtitle}
            </p>

            <div className="p-4 rounded-[16px] bg-[var(--brand-secondary-soft)] border-2 border-[var(--brand-secondary)]/25 space-y-1">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--brand-secondary)]">
                Idea clave antes del código
              </p>
              <p className="text-sm font-bold text-[var(--text-primary)] leading-relaxed">
                {selectedLesson.conceptAnalogy}
              </p>
            </div>

            <div className="flex items-center justify-between text-xs font-extrabold text-[var(--text-secondary)] pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4" aria-hidden="true" />
                {selectedLesson.estimatedMinutes} min · {selectedLesson.exercises.length} ejercicios
              </span>
              <XPBadge xp={selectedLesson.xpReward} size="sm" />
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={() => {
                  const target = selectedLesson;
                  setSelectedLesson(null);
                  onStartLesson?.(target, false);
                }}
              >
                <span>
                  {completedLessons[selectedLesson.id]
                    ? 'Volver a practicar por corona'
                    : 'Empezar lección'}
                </span>
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </Button>

              <Button
                variant="secondary"
                size="md"
                fullWidth
                onClick={() => {
                  const target = selectedLesson;
                  setSelectedLesson(null);
                  onStartLesson?.(target, true);
                }}
              >
                Modo práctica (sin perder vidas)
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <ChestModal
        open={Boolean(openedChest)}
        gemsReward={openedChest?.gems ?? 0}
        chestLabel={openedChest?.label ?? 'Cofre'}
        onClose={() => setOpenedChest(null)}
      />
    </div>
  );
}
