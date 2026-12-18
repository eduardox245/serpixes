import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Code2,
  Crown,
  Flame,
  GitBranch,
  Lock,
  Repeat,
  ShieldCheck,
  Target,
  Trophy,
} from 'lucide-react';
import {
  COURSE_CONFIGS,
  getCourseById,
  getCourseConfigById,
  hasLoadedUnits,
  loadCourseUnits,
} from '@content/catalog';
import { useProfileStore } from '@/core/store/useProfileStore';
import { getTodayXp, useProgressStore } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import type { Lesson, Unit } from '@/features/exercises/schema';
import type { NavTab } from '@/features/navigation/AppShell';
import { Mascot } from '@/shared/components/Mascot';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

interface HomeDashboardViewProps {
  onNavigate: (tab: NavTab) => void;
  onStartLesson: (lesson: Lesson, isPracticeMode?: boolean) => void;
  onOpenCourse: (courseId: string) => void;
}

function getLast7DaysBars(activityDates: string[]): { label: string; heightPct: number; active: boolean }[] {
  const dayLabels = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const set = new Set(activityDates);
  const res: { label: string; heightPct: number; active: boolean }[] = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    const active = set.has(iso);
    res.push({
      label: dayLabels[d.getDay()],
      heightPct: active ? 78 : 26,
      active,
    });
  }
  return res;
}

const NODE_ICONS = [GitBranch, Repeat, Code2, Trophy];

