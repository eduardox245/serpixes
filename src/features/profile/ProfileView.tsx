import {
  Award,
  Flame,
  Heart,
  LogOut,
  Moon,
  Smartphone,
  Sun,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { entitlements } from '@/core/entitlements';
import { useProfileStore } from '@/core/store/useProfileStore';
import { useProgressStore } from '@/core/store/useProgressStore';
import { useSettingsStore, type ThemeMode } from '@/core/store/useSettingsStore';
import { Button } from '@/shared/components/Button';
import { Card } from '@/shared/components/Card';
import { Mascot } from '@/shared/components/Mascot';
import { useToastStore } from '@/shared/components/useToastStore';

const GOAL_PRESETS = [20, 50, 100, 150];

export function ProfileView() {
  const xp = useProgressStore((s) => s.xp);
  const streakDays = useProgressStore((s) => s.streakDays);
  const completedCount = useProgressStore((s) => Object.keys(s.completedLessons).length);

  const profiles = useProfileStore((s) => s.profiles);
  const activeProfileId = useProfileStore((s) => s.activeProfileId);
  const signOut = useProfileStore((s) => s.signOut);
  const activeProfile = profiles.find((p) => p.id === activeProfileId);

  const theme = useSettingsStore((s) => s.theme);
  const setTheme = useSettingsStore((s) => s.setTheme);
  const soundEnabled = useSettingsStore((s) => s.soundEnabled);
  const setSoundEnabled = useSettingsStore((s) => s.setSoundEnabled);
  const hapticsEnabled = useSettingsStore((s) => s.hapticsEnabled);
  const setHapticsEnabled = useSettingsStore((s) => s.setHapticsEnabled);
  const heartsEnabled = useSettingsStore((s) => s.heartsEnabled);
  const setHeartsEnabled = useSettingsStore((s) => s.setHeartsEnabled);
  const dailyGoalXp = useSettingsStore((s) => s.dailyGoalXp);
  const setDailyGoalXp = useSettingsStore((s) => s.setDailyGoalXp);
  const pushToast = useToastStore((s) => s.push);

  const planState = entitlements.getState();

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-4">
          <Mascot mood="happy" size={64} />
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">
              {activeProfile ? activeProfile.name : 'Tu perfil'}
            </h1>
            <p className="text-sm text-[var(--text-secondary)]">
              Perfil local guardado en este dispositivo (offline-first).
            </p>
          </div>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            signOut();
            pushToast('Sesión local cerrada. Tus datos siguen guardados en este dispositivo.', 'info');
          }}
        >
          <LogOut className="w-4 h-4" aria-hidden="true" />
          <span>Cambiar perfil</span>
        </Button>
      </header>

      {/* Key Metrics */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="p-4 text-center">
          <Zap className="w-5 h-5 mx-auto text-[var(--brand-primary)] mb-1" aria-hidden="true" />
          <p className="text-xl font-extrabold">{xp}</p>
          <p className="text-xs font-bold text-[var(--text-muted)]">XP total</p>
        </Card>
        <Card className="p-4 text-center">
          <Flame className="w-5 h-5 mx-auto text-[var(--accent-streak)] mb-1" aria-hidden="true" />
          <p className="text-xl font-extrabold">{streakDays}</p>
          <p className="text-xs font-bold text-[var(--text-muted)]">Días de racha</p>
        </Card>
        <Card className="p-4 text-center">
          <Award className="w-5 h-5 mx-auto text-[var(--semantic-success)] mb-1" aria-hidden="true" />
          <p className="text-xl font-extrabold">{completedCount}</p>
          <p className="text-xs font-bold text-[var(--text-muted)]">Lecciones</p>
        </Card>
      </div>

      {/* Preferences */}
      <Card className="p-5 space-y-5">
        <h2 className="text-base font-extrabold">Preferencias</h2>

        <div className="space-y-2">
          <p className="text-sm font-bold">Apariencia</p>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'light', label: 'Claro', icon: Sun },
                { id: 'dark', label: 'Oscuro', icon: Moon },
                { id: 'system', label: 'Sistema', icon: Smartphone },
              ] as { id: ThemeMode; label: string; icon: typeof Sun }[]
            ).map((opt) => {
              const Icon = opt.icon;
              const active = theme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTheme(opt.id)}
                  className={[
                    'flex items-center justify-center gap-2 py-2.5 px-3 rounded-[var(--radius-md)] border text-xs font-extrabold cursor-pointer transition-colors',
                    active
                      ? 'bg-[var(--brand-primary-soft)] border-[var(--brand-primary)] text-[var(--brand-primary)]'
                      : 'bg-[var(--bg-surface-muted)] border-transparent text-[var(--text-secondary)]',
                  ].join(' ')}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-bold">Meta diaria (XP)</p>
          <div className="grid grid-cols-4 gap-2">
            {GOAL_PRESETS.map((goal) => (
              <button
                key={goal}
                type="button"
                onClick={() => {
                  setDailyGoalXp(goal);
                  pushToast(`Meta diaria actualizada a ${goal} XP.`, 'success');
                }}
                className={[
                  'py-2.5 rounded-[var(--radius-md)] border text-xs font-extrabold cursor-pointer transition-colors',
                  dailyGoalXp === goal
                    ? 'bg-[var(--brand-primary)] text-white border-[var(--brand-primary)]'
                    : 'bg-[var(--bg-surface-muted)] border-transparent text-[var(--text-secondary)]',
                ].join(' ')}
              >
                {goal} XP
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[var(--border-subtle)]">
          <ToggleRow
            icon={soundEnabled ? Volume2 : VolumeX}
            label="Efectos de sonido"
            description="Tonos suaves al responder y completar lecciones."
            checked={soundEnabled}
            onChange={setSoundEnabled}
          />
          <ToggleRow
            icon={Smartphone}
            label="Vibración háptica"
            description="Respuesta táctil sutil en dispositivos móviles."
            checked={hapticsEnabled}
            onChange={setHapticsEnabled}
          />
          <ToggleRow
            icon={Heart}
            label="Sistema de vidas"
            description="Activa o desactiva el contador de corazones al estudiar."
            checked={heartsEnabled}
            onChange={setHeartsEnabled}
          />
        </div>
      </Card>

      <Card className="p-4 flex items-center justify-between text-xs">
        <span className="font-bold text-[var(--text-secondary)]">Acceso actual</span>
        <span className="px-2.5 py-1 rounded-full bg-[var(--semantic-success-soft)] text-[var(--semantic-success)] font-extrabold uppercase">
          {planState.plan === 'vip' ? 'Todo desbloqueado' : 'Estándar'}
        </span>
      </Card>
    </div>
  );
}

function ToggleRow({
  icon: Icon,
  label,
  description,
  checked,
  onChange,
}: {
  icon: typeof Volume2;
  label: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="py-3.5 flex items-center justify-between gap-4">
      <div className="flex items-start gap-3">
        <Icon className="w-5 h-5 text-[var(--text-secondary)] mt-0.5 shrink-0" aria-hidden="true" />
        <div>
          <p className="text-sm font-bold">{label}</p>
          <p className="text-xs text-[var(--text-muted)]">{description}</p>
        </div>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={[
          'relative inline-flex h-7 w-12 min-h-[28px] shrink-0 items-center rounded-full transition-colors cursor-pointer',
          checked ? 'bg-[var(--brand-primary)]' : 'bg-[var(--border-strong)]',
        ].join(' ')}
      >
        <span
          className={[
            'inline-block h-5 w-5 rounded-full bg-white shadow transition-transform',
            checked ? 'translate-x-6' : 'translate-x-1',
          ].join(' ')}
        />
      </button>
    </div>
  );
}
