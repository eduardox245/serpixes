import { useEffect, type ReactNode } from 'react';
import {
  BookOpen,
  Code2,
  Flame,
  Gem,
  Heart,
  Infinity as InfinityIcon,
  RotateCcw,
  User,
} from 'lucide-react';
import { BRAND } from '@/config/brand';
import { entitlements } from '@/core/entitlements';
import { useProgressStore } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { Mascot } from '@/shared/components/Mascot';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

export type NavTab = 'learn' | 'review' | 'sandbox' | 'profile';

interface AppShellProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  children: ReactNode;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: typeof BookOpen }[] = [
  { id: 'learn', label: 'Aprender', icon: BookOpen },
  { id: 'review', label: 'Repasar', icon: RotateCcw },
  { id: 'sandbox', label: 'Laboratorio', icon: Code2 },
  { id: 'profile', label: 'Perfil', icon: User },
];

export function AppShell({ activeTab, onSelectTab, children }: AppShellProps) {
  const theme = useSettingsStore((s) => s.theme);
  const heartsEnabled = useSettingsStore((s) => s.heartsEnabled);

  const streakDays = useProgressStore((s) => s.streakDays);
  const gems = useProgressStore((s) => s.gems);
  const hearts = useProgressStore((s) => s.hearts);
  const reviewCount = useProgressStore((s) => s.getDueReviewItems().length);

  const unlimitedHearts = entitlements.hasFeature('unlimited_hearts') || !heartsEnabled;

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    } else {
      root.setAttribute('data-theme', theme);
    }
  }, [theme]);

  const handleNavClick = (tab: NavTab) => {
    soundEngine.tap();
    haptics.light();
    onSelectTab(tab);
  };

  return (
    <div className="min-h-[100dvh] flex flex-col lg:flex-row bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Desktop Sidebar */}
      <aside
        aria-label="Navegación principal"
        className="hidden lg:flex lg:flex-col lg:w-[var(--sidebar-width)] lg:fixed lg:inset-y-0 lg:left-0 bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] px-4 py-6 z-20"
      >
        <div className="flex items-center gap-3 px-2 mb-8">
          <Mascot mood="idle" size={40} />
          <div className="min-w-0">
            <p className="font-extrabold text-base tracking-tight truncate">
              {BRAND.appName}
            </p>
            <p className="text-xs text-[var(--text-muted)] truncate">
              Ruta de programación
            </p>
          </div>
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
                className={[
                  'flex items-center gap-3 px-3.5 py-3 rounded-[var(--radius-md)] text-sm font-bold transition-colors cursor-pointer text-left',
                  isActive
                    ? 'bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] border border-[var(--brand-primary)]/25'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)] border border-transparent',
                ].join(' ')}
              >
                <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="flex-1">{item.label}</span>
                {item.id === 'review' && reviewCount > 0 && (
                  <span className="px-2 py-0.5 text-xs font-extrabold rounded-full bg-[var(--accent-streak)] text-white">
                    {reviewCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="pt-4 border-t border-[var(--border-subtle)] grid grid-cols-3 gap-2 text-center">
          <StatChip icon={Flame} value={String(streakDays)} colorVar="var(--accent-streak)" label="Racha" />
          <StatChip icon={Gem} value={String(gems)} colorVar="var(--accent-gems)" label="Gemas" />
          <StatChip
            icon={Heart}
            value={unlimitedHearts ? '∞' : String(hearts)}
            colorVar="var(--semantic-danger)"
            label="Vidas"
          />
        </div>
      </aside>

      {/* Mobile / Tablet Top Status Bar */}
      <header className="lg:hidden sticky top-0 z-20 bg-[var(--bg-surface)]/95 backdrop-blur-sm border-b border-[var(--border-subtle)] px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <Mascot mood="idle" size={32} />
          <span className="font-extrabold text-sm tracking-tight truncate">
            {BRAND.appName}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-sm font-extrabold text-[var(--accent-streak)]" aria-label={`Racha de ${streakDays} días`}>
            <Flame className="w-4 h-4" aria-hidden="true" />
            <span>{streakDays}</span>
          </div>
          <div className="flex items-center gap-1 text-sm font-extrabold text-[var(--accent-gems)]" aria-label={`${gems} gemas`}>
            <Gem className="w-4 h-4" aria-hidden="true" />
            <span>{gems}</span>
          </div>
          <div className="flex items-center gap-1 text-sm font-extrabold text-[var(--semantic-danger)]" aria-label={unlimitedHearts ? 'Vidas ilimitadas' : `${hearts} vidas`}>
            <Heart className="w-4 h-4" aria-hidden="true" />
            {unlimitedHearts ? (
              <InfinityIcon className="w-4 h-4" aria-hidden="true" />
            ) : (
              <span>{hearts}</span>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 lg:pl-[var(--sidebar-width)] pb-[calc(var(--bottom-nav-height)+1rem)] lg:pb-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-5 sm:pt-7">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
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
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span className="text-[11px] font-bold leading-none">{item.label}</span>
              {item.id === 'review' && reviewCount > 0 && (
                <span className="absolute top-1 right-2 w-4 h-4 rounded-full bg-[var(--accent-streak)] text-white text-[10px] font-extrabold flex items-center justify-center">
                  {reviewCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

function StatChip({
  icon: Icon,
  value,
  colorVar,
  label,
}: {
  icon: typeof Flame;
  value: string;
  colorVar: string;
  label: string;
}) {
  return (
    <div
      className="flex flex-col items-center justify-center py-2 px-1 rounded-[var(--radius-sm)] bg-[var(--bg-surface-muted)]"
      aria-label={`${label}: ${value}`}
    >
      <Icon className="w-4 h-4 mb-1" style={{ color: colorVar }} aria-hidden="true" />
      <span className="text-xs font-extrabold">{value}</span>
    </div>
  );
}
