import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Code2,
  Flame,
  Gem,
  Heart,
  Lock,
  Moon,
  Sun,
} from 'lucide-react';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { Button } from '@/shared/components/Button';
import {
  BotanicalSprig,
  CeramicChestSeal,
  CourseGoalTrophy,
  MudaDePielRing,
  UnitBannerLeaves,
} from '@/shared/components/CeramicAssets';
import { Mascot } from '@/shared/components/Mascot';
import { ProgressBar } from '@/shared/components/ProgressBar';

interface DesignLabViewProps {
  onBack: () => void;
}

const SWATCHES = [
  { name: 'Lienzo', token: '--bg-canvas' },
  { name: 'Superficie', token: '--bg-surface' },
  { name: 'Arcilla', token: '--trail-empty' },
  { name: 'Esmeralda', token: '--trail-progress' },
  { name: 'Terracota CTA', token: '--action-primary' },
  { name: 'Miel dorada', token: '--accent-warm' },
  { name: 'Racha', token: '--color-streak' },
  { name: 'Gemas', token: '--color-gems' },
  { name: 'Vidas', token: '--color-hearts' },
];

export function DesignLabView({ onBack }: DesignLabViewProps) {
  const theme = useSettingsStore((s) => s.theme);
  const setTheme = useSettingsStore((s) => s.setTheme);
  const [byteMood, setByteMood] = useState<'happy' | 'celebrating' | 'thinking' | 'error' | 'sleeping'>('happy');

  const isDark =
    theme === 'dark' ||
    (theme === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-color-scheme: dark)').matches);

  return (
    <div className="min-h-[100dvh] bg-[var(--bg-canvas)] text-[var(--text-primary)] px-4 sm:px-8 py-8">
      <div className="max-w-[960px] mx-auto space-y-10">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="min-h-[48px] min-w-[48px] rounded-[14px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center hover:bg-[var(--bg-surface-muted)] cursor-pointer"
              aria-label="Volver a la app"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--trail-progress)]">
                Solo desarrollo · /design-lab
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                Sistema “Cerámica Botánica”
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className="inline-flex items-center gap-2 min-h-[48px] px-4 rounded-[14px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] font-extrabold text-sm cursor-pointer hover:bg-[var(--bg-surface-muted)]"
          >
            {isDark ? <Sun className="w-4 h-4 text-[var(--accent-warm)]" /> : <Moon className="w-4 h-4" />}
            <span>{isDark ? 'Cambiar a Claro' : 'Cambiar a Oscuro'}</span>
          </button>
        </header>

        {/* 1. Palette Swatches */}
        <section className="space-y-3">
          <h2 className="font-display text-lg font-extrabold">1. Paleta y tokens</h2>
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3">
            {SWATCHES.map((s) => (
              <div key={s.token} className="rounded-[16px] bg-[var(--bg-surface)] p-2.5 space-y-2 border border-[var(--border-subtle)]">
                <div
                  className="h-11 rounded-[10px] border border-black/10"
                  style={{ backgroundColor: `var(${s.token})` }}
                />
                <p className="text-xs font-extrabold leading-tight">{s.name}</p>
                <p className="text-[10px] font-mono text-[var(--text-muted)] truncate">{s.token}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Unit Banner */}
        <section className="space-y-3">
          <h2 className="font-display text-lg font-extrabold">2. Cabecera de unidad (Cerámica + Botánica)</h2>
          <div className="relative overflow-hidden rounded-[22px] bg-[var(--trail-progress)] text-white px-6 py-5 border-b-[4px] border-[var(--trail-progress-depth)] flex items-center justify-between gap-4">
            <UnitBannerLeaves />
            <div className="relative z-10">
              <p className="text-xs font-extrabold uppercase tracking-wider opacity-85">Unidad 1</p>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold">Pensar en pasos y guardar datos</h3>
            </div>
            <button
              type="button"
              className="relative z-10 inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[14px] bg-[#FAF5EC] text-[#1E2220] font-extrabold text-sm border-b-[3px] border-[#D7CCB8]"
            >
              <BookOpen className="w-4 h-4" />
              <span>Guía</span>
            </button>
          </div>
        </section>

        {/* 3. Path Nodes & Ceramic Assets */}
        <section className="space-y-4">
          <h2 className="font-display text-lg font-extrabold">3. Estados de nodos y assets cerámicos</h2>
          <div className="rounded-[24px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 flex flex-wrap items-center justify-around gap-8">
            {/* Completed ceramic stamp */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-[62px] h-[62px] rounded-full bg-[var(--bg-surface-elevated)] border-2 border-[var(--trail-progress)] border-b-[5px] border-b-[var(--trail-progress-depth)] flex items-center justify-center text-[var(--trail-progress)]">
                <Check className="w-7 h-7 stroke-[2.8]" />
              </div>
              <span className="text-xs font-bold text-[var(--text-secondary)]">Completado</span>
            </div>

            {/* Active terracotta ceramic tile */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-[74px] h-[68px] rounded-[20px] bg-[var(--action-primary)] border-b-[5px] border-[var(--action-primary-depth)] flex items-center justify-center text-[var(--action-primary-text)]">
                <Code2 className="w-8 h-8 stroke-[2.4]" />
              </div>
              <span className="text-xs font-extrabold text-[var(--text-primary)]">Lección actual</span>
            </div>

            {/* Locked clay */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-[54px] h-[54px] rounded-full bg-[var(--trail-empty)] border-b-[4px] border-[var(--trail-empty-depth)] flex items-center justify-center text-[var(--text-muted)]">
                <Lock className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-[var(--text-secondary)]">Bloqueado</span>
            </div>

            {/* Muda de piel ring */}
            <div className="flex flex-col items-center gap-2">
              <MudaDePielRing state="ready" size={66} />
              <span className="text-xs font-bold text-[var(--text-secondary)]">Muda de piel</span>
            </div>

            {/* Chest seal */}
            <div className="flex flex-col items-center gap-2">
              <CeramicChestSeal state="ready" size={64} />
              <span className="text-xs font-bold text-[var(--text-secondary)]">Cofre</span>
            </div>

            {/* Course goal trophy */}
            <div className="flex flex-col items-center gap-2">
              <CourseGoalTrophy completed size={68} />
              <span className="text-xs font-bold text-[var(--text-secondary)]">Meta del curso</span>
            </div>

            {/* Botanical sprig */}
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-2">
                <BotanicalSprig side="left" bloomed />
                <BotanicalSprig side="right" bloomed />
              </div>
              <span className="text-xs font-bold text-[var(--text-secondary)]">Brotes botánicos</span>
            </div>
          </div>
        </section>

        {/* 4. Buttons, Metrics & Progress */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-[24px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-4">
            <h2 className="font-display text-lg font-extrabold">4. Botones y métricas</h2>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary">Comprobar</Button>
              <Button variant="secondary">Guía</Button>
              <Button variant="primary" disabled>Deshabilitado</Button>
            </div>
            <div className="flex items-center gap-5 pt-2 text-sm font-extrabold">
              <span className="inline-flex items-center gap-1.5 text-[var(--color-streak)]">
                <Flame className="w-5 h-5 fill-current" /> 5
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--color-gems)]">
                <Gem className="w-5 h-5" /> 120
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--color-hearts)]">
                <Heart className="w-5 h-5 fill-current" /> 5
              </span>
            </div>
            <ProgressBar value={68} label="Meta diaria" heightClass="h-3.5" colorVar="var(--trail-progress)" />
          </div>

          <div className="rounded-[24px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 flex flex-col items-center gap-4">
            <h2 className="font-display text-lg font-extrabold self-start">5. Byte (sprites intactos)</h2>
            <Mascot mood={byteMood} size={128} />
            <div className="flex flex-wrap justify-center gap-2">
              {(['happy', 'celebrating', 'thinking', 'error', 'sleeping'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setByteMood(m)}
                  className={[
                    'px-3 py-1.5 min-h-[36px] rounded-[12px] text-xs font-extrabold cursor-pointer transition-colors',
                    byteMood === m
                      ? 'bg-[var(--trail-progress)] text-[var(--brand-primary-text)]'
                      : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)]',
                  ].join(' ')}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
