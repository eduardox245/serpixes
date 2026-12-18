import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Bell,
  BellRing,
  Brain,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Code2,
  Compass,
  Cpu,
  Database,
  FolderTree,
  Globe,
  Layers,
  Layout,
  Lock,
  MessageSquare,
  Play,
  Scale,
  Server,
  ShieldCheck,
  Sparkles,
  Table,
  Terminal,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { COURSE_CATEGORIES, LEARNING_ROUTES } from '@content/categories';
import type { CourseConfig } from '@content/courseConfig';
import type { CompletedLessonRecord } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { soundEngine } from '@/shared/audio/soundEngine';
import { Mascot } from '@/shared/components/Mascot';
import { useToastStore } from '@/shared/components/useToastStore';
import { getWorldRegionConfig } from './worldRegions';

export function getCourseIconComponent(iconName: string) {
  switch (iconName) {
    case 'terminal':
      return Terminal;
    case 'wrench':
      return Wrench;
    case 'globe':
      return Globe;
    case 'layout':
      return Layout;
    case 'zap':
      return Zap;
    case 'shield-check':
      return ShieldCheck;
    case 'layers':
      return Layers;
    case 'server':
      return Server;
    case 'lock':
      return Lock;
    case 'database':
      return Database;
    case 'table':
      return Table;
    case 'folder-tree':
      return FolderTree;
    case 'brain':
      return Brain;
    case 'message-square':
      return MessageSquare;
    case 'cpu':
      return Cpu;
    case 'scale':
      return Scale;
    case 'code':
      return Code2;
    default:
      return Sparkles;
  }
}

interface CourseSelectorProps {
  courses: CourseConfig[];
  activeCourse: CourseConfig;
  completedLessons: Record<string, CompletedLessonRecord>;
  onSelectCourse: (courseId: string) => void;
}

