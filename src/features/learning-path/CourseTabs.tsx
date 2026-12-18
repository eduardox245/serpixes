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

type LayoutMode = 'full' | 'compact' | 'scroll';

export function CourseTabs({
  courses,
  activeCourseId,
  completedLessons,
  onSelectCourse,
}: CourseTabsProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('compact');
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const measureLayout = useCallback(() => {
    const wrapper = wrapperRef.current;
    if (wrapper) {
      const w = wrapper.clientWidth;
      if (w >= 790) setLayoutMode('full');
      else if (w >= 430) setLayoutMode('compact');
      else setLayoutMode('scroll');
    }

    const scroller = scrollerRef.current;
    if (!scroller) return;
    const maxScroll = scroller.scrollWidth - scroller.clientWidth;
    if (maxScroll <= 4) {
      setCanScrollLeft(false);
      setCanScrollRight(false);
    } else {
      setCanScrollLeft(scroller.scrollLeft > 4);
      setCanScrollRight(maxScroll - scroller.scrollLeft > 4);
    }
  }, []);

  useEffect(() => {
    measureLayout();
    const scroller = scrollerRef.current;
    const wrapper = wrapperRef.current;
    if (!scroller || !wrapper) return;

    const onScroll = () => measureLayout();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measureLayout);

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(measureLayout);
      observer.observe(wrapper);
      observer.observe(scroller);
    }

    return () => {
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measureLayout);
      observer?.disconnect();
    };
  }, [measureLayout]);

  // Re-measure overflow right after layoutMode changes
  useEffect(() => {
    const id = window.requestAnimationFrame(measureLayout);
    return () => window.cancelAnimationFrame(id);
  }, [layoutMode, measureLayout]);

  // Keep active tab completely visible & centered when switching courses
  useEffect(() => {
    const activeBtn = tabRefs.current[activeCourseId];
    if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
      activeBtn.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
    const timer = window.setTimeout(measureLayout, 260);
    return () => window.clearTimeout(timer);
  }, [activeCourseId, measureLayout]);

  const scrollByStep = (dir: -1 | 1) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const step = Math.max(140, Math.round(scroller.clientWidth * 0.72));
    scroller.scrollBy({ left: dir * step, behavior: 'smooth' });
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

  const isScrollMode = layoutMode === 'scroll';
  const showArrows = canScrollLeft || canScrollRight;

  return (
    <section
      ref={wrapperRef}
      aria-label="Selector de curso y lenguaje"
      className="flex items-center gap-1.5 w-full"
    >
      {/* ZONE 1: Reserved Left Arrow (OUTSIDE scroll area — NEVER overlaps any tab!) */}
      {canScrollLeft && (
        <button
          type="button"
          aria-label="Ver cursos anteriores"
          onClick={() => {
            soundEngine.tap();
            scrollByStep(-1);
          }}
          className="shrink-0 w-10 h-11 min-h-[44px] rounded-[14px] bg-[var(--bg-surface-elevated)] border-2 border-[var(--border-subtle)] border-b-[var(--border-strong)] text-[var(--text-primary)] shadow-xs flex items-center justify-center hover:-translate-y-0.5 active:translate-y-[1px] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--action-primary)]"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>
      )}

      {/* ZONE 2: Dedicated Tabs Viewport (with soft edge fades ONLY when scrolling) */}
      <div className="relative flex-1 min-w-0">
        {canScrollLeft && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-5 z-10 bg-gradient-to-r from-[var(--bg-canvas)] to-transparent"
          />
        )}
        {canScrollRight && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-5 z-10 bg-gradient-to-l from-[var(--bg-canvas)] to-transparent"
          />
        )}

        <div
          ref={scrollerRef}
          role="tablist"
          aria-label="Cursos disponibles"
          className={[
            'no-scrollbar flex items-center gap-2 py-1',
            isScrollMode || showArrows
              ? 'overflow-x-auto snap-x snap-mandatory scroll-px-1'
              : 'overflow-visible justify-between',
          ].join(' ')}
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

            const showText = isSelected || layoutMode === 'full' || layoutMode === 'scroll';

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
                  'group relative shrink-0 snap-start inline-flex items-center justify-center gap-2 min-h-[48px] rounded-[16px] text-sm font-extrabold border-2 border-b-4 transition-all cursor-pointer active:translate-y-[2px] active:border-b-2 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--action-primary)] focus-visible:ring-offset-2',
                  layoutMode === 'full' ? 'flex-1 px-3' : '',
                  layoutMode === 'compact'
                    ? isSelected
                      ? 'flex-1 px-4'
                      : 'px-3'
                    : '',
                  layoutMode === 'scroll' ? 'px-3.5' : '',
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

                {showText && <span className="whitespace-nowrap">{item.shortTitle}</span>}

                {/* Floating label tooltip when inactive tab is compacted to icon-only */}
                {!showText && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-[8px] bg-[#18214A] text-white text-[11px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity shadow-md z-30"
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
      </div>

      {/* ZONE 3: Reserved Right Arrow (OUTSIDE scroll area — NEVER overlaps any tab!) */}
      {canScrollRight && (
        <button
          type="button"
          aria-label="Ver más cursos"
          onClick={() => {
            soundEngine.tap();
            scrollByStep(1);
          }}
          className="shrink-0 w-10 h-11 min-h-[44px] rounded-[14px] bg-[var(--bg-surface-elevated)] border-2 border-[var(--border-subtle)] border-b-[var(--border-strong)] text-[var(--text-primary)] shadow-xs flex items-center justify-center hover:-translate-y-0.5 active:translate-y-[1px] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--action-primary)]"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      )}
    </section>
  );
}
