import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Flame,
  HardDrive,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import { BRAND } from '@/config/brand';
import { useProfileStore } from '@/core/store/useProfileStore';
import { useProgressStore } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { SaveProgressScreen } from '@/features/auth/SaveProgressScreen';
import { Mascot } from '@/shared/components/Mascot';
import { Modal } from '@/shared/components/Modal';
import { useToastStore } from '@/shared/components/useToastStore';
import { soundEngine } from '@/shared/audio/soundEngine';

interface LocalAuthViewProps {
  onStartOnboarding: () => void;
}

const GOAL_SHORT = {
  career: 'Carrera',
  projects: 'Apps y Web',
  automation: 'Automatización',
  curiosity: 'Desde cero',
} as const;

function GoogleGIcon() {
  return (
    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.8-5.5 3.8-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 3.3 14.6 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z"
      />
      <path
        fill="#34A853"
        d="M3.5 7.3l3.2 2.3C7.6 7.7 9.6 6.4 12 6.4c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 3.3 14.6 2.4 12 2.4 8.2 2.4 4.9 4.5 3.5 7.3z"
      />
      <path
        fill="#FBBC05"
        d="M12 21.6c2.5 0 4.6-.8 6.2-2.2l-2.9-2.4c-.8.5-1.9.9-3.3.9-2.6 0-4.8-1.7-5.6-4.1l-3.2 2.5c1.5 3.1 4.8 5.3 8.8 5.3z"
      />
      <path
        fill="#4285F4"
        d="M21.2 12.2c0-.6-.1-1.1-.2-1.6H12v3.9h5.5c-.3 1.4-1.2 2.6-2.4 3.4l2.9 2.4c1.7-1.6 3.2-4 3.2-8.1z"
      />
    </svg>
  );
}

/**
 * High-fidelity Login view matching desktop-login (2-column split with profile cards grid)
 * and mobile-login (centered safe-area stack). Preserves local profiles & Google Auth 100%.
 */