export function HomeDashboardView({
  onNavigate,
  onStartLesson,
  onOpenCourse,
}: HomeDashboardViewProps) {
  const activeProfileId = useProfileStore((s) => s.activeProfileId);
  const profiles = useProfileStore((s) => s.profiles);
  const activeProfile = profiles.find((p) => p.id === activeProfileId);
  const displayName = activeProfile?.name?.trim() || 'Estudiante';

  const xp = useProgressStore((s) => s.xp);
  const streakDays = useProgressStore((s) => s.streakDays);
  const dailyXp = useProgressStore((s) => s.dailyXp);
  const dailyXpDate = useProgressStore((s) => s.dailyXpDate);
  const completedLessons = useProgressStore((s) => s.completedLessons);
  const activeDaysHistory = useProgressStore((s) => s.activeDaysHistory);
  const activeCourseId = useProgressStore((s) => s.activeCourseId);

  const dailyGoalXp = useSettingsStore((s) => s.dailyGoalXp);

  const [courseUnits, setCourseUnits] = useState<Unit[]>(
    () => getCourseById(activeCourseId).units
  );

  useEffect(() => {
    let cancelled = false;
    if (hasLoadedUnits(activeCourseId)) {
      setCourseUnits(getCourseById(activeCourseId).units);
      return;
    }
    loadCourseUnits(activeCourseId).then((units) => {
      if (!cancelled) setCourseUnits(units);
    });
    return () => {
      cancelled = true;
    };
  }, [activeCourseId]);

  const activeConfig = getCourseConfigById(activeCourseId);
  const allCourseLessons = useMemo(
    () => courseUnits.flatMap((u) => u.lessons),
    [courseUnits]
  );

  const firstPendingGlobalIdx = allCourseLessons.findIndex((l) => !completedLessons[l.id]);
  const activeGlobalIdx =
    firstPendingGlobalIdx === -1
      ? Math.max(0, allCourseLessons.length - 1)
      : firstPendingGlobalIdx;
  const nextLesson = allCourseLessons[activeGlobalIdx] ?? null;

  // Active unit for the "Ruta de Aprendizaje" strip
  const activeUnit = useMemo(() => {
    if (courseUnits.length === 0) return null;
    if (nextLesson) {
      const found = courseUnits.find((u) => u.id === nextLesson.unitId);
      if (found) return found;
    }
    return courseUnits[0];
  }, [courseUnits, nextLesson]);

  const unitLessons = activeUnit?.lessons ?? [];
  const unitDoneCount = unitLessons.filter((l) => Boolean(completedLessons[l.id])).length;
  const unitTotalCount = Math.max(1, unitLessons.length);
  const unitPct = Math.round((unitDoneCount / unitTotalCount) * 100);

  // Pick 4 sequential lessons from the active unit centered around the active lesson
  const visibleRouteLessons = useMemo(() => {
    if (unitLessons.length <= 4) return unitLessons;
    const activeInUnit = unitLessons.findIndex((l) => !completedLessons[l.id]);
    const start = Math.max(
      0,
      Math.min(unitLessons.length - 4, activeInUnit <= 0 ? 0 : activeInUnit - 1)
    );
    return unitLessons.slice(start, start + 4);
  }, [unitLessons, completedLessons]);

  const todayXp = getTodayXp(dailyXp, dailyXpDate);
  const cappedTodayXp = Math.min(todayXp, dailyGoalXp);
  const dailyGoalPct = Math.min(100, Math.round((todayXp / Math.max(1, dailyGoalXp)) * 100));
  const level = Math.floor(xp / 100) + 1;
  const totalLessonsDone = Object.keys(completedLessons).length;

  const weeklyBars = useMemo(() => getLast7DaysBars(activeDaysHistory), [activeDaysHistory]);

  // 2 real featured courses for "Cursos Actuales"
  const featuredCourses = useMemo(() => {
    const playable = COURSE_CONFIGS.filter((c) => c.status !== 'proximamente');
    const ordered = [
      activeConfig,
      ...playable.filter((c) => c.id !== activeConfig.id),
    ].slice(0, 2);
    return ordered.map((cfg) => {
      const loaded = getCourseById(cfg.id);
      const lessons = loaded.units.flatMap((u) => u.lessons);
      const done =
        lessons.length > 0
          ? lessons.filter((l) => Boolean(completedLessons[l.id])).length
          : 0;
      const total = Math.max(1, lessons.length || cfg.lessonCountHint);
      return {
        cfg,
        pct: Math.round((done / total) * 100),
      };
    });
  }, [activeConfig, completedLessons]);

  const ringR = 28;
  const ringC = 2 * Math.PI * ringR;
  const ringOffset = ringC * (1 - dailyGoalPct / 100);

  const handleContinueLesson = () => {
    soundEngine.tap();
    haptics.light();
    if (nextLesson) {
      onStartLesson(nextLesson, false);
    } else {
      onOpenCourse(activeConfig.id);
    }
  };

  return (
    <div className="space-y-5">
      {/* ==================== MOBILE HOME (mobile-home exact match) ==================== */}
      <div className="lg:hidden space-y-5">
        <div>
          <h1 className="font-display text-2xl font-black tracking-tight">
            ¡Hola, {displayName}!
          </h1>
          <p className="text-xs font-semibold text-[var(--text-secondary)]">
            {activeUnit
              ? `Unidad ${activeUnit.order}: ${activeUnit.title}`
              : activeConfig.title}
          </p>
        </div>

        {/* Hero Card */}
        <section className="rounded-[22px] bg-gradient-to-br from-[#14203C] to-[#1D2B52] border border-[#283B5E] p-4 shadow-[var(--shadow-md)] flex items-center gap-3.5">
          <div className="shrink-0">
            <Mascot mood="saludo" size={96} />
          </div>
          <div className="flex-1 min-w-0 space-y-2">
            <div>
              <p className="font-display text-base font-black leading-tight">
                ¡Sigue aprendiendo!
              </p>
              <p className="text-[11px] font-semibold text-[#94A6C9]">
                {unitPct}% de la Unidad {activeUnit?.order ?? 1} · {unitDoneCount}/{unitTotalCount} lecciones
              </p>
            </div>
            <div className="h-2 rounded-full bg-[#223354] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#1FD2B2] transition-all duration-500"
                style={{ width: `${Math.max(6, unitPct)}%` }}
              />
            </div>
            <button
              type="button"
              onClick={handleContinueLesson}
              className="w-full py-2.5 px-4 rounded-[12px] bg-[#7C5CFF] hover:bg-[#8F74FF] border-b-[3px] border-[#5A39D6] text-white font-display font-extrabold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Continuar Lección</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* Combined Daily Goal + Streak Row */}
        <section className="rounded-[20px] bg-[#111A2E] border border-[#283B5E] p-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
              <svg className="w-14 h-14 -rotate-90" viewBox="0 0 68 68" aria-hidden="true">
                <circle cx="34" cy="34" r={ringR} fill="none" stroke="#223354" strokeWidth="6" />
                <circle
                  cx="34"
                  cy="34"
                  r={ringR}
                  fill="none"
                  stroke="#1FD2B2"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={ringC}
                  strokeDashoffset={ringOffset}
                />
              </svg>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-[#94A6C9]">Objetivo Diario</p>
              <p className="font-display text-sm font-black">{dailyGoalPct}% completado</p>
              <p className="text-[11px] font-semibold text-[#94A6C9]">
                {cappedTodayXp} / {dailyGoalXp} XP
              </p>
            </div>
          </div>

          <div className="h-10 w-px bg-[#283B5E]" aria-hidden="true" />

          <div className="text-right shrink-0">
            <p className="text-[11px] font-semibold text-[#94A6C9]">Racha de</p>
            <p className="font-display text-sm font-black inline-flex items-center gap-1 text-[#FF8A3D]">
              <span>
                {streakDays} {streakDays === 1 ? 'día' : 'días'}
              </span>
              <Flame className="w-4 h-4 fill-current" />
            </p>
          </div>
        </section>

        {/* Vertical Learning Route (mobile-home exact style) */}
        <section className="space-y-3">
          <div>
            <h2 className="font-display text-base font-black">Ruta de Aprendizaje</h2>
            <p className="text-xs font-semibold text-[#94A6C9]">
              {activeUnit ? `Unidad ${activeUnit.order}: ${activeUnit.title}` : activeConfig.title}
            </p>
          </div>

          <div className="rounded-[22px] bg-[#111A2E] border border-[#283B5E] p-5 space-y-5">
            {visibleRouteLessons.map((lesson, idx) => {
              const gIdx = allCourseLessons.findIndex((l) => l.id === lesson.id);
              const isDone = Boolean(completedLessons[lesson.id]);
              const isCurrent = gIdx === activeGlobalIdx;
              const isLocked = !isDone && gIdx > activeGlobalIdx;
              const alignRight = idx % 2 === 1;

              return (
                <div
                  key={lesson.id}
                  className={`flex items-center gap-4 ${alignRight ? 'flex-row-reverse text-right' : ''}`}
                >
                  <button
                    type="button"
                    disabled={isLocked}
                    onClick={() => {
                      if (isLocked) return;
                      soundEngine.tap();
                      onStartLesson(lesson, false);
                    }}
                    className={[
                      'w-16 h-16 rounded-full flex items-center justify-center shrink-0 border-2 transition-all',
                      isDone
                        ? 'bg-[#1FD2B2] border-[#149E86] text-[#06211C] cursor-pointer'
                        : isCurrent
                        ? 'bg-[#113538] border-[#1FD2B2] ring-4 ring-[#1FD2B2]/25 cursor-pointer'
                        : 'bg-[#192642] border-[#283B5E] text-[#64789E] cursor-not-allowed',
                    ].join(' ')}
                  >
                    {isDone ? (
                      <Check className="w-7 h-7 stroke-[3]" />
                    ) : isCurrent ? (
                      <img
                        src="./icons/app-icon-small.svg"
                        alt=""
                        width={42}
                        height={42}
                        className="rounded-full"
                      />
                    ) : (
                      <Lock className="w-5 h-5" />
                    )}
                  </button>

                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-bold text-[#94A6C9]">
                      {activeUnit?.order ?? 1}.{lesson.order}
                    </p>
                    <p className="font-display text-sm font-black truncate">{lesson.title}</p>
                    {isCurrent && (
                      <button
                        type="button"
                        onClick={() => onStartLesson(lesson, false)}
                        className="mt-1 inline-block px-2.5 py-0.5 rounded-[8px] bg-[#1FD2B2] text-[#06211C] text-[10px] font-black uppercase cursor-pointer"
                      >
                        ¡APRENDER AHORA!
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom 2 compact cards: Logro Reciente + Curso Actual */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onNavigate('achievements')}
            className="rounded-[18px] bg-[#111A2E] border border-[#283B5E] p-3.5 text-left space-y-2 cursor-pointer"
          >
            <p className="text-[11px] font-semibold text-[#94A6C9]">Logro Reciente</p>
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[#FF8A3D] shrink-0" />
              <span className="font-display text-xs font-black truncate">
                {totalLessonsDone >= 1 ? 'Primer Paso' : 'Nivel 1'}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenCourse(activeConfig.id)}
            className="rounded-[18px] bg-[#111A2E] border border-[#283B5E] p-3.5 text-left space-y-2 cursor-pointer"
          >
            <p className="text-[11px] font-semibold text-[#94A6C9]">Curso actual</p>
            <div className="flex items-center justify-between gap-1">
              <span className="font-display text-xs font-black truncate">
                {activeConfig.shortTitle}
              </span>
              <span className="text-[11px] font-extrabold text-[#1FD2B2]">
                {featuredCourses[0]?.pct ?? 0}%
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-[#223354] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#1FD2B2]"
                style={{ width: `${Math.max(8, featuredCourses[0]?.pct ?? 0)}%` }}
              />
            </div>
          </button>
        </div>
      </div>

      {/* ==================== DESKTOP HOME (desktop-home exact match) ==================== */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-6 items-start">
        {/* LEFT MAIN COLUMN (8/12) */}
        <div className="lg:col-span-8 space-y-5">
          {/* 1. HERO BANNER WITH BYTE + PROGRESS + VIOLET CTA */}
          <section className="rounded-[24px] bg-gradient-to-r from-[#141F3D] via-[#1B2552] to-[#15203E] border border-[#283B5E] p-6 shadow-[var(--shadow-md)] flex items-center gap-6">
            <div className="shrink-0">
              <Mascot mood="saludo" size={146} followCursor />
            </div>

            <div className="flex-1 min-w-0 space-y-3">
              <div>
                <h1 className="font-display text-2xl font-black tracking-tight text-white">
                  ¡Sigue aprendiendo {activeConfig.shortTitle}!
                </h1>
                <p className="text-xs sm:text-sm font-semibold text-[#94A6C9] mt-0.5">
                  {unitPct}% de la Unidad {activeUnit?.order ?? 1} · {unitDoneCount}/{unitTotalCount} lecciones
                </p>
              </div>

              <div className="h-3 rounded-full bg-[#223354] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#1FD2B2] transition-all duration-500"
                  style={{ width: `${Math.max(6, unitPct)}%` }}
                />
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={handleContinueLesson}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[14px] bg-[#7C5CFF] hover:bg-[#8F74FF] border-b-[3px] border-[#5A39D6] active:translate-y-[1px] text-white font-display font-extrabold text-sm shadow-[0_8px_20px_rgba(124,92,255,0.35)] transition-all cursor-pointer"
                >
                  <span>Continuar Lección</span>
                </button>
              </div>
            </div>
          </section>

          {/* 2. RUTA DE APRENDIZAJE — 4 Connected Horizontal Lesson Cards */}
          <section className="rounded-[24px] bg-[#111A2E] border border-[#283B5E] p-5 space-y-4 shadow-[var(--shadow-sm)]">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-black text-[#EEF4FF]">
                Ruta de Aprendizaje
              </h2>
              <button
                type="button"
                onClick={() => onOpenCourse(activeConfig.id)}
                className="text-xs font-extrabold text-[#1FD2B2] hover:underline cursor-pointer"
              >
                Ver unidad completa →
              </button>
            </div>

            <div className="grid grid-cols-4 gap-3.5">
              {visibleRouteLessons.map((lesson, idx) => {
                const gIdx = allCourseLessons.findIndex((l) => l.id === lesson.id);
                const isDone = Boolean(completedLessons[lesson.id]);
                const isCurrent = gIdx === activeGlobalIdx;
                const isLocked = !isDone && gIdx > activeGlobalIdx;
                const Icon = NODE_ICONS[idx % NODE_ICONS.length];

                return (
                  <div
                    key={lesson.id}
                    className={[
                      'relative rounded-[18px] p-4 flex flex-col items-center justify-between text-center gap-3 min-h-[158px] border transition-all',
                      isDone
                        ? 'bg-[#102E35] border-[#1FD2B2]/45'
                        : isCurrent
                        ? 'bg-[#192642] border-2 border-[#7C5CFF] shadow-[0_0_24px_rgba(124,92,255,0.28)]'
                        : 'bg-[#152038] border-[#283B5E] opacity-75',
                    ].join(' ')}
                  >
                    <span className="absolute top-2.5 right-2.5">
                      {isDone ? (
                        <span className="w-5 h-5 rounded-full bg-[#1FD2B2] text-[#06211C] flex items-center justify-center">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </span>
                      ) : isLocked ? (
                        <Lock className="w-4 h-4 text-[#64789E]" />
                      ) : null}
                    </span>

                    <Icon
                      className={`w-7 h-7 mt-1 ${
                        isDone
                          ? 'text-[#1FD2B2]'
                          : isCurrent
                          ? 'text-[#9B82FF]'
                          : 'text-[#64789E]'
                      }`}
                    />

                    <div className="space-y-0.5">
                      <p className="text-[11px] font-bold text-[#94A6C9]">
                        {activeUnit?.order ?? 1}.{lesson.order}
                      </p>
                      <p className="text-xs font-extrabold text-[#EEF4FF] line-clamp-2 leading-snug">
                        {lesson.title}
                      </p>
                    </div>

                    {isCurrent ? (
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.tap();
                          onStartLesson(lesson, false);
                        }}
                        className="w-full py-1.5 px-2.5 rounded-[10px] bg-[#7C5CFF] hover:bg-[#8F74FF] text-white text-[11px] font-black cursor-pointer"
                      >
                        Aprender ahora
                      </button>
                    ) : isDone ? (
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.tap();
                          onStartLesson(lesson, false);
                        }}
                        className="text-[11px] font-extrabold text-[#1FD2B2] hover:underline cursor-pointer"
                      >
                        Repasar
                      </button>
                    ) : (
                      <span className="text-[10px] font-bold text-[#64789E]">Bloqueada</span>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* 3. BOTTOM 2-CARD ROW: Objetivo Diario | Cursos Actuales */}
          <div className="grid grid-cols-12 gap-5">
            {/* Objetivo Diario */}
            <section className="col-span-5 rounded-[22px] bg-[#111A2E] border border-[#283B5E] p-5 space-y-3 shadow-[var(--shadow-sm)]">
              <h3 className="font-display text-sm font-black text-[#EEF4FF]">
                Objetivo Diario
              </h3>
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                  <svg className="w-16 h-16 -rotate-90" viewBox="0 0 68 68" aria-hidden="true">
                    <circle cx="34" cy="34" r={ringR} fill="none" stroke="#223354" strokeWidth="7" />
                    <circle
                      cx="34"
                      cy="34"
                      r={ringR}
                      fill="none"
                      stroke="#1FD2B2"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeDasharray={ringC}
                      strokeDashoffset={ringOffset}
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-display text-lg font-black text-[#EEF4FF]">
                    {dailyGoalPct}% completado
                  </p>
                  <p className="text-xs font-semibold text-[#94A6C9]">
                    {cappedTodayXp} / {dailyGoalXp} XP
                  </p>
                </div>
              </div>
            </section>

            {/* Cursos Actuales */}
            <section className="col-span-7 rounded-[22px] bg-[#111A2E] border border-[#283B5E] p-5 space-y-3 shadow-[var(--shadow-sm)]">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-black text-[#EEF4FF]">
                  Cursos Actuales
                </h3>
                <button
                  type="button"
                  onClick={() => onNavigate('learn')}
                  className="text-[11px] font-extrabold text-[#94A6C9] hover:text-white cursor-pointer"
                >
                  Ver todos →
                </button>
              </div>
              <div className="space-y-3">
                {featuredCourses.map(({ cfg, pct }, idx) => (
                  <button
                    key={cfg.id}
                    type="button"
                    onClick={() => onOpenCourse(cfg.id)}
                    className="w-full text-left space-y-1.5 group cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-xs font-extrabold">
                      <span className="truncate group-hover:text-[#1FD2B2] transition-colors">
                        {cfg.title}
                      </span>
                      <span className="text-[#94A6C9]">{pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#223354] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.max(pct > 0 ? 8 : 4, pct)}%`,
                          backgroundColor: idx === 0 ? '#1FD2B2' : '#7C5CFF',
                        }}
                      />
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* RIGHT STATS COLUMN (4/12) */}
        <div className="lg:col-span-4 space-y-5">
          {/* 1. SERPIXES PRO GOLDEN CARD (exact to desktop-home top-right) */}
          <section className="rounded-[22px] bg-[#2A2112] border border-[#F3B93B]/45 p-5 shadow-[0_10px_28px_rgba(243,185,59,0.12)] flex items-center gap-4">
            <div className="relative shrink-0">
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 z-10 w-6 h-6 rounded-full bg-[#F3B93B] text-[#1A1205] flex items-center justify-center shadow">
                <Crown className="w-3.5 h-3.5 fill-current" />
              </span>
              <Mascot mood="happy" size={88} interactive={false} />
            </div>
            <div className="min-w-0 space-y-2">
              <p className="font-display text-sm font-black uppercase tracking-wide text-[#F3B93B]">
                SERPIXES PRO
              </p>
              <p className="text-xs font-medium text-[#E6DCC6] leading-snug">
                Sin límites, certificados y práctica inteligente
              </p>
              <button
                type="button"
                onClick={() => {
                  soundEngine.tap();
                  onNavigate('pro');
                }}
                className="px-4 py-1.5 rounded-[10px] bg-[#F3B93B] hover:brightness-105 text-[#1A1205] font-display font-black text-xs cursor-pointer"
              >
                Ver Pro
              </button>
            </div>
          </section>

          {/* 2. ESTADÍSTICAS DE LA SEMANA (7-day bar chart) */}
          <section className="rounded-[22px] bg-[#111A2E] border border-[#283B5E] p-5 space-y-4 shadow-[var(--shadow-sm)]">
            <h3 className="font-display text-sm font-black text-[#EEF4FF]">
              Estadísticas de la semana
            </h3>

            <div className="h-24 flex items-end justify-between gap-2 px-1">
              {weeklyBars.map((b, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                  <div
                    className="w-full max-w-[16px] rounded-t-[6px] transition-all"
                    style={{
                      height: `${b.heightPct}%`,
                      backgroundColor: b.active ? '#1FD2B2' : '#283B5E',
                    }}
                  />
                  <span className="text-[10px] font-bold text-[#94A6C9]">{b.label}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-[11px] font-bold text-[#94A6C9] pt-1 border-t border-[#283B5E]">
              <span className="inline-flex items-center gap-1">
                <Target className="w-3.5 h-3.5 text-[#1FD2B2]" />
                Lecciones: {totalLessonsDone}
              </span>
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#7C5CFF]" />
                Nivel {level}
              </span>
            </div>
          </section>

          {/* 3. LOGROS RECIENTES (3 badges row) */}
          <section className="rounded-[22px] bg-[#111A2E] border border-[#283B5E] p-5 space-y-3 shadow-[var(--shadow-sm)]">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-black text-[#EEF4FF]">
                Logros Recientes
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('achievements')}
                className="text-[11px] font-extrabold text-[#1FD2B2] hover:underline cursor-pointer"
              >
                Ver todos
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              {[
                { label: 'Primer Paso', active: totalLessonsDone >= 1, color: '#FF8A3D' },
                { label: `Racha ${streakDays}d`, active: streakDays >= 1, color: '#1FD2B2' },
                { label: `Nivel ${level}`, active: level >= 1, color: '#F3B93B' },
              ].map((badge) => (
                <button
                  key={badge.label}
                  type="button"
                  onClick={() => onNavigate('achievements')}
                  className="rounded-[14px] bg-[#192642] border border-[#283B5E] p-2.5 flex flex-col items-center gap-1.5 cursor-pointer hover:border-[#7C5CFF]"
                >
                  <Award
                    className="w-6 h-6"
                    style={{ color: badge.active ? badge.color : '#64789E' }}
                  />
                  <span className="text-[10px] font-extrabold text-[#EEF4FF] truncate w-full">
                    {badge.label}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* 4. ACCESOS RÁPIDOS */}
          <section className="rounded-[22px] bg-[#111A2E] border border-[#283B5E] p-5 space-y-2.5 shadow-[var(--shadow-sm)]">
            <h3 className="font-display text-sm font-black text-[#EEF4FF]">Accesos Rápidos</h3>
            <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-[#94A6C9]">
              <button
                type="button"
                onClick={() => onNavigate('practice')}
                className="hover:text-[#1FD2B2] transition-colors cursor-pointer"
              >
                Desafío del día
              </button>
              <button
                type="button"
                onClick={() => onNavigate('learn')}
                className="hover:text-[#1FD2B2] transition-colors cursor-pointer"
              >
                Cursos
              </button>
              <button
                type="button"
                onClick={() => onNavigate('profile')}
                className="hover:text-[#1FD2B2] transition-colors cursor-pointer"
              >
                Glosario
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
