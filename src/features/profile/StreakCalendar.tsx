import { Flame, Snowflake } from 'lucide-react';
import { toLocalDayKey } from '@/core/store/useProgressStore';
import { Card } from '@/shared/components/Card';

interface StreakCalendarProps {
  activeDays: string[];
  frozenDays: string[];
}

export function StreakCalendar({ activeDays, frozenDays }: StreakCalendarProps) {
  const today = new Date();
  const todayKey = toLocalDayKey(today);
  const activeSet = new Set(activeDays);
  const frozenSet = new Set(frozenDays);

  // Build the last 28 local calendar days (4 weeks)
  const days = Array.from({ length: 28 }, (_, idx) => {
    const dt = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (27 - idx));
    const key = toLocalDayKey(dt);
    return {
      key,
      dayNumber: dt.getDate(),
      isToday: key === todayKey,
      isActive: activeSet.has(key),
      isFrozen: frozenSet.has(key),
    };
  });

  return (
    <Card className="p-5 space-y-4">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div>
          <h2 className="text-base font-extrabold">Calendario de racha</h2>
          <p className="text-xs text-[var(--text-muted)]">Últimos 28 días en tu horario local</p>
        </div>
        <div className="flex items-center gap-3 text-[11px] font-bold text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-streak)]" />
            Activo
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-gems)]" />
            Congelado
          </span>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2" role="grid" aria-label="Calendario de los últimos 28 días">
        {days.map((day) => (
          <div
            key={day.key}
            title={
              day.isActive
                ? `${day.key}: practicado`
                : day.isFrozen
                ? `${day.key}: racha congelada`
                : day.key
            }
            className={[
              'aspect-square rounded-[var(--radius-sm)] flex flex-col items-center justify-center text-xs font-extrabold border transition-colors',
              day.isActive
                ? 'bg-[var(--accent-streak)] text-white border-[var(--accent-streak)]'
                : day.isFrozen
                ? 'bg-[var(--accent-gems-soft)] text-[var(--accent-gems)] border-[var(--accent-gems)]/50'
                : 'bg-[var(--bg-surface-muted)] text-[var(--text-muted)] border-transparent',
              day.isToday ? 'ring-2 ring-[var(--brand-primary)] ring-offset-2 ring-offset-[var(--bg-surface)]' : '',
            ].join(' ')}
          >
            {day.isActive ? (
              <Flame className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            ) : day.isFrozen ? (
              <Snowflake className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <span>{day.dayNumber}</span>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}
