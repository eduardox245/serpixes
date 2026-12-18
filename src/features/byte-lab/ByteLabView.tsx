import { useState } from 'react';
import { Moon, MousePointer2, Sun } from 'lucide-react';
import { ALL_BYTE_STATES, Byte, type ByteState } from '@/shared/components/Byte';
import { Button } from '@/shared/components/Button';
import { Card } from '@/shared/components/Card';
import { useSettingsStore } from '@/core/store/useSettingsStore';

const ICON_PREVIEW_SIZES = [16, 24, 32, 48, 64, 128];

export function ByteLabView({ onBack }: { onBack?: () => void }) {
  const [selectedState, setSelectedState] = useState<ByteState>('neutral');
  const [followCursor, setFollowCursor] = useState(true);
  const theme = useSettingsStore((s) => s.theme);
  const setTheme = useSettingsStore((s) => s.setTheme);

  const isDark =
    theme === 'dark' ||
    (theme === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-color-scheme: dark)').matches);

  const toggleTheme = () => {
    const next = isDark ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
  };

  return (
    <div className="min-h-[100dvh] bg-[var(--bg-canvas)] text-[var(--text-primary)] px-4 py-6 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--brand-secondary)]">
              Solo desarrollo · /byte-lab
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              Laboratorio de Byte e Iconos
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <Button variant="secondary" size="sm" onClick={toggleTheme}>
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span>{isDark ? 'Modo claro' : 'Modo oscuro'}</span>
            </Button>
            <Button
              variant={followCursor ? 'violet' : 'secondary'}
              size="sm"
              onClick={() => setFollowCursor((v) => !v)}
            >
              <MousePointer2 className="w-4 h-4" />
              <span>Seguir cursor: {followCursor ? 'Sí' : 'No'}</span>
            </Button>
            {onBack && (
              <Button variant="primary" size="sm" onClick={onBack}>
                Volver a la app
              </Button>
            )}
          </div>
        </header>

        {/* Live Stage */}
        <Card variant="elevated" className="p-6 flex flex-col items-center gap-5">
          <div className="flex flex-wrap items-end justify-center gap-8">
            <div className="text-center space-y-1">
              <Byte state={selectedState} size={180} followCursor={followCursor} />
              <p className="text-xs font-bold text-[var(--text-secondary)]">180 px (toca a Byte)</p>
            </div>
            <div className="text-center space-y-1">
              <Byte state={selectedState} size={96} followCursor={followCursor} />
              <p className="text-xs font-bold text-[var(--text-secondary)]">96 px</p>
            </div>
            <div className="text-center space-y-1">
              <Byte state={selectedState} size={48} followCursor={followCursor} />
              <p className="text-xs font-bold text-[var(--text-secondary)]">48 px</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {ALL_BYTE_STATES.map((item) => {
              const active = selectedState === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedState(item.id)}
                  aria-pressed={active}
                  className={[
                    'px-3.5 py-2 min-h-[44px] rounded-[var(--radius-sm)] border-2 text-xs font-extrabold cursor-pointer transition-all',
                    active
                      ? 'bg-[var(--brand-primary)] text-[var(--brand-primary-text)] border-[var(--brand-primary)] border-b-4 border-b-[var(--brand-primary-depth)]'
                      : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </Card>

        {/* All 14 states gallery */}
        <section className="space-y-3">
          <h2 className="text-lg font-extrabold">Todos los estados (14)</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
            {ALL_BYTE_STATES.map((item) => (
              <Card
                key={item.id}
                variant={selectedState === item.id ? 'featured' : 'default'}
                onClick={() => setSelectedState(item.id)}
                className="p-3 flex flex-col items-center gap-2 cursor-pointer"
              >
                <Byte state={item.id} size={72} interactive={false} />
                <span className="text-[11px] font-extrabold text-center leading-tight">
                  {item.label}
                </span>
              </Card>
            ))}
          </div>
        </section>

        {/* App Icon Preview on Light & Dark surfaces */}
        <section className="space-y-3">
          <h2 className="text-lg font-extrabold">Icono de la app en distintos tamaños y fondos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-[var(--radius-lg)] bg-[#EAF0FF] text-[#18214A] border border-[#CBD6F5] space-y-3">
              <p className="text-xs font-extrabold uppercase tracking-wider">Fondo claro (#EAF0FF)</p>
              <div className="flex flex-wrap items-end gap-4">
                {ICON_PREVIEW_SIZES.map((sz) => (
                  <div key={sz} className="flex flex-col items-center gap-1">
                    <img
                      src={sz <= 32 ? './icons/app-icon-small.svg' : './icons/app-icon-dark.svg'}
                      alt={`Icono ${sz}px`}
                      width={sz}
                      height={sz}
                      className="rounded-[22%] shadow-sm"
                    />
                    <span className="text-[10px] font-bold">{sz}px</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-[var(--radius-lg)] bg-[#12152A] text-[#F1F3FF] border border-[#2E3466] space-y-3">
              <p className="text-xs font-extrabold uppercase tracking-wider">Fondo oscuro (#12152A)</p>
              <div className="flex flex-wrap items-end gap-4">
                {ICON_PREVIEW_SIZES.map((sz) => (
                  <div key={sz} className="flex flex-col items-center gap-1">
                    <img
                      src={sz <= 32 ? './icons/app-icon-small.svg' : './icons/app-icon-dark.svg'}
                      alt={`Icono ${sz}px`}
                      width={sz}
                      height={sz}
                      className="rounded-[22%] shadow-sm"
                    />
                    <span className="text-[10px] font-bold">{sz}px</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
