import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import {
  Award,
  Bell,
  Crown,
  Download,
  Flag,
  Flame,
  Heart,
  LogOut,
  Moon,
  Music,
  Smartphone,
  Snowflake,
  Sun,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { entitlements } from '@/core/entitlements';
import {
  exportProgressJson,
  importProgressJson,
  wipeAllLocalData,
} from '@/core/storage/backupService';
import { useProfileStore } from '@/core/store/useProfileStore';
import {
  STREAK_FREEZE_COST_GEMS,
  useProgressStore,
} from '@/core/store/useProgressStore';
import { downloadReportsJsonFile, useReportStore } from '@/core/store/useReportStore';
import { useSettingsStore, type ThemeMode } from '@/core/store/useSettingsStore';
import { Button } from '@/shared/components/Button';
import { Card } from '@/shared/components/Card';
import { Mascot } from '@/shared/components/Mascot';
import { Modal } from '@/shared/components/Modal';
import { useToastStore } from '@/shared/components/useToastStore';
import { scheduleDailyReminder } from '@/shared/notifications/localNotifications';
import { StreakCalendar } from './StreakCalendar';

const GOAL_PRESETS = [20, 50, 100, 150];

function formatCountdown(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function ProfileView() {
  const xp = useProgressStore((s) => s.xp);
  const gems = useProgressStore((s) => s.gems);
  const streakDays = useProgressStore((s) => s.streakDays);
  const streakFreezes = useProgressStore((s) => s.streakFreezes);
  const activeDaysHistory = useProgressStore((s) => s.activeDaysHistory);
  const frozenDaysHistory = useProgressStore((s) => s.frozenDaysHistory);
  const hearts = useProgressStore((s) => s.hearts);
  const maxHearts = useProgressStore((s) => s.maxHearts);
  const completedLessons = useProgressStore((s) => s.completedLessons);
  const buyStreakFreeze = useProgressStore((s) => s.buyStreakFreeze);
  const syncHeartRegeneration = useProgressStore((s) => s.syncHeartRegeneration);

  const profiles = useProfileStore((s) => s.profiles);
  const activeProfileId = useProfileStore((s) => s.activeProfileId);
  const signOut = useProfileStore((s) => s.signOut);
  const activeProfile = profiles.find((p) => p.id === activeProfileId);

  const theme = useSettingsStore((s) => s.theme);
  const setTheme = useSettingsStore((s) => s.setTheme);
  const soundEnabled = useSettingsStore((s) => s.soundEnabled);
  const setSoundEnabled = useSettingsStore((s) => s.setSoundEnabled);
  const musicEnabled = useSettingsStore((s) => s.musicEnabled);
  const setMusicEnabled = useSettingsStore((s) => s.setMusicEnabled);
  const hapticsEnabled = useSettingsStore((s) => s.hapticsEnabled);
  const setHapticsEnabled = useSettingsStore((s) => s.setHapticsEnabled);
  const heartsEnabled = useSettingsStore((s) => s.heartsEnabled);
  const setHeartsEnabled = useSettingsStore((s) => s.setHeartsEnabled);
  const dailyGoalXp = useSettingsStore((s) => s.dailyGoalXp);
  const setDailyGoalXp = useSettingsStore((s) => s.setDailyGoalXp);
  const reminderEnabled = useSettingsStore((s) => s.reminderEnabled);
  const reminderHour = useSettingsStore((s) => s.reminderHour);
  const reminderMinute = useSettingsStore((s) => s.reminderMinute);
  const setReminder = useSettingsStore((s) => s.setReminder);

  const pushToast = useToastStore((s) => s.push);
  const savedReportsCount = useReportStore((s) => s.reports.length);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [showWipeModal, setShowWipeModal] = useState(false);
  const [nextHeartSec, setNextHeartSec] = useState<number | null>(null);

  useEffect(() => {
    const update = () => {
      const { nextHeartInSeconds } = syncHeartRegeneration();
      setNextHeartSec(nextHeartInSeconds);
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [syncHeartRegeneration, hearts]);

  const completedEntries = Object.values(completedLessons);
  const completedCount = completedEntries.length;
  const crownsCount = completedEntries.filter((r) => r.masteryLevel === 2).length;
  const planState = entitlements.getState();

  const handleToggleReminder = async (enabled: boolean) => {
    setReminder(enabled);
    const res = await scheduleDailyReminder(enabled, reminderHour, reminderMinute);
    if (enabled) {
      pushToast(
        res.platform === 'native'
          ? `Recordatorio diario programado a las ${String(reminderHour).padStart(2, '0')}:${String(reminderMinute).padStart(2, '0')}.`
          : 'Preferencia de recordatorio guardada (se activará al empaquetar en móvil).',
        'success'
      );
    } else {
      pushToast('Recordatorio diario desactivado.', 'info');
    }
  };

  const handleReminderTimeChange = async (value: string) => {
    const [hStr, mStr] = value.split(':');
    const h = Number(hStr);
    const m = Number(mStr);
    if (Number.isNaN(h) || Number.isNaN(m)) return;
    setReminder(reminderEnabled, h, m);
    if (reminderEnabled) {
      await scheduleDailyReminder(true, h, m);
    }
  };

  const handleExport = () => {
    const json = exportProgressJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `progreso-respaldo-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast('Respaldo JSON descargado correctamente.', 'success');
  };

  const handleImportFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const result = importProgressJson(text);
    if (result.ok) {
      pushToast('Progreso importado correctamente.', 'success');
    } else {
      pushToast(result.error, 'error');
    }
    e.target.value = '';
  };

  const handleBuyFreeze = () => {
    const ok = buyStreakFreeze();
    if (ok) {
      pushToast('Protector de racha añadido (+1).', 'success');
    } else if (streakFreezes >= 3) {
      pushToast('Ya tienes el máximo de 3 protectores de racha.', 'info');
    } else {
      pushToast(`Necesitas ${STREAK_FREEZE_COST_GEMS} gemas para obtener un protector.`, 'warning');
    }
  };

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
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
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
        <Card className="p-4 text-center">
          <Crown className="w-5 h-5 mx-auto text-[var(--accent-xp)] mb-1" aria-hidden="true" />
          <p className="text-xl font-extrabold">{crownsCount}</p>
          <p className="text-xs font-bold text-[var(--text-muted)]">Coronas</p>
        </Card>
      </div>

      {/* Streak Calendar */}
      <StreakCalendar activeDays={activeDaysHistory} frozenDays={frozenDaysHistory} />

      {/* Streak Freeze Card */}
      <Card className="p-4 sm:p-5 flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-[var(--radius-md)] bg-[var(--accent-gems-soft)] text-[var(--accent-gems)] flex items-center justify-center shrink-0">
            <Snowflake className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-extrabold">
              Congelar racha ({streakFreezes}/3 disponibles)
            </p>
            <p className="text-xs text-[var(--text-secondary)]">
              Protege tu racha automáticamente si un día no puedes estudiar.
            </p>
          </div>
        </div>
        <Button
          variant="secondary"
          size="sm"
          disabled={streakFreezes >= 3 || gems < STREAK_FREEZE_COST_GEMS}
          onClick={handleBuyFreeze}
        >
          Obtener ({STREAK_FREEZE_COST_GEMS} gemas)
        </Button>
      </Card>

      {/* Preferences */}
      <Card className="p-5 space-y-5">
        <h2 className="text-base font-extrabold">Ajustes</h2>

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
            icon={Music}
            label="Música ambiental suave"
            description="Fondo instrumental relajante (opcional, desactivada por defecto)."
            checked={musicEnabled}
            onChange={setMusicEnabled}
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
            description={
              hearts < maxHearts && nextHeartSec !== null
                ? `${hearts}/${maxHearts} corazones · próximo en ${formatCountdown(nextHeartSec)}`
                : 'Activa o desactiva el contador de corazones al estudiar.'
            }
            checked={heartsEnabled}
            onChange={setHeartsEnabled}
          />
          <div className="py-3.5 space-y-3">
            <ToggleRow
              icon={Bell}
              label="Recordatorio diario"
              description="Recibe una notificación local para mantener tu racha."
              checked={reminderEnabled}
              onChange={(val) => {
                void handleToggleReminder(val);
              }}
              noPadding
            />
            {reminderEnabled && (
              <div className="pl-8 flex items-center gap-3">
                <label htmlFor="reminder-time" className="text-xs font-bold text-[var(--text-secondary)]">
                  Hora del recordatorio:
                </label>
                <input
                  id="reminder-time"
                  type="time"
                  value={`${String(reminderHour).padStart(2, '0')}:${String(reminderMinute).padStart(2, '0')}`}
                  onChange={(e) => {
                    void handleReminderTimeChange(e.target.value);
                  }}
                  className="px-3 py-1.5 rounded-[var(--radius-sm)] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] text-xs font-extrabold"
                />
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Data Backup & Reset */}
      <Card className="p-5 space-y-4">
        <div>
          <h2 className="text-base font-extrabold">Tus datos locales</h2>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            Exporta un respaldo en JSON para mover tu progreso a otro dispositivo o restáuralo cuando quieras.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Button variant="secondary" size="sm" onClick={handleExport}>
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Exportar JSON</span>
          </Button>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>Importar JSON</span>
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={(e) => {
              void handleImportFile(e);
            }}
            className="hidden"
            aria-label="Importar archivo de progreso JSON"
          />

          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              downloadReportsJsonFile();
              pushToast('Reportes exportados en formato JSON.', 'success');
            }}
          >
            <Flag className="w-4 h-4" aria-hidden="true" />
            <span>Exportar reportes ({savedReportsCount})</span>
          </Button>

          <Button
            variant="danger"
            size="sm"
            onClick={() => setShowWipeModal(true)}
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
            <span>Borrar datos</span>
          </Button>
        </div>
      </Card>

      <Card className="p-4 flex items-center justify-between text-xs">
        <span className="font-bold text-[var(--text-secondary)]">Acceso actual</span>
        <span className="px-2.5 py-1 rounded-full bg-[var(--semantic-success-soft)] text-[var(--semantic-success)] font-extrabold uppercase">
          {planState.plan === 'vip' ? 'Todo desbloqueado' : 'Estándar'}
        </span>
      </Card>

      {/* Wipe Confirmation Modal */}
      <Modal
        open={showWipeModal}
        onClose={() => setShowWipeModal(false)}
        title="¿Borrar todos los datos locales?"
      >
        <div className="space-y-4">
          <p className="text-sm text-[var(--text-secondary)]">
            Esta acción eliminará tu perfil, rachas, XP, logros y ajustes en este dispositivo. Puedes exportar tu respaldo JSON antes si deseas conservarlos.
          </p>
          <div className="flex gap-3">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => setShowWipeModal(false)}
            >
              Cancelar
            </Button>
            <Button
              variant="danger"
              className="flex-1"
              onClick={() => {
                wipeAllLocalData();
                setShowWipeModal(false);
                pushToast('Todos los datos locales fueron borrados.', 'info');
              }}
            >
              Sí, borrar todo
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function ToggleRow({
  icon: Icon,
  label,
  description,
  checked,
  onChange,
  noPadding = false,
}: {
  icon: typeof Volume2;
  label: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  noPadding?: boolean;
}) {
  return (
    <div className={`${noPadding ? '' : 'py-3.5'} flex items-center justify-between gap-4`}>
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
