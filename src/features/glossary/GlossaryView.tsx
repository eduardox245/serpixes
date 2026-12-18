import { useEffect, useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, Lock, Search } from 'lucide-react';
import { COURSES, loadAllCourses } from '@content/catalog';
import type { Course } from '@/features/exercises/schema';
import { useProgressStore } from '@/core/store/useProgressStore';
import { Card } from '@/shared/components/Card';
import { InlineCodeText } from '@/features/exercises/components/InlineCodeText';
import { Mascot } from '@/shared/components/Mascot';

interface GlossaryEntryItem {
  key: string;
  term: string;
  simpleDefinition: string;
  example: string;
  courseTitle: string;
  lessonTitle: string;
  lessonId: string;
  seen: boolean;
}

export function GlossaryView() {
  const completedLessons = useProgressStore((s) => s.completedLessons);
  const [coursesData, setCoursesData] = useState<Course[]>(COURSES);
  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'seen' | 'all'>('seen');

  useEffect(() => {
    let cancelled = false;
    loadAllCourses().then((all) => {
      if (!cancelled) setCoursesData(all);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const allEntries = useMemo<GlossaryEntryItem[]>(() => {
    const byKey = new Map<string, GlossaryEntryItem>();
    for (const course of coursesData) {
      for (const unit of course.units) {
        for (const lesson of unit.lessons) {
          const isSeen = Boolean(completedLessons[lesson.id]);
          for (const g of lesson.terminosGlosario ?? []) {
            const key = g.term.trim().toLowerCase();
            const existing = byKey.get(key);
            if (!existing) {
              byKey.set(key, {
                key,
                term: g.term,
                simpleDefinition: g.simpleDefinition,
                example: g.example,
                courseTitle: course.shortTitle,
                lessonTitle: lesson.title,
                lessonId: lesson.id,
                seen: isSeen,
              });
            } else if (isSeen && !existing.seen) {
              byKey.set(key, { ...existing, seen: true });
            }
          }
        }
      }
    }
    return Array.from(byKey.values()).sort((a, b) => a.term.localeCompare(b.term, 'es'));
  }, [completedLessons, coursesData]);

  const seenCount = useMemo(() => allEntries.filter((e) => e.seen).length, [allEntries]);

  const visibleEntries = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return allEntries.filter((entry) => {
      if (filterMode === 'seen' && !entry.seen) return false;
      if (!normalizedQuery) return true;
      return (
        entry.term.toLowerCase().includes(normalizedQuery) ||
        entry.simpleDefinition.toLowerCase().includes(normalizedQuery) ||
        entry.example.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [allEntries, filterMode, query]);

  return (
    <div className="space-y-5">
      <Card className="p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-[var(--brand-primary)] shrink-0" aria-hidden="true" />
            <div>
              <h2 className="text-base font-extrabold">Tu Glosario de programación</h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Has desbloqueado {seenCount} de {allEntries.length} términos en tus lecciones.
              </p>
            </div>
          </div>

          <div className="inline-flex rounded-xl bg-[var(--bg-surface-muted)] p-1 border border-[var(--border-subtle)] self-start">
            <button
              type="button"
              onClick={() => setFilterMode('seen')}
              aria-pressed={filterMode === 'seen'}
              className={[
                'px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer min-h-[36px]',
                filterMode === 'seen'
                  ? 'bg-[var(--bg-surface)] text-[var(--brand-primary)] shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
              ].join(' ')}
            >
              Vistos ({seenCount})
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              aria-pressed={filterMode === 'all'}
              className={[
                'px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer min-h-[36px]',
                filterMode === 'all'
                  ? 'bg-[var(--bg-surface)] text-[var(--brand-primary)] shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
              ].join(' ')}
            >
              Todos ({allEntries.length})
            </button>
          </div>
        </div>

        <label className="relative block">
          <span className="sr-only">Buscar término en el glosario</span>
          <Search
            className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar palabra (ej. variable, bucle, f-string)..."
            className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] text-sm font-semibold text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--brand-primary)]"
          />
        </label>
      </Card>

      {visibleEntries.length === 0 ? (
        <Card className="p-6 text-center space-y-3">
          <Mascot mood="idle" size={60} className="mx-auto" />
          <p className="text-sm font-extrabold">
            {filterMode === 'seen' && seenCount === 0
              ? 'Todavía no has desbloqueado términos'
              : 'No encontramos ese término'}
          </p>
          <p className="text-xs text-[var(--text-secondary)] max-w-sm mx-auto">
            {filterMode === 'seen' && seenCount === 0
              ? 'Cada vez que completes una lección, sus palabras nuevas se guardarán aquí automáticamente.'
              : 'Prueba buscando otra palabra o cambia a la pestaña "Todos".'}
          </p>
          {filterMode === 'seen' && allEntries.length > 0 && (
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className="text-xs font-extrabold text-[var(--brand-primary)] hover:underline cursor-pointer min-h-[44px] px-3"
            >
              Ver todos los términos del curso
            </button>
          )}
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {visibleEntries.map((entry) => (
            <Card key={entry.key} className="p-4 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-extrabold text-[var(--text-primary)]">
                    {entry.term}
                  </h3>
                  {entry.seen ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-[var(--semantic-success-soft)] text-[var(--semantic-success)]">
                      <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                      Visto
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-[var(--bg-surface-muted)] text-[var(--text-muted)]">
                      <Lock className="w-3 h-3" aria-hidden="true" />
                      Por ver
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  <InlineCodeText text={entry.simpleDefinition} />
                </p>

                <div className="rounded-xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] px-3 py-2 text-xs">
                  <span className="font-extrabold text-[var(--text-muted)] uppercase tracking-wider text-[10px] block mb-0.5">
                    Ejemplo
                  </span>
                  <code className="font-mono text-[var(--text-primary)]">{entry.example}</code>
                </div>
              </div>

              <p className="text-[11px] font-bold text-[var(--text-muted)]">
                {entry.courseTitle} · {entry.lessonTitle}
              </p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
