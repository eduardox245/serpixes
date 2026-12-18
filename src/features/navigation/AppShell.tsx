import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  Gem,
  Keyboard,
  Minus,
  Square,
  Target,
  User,
  X,
} from 'lucide-react';
import { BRAND } from '@/config/brand';
import { entitlements } from '@/core/entitlements';
import { getByteEvolution } from '@/core/store/useByteStore';
import { useProgressStore } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { getContextualByteMessage } from '@/shared/byte/byteMessages';
import { ByteSpeechBubble } from '@/shared/byte/ByteSpeechBubble';
import { Card } from '@/shared/components/Card';
import { HeartsIndicator } from '@/shared/components/HeartsIndicator';
import { Mascot } from '@/shared/components/Mascot';
import { Modal } from '@/shared/components/Modal';
import { ProgressBar } from '@/shared/components/ProgressBar';
import { StreakFlame } from '@/shared/components/StreakFlame';
import { XPBadge } from '@/shared/components/XPBadge';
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

const NAV_ITEMS: { id: NavTab; label: string; icon: typeof BookOpen }[] = [
  { id: 'learn', label: 'Aprender', icon: BookOpen },
  { id: 'practice', label: 'Práctica', icon: Dumbbell },
  { id: 'achievements', label: 'Logros', icon: Award },
  { id: 'profile', label: 'Perfil', icon: User },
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
  const completedCount = Object.keys(useProgressStore((s) => s.completedLessons)).length;
  const byteEvo = getByteEvolution(xp, streakDays, completedCount);
  const contextualGreeting = useMemo(() => getContextualByteMessage({ streakDays }), [streakDays]);
  const hearts = useProgressStore((s) => s.hearts);
  const maxHearts = useProgressStore((s) => s.maxHearts);
  const reviewQueue = useProgressStore((s) => s.reviewQueue);

  const [showShortcutsModal, setShowShortcutsModal] = useState(false);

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
  const dailyGoalPct = Math.min(100, (dailyXp / Math.max(1, dailyGoalXp)) * 100);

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

  // Global desktop shortcuts: Ctrl+, for Settings, ? for Shortcuts modal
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

  const sidebarWidthClass = sidebarCollapsed ? 'lg:w-[5.25rem]' : 'lg:w-[var(--sidebar-width)]';
  const mainPadClass = sidebarCollapsed ? 'lg:pl-[5.25rem]' : 'lg:pl-[var(--sidebar-width)]';
  const topOffsetClass = isDesktopApp ? 'pt-9' : '';

  return (
    <div
      className={`min-h-[100dvh] flex flex-col lg:flex-row bg-[var(--bg-canvas)] text-[var(--text-primary)] ${topOffsetClass}`}
    >
      {/* Custom Integrated Frameless Title Bar (Electron Desktop only) */}
      {isDesktopApp && (
        <div className="electron-drag fixed top-0 inset-x-0 h-9 z-40 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] flex items-center justify-between px-3">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src="./icons/app-icon-small.svg"
              alt=""
              width={18}
              height={18}
              className="rounded-[4px]"
              aria-hidden="true"
            />
            <span className="font-display font-extrabold text-xs tracking-tight text-[var(--text-primary)] truncate">
              {BRAND.appName}
            </span>
          </div>

          <div className="electron-no-drag flex items-center h-full">
            <button
              type="button"
              onClick={() => void desktopBridge?.windowControl?.('minimize')}
              aria-label="Minimizar ventana"
              className="w-10 h-9 min-h-0 flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => void desktopBridge?.windowControl?.('maximize')}
              aria-label="Maximizar o restaurar ventana"
              className="w-10 h-9 min-h-0 flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <Square className="w-3 h-3" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => void desktopBridge?.windowControl?.('close')}
              aria-label="Cerrar ventana"
              className="w-10 h-9 min-h-0 flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--semantic-danger)] hover:text-white transition-colors cursor-pointer"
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

      {/* Collapsible Desktop Sidebar */}
      <aside
        aria-label="Navegación principal"
        className={[
          'hidden lg:flex lg:flex-col lg:fixed lg:bottom-0 lg:left-0 bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] px-3 py-5 z-20 transition-[width] duration-200',
          isDesktopApp ? 'lg:top-9' : 'lg:top-0',
          sidebarWidthClass,
        ].join(' ')}
      >
        <div className="flex items-center justify-between gap-2 px-1 mb-7">
          <div className="flex items-center gap-2.5 min-w-0">
            <Mascot mood="neutral" size={38} />
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <p className="font-display font-extrabold text-lg tracking-tight truncate">
                  {BRAND.appName}
                </p>
                <p className="text-xs font-semibold text-[var(--text-secondary)] truncate">
                  Paso a paso
                </p>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            aria-label={sidebarCollapsed ? 'Expandir barra lateral' : 'Contraer barra lateral'}
            title={sidebarCollapsed ? 'Expandir' : 'Contraer'}
            className="p-1.5 min-h-[36px] rounded-[var(--radius-sm)] text-[var(--text-muted)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)] cursor-pointer shrink-0"
          >
            {sidebarCollapsed ? (
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>

        <nav className="flex flex-col gap-1.5 flex-1">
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
                className={[
                  'relative flex items-center gap-3 px-3 py-3 min-h-[48px] rounded-[var(--radius-sm)] text-sm font-extrabold transition-colors cursor-pointer text-left',
                  sidebarCollapsed ? 'justify-center' : '',
                  isActive
                    ? 'bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]',
                ].join(' ')}
              >
                {isActive && (
                  <span
                    className="absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r-full bg-[var(--brand-primary)]"
                    aria-hidden="true"
                  />
                )}
                <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                {!sidebarCollapsed && <span className="flex-1">{item.label}</span>}
                {!sidebarCollapsed && item.id === 'practice' && dueReviewCount > 0 && (
                  <span className="px-2 py-0.5 text-xs font-extrabold rounded-full bg-[var(--action-primary)] text-[var(--action-primary-text)]">
                    {dueReviewCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
          {!sidebarCollapsed && (
            <>
              <div className="flex items-center justify-between px-1">
                <StreakFlame days={streakDays} />
                <div className="inline-flex items-center gap-1 text-sm font-extrabold text-[var(--accent-gems)]">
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
              <div className="flex justify-center">
                <XPBadge xp={xp} size="sm" />
              </div>
            </>
          )}

          <button
            type="button"
            onClick={() => setShowShortcutsModal(true)}
            aria-label="Ver atajos de teclado"
            title="Atajos de teclado (?)"
            className="w-full flex items-center justify-center gap-2 px-3 py-2 min-h-[40px] rounded-[var(--radius-sm)] text-xs font-bold text-[var(--text-muted)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <Keyboard className="w-4 h-4 shrink-0" aria-hidden="true" />
            {!sidebarCollapsed && <span>Atajos (?)</span>}
          </button>
        </div>
      </aside>

      {/* Mobile / Tablet Top Status Bar (solid surface, zero glassmorphism) */}
      <header className="lg:hidden sticky top-0 z-20 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <Mascot mood="neutral" size={32} />
          <span className="font-display font-extrabold text-base tracking-tight truncate">
            {BRAND.appName}
          </span>
        </div>

        <div className="flex items-center gap-3.5">
          <StreakFlame days={streakDays} />
          <div
            className="inline-flex items-center gap-1 text-sm font-extrabold text-[var(--accent-gems)]"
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

      {/* Main Content + Optional Right Desktop Summary Column */}
      <main
        id="main-content"
        className={`flex-1 ${mainPadClass} pb-[calc(var(--bottom-nav-height)+1rem)] lg:pb-10 transition-[padding] duration-200`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 sm:pt-7 flex items-start gap-6">
          <div className="flex-1 min-w-0 max-w-3xl mx-auto">{children}</div>

          {/* Right Panel on wide desktop screens (Byte + Streak + Daily Goal + Mission) */}
          <aside
            aria-label="Resumen rápido"
            className="hidden xl:flex xl:flex-col w-72 shrink-0 gap-4 sticky top-12"
          >
            {bytePresence !== 'summary_only' && (
              <Card variant="featured" className="p-4 flex flex-col items-center gap-2.5 text-center">
                <div className="w-full flex items-center justify-between text-[11px] font-extrabold text-[var(--brand-secondary)]">
                  <span>{byteEvo.title}</span>
                  <span>Etapa {byteEvo.stage}</span>
                </div>
                <Mascot
                  mood={
                    dailyGoalPct >= 100
                      ? 'meta_diaria'
                      : streakDays > 0 && dailyXp === 0
                      ? 'racha_riesgo'
                      : 'neutral'
                  }
                  size={104}
                  followCursor
                />
                {bytePresence === 'full' && (
                  <ByteSpeechBubble text={contextualGreeting} className="w-full text-xs" />
                )}
              </Card>
            )}

            <Card variant="elevated" className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-secondary)]">
                  Tu ritmo hoy
                </span>
                <StreakFlame days={streakDays} showLabel />
              </div>
              <ProgressBar
                value={dailyGoalPct}
                label="Meta diaria en panel lateral"
                colorVar={
                  dailyGoalPct >= 100 ? 'var(--semantic-success)' : 'var(--brand-secondary)'
                }
              />
              <div className="flex items-center justify-between text-xs font-bold text-[var(--text-secondary)]">
                <span>
                  Hoy: {dailyXp} de {dailyGoalXp} XP
                </span>
                <span className="text-[var(--accent-gems)] inline-flex items-center gap-1 font-extrabold">
                  <Gem className="w-3.5 h-3.5" aria-hidden="true" />
                  {gems}
                </span>
              </div>
            </Card>

            <Card variant="tinted" className="p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[var(--brand-secondary)]">
                <Target className="w-4 h-4" aria-hidden="true" />
                <span>Misión del día</span>
              </div>
              <p className="text-xs font-semibold text-[var(--text-primary)] leading-relaxed">
                {dailyGoalPct >= 100
                  ? '¡Meta diaria completada! Repasa un tema o prueba el Laboratorio.'
                  : `Completa 1 lección corta para sumar ${Math.max(10, dailyGoalXp - dailyXp)} XP y cuidar tu racha.`}
              </p>
            </Card>
          </aside>
        </div>
      </main>

      {/* Mobile Bottom Navigation with Spring-Sliding Active Pill */}
      <nav
        aria-label="Navegación inferior"
        className="lg:hidden fixed bottom-0 inset-x-0 z-20 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] h-[var(--bottom-nav-height)] px-2 flex items-center justify-around"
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
