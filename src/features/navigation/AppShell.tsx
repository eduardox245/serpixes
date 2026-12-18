import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  Flame,
  Gem,
  Heart,
  Keyboard,
  Minus,
  Sparkles,
  Square,
  Target,
  User,
  X,
} from 'lucide-react';
import { BRAND } from '@/config/brand';
import { entitlements } from '@/core/entitlements';
import { getByteEvolution } from '@/core/store/useByteStore';
import { getTodayXp, useProgressStore } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { getContextualByteMessage } from '@/shared/byte/byteMessages';
import { ByteSpeechBubble } from '@/shared/byte/ByteSpeechBubble';
import { HeartsIndicator } from '@/shared/components/HeartsIndicator';
import { Mascot } from '@/shared/components/Mascot';
import { Modal } from '@/shared/components/Modal';
import { StreakFlame } from '@/shared/components/StreakFlame';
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
  children: ReactNode;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: typeof BookOpen; activeColor: string; activeDepth: string }[] = [
  { id: 'learn', label: 'Aprender', icon: BookOpen, activeColor: '#19B57D', activeDepth: '#0E7D55' },
  { id: 'practice', label: 'Práctica', icon: Dumbbell, activeColor: '#7C63FF', activeDepth: '#5036C7' },
  { id: 'achievements', label: 'Logros', icon: Award, activeColor: '#FF8A24', activeDepth: '#C75A00' },
  { id: 'profile', label: 'Perfil', icon: User, activeColor: '#1F8FE5', activeDepth: '#1363A6' },
];

const SHORTCUTS_LIST = [
  { keys: 'Enter', desc: 'Comprobar respuesta o continuar en lecciones' },
  { keys: '1 – 4', desc: 'Elegir una opción en preguntas de selección' },
  { keys: 'Esc', desc: 'Salir de la lección (con confirmación) o cerrar modal' },
  { keys: 'Ctrl + ,', desc: 'Ir directamente a Perfil y Ajustes' },
  { keys: '?', desc: 'Abrir o cerrar esta guía de atajos' },
];

