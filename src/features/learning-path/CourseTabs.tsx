import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Database,
  Globe,
  Layout,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import type { Course } from '@/features/exercises/schema';
import type { CompletedLessonRecord } from '@/core/store/useProgressStore';
import { soundEngine } from '@/shared/audio/soundEngine';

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

interface CourseTabsProps {
  courses: Course[];
  activeCourseId: string;
  completedLessons: Record<string, CompletedLessonRecord>;
  onSelectCourse: (courseId: string) => void;
}

export function CourseTabs({
  courses,
  activeCourseId,
  completedLessons,
  onSelectCourse,
}: CourseTabsProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateOverflow = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 6);
    setCanScrollRight(maxScroll - el.scrollLeft > 6);
  }, []);

  useEffect(() => {
    updateOverflow();
    const el = scrollerRef.current;
    if (!el) return;

    const onScroll = () => updateOverflow();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateOverflow);

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateOverflow);
      observer.observe(el);
    }

    return () => {
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateOverflow);
      observer?.disconnect();
    };
  }, [updateOverflow]);

  // Smoothly center active tab into full view whenever course changes
  useEffect(() => {
    const activeBtn = tabRefs.current[activeCourseId];
    if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
      activeBtn.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
    const timer = window.setTimeout(updateOverflow, 260);
    return () => window.clearTimeout(timer);
  }, [activeCourseId, updateOverflow]);

  const scrollByStep = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 180, behavior: 'smooth' });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % courses.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + courses.length) % courses.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = courses.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const target = courses[nextIdx];
      soundEngine.tap();
      onSelectCourse(target.id);
      tabRefs.current[target.id]?.focus();
    }
  };

  return (
    <section aria-label="Selector de curso y lenguaje" className="relative">
      {/* Subtle left fade + arrow button ONLY when hidden tabs exist on the left */}
      {canScrollLeft && (
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pr-6 bg-gradient-to-r from-[var(--bg-canvas)] via-[var(--bg-canvas)]/85 to-transparent">
          <button
            type="button"
            tabIndex={-1}
            aria-label="Ver cursos anteriores"
            onClick={() => scrollByStep(-1)}
            className="pointer-events-auto w-8 h-8 min-h-[32px] rounded-full bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] shadow-sm flex items-center justify-center hover:scale-105 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Subtle right fade + arrow button ONLY when hidden tabs exist on the right */}
      {canScrollRight && (
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 flex items-center pl-6 bg-gradient-to-l from-[var(--bg-canvas)] via-[var(--bg-canvas)]/85 to-transparent">
          <button
            type="button"
            tabIndex={-1}
            aria-label="Ver más cursos"
            onClick={() => scrollByStep(1)}
            className="pointer-events-auto w-8 h-8 min-h-[32px] rounded-full bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] shadow-sm flex items-center justify-center hover:scale-105 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Accessible tablist:
          - Mobile (< md): smooth snap scroll without scrollbar + edge fades
          - Medium/Desktop (md..2xl): compact inactive tabs (icon + ring) + expanded active tab so all 6 fit with ZERO clipping
          - Wide (2xl+): all 6 tabs full width in one balanced row */}
      <div
        ref={scrollerRef}
        role="tablist"
        aria-label="Cursos disponibles"
        className="no-scrollbar flex items-center gap-2 overflow-x-auto md:overflow-visible snap-x snap-mandatory py-1 px-0.5"
      >
        {courses.map((item, idx) => {
          const isSelected = item.id === activeCourseId;
          const style = COURSE_STYLE[item.id] ?? COURSE_STYLE.fundamentos;
          const Icon = style.icon;
          const totalInCourse = item.units.reduce((acc, u) => acc + u.lessons.length, 0);
          const doneInCourse = item.units.reduce(
            (acc, u) => acc + u.lessons.filter((l) => Boolean(completedLessons[l.id])).length,
            0
          );
          const pct = totalInCourse > 0 ? Math.round((doneInCourse / totalInCourse) * 100) : 0;
          const r = 8.5;
          const c = 2 * Math.PI * r;
          const dashOffset = c * (1 - pct / 100);

          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[item.id] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-label={`${item.shortTitle}${totalInCourse > 0 ? `, ${pct}% completado` : ''}`}
              title={`${item.shortTitle}${totalInCourse > 0 ? ` (${pct}%)` : ''}`}
              tabIndex={isSelected ? 0 : -1}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              onClick={() => {
                soundEngine.tap();
                onSelectCourse(item.id);
              }}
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
                'group relative shrink-0 snap-center inline-flex items-center justify-center gap-2 min-h-[48px] rounded-[16px] text-sm font-extrabold border-2 border-b-4 transition-all cursor-pointer active:translate-y-[2px] active:border-b-2 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--action-primary)] focus-visible:ring-offset-2',
                isSelected
                  ? 'px-3.5 sm:px-4 text-white shadow-[var(--shadow-md)] md:flex-1 2xl:flex-1'
                  : 'px-3.5 md:px-2.5 2xl:px-3.5 bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)] border-b-[var(--border-strong)] hover:-translate-y-0.5 2xl:flex-1',
              ].join(' ')}
            >
              <Icon
                className="w-4 h-4 shrink-0"
                style={{ color: isSelected ? '#FFFFFF' : style.color }}
                aria-hidden="true"
              />

              {/* Full label on mobile (< md), on active tab at all widths, and on wide screens (2xl+) */}
              <span
                className={[
                  'whitespace-nowrap',
                  isSelected ? 'inline' : 'inline md:hidden 2xl:inline',
                ].join(' ')}
              >
                {item.shortTitle}
              </span>

              {/* Crisp hover tooltip on medium widths when inactive tab is icon-only */}
              {!isSelected && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden md:block 2xl:hidden absolute -bottom-8 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-[8px] bg-[#18214A] text-white text-[11px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity shadow-md z-30"
                >
                  {item.shortTitle}
                </span>
              )}

              {totalInCourse > 0 && (
                <span
                  className="relative inline-flex items-center justify-center w-5 h-5 shrink-0"
                  aria-hidden="true"
                >
                  <svg className="w-5 h-5 -rotate-90" viewBox="0 0 22 22">
                    <circle
                      cx="11"
                      cy="11"
                      r={r}
                      fill="none"
                      stroke={isSelected ? 'rgba(255,255,255,0.28)' : 'var(--progress-track)'}
                      strokeWidth="2.8"
                    />
                    <circle
                      cx="11"
                      cy="11"
                      r={r}
                      fill="none"
                      stroke={isSelected ? '#FFFFFF' : style.color}
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeDasharray={c}
                      strokeDashoffset={dashOffset}
                    />
                  </svg>
                </span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
