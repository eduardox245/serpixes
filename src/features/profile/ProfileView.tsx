import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import {
  Award,
  Bell,
  Cloud,
  CloudOff,
  Crown,
  Download,
  Flag,
  Flame,
  Heart,
  LogOut,
  Moon,
  Music,
  ShieldCheck,
  Smartphone,
  Snowflake,
  Sun,
  Trash2,
  Upload,
  User,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { useAuthStore } from '@/core/store/useAuthStore';
import {
  isEntitlementProActive,
  useEntitlementStore,
} from '@/core/store/useEntitlementStore';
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
import {
  useSettingsStore,
  type BytePresenceMode,
  type ThemeMode,
} from '@/core/store/useSettingsStore';
import { Button } from '@/shared/components/Button';
import { Card } from '@/shared/components/Card';
import { Mascot } from '@/shared/components/Mascot';
import { Modal } from '@/shared/components/Modal';
import { useToastStore } from '@/shared/components/useToastStore';
import { scheduleDailyReminder } from '@/shared/notifications/localNotifications';
import { DeleteAccountModal } from '@/features/auth/DeleteAccountModal';
import { SaveProgressScreen } from '@/features/auth/SaveProgressScreen';
import { ProDevPanel } from '@/features/pro/ProDevPanel';
import { ProPaywallModal } from '@/features/pro/ProPaywallModal';
import { SyncStatusBadge } from '@/features/sync/SyncStatusBadge';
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
  const soundVolume = useSettingsStore((s) => s.soundVolume);
  const setSoundVolume = useSettingsStore((s) => s.setSoundVolume);
  const byteSoundEnabled = useSettingsStore((s) => s.byteSoundEnabled);
  const setByteSoundEnabled = useSettingsStore((s) => s.setByteSoundEnabled);
  const bytePresence = useSettingsStore((s) => s.bytePresence);
  const setBytePresence = useSettingsStore((s) => s.setBytePresence);
  const musicEnabled = useSettingsStore((s) => s.musicEnabled);
  const setMusicEnabled = useSettingsStore((s) => s.setMusicEnabled);
  const hapticsEnabled = useSettingsStore((s) => s.hapticsEnabled);
  const setHapticsEnabled = useSettingsStore((s) => s.setHapticsEnabled);
  const heartsEnabled = useSettingsStore((s) => s.heartsEnabled);
  const setHeartsEnabled = useSettingsStore((s) => s.setHeartsEnabled);
  const reducedMotion = useSettingsStore((s) => s.reducedMotion);
  const setReducedMotion = useSettingsStore((s) => s.setReducedMotion);
  const dailyGoalXp = useSettingsStore((s) => s.dailyGoalXp);
  const setDailyGoalXp = useSettingsStore((s) => s.setDailyGoalXp);
  const reminderEnabled = useSettingsStore((s) => s.reminderEnabled);
  const reminderHour = useSettingsStore((s) => s.reminderHour);
  const reminderMinute = useSettingsStore((s) => s.reminderMinute);
  const setReminder = useSettingsStore((s) => s.setReminder);

  const pushToast = useToastStore((s) => s.push);
  const authUser = useAuthStore((s) => s.user);
  const authSignOut = useAuthStore((s) => s.signOut);
  const savedReportsCount = useReportStore((s) => s.reports.length);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [showWipeModal, setShowWipeModal] = useState(false);
  const [showDeleteAccountModal, setShowDeleteAccountModal] = useState(false);
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [showSignOutGoogleModal, setShowSignOutGoogleModal] = useState(false);
  const [showProModal, setShowProModal] = useState(false);
  const entitlementSnap = useEntitlementStore();
  const isProActive = isEntitlementProActive(entitlementSnap);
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
      {/* Hero Banner de Estudiante de Programación */}
      <div className="relative overflow-hidden rounded-[24px] bg-[#102924] text-[#EEFCF7] border-2 border-[#1E4A40] border-b-[6px] border-b-[#081A16] p-5 sm:p-6 shadow-[var(--shadow-md)]">
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-10"
          viewBox="0 0 600 180"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="540" cy="30" r="70" fill="#3DDC97" />
          <circle cx="480" cy="170" r="55" fill="#FF8A24" />
          <text x="410" y="74" fill="#3DDC97" fontSize="34" fontWeight="800" fontFamily="monospace">
            {'{ }'}
          </text>
          <text x="500" y="128" fill="#FFC93C" fontSize="26" fontWeight="800" fontFamily="monospace">
            {'/>'}
          </text>
        </svg>

        <div className="relative z-10 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4 min-w-0">
            <div className="relative shrink-0">
              {authUser?.photoURL ? (
                <div className="w-16 h-16 rounded-2xl p-1 bg-gradient-to-br from-[#3DDC97] via-[#FF8A24] to-[#7C63FF]">
                  <img
                    src={authUser.photoURL}
                    alt={authUser.displayName ?? 'Foto de perfil'}
                    className="w-full h-full rounded-[12px] object-cover bg-[#102924]"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ) : (
                <div className="w-16 h-16 rounded-2xl bg-[#183C34] border-2 border-[#3DDC97]/50 flex items-center justify-center">
                  <Mascot mood="happy" size={56} />
                </div>
              )}
              <span
                className={`absolute -bottom-1.5 -right-1.5 px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase border-2 border-[#102924] ${
                  isProActive ? 'bg-[#FFC93C] text-[#2A1B00]' : 'bg-[#3DDC97] text-[#062419]'
                }`}
              >
                {isProActive ? 'Pro' : `Nv. ${Math.max(1, Math.floor(xp / 150) + 1)}`}
              </span>
            </div>

            <div className="min-w-0 space-y-1">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white truncate">
                {authUser?.displayName || activeProfile?.name || 'Tu perfil'}
              </h1>
              <p className="text-xs font-semibold text-[#98D4C2] truncate">
                {authUser?.email || 'Perfil local guardado en este dispositivo (offline-first)'}
              </p>
              <div className="flex items-center gap-2 pt-0.5 flex-wrap">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#3DDC97]/20 border border-[#3DDC97]/40 text-[#3DDC97] text-[11px] font-extrabold">
                  <Zap className="w-3 h-3" aria-hidden="true" />
                  <span>Nivel {Math.max(1, Math.floor(xp / 150) + 1)} · Programador en camino</span>
                </span>
                {authUser && <SyncStatusBadge interactive />}
              </div>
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
        </div>
      </div>

      {/* Tarjeta de Cuenta de Google (marco ilustrado + insignia de plan + sincronización) */}
      <Card
        variant="elevated"
        className="p-4 sm:p-5 border-2 border-[var(--brand-primary)]/30 bg-[var(--bg-surface-elevated)]"
      >
        {authUser ? (
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="relative shrink-0">
                <div className="w-14 h-14 rounded-2xl p-0.5 bg-gradient-to-br from-[var(--brand-primary)] via-[var(--brand-secondary)] to-[var(--action-primary)]">
                  {authUser.photoURL ? (
                    <img
                      src={authUser.photoURL}
                      alt={authUser.displayName ?? 'Foto de perfil'}
                      className="w-full h-full rounded-[14px] object-cover bg-[var(--bg-surface)]"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-full h-full rounded-[14px] bg-[var(--bg-surface)] flex items-center justify-center text-[var(--brand-primary)]">
                      <User className="w-6 h-6" aria-hidden="true" />
                    </div>
                  )}
                </div>
                <span
                  className={`absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase border-2 border-[var(--bg-surface-elevated)] ${
                    isProActive
                      ? 'bg-[#FFC93C] text-[#2A1B00]'
                      : 'bg-[var(--brand-secondary)] text-white'
                  }`}
                  title="Plan actual"
                >
                  {isProActive ? 'Pro' : 'Free'}
                </span>
              </div>

              <div className="min-w-0">
                <p className="text-base font-extrabold text-[var(--text-primary)] truncate">
                  {authUser.displayName || activeProfile?.name || 'Tu cuenta'}
                </p>
                {authUser.email && (
                  <p className="text-xs text-[var(--text-secondary)] truncate">
                    {authUser.email}
                  </p>
                )}
                <div className="mt-1.5">
                  <SyncStatusBadge interactive />
                </div>
              </div>
            </div>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShowSignOutGoogleModal(true)}
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Cerrar sesión</span>
            </Button>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] flex items-center justify-center shrink-0">
                <CloudOff className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-sm font-extrabold text-[var(--text-primary)]">
                    Guarda tu progreso en la nube
                  </p>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-[var(--bg-surface-muted)] text-[var(--text-secondary)]">
                    Solo local · Free
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                  Conecta tu cuenta de Google cuando quieras para no perder tus rachas al cambiar de dispositivo.
                </p>
              </div>
            </div>

            <Button
              variant="primary"
              size="sm"
              onClick={() => setShowGoogleModal(true)}
            >
              <Cloud className="w-4 h-4" aria-hidden="true" />
              <span>Conectar Google</span>
            </Button>
          </div>
        )}
      </Card>

      {/* Modal para conectar cuenta de Google desde Perfil */}
      <Modal
        open={showGoogleModal}
        onClose={() => setShowGoogleModal(false)}
        title="Cuenta de Google"
      >
        <SaveProgressScreen
          compact
          secondaryLabel="Ahora no"
          onSkip={() => setShowGoogleModal(false)}
          onSuccess={() => setShowGoogleModal(false)}
        />
      </Modal>

      {/* Confirmación de cierre de sesión de Google (conserva progreso local) */}
      <Modal
        open={showSignOutGoogleModal}
        onClose={() => setShowSignOutGoogleModal(false)}
        title="¿Cerrar sesión de Google?"
      >
        <div className="space-y-4">
          <p className="text-sm text-[var(--text-secondary)]">
            Tu progreso local en este dispositivo se conservará intacto y podrás seguir estudiando sin cuenta.
          </p>
          <div className="flex items-center justify-end gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShowSignOutGoogleModal(false)}
            >
              Cancelar
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={async () => {
                await authSignOut();
                setShowSignOutGoogleModal(false);
                pushToast(
                  'Sesión de Google cerrada. Tu progreso local sigue guardado aquí.',
                  'info'
                );
              }}
            >
              Sí, cerrar sesión
            </Button>
          </div>
        </div>
      </Modal>

      {/* Key Metrics — 4 vibrant color-coded 3D stat tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-[20px] bg-[#19B57D] text-white border-b-[5px] border-[#0E7D55] p-4 text-center shadow-[var(--shadow-sm)]">
          <Zap className="w-6 h-6 mx-auto mb-1 text-[#FFF3D6]" aria-hidden="true" />
          <p className="font-display text-2xl font-extrabold">{xp}</p>
          <p className="text-xs font-extrabold opacity-90">XP total</p>
        </div>
        <div className="rounded-[20px] bg-[#FF8A24] text-[#2B1400] border-b-[5px] border-[#C75A00] p-4 text-center shadow-[var(--shadow-sm)]">
          <Flame className="w-6 h-6 mx-auto mb-1 fill-current" aria-hidden="true" />
          <p className="font-display text-2xl font-extrabold">{streakDays}</p>
          <p className="text-xs font-extrabold opacity-85">Días de racha</p>
        </div>
        <div className="rounded-[20px] bg-[#7C63FF] text-white border-b-[5px] border-[#5036C7] p-4 text-center shadow-[var(--shadow-sm)]">
          <Award className="w-6 h-6 mx-auto mb-1 text-[#FFC93C]" aria-hidden="true" />
          <p className="font-display text-2xl font-extrabold">{completedCount}</p>
          <p className="text-xs font-extrabold opacity-90">Lecciones</p>
        </div>
        <div className="rounded-[20px] bg-[#FFC93C] text-[#2A1B00] border-b-[5px] border-[#C48200] p-4 text-center shadow-[var(--shadow-sm)]">
          <Crown className="w-6 h-6 mx-auto mb-1" aria-hidden="true" />
          <p className="font-display text-2xl font-extrabold">{crownsCount}</p>
          <p className="text-xs font-extrabold opacity-85">Coronas</p>
        </div>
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
      <Card variant="elevated" className="p-5 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold">Ajustes</h2>
          <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-[var(--brand-secondary-soft)] text-[var(--brand-secondary)]">
            Personalización
          </span>
        </div>

        {/* 1. Theme visual swatch cards */}
        <div className="space-y-2.5">
          <p className="text-sm font-extrabold">Apariencia</p>
          <div className="grid grid-cols-3 gap-2.5">
            {(
              [
                {
                  id: 'light',
                  label: 'Claro',
                  icon: Sun,
                  bg: '#EAF0FF',
                  card: '#FFFFFF',
                  accent: '#F27A0E',
                },
                {
                  id: 'dark',
                  label: 'Oscuro',
                  icon: Moon,
                  bg: '#12152A',
                  card: '#1D2140',
                  accent: '#FF8A24',
                },
                {
                  id: 'system',
                  label: 'Sistema',
                  icon: Smartphone,
                  bg: '#6A4FE8',
                  card: '#F8FAFF',
                  accent: '#3D8BFF',
                },
              ] as {
                id: ThemeMode;
                label: string;
                icon: typeof Sun;
                bg: string;
                card: string;
                accent: string;
              }[]
            ).map((opt) => {
              const Icon = opt.icon;
              const active = theme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTheme(opt.id)}
                  aria-pressed={active}
                  className={[
                    'flex flex-col items-center gap-2 p-3 rounded-[var(--radius-md)] border-2 text-xs font-extrabold cursor-pointer transition-all min-h-[48px]',
                    active
                      ? 'bg-[var(--brand-primary-soft)] border-[var(--brand-primary)] border-b-4 border-b-[var(--brand-primary-depth)] text-[var(--brand-primary)]'
                      : 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  <span
                    className="w-full h-7 rounded-[10px] border border-black/10 flex items-center justify-between px-2"
                    style={{ backgroundColor: opt.bg }}
                    aria-hidden="true"
                  >
                    <span
                      className="w-5 h-3 rounded-sm"
                      style={{ backgroundColor: opt.card }}
                    />
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: opt.accent }}
                    />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{opt.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Daily goal tactile preset chips */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-extrabold">Meta diaria</p>
            <span className="text-xs font-bold text-[var(--text-secondary)]">
              {dailyGoalXp} XP al día
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {GOAL_PRESETS.map((goal) => {
              const active = dailyGoalXp === goal;
              return (
                <button
                  key={goal}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setDailyGoalXp(goal);
                    pushToast(`Meta diaria actualizada a ${goal} XP.`, 'success');
                  }}
                  className={[
                    'py-2.5 min-h-[48px] rounded-[var(--radius-sm)] border-2 text-xs font-extrabold cursor-pointer transition-all',
                    active
                      ? 'bg-[var(--brand-secondary)] text-[var(--brand-secondary-text)] border-[var(--brand-secondary)] border-b-4 border-b-[var(--brand-secondary-depth)]'
                      : 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {goal} XP
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Audio & Haptics interactive tiles (varied semantic colors, no monotonous switch list) */}
        <div className="space-y-2.5">
          <p className="text-sm font-extrabold">Sonido y tacto</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              role="switch"
              aria-checked={soundEnabled}
              aria-label="Efectos de sonido"
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={[
                'flex flex-col items-start justify-between gap-2 p-3.5 rounded-[var(--radius-md)] border-2 text-left cursor-pointer transition-all min-h-[84px]',
                soundEnabled
                  ? 'bg-[var(--brand-primary-soft)] border-[var(--brand-primary)] border-b-4 border-b-[var(--brand-primary-depth)]'
                  : 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)]',
              ].join(' ')}
            >
              <div className="w-full flex items-center justify-between">
                {soundEnabled ? (
                  <Volume2 className="w-5 h-5 text-[var(--brand-primary)]" aria-hidden="true" />
                ) : (
                  <VolumeX className="w-5 h-5 text-[var(--text-muted)]" aria-hidden="true" />
                )}
                <span
                  className={[
                    'text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full',
                    soundEnabled
                      ? 'bg-[var(--brand-primary)] text-[var(--brand-primary-text)]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-muted)]',
                  ].join(' ')}
                >
                  {soundEnabled ? 'Activo' : 'Off'}
                </span>
              </div>
              <span className="text-xs font-extrabold text-[var(--text-primary)]">
                Efectos de sonido
              </span>
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={musicEnabled}
              aria-label="Música ambiental suave"
              onClick={() => setMusicEnabled(!musicEnabled)}
              className={[
                'flex flex-col items-start justify-between gap-2 p-3.5 rounded-[var(--radius-md)] border-2 text-left cursor-pointer transition-all min-h-[84px]',
                musicEnabled
                  ? 'bg-[var(--brand-secondary-soft)] border-[var(--brand-secondary)] border-b-4 border-b-[var(--brand-secondary-depth)]'
                  : 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)]',
              ].join(' ')}
            >
              <div className="w-full flex items-center justify-between">
                <Music
                  className={`w-5 h-5 ${
                    musicEnabled ? 'text-[var(--brand-secondary)]' : 'text-[var(--text-muted)]'
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={[
                    'text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full',
                    musicEnabled
                      ? 'bg-[var(--brand-secondary)] text-[var(--brand-secondary-text)]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-muted)]',
                  ].join(' ')}
                >
                  {musicEnabled ? 'Activa' : 'Off'}
                </span>
              </div>
              <span className="text-xs font-extrabold text-[var(--text-primary)]">
                Música ambiental
              </span>
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={hapticsEnabled}
              aria-label="Vibración háptica"
              onClick={() => setHapticsEnabled(!hapticsEnabled)}
              className={[
                'flex flex-col items-start justify-between gap-2 p-3.5 rounded-[var(--radius-md)] border-2 text-left cursor-pointer transition-all min-h-[84px]',
                hapticsEnabled
                  ? 'bg-[var(--semantic-success-soft)] border-[var(--semantic-success)] border-b-4 border-b-[var(--semantic-success-depth)]'
                  : 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)]',
              ].join(' ')}
            >
              <div className="w-full flex items-center justify-between">
                <Smartphone
                  className={`w-5 h-5 ${
                    hapticsEnabled ? 'text-[var(--semantic-success)]' : 'text-[var(--text-muted)]'
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={[
                    'text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full',
                    hapticsEnabled
                      ? 'bg-[var(--semantic-success)] text-[var(--semantic-success-text)]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-muted)]',
                  ].join(' ')}
                >
                  {hapticsEnabled ? 'Activa' : 'Off'}
                </span>
              </div>
              <span className="text-xs font-extrabold text-[var(--text-primary)]">
                Vibración táctil
              </span>
            </button>
          </div>
          {soundEnabled && (
            <div className="flex items-center gap-3 pt-1 px-1">
              <label htmlFor="sound-volume" className="text-xs font-bold text-[var(--text-secondary)] shrink-0">
                Volumen ({Math.round(soundVolume * 100)}%)
              </label>
              <input
                id="sound-volume"
                type="range"
                min={0}
                max={100}
                value={Math.round(soundVolume * 100)}
                onChange={(e) => setSoundVolume(Number(e.target.value) / 100)}
                className="flex-1 accent-[var(--brand-primary)] cursor-pointer"
              />
            </div>
          )}
        </div>

        {/* 3b. Byte Companion Presence & Voice */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-extrabold">Compañero Byte</p>
            <button
              type="button"
              role="switch"
              aria-checked={byteSoundEnabled}
              aria-label="Sonidos de Byte"
              onClick={() => setByteSoundEnabled(!byteSoundEnabled)}
              className={[
                'px-3 py-1.5 min-h-[36px] rounded-[var(--radius-sm)] text-xs font-extrabold border-2 cursor-pointer transition-colors',
                byteSoundEnabled
                  ? 'bg-[var(--brand-secondary-soft)] border-[var(--brand-secondary)] text-[var(--brand-secondary)]'
                  : 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)] text-[var(--text-muted)]',
              ].join(' ')}
            >
              {byteSoundEnabled ? 'Sonidos de Byte: Sí' : 'Byte silenciada'}
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'full', label: 'Completa' },
                { id: 'discreet', label: 'Discreta' },
                { id: 'summary_only', label: 'Solo resúmenes' },
              ] as { id: BytePresenceMode; label: string }[]
            ).map((opt) => {
              const active = bytePresence === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setBytePresence(opt.id)}
                  className={[
                    'py-2.5 px-2 min-h-[44px] rounded-[var(--radius-sm)] border-2 text-xs font-extrabold cursor-pointer transition-all',
                    active
                      ? 'bg-[var(--brand-primary)] text-[var(--brand-primary-text)] border-[var(--brand-primary)] border-b-4 border-b-[var(--brand-primary-depth)]'
                      : 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)] text-[var(--text-secondary)]',
                  ].join(' ')}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3c. Reduced Motion Accessibility Toggle */}
        <div className="p-3.5 rounded-[var(--radius-md)] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-extrabold">Animaciones reducidas</p>
            <p className="text-xs text-[var(--text-secondary)]">
              Desactiva rebotes y movimientos continuos (además de respetar tu sistema).
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={reducedMotion}
            aria-label="Animaciones reducidas"
            onClick={() => setReducedMotion(!reducedMotion)}
            className={[
              'px-3.5 py-2 min-h-[44px] rounded-[var(--radius-sm)] text-xs font-extrabold border-2 transition-all cursor-pointer shrink-0',
              reducedMotion
                ? 'bg-[var(--brand-secondary)] text-[var(--brand-secondary-text)] border-[var(--brand-secondary)] border-b-4 border-b-[var(--brand-secondary-depth)]'
                : 'bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
            ].join(' ')}
          >
            {reducedMotion ? 'Activado' : 'Normal'}
          </button>
        </div>

        {/* 4. Study Mode (Hearts vs Relaxed segmented selector) */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-extrabold">Modo de estudio</p>
            {heartsEnabled && hearts < maxHearts && nextHeartSec !== null && (
              <span className="text-xs font-bold text-[var(--semantic-danger)]">
                {hearts}/{maxHearts} · próximo en {formatCountdown(nextHeartSec)}
              </span>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              aria-pressed={heartsEnabled}
              onClick={() => setHeartsEnabled(true)}
              className={[
                'flex items-center gap-2.5 p-3.5 rounded-[var(--radius-md)] border-2 text-left cursor-pointer transition-all min-h-[56px]',
                heartsEnabled
                  ? 'bg-[var(--semantic-danger-soft)] border-[var(--semantic-danger)] border-b-4 border-b-[var(--semantic-danger-depth)]'
                  : 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)]',
              ].join(' ')}
            >
              <Heart
                className={`w-5 h-5 shrink-0 ${
                  heartsEnabled
                    ? 'text-[var(--semantic-danger)] fill-current'
                    : 'text-[var(--text-muted)]'
                }`}
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-extrabold">Con 5 vidas</p>
                <p className="text-[11px] text-[var(--text-secondary)]">Modo reto</p>
              </div>
            </button>

            <button
              type="button"
              aria-pressed={!heartsEnabled}
              onClick={() => setHeartsEnabled(false)}
              className={[
                'flex items-center gap-2.5 p-3.5 rounded-[var(--radius-md)] border-2 text-left cursor-pointer transition-all min-h-[56px]',
                !heartsEnabled
                  ? 'bg-[var(--semantic-success-soft)] border-[var(--semantic-success)] border-b-4 border-b-[var(--semantic-success-depth)]'
                  : 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)]',
              ].join(' ')}
            >
              <ShieldCheck
                className={`w-5 h-5 shrink-0 ${
                  !heartsEnabled ? 'text-[var(--semantic-success)]' : 'text-[var(--text-muted)]'
                }`}
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-extrabold">Sin límite</p>
                <p className="text-[11px] text-[var(--text-secondary)]">A tu ritmo</p>
              </div>
            </button>
          </div>
        </div>

        {/* 5. Daily Reminder Card */}
        <div className="p-3.5 rounded-[var(--radius-md)] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Bell
                className={`w-5 h-5 shrink-0 ${
                  reminderEnabled ? 'text-[var(--accent-streak)]' : 'text-[var(--text-muted)]'
                }`}
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-extrabold">Recordatorio diario</p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Aviso suave para mantener tu racha.
                </p>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={reminderEnabled}
              aria-label="Recordatorio diario"
              onClick={() => {
                void handleToggleReminder(!reminderEnabled);
              }}
              className={[
                'px-3.5 py-2 min-h-[44px] rounded-[var(--radius-sm)] text-xs font-extrabold border-2 transition-all cursor-pointer',
                reminderEnabled
                  ? 'bg-[var(--accent-streak)] text-[var(--accent-streak-text)] border-[var(--accent-streak)] border-b-4 border-b-[var(--accent-streak-depth)]'
                  : 'bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
              ].join(' ')}
            >
              {reminderEnabled ? 'Activado' : 'Activar'}
            </button>
          </div>

          {reminderEnabled && (
            <div className="flex items-center justify-between gap-3 pt-2 border-t border-[var(--border-subtle)]">
              <label htmlFor="reminder-time" className="text-xs font-bold text-[var(--text-secondary)]">
                Hora del aviso:
              </label>
              <input
                id="reminder-time"
                type="time"
                value={`${String(reminderHour).padStart(2, '0')}:${String(reminderMinute).padStart(2, '0')}`}
                onChange={(e) => {
                  void handleReminderTimeChange(e.target.value);
                }}
                className="px-3 py-1.5 min-h-[44px] rounded-[var(--radius-sm)] bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-xs font-extrabold"
              />
            </div>
          )}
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
        </div>
      </Card>

      {/* Privacidad y enlaces legales */}
      <Card className="p-4 flex items-center justify-between gap-3 flex-wrap text-xs">
        <div className="flex items-center gap-2 text-[var(--text-secondary)] font-bold">
          <ShieldCheck className="w-4 h-4 text-[var(--semantic-success)]" aria-hidden="true" />
          <span>Privacidad y términos (sin anuncios ni rastreadores)</span>
        </div>
        <div className="flex items-center gap-3 font-extrabold text-[var(--brand-primary)]">
          <a
            href="./politica-de-privacidad.html"
            target="_blank"
            rel="noreferrer"
            className="underline hover:opacity-80"
          >
            Política de privacidad
          </a>
          <a
            href="./terminos.html"
            target="_blank"
            rel="noreferrer"
            className="underline hover:opacity-80"
          >
            Términos
          </a>
          <a
            href="./eliminar-cuenta.html"
            target="_blank"
            rel="noreferrer"
            className="underline hover:opacity-80"
          >
            Solicitud web de borrado
          </a>
        </div>
      </Card>

      {/* Zona de peligro diferenciada (nunca escondida) */}
      <Card className="p-5 space-y-3 border-2 border-[var(--semantic-danger)]/40 bg-[var(--semantic-danger-soft)]/35">
        <div>
          <h2 className="text-base font-extrabold text-[var(--semantic-danger)]">
            Zona de peligro
          </h2>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Acciones permanentes sobre tus datos locales o tu cuenta en la nube.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {authUser && (
            <Button
              variant="danger"
              size="sm"
              onClick={() => setShowDeleteAccountModal(true)}
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>Eliminar mi cuenta y mis datos</span>
            </Button>
          )}
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setShowWipeModal(true)}
          >
            <Trash2 className="w-4 h-4 text-[var(--semantic-danger)]" aria-hidden="true" />
            <span>Borrar solo datos locales</span>
          </Button>
        </div>
      </Card>

      <DeleteAccountModal
        open={showDeleteAccountModal}
        onClose={() => setShowDeleteAccountModal(false)}
      />

      {/* Tarjeta Serpixes Pro */}
      <Card
        variant="elevated"
        className={`p-5 flex items-center justify-between gap-4 flex-wrap border-2 ${
          isProActive
            ? 'bg-[#23154E] text-white border-[#FFC93C]'
            : 'bg-gradient-to-r from-[#23154E] to-[#3A227A] text-white border-[#FFC93C]/50'
        }`}
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-12 h-12 rounded-2xl bg-[#FFC93C] text-[#2A1B00] flex items-center justify-center shrink-0">
            <Crown className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-base font-extrabold">
              {isProActive ? 'Eres Serpixes Pro' : 'Descubre Serpixes Pro'}
            </p>
            <p className="text-xs text-[#D5D0FF]">
              {isProActive
                ? 'Vidas ilimitadas, certificados, repaso inteligente y Byte Pro activos.'
                : 'Vidas ilimitadas, certificados, repaso inteligente y trajes exclusivos de Byte.'}
            </p>
          </div>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => setShowProModal(true)}
        >
          <Crown className="w-4 h-4" aria-hidden="true" />
          <span>{isProActive ? 'Ver mi plan Pro' : 'Ver beneficios Pro'}</span>
        </Button>
      </Card>

      <ProDevPanel />

      <ProPaywallModal
        open={showProModal}
        onClose={() => setShowProModal(false)}
        context="profile"
      />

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
