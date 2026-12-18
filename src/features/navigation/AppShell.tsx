import { useEffect, useState, type ReactNode } from 'react';
import {
  BookOpen,
  Dumbbell,
  Home,
  Keyboard,
  LogOut,
  Minus,
  Settings,
  Square,
  Trophy,
  User,
  X,
} from 'lucide-react';
import { BRAND } from '@/config/brand';
import { useProfileStore } from '@/core/store/useProfileStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { Mascot } from '@/shared/components/Mascot';
import { Modal } from '@/shared/components/Modal';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

export type NavTab = 'home' | 'learn' | 'practice' | 'achievements' | 'profile';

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

const NAV_ITEMS: {
  id: NavTab;
  label: string;
  icon: typeof Home;
  iconColor: string;
}[] = [
  { id: 'home', label: 'Inicio', icon: Home, iconColor: '#2ED69E' },
  { id: 'learn', label: 'Aprender', icon: BookOpen, iconColor: '#8B6CFF' },
  { id: 'practice', label: 'Práctica', icon: Dumbbell, iconColor: '#9E7BFF' },
  { id: 'achievements', label: 'Logros', icon: Trophy, iconColor: '#FFB72B' },
  { id: 'profile', label: 'Perfil', icon: User, iconColor: '#3B9EFF' },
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

  return (
    <div
      className={`min-h-[100dvh] flex flex-col lg:flex-row bg-[var(--bg-canvas)] text-[var(--text-primary)] ${topOffsetClass}`}
    >
      {/* Custom Frameless Title Bar (Electron Desktop only) */}
      {isDesktopApp && (
        <div className="electron-drag fixed top-0 inset-x-0 h-9 z-40 bg-[var(--bg-sidebar,var(--bg-canvas))] text-[var(--text-primary)] border-b border-[var(--border-subtle)] flex items-center justify-between px-3">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src="./icons/app-icon-small.svg"
              alt=""
              width={20}
              height={20}
              className="rounded-[5px]"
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
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-[var(--radius-md)] focus:bg-[var(--brand-primary)] focus:text-white focus:font-extrabold"
      >
        Saltar al contenido principal
      </a>

      {/* FIXED LEFT SIDEBAR (Desktop — faithful to Reference Image 2) */}
      <aside
        aria-label="Navegación principal"
        className={[
          'hidden lg:flex lg:flex-col lg:fixed lg:bottom-0 lg:left-0 lg:w-[236px] bg-[var(--bg-sidebar,var(--bg-surface))] text-[var(--text-primary)] border-r border-[var(--border-subtle)] px-4 py-5 z-20',
          isDesktopApp ? 'lg:top-9' : 'lg:top-0',
        ].join(' ')}
      >
        {/* Top Brand Logo + Serpixes */}
        <div className="flex items-center gap-3 px-2 mb-7">
          <img
            src="./icons/app-icon-small.svg"
            alt=""
            width={36}
            height={36}
            className="rounded-[10px] shrink-0 shadow-sm"
            aria-hidden="true"
          />
          <span className="font-display font-black text-xl tracking-tight text-[var(--text-primary)] truncate">
            {BRAND.appName}
          </span>
        </div>

        {/* 5 Primary Navigation Buttons with large colored icons & turquoise active pill */}
        <nav className="space-y-1.5">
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
                  'w-full flex items-center gap-3.5 px-3.5 py-3 rounded-[16px] text-sm font-extrabold transition-all cursor-pointer border-2',
                  isActive
                    ? 'bg-[var(--brand-primary-soft)] border-[#2ED69E] text-[var(--text-primary)] shadow-[0_0_16px_rgba(46,214,158,0.18)]'
                    : 'bg-transparent border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]',
                ].join(' ')}
              >
                <Icon
                  className="w-6 h-6 shrink-0"
                  style={{ color: isActive ? '#2ED69E' : item.iconColor }}
                  aria-hidden="true"
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Byte Companion Card */}
        <div className="mt-auto pt-5 space-y-4">
          <div className="rounded-[20px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 text-center shadow-[var(--shadow-sm)]">
            <div className="flex justify-center -mt-1">
              <Mascot mood="idle" size={96} followCursor />
            </div>
            <p className="font-display font-black text-base mt-1">{BRAND.mascotName}</p>
            <p className="text-[11px] font-semibold text-[var(--text-secondary)] leading-snug">
              Tu compañera de aprendizaje
            </p>
          </div>

          {/* Footer quick links: Configuración & Cerrar sesión */}
          <div className="space-y-1 border-t border-[var(--border-subtle)] pt-3">
            <button
              type="button"
              onClick={() => handleNavClick('profile')}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-[12px] text-xs font-bold text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <Settings className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Configuración</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.tap();
                signOutProfile();
              }}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-[12px] text-xs font-bold text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[#FF5A73] transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Cerrar sesión</span>
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 lg:pl-[236px] min-w-0 flex flex-col">
        <main
          id="main-content"
          className="flex-1 w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] lg:pb-10"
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
                  'flex flex-col items-center justify-center gap-1 py-1.5 min-h-[48px] rounded-[14px] transition-colors cursor-pointer',
                  isActive
                    ? 'text-[#8B6CFF] bg-[#7C5CFF]/15'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]',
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
                <kbd className="px-2.5 py-1 rounded-[8px] bg-[var(--bg-surface-muted)] border border-[var(--border-strong)] font-mono text-xs font-extrabold shrink-0">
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
