import { motion } from 'framer-motion';
import {
  Box,
  Calculator,
  Check,
  Code2,
  Crown,
  Footprints,
  Gift,
  GitBranch,
  List,
  Lock,
  MessageSquare,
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
import { useByteStageStore } from '@/core/store/useByteStageStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { Mascot } from '@/shared/components/Mascot';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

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

/** Smooth Duolingo-style S-curve horizontal offsets (in px) */
const S_CURVE_OFFSETS = [0, -54, -76, -48, 0, 54, 76, 48];

const FALLBACK_ICONS = [
  Footprints,
  MessageSquare,
  Box,
  Tag,
  Calculator,
  ShoppingBag,
  Code2,
  Sparkles,
];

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

function getUnitPalette(order: number): { main: string; depth: string; halo: string } {
  const palettes = [
    { main: '#22C58B', depth: '#149667', halo: 'rgba(34, 197, 139, 0.24)' }, // Byte Mint
    { main: '#7C63FF', depth: '#5538D4', halo: 'rgba(124, 99, 255, 0.24)' }, // Byte Crest Violet
    { main: '#FF8A24', depth: '#CC6200', halo: 'rgba(255, 138, 36, 0.24)' }, // Byte Scarf Orange
    { main: '#1CB0F6', depth: '#1084BD', halo: 'rgba(28, 176, 246, 0.24)' }, // Sky Blue
  ];
  return palettes[(Math.max(1, order) - 1) % palettes.length];
}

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
  const reducedMotion = useSettingsStore((s) => s.reducedMotion);
  const bytePresence = useSettingsStore((s) => s.bytePresence);
  const palette = getUnitPalette(unit.order);

  const unitCompletedCount = unit.lessons.filter((l) => Boolean(completedLessons[l.id])).length;
  const endChestId = `chest-${unit.id}`;
  const endChestUnlocked = unitCompletedCount >= unit.lessons.length;
  const endChestClaimed = claimedChests.includes(endChestId);

  const currentLessonIdxInUnit = unit.lessons.findIndex((l) => {
    const gIdx = allCourseLessons.findIndex((all) => all.id === l.id);
    return gIdx === activeLessonIndex;
  });
  const byteAnchorIndex =
    currentLessonIdxInUnit >= 0
      ? currentLessonIdxInUnit
      : Math.min(Math.max(1, Math.floor(unit.lessons.length / 2)), unit.lessons.length - 1);

  return (
    <div className="relative py-8 px-2 sm:px-6 flex flex-col items-center gap-7">
      {unit.lessons.map((lesson, idx) => {
        const globalIdx = allCourseLessons.findIndex((l) => l.id === lesson.id);
        const record = completedLessons[lesson.id];
        const isCompleted = Boolean(record);
        const isMastered = record?.masteryLevel === 2;
        const isCurrent = globalIdx === activeLessonIndex;
        const isLocked = !isCompleted && globalIdx > activeLessonIndex;
        const Icon = getLessonTopicIcon(lesson, idx);
        const offsetX = S_CURVE_OFFSETS[idx % S_CURVE_OFFSETS.length];

        const nodeBg = isLocked
          ? 'var(--bg-disabled)'
          : isMastered
          ? '#FFC800'
          : palette.main;
        const nodeDepth = isLocked
          ? 'var(--border-disabled)'
          : isMastered
          ? '#CC9E00'
          : palette.depth;
        const iconColor = isLocked
          ? 'var(--text-disabled)'
          : isMastered
          ? '#2A1B00'
          : '#FFFFFF';

        const showByteHere = bytePresence !== 'summary_only' && idx === byteAnchorIndex;
        const byteSideClass = offsetX <= 0 ? 'left-[calc(50%+96px)]' : 'right-[calc(50%+96px)]';

        return (
          <div
            key={lesson.id}
            className="relative w-full flex flex-col items-center"
          >
            {/* Big animated Byte hopping beside the current lesson node on the S-curve */}
            {showByteHere && (
              <motion.div
                layoutId={`byte-path-${unit.id}`}
                animate={
                  reducedMotion
                    ? undefined
                    : { y: [0, -10, 0], x: [0, offsetX <= 0 ? 6 : -6, 0], rotate: [0, -3, 3, 0] }
                }
                transition={{
                  layout: { type: 'spring', stiffness: 260, damping: 22 },
                  y: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
                  x: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' },
                  rotate: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
                }}
                className={`hidden sm:flex flex-col items-center absolute top-1/2 -translate-y-1/2 ${byteSideClass} z-10`}
              >
                <Mascot
                  mood={
                    endChestUnlocked
                      ? 'completa_unidad'
                      : isCurrent
                      ? 'saludo'
                      : streakDays >= 3
                      ? 'encouraging'
                      : 'saludo'
                  }
                  size={152}
                  followCursor
                />
              </motion.div>
            )}

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: Math.min(idx * 0.04, 0.24) }}
              style={{ transform: `translateX(${offsetX}px)` }}
              className="relative flex flex-col items-center"
            >
              {/* Floating bouncing "¡EMPEZAR!" callout above current active lesson */}
              {isCurrent && (
                <motion.div
                  animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ color: palette.main, borderColor: 'var(--border-subtle)' }}
                  className="mb-2.5 px-4 py-1.5 rounded-[14px] bg-[var(--bg-surface-elevated)] border-2 shadow-[var(--shadow-md)] text-xs font-extrabold uppercase tracking-wider relative"
                >
                  ¡Empezar!
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 -translate-x-1/2 -bottom-[7px] w-3 h-3 rotate-45 bg-[var(--bg-surface-elevated)] border-r-2 border-b-2 border-[var(--border-subtle)]"
                  />
                </motion.div>
              )}

              {/* Tactile 3D circular lesson disc (82px) */}
              <div className="relative flex items-center justify-center">
                {isCurrent && (
                  <span
                    aria-hidden="true"
                    style={{ borderColor: palette.halo }}
                    className="absolute -inset-2.5 rounded-full border-[6px] pointer-events-none"
                  />
                )}

                <button
                  type="button"
                  disabled={isLocked}
                  onClick={() => {
                    if (isLocked) return;
                    soundEngine.tap();
                    haptics.light();
                    onSelectLesson(lesson);
                  }}
                  aria-label={`${lesson.title} — ${
                    isMastered
                      ? 'Dominada'
                      : isCompleted
                      ? 'Completada'
                      : isCurrent
                      ? 'Lección actual'
                      : 'Bloqueada'
                  }`}
                  style={{
                    backgroundColor: nodeBg,
                    borderBottomColor: nodeDepth,
                    color: iconColor,
                  }}
                  className={[
                    'relative w-[82px] h-[82px] rounded-full border-b-[8px] flex items-center justify-center transition-all select-none',
                    isLocked
                      ? 'cursor-not-allowed opacity-85'
                      : 'cursor-pointer hover:brightness-105 active:translate-y-[4px] active:border-b-[4px] shadow-[0_6px_16px_rgba(0,0,0,0.12)]',
                  ].join(' ')}
                >
                  {/* Top glossy specular arc */}
                  {!isLocked && (
                    <span
                      aria-hidden="true"
                      className="absolute top-2 inset-x-4 h-2.5 rounded-full bg-white/30 pointer-events-none"
                    />
                  )}

                  {isLocked ? (
                    <Lock className="w-7 h-7" aria-hidden="true" />
                  ) : isMastered ? (
                    <Crown className="w-8 h-8 fill-current" aria-hidden="true" />
                  ) : (
                    <Icon className="w-8 h-8" aria-hidden="true" />
                  )}

                  {/* Small checkmark badge for completed lessons */}
                  {isCompleted && !isMastered && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#FFC800] text-[#2A1B00] border-2 border-[var(--bg-canvas)] flex items-center justify-center shadow-sm"
                    >
                      <Check className="w-4 h-4 stroke-[3]" />
                    </span>
                  )}
                </button>
              </div>

              {/* Clean lesson title & stars below node */}
              <div className="mt-2.5 text-center max-w-[190px]">
                <p
                  className={`text-xs sm:text-[13px] font-extrabold leading-snug ${
                    isLocked ? 'text-[var(--text-muted)]' : 'text-[var(--text-primary)]'
                  }`}
                >
                  {lesson.title}
                </p>
                {isCompleted && (
                  <div className="flex items-center justify-center gap-0.5 mt-1" aria-hidden="true">
                    {[1, 2, 3].map((star) => (
                      <Star
                        key={star}
                        className={`w-3.5 h-3.5 ${
                          isMastered || star <= 2
                            ? 'text-[#FFC800] fill-[#FFC800]'
                            : 'text-[var(--border-strong)]'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        );
      })}

      {/* End-of-unit 3D Treasure Chest */}
      <div className="pt-2 flex flex-col items-center">
        <button
          type="button"
          onClick={() => {
            if (endChestUnlocked && !endChestClaimed) {
              useByteStageStore.getState().trigger('chest_celebrate', {
                label: `+${unit.chestRewardGems} gemas`,
              });
            }
            onClaimChest(
              endChestId,
              unit.chestRewardGems,
              endChestUnlocked,
              `Cofre de ${unit.title}`
            );
          }}
          className={[
            'relative w-[78px] h-[68px] rounded-[20px] border-2 border-b-[7px] flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer select-none',
            endChestClaimed
              ? 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)] border-b-[var(--border-strong)] text-[var(--text-muted)]'
              : endChestUnlocked
              ? 'bg-[#FFC800] border-[#FFC800] border-b-[#CC9E00] text-[#2A1B00] hover:brightness-105 active:translate-y-[3px] active:border-b-[4px] shadow-[0_6px_16px_rgba(255,200,0,0.3)]'
              : 'bg-[var(--bg-disabled)] border-[var(--border-disabled)] border-b-[var(--border-strong)] text-[var(--text-disabled)]',
          ].join(' ')}
          aria-label={`Cofre de recompensa de ${unit.title}`}
        >
          <Gift className="w-7 h-7" aria-hidden="true" />
          <span className="text-[10px] font-extrabold">
            {endChestClaimed ? 'Abierto' : `+${unit.chestRewardGems}`}
          </span>
        </button>
      </div>
    </div>
  );
}
