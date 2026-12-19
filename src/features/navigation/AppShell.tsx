import { useEffect, useState, type ReactNode } from 'react';
import {
  BookOpen,
  Boxes,
  Braces,
  ChevronDown,
  Compass,
  Database,
  Dumbbell,
  Flame,
  Gem,
  GitBranch,
  Heart,
  LayoutGrid,
  LogOut,
  Minus,
  Moon,
  Square,
  Sun,
  Trophy,
  User,
  X,
} from 'lucide-react';
import { getCourseConfigById } from '@content/catalog';
import { BRAND } from '@/config/brand';
import { useProfileStore } from '@/core/store/useProfileStore';
import { getTodayXp, useProgressStore } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

export type NavTab = 'learn' | 'practice' | 'achievements' | 'profile';

interface DesktopBridge {
  isDesktop?: boolean;
  windowControl?: (action: 'minimize' | 'maximize' | 'close') => Promise<boolean>;
  setTheme?: (resolved: 'light' | 'dark') => Promise<void>;
}

interface AppShellProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenCoursePicker?: () => void;
  children: ReactNode;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: typeof BookOpen }[] = [
  { id: 'learn', label: 'Aprender', icon: BookOpen },
  { id: 'practice', label: 'Práctica', icon: Dumbbell },
  { id: 'achievements', label: 'Logros', icon: Trophy },
  { id: 'profile', label: 'Perfil', icon: User },
];

export function getCourseMiniIcon(courseId: string) {
  switch (courseId) {
    case 'fundamentos':
      return Compass;
    case 'python':
      return Boxes;
    case 'javascript':
      return Braces;
    case 'html-css':
      return LayoutGrid;
    case 'sql':
      return Database;
    case 'terminal-git':
      return GitBranch;
    default:
      return BookOpen;
  }
}

