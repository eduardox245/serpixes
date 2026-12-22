import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useDragControls, type PanInfo } from 'framer-motion';
import {
  Bell,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Crown,
  Lock,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import {
  COURSE_CONFIGS,
  getCourseById,
  loadAllCourses,
} from '@content/catalog';
import type { Course, CourseCategory } from '@/features/exercises/schema';
import type { CompletedLessonRecord } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { Mascot } from '@/shared/components/Mascot';
import { useToastStore } from '@/shared/components/useToastStore';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';
import {
  CourseBookCover,
  CourseHeroArtwork,
  getCourseVisual,
} from './CourseCoverArt';

interface CourseSelectorModalProps {
  open: boolean;
  activeCourseId: string;
  completedLessons: Record<string, CompletedLessonRecord>;
  onClose: () => void;
  onSelectCourse: (courseId: string) => void;
}

const CATEGORY_GROUPS: { id: string; label: string; categories: CourseCategory[] }[] = [
  { id: 'base-tools', label: 'Base y herramientas', categories: ['base', 'herramientas'] },
  { id: 'frontend', label: 'Frontend', categories: ['frontend'] },
  { id: 'backend-data', label: 'Backend y datos', categories: ['backend', 'datos'] },
  { id: 'ia', label: 'Inteligencia Artificial', categories: ['ia'] },
];

const SUGGESTED_ROUTE_IDS = ['fundamentos', 'html-css', 'javascript', 'python', 'apis-rest'];
const NOTIFY_STORAGE_KEY = 'serpixes_upcoming_notify_v1';

interface CourseMetrics {
  courseId: string;
  title: string;
  shortTitle: string;
  category: CourseCategory;
  status: 'disponible' | 'en_mejora' | 'proximamente';
  doneCount: number;
  totalLessons: number;
  estimatedMinutes: number;
  pct: number;
  isCompleted: boolean;
  nextLessonTitle: string | null;
}

function CircularProgressRing({
  pct,
  color,
  size = 56,
}: {
  pct: number;
  color: string;
  size?: number;
}) {
  const strokeWidth = 5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(100, Math.max(0, pct)) / 100) * circumference;

  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
      aria-label={`${pct}% completado`}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--trail-empty)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.45s ease-out' }}
        />
      </svg>
      <span className="absolute text-xs font-extrabold text-[var(--text-primary)] tabular-nums">
        {pct}%
      </span>
    </div>
  );
}

/**
 * Variant A: "Galería de portadas" (Cuadernos Cerámicos)
 * - Desktop: wide centered 960px panel over softly dimmed backdrop.
 * - Mobile: full-height bottom sheet with draggable handle.
 * - Real metrics loaded from content/catalog.ts (no invented numbers).
 * - Full keyboard navigation (Esc, Arrows, Enter) + AA contrast in light & dark.
 */
