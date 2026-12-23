import { Suspense, lazy, useEffect, useRef, useState, type ChangeEvent, type ReactNode } from 'react';
import {
  Award,
  Bell,
  ChevronRight,
  Cloud,
  CloudOff,
  Crown,
  Download,
  FileText,
  Flag,
  Flame,
  Heart,
  LogOut,
  Moon,
  Music,
  Palette,
  ShieldCheck,
  Sliders,
  Smartphone,
  Snowflake,
  Sparkles,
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
import { AchievementBadge } from '@/features/achievements/AchievementBadge';
import { getAchievementById } from '@/features/achievements/achievementsCatalog';
import { DeleteAccountModal } from '@/features/auth/DeleteAccountModal';
import { SaveProgressScreen } from '@/features/auth/SaveProgressScreen';
import { SyncStatusBadge } from '@/features/sync/SyncStatusBadge';
import { Button } from '@/shared/components/Button';
import { Mascot } from '@/shared/components/Mascot';
import { Modal } from '@/shared/components/Modal';
import { useToastStore } from '@/shared/components/useToastStore';
import { scheduleDailyReminder } from '@/shared/notifications/localNotifications';
import { StreakCalendar } from './StreakCalendar';

const OpenSourceLicensesModal = lazy(() =>
  import('./OpenSourceLicensesModal').then((m) => ({
    default: m.OpenSourceLicensesModal,
  }))
);

const GOAL_PRESETS = [20, 50, 100, 150];

function formatCountdown(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

/** Unified Dirección K Toggle Switch (single consistent style everywhere) */
function UnifiedSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex items-center w-12 h-7 rounded-full border-2 border-[#1D1A26] dark:border-[#FAF6EE]/35 p-0.5 transition-colors cursor-pointer shrink-0 ${
        checked ? 'bg-[#1AA36B]' : 'bg-[#DDD4C3] dark:bg-[#352F47]'
      }`}
    >
      <span
        className={`block w-5 h-5 rounded-full bg-[#FFFDF6] border-2 border-[#1D1A26] transition-transform ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );
}

/** Unified Dirección K Settings Section Card */
function SettingsSection({
  icon,
  title,
  children,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border-2 border-[#1D1A26] dark:border-[#FAF6EE]/25 overflow-hidden bg-[#FFFDF6] dark:bg-[#221E2E]">
      <div className="bg-[#EFE5D0] dark:bg-[#2A2538] border-b-2 border-[#1D1A26] dark:border-[#FAF6EE]/20 px-4 py-2.5 flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#1D1A26] dark:text-[#FFFDF6]">
        {icon}
        <span>{title}</span>
      </div>
      <div className="p-4 space-y-4">{children}</div>
    </div>
  );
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
  const equippedCardId = useProgressStore((s) => s.equippedCardId);
  const equipProfileCard = useProgressStore((s) => s.equipProfileCard);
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
  const authAccessStatus = useAuthStore((s) => s.accessStatus);
  const authSignOut = useAuthStore((s) => s.signOut);
  const savedReportsCount = useReportStore((s) => s.reports.length);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [showWipeModal, setShowWipeModal] = useState(false);
  const [showDeleteAccountModal, setShowDeleteAccountModal] = useState(false);
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [showSignOutGoogleModal, setShowSignOutGoogleModal] = useState(false);
  const [showLicensesModal, setShowLicensesModal] = useState(false);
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
  const currentLevel = Math.max(1, Math.floor(xp / 150) + 1);
  const levelXp = xp % 150;
  const levelPct = Math.min(100, Math.round((levelXp / 150) * 100));
  const equippedCard = equippedCardId ? getAchievementById(equippedCardId) : undefined;
  const displayName = authUser?.displayName || activeProfile?.name || 'Tu perfil';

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

  const segBtn = (active: boolean) =>
    `min-h-[44px] px-3 py-2 rounded-xl text-xs font-black border-2 transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
      active
        ? 'bg-[#1D1A26] text-[#FFFDF6] border-[#1D1A26] dark:bg-[#F6CE6B] dark:text-[#1D1A26] dark:border-[#F6CE6B] shadow-[2px_2px_0_#FF6B57]'
        : 'bg-[#FAF4E6] dark:bg-[#2A2538] text-[#1D1A26] dark:text-[#DDD6EE] border-[#1D1A26]/30 dark:border-[#49425E]'
    }`;

  return (
    <div className="max-w-[880px] mx-auto px-4 py-6 pb-24 space-y-8">
      {/* =================================================================== */}
      {/* CARPETA 1: PASAPORTE DE ESTUDIO (DIRECCIÓN K)                        */}
      {/* =================================================================== */}
      <section className="relative mt-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-t-xl bg-[#FF9B8C] text-[#1D1A26] border-2 border-b-0 border-[#1D1A26] dark:border-[#FAF6EE]/30 text-xs font-black uppercase tracking-wider">
          <span>Pasaporte de Estudio</span>
          <span className="px-2 py-0.5 rounded bg-[#1D1A26] text-[#F6CE6B] text-[10px]">
            Nivel {currentLevel}
          </span>
        </div>

        <div className="rounded-b-2xl rounded-tr-2xl bg-[#FFFDF6] dark:bg-[#1B1824] border-2 border-[#1D1A26] dark:border-[#FAF6EE]/25 shadow-[5px_5px_0_#1D1A26] dark:shadow-[5px_5px_0_#0A0810] p-4 sm:p-6 space-y-5">
          {/* Cabecera del Pasaporte + Tarjeta Exclusiva de Byte si está equipada */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b-2 border-dashed border-[#C7B9A5] dark:border-[#3A344B]">
            <div className="flex items-center gap-4 min-w-0 flex-1">
              {equippedCard ? (
                <div
                  style={{
                    borderColor: equippedCard.colors.cHi,
                    background: `radial-gradient(circle at 50% 35%, ${equippedCard.colors.c1} 0%, ${equippedCard.colors.c2} 90%)`,
                    boxShadow: `0 6px 18px ${equippedCard.colors.glow}`,
                  }}
                  className="relative w-20 h-24 rounded-2xl border-[3px] overflow-hidden flex flex-col items-center justify-between pt-1 shrink-0"
                  title={`Tarjeta equipada: ${equippedCard.title}`}
                >
                  <AchievementBadge artwork={equippedCard.id} unlocked size={26} />
                  <Mascot mood="happy" size={50} />
                  <div className="w-full bg-[#120E1C] text-[8px] font-black text-center py-0.5 uppercase tracking-wider truncate px-1 text-[#FFFDF6]">
                    {equippedCard.shortTag}
                  </div>
                </div>
              ) : (
                <div className="relative shrink-0">
                  {authUser?.photoURL ? (
                    <img
                      src={authUser.photoURL}
                      alt={authUser.displayName ?? 'Foto de perfil'}
                      className="w-16 h-16 rounded-2xl object-cover border-[3px] border-[#FF6B57] shadow-[3px_3px_0_#1D1A26]"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-2xl bg-[#FAF4E6] dark:bg-[#252132] border-[3px] border-[#FF6B57] shadow-[3px_3px_0_#1D1A26] flex items-center justify-center">
                      <Mascot mood="happy" size={54} />
                    </div>
                  )}
                </div>
              )}

              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-xl sm:text-2xl font-black text-[#1D1A26] dark:text-[#FFFDF6] truncate">
                    {displayName}
                  </h1>
                  {equippedCard && (
                    <button
                      type="button"
                      onClick={() => equipProfileCard(null)}
                      className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-[#FAF4E6] dark:bg-[#2A2538] border border-[#1D1A26]/30 text-[#5A5268] dark:text-[#C4BDD3] cursor-pointer"
                      title="Quitar tarjeta equipada"
                    >
                      Quitar tarjeta
                    </button>
                  )}
                </div>
                <p className="text-xs font-semibold text-[#5A5268] dark:text-[#B9B2CA] truncate">
                  {authUser?.email || 'Perfil local en este dispositivo'}
                </p>

                {/* Barra de progreso hacia el siguiente nivel */}
                <div className="space-y-1 max-w-sm">
                  <div className="flex justify-between text-[11px] font-black text-[#1D1A26] dark:text-[#DDD6EE]">
                    <span>
                      {levelXp} / 150 XP para Nivel {currentLevel + 1}
                    </span>
                    <span className="text-[#11744F] dark:text-[#38E8A5]">{levelPct}%</span>
                  </div>
                  <div className="h-2.5 rounded-full border-2 border-[#1D1A26] dark:border-[#FAF6EE]/30 bg-[#FAF4E6] dark:bg-[#2A2538] overflow-hidden">
                    <div
                      className="h-full bg-[#1AA36B]"
                      style={{ width: `${levelPct}%` }}
                    />
                  </div>
                </div>

                {authUser && (
                  <div className="pt-0.5">
                    <SyncStatusBadge interactive />
                  </div>
                )}
              </div>
            </div>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                signOut();
                pushToast(
                  'Sesión local cerrada. Tus datos siguen guardados en este dispositivo.',
                  'info'
                );
              }}
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Cambiar perfil</span>
            </Button>
          </div>

          {/* 4 Chips de Estadísticas con color e icono propio */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl border-2 border-[#1D1A26] dark:border-[#FAF6EE]/20 bg-[#FEF3D4] dark:bg-[#2F2817] p-3 text-center">
              <div className="inline-flex items-center justify-center gap-1.5 text-xl font-black text-[#1D1A26] dark:text-[#FFE27A] tabular-nums">
                <Zap className="w-5 h-5 text-[#C27803] dark:text-[#FFD644] fill-current" aria-hidden="true" />
                <span>{xp}</span>
              </div>
              <p className="text-[10px] font-black uppercase tracking-wider text-[#5A5268] dark:text-[#CFC8DE] mt-0.5">
                XP Total
              </p>
            </div>
            <div className="rounded-xl border-2 border-[#1D1A26] dark:border-[#FAF6EE]/20 bg-[#FFEAE5] dark:bg-[#351F1C] p-3 text-center">
              <div className="inline-flex items-center justify-center gap-1.5 text-xl font-black text-[#1D1A26] dark:text-[#FF9B8C] tabular-nums">
                <Flame className="w-5 h-5 text-[#E5523A] fill-current" aria-hidden="true" />
                <span>{streakDays}</span>
              </div>
              <p className="text-[10px] font-black uppercase tracking-wider text-[#5A5268] dark:text-[#CFC8DE] mt-0.5">
                Racha (días)
              </p>
            </div>
            <div className="rounded-xl border-2 border-[#1D1A26] dark:border-[#FAF6EE]/20 bg-[#E6F7EE] dark:bg-[#172F26] p-3 text-center">
              <div className="inline-flex items-center justify-center gap-1.5 text-xl font-black text-[#1D1A26] dark:text-[#6EE7B7] tabular-nums">
                <Award className="w-5 h-5 text-[#11744F] dark:text-[#38E8A5]" aria-hidden="true" />
                <span>{completedCount}</span>
              </div>
              <p className="text-[10px] font-black uppercase tracking-wider text-[#5A5268] dark:text-[#CFC8DE] mt-0.5">
                Lecciones
              </p>
            </div>
            <div className="rounded-xl border-2 border-[#1D1A26] dark:border-[#FAF6EE]/20 bg-[#E5F0FF] dark:bg-[#17253B] p-3 text-center">
              <div className="inline-flex items-center justify-center gap-1.5 text-xl font-black text-[#1D1A26] dark:text-[#93C5FD] tabular-nums">
                <Crown className="w-5 h-5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                <span>{crownsCount}</span>
              </div>
              <p className="text-[10px] font-black uppercase tracking-wider text-[#5A5268] dark:text-[#CFC8DE] mt-0.5">
                Coronas
              </p>
            </div>
          </div>

          {/* Calendario de Racha Compacto + Protector */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-start">
            <div className="md:col-span-3">
              <StreakCalendar activeDays={activeDaysHistory} frozenDays={frozenDaysHistory} />
            </div>

            <div className="md:col-span-2 space-y-3">
              {/* Protector de Racha */}
              <div className="rounded-xl border-2 border-[#1D1A26] dark:border-[#FAF6EE]/25 bg-[#FAF4E6] dark:bg-[#221E2E] p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#DBEAFE] dark:bg-[#192B47] border-2 border-[#1D1A26] text-[#2563EB] dark:text-[#7DD3FC] flex items-center justify-center shrink-0">
                    <Snowflake className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-[#1D1A26] dark:text-[#FFFDF6]">
                      Congelar racha ({streakFreezes}/3)
                    </p>
                    <p className="text-[11px] font-semibold text-[#5A5268] dark:text-[#B4ACC9]">
                      Protege tu racha si un día no estudias.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={streakFreezes >= 3 || gems < STREAK_FREEZE_COST_GEMS}
                  onClick={handleBuyFreeze}
                  className="w-full min-h-[44px] rounded-xl border-2 border-[#1D1A26] bg-[#FFFDF6] dark:bg-[#2A2538] text-[#1D1A26] dark:text-[#FFFDF6] font-black text-xs uppercase tracking-wide shadow-[2px_2px_0_#1D1A26] disabled:opacity-45 cursor-pointer"
                >
                  Obtener ({STREAK_FREEZE_COST_GEMS} gemas · Tienes {gems})
                </button>
              </div>

              {/* Cuenta de Google */}
              <div className="rounded-xl border-2 border-[#1D1A26] dark:border-[#FAF6EE]/25 bg-[#FAF4E6] dark:bg-[#221E2E] p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E6F7EE] dark:bg-[#172F26] border-2 border-[#1D1A26] text-[#11744F] dark:text-[#38E8A5] flex items-center justify-center shrink-0">
                    {authUser ? <User className="w-5 h-5" /> : <CloudOff className="w-5 h-5" />}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-black text-[#1D1A26] dark:text-[#FFFDF6] truncate">
                      {authUser ? 'Google conectado' : 'Respaldo en la nube'}
                    </p>
                    <p className="text-[11px] font-semibold text-[#5A5268] dark:text-[#B4ACC9] truncate">
                      {authUser?.email || 'Sincroniza tus rachas cuando quieras.'}
                    </p>
                  </div>
                </div>
                {authAccessStatus === 'unauthorized' && (
                  <p className="text-[11px] font-bold text-[#E85A47]">
                    Cuenta sin invitación activa en la nube. Tu progreso local sigue seguro.
                  </p>
                )}
                {authUser ? (
                  <button
                    type="button"
                    onClick={() => setShowSignOutGoogleModal(true)}
                    className="w-full min-h-[44px] rounded-xl border-2 border-[#1D1A26] bg-[#FFFDF6] dark:bg-[#2A2538] text-[#1D1A26] dark:text-[#FFFDF6] font-black text-xs uppercase tracking-wide cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Cerrar sesión Google
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowGoogleModal(true)}
                    className="w-full min-h-[44px] rounded-xl border-2 border-[#1D1A26] bg-[#E85A47] text-[#FFFDF6] font-black text-xs uppercase tracking-wide shadow-[3px_3px_0_#1D1A26] cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <Cloud className="w-4 h-4" />
                    Conectar Google
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CARPETA 2: AJUSTES UNIFICADOS (DIRECCIÓN K)                          */}
      {/* =================================================================== */}
      <section className="relative">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-t-xl bg-[#8CE0B8] text-[#1D1A26] border-2 border-b-0 border-[#1D1A26] dark:border-[#FAF6EE]/30 text-xs font-black uppercase tracking-wider">
          <span>Ajustes y Preferencias</span>
        </div>

        <div className="rounded-b-2xl rounded-tr-2xl bg-[#FFFDF6] dark:bg-[#1B1824] border-2 border-[#1D1A26] dark:border-[#FAF6EE]/25 shadow-[5px_5px_0_#1D1A26] dark:shadow-[5px_5px_0_#0A0810] p-4 sm:p-6 space-y-4">
          {/* 1. Apariencia */}
          <SettingsSection icon={<Palette className="w-4 h-4" />} title="Apariencia">
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'light' as ThemeMode, label: 'Claro', icon: <Sun className="w-4 h-4" /> },
                  { id: 'dark' as ThemeMode, label: 'Oscuro', icon: <Moon className="w-4 h-4" /> },
                  { id: 'system' as ThemeMode, label: 'Auto', icon: <Smartphone className="w-4 h-4" /> },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={theme === opt.id}
                  onClick={() => setTheme(opt.id)}
                  className={segBtn(theme === opt.id)}
                >
                  {opt.icon}
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between gap-3 pt-2 border-t border-dashed border-[#D8CBB6] dark:border-[#3A344B]">
              <div>
                <p className="text-sm font-black text-[#1D1A26] dark:text-[#FFFDF6]">
                  Reducir movimiento
                </p>
                <p className="text-xs text-[#5A5268] dark:text-[#B4ACC9]">
                  Desactiva sacudidas y animaciones largas.
                </p>
              </div>
              <UnifiedSwitch
                checked={reducedMotion}
                onChange={setReducedMotion}
                label="Reducir movimiento"
              />
            </div>
          </SettingsSection>

          {/* 2. Estudio */}
          <SettingsSection icon={<Sliders className="w-4 h-4" />} title="Estudio">
            <div className="space-y-2">
              <p className="text-xs font-black uppercase tracking-wider text-[#5A5268] dark:text-[#B4ACC9]">
                Meta diaria de XP
              </p>
              <div className="grid grid-cols-4 gap-2">
                {GOAL_PRESETS.map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    aria-pressed={dailyGoalXp === goal}
                    onClick={() => setDailyGoalXp(goal)}
                    className={segBtn(dailyGoalXp === goal)}
                  >
                    {goal} XP
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-dashed border-[#D8CBB6] dark:border-[#3A344B]">
              <p className="text-xs font-black uppercase tracking-wider text-[#5A5268] dark:text-[#B4ACC9]">
                Modo de vidas ({hearts}/{maxHearts}
                {nextHeartSec ? ` · +1 en ${formatCountdown(nextHeartSec)}` : ''})
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  aria-pressed={heartsEnabled}
                  onClick={() => setHeartsEnabled(true)}
                  className={segBtn(heartsEnabled)}
                >
                  <Heart className="w-4 h-4" />
                  <span>Con vidas</span>
                </button>
                <button
                  type="button"
                  aria-pressed={!heartsEnabled}
                  onClick={() => setHeartsEnabled(false)}
                  className={segBtn(!heartsEnabled)}
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Sin límite</span>
                </button>
              </div>
            </div>
          </SettingsSection>

          {/* 3. Byte */}
          <SettingsSection icon={<Sparkles className="w-4 h-4" />} title="Byte">
            <div className="space-y-2">
              <p className="text-xs font-black uppercase tracking-wider text-[#5A5268] dark:text-[#B4ACC9]">
                Presencia de Byte
              </p>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'full' as BytePresenceMode, label: 'Completa' },
                    { id: 'discrete' as BytePresenceMode, label: 'Discreta' },
                    { id: 'summary' as BytePresenceMode, label: 'Resúmenes' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={bytePresence === opt.id}
                    onClick={() => setBytePresence(opt.id)}
                    className={segBtn(bytePresence === opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2 border-t border-dashed border-[#D8CBB6] dark:border-[#3A344B]">
              <div>
                <p className="text-sm font-black text-[#1D1A26] dark:text-[#FFFDF6]">
                  Sonidos de Byte
                </p>
                <p className="text-xs text-[#5A5268] dark:text-[#B4ACC9]">
                  Reacciones cortas al acertar o fallar.
                </p>
              </div>
              <UnifiedSwitch
                checked={byteSoundEnabled}
                onChange={setByteSoundEnabled}
                label="Sonidos de Byte"
              />
            </div>
          </SettingsSection>

          {/* 4. Sonido y vibración */}
          <SettingsSection
            icon={soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            title="Sonido y vibración"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-black text-[#1D1A26] dark:text-[#FFFDF6]">
                  Efectos y voces de logros
                </p>
                <p className="text-xs text-[#5A5268] dark:text-[#B4ACC9]">
                  Tonos de ejercicios y anuncios de logros.
                </p>
              </div>
              <UnifiedSwitch
                checked={soundEnabled}
                onChange={setSoundEnabled}
                label="Efectos y voces de logros"
              />
            </div>

            {soundEnabled && (
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-[#5A5268] dark:text-[#B4ACC9] w-16">
                  Volumen
                </span>
                <input
                  type="range"
                  min={0.1}
                  max={1}
                  step={0.1}
                  value={soundVolume}
                  onChange={(e) => setSoundVolume(Number(e.target.value))}
                  aria-label="Volumen de efectos"
                  className="flex-1 accent-[#E85A47] cursor-pointer"
                />
                <span className="text-xs font-black tabular-nums w-10 text-right">
                  {Math.round(soundVolume * 100)}%
                </span>
              </div>
            )}

            <div className="flex items-center justify-between gap-3 pt-2 border-t border-dashed border-[#D8CBB6] dark:border-[#3A344B]">
              <div className="flex items-center gap-2">
                <Music className="w-4 h-4 text-[#5A5268] dark:text-[#B4ACC9]" />
                <div>
                  <p className="text-sm font-black text-[#1D1A26] dark:text-[#FFFDF6]">
                    Música ambiental
                  </p>
                  <p className="text-xs text-[#5A5268] dark:text-[#B4ACC9]">
                    Fondo suave mientras estudias.
                  </p>
                </div>
              </div>
              <UnifiedSwitch
                checked={musicEnabled}
                onChange={setMusicEnabled}
                label="Música ambiental"
              />
            </div>

            <div className="flex items-center justify-between gap-3 pt-2 border-t border-dashed border-[#D8CBB6] dark:border-[#3A344B]">
              <div>
                <p className="text-sm font-black text-[#1D1A26] dark:text-[#FFFDF6]">
                  Vibración táctil
                </p>
                <p className="text-xs text-[#5A5268] dark:text-[#B4ACC9]">
                  Respuesta suave en dispositivos compatibles.
                </p>
              </div>
              <UnifiedSwitch
                checked={hapticsEnabled}
                onChange={setHapticsEnabled}
                label="Vibración táctil"
              />
            </div>
          </SettingsSection>

          {/* 5. Notificaciones */}
          <SettingsSection icon={<Bell className="w-4 h-4" />} title="Notificaciones">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-black text-[#1D1A26] dark:text-[#FFFDF6]">
                  Recordatorio diario
                </p>
                <p className="text-xs text-[#5A5268] dark:text-[#B4ACC9]">
                  Aviso suave para mantener tu racha.
                </p>
              </div>
              <UnifiedSwitch
                checked={reminderEnabled}
                onChange={(next) => {
                  void handleToggleReminder(next);
                }}
                label="Recordatorio diario"
              />
            </div>

            {reminderEnabled && (
              <div className="flex items-center justify-between gap-3 pt-2 border-t border-dashed border-[#D8CBB6] dark:border-[#3A344B]">
                <label
                  htmlFor="reminder-time"
                  className="text-xs font-black text-[#5A5268] dark:text-[#B4ACC9]"
                >
                  Hora del aviso
                </label>
                <input
                  id="reminder-time"
                  type="time"
                  value={`${String(reminderHour).padStart(2, '0')}:${String(reminderMinute).padStart(2, '0')}`}
                  onChange={(e) => {
                    void handleReminderTimeChange(e.target.value);
                  }}
                  className="px-3 py-1.5 min-h-[44px] rounded-xl bg-[#FAF4E6] dark:bg-[#2A2538] border-2 border-[#1D1A26] dark:border-[#49425E] text-xs font-black"
                />
              </div>
            )}
          </SettingsSection>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CARPETA 3: TUS DATOS, LEGAL Y ZONA DE PELIGRO (DIRECCIÓN K)          */}
      {/* =================================================================== */}
      <section className="relative">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-t-xl bg-[#F6CE6B] text-[#1D1A26] border-2 border-b-0 border-[#1D1A26] dark:border-[#FAF6EE]/30 text-xs font-black uppercase tracking-wider">
          <span>Tus Datos y Legal</span>
        </div>

        <div className="rounded-b-2xl rounded-tr-2xl bg-[#FFFDF6] dark:bg-[#1B1824] border-2 border-[#1D1A26] dark:border-[#FAF6EE]/25 shadow-[5px_5px_0_#1D1A26] dark:shadow-[5px_5px_0_#0A0810] p-4 sm:p-6 space-y-5">
          {/* Tus datos: botones uniformes */}
          <div className="space-y-2.5">
            <h2 className="text-xs font-black uppercase tracking-wider text-[#5A5268] dark:text-[#B4ACC9]">
              Respaldo local
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={handleExport}
                className="min-h-[48px] px-3 py-2.5 rounded-xl border-2 border-[#1D1A26] dark:border-[#FAF6EE]/25 bg-[#FAF4E6] dark:bg-[#252132] text-[#1D1A26] dark:text-[#FFFDF6] font-black text-xs shadow-[3px_3px_0_#1D1A26] inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Exportar JSON
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="min-h-[48px] px-3 py-2.5 rounded-xl border-2 border-[#1D1A26] dark:border-[#FAF6EE]/25 bg-[#FAF4E6] dark:bg-[#252132] text-[#1D1A26] dark:text-[#FFFDF6] font-black text-xs shadow-[3px_3px_0_#1D1A26] inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                Importar JSON
              </button>
              <button
                type="button"
                onClick={() => {
                  downloadReportsJsonFile();
                  pushToast('Reportes exportados en formato JSON.', 'success');
                }}
                className="min-h-[48px] px-3 py-2.5 rounded-xl border-2 border-[#1D1A26] dark:border-[#FAF6EE]/25 bg-[#FAF4E6] dark:bg-[#252132] text-[#1D1A26] dark:text-[#FFFDF6] font-black text-xs shadow-[3px_3px_0_#1D1A26] inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Flag className="w-4 h-4" />
                Reportes ({savedReportsCount})
              </button>
            </div>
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
          </div>

          {/* Lista Legal alineada con iconos y flecha */}
          <div className="space-y-2.5">
            <h2 className="text-xs font-black uppercase tracking-wider text-[#5A5268] dark:text-[#B4ACC9]">
              Legal y licencias (sin anuncios ni rastreadores)
            </h2>
            <div className="rounded-xl border-2 border-[#1D1A26] dark:border-[#FAF6EE]/25 overflow-hidden divide-y divide-[#E4DAC7] dark:divide-[#352F47] bg-[#FFFDF6] dark:bg-[#221E2E]">
              <a
                href="./politica-de-privacidad.html"
                target="_blank"
                rel="noreferrer"
                className="min-h-[48px] px-4 py-3 flex items-center justify-between text-sm font-extrabold text-[#1D1A26] dark:text-[#FFFDF6] hover:bg-[#FAF4E6] dark:hover:bg-[#2A2538]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#1AA36B]" />
                  Política de privacidad
                </span>
                <ChevronRight className="w-4 h-4 opacity-60" />
              </a>
              <a
                href="./terminos.html"
                target="_blank"
                rel="noreferrer"
                className="min-h-[48px] px-4 py-3 flex items-center justify-between text-sm font-extrabold text-[#1D1A26] dark:text-[#FFFDF6] hover:bg-[#FAF4E6] dark:hover:bg-[#2A2538]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FileText className="w-4 h-4 text-[#3B82F6]" />
                  Términos de uso
                </span>
                <ChevronRight className="w-4 h-4 opacity-60" />
              </a>
              <a
                href="./eliminar-cuenta.html"
                target="_blank"
                rel="noreferrer"
                className="min-h-[48px] px-4 py-3 flex items-center justify-between text-sm font-extrabold text-[#1D1A26] dark:text-[#FFFDF6] hover:bg-[#FAF4E6] dark:hover:bg-[#2A2538]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Trash2 className="w-4 h-4 text-[#E85A47]" />
                  Solicitud web de borrado
                </span>
                <ChevronRight className="w-4 h-4 opacity-60" />
              </a>
              <button
                type="button"
                onClick={() => setShowLicensesModal(true)}
                className="w-full min-h-[48px] px-4 py-3 flex items-center justify-between text-sm font-extrabold text-[#1D1A26] dark:text-[#FFFDF6] hover:bg-[#FAF4E6] dark:hover:bg-[#2A2538] cursor-pointer text-left"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FileText className="w-4 h-4 text-[#D97706]" />
                  Licencias de código abierto
                </span>
                <ChevronRight className="w-4 h-4 opacity-60" />
              </button>
            </div>
          </div>

          {/* Zona de peligro separada */}
          <div className="rounded-xl border-2 border-[#C83226] bg-[#FFF0EE] dark:bg-[#32171A] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-[#C83226] dark:text-[#FF8A75]">
                Zona de peligro
              </p>
              <p className="text-xs font-bold text-[#7F1D1D] dark:text-[#FECACA] mt-0.5">
                Acciones permanentes sobre tus datos locales o cuenta en la nube.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {authUser && (
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => setShowDeleteAccountModal(true)}
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Eliminar cuenta</span>
                </Button>
              )}
              <button
                type="button"
                onClick={() => setShowWipeModal(true)}
                className="min-h-[44px] px-4 py-2 rounded-xl border-2 border-[#1D1A26] bg-[#C83226] text-[#FFFDF6] font-black text-xs uppercase tracking-wide shadow-[2px_2px_0_#1D1A26] cursor-pointer inline-flex items-center gap-1.5"
              >
                <Trash2 className="w-4 h-4" />
                Borrar datos locales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Modales */}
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

      <DeleteAccountModal
        open={showDeleteAccountModal}
        onClose={() => setShowDeleteAccountModal(false)}
      />

      {showLicensesModal && (
        <Suspense fallback={null}>
          <OpenSourceLicensesModal
            open={showLicensesModal}
            onClose={() => setShowLicensesModal(false)}
          />
        </Suspense>
      )}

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
