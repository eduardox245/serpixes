import { useState } from 'react';
import { ChevronLeft, ChevronRight, Flame, Snowflake } from 'lucide-react';
import { toLocalDayKey } from '@/core/store/useProgressStore';

interface StreakCalendarProps {
  activeDays: string[];
  frozenDays: string[];
}

const WEEKDAYS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const MONTHS_ES = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];

export function StreakCalendar({ activeDays, frozenDays }: StreakCalendarProps) {
  const today = new Date();
  const todayKey = toLocalDayKey(today);
  const [monthOffset, setMonthOffset] = useState(0);

  const viewDate = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  // Monday = 0 .. Sunday = 6
  const startOffset = (new Date(year, month, 1).getDay() + 6) % 7;

  const activeSet = new Set(activeDays);
  const frozenSet = new Set(frozenDays);

  const cells: Array<{
    key: string;
    dayNumber: number;
    isToday: boolean;
    isActive: boolean;
    isFrozen: boolean;
  } | null> = [];

  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    const dt = new Date(year, month, d);
    const key = toLocalDayKey(dt);
    cells.push({
      key,
      dayNumber: d,
      isToday: key === todayKey,
      isActive: activeSet.has(key),
      isFrozen: frozenSet.has(key),
    });
  }

  return (
    <div className="rounded-xl border-2 border-[#1D1A26] dark:border-[#FAF6EE]/25 bg-[#FFFDF6] dark:bg-[#221E2E] overflow-hidden">
      {/* Cabecera de mes con navegación */}
      <div className="bg-[#1D1A26] dark:bg-[#13101B] text-[#FFFDF6] px-3.5 py-2.5 flex items-center justify-between">
        <span className="text-xs font-black uppercase tracking-wider">
          {MONTHS_ES[month]} {year}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setMonthOffset((m) => m - 1)}
            aria-label="Mes anterior"
            className="w-8 h-8 rounded-lg hover:bg-white/15 flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setMonthOffset((m) => Math.min(0, m + 1))}
            disabled={monthOffset >= 0}
            aria-label="Mes siguiente"
            className="w-8 h-8 rounded-lg hover:bg-white/15 disabled:opacity-35 flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Cuadrícula compacta */}
      <div className="p-3 space-y-2">
        <div className="grid grid-cols-7 gap-1.5 text-center">
          {WEEKDAYS.map((w) => (
            <div
              key={w}
              className="text-[10px] font-black text-[#5A5268] dark:text-[#9D95B0] uppercase"
            >
              {w}
            </div>
          ))}
        </div>

        <div
          className="grid grid-cols-7 gap-1.5"
          role="grid"
          aria-label={`Calendario de racha de ${MONTHS_ES[month]} ${year}`}
        >
          {cells.map((day, idx) =>
            day ? (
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
                  'h-8 rounded-lg border text-[11px] font-black flex items-center justify-center transition-colors',
                  day.isToday
                    ? 'bg-[#E85A47] text-white border-[#1D1A26] ring-2 ring-[#E85A47]/40'
                    : day.isActive
                    ? 'bg-[#FDE7D4] dark:bg-[#3E2418] text-[#E5523A] dark:text-[#FF8C5A] border-[#1D1A26]/70 dark:border-[#FF8C5A]/50'
                    : day.isFrozen
                    ? 'bg-[#DBEAFE] dark:bg-[#192B47] text-[#2563EB] dark:text-[#7DD3FC] border-[#2563EB]/50'
                    : 'bg-[#FAF4E6] dark:bg-[#2A2538] text-[#5A5268] dark:text-[#9D95B0] border-[#1D1A26]/15 dark:border-white/10',
                ].join(' ')}
              >
                {day.isActive && !day.isToday ? (
                  <Flame className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                ) : day.isFrozen && !day.isToday ? (
                  <Snowflake className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <span>{day.dayNumber}</span>
                )}
              </div>
            ) : (
              <div key={`empty-${idx}`} className="h-8" />
            )
          )}
        </div>

        <div className="flex items-center justify-end gap-4 pt-1 text-[10px] font-bold text-[#5A5268] dark:text-[#9D95B0]">
          <span className="inline-flex items-center gap-1">
            <Flame className="w-3 h-3 text-[#E5523A] fill-current" aria-hidden="true" />
            Activo
          </span>
          <span className="inline-flex items-center gap-1">
            <Snowflake className="w-3 h-3 text-[#2563EB]" aria-hidden="true" />
            Congelado
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#E85A47]" />
            Hoy
          </span>
        </div>
      </div>
    </div>
  );
}
