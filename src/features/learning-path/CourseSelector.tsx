import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  BellRing,
  Brain,
  Check,
  ChevronDown,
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
import { useToastStore } from '@/shared/components/useToastStore';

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
  const courseWaitlist = useSettingsStore((s) => s.courseWaitlist);
  const toggleCourseWaitlist = useSettingsStore((s) => s.toggleCourseWaitlist);
  const pushToast = useToastStore((s) => s.push);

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
        : `${courseId}-`;
    return Object.keys(completedLessons).filter((id) => id.startsWith(prefix)).length;
  };

  const activeDone = countCompletedForCourse(activeCourse.id);
  const activeTotal = Math.max(1, activeCourse.lessonCountHint);
  const activePct = Math.min(100, Math.round((activeDone / activeTotal) * 100));
  const ActiveIcon = getCourseIconComponent(activeCourse.icon);
  const activeCategory = COURSE_CATEGORIES.find((c) => c.id === activeCourse.category);

  const r = 10;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * (1 - activePct / 100);

  const selectedRoute = selectedRouteId
    ? LEARNING_ROUTES.find((rt) => rt.id === selectedRouteId) ?? null
    : null;

  return (
    <section aria-label="Selector de curso">
      {/* Compact Tactile Active Course Trigger Button */}
      <button
        type="button"
        onClick={() => {
          soundEngine.tap();
          setOpen(true);
        }}
        aria-haspopup="dialog"
        aria-expanded={open}
        style={{
          backgroundColor: activeCourse.color,
          borderColor: activeCourse.color,
          borderBottomColor: activeCourse.depth,
        }}
        className="w-full flex items-center justify-between gap-3 px-4 py-3 min-h-[58px] rounded-[18px] text-white border-2 border-b-4 shadow-[var(--shadow-md)] transition-all cursor-pointer hover:-translate-y-0.5 active:translate-y-[2px] active:border-b-2 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--action-primary)] focus-visible:ring-offset-2"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-[12px] bg-white/18 flex items-center justify-center shrink-0">
            <ActiveIcon className="w-5 h-5 text-white" aria-hidden="true" />
          </div>
          <div className="text-left min-w-0">
            <p className="text-[11px] font-extrabold uppercase tracking-wider opacity-85 truncate">
              {activeCategory?.name ?? 'Curso'} · {activeCourse.isGuidedOnly ? 'Práctica guiada' : 'Interactivo'}
            </p>
            <p className="text-base sm:text-lg font-extrabold leading-tight truncate">
              {activeCourse.title}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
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
          <span className="hidden sm:inline text-xs font-extrabold px-2.5 py-1 rounded-full bg-black/20">
            Cambiar curso
          </span>
          <ChevronDown className="w-5 h-5" aria-hidden="true" />
        </div>
      </button>

      {/* Bottom Sheet (Mobile) / Wide Panel (Desktop) */}
      <AnimatePresence>
        {open && (
          <div
            className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Catálogo de cursos por categoría"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-[#0B0E1E]/65 backdrop-blur-[2px]"
            />

            {/* Sheet / Panel */}
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              className="relative z-10 w-full md:max-w-3xl max-h-[88dvh] flex flex-col rounded-t-[28px] md:rounded-[24px] bg-[var(--bg-surface-elevated)] border-2 border-[var(--border-subtle)] shadow-[var(--shadow-lg)] overflow-hidden"
            >
              {/* Mobile drag handle */}
              <div className="md:hidden flex justify-center pt-2.5 pb-1">
                <div className="w-12 h-1.5 rounded-full bg-[var(--border-strong)]" />
              </div>

              {/* Header */}
              <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-[var(--border-subtle)]">
                <div>
                  <h2 className="text-lg sm:text-xl font-extrabold">Elige tu curso</h2>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                    {courses.filter((c) => c.status === 'disponible').length} cursos disponibles ·{' '}
                    {courses.length} en el catálogo
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Cerrar selector de cursos"
                  className="p-2 min-h-[44px] min-w-[44px] rounded-full hover:bg-black/10 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Scrollable body */}
              <div className="flex-1 overflow-y-auto p-5 space-y-6">
                {/* Suggested Learning Routes */}
                <div className="space-y-2.5">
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
                        Ver todas las categorías
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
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
                          className={[
                            'text-left p-3 rounded-[16px] border-2 transition-all cursor-pointer',
                            isRouteActive
                              ? 'border-[var(--brand-secondary)] bg-[var(--brand-secondary-soft)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]',
                          ].join(' ')}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-extrabold">{route.title}</span>
                            <span className="text-xs font-extrabold text-[var(--text-secondary)]">
                              {routePct}%
                            </span>
                          </div>
                          <p className="text-xs text-[var(--text-secondary)] mt-0.5 line-clamp-1">
                            {route.description}
                          </p>
                          <div className="mt-2 h-2 w-full rounded-full bg-[var(--progress-track)] overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all"
                              style={{
                                width: `${Math.max(routePct, 3)}%`,
                                backgroundColor: route.color,
                              }}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Courses grouped by Category (or filtered by Selected Route) */}
                {(selectedRoute
                  ? [
                      {
                        id: 'base' as const,
                        name: `Ruta: ${selectedRoute.title}`,
                        description: selectedRoute.description,
                        color: selectedRoute.color,
                        list: selectedRoute.courseIds
                          .map((cid) => courses.find((c) => c.id === cid))
                          .filter((c): c is CourseConfig => Boolean(c)),
                      },
                    ]
                  : COURSE_CATEGORIES.map((cat) => ({
                      ...cat,
                      list: courses.filter((c) => c.category === cat.id),
                    })).filter((g) => g.list.length > 0)
                ).map((group) => (
                  <div key={group.name} className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: group.color }}
                        aria-hidden="true"
                      />
                      <h3 className="text-base font-extrabold">{group.name}</h3>
                      <span className="text-xs font-bold text-[var(--text-secondary)]">
                        · {group.list.length} {group.list.length === 1 ? 'curso' : 'cursos'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {group.list.map((courseItem) => {
                        const Icon = getCourseIconComponent(courseItem.icon);
                        const isAvailable = courseItem.status === 'disponible';
                        const isSelected = courseItem.id === activeCourse.id;
                        const done = countCompletedForCourse(courseItem.id);
                        const total = courseItem.lessonCountHint;
                        const pct = Math.min(100, Math.round((done / Math.max(1, total)) * 100));
                        const isNotified = courseWaitlist.includes(courseItem.id);

                        if (!isAvailable) {
                          return (
                            <div
                              key={courseItem.id}
                              className="p-3.5 rounded-[18px] bg-[var(--bg-surface)] border-2 border-[var(--border-subtle)] flex flex-col justify-between gap-3 opacity-90"
                            >
                              <div className="flex items-start gap-3">
                                <div
                                  className="w-10 h-10 rounded-[12px] flex items-center justify-center shrink-0 opacity-75"
                                  style={{ backgroundColor: `${courseItem.color}22`, color: courseItem.color }}
                                >
                                  <Icon className="w-5 h-5" aria-hidden="true" />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center justify-between gap-1.5">
                                    <p className="text-sm font-extrabold truncate">{courseItem.title}</p>
                                    <Lock className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
                                  </div>
                                  <p className="text-xs text-[var(--text-secondary)] mt-0.5 line-clamp-2">
                                    {courseItem.description}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center justify-between gap-2 pt-1">
                                <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[var(--border-subtle)]/70 text-[var(--text-secondary)]">
                                  Próximamente
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    soundEngine.tap();
                                    toggleCourseWaitlist(courseItem.id);
                                    pushToast(
                                      isNotified
                                        ? `Quitado de avisos: ${courseItem.shortTitle}`
                                        : `Guardado en local: te avisaremos cuando llegue ${courseItem.shortTitle}.`,
                                      'info'
                                    );
                                  }}
                                  className={[
                                    'inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-[12px] text-xs font-extrabold border transition-all cursor-pointer',
                                    isNotified
                                      ? 'bg-[var(--brand-secondary-soft)] border-[var(--brand-secondary)] text-[var(--brand-secondary)]'
                                      : 'bg-[var(--bg-surface-elevated)] border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--brand-secondary)]',
                                  ].join(' ')}
                                >
                                  {isNotified ? (
                                    <>
                                      <BellRing className="w-3.5 h-3.5" aria-hidden="true" />
                                      <span>Te avisaremos</span>
                                    </>
                                  ) : (
                                    <>
                                      <Bell className="w-3.5 h-3.5" aria-hidden="true" />
                                      <span>Avísame</span>
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>
                          );
                        }

                        return (
                          <button
                            key={courseItem.id}
                            type="button"
                            onClick={() => {
                              soundEngine.tap();
                              onSelectCourse(courseItem.id);
                              setOpen(false);
                            }}
                            style={
                              isSelected
                                ? {
                                    borderColor: courseItem.color,
                                    backgroundColor: `${courseItem.color}14`,
                                  }
                                : undefined
                            }
                            className={[
                              'text-left p-3.5 rounded-[18px] border-2 border-b-4 transition-all cursor-pointer hover:-translate-y-0.5 active:translate-y-[1px] flex flex-col justify-between gap-2.5',
                              isSelected
                                ? 'shadow-sm'
                                : 'bg-[var(--bg-surface-elevated)] border-[var(--border-subtle)] border-b-[var(--border-strong)]',
                            ].join(' ')}
                          >
                            <div className="flex items-start gap-3">
                              <div
                                className="w-10 h-10 rounded-[12px] text-white flex items-center justify-center shrink-0 shadow-xs"
                                style={{ backgroundColor: courseItem.color }}
                              >
                                <Icon className="w-5 h-5" aria-hidden="true" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-1.5">
                                  <p className="text-sm font-extrabold truncate">{courseItem.title}</p>
                                  {isSelected && (
                                    <span
                                      className="w-5 h-5 rounded-full text-white flex items-center justify-center shrink-0"
                                      style={{ backgroundColor: courseItem.color }}
                                    >
                                      <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-[var(--text-secondary)] mt-0.5 line-clamp-2">
                                  {courseItem.description}
                                </p>
                              </div>
                            </div>

                            <div className="space-y-1.5">
                              <div className="flex items-center justify-between text-[11px] font-extrabold text-[var(--text-secondary)]">
                                <span>
                                  {total} lecciones
                                  {courseItem.isGuidedOnly ? ' · Práctica guiada' : ''}
                                </span>
                                <span>{pct}%</span>
                              </div>
                              <div className="h-2 w-full rounded-full bg-[var(--progress-track)] overflow-hidden">
                                <div
                                  className="h-full rounded-full transition-all"
                                  style={{
                                    width: `${Math.max(pct, 4)}%`,
                                    backgroundColor: courseItem.color,
                                  }}
                                />
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
