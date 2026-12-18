import { useEffect, useMemo, type ReactNode } from 'react';
import { Award, BookOpen, Dumbbell, Gem, User } from 'lucide-react';
import { BRAND } from '@/config/brand';
import { entitlements } from '@/core/entitlements';
import { useProgressStore } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { HeartsIndicator } from '@/shared/components/HeartsIndicator';
import { Mascot } from '@/shared/components/Mascot';
import { StreakFlame } from '@/shared/components/StreakFlame';
import { XPBadge } from '@/shared/components/XPBadge';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

export type NavTab = 'learn' | 'practice' | 'achievements' | 'profile';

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

export function AppShell({ activeTab, onSelectTab, children }: AppShellProps) {
  const theme = useSettingsStore((s) => s.theme);
  const heartsEnabled = useSettingsStore((s) => s.heartsEnabled);

  const streakDays = useProgressStore((s) => s.streakDays);
  const gems = useProgressStore((s) => s.gems);
  const xp = useProgressStore((s) => s.xp);
  const hearts = useProgressStore((s) => s.hearts);
  const maxHearts = useProgressStore((s) => s.maxHearts);
  const reviewQueue = useProgressStore((s) => s.reviewQueue);

  const dueReviewCount = useMemo(() => {
    const nowMs = Date.now();
    return Object.values(reviewQueue).filter(
      (item) => new Date(item.nextReviewAt).getTime() <= nowMs
    ).length;
  }, [reviewQueue]);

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
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-[var(--radius-md)] focus:bg-[var(--brand-primary)] focus:text-white focus:font-extrabold"
      >
        Saltar al contenido principal
      </a>
      {/* Desktop Sidebar */}
      <aside
        aria-label="Navegación principal"
        className="hidden lg:flex lg:flex-col lg:w-[var(--sidebar-width)] lg:fixed lg:inset-y-0 lg:left-0 bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] px-4 py-6 z-20"
      >
        <div className="flex items-center gap-3 px-2 mb-8">
          <Mascot mood="idle" size={42} />
          <div className="min-w-0">
            <p className="font-display font-extrabold text-lg tracking-tight truncate">
              {BRAND.appName}
            </p>
            <p className="text-xs font-semibold text-[var(--text-secondary)] truncate">
              Paso a paso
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
                  'relative flex items-center gap-3 px-3.5 py-3 min-h-[48px] rounded-[var(--radius-sm)] text-sm font-extrabold transition-colors cursor-pointer text-left',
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
                <span className="flex-1">{item.label}</span>
                {item.id === 'practice' && dueReviewCount > 0 && (
                  <span className="px-2 py-0.5 text-xs font-extrabold rounded-full bg-[var(--action-primary)] text-[var(--action-primary-text)]">
                    {dueReviewCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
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
        </div>
      </aside>

      {/* Mobile / Tablet Top Status Bar (solid surface, zero glassmorphism) */}
      <header className="lg:hidden sticky top-0 z-20 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <Mascot mood="idle" size={32} />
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

      {/* Main Content */}
      <main
        id="main-content"
        className="flex-1 lg:pl-[var(--sidebar-width)] pb-[calc(var(--bottom-nav-height)+1rem)] lg:pb-10"
      >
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
              <span
                className={[
                  'inline-flex items-center justify-center rounded-full px-3.5 py-1 transition-colors',
                  isActive ? 'bg-[var(--brand-primary-soft)]' : '',
                ].join(' ')}
              >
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
    </div>
  );
}
