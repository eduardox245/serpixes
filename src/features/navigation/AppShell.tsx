import { useEffect, useState, type ReactNode } from 'react';
import {
  BookOpen,
  Crown,
  Dumbbell,
  Flame,
  Gem,
  Home,
  Keyboard,
  LogOut,
  Minus,
  Settings,
  Square,
  Star,
  Trophy,
  User,
  X,
  Zap,
} from 'lucide-react';
import { getCourseConfigById } from '@content/catalog';
import { BRAND } from '@/config/brand';
import { useProfileStore } from '@/core/store/useProfileStore';
import { useProgressStore } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { Mascot } from '@/shared/components/Mascot';
import { Modal } from '@/shared/components/Modal';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

export type NavTab = 'home' | 'learn' | 'practice' | 'achievements' | 'profile' | 'pro';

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

const MAIN_NAV_ITEMS: { id: Exclude<NavTab, 'pro'>; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Inicio', icon: Home },
  { id: 'learn', label: 'Aprender', icon: BookOpen },
  { id: 'practice', label: 'Práctica', icon: Dumbbell },
  { id: 'achievements', label: 'Logros', icon: Trophy },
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
  const signOutProfile = useProfileStore((s) => s.signOut);
  const activeProfileId = useProfileStore((s) => s.activeProfileId);
  const profiles = useProfileStore((s) => s.profiles);
  const activeProfile = profiles.find((p) => p.id === activeProfileId);
  const displayName = activeProfile?.name?.trim() || 'Estudiante';

  const streakDays = useProgressStore((s) => s.streakDays);
  const xp = useProgressStore((s) => s.xp);
  const gems = useProgressStore((s) => s.gems);
  const activeCourseId = useProgressStore((s) => s.activeCourseId);
  const activeCourseConfig = getCourseConfigById(activeCourseId);
  const level = Math.floor(xp / 100) + 1;

  const [showShortcutsModal, setShowShortcutsModal] = useState(false);

  const desktopBridge =
    typeof window !== 'undefined'
      ? (window as unknown as { desktopBridge?: DesktopBridge }).desktopBridge
      : undefined;
  const isDesktopApp = Boolean(desktopBridge?.isDesktop);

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

  const topOffsetClass = isDesktopApp ? 'pt-9' : '';
  const sidebarByteBubble =
    activeTab === 'pro' ? '¡Sube de nivel con Pro!' : '¡Hola, programador!';

  return (
    <div
      className={`min-h-[100dvh] flex flex-col lg:flex-row bg-[var(--bg-canvas)] text-[var(--text-primary)] ${topOffsetClass}`}
    >
      {/* Custom Frameless Title Bar (Electron Desktop only) */}
      {isDesktopApp && (
        <div className="electron-drag fixed top-0 inset-x-0 h-9 z-40 bg-[var(--bg-sidebar,var(--bg-surface))] text-[var(--text-primary)] border-b border-[var(--border-subtle)] flex items-center justify-between px-3">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src="./icons/app-icon-small.svg"
              alt=""
              width={20}
              height={20}
              className="rounded-[5px]"
              aria-hidden="true"
            />
            <span className="font-display font-black text-xs tracking-wider uppercase text-[var(--accent-mint,#1FD2B2)] truncate">
              {BRAND.appName}
            </span>
          </div>

          <div className="electron-no-drag flex items-center h-full">
            <button
              type="button"
              onClick={() => void desktopBridge?.windowControl?.('minimize')}
              aria-label="Minimizar ventana"
              className="w-10 h-9 min-h-0 flex items-center justify-center text-[var(--text-secondary)] hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => void desktopBridge?.windowControl?.('maximize')}
              aria-label="Maximizar o restaurar ventana"
              className="w-10 h-9 min-h-0 flex items-center justify-center text-[var(--text-secondary)] hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <Square className="w-3 h-3" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => void desktopBridge?.windowControl?.('close')}
              aria-label="Cerrar ventana"
              className="w-10 h-9 min-h-0 flex items-center justify-center text-[var(--text-secondary)] hover:bg-[#FF5A73] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-[var(--radius-md)] focus:bg-[var(--accent-violet,#7C5CFF)] focus:text-white focus:font-extrabold"
      >
        Saltar al contenido principal
      </a>

      {/* FIXED LEFT SIDEBAR (Desktop — exact match to desktop-home & desktop-pro) */}
      <aside
        aria-label="Navegación principal"
        className={[
          'hidden lg:flex lg:flex-col lg:fixed lg:bottom-0 lg:left-0 lg:w-[228px] bg-[var(--bg-sidebar,var(--bg-surface))] text-[var(--text-primary)] border-r border-[var(--border-subtle)] px-3.5 py-5 z-20',
          isDesktopApp ? 'lg:top-9' : 'lg:top-0',
        ].join(' ')}
      >
        {/* Top Logo SERPIXES */}
        <div className="flex items-center gap-2.5 px-2.5 mb-7">
          <img
            src="./icons/app-icon-small.svg"
            alt=""
            width={34}
            height={34}
            className="rounded-[10px] shrink-0 shadow-sm"
            aria-hidden="true"
          />
          <span className="font-display font-black text-xl tracking-wider uppercase text-[#1FD2B2] truncate">
            {BRAND.appName}
          </span>
        </div>

        {/* Main 5 Navigation Items (Active = Violet #7C5CFF pill) */}
        <nav className="space-y-1.5">
          {MAIN_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={[
                  'w-full flex items-center gap-3 px-3.5 py-2.5 rounded-[14px] text-sm font-extrabold transition-all cursor-pointer',
                  isActive
                    ? 'bg-[#7C5CFF] text-white shadow-[0_6px_18px_rgba(124,92,255,0.35)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-primary)]',
                ].join(' ')}
              >
                <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}

          <div className="my-3 h-px bg-[var(--border-subtle)]" />

          {/* Dedicated Serpixes Pro Item (Gold highlight when active, exact to desktop-pro) */}
          <button
            type="button"
            onClick={() => handleNavClick('pro')}
            aria-current={activeTab === 'pro' ? 'page' : undefined}
            className={[
              'w-full flex items-center gap-3 px-3.5 py-2.5 rounded-[14px] text-sm font-extrabold transition-all cursor-pointer border',
              activeTab === 'pro'
                ? 'bg-[#2A2112] border-[#F3B93B]/60 text-[#F3B93B] shadow-[0_6px_18px_rgba(243,185,59,0.2)]'
                : 'border-transparent text-[#F3B93B] hover:bg-[#2A2112]/60',
            ].join(' ')}
          >
            <Crown className="w-5 h-5 shrink-0 fill-current" aria-hidden="true" />
            <span className="truncate">Serpixes Pro</span>
          </button>
        </nav>

        {/* Bottom Byte Companion with dynamic speech bubble */}
        <div className="mt-auto pt-4 space-y-3">
          <div className="flex flex-col items-center text-center">
            <div className="relative px-3.5 py-1.5 rounded-[14px] bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[11px] font-extrabold text-[var(--text-primary)] mb-1 shadow-sm">
              {sidebarByteBubble}
              <span
                aria-hidden="true"
                className="absolute left-1/2 -translate-x-1/2 -bottom-[5px] w-2.5 h-2.5 rotate-45 bg-[var(--bg-surface-elevated)] border-r border-b border-[var(--border-subtle)]"
              />
            </div>
            <Mascot mood={activeTab === 'pro' ? 'happy' : 'saludo'} size={108} followCursor />
          </div>

          <div className="flex items-center justify-between gap-1 border-t border-[var(--border-subtle)] pt-2.5">
            <button
              type="button"
              onClick={() => handleNavClick('profile')}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[10px] text-[11px] font-bold text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ajustes</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.tap();
                signOutProfile();
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[10px] text-[11px] font-bold text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)] hover:text-[#FF5A73] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Salir</span>
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT WRAPPER */}
      <div className="flex-1 lg:pl-[228px] min-w-0 flex flex-col">
        {/* DESKTOP TOPBAR (Exact match to desktop-home: greeting + metrics pills + Pro CTA) */}
        {activeTab !== 'pro' && (
          <header className="hidden lg:flex items-center justify-between gap-4 px-8 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 backdrop-blur-sm sticky top-0 z-10">
            <div className="min-w-0">
              <p className="font-display text-xl font-black tracking-tight leading-tight truncate">
                ¡Hola, {displayName}!
              </p>
              <p className="text-xs font-semibold text-[var(--text-secondary)] truncate">
                {activeCourseConfig.title}
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-extrabold">
                <Flame className="w-4 h-4 text-[#FF8A3D] fill-current" aria-hidden="true" />
                <span>
                  {streakDays} {streakDays === 1 ? 'día' : 'días'}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-extrabold">
                <Zap className="w-4 h-4 text-[#F3B93B] fill-current" aria-hidden="true" />
                <span>{xp.toLocaleString('es-PE')} XP</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-extrabold">
                <Gem className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                <span>{gems}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-extrabold">
                <Star className="w-4 h-4 text-[#7C5CFF] fill-current" aria-hidden="true" />
                <span>Nivel {level}</span>
              </span>
              <button
                type="button"
                onClick={() => handleNavClick('pro')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F3B93B] hover:brightness-105 text-[#1A1205] text-xs font-black uppercase tracking-wide shadow-sm transition-all cursor-pointer"
              >
                <Crown className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>SERPIXES PRO</span>
              </button>
            </div>
          </header>
        )}

        {/* MOBILE TOPBAR (Exact match to mobile-home: SERPIXES + streak + XP + PRO pill, safe-area aware) */}
        {activeTab !== 'pro' && (
          <header className="lg:hidden sticky top-0 z-20 flex items-center justify-between gap-2 px-4 pt-[calc(0.65rem+env(safe-area-inset-top,0px))] pb-2.5 bg-[var(--bg-canvas)]/95 backdrop-blur-sm border-b border-[var(--border-subtle)]">
            <div className="flex items-center gap-2 min-w-0">
              <img
                src="./icons/app-icon-small.svg"
                alt=""
                width={26}
                height={26}
                className="rounded-[7px] shrink-0"
                aria-hidden="true"
              />
              <span className="font-display font-black text-base tracking-wider uppercase text-[#1FD2B2] truncate">
                {BRAND.appName}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[11px] font-extrabold">
                <Flame className="w-3.5 h-3.5 text-[#FF8A3D] fill-current" aria-hidden="true" />
                <span>{streakDays}</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[11px] font-extrabold">
                <Zap className="w-3.5 h-3.5 text-[#F3B93B] fill-current" aria-hidden="true" />
                <span>{xp} XP</span>
              </span>
              <button
                type="button"
                onClick={() => handleNavClick('pro')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F3B93B] text-[#1A1205] text-[11px] font-black uppercase cursor-pointer"
              >
                <Crown className="w-3 h-3 fill-current" aria-hidden="true" />
                <span>PRO</span>
              </button>
            </div>
          </header>
        )}

        <main
          id="main-content"
          className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] lg:pb-10"
        >
          {children}
        </main>
      </div>

      {/* MOBILE BOTTOM NAVIGATION BAR (Safe-area aware for Android/iOS) */}
      <nav
        aria-label="Navegación móvil"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[var(--bg-sidebar,var(--bg-surface))] border-t border-[var(--border-subtle)] px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))]"
      >
        <div className="max-w-md mx-auto grid grid-cols-5 gap-1">
          {MAIN_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={[
                  'flex flex-col items-center justify-center gap-1 py-1.5 min-h-[48px] rounded-[14px] transition-colors cursor-pointer',
                  isActive
                    ? 'text-[#7C5CFF] bg-[#7C5CFF]/15'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                ].join(' ')}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span className="text-[10px] font-extrabold leading-none truncate">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Keyboard Shortcuts Help Modal */}
      <Modal
        open={showShortcutsModal}
        onClose={() => setShowShortcutsModal(false)}
        title="Atajos de teclado"
      >
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-secondary)]">
            <Keyboard className="w-4 h-4" />
            <span>Navega más rápido desde tu teclado:</span>
          </div>
          <ul className="space-y-2">
            {SHORTCUTS_LIST.map((s) => (
              <li
                key={s.keys}
                className="flex items-center justify-between gap-3 py-2 border-b border-[var(--border-subtle)] last:border-0 text-sm"
              >
                <span className="text-[var(--text-secondary)] font-semibold">{s.desc}</span>
                <kbd className="px-2.5 py-1 rounded-[8px] bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] font-mono text-xs font-extrabold shrink-0">
                  {s.keys}
                </kbd>
              </li>
            ))}
          </ul>
        </div>
      </Modal>
    </div>
  );
}