export function AppShell({
  activeTab,
  onSelectTab,
  onOpenCoursePicker,
  children,
}: AppShellProps) {
  const signOutProfile = useProfileStore((s) => s.signOut);

  const streakDays = useProgressStore((s) => s.streakDays);
  const dailyXp = useProgressStore((s) => s.dailyXp);
  const dailyXpDate = useProgressStore((s) => s.dailyXpDate);
  const gems = useProgressStore((s) => s.gems);
  const hearts = useProgressStore((s) => s.hearts);
  const activeCourseId = useProgressStore((s) => s.activeCourseId);

  const dailyGoalXp = useSettingsStore((s) => s.dailyGoalXp);
  const heartsEnabled = useSettingsStore((s) => s.heartsEnabled);
  const theme = useSettingsStore((s) => s.theme);
  const setTheme = useSettingsStore((s) => s.setTheme);

  const [isDesktopApp, setIsDesktopApp] = useState(false);

  const activeCourse = getCourseConfigById(activeCourseId);
  const CourseIcon = getCourseMiniIcon(activeCourse.id);
  const todayXp = getTodayXp(dailyXp, dailyXpDate);
  const goalPct = Math.min(100, Math.round((todayXp / Math.max(1, dailyGoalXp)) * 100));
  const bonusXp = Math.max(0, todayXp - dailyGoalXp);

  useEffect(() => {
    const bridge = (window as unknown as { desktopBridge?: DesktopBridge }).desktopBridge;
    setIsDesktopApp(Boolean(bridge?.isDesktop));
  }, []);

  const handleWindowControl = (action: 'minimize' | 'maximize' | 'close') => {
    const bridge = (window as unknown as { desktopBridge?: DesktopBridge }).desktopBridge;
    void bridge?.windowControl?.(action);
  };

  const handleNavClick = (tab: NavTab) => {
    soundEngine.tap();
    haptics.light();
    onSelectTab(tab);
  };

  const toggleThemeQuick = () => {
    soundEngine.tap();
    const isCurrentlyDark =
      theme === 'dark' ||
      (theme === 'system' &&
        typeof document !== 'undefined' &&
        document.documentElement.dataset.theme === 'dark');
    setTheme(isCurrentlyDark ? 'light' : 'dark');
  };

  const isDarkActive =
    theme === 'dark' ||
    (theme === 'system' &&
      typeof document !== 'undefined' &&
      document.documentElement.dataset.theme === 'dark');

  const topOffsetClass = isDesktopApp ? 'pt-9' : '';

  return (
    <div
      className={`min-h-[100dvh] flex flex-col lg:flex-row bg-[var(--bg-canvas)] text-[var(--text-primary)] bg-byte-scales ${topOffsetClass}`}
    >
      {/* Frameless Electron Title Bar */}
      {isDesktopApp && (
        <div className="electron-drag fixed top-0 inset-x-0 h-9 z-40 bg-[var(--bg-sidebar)] text-[var(--text-primary)] flex items-center justify-between px-3">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src="./icons/app-icon-small.svg"
              alt=""
              width={18}
              height={18}
              className="rounded-[5px] shrink-0"
              aria-hidden="true"
            />
            <span className="font-display font-bold text-xs tracking-tight text-[var(--text-primary)] truncate">
              {BRAND.appName}
            </span>
          </div>
          <div className="electron-no-drag flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => handleWindowControl('minimize')}
              aria-label="Minimizar ventana"
              className="w-8 h-7 rounded-md flex items-center justify-center hover:bg-[var(--bg-surface-muted)] cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleWindowControl('maximize')}
              aria-label="Maximizar o restaurar ventana"
              className="w-8 h-7 rounded-md flex items-center justify-center hover:bg-[var(--bg-surface-muted)] cursor-pointer"
            >
              <Square className="w-3 h-3" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleWindowControl('close')}
              aria-label="Cerrar ventana"
              className="w-8 h-7 rounded-md flex items-center justify-center hover:bg-[#E8434F] hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* DESKTOP NARROW LEFT RAIL (88px) */}
      <aside
        aria-label="Navegación principal"
        className={`hidden lg:flex fixed left-0 bottom-0 ${
          isDesktopApp ? 'top-9' : 'top-0'
        } w-[88px] flex-col items-center py-6 px-2 bg-[var(--bg-sidebar)] z-20`}
      >
        {/* Minimal Brand Mark (normal capitalization, no gradient text) */}
        <button
          type="button"
          onClick={() => handleNavClick('learn')}
          className="flex flex-col items-center gap-1.5 mb-7 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--trail-progress)] rounded-xl p-1"
          aria-label="Serpixes — Ir a Aprender"
        >
          <img
            src="./icons/app-icon-small.svg"
            alt=""
            width={38}
            height={38}
            className="rounded-[12px]"
            aria-hidden="true"
          />
          <span className="font-display font-extrabold text-[13px] tracking-tight text-[var(--text-primary)]">
            {BRAND.appName}
          </span>
        </button>

        {/* 4 Navigation Items */}
        <nav className="flex flex-col items-center gap-2 w-full">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={active ? 'page' : undefined}
                className={[
                  'w-full min-h-[56px] py-2 px-1 rounded-[16px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--trail-progress)]',
                  active
                    ? 'bg-[var(--bg-surface)] text-[var(--trail-progress)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]',
                ].join(' ')}
              >
                <Icon
                  className="w-5 h-5 shrink-0"
                  strokeWidth={active ? 2.6 : 2.1}
                  fill={active ? 'currentColor' : 'none'}
                  fillOpacity={active ? 0.18 : 0}
                  aria-hidden="true"
                />
                <span className="text-[11px] font-bold leading-none">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Subtle Bottom Controls (Theme + Sign Out) */}
        <div className="mt-auto flex flex-col items-center gap-2 w-full pt-4">
          <button
            type="button"
            onClick={toggleThemeQuick}
            aria-label={isDarkActive ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            title={isDarkActive ? 'Modo claro' : 'Modo oscuro'}
            className="w-12 h-12 rounded-[14px] flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            {isDarkActive ? (
              <Sun className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Moon className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.tap();
              signOutProfile();
            }}
            aria-label="Salir del perfil"
            title="Salir del perfil"
            className="w-12 h-12 rounded-[14px] flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--color-error)] transition-colors cursor-pointer"
          >
            <LogOut className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </aside>

      {/* MOBILE TOP BAR: Compact Ceramic Course Pill + Clean Small Streak / Gems / Hearts */}
      <header className="lg:hidden sticky top-0 z-20 flex items-center justify-between gap-2 px-4 pt-[calc(0.6rem+env(safe-area-inset-top,0px))] pb-2.5 bg-[var(--bg-canvas)]/95 backdrop-blur-sm border-b border-[var(--border-subtle)]/75">
        <button
          type="button"
          onClick={() => {
            soundEngine.tap();
            if (activeTab !== 'learn') {
              onSelectTab('learn');
            }
            onOpenCoursePicker?.();
          }}
          aria-label={`Curso actual: ${activeCourse.title}. Cambiar curso`}
          className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-1.5 rounded-[14px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] border-b-[3px] border-b-[var(--border-strong)] text-[var(--text-primary)] text-sm font-extrabold max-w-[54%] cursor-pointer active:translate-y-[1px] transition-transform"
        >
          <CourseIcon className="w-4 h-4 shrink-0 text-[var(--trail-progress)]" aria-hidden="true" />
          <span className="truncate">{activeCourse.shortTitle}</span>
          <ChevronDown className="w-3.5 h-3.5 shrink-0 text-[var(--text-secondary)]" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-3 shrink-0" aria-label="Resumen rápido">
          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[var(--text-primary)]">
            <Flame className="w-4 h-4 text-[var(--color-streak)] fill-current" aria-hidden="true" />
            <span>{streakDays}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[var(--text-primary)]">
            <Gem className="w-4 h-4 text-[var(--color-gems)] fill-current" fillOpacity={0.22} aria-hidden="true" />
            <span>{gems}</span>
          </span>
          {heartsEnabled && (
            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[var(--text-primary)]">
              <Heart className="w-4 h-4 text-[var(--color-hearts)] fill-current" aria-hidden="true" />
              <span>{hearts}</span>
            </span>
          )}
        </div>
      </header>

      {/* CENTERED CONTENT + MINIMAL RIGHT PANEL ON DESKTOP */}
      <div className="flex-1 lg:pl-[88px] min-w-0 flex justify-center">
        <div className="w-full max-w-[980px] flex justify-center gap-10 px-4 sm:px-6 lg:px-8 pt-3 sm:pt-6 pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] lg:pb-12">
          {/* Main Column (max 620px for Learn, up to 760px for other tabs) */}
          <main
            id="main-content"
            className={`w-full min-w-0 ${
              activeTab === 'learn' ? 'max-w-[600px]' : 'max-w-[760px]'
            }`}
          >
            {children}
          </main>

          {/* DESKTOP MINIMAL RIGHT PANEL (ONLY Meta del día + Racha, no clutter) */}
          {activeTab === 'learn' && (
            <aside
              aria-label="Progreso diario"
              className="hidden lg:flex flex-col gap-5 w-[256px] shrink-0 pt-1"
            >
              <div className="sticky top-8 flex flex-col gap-5">
                {/* Compact Course + Metrics Strip */}
                <div className="flex items-center justify-between gap-2 px-1">
                  <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[var(--text-primary)]">
                    <Flame className="w-4 h-4 text-[var(--color-streak)] fill-current" aria-hidden="true" />
                    <span>{streakDays}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[var(--text-primary)]">
                    <Gem className="w-4 h-4 text-[var(--color-gems)] fill-current" fillOpacity={0.22} aria-hidden="true" />
                    <span>{gems}</span>
                  </span>
                  {heartsEnabled && (
                    <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[var(--text-primary)]">
                      <Heart className="w-4 h-4 text-[var(--color-hearts)] fill-current" aria-hidden="true" />
                      <span>{hearts}</span>
                    </span>
                  )}
                </div>

                {/* Meta del día */}
                <section className="rounded-[20px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] border-b-[3px] border-b-[var(--border-strong)] p-5 space-y-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-display text-base font-extrabold text-[var(--text-primary)]">
                      Meta del día
                    </h2>
                    <span className="text-xs font-bold text-[var(--text-secondary)]">
                      {Math.min(todayXp, dailyGoalXp)} / {dailyGoalXp} XP
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-valuenow={goalPct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Progreso de meta diaria"
                    className="h-3 w-full rounded-full bg-[var(--trail-empty)] overflow-hidden"
                  >
                    <div
                      className="h-full rounded-full bg-[var(--trail-progress)] transition-transform duration-500 origin-left"
                      style={{ transform: `scaleX(${goalPct / 100})` }}
                    />
                  </div>
                  <p className="text-xs font-medium text-[var(--text-secondary)]">
                    {bonusXp > 0
                      ? `Meta cumplida · +${bonusXp} XP extra hoy`
                      : todayXp >= dailyGoalXp
                      ? 'Meta diaria cumplida'
                      : `Te faltan ${dailyGoalXp - todayXp} XP para hoy`}
                  </p>
                </section>

                {/* Racha */}
                <section className="rounded-[20px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] border-b-[3px] border-b-[var(--border-strong)] p-5 flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-[14px] bg-[var(--accent-streak-soft)] flex items-center justify-center shrink-0">
                    <Flame className="w-6 h-6 text-[var(--color-streak)] fill-current" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-lg font-extrabold leading-tight text-[var(--text-primary)]">
                      {streakDays} {streakDays === 1 ? 'día' : 'días'}
                    </p>
                    <p className="text-xs font-medium text-[var(--text-secondary)]">
                      {streakDays > 0 ? 'Racha activa' : 'Completa una lección hoy'}
                    </p>
                  </div>
                </section>
              </div>
            </aside>
          )}
        </div>
      </div>

      {/* MOBILE BOTTOM BAR: 4 Rounded Filled Icons */}
      <nav
        aria-label="Navegación móvil"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[var(--bg-surface)]/98 backdrop-blur-md px-3 pt-2 pb-[calc(0.55rem+env(safe-area-inset-bottom,0px))] grid grid-cols-4 gap-1"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              aria-current={active ? 'page' : undefined}
              className={[
                'min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-[14px] transition-colors cursor-pointer',
                active
                  ? 'text-[var(--trail-progress)]'
                  : 'text-[var(--text-secondary)]',
              ].join(' ')}
            >
              <Icon
                className="w-5 h-5"
                strokeWidth={active ? 2.6 : 2}
                fill={active ? 'currentColor' : 'none'}
                fillOpacity={active ? 0.2 : 0}
                aria-hidden="true"
              />
              {active && (
                <span className="text-[11px] font-extrabold leading-none">
                  {item.label}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