export function LocalAuthView({ onStartOnboarding }: LocalAuthViewProps) {
  const profiles = useProfileStore((s) => s.profiles);
  const selectProfile = useProfileStore((s) => s.selectProfile);
  const createProfile = useProfileStore((s) => s.createProfile);
  const xp = useProgressStore((s) => s.xp);
  const streakDays = useProgressStore((s) => s.streakDays);
  const setDailyGoalXp = useSettingsStore((s) => s.setDailyGoalXp);
  const pushToast = useToastStore((s) => s.push);

  const [selectedProfileId, setSelectedProfileId] = useState<string | null>(
    () => profiles[0]?.id ?? null
  );
  const [showGoogleModal, setShowGoogleModal] = useState(false);

  useEffect(() => {
    if (!selectedProfileId && profiles.length > 0) {
      setSelectedProfileId(profiles[0].id);
    }
  }, [profiles, selectedProfileId]);

  const currentLevel = Math.floor(xp / 100) + 1;
  const selectedProfile =
    profiles.find((p) => p.id === selectedProfileId) ?? profiles[0] ?? null;

  const handleEnterProfile = (id: string, name: string, dailyGoalXp: number) => {
    soundEngine.tap();
    setDailyGoalXp(dailyGoalXp);
    selectProfile(id);
    pushToast(`Hola de nuevo, ${name}.`, 'success');
  };

  const handleGoogleConnected = () => {
    setShowGoogleModal(false);
    if (profiles.length > 0) {
      const first = profiles[0];
      handleEnterProfile(first.id, first.name, first.dailyGoalXp);
    } else {
      const created = createProfile({
        name: 'Estudiante',
        goal: 'curiosity',
        experienceLevel: 'zero',
        dailyGoalXp: 50,
      });
      setDailyGoalXp(50);
      pushToast(`¡Bienvenido, ${created.name}!`, 'success');
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center px-4 sm:px-8 pt-[calc(1.25rem+env(safe-area-inset-top,0px))] pb-[calc(2rem+env(safe-area-inset-bottom,0px))] bg-[var(--bg-canvas)] text-[var(--text-primary)] relative overflow-hidden">
      {/* Mobile centered brand header */}
      <div className="lg:hidden flex items-center justify-center gap-2.5 pb-4">
        <img
          src="./icons/app-icon-small.svg"
          alt=""
          width={32}
          height={32}
          className="rounded-[9px]"
          aria-hidden="true"
        />
        <span className="font-display font-extrabold text-xl tracking-tight text-[var(--text-primary)]">
          {BRAND.appName}
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
        className="w-full max-w-[1020px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10"
      >
        {/* LEFT COLUMN */}
        <div className="lg:col-span-6 flex flex-col items-center text-center space-y-5">
          {/* Desktop Brand Logo */}
          <div className="hidden lg:flex items-center gap-3 self-start">
            <img
              src="./icons/app-icon-small.svg"
              alt=""
              width={36}
              height={36}
              className="rounded-[10px]"
              aria-hidden="true"
            />
            <span className="font-display font-extrabold text-2xl tracking-tight text-[var(--text-primary)]">
              {BRAND.appName}
            </span>
          </div>

          <div className="py-2 flex items-center justify-center">
            <Mascot mood="greeting" size={196} followCursor />
          </div>

          <div className="space-y-2 max-w-md">
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-[var(--text-primary)]">
              Aprende a programar paso a paso
            </h1>
            <p className="text-sm sm:text-base font-medium text-[var(--text-secondary)]">
              Aprende, practica y alcanza tus metas con Byte.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: Profile Selection Card */}
        <div className="lg:col-span-6 w-full max-w-[440px] mx-auto">
          <div className="rounded-[24px] bg-[var(--bg-surface)] p-6 sm:p-7 space-y-5">
            {profiles.length > 0 ? (
              <>
                <div className="text-center space-y-1">
                  <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
                    ¡Bienvenido de nuevo!
                  </h2>
                  <p className="text-xs font-semibold text-[var(--text-secondary)]">
                    Elige tu perfil local para continuar aprendiendo
                  </p>
                </div>

                {/* 2-Column Profile Cards Grid + Dashed "Crear otro perfil" Card */}
                <div className="grid grid-cols-2 gap-3">
                  {profiles.map((profile) => {
                    const isSel = selectedProfile?.id === profile.id;
                    return (
                      <button
                        key={profile.id}
                        type="button"
                        onClick={() => {
                          soundEngine.tap();
                          setSelectedProfileId(profile.id);
                        }}
                        onDoubleClick={() =>
                          handleEnterProfile(profile.id, profile.name, profile.dailyGoalXp)
                        }
                        className={[
                          'relative rounded-[18px] p-4 flex flex-col items-center text-center gap-2 transition-colors cursor-pointer border-2',
                          isSel
                            ? 'bg-[var(--brand-primary-soft)] border-[var(--trail-progress)]'
                            : 'bg-[var(--bg-surface-muted)] border-transparent hover:border-[var(--border-strong)]',
                        ].join(' ')}
                      >
                        <div className="relative">
                          <div className="w-14 h-14 rounded-full bg-[var(--bg-surface)] flex items-center justify-center overflow-hidden">
                            <img
                              src="./icons/app-icon-small.svg"
                              alt=""
                              width={44}
                              height={44}
                              className="rounded-full"
                              aria-hidden="true"
                            />
                          </div>
                          <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-[var(--accent-warm)] text-[var(--accent-warm-text)] text-[10px] font-extrabold whitespace-nowrap">
                            Nivel {currentLevel}
                          </span>
                        </div>

                        <div className="pt-1 min-w-0 w-full">
                          <p className="font-display font-extrabold text-sm text-[var(--text-primary)] truncate">
                            {profile.name}
                          </p>
                          <p className="text-[11px] font-semibold text-[var(--text-secondary)] flex items-center justify-center gap-1 mt-0.5">
                            <span>{GOAL_SHORT[profile.goal]}</span>
                            <span>·</span>
                            <Flame className="w-3 h-3 text-[var(--color-streak)] fill-current inline" />
                            <span>{streakDays}d</span>
                          </p>
                        </div>
                      </button>
                    );
                  })}

                  {/* Dashed "Crear otro perfil" card */}
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.tap();
                      onStartOnboarding();
                    }}
                    className="rounded-[18px] p-4 flex flex-col items-center justify-center text-center gap-2 border-2 border-dashed border-[var(--border-strong)] hover:border-[var(--trail-progress)] bg-transparent hover:bg-[var(--bg-surface-muted)]/60 transition-colors cursor-pointer min-h-[146px]"
                  >
                    <span className="w-11 h-11 rounded-full bg-[var(--bg-surface-muted)] text-[var(--trail-progress)] flex items-center justify-center">
                      <Plus className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="font-display text-xs font-extrabold text-[var(--text-primary)]">
                        Crear otro perfil
                      </p>
                      <p className="text-[10px] font-semibold text-[var(--text-secondary)]">
                        Agregar programador
                      </p>
                    </div>
                  </button>
                </div>

                {/* Single Primary Coral CTA: Continuar como <Nombre> */}
                {selectedProfile && (
                  <button
                    type="button"
                    onClick={() =>
                      handleEnterProfile(
                        selectedProfile.id,
                        selectedProfile.name,
                        selectedProfile.dailyGoalXp
                      )
                    }
                    className="w-full min-h-[52px] py-3.5 px-5 rounded-[16px] bg-[var(--action-primary)] hover:bg-[var(--action-primary-hover)] border-b-[4px] border-[var(--action-primary-depth)] active:translate-y-[2px] active:border-b-[2px] text-[var(--action-primary-text)] font-display font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <span>Continuar como {selectedProfile.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </>
            ) : (
              <>
                <div className="text-center space-y-1">
                  <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
                    ¡Empieza tu aventura!
                  </h2>
                  <p className="text-xs font-semibold text-[var(--text-secondary)]">
                    Crea tu perfil gratis en menos de un minuto
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3.5 rounded-[16px] bg-[var(--bg-surface-muted)]">
                    <div className="w-10 h-10 rounded-[12px] bg-[var(--brand-primary-soft)] text-[var(--trail-progress)] flex items-center justify-center shrink-0">
                      <HardDrive className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-[var(--text-primary)]">
                        Sin cuenta ni contraseñas
                      </p>
                      <p className="text-xs font-medium text-[var(--text-secondary)]">
                        Tu perfil, rachas y progreso se guardan en tu dispositivo y funcionan sin internet.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-[16px] bg-[var(--bg-surface-muted)]">
                    <div className="w-10 h-10 rounded-[12px] bg-[var(--brand-secondary-soft)] text-[var(--accent-warm-depth)] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-[var(--text-primary)]">
                        Pensado para empezar desde cero
                      </p>
                      <p className="text-xs font-medium text-[var(--text-secondary)]">
                        Lecciones cortas con ejemplos reales y práctica guiada con Byte.
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.tap();
                    onStartOnboarding();
                  }}
                  className="w-full min-h-[52px] py-3.5 px-5 rounded-[16px] bg-[var(--action-primary)] hover:bg-[var(--action-primary-hover)] border-b-[4px] border-[var(--action-primary-depth)] active:translate-y-[2px] active:border-b-[2px] text-[var(--action-primary-text)] font-display font-extrabold text-base flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Empezar ahora</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </>
            )}

            {/* Google Sign-In CTA */}
            <button
              type="button"
              onClick={() => {
                soundEngine.tap();
                setShowGoogleModal(true);
              }}
              className="w-full min-h-[48px] py-3 px-5 rounded-[16px] bg-[var(--bg-surface-muted)] hover:bg-[var(--trail-empty)] text-[var(--text-primary)] font-display font-extrabold text-sm flex items-center justify-center gap-3 transition-colors cursor-pointer"
            >
              <GoogleGIcon />
              <span>Continuar con Google</span>
            </button>
          </div>
        </div>
      </motion.div>

      <Modal
        open={showGoogleModal}
        onClose={() => setShowGoogleModal(false)}
        title="Cuenta de Google"
      >
        <SaveProgressScreen
          compact
          secondaryLabel="Ahora no"
          onSkip={() => setShowGoogleModal(false)}
          onSuccess={handleGoogleConnected}
        />
      </Modal>
    </div>
  );
}