export function CourseSelectorModal({
  open,
  activeCourseId,
  completedLessons,
  onClose,
  onSelectCourse,
}: CourseSelectorModalProps) {
  const reducedMotion = useSettingsStore((s) => s.reducedMotion);
  const pushToast = useToastStore((s) => s.push);
  const dragControls = useDragControls();

  const [loadedCoursesMap, setLoadedCoursesMap] = useState<Record<string, Course>>({});
  const [selectingId, setSelectingId] = useState<string | null>(null);
  const [showAllUpcoming, setShowAllUpcoming] = useState(false);
  const [notifiedUpcoming, setNotifiedUpcoming] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage?.getItem(NOTIFY_STORAGE_KEY) === '1';
  });

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);

  // Load real lesson & time data for all available courses when opening
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    void loadAllCourses().then((all) => {
      if (cancelled) return;
      const map: Record<string, Course> = {};
      for (const c of all) {
        map[c.id] = c;
      }
      setLoadedCoursesMap(map);
    });
    return () => {
      cancelled = true;
    };
  }, [open]);

  // Escape key & focus management
  useEffect(() => {
    if (!open) return;
    setSelectingId(null);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open, onClose]);

  const { availableMetrics, groupedCategories, upcomingConfigs, activeMetrics } = useMemo(() => {
    const avail = COURSE_CONFIGS.filter((c) => c.status !== 'proximamente');
    const upcoming = COURSE_CONFIGS.filter((c) => c.status === 'proximamente');

    const metricsList: CourseMetrics[] = avail.map((cfg) => {
      const course = loadedCoursesMap[cfg.id] ?? getCourseById(cfg.id);
      const lessons = course.units.flatMap((u) => u.lessons);
      const totalLessons = lessons.length > 0 ? lessons.length : cfg.lessonCountHint;
      const doneCount = lessons.filter((l) => Boolean(completedLessons[l.id])).length;
      const pct = totalLessons > 0 ? Math.round((doneCount / totalLessons) * 100) : 0;
      const estimatedMinutes =
        lessons.length > 0
          ? lessons.reduce((acc, l) => acc + (l.estimatedMinutes || 4), 0)
          : totalLessons * 4;
      const nextLesson = lessons.find((l) => !completedLessons[l.id]) ?? null;

      return {
        courseId: cfg.id,
        title: cfg.title,
        shortTitle: cfg.shortTitle,
        category: cfg.category,
        status: cfg.status,
        doneCount,
        totalLessons,
        estimatedMinutes,
        pct,
        isCompleted: totalLessons > 0 && doneCount >= totalLessons,
        nextLessonTitle: nextLesson?.title ?? null,
      };
    });

    const groups = CATEGORY_GROUPS.map((grp) => ({
      id: grp.id,
      label: grp.label,
      items: metricsList.filter((m) => grp.categories.includes(m.category)),
    })).filter((g) => g.items.length > 0);

    const active =
      metricsList.find((m) => m.courseId === activeCourseId) ?? metricsList[0];

    return {
      availableMetrics: metricsList,
      groupedCategories: groups,
      upcomingConfigs: upcoming,
      activeMetrics: active,
    };
  }, [loadedCoursesMap, completedLessons, activeCourseId]);

  const handleChooseCourse = (courseId: string) => {
    soundEngine.tap();
    haptics.light();
    if (courseId === activeCourseId) {
      onClose();
      return;
    }
    setSelectingId(courseId);
    const delay = reducedMotion ? 0 : 180;
    window.setTimeout(() => {
      onSelectCourse(courseId);
      setSelectingId(null);
      onClose();
    }, delay);
  };

  const handleGridKeyDown = (e: KeyboardEvent<HTMLButtonElement>, flatIndex: number) => {
    const total = availableMetrics.length;
    if (total === 0) return;
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (flatIndex + 1) % total;
    if (e.key === 'ArrowLeft') nextIdx = (flatIndex - 1 + total) % total;
    if (e.key === 'ArrowDown') nextIdx = Math.min(total - 1, flatIndex + 3);
    if (e.key === 'ArrowUp') nextIdx = Math.max(0, flatIndex - 3);
    if (nextIdx !== null) {
      e.preventDefault();
      cardRefs.current[nextIdx]?.focus();
    }
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 110 || info.velocity.y > 500) {
      onClose();
    }
  };

  const handleNotifyUpcoming = () => {
    soundEngine.tap();
    haptics.success();
    setNotifiedUpcoming(true);
    try {
      window.localStorage?.setItem(NOTIFY_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors in private mode
    }
    pushToast('¡Listo! Te avisaremos aquí cuando lleguen nuevos cursos.', 'success');
  };

  // Suggested Web Developer route progress
  const routeSteps = SUGGESTED_ROUTE_IDS.map((id) => {
    const m = availableMetrics.find((x) => x.courseId === id);
    return {
      id,
      shortTitle: m?.shortTitle ?? id,
      pct: m?.pct ?? 0,
      isCompleted: m?.isCompleted ?? false,
      isCurrent: id === activeCourseId,
      color: getCourseVisual(id).coverBg,
    };
  });
  const activeRouteIdx = Math.max(
    0,
    routeSteps.findIndex((s) => s.isCurrent)
  );
  const routeProgressPct =
    routeSteps.length > 1
      ? Math.round((activeRouteIdx / (routeSteps.length - 1)) * 100)
      : 0;

  const visibleUpcoming = showAllUpcoming
    ? upcomingConfigs
    : upcomingConfigs.slice(0, 6);

  const activeVisual = activeMetrics ? getCourseVisual(activeMetrics.courseId) : getCourseVisual('fundamentos');

  // Flatten index map for keyboard arrow navigation
  const flatIndexMap = new Map<string, number>();
  let runningIdx = 0;
  for (const grp of groupedCategories) {
    for (const item of grp.items) {
      flatIndexMap.set(item.courseId, runningIdx++);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end lg:items-center justify-center lg:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-selector-title"
        >
          {/* Dimmed & softly blurred backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[var(--bg-overlay)] backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal Panel (Mobile: bottom sheet with handle-only drag | Desktop: 960px centered panel) */}
          <motion.div
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 36, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            drag={!reducedMotion ? 'y' : false}
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.35 }}
            onDragEnd={handleDragEnd}
            className="relative z-10 w-full lg:max-w-[960px] max-h-[92dvh] lg:max-h-[88dvh] flex flex-col rounded-t-[28px] lg:rounded-[28px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-lg)] overflow-hidden"
          >
            {/* Mobile Drag Handle (only handle drags so vertical scrolling never fights dismissal) */}
            <div
              onPointerDown={(e) => {
                if (!reducedMotion) dragControls.start(e);
              }}
              className="lg:hidden flex justify-center pt-3 pb-1.5 shrink-0 cursor-grab active:cursor-grabbing touch-none"
            >
              <span className="w-12 h-1.5 rounded-full bg-[var(--border-strong)]" aria-hidden="true" />
            </div>

            {/* Header: Animated Byte + Speech Bubble + Title + Close */}
            <header className="px-5 sm:px-7 pt-3 lg:pt-5 pb-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="shrink-0">
                  <Mascot mood="greeting" size={56} interactive={false} />
                </div>
                <div className="min-w-0 space-y-1">
                  <div className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] text-[11px] font-bold text-[var(--text-secondary)]">
                    ¿Qué aprendemos hoy?
                  </div>
                  <h2
                    id="course-selector-title"
                    className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--text-primary)] leading-none"
                  >
                    Elige un curso
                  </h2>
                </div>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Cerrar selector de cursos"
                className="w-12 h-12 rounded-[14px] bg-[var(--bg-surface-muted)] hover:bg-[var(--trail-empty)] text-[var(--text-primary)] flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--trail-progress)]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </header>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] space-y-6">
              {/* 1. FEATURED CURRENT COURSE HERO CARD */}
              {activeMetrics && (
                <section
                  aria-label="Curso actual"
                  className="rounded-[20px] bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-[180px_1fr] lg:grid-cols-[210px_1fr_auto] gap-4 items-center"
                >
                  <div className="h-[100px] sm:h-[108px]">
                    <CourseHeroArtwork courseId={activeMetrics.courseId} />
                  </div>

                  <div className="min-w-0 space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider"
                        style={{
                          backgroundColor: activeVisual.coverBg,
                          color: activeVisual.badgeText,
                        }}
                      >
                        Curso actual
                      </span>
                      <span className="text-xs font-bold text-[var(--text-secondary)]">
                        {activeMetrics.doneCount}/{activeMetrics.totalLessons} lecciones · {activeMetrics.estimatedMinutes} min
                      </span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-extrabold text-[var(--text-primary)] leading-snug">
                      {activeMetrics.title}
                    </h3>

                    <p className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)] truncate">
                      {activeMetrics.nextLessonTitle
                        ? `Siguiente: ${activeMetrics.nextLessonTitle}`
                        : '¡Curso completado! Repasa cualquier lección.'}
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 sm:col-span-2 lg:col-span-1 pt-1 lg:pt-0">
                    <CircularProgressRing
                      pct={activeMetrics.pct}
                      color={activeVisual.coverBg}
                      size={56}
                    />
                    <button
                      type="button"
                      onClick={() => handleChooseCourse(activeMetrics.courseId)}
                      className="min-h-[48px] px-5 py-2.5 rounded-[14px] bg-[var(--action-primary)] hover:bg-[var(--action-primary-hover)] text-[var(--action-primary-text)] border-b-[4px] border-[var(--action-primary-depth)] active:translate-y-[2px] active:border-b-[2px] font-display font-extrabold text-sm inline-flex items-center gap-2 transition-all cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                      <span>Continuar</span>
                    </button>
                  </div>
                </section>
              )}

              {/* 2. SUGGESTED ROUTE STRIP ("Tu ruta") */}
              <section
                aria-label="Tu ruta sugerida"
                className="rounded-[18px] bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-4 py-3.5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[var(--accent-warm)] shrink-0" aria-hidden="true" />
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-primary)]">
                      Tu ruta · Desarrollador Web
                    </span>
                  </div>
                  <span className="text-[11px] font-bold text-[var(--text-secondary)]">
                    Orden sugerido
                  </span>
                </div>

                <div className="relative flex items-center justify-between gap-2 pt-1">
                  {/* Connecting Track Line */}
                  <div
                    aria-hidden="true"
                    className="absolute left-4 right-4 top-3.5 h-1 rounded-full bg-[var(--trail-empty)]"
                  >
                    <div
                      className="h-full rounded-full bg-[var(--trail-progress)] transition-all duration-300"
                      style={{ width: `${routeProgressPct}%` }}
                    />
                  </div>

                  {routeSteps.map((step) => (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => handleChooseCourse(step.id)}
                      className="relative z-10 flex flex-col items-center gap-1.5 min-w-[64px] cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--trail-progress)] rounded-lg"
                    >
                      <span
                        className="w-7 h-7 rounded-full flex items-center justify-center border-2 transition-transform group-hover:scale-110"
                        style={{
                          backgroundColor:
                            step.isCompleted || step.isCurrent
                              ? step.color
                              : 'var(--bg-surface)',
                          borderColor:
                            step.isCurrent
                              ? 'var(--text-primary)'
                              : step.isCompleted
                              ? step.color
                              : 'var(--border-strong)',
                          color: step.isCompleted || step.isCurrent ? '#FFFFFF' : 'var(--text-muted)',
                        }}
                      >
                        {step.isCompleted ? (
                          <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
                        ) : (
                          <span className="w-2 h-2 rounded-full bg-current" />
                        )}
                      </span>
                      <span
                        className={`text-[11px] leading-tight text-center ${
                          step.isCurrent
                            ? 'font-extrabold text-[var(--text-primary)]'
                            : 'font-semibold text-[var(--text-secondary)]'
                        }`}
                      >
                        {step.shortTitle}
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              {/* 3. VARIANT A — GALERÍA DE PORTADAS (3 BALANCED GROUPS, ZERO DEAD GAPS) */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {groupedCategories.map((group) => (
                  <section key={group.id} aria-labelledby={`cat-heading-${group.id}`} className="space-y-3">
                    <h3
                      id={`cat-heading-${group.id}`}
                      className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-secondary)]"
                    >
                      {group.label}
                    </h3>

                    <motion.div
                      initial={reducedMotion ? false : 'hidden'}
                      animate="show"
                      variants={{
                        hidden: {},
                        show: { transition: { staggerChildren: 0.04 } },
                      }}
                      className="grid grid-cols-2 gap-3.5"
                    >
                      {group.items.map((item) => {
                        const v = getCourseVisual(item.courseId);
                        const isActive = item.courseId === activeCourseId;
                        const isSelecting = selectingId === item.courseId;
                        const flatIdx = flatIndexMap.get(item.courseId) ?? 0;

                        const stateText = item.isCompleted
                          ? 'Completado'
                          : isActive
                          ? 'Curso actual'
                          : item.pct > 0
                          ? 'En progreso'
                          : item.status === 'en_mejora'
                          ? 'Beta'
                          : 'Disponible';

                        return (
                          <motion.button
                            key={item.courseId}
                            ref={(el) => {
                              cardRefs.current[flatIdx] = el;
                            }}
                            type="button"
                            variants={
                              reducedMotion
                                ? undefined
                                : {
                                    hidden: { opacity: 0, y: 12 },
                                    show: { opacity: 1, y: 0 },
                                  }
                            }
                            onClick={() => handleChooseCourse(item.courseId)}
                            onKeyDown={(e) => handleGridKeyDown(e, flatIdx)}
                            aria-pressed={isActive}
                            aria-label={`${item.title}. ${stateText}. ${item.pct}% completado. ${item.totalLessons} lecciones, ${item.estimatedMinutes} minutos, nivel ${v.level}.`}
                            style={{
                              boxShadow:
                                isActive || isSelecting
                                  ? `0 0 0 2.5px ${v.coverBg}`
                                  : undefined,
                            }}
                            className={[
                              'group relative rounded-[20px] bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-3 flex flex-col text-left gap-3 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--trail-progress)]',
                              !reducedMotion && 'hover:-translate-y-1',
                              isSelecting && 'scale-[0.98]',
                            ]
                              .filter(Boolean)
                              .join(' ')}
                          >
                            {/* Vertical Illustrated Ceramic Book Cover */}
                            <div className="relative">
                              <CourseBookCover
                                courseId={item.courseId}
                                completed={item.isCompleted}
                              />

                              {/* Single Top-Left Status / Recommendation Tag */}
                              {isActive ? (
                                <span
                                  className="absolute top-2.5 left-4 px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm"
                                >
                                  Actual
                                </span>
                              ) : item.isCompleted ? (
                                <span className="absolute top-2.5 left-4 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-[var(--accent-warm)] text-[var(--accent-warm-text)]">
                                  <Crown className="w-3 h-3" aria-hidden="true" />
                                  Listo
                                </span>
                              ) : item.status === 'en_mejora' ? (
                                <span className="absolute top-2.5 left-4 px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-[var(--bg-surface)]/90 text-[var(--text-primary)]">
                                  Beta
                                </span>
                              ) : v.badge ? (
                                <span className="absolute top-2.5 left-4 px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-[var(--bg-surface)]/90 text-[var(--text-primary)]">
                                  {v.badge}
                                </span>
                              ) : null}
                            </div>

                            {/* Course Metadata */}
                            <div className="space-y-1.5 flex-1 flex flex-col justify-between">
                              <div className="space-y-1">
                                <h4 className="font-display text-sm sm:text-base font-extrabold text-[var(--text-primary)] leading-snug">
                                  {item.title}
                                </h4>
                                <p className="text-[11px] font-semibold text-[var(--text-secondary)] flex items-center flex-wrap gap-x-1.5 gap-y-0.5">
                                  <span>{item.totalLessons} lecciones</span>
                                  <span aria-hidden="true">·</span>
                                  <span className="inline-flex items-center gap-0.5">
                                    <Clock className="w-3 h-3" aria-hidden="true" />
                                    {item.estimatedMinutes} min
                                  </span>
                                </p>
                              </div>

                              {/* Level + Progress Bar in Course Color */}
                              <div className="space-y-1.5 pt-1">
                                <div className="flex items-center justify-between text-[11px] font-bold">
                                  <span className="text-[var(--text-muted)]">{v.level}</span>
                                  <span
                                    className="tabular-nums font-extrabold"
                                    style={{ color: item.pct > 0 ? v.coverBg : 'var(--text-muted)' }}
                                  >
                                    {item.pct}%
                                  </span>
                                </div>
                                <div className="h-1.5 w-full rounded-full bg-[var(--trail-empty)] overflow-hidden">
                                  <div
                                    className="h-full rounded-full transition-all duration-300"
                                    style={{
                                      width: `${item.pct}%`,
                                      backgroundColor: v.coverBg,
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          </motion.button>
                        );
                      })}
                    </motion.div>
                  </section>
                ))}
              </div>

              {/* 4. PRÓXIMAMENTE — Illustrated Muted Book Silhouettes Strip */}
              {upcomingConfigs.length > 0 && (
                <section
                  aria-labelledby="upcoming-courses-heading"
                  className="rounded-[20px] bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-4 sm:p-5 space-y-4"
                >
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <div>
                      <h3
                        id="upcoming-courses-heading"
                        className="font-display text-base font-extrabold text-[var(--text-primary)]"
                      >
                        Próximamente
                      </h3>
                      <p className="text-xs text-[var(--text-secondary)]">
                        Nuevos cuadernos en preparación para seguir creciendo con Byte.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleNotifyUpcoming}
                      disabled={notifiedUpcoming}
                      className={[
                        'min-h-[44px] px-4 py-2 rounded-[14px] text-xs font-extrabold inline-flex items-center gap-2 transition-colors cursor-pointer',
                        notifiedUpcoming
                          ? 'bg-[var(--brand-primary-soft)] text-[var(--trail-progress)] cursor-default'
                          : 'bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-muted)] text-[var(--text-primary)] border border-[var(--border-subtle)] border-b-[3px] border-b-[var(--border-strong)]',
                      ].join(' ')}
                    >
                      {notifiedUpcoming ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>Aviso activado</span>
                        </>
                      ) : (
                        <>
                          <Bell className="w-4 h-4 text-[var(--accent-warm)]" aria-hidden="true" />
                          <span>Avísame cuando lleguen</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Muted mini-book cover silhouettes (max 6 visible + Ver todos) */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                    {visibleUpcoming.map((up) => (
                      <div
                        key={up.id}
                        className="rounded-[14px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-2.5 flex items-center gap-2.5 opacity-80"
                      >
                        <div className="w-8 h-10 rounded-[7px] bg-[var(--trail-empty)] border-l-[4px] border-l-[var(--trail-empty-depth)] flex items-center justify-center shrink-0">
                          <Lock className="w-3.5 h-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                        </div>
                        <span className="text-xs font-bold text-[var(--text-secondary)] leading-tight line-clamp-2">
                          {up.shortTitle}
                        </span>
                      </div>
                    ))}
                  </div>

                  {upcomingConfigs.length > 6 && (
                    <div className="flex justify-center pt-1">
                      <button
                        type="button"
                        onClick={() => setShowAllUpcoming((v) => !v)}
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-[12px] text-xs font-extrabold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] transition-colors cursor-pointer"
                      >
                        {showAllUpcoming ? (
                          <>
                            <span>Ver menos</span>
                            <ChevronUp className="w-4 h-4" aria-hidden="true" />
                          </>
                        ) : (
                          <>
                            <span>Ver todos ({upcomingConfigs.length})</span>
                            <ChevronDown className="w-4 h-4" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </section>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