export function CourseSelector({
  courses,
  activeCourse,
  completedLessons,
  onSelectCourse,
}: CourseSelectorProps) {
  const [open, setOpen] = useState(false);
  const [selectedRouteId, setSelectedRouteId] = useState<string | null>(null);
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);
  const [showAllUpcoming, setShowAllUpcoming] = useState(false);

  const theme = useSettingsStore((s) => s.theme);
  const reducedMotionPref = useSettingsStore((s) => s.reducedMotion);
  const courseWaitlist = useSettingsStore((s) => s.courseWaitlist);
  const toggleCourseWaitlist = useSettingsStore((s) => s.toggleCourseWaitlist);
  const pushToast = useToastStore((s) => s.push);
  const systemReduced = useReducedMotion();
  const reduceMotion = reducedMotionPref || Boolean(systemReduced);

  const isDark =
    theme === 'dark' ||
    (theme === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-color-scheme: dark)').matches);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const countCompletedForCourse = (courseId: string) => {
    const prefix =
      courseId === 'fundamentos'
        ? 'fund-'
        : courseId === 'python'
        ? 'py-'
        : courseId === 'terminal-git'
        ? 'git-'
        : courseId === 'html-css'
        ? 'html-'
        : courseId === 'javascript'
        ? 'js-'
        : courseId === 'sql'
        ? 'sql-'
        : `${courseId}-`;
    return Object.keys(completedLessons).filter((id) => id.startsWith(prefix)).length;
  };

  const playableCourses = courses.filter((c) => c.status !== 'proximamente');
  const upcomingCourses = courses.filter((c) => c.status === 'proximamente');
  const visibleUpcoming = showAllUpcoming ? upcomingCourses : upcomingCourses.slice(0, 6);
  const isSubscribedToNews = courseWaitlist.includes('all-upcoming');

  const activeDone = countCompletedForCourse(activeCourse.id);
  const activeTotal = Math.max(1, activeCourse.lessonCountHint);
  const activePct = Math.min(100, Math.round((activeDone / activeTotal) * 100));
  const ActiveIcon = getCourseIconComponent(activeCourse.icon);
  const activeCategory = COURSE_CATEGORIES.find((c) => c.id === activeCourse.category);
  const activeRegion = getWorldRegionConfig('', activeCourse.id);
  const activeThumb = isDark ? activeRegion.nightImage : activeRegion.dayImage;

  const r = 10;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * (1 - activePct / 100);

  const selectedRoute = selectedRouteId
    ? LEARNING_ROUTES.find((rt) => rt.id === selectedRouteId) ?? null
    : null;

  const filteredPlayable = selectedRoute
    ? playableCourses.filter((c) => selectedRoute.courseIds.includes(c.id))
    : playableCourses;

  return (
    <section aria-label="Selector de curso">
      {/* Compact Tactile Trigger Button showing active course + region tint + ring */}
      <button
        type="button"
        onClick={() => {
          soundEngine.tap();
          setOpen(true);
        }}
        aria-haspopup="dialog"
        aria-expanded={open}
        style={{
          background: `linear-gradient(135deg, ${activeCourse.color} 0%, ${activeCourse.depth} 100%)`,
          borderColor: activeCourse.color,
          borderBottomColor: activeCourse.depth,
        }}
        className="relative overflow-hidden w-full flex items-center justify-between gap-3 px-4 py-3 min-h-[60px] rounded-[18px] text-white border-2 border-b-4 shadow-[var(--shadow-md)] transition-all cursor-pointer hover:-translate-y-0.5 active:translate-y-[2px] active:border-b-2 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--action-primary)] focus-visible:ring-offset-2"
      >
        <img
          src={activeThumb}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-0 inset-y-0 w-44 object-cover opacity-22"
          style={{
            WebkitMaskImage: 'linear-gradient(to left, black 0%, transparent 100%)',
            maskImage: 'linear-gradient(to left, black 0%, transparent 100%)',
          }}
        />

        <div className="relative flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-[12px] bg-white/20 flex items-center justify-center shrink-0 shadow-xs">
            <ActiveIcon className="w-5 h-5 text-white" aria-hidden="true" />
          </div>
          <div className="text-left min-w-0">
            <p className="text-[11px] font-extrabold uppercase tracking-wider opacity-90 truncate flex items-center gap-1.5">
              <span>{activeCategory?.name ?? 'Curso'}</span>
              {activeCourse.status === 'en_mejora' && (
                <span className="px-1.5 py-0.5 rounded-md bg-white/22 text-[10px]">Beta</span>
              )}
            </p>
            <p className="text-base sm:text-lg font-extrabold leading-tight truncate">
              {activeCourse.title}
            </p>
          </div>
        </div>

        <div className="relative flex items-center gap-2.5 shrink-0">
          <div className="relative w-7 h-7 flex items-center justify-center" title={`${activePct}% completado`}>
            <svg className="w-7 h-7 -rotate-90" viewBox="0 0 26 26" aria-hidden="true">
              <circle cx="13" cy="13" r={r} fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="3" />
              <circle
                cx="13"
                cy="13"
                r={r}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={dashOffset}
              />
            </svg>
          </div>
          <span className="hidden sm:inline text-xs font-extrabold px-2.5 py-1 rounded-full bg-black/25">
            Cambiar curso
          </span>
          <ChevronDown className="w-5 h-5" aria-hidden="true" />
        </div>
      </button>

      {/* Mobile Full-Height Bottom Sheet / Wide 2-3 Column Desktop Panel */}
      <AnimatePresence>
        {open && (
          <div
            className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Selector de cursos"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-[#0B0E1E]/70 backdrop-blur-[3px]"
            />

            <motion.div
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 36, scale: 0.98 }}
              animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              className="relative z-10 w-full h-[94dvh] md:h-auto md:max-w-4xl md:max-h-[88dvh] flex flex-col rounded-t-[28px] md:rounded-[26px] bg-[var(--bg-canvas)] border-2 border-[var(--border-subtle)] shadow-[var(--shadow-lg)] overflow-hidden"
            >
              {/* Mobile drag handle */}
              <div className="md:hidden flex justify-center pt-2.5 pb-1 bg-[var(--bg-surface-elevated)]">
                <div className="w-12 h-1.5 rounded-full bg-[var(--border-strong)]" />
              </div>

              {/* Vibrant Header with Live Reactive Byte + Honest Playable Count */}
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[var(--bg-surface-elevated)] border-b border-[var(--border-subtle)]">
                <div className="flex items-center gap-3.5 min-w-0">
                  <Mascot
                    mood={hoveredTitle ? 'acierto' : 'saludo'}
                    size={64}
                    followCursor={!reduceMotion}
                  />
                  <div className="min-w-0">
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--brand-secondary-soft)] text-[var(--brand-secondary)] text-xs font-extrabold mb-1">
                      {hoveredTitle ? `¡Buena elección: ${hoveredTitle}!` : '¿Qué vamos a aprender hoy?'}
                    </div>
                    <h2 className="text-lg sm:text-xl font-extrabold leading-tight">
                      {playableCourses.length} cursos listos para estudiar
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Cerrar selector de cursos"
                  className="p-2 min-h-[44px] min-w-[44px] rounded-full hover:bg-black/10 flex items-center justify-center cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-5 space-y-6">
                {/* 1. HERO "CONTINÚA" FEATURED CARD */}
                <div className="space-y-2">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-secondary)]">
                    Continúa tu aventura
                  </p>
                  <div
                    className="relative overflow-hidden rounded-[22px] p-5 text-white shadow-[var(--shadow-md)] border-b-4"
                    style={{
                      background: `linear-gradient(135deg, ${activeCourse.color} 0%, ${activeCourse.depth} 100%)`,
                      borderBottomColor: activeCourse.depth,
                    }}
                  >
                    <img
                      src={activeThumb}
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-32"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background: `linear-gradient(95deg, ${activeCourse.depth}F0 0%, ${activeCourse.color}CC 52%, ${activeCourse.depth}66 100%)`,
                      }}
                    />

                    <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                          <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
                            <circle cx="32" cy="32" r="26" fill="rgba(0,0,0,0.22)" stroke="rgba(255,255,255,0.28)" strokeWidth="5" />
                            <circle
                              cx="32"
                              cy="32"
                              r="26"
                              fill="none"
                              stroke="#FFC93C"
                              strokeWidth="5"
                              strokeLinecap="round"
                              strokeDasharray={2 * Math.PI * 26}
                              strokeDashoffset={2 * Math.PI * 26 * (1 - activePct / 100)}
                            />
                          </svg>
                          <ActiveIcon className="absolute w-7 h-7 text-white" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/28 text-[11px] font-extrabold uppercase tracking-wider">
                            {activeRegion.regionBadge}
                          </span>
                          <h3 className="text-xl sm:text-2xl font-extrabold mt-1 truncate">
                            {activeCourse.title}
                          </h3>
                          <p className="text-xs sm:text-sm opacity-90 mt-0.5">
                            {activeDone} de {activeCourse.lessonCountHint} lecciones · {activePct}% completado
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.tap();
                          setOpen(false);
                        }}
                        className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-[16px] bg-[#FF8A24] text-[#2A1500] border-b-4 border-[#B85500] text-sm font-extrabold shadow-md hover:brightness-105 active:translate-y-[2px] active:border-b-2 transition-all cursor-pointer"
                      >
                        <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                        <span>Continuar</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* 2. COMPACT SCROLLABLE SUGGESTED ROUTES ROW */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-secondary)] flex items-center gap-1.5">
                      <Compass className="w-4 h-4 text-[var(--brand-secondary)]" aria-hidden="true" />
                      <span>Rutas sugeridas</span>
                    </p>
                    {selectedRoute && (
                      <button
                        type="button"
                        onClick={() => setSelectedRouteId(null)}
                        className="text-xs font-extrabold text-[var(--brand-primary)] hover:underline cursor-pointer"
                      >
                        Ver todos los cursos
                      </button>
                    )}
                  </div>

                  <div className="no-scrollbar flex items-center gap-2.5 overflow-x-auto pb-1">
                    {LEARNING_ROUTES.map((route) => {
                      const isRouteActive = selectedRouteId === route.id;
                      const totalRouteLessons = route.courseIds.reduce((sum, cid) => {
                        const cfg = courses.find((c) => c.id === cid);
                        return sum + (cfg?.lessonCountHint ?? 12);
                      }, 0);
                      const doneRouteLessons = route.courseIds.reduce(
                        (sum, cid) => sum + countCompletedForCourse(cid),
                        0
                      );
                      const routePct = Math.min(
                        100,
                        Math.round((doneRouteLessons / Math.max(1, totalRouteLessons)) * 100)
                      );

                      return (
                        <button
                          key={route.id}
                          type="button"
                          onClick={() => {
                            soundEngine.tap();
                            setSelectedRouteId(isRouteActive ? null : route.id);
                          }}
                          style={
                            isRouteActive
                              ? { borderColor: route.color, backgroundColor: `${route.color}1C` }
                              : undefined
                          }
                          className={[
                            'shrink-0 w-[195px] text-left p-3 rounded-[16px] border-2 transition-all cursor-pointer',
                            isRouteActive
                              ? 'shadow-xs'
                              : 'bg-[var(--bg-surface-elevated)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]',
                          ].join(' ')}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-extrabold truncate">{route.title}</span>
                            <span className="text-[11px] font-extrabold" style={{ color: route.color }}>
                              {routePct}%
                            </span>
                          </div>
                          <div className="mt-2 h-2 w-full rounded-full bg-[var(--progress-track)] overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all"
                              style={{
                                width: `${Math.max(routePct, 6)}%`,
                                backgroundColor: route.color,
                              }}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. VIBRANT PLAYABLE COURSES (DISPONIBLE + EN MEJORA / BETA) WITH VISUAL HIERARCHY */}
                <div className="space-y-3">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-secondary)]">
                    {selectedRoute
                      ? `Cursos disponibles en ${selectedRoute.title}`
                      : 'Cursos listos para aprender'}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {filteredPlayable.map((courseItem, idx) => {
                      const Icon = getCourseIconComponent(courseItem.icon);
                      const isSelected = courseItem.id === activeCourse.id;
                      const done = countCompletedForCourse(courseItem.id);
                      const total = courseItem.lessonCountHint;
                      const pct = Math.min(100, Math.round((done / Math.max(1, total)) * 100));
                      const estMinutes = total * 4;
                      const estXp = total * 25;
                      const reg = getWorldRegionConfig('', courseItem.id);
                      const thumb = isDark ? reg.nightImage : reg.dayImage;
                      const isNew = courseItem.id === 'terminal-git';
                      const isBeta = courseItem.status === 'en_mejora';

                      return (
                        <motion.button
                          key={courseItem.id}
                          type="button"
                          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.04, duration: 0.24 }}
                          onMouseEnter={() => setHoveredTitle(courseItem.shortTitle)}
                          onMouseLeave={() => setHoveredTitle(null)}
                          onFocus={() => setHoveredTitle(courseItem.shortTitle)}
                          onBlur={() => setHoveredTitle(null)}
                          onClick={() => {
                            soundEngine.tap();
                            onSelectCourse(courseItem.id);
                            setOpen(false);
                          }}
                          aria-label={`${courseItem.title}, ${
                            isBeta ? 'en mejora Beta, ' : ''
                          }${total} lecciones, ${pct}% completado`}
                          style={{
                            background: `linear-gradient(145deg, ${courseItem.color} 0%, ${courseItem.depth} 100%)`,
                            borderBottomColor: courseItem.depth,
                          }}
                          className={[
                            'group relative overflow-hidden text-left p-4 rounded-[20px] text-white border-b-4 shadow-[var(--shadow-sm)] hover:-translate-y-1 hover:shadow-[var(--shadow-md)] active:translate-y-[1px] transition-all cursor-pointer flex flex-col justify-between gap-3.5 min-h-[164px] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC93C]',
                            idx === 0 && filteredPlayable.length >= 4 ? 'md:col-span-2 lg:col-span-2' : '',
                            isSelected ? 'ring-3 ring-[#FFC93C] ring-offset-2 ring-offset-[var(--bg-canvas)]' : '',
                          ].join(' ')}
                        >
                          {/* Subtle animated region thumbnail */}
                          <img
                            src={thumb}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            className="pointer-events-none absolute right-0 top-0 h-full w-3/5 object-cover opacity-30 group-hover:scale-105 transition-transform duration-300"
                            style={{
                              WebkitMaskImage: 'linear-gradient(to left, black 10%, transparent 100%)',
                              maskImage: 'linear-gradient(to left, black 10%, transparent 100%)',
                            }}
                          />

                          <div className="relative flex items-start justify-between gap-2">
                            <div className="w-12 h-12 rounded-[14px] bg-white/20 backdrop-blur-[2px] flex items-center justify-center shrink-0 shadow-xs">
                              <Icon className="w-6 h-6 text-white" aria-hidden="true" />
                            </div>
                            <div className="flex items-center gap-1.5">
                              {isNew && (
                                <span className="px-2.5 py-0.5 rounded-full bg-[#FFC93C] text-[#2A1B00] text-[10px] font-extrabold uppercase tracking-wider shadow-xs">
                                  Nuevo
                                </span>
                              )}
                              {isBeta && (
                                <span className="px-2.5 py-0.5 rounded-full bg-black/32 text-white text-[10px] font-extrabold uppercase tracking-wider">
                                  Beta
                                </span>
                              )}
                              {isSelected && (
                                <span className="w-6 h-6 rounded-full bg-white text-[#18214A] flex items-center justify-center shadow-xs">
                                  <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="relative space-y-1">
                            <p className="text-base sm:text-lg font-extrabold leading-tight">
                              {courseItem.title}
                            </p>
                            <p className="text-xs opacity-90 line-clamp-2">
                              {courseItem.description}
                            </p>
                          </div>

                          <div className="relative space-y-1.5 pt-1">
                            <div className="flex items-center justify-between text-[11px] font-extrabold opacity-95">
                              <span className="inline-flex items-center gap-2">
                                <span>{total} lecciones</span>
                                <span className="inline-flex items-center gap-0.5">
                                  <Clock className="w-3 h-3" aria-hidden="true" />
                                  {estMinutes} min
                                </span>
                              </span>
                              <span>{estXp} XP</span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-black/25 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-white transition-all"
                                style={{ width: `${Math.max(pct, 5)}%` }}
                              />
                            </div>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. SINGLE COMPACT "PRÓXIMAMENTE" HORIZONTAL STRIP (MAX 6 + "VER TODOS" + ONE "AVÍSAME" BUTTON) */}
                {upcomingCourses.length > 0 && !selectedRoute && (
                  <div className="rounded-[20px] bg-[var(--bg-surface-elevated)] p-4 space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-extrabold">Próximamente</h3>
                        <p className="text-xs text-[var(--text-secondary)]">
                          Nuevas regiones que estamos preparando con la misma calidad pedagógica.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.tap();
                          toggleCourseWaitlist('all-upcoming');
                          pushToast(
                            isSubscribedToNews
                              ? 'Aviso de novedades desactivado.'
                              : '¡Listo! Guardamos tu interés en local para avisarte de nuevos cursos.',
                            'info'
                          );
                        }}
                        className={[
                          'inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-[12px] text-xs font-extrabold transition-all cursor-pointer',
                          isSubscribedToNews
                            ? 'bg-[var(--brand-secondary)] text-white'
                            : 'bg-[var(--brand-secondary-soft)] text-[var(--brand-secondary)] hover:brightness-95',
                        ].join(' ')}
                      >
                        {isSubscribedToNews ? (
                          <>
                            <BellRing className="w-4 h-4" aria-hidden="true" />
                            <span>Aviso activado</span>
                          </>
                        ) : (
                          <>
                            <Bell className="w-4 h-4" aria-hidden="true" />
                            <span>Avísame cuando haya novedades</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="no-scrollbar flex items-stretch gap-2.5 overflow-x-auto pb-1">
                      {visibleUpcoming.map((item) => {
                        const Icon = getCourseIconComponent(item.icon);
                        return (
                          <div
                            key={item.id}
                            className="shrink-0 w-[162px] p-3 rounded-[16px] flex flex-col gap-2"
                            style={{
                              backgroundColor: `${item.color}${isDark ? '24' : '16'}`,
                            }}
                          >
                            <div className="flex items-center justify-between">
                              <div
                                className="w-9 h-9 rounded-[11px] flex items-center justify-center text-white opacity-85"
                                style={{ backgroundColor: item.color }}
                              >
                                <Icon className="w-5 h-5" aria-hidden="true" />
                              </div>
                              <Lock className="w-3.5 h-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                            </div>
                            <p className="text-xs font-extrabold leading-tight truncate">
                              {item.shortTitle}
                            </p>
                            <p className="text-[11px] text-[var(--text-secondary)] line-clamp-2 leading-snug">
                              {item.description}
                            </p>
                          </div>
                        );
                      })}

                      {upcomingCourses.length > 6 && (
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.tap();
                            setShowAllUpcoming((v) => !v);
                          }}
                          className="shrink-0 w-[124px] p-3 rounded-[16px] bg-[var(--bg-surface)] border-2 border-dashed border-[var(--border-strong)] flex flex-col items-center justify-center gap-1 text-xs font-extrabold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                        >
                          <ChevronRight
                            className={`w-5 h-5 transition-transform ${showAllUpcoming ? 'rotate-180' : ''}`}
                            aria-hidden="true"
                          />
                          <span>
                            {showAllUpcoming ? 'Ver menos' : `Ver todos (+${upcomingCourses.length - 6})`}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
