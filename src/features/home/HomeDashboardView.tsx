import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BarChart3,
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Crown,
  Dumbbell,
  Flame,
  Play,
  Settings,
  Star,
  Trophy,
  User,
  Zap,
} from 'lucide-react';
import {
  getCourseById,
  getCourseConfigById,
  hasLoadedUnits,
  loadCourseUnits,
} from '@content/catalog';
import { useProfileStore } from '@/core/store/useProfileStore';
import {
  isEntitlementProActive,
  useEntitlementStore,
} from '@/core/store/useEntitlementStore';
import { getTodayXp, useProgressStore } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import type { Lesson, Unit } from '@/features/exercises/schema';
import type { NavTab } from '@/features/navigation/AppShell';
import { ProPaywallModal } from '@/features/pro/ProPaywallModal';
import { Mascot } from '@/shared/components/Mascot';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

interface HomeDashboardViewProps {
  onNavigate: (tab: NavTab) => void;
  onStartLesson: (lesson: Lesson, isPracticeMode?: boolean) => void;
  onOpenCourse: (courseId: string) => void;
}

function getLast7DaysActivity(activityDates: string[]): { label: string; active: boolean }[] {
  const dayLabels = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const set = new Set(activityDates);
  const res: { label: string; active: boolean }[] = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    res.push({
      label: dayLabels[d.getDay()],
      active: set.has(iso),
    });
  }
  return res;
}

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
  const reviewsCompletedCount = useProgressStore((s) => s.reviewsCompletedCount);

  const dailyGoalXp = useSettingsStore((s) => s.dailyGoalXp);
  const entitlement = useEntitlementStore();
  const isPro = isEntitlementProActive(entitlement);
  const [showProPage, setShowProPage] = useState(false);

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
  const courseCompletedCount = useMemo(
    () => allCourseLessons.filter((l) => Boolean(completedLessons[l.id])).length,
    [allCourseLessons, completedLessons]
  );
  const courseTotalCount = Math.max(1, allCourseLessons.length || activeConfig.lessonCountHint);
  const coursePct = Math.round((courseCompletedCount / courseTotalCount) * 100);

  const nextLesson = useMemo(() => {
    const firstPending = allCourseLessons.find((l) => !completedLessons[l.id]);
    return firstPending ?? allCourseLessons[0] ?? null;
  }, [allCourseLessons, completedLessons]);

  const level = Math.floor(xp / 100) + 1;
  const todayXp = getTodayXp(dailyXp, dailyXpDate);
  const cappedTodayXp = Math.min(todayXp, dailyGoalXp);
  const dailyGoalPct = Math.min(100, Math.round((todayXp / Math.max(1, dailyGoalXp)) * 100));

  const last7 = useMemo(() => getLast7DaysActivity(activeDaysHistory), [activeDaysHistory]);
  const totalLessonsDone = Object.keys(completedLessons).length;

  // Real recent achievements derived from live progress store
  const recentAchievements = useMemo(() => {
    const items = [
      {
        id: 'first_lesson',
        title: 'Primer paso',
        desc:
          totalLessonsDone >= 1
            ? 'Completaste tu primera lección'
            : 'Completa tu primera lección guiada',
        unlocked: totalLessonsDone >= 1,
        tone: 'bg-[#7C5CFF]/20 text-[#9B82FF]',
        icon: Star,
      },
      {
        id: 'level_badge',
        title: `Nivel ${level}`,
        desc:
          level >= 2
            ? `Alcanzaste el nivel ${level} (${xp} XP)`
            : `${xp} / 100 XP para subir a Nivel 2`,
        unlocked: level >= 2,
        tone: 'bg-[#2ED69E]/20 text-[#2ED69E]',
        icon: BarChart3,
      },
      {
        id: 'first_review',
        title: 'Sin miedo al error',
        desc:
          reviewsCompletedCount >= 1
            ? 'Completaste tu primera práctica'
            : 'Completa una sesión de repaso',
        unlocked: reviewsCompletedCount >= 1,
        tone: 'bg-[#FFB72B]/20 text-[#FFB72B]',
        icon: Trophy,
      },
    ];
    return items.sort((a, b) => Number(b.unlocked) - Number(a.unlocked)).slice(0, 2);
  }, [totalLessonsDone, level, xp, reviewsCompletedCount]);

  // Circular ring geometry for Objetivo diario
  const ringR = 34;
  const ringC = 2 * Math.PI * ringR;
  const ringOffset = ringC * (1 - dailyGoalPct / 100);

  const handleContinueLearning = () => {
    soundEngine.tap();
    haptics.light();
    if (nextLesson) {
      onStartLesson(nextLesson, false);
    } else {
      onNavigate('learn');
    }
  };

  return (
    <div className="space-y-6">
      {/* ==================== MOBILE HOME (Reference Image 1, Panel 1) ==================== */}
      <div className="sm:hidden space-y-5">
        <div className="flex items-center justify-between pt-1">
          <div className="w-10" />
          <h1 className="font-display text-2xl font-black tracking-tight">Serpixes</h1>
          <button
            type="button"
            onClick={() => {
              soundEngine.tap();
              onNavigate('profile');
            }}
            aria-label="Configuración"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] cursor-pointer"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>

        {/* Hero Byte + Speech Bubble */}
        <div className="flex items-center justify-center gap-3 py-2">
          <Mascot mood="saludo" size={142} />
          <div className="relative rounded-[20px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-4 py-3 max-w-[190px] shadow-[var(--shadow-sm)]">
            <span
              aria-hidden="true"
              className="absolute -left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rotate-45 bg-[var(--bg-surface)] border-l border-b border-[var(--border-subtle)]"
            />
            <p className="relative z-10 text-sm font-extrabold leading-snug">
              ¡Hola, {displayName}! ¿Qué quieres hacer hoy?
            </p>
          </div>
        </div>

        {/* Primary Purple Card: Aprender */}
        <button
          type="button"
          onClick={() => {
            soundEngine.tap();
            onNavigate('learn');
          }}
          className="w-full rounded-[22px] bg-gradient-to-r from-[#7C5CFF] to-[#6845F2] border-b-[5px] border-[#4E2EC4] p-4 flex items-center gap-4 text-left text-white shadow-[var(--shadow-md)] active:translate-y-[2px] cursor-pointer"
        >
          <div className="w-12 h-12 rounded-[14px] bg-white/18 flex items-center justify-center shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-display text-lg font-black leading-tight">Aprender</p>
            <p className="text-xs font-semibold text-white/85 truncate">
              Continúa {activeConfig.shortTitle} ({courseCompletedCount}/{courseTotalCount})
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-white/80 shrink-0" />
        </button>

        {/* Secondary Card: Mis logros */}
        <button
          type="button"
          onClick={() => {
            soundEngine.tap();
            onNavigate('achievements');
          }}
          className="w-full rounded-[22px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 flex items-center gap-4 text-left shadow-[var(--shadow-sm)] cursor-pointer"
        >
          <div className="w-12 h-12 rounded-[14px] bg-[#2ED69E] text-[#06211A] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-display text-base font-black leading-tight">Mis logros</p>
            <p className="text-xs font-semibold text-[var(--text-secondary)]">
              Mira tu progreso y medallas
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-[var(--text-muted)] shrink-0" />
        </button>

        {/* Secondary Card: Estadísticas */}
        <button
          type="button"
          onClick={() => {
            soundEngine.tap();
            onNavigate('profile');
          }}
          className="w-full rounded-[22px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 flex items-center gap-4 text-left shadow-[var(--shadow-sm)] cursor-pointer"
        >
          <div className="w-12 h-12 rounded-[14px] bg-[#7C5CFF]/20 text-[#9B82FF] flex items-center justify-center shrink-0">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-display text-base font-black leading-tight">Estadísticas</p>
            <p className="text-xs font-semibold text-[var(--text-secondary)]">
              Racha de {streakDays} días · Nivel {level} · {xp} XP
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-[var(--text-muted)] shrink-0" />
        </button>
      </div>

      {/* ==================== DESKTOP / TABLET DASHBOARD (Reference Image 2) ==================== */}
      <div className="hidden sm:block space-y-6">
        {/* 1. TOP WELCOME BANNER WITH BYTE AS PROTAGONIST */}
        <section
          aria-label="Bienvenida"
          className="relative overflow-hidden rounded-[26px] border border-[#2B4170] bg-gradient-to-r from-[#132240] via-[#192E59] to-[#15264A] px-7 py-6 text-white shadow-[var(--shadow-md)]"
        >
          {/* Soft dark-blue illustrated clouds matching reference banner */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
            viewBox="0 0 1000 220"
            preserveAspectRatio="none"
          >
            <circle cx="430" cy="210" r="110" fill="#234078" />
            <circle cx="560" cy="200" r="130" fill="#274785" />
            <circle cx="710" cy="215" r="120" fill="#223D73" />
            <circle cx="880" cy="190" r="115" fill="#1E3668" />
          </svg>

          {/* Notification bell top-right */}
          <button
            type="button"
            onClick={() => {
              soundEngine.tap();
              onNavigate('profile');
            }}
            aria-label="Recordatorios y configuración"
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/18 border border-white/15 flex items-center justify-center text-white/90 transition-colors cursor-pointer"
          >
            <Bell className="w-4 h-4" />
          </button>

          <div className="relative z-10 flex items-center justify-between gap-6">
            {/* Left text + real streak/level pill */}
            <div className="space-y-3.5 max-w-md">
              <div>
                <h1 className="font-display text-3xl lg:text-[34px] font-black tracking-tight leading-tight">
                  ¡Hola, {displayName}!
                </h1>
                <p className="text-sm lg:text-[15px] font-semibold text-[#C5D4F0] mt-1">
                  Sigamos aprendiendo juntos con Byte
                </p>
              </div>

              <div className="inline-flex items-center gap-4 px-4 py-2.5 rounded-[16px] bg-[#0B152B]/70 border border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#FF8A24]/20 flex items-center justify-center text-[#FF9B30]">
                    <Flame className="w-5 h-5 fill-current" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-[#95A8CC] leading-none">
                      Racha actual
                    </p>
                    <p className="font-display text-base font-black text-white mt-0.5">
                      {streakDays} {streakDays === 1 ? 'día' : 'días'}
                    </p>
                  </div>
                </div>

                <span className="h-8 w-px bg-white/12" aria-hidden="true" />

                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#FFB72B]/20 flex items-center justify-center text-[#FFB72B]">
                    <Star className="w-5 h-5 fill-current" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-[#95A8CC] leading-none">Nivel</p>
                    <p className="font-display text-base font-black text-white mt-0.5">
                      {level}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Center-right Protagonist Byte */}
            <div className="hidden md:flex items-center justify-center shrink-0 -my-4">
              <Mascot mood="saludo" size={168} followCursor />
            </div>

            {/* Right Purple CTA Button */}
            <div className="shrink-0 pt-4 sm:pt-0">
              <button
                type="button"
                onClick={handleContinueLearning}
                className="inline-flex items-center gap-3 px-6 py-4 rounded-[18px] bg-gradient-to-b from-[#8A6DFF] to-[#6B48F5] hover:brightness-110 border-b-[4px] border-[#4E2EC4] active:translate-y-[2px] active:border-b-[2px] text-white font-display font-extrabold text-base shadow-[0_10px_24px_rgba(110,74,245,0.4)] transition-all cursor-pointer"
              >
                <Play className="w-5 h-5 fill-current shrink-0" aria-hidden="true" />
                <span className="text-left leading-tight">
                  Continuar
                  <br />
                  aprendiendo
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* 1B. SERPIXES PRO GOLDEN BANNER (Reference Image 3 — opens full-page Serpixes Pro) */}
        {!isPro && (
          <section
            aria-label="Serpixes Pro"
            className="relative overflow-hidden rounded-[22px] border border-[#FFC93C]/45 bg-gradient-to-r from-[#241E1C] via-[#2B241E] to-[#3B2E1B] px-6 py-4 text-white shadow-[0_8px_24px_rgba(255,201,60,0.08)] flex items-center justify-between gap-5"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-12 h-12 rounded-[16px] bg-[#FFC93C]/18 border border-[#FFC93C]/35 flex items-center justify-center text-[#FFC93C] shrink-0">
                <Crown className="w-7 h-7 fill-current" aria-hidden="true" />
              </div>
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2">
                  <p className="font-display text-base font-black text-[#FFC93C]">
                    Serpixes Pro
                  </p>
                  <span className="text-xs font-semibold text-[#E8DCC0] truncate">
                    · Lleva tu aprendizaje al siguiente nivel
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-[#D9CEB8]">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FFC93C]" />
                    Certificados descargables
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FFC93C]" />
                    Repaso inteligente
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FFC93C]" />
                    Acceso sin conexión
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.tap();
                setShowProPage(true);
              }}
              className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-b from-[#FFD452] to-[#F5B014] hover:brightness-105 border-b-[3px] border-[#BD7F00] text-[#231700] font-display font-black text-sm shadow-md transition-all cursor-pointer"
            >
              <span>Descubrir Pro →</span>
            </button>
          </section>
        )}

        {/* 2. TWO-COLUMN MAIN DASHBOARD GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT MAIN COLUMN (8/12) */}
          <div className="lg:col-span-8 space-y-6">
            {/* TU PROGRESO — Objetivo diario */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-black flex items-center gap-2">
                  <Star className="w-5 h-5 text-[#FFB72B] fill-current" aria-hidden="true" />
                  <span>Tu progreso</span>
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.tap();
                    onNavigate('profile');
                  }}
                  className="text-xs font-extrabold text-[#937BFF] hover:text-[#B19EFF] transition-colors cursor-pointer"
                >
                  Ver estadísticas →
                </button>
              </div>

              <div className="rounded-[22px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 shadow-[var(--shadow-sm)] flex items-center gap-5">
                {/* Turquoise circular progress ring */}
                <div className="relative w-[84px] h-[84px] shrink-0 flex items-center justify-center">
                  <svg className="w-[84px] h-[84px] -rotate-90" viewBox="0 0 84 84" aria-hidden="true">
                    <circle
                      cx="42"
                      cy="42"
                      r={ringR}
                      fill="none"
                      stroke="var(--progress-track)"
                      strokeWidth="8"
                    />
                    <circle
                      cx="42"
                      cy="42"
                      r={ringR}
                      fill="none"
                      stroke="#2ED69E"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={ringC}
                      strokeDashoffset={ringOffset}
                    />
                  </svg>
                  <span className="absolute font-display text-lg font-black">
                    {dailyGoalPct}%
                  </span>
                </div>

                {/* Goal text + turquoise bar */}
                <div className="flex-1 min-w-0 space-y-2">
                  <div>
                    <p className="font-display text-base font-black">Objetivo diario</p>
                    <p className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
                      {dailyGoalPct >= 100
                        ? '¡Meta diaria cumplida! Excelente ritmo hoy.'
                        : `Completa ${dailyGoalXp} XP hoy para mantener tu racha`}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2.5 rounded-full bg-[var(--progress-track)] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#2ED69E] transition-all duration-500"
                        style={{ width: `${Math.max(4, dailyGoalPct)}%` }}
                      />
                    </div>
                    <span className="text-xs font-extrabold text-[var(--text-secondary)] whitespace-nowrap">
                      {cappedTodayXp} / {dailyGoalXp} XP
                    </span>
                  </div>
                </div>

                <div className="hidden sm:flex w-11 h-11 rounded-[14px] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] items-center justify-center text-[var(--text-secondary)] shrink-0">
                  <Calendar className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>
            </section>

            {/* TUS CURSOS — Real Active Course Card */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-black flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#8B6CFF]" aria-hidden="true" />
                  <span>Tus cursos</span>
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.tap();
                    onNavigate('learn');
                  }}
                  className="text-xs font-extrabold text-[#937BFF] hover:text-[#B19EFF] transition-colors cursor-pointer"
                >
                  Ver todos →
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundEngine.tap();
                  onOpenCourse(activeConfig.id);
                }}
                className="w-full rounded-[22px] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] hover:border-[#7C5CFF]/60 p-5 shadow-[var(--shadow-sm)] flex items-center gap-5 text-left transition-all cursor-pointer group"
              >
                <div
                  className="w-16 h-16 rounded-[18px] flex items-center justify-center text-white shrink-0 shadow-md"
                  style={{ backgroundColor: activeConfig.color || '#7C5CFF' }}
                >
                  <BarChart3 className="w-8 h-8" aria-hidden="true" />
                </div>

                <div className="flex-1 min-w-0 space-y-2">
                  <div>
                    <p className="font-display text-lg font-black truncate">
                      {activeConfig.title}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)] line-clamp-1">
                      {activeConfig.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2.5 rounded-full bg-[var(--progress-track)] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#2ED69E] transition-all duration-500"
                        style={{ width: `${Math.max(4, coursePct)}%` }}
                      />
                    </div>
                    <span className="text-xs font-extrabold text-[var(--text-secondary)] whitespace-nowrap">
                      {courseCompletedCount} / {courseTotalCount}
                    </span>
                  </div>
                </div>

                <div className="w-10 h-10 rounded-[12px] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] group-hover:text-white group-hover:border-[#7C5CFF] transition-colors shrink-0">
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </div>
              </button>
            </section>

            {/* ACCESOS RÁPIDOS — 4 Quick Action Tiles */}
            <section className="space-y-3">
              <h2 className="font-display text-lg font-black flex items-center gap-2">
                <Zap className="w-5 h-5 text-[#FFB72B] fill-current" aria-hidden="true" />
                <span>Accesos rápidos</span>
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                {[
                  {
                    tab: 'learn' as NavTab,
                    label: 'Aprender',
                    icon: BookOpen,
                    bg: 'bg-[#153B3B] text-[#2ED69E]',
                  },
                  {
                    tab: 'practice' as NavTab,
                    label: 'Práctica',
                    icon: Dumbbell,
                    bg: 'bg-[#262052] text-[#9B82FF]',
                  },
                  {
                    tab: 'achievements' as NavTab,
                    label: 'Logros',
                    icon: Trophy,
                    bg: 'bg-[#362815] text-[#FFB72B]',
                  },
                  {
                    tab: 'profile' as NavTab,
                    label: 'Perfil',
                    icon: User,
                    bg: 'bg-[#142D4C] text-[#3B9EFF]',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.tab}
                      type="button"
                      onClick={() => {
                        soundEngine.tap();
                        onNavigate(item.tab);
                      }}
                      className="rounded-[20px] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] hover:border-[#3A5282] p-4 flex flex-col items-center justify-center gap-3 shadow-[var(--shadow-sm)] transition-all cursor-pointer"
                    >
                      <div
                        className={`w-12 h-12 rounded-[14px] flex items-center justify-center ${item.bg}`}
                      >
                        <Icon className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <span className="text-sm font-extrabold flex items-center gap-1">
                        {item.label}
                        <ChevronRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* RIGHT STATS COLUMN (4/12) */}
          <div className="lg:col-span-4 space-y-5">
            {/* TU RACHA + 7-Day Activity Line Chart */}
            <section className="rounded-[22px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 shadow-[var(--shadow-sm)] space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-extrabold flex items-center gap-1.5">
                    <Flame className="w-4 h-4 text-[#FF8A24] fill-current" aria-hidden="true" />
                    <span>Tu racha</span>
                  </p>
                  <p className="font-display text-3xl font-black mt-1">
                    {streakDays}{' '}
                    <span className="text-lg font-extrabold text-[var(--text-secondary)]">
                      {streakDays === 1 ? 'día' : 'días'}
                    </span>
                  </p>
                  <p className="text-xs font-semibold text-[var(--text-secondary)]">
                    {streakDays > 0 ? '¡Sigue así!' : 'Completa una lección hoy'}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-[14px] bg-[#FFB72B]/15 border border-[#FFB72B]/35 flex items-center justify-center text-[#FFB72B]">
                  <Calendar className="w-6 h-6" aria-hidden="true" />
                </div>
              </div>

              {/* 7-day real activity dot-line chart */}
              <div className="pt-1">
                <svg viewBox="0 0 240 62" className="w-full h-14 overflow-visible" aria-hidden="true">
                  <defs>
                    <linearGradient id="streak-area" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2ED69E" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#2ED69E" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {(() => {
                    const pts = last7.map((d, i) => ({
                      x: 16 + i * 34.5,
                      y: d.active ? 16 : 44,
                      active: d.active,
                    }));
                    const lineD = pts
                      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
                      .join(' ');
                    const areaD = `${lineD} L ${pts[pts.length - 1].x} 58 L ${pts[0].x} 58 Z`;
                    return (
                      <>
                        <path d={areaD} fill="url(#streak-area)" />
                        <path
                          d={lineD}
                          fill="none"
                          stroke="#2ED69E"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        {pts.map((p, idx) => (
                          <circle
                            key={idx}
                            cx={p.x}
                            cy={p.y}
                            r={p.active ? 5 : 3.5}
                            fill={p.active ? '#2ED69E' : '#324773'}
                            stroke="#0D1526"
                            strokeWidth="2"
                          />
                        ))}
                      </>
                    );
                  })()}
                </svg>
                <div className="flex justify-between px-1 text-[10px] font-bold text-[var(--text-muted)]">
                  {last7.map((d, i) => (
                    <span key={i} className={d.active ? 'text-[#2ED69E]' : ''}>
                      {d.label}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* LOGROS RECIENTES */}
            <section className="rounded-[22px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 shadow-[var(--shadow-sm)] space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold flex items-center gap-1.5">
                  <Trophy className="w-4 h-4 text-[#FFB72B]" aria-hidden="true" />
                  <span>Logros recientes</span>
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.tap();
                    onNavigate('achievements');
                  }}
                  className="text-xs font-extrabold text-[#937BFF] hover:text-[#B19EFF] cursor-pointer"
                >
                  Ver todos →
                </button>
              </div>

              <div className="space-y-2.5">
                {recentAchievements.map((ach) => {
                  const Icon = ach.icon;
                  return (
                    <div
                      key={ach.id}
                      className="rounded-[16px] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] p-3 flex items-center gap-3"
                    >
                      <div
                        className={`w-10 h-10 rounded-[12px] flex items-center justify-center shrink-0 ${ach.tone}`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-extrabold truncate">{ach.title}</p>
                        <p className="text-[11px] font-semibold text-[var(--text-secondary)] truncate">
                          {ach.desc}
                        </p>
                      </div>
                      <span
                        className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full shrink-0 ${
                          ach.unlocked
                            ? 'bg-[#2ED69E]/20 text-[#2ED69E]'
                            : 'bg-[var(--bg-surface)] text-[var(--text-muted)]'
                        }`}
                      >
                        {ach.unlocked ? 'Listo' : 'Meta'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* PURPLE REWARDS BANNER: ¡Descubre más con Byte! */}
            <section className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#6D4EF5] via-[#5A3BD6] to-[#4629B3] p-5 text-white shadow-[var(--shadow-md)]">
              <div className="relative z-10 pr-20 space-y-2.5">
                <h3 className="font-display text-base font-black leading-snug">
                  ¡Descubre más con Byte!
                </h3>
                <p className="text-xs font-semibold text-white/85 leading-relaxed">
                  Completa lecciones y gana recompensas especiales.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.tap();
                    onNavigate('achievements');
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/18 hover:bg-white/28 border border-white/25 text-xs font-extrabold transition-colors cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Ver recompensas</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="pointer-events-none absolute -right-2 -bottom-2">
                <Mascot mood="happy" size={108} interactive={false} />
              </div>
            </section>
          </div>
        </div>
      </div>

      <ProPaywallModal
        open={showProPage}
        onClose={() => setShowProPage(false)}
        context="profile"
      />
    </div>
  );
}