export function AppShell({ activeTab, onSelectTab, children }: AppShellProps) {
  const theme = useSettingsStore((s) => s.theme);
  const heartsEnabled = useSettingsStore((s) => s.heartsEnabled);
  const dailyGoalXp = useSettingsStore((s) => s.dailyGoalXp);
  const sidebarCollapsed = useSettingsStore((s) => s.sidebarCollapsed);
  const setSidebarCollapsed = useSettingsStore((s) => s.setSidebarCollapsed);
  const bytePresence = useSettingsStore((s) => s.bytePresence);

  const streakDays = useProgressStore((s) => s.streakDays);
  const gems = useProgressStore((s) => s.gems);
  const xp = useProgressStore((s) => s.xp);
  const dailyXp = useProgressStore((s) => s.dailyXp);
  const dailyXpDate = useProgressStore((s) => s.dailyXpDate);
  const hearts = useProgressStore((s) => s.hearts);
  const maxHearts = useProgressStore((s) => s.maxHearts);
  const reviewQueue = useProgressStore((s) => s.reviewQueue);
  const completedCount = Object.keys(useProgressStore((s) => s.completedLessons)).length;

  const byteEvo = getByteEvolution(xp, streakDays, completedCount);
  const todayXp = getTodayXp(dailyXp, dailyXpDate);
  const cappedTodayXp = Math.min(todayXp, dailyGoalXp);
  const bonusTodayXp = Math.max(0, todayXp - dailyGoalXp);
  const dailyGoalPct = Math.min(100, (todayXp / Math.max(1, dailyGoalXp)) * 100);
  const contextualGreeting = useMemo(
    () => getContextualByteMessage({ streakDays }),
    [streakDays]
  );

  const [showShortcutsModal, setShowShortcutsModal] = useState(false);
  const [sidebarIdleSleep, setSidebarIdleSleep] = useState(false);

  // Sidebar Byte naps gently if user is idle for 2 minutes, wakes on movement
  useEffect(() => {
    let timer = window.setTimeout(() => setSidebarIdleSleep(true), 120_000);
    const wake = () => {
      setSidebarIdleSleep(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setSidebarIdleSleep(true), 120_000);
    };
    window.addEventListener('pointerdown', wake, { passive: true });
    window.addEventListener('keydown', wake, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pointerdown', wake);
      window.removeEventListener('keydown', wake);
    };
  }, []);

  const desktopBridge =
    typeof window !== 'undefined'
      ? (window as unknown as { desktopBridge?: DesktopBridge }).desktopBridge
      : undefined;
  const isDesktopApp = Boolean(desktopBridge?.isDesktop);

  const dueReviewCount = useMemo(() => {
    const nowMs = Date.now();
    return Object.values(reviewQueue).filter(
      (item) => new Date(item.nextReviewAt).getTime() <= nowMs
    ).length;
  }, [reviewQueue]);

  const unlimitedHearts = entitlements.hasFeature('unlimited_hearts') || !heartsEnabled;

  useEffect(() => {
    const root = document.documentElement;
    const resolved: 'light' | 'dark' =
      theme === 'system'
        ? window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
        : theme;
    root.setAttribute('data-theme', resolved);
    void desktopBridge?.setTheme?.(resolved);
  }, [theme, desktopBridge]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === ',') {
        e.preventDefault();
        onSelectTab('profile');
        return;
      }
      const target = e.target as HTMLElement | null;
      const isEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;
      if (!isEditable && e.key === '?') {
        e.preventDefault();
        setShowShortcutsModal((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onSelectTab]);

  const handleNavClick = (tab: NavTab) => {
    soundEngine.tap();
    haptics.light();
    onSelectTab(tab);
  };

  const sidebarWidthClass = sidebarCollapsed ? 'lg:w-[5.25rem]' : 'lg:w-[16rem]';
  const mainPadClass = sidebarCollapsed ? 'lg:pl-[5.25rem]' : 'lg:pl-[16rem]';
  const topOffsetClass = isDesktopApp ? 'pt-9' : '';

  // Circular progress ring geometry for Daily Goal
  const ringRadius = 34;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - dailyGoalPct / 100);

  return (
    <div
      className={`min-h-[100dvh] flex flex-col lg:flex-row bg-[var(--bg-canvas)] text-[var(--text-primary)] ${topOffsetClass}`}
    >
      {/* Custom Integrated Frameless Title Bar (Electron Desktop only) */}
      {isDesktopApp && (
        <div className="electron-drag fixed top-0 inset-x-0 h-9 z-40 bg-[#0F2622] text-[#EEFCF7] border-b border-[#1E423B] flex items-center justify-between px-3">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src="./icons/app-icon-small.svg"
              alt=""
              width={18}
              height={18}
              className="rounded-[4px]"
              aria-hidden="true"
            />
            <span className="font-display font-extrabold text-xs tracking-tight truncate">
              {BRAND.appName}
            </span>
          </div>

          <div className="electron-no-drag flex items-center h-full">
            <button
              type="button"
              onClick={() => void desktopBridge?.windowControl?.('minimize')}
              aria-label="Minimizar ventana"
              className="w-10 h-9 min-h-0 flex items-center justify-center text-[#98A0C8] hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => void desktopBridge?.windowControl?.('maximize')}
              aria-label="Maximizar o restaurar ventana"
              className="w-10 h-9 min-h-0 flex items-center justify-center text-[#98A0C8] hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <Square className="w-3 h-3" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => void desktopBridge?.windowControl?.('close')}
              aria-label="Cerrar ventana"
              className="w-10 h-9 min-h-0 flex items-center justify-center text-[#98A0C8] hover:bg-[#E8434F] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-[var(--radius-md)] focus:bg-[var(--brand-primary)] focus:text-white focus:font-extrabold"
      >
        Saltar al contenido principal
      </a>

      {/* Deep Byte Forest-Emerald Desktop Sidebar */}
      <aside
        aria-label="Navegación principal"
        className={[
          'hidden lg:flex lg:flex-col lg:fixed lg:bottom-0 lg:left-0 bg-[#0F2622] text-[#EEFCF7] border-r-2 border-[#1E423B] px-3.5 py-5 z-20 transition-[width] duration-200',
          isDesktopApp ? 'lg:top-9' : 'lg:top-0',
          sidebarWidthClass,
        ].join(' ')}
      >
        {/* Brand header */}
        <div className="flex items-center justify-between gap-2 px-1 mb-6">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="./icons/app-icon-small.svg"
              alt=""
              width={36}
              height={36}
              className="rounded-[10px] shrink-0 shadow-sm"
              aria-hidden="true"
            />
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <p className="font-display font-extrabold text-xl tracking-tight text-white truncate">
                  {BRAND.appName}
                </p>
                <p className="text-[11px] font-bold text-[#7EC7B1] truncate">
                  Con Byte paso a paso
                </p>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            aria-label={sidebarCollapsed ? 'Expandir barra lateral' : 'Contraer barra lateral'}
            title={sidebarCollapsed ? 'Expandir' : 'Contraer'}
            className="p-1.5 min-h-[36px] rounded-[10px] text-[#98A0C8] hover:bg-white/10 hover:text-white cursor-pointer shrink-0"
          >
            {sidebarCollapsed ? (
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex flex-col gap-2 flex-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                title={sidebarCollapsed ? item.label : undefined}
                style={
                  isActive
                    ? {
                        backgroundColor: item.activeColor,
                        borderBottomColor: item.activeDepth,
                      }
                    : undefined
                }
                className={[
                  'relative flex items-center gap-3 px-3.5 py-3 min-h-[50px] rounded-[14px] text-[15px] font-extrabold transition-all cursor-pointer text-left',
                  sidebarCollapsed ? 'justify-center px-2' : '',
                  isActive
                    ? 'text-white border-b-[5px] shadow-[0_4px_14px_rgba(0,0,0,0.28)]'
                    : 'text-[#A6D6C7] hover:bg-white/10 hover:text-white',
                ].join(' ')}
              >
                <Icon
                  className={`w-5 h-5 shrink-0 ${isActive ? 'fill-white/20' : ''}`}
                  aria-hidden="true"
                />
                {!sidebarCollapsed && <span className="flex-1">{item.label}</span>}
                {!sidebarCollapsed && item.id === 'practice' && dueReviewCount > 0 && (
                  <span className="px-2 py-0.5 text-xs font-extrabold rounded-full bg-[#FF8A24] text-[#2A1500]">
                    {dueReviewCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Byte companion (116px) + colored stat pills */}
        <div className="pt-4 border-t border-[#1E423B] space-y-3">
          {!sidebarCollapsed && (
            <>
              <div className="grid grid-cols-3 gap-1.5">
                <div
                  className="flex items-center justify-center gap-1 py-1.5 rounded-[12px] bg-[#FF8A24]/20 border border-[#FF8A24]/45 text-[#FFC93C] text-xs font-extrabold"
                  title="Racha actual"
                >
                  <Flame className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>{streakDays}</span>
                </div>
                <div
                  className="flex items-center justify-center gap-1 py-1.5 rounded-[12px] bg-[#3DDC97]/15 border border-[#3DDC97]/40 text-[#3DDC97] text-xs font-extrabold"
                  title="Gemas"
                >
                  <Gem className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{gems}</span>
                </div>
                <div
                  className="flex items-center justify-center gap-1 py-1.5 rounded-[12px] bg-[#FF5A6E]/20 border border-[#FF5A6E]/45 text-[#FF8594] text-xs font-extrabold"
                  title="Vidas"
                >
                  <Heart className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>{unlimitedHearts ? '∞' : hearts}</span>
                </div>
              </div>

              {bytePresence !== 'summary_only' && (
                <div className="flex flex-col items-center py-1.5 rounded-[18px] bg-[#163630] border-2 border-[#23544B]">
                  <Mascot
                    mood={sidebarIdleSleep ? 'dormido' : 'saludo'}
                    size={112}
                    followCursor
                  />
                </div>
              )}
            </>
          )}

          <button
            type="button"
            onClick={() => setShowShortcutsModal(true)}
            aria-label="Ver atajos de teclado"
            title="Atajos de teclado (?)"
            className="w-full flex items-center justify-center gap-2 px-3 py-2 min-h-[40px] rounded-[12px] text-xs font-bold text-[#98A0C8] hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <Keyboard className="w-4 h-4 shrink-0" aria-hidden="true" />
            {!sidebarCollapsed && <span>Atajos (?)</span>}
          </button>
        </div>
      </aside>

      {/* Mobile / Tablet Top Status Bar */}
      <header className="lg:hidden sticky top-0 z-20 bg-[#1A1E3D] text-white border-b border-[#2D3366] px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src="./icons/app-icon-small.svg"
            alt=""
            width={28}
            height={28}
            className="rounded-[8px]"
            aria-hidden="true"
          />
          <span className="font-display font-extrabold text-base tracking-tight truncate">
            {BRAND.appName}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <StreakFlame days={streakDays} />
          <div
            className="inline-flex items-center gap-1 text-sm font-extrabold text-[#7CB2FF]"
            aria-label={`${gems} gemas`}
          >
            <Gem className="w-4 h-4" aria-hidden="true" />
            <span>{gems}</span>
          </div>
          <HeartsIndicator
            hearts={hearts}
            maxHearts={maxHearts}
            unlimited={unlimitedHearts}
            compact
          />
        </div>
      </header>

      {/* Main Content + Vibrant Right Desktop Panel (no dead space) */}
      <main
        id="main-content"
        className={`flex-1 ${mainPadClass} pb-[calc(var(--bottom-nav-height)+1rem)] lg:pb-12 transition-[padding] duration-200`}
      >
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-5 sm:pt-7 flex items-start gap-7">
          <div className="flex-1 min-w-0 max-w-[780px] mx-auto">{children}</div>

          {/* Right Panel on wide desktop: Hero Byte Stage + Colorful Stats + Daily Goal Ring */}
          <aside
            aria-label="Resumen rápido"
            className="hidden xl:flex xl:flex-col w-[320px] shrink-0 gap-4 sticky top-12"
          >
            {/* 1. Hero Byte Stage Card (Byte Mint Emerald with code flair) */}
            {bytePresence !== 'summary_only' && (
              <div className="relative overflow-hidden rounded-[24px] bg-[#149F6D] text-white p-5 shadow-[var(--shadow-md)] border-b-[5px] border-[#0C734D] flex flex-col items-center gap-3 text-center">
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none opacity-15"
                  viewBox="0 0 320 320"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="44" cy="48" r="42" fill="#FFFFFF" />
                  <circle cx="284" cy="276" r="56" fill="#FFFFFF" />
                  <text x="230" y="64" fill="#FFFFFF" fontSize="32" fontWeight="800" fontFamily="monospace">
                    {'{ }'}
                  </text>
                </svg>

                <div className="relative z-10 w-full flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/20 text-xs font-extrabold">
                    <Sparkles className="w-3.5 h-3.5 text-[#FFC93C]" aria-hidden="true" />
                    <span>{byteEvo.title}</span>
                  </span>
                  <span className="text-xs font-extrabold opacity-85">Tócame</span>
                </div>

                <div className="relative z-10">
                  <Mascot
                    mood={
                      dailyGoalPct >= 100
                        ? 'meta_diaria'
                        : streakDays > 0 && todayXp === 0
                        ? 'racha_riesgo'
                        : 'neutral'
                    }
                    size={220}
                    followCursor
                  />
                </div>

                {bytePresence === 'full' && (
                  <div className="relative z-10 w-full">
                    <ByteSpeechBubble text={contextualGreeting} className="w-full text-xs" />
                  </div>
                )}
              </div>
            )}

            {/* 2. Streak (Orange) & Gems (Blue) vibrant stat cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[18px] bg-[#FF8A24] text-[#2A1500] border-b-4 border-[#B85500] p-3.5 space-y-1 shadow-[var(--shadow-sm)]">
                <p className="text-[11px] font-extrabold uppercase tracking-wider opacity-80">
                  Racha
                </p>
                <div className="flex items-center gap-1.5 font-display text-2xl font-extrabold">
                  <Flame className="w-6 h-6 fill-current" aria-hidden="true" />
                  <span>{streakDays}</span>
                </div>
                <p className="text-[11px] font-bold opacity-85">
                  {streakDays === 1 ? 'día seguido' : 'días seguidos'}
                </p>
              </div>

              <div className="rounded-[20px] bg-[#7C63FF] text-white border-b-[5px] border-[#5036C7] p-3.5 space-y-1 shadow-[var(--shadow-sm)]">
                <p className="text-[11px] font-extrabold uppercase tracking-wider opacity-85">
                  Gemas
                </p>
                <div className="flex items-center gap-1.5 font-display text-2xl font-extrabold">
                  <Gem className="w-6 h-6" aria-hidden="true" />
                  <span>{gems}</span>
                </div>
                <p className="text-[11px] font-bold opacity-85">Para accesorios</p>
              </div>
            </div>

            {/* 3. Daily Goal Circular Ring Card (orange/amber, NEVER green) */}
            <div className="rounded-[20px] bg-[var(--bg-surface-elevated)] border-2 border-[var(--border-subtle)] p-4 shadow-[var(--shadow-sm)] flex items-center gap-4">
              <div className="relative w-[84px] h-[84px] shrink-0 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 84 84" aria-hidden="true">
                  <circle
                    cx="42"
                    cy="42"
                    r={ringRadius}
                    fill="none"
                    stroke="var(--progress-track)"
                    strokeWidth="9"
                  />
                  <circle
                    cx="42"
                    cy="42"
                    r={ringRadius}
                    fill="none"
                    stroke="#F27A0E"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                    style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                  />
                </svg>
                <span className="absolute font-display text-sm font-extrabold text-[var(--text-primary)]">
                  {Math.round(dailyGoalPct)}%
                </span>
              </div>

              <div className="min-w-0 space-y-1">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--action-primary)]">
                  Meta diaria
                </p>
                <p className="font-display text-base font-extrabold text-[var(--text-primary)]">
                  Hoy: {cappedTodayXp} / {dailyGoalXp} XP
                </p>
                {bonusTodayXp > 0 ? (
                  <span className="inline-block px-2 py-0.5 rounded-full bg-[var(--accent-xp-soft)] text-[var(--accent-xp)] text-[11px] font-extrabold">
                    +{bonusTodayXp} XP de bonus
                  </span>
                ) : (
                  <p className="text-xs font-semibold text-[var(--text-secondary)]">
                    {dailyGoalPct >= 100 ? '¡Meta cumplida!' : 'Falta muy poco hoy'}
                  </p>
                )}
              </div>
            </div>

            {/* 4. Daily Mission Card (tinted violet with visible reward) */}
            <div className="rounded-[20px] bg-[var(--brand-secondary-soft)] border-2 border-[var(--brand-secondary)]/35 p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-secondary)]">
                  <Target className="w-4 h-4" aria-hidden="true" />
                  <span>Misión del día</span>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FFC93C] text-[#2A1B00] text-[11px] font-extrabold">
                  <Gem className="w-3 h-3" aria-hidden="true" />
                  +25
                </span>
              </div>
              <p className="text-sm font-bold text-[var(--text-primary)] leading-snug">
                {dailyGoalPct >= 100
                  ? '¡Meta diaria lista! Repasa tus errores o juega con Byte.'
                  : `Completa 1 lección corta para sumar ${Math.max(10, dailyGoalXp - todayXp)} XP hoy.`}
              </p>
            </div>
          </aside>
        </div>
      </main>

      {/* Mobile Bottom Navigation with Spring-Sliding Active Pill */}
      <nav
        aria-label="Navegación inferior"
        className="lg:hidden fixed bottom-0 inset-x-0 z-20 bg-[var(--bg-surface-elevated)] border-t-2 border-[var(--border-subtle)] h-[var(--bottom-nav-height)] px-2 flex items-center justify-around"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={[
                'relative flex flex-col items-center justify-center gap-1 min-w-[68px] min-h-[48px] rounded-[var(--radius-md)] px-2 py-1 transition-colors cursor-pointer',
                isActive
                  ? 'text-[var(--brand-primary)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]',
              ].join(' ')}
            >
              <span className="relative inline-flex items-center justify-center rounded-full px-3.5 py-1">
                {isActive && (
                  <motion.span
                    layoutId="bottom-nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[var(--brand-primary-soft)] -z-10"
                  />
                )}
                <Icon className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="text-[11px] font-extrabold leading-none">{item.label}</span>
              {item.id === 'practice' && dueReviewCount > 0 && (
                <span className="absolute top-1 right-2 w-4 h-4 rounded-full bg-[var(--action-primary)] text-[var(--action-primary-text)] text-[10px] font-extrabold flex items-center justify-center">
                  {dueReviewCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Keyboard Shortcuts Help Modal */}
      <Modal
        open={showShortcutsModal}
        onClose={() => setShowShortcutsModal(false)}
        title="Atajos de teclado"
      >
        <div className="space-y-2.5">
          {SHORTCUTS_LIST.map((item) => (
            <div
              key={item.keys}
              className="flex items-center justify-between gap-3 py-2 border-b border-[var(--border-subtle)] last:border-b-0"
            >
              <span className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
                {item.desc}
              </span>
              <kbd className="px-2.5 py-1 rounded-lg bg-[var(--bg-surface-muted)] border border-[var(--border-strong)] font-mono text-xs font-extrabold text-[var(--text-primary)] shrink-0">
                {item.keys}
              </kbd>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}
