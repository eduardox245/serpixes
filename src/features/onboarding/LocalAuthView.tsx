import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Crown,
  Flame,
  HardDrive,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import { BRAND } from '@/config/brand';
import {
  isEntitlementProActive,
  useEntitlementStore,
} from '@/core/store/useEntitlementStore';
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
  const entitlement = useEntitlementStore();
  const isPro = isEntitlementProActive(entitlement);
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
    <div className="min-h-[100dvh] flex flex-col items-center justify-center px-4 sm:px-8 pt-[calc(1.25rem+env(safe-area-inset-top,0px))] pb-[calc(2rem+env(safe-area-inset-bottom,0px))] bg-[#090E1A] text-[#EEF4FF] relative overflow-hidden">
      {/* Subtle ambient glow (no excessive neon) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/4 left-10 w-80 h-80 rounded-full bg-[#1FD2B2]/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 right-10 w-80 h-80 rounded-full bg-[#7C5CFF]/12 blur-[120px]"
      />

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
        <span className="font-display font-black text-xl tracking-wider uppercase text-[#1FD2B2]">
          {BRAND.appName}
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="w-full max-w-[1060px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10"
      >
        {/* LEFT COLUMN (desktop-login & mobile-login hero) */}
        <div className="lg:col-span-6 flex flex-col items-center text-center space-y-5">
          {/* Desktop Brand Logo */}
          <div className="hidden lg:flex items-center gap-3 self-start">
            <img
              src="./icons/app-icon-small.svg"
              alt=""
              width={38}
              height={38}
              className="rounded-[10px]"
              aria-hidden="true"
            />
            <span className="font-display font-black text-2xl tracking-wider uppercase text-[#1FD2B2]">
              {BRAND.appName}
            </span>
          </div>

          <div className="relative py-2 flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute w-52 h-52 rounded-full bg-[#1FD2B2]/16 blur-3xl"
            />
            <Mascot mood="greeting" size={208} followCursor />
          </div>

          <div className="space-y-2 max-w-md">
            <h1 className="font-display text-3xl sm:text-4xl font-black tracking-tight leading-tight text-[#EEF4FF]">
              ¡Aprende a programar paso a paso!
            </h1>
            <p className="text-sm sm:text-base font-medium text-[#94A6C9]">
              Aprende, practica y alcanza tus metas con Byte.
            </p>
          </div>

          {/* Decorative 3-node journey line matching desktop-login */}
          <div className="hidden lg:flex items-center gap-6 pt-2" aria-hidden="true">
            <span className="w-3.5 h-3.5 rounded-full bg-[#1FD2B2]" />
            <span className="w-12 border-t-2 border-dashed border-[#283B5E]" />
            <span className="w-3.5 h-3.5 rounded-full bg-[#FF8A3D]" />
            <span className="w-12 border-t-2 border-dashed border-[#283B5E]" />
            <span className="w-3.5 h-3.5 rounded-full bg-[#7C5CFF]" />
          </div>
        </div>

        {/* RIGHT COLUMN: Profile Selection Card (desktop-login & mobile-login) */}
        <div className="lg:col-span-6 w-full max-w-[460px] mx-auto">
          <div className="rounded-[26px] bg-[#111A2E] border border-[#283B5E] p-6 sm:p-7 shadow-[var(--shadow-lg)] space-y-5">
            {profiles.length > 0 ? (
              <>
                <div className="text-center space-y-1">
                  <h2 className="font-display text-2xl font-black text-[#EEF4FF]">
                    ¡Bienvenido de nuevo!
                  </h2>
                  <p className="text-xs font-semibold text-[#94A6C9]">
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
                          'relative rounded-[18px] p-4 flex flex-col items-center text-center gap-2 transition-all cursor-pointer border-2',
                          isSel
                            ? 'bg-[#192642] border-[#1FD2B2] shadow-[0_0_20px_rgba(31,210,178,0.2)]'
                            : 'bg-[#152038] border-[#283B5E] hover:border-[#7C5CFF]/60',
                        ].join(' ')}
                      >
                        {isPro && (
                          <span
                            aria-label="Serpixes Pro"
                            className="absolute top-2.5 right-2.5 text-[#F3B93B]"
                          >
                            <Crown className="w-4 h-4 fill-current" />
                          </span>
                        )}

                        <div className="relative">
                          <div className="w-14 h-14 rounded-full bg-[#090E1A] border-2 border-[#283B5E] flex items-center justify-center overflow-hidden">
                            <img
                              src="./icons/app-icon-small.svg"
                              alt=""
                              width={44}
                              height={44}
                              className="rounded-full"
                              aria-hidden="true"
                            />
                          </div>
                          <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-[#F3B93B] text-[#1A1205] text-[10px] font-black whitespace-nowrap">
                            Nivel {currentLevel}
                          </span>
                        </div>

                        <div className="pt-1 min-w-0 w-full">
                          <p className="font-display font-extrabold text-sm text-[#EEF4FF] truncate">
                            {profile.name}
                          </p>
                          <p className="text-[11px] font-semibold text-[#94A6C9] flex items-center justify-center gap-1 mt-0.5">
                            <span>{GOAL_SHORT[profile.goal]}</span>
                            <span>·</span>
                            <Flame className="w-3 h-3 text-[#FF8A3D] fill-current inline" />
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
                    className="rounded-[18px] p-4 flex flex-col items-center justify-center text-center gap-2 border-2 border-dashed border-[#283B5E] hover:border-[#1FD2B2] bg-[#0D1528]/60 hover:bg-[#152038] transition-all cursor-pointer min-h-[146px]"
                  >
                    <span className="w-11 h-11 rounded-full border-2 border-[#1FD2B2] text-[#1FD2B2] flex items-center justify-center">
                      <Plus className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="font-display text-xs font-extrabold text-[#EEF4FF]">
                        Crear otro perfil
                      </p>
                      <p className="text-[10px] font-semibold text-[#94A6C9]">
                        Agregar programador
                      </p>
                    </div>
                  </button>
                </div>

                {/* Primary Violet CTA: Continuar como <Nombre> */}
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
                    className="w-full py-3.5 px-5 rounded-[14px] bg-[#7C5CFF] hover:bg-[#8F74FF] border-b-[4px] border-[#5A39D6] active:translate-y-[2px] active:border-b-[2px] text-white font-display font-black text-sm sm:text-base flex items-center justify-center gap-2 shadow-[0_8px_22px_rgba(124,92,255,0.32)] transition-all cursor-pointer"
                  >
                    <span>Continuar como {selectedProfile.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </>
            ) : (
              <>
                <div className="text-center space-y-1">
                  <h2 className="font-display text-2xl font-black text-[#EEF4FF]">
                    ¡Empieza tu aventura!
                  </h2>
                  <p className="text-xs font-semibold text-[#94A6C9]">
                    Crea tu perfil gratis en menos de un minuto
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3.5 rounded-[16px] bg-[#192642] border border-[#283B5E]">
                    <div className="w-10 h-10 rounded-[12px] bg-[#1FD2B2]/18 text-[#1FD2B2] flex items-center justify-center shrink-0">
                      <HardDrive className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-[#EEF4FF]">
                        Sin cuenta ni contraseñas
                      </p>
                      <p className="text-xs font-medium text-[#94A6C9]">
                        Tu perfil, rachas y progreso se guardan en tu dispositivo y funcionan sin internet.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-[16px] bg-[#192642] border border-[#283B5E]">
                    <div className="w-10 h-10 rounded-[12px] bg-[#7C5CFF]/20 text-[#9B82FF] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-[#EEF4FF]">
                        Pensado para empezar desde cero
                      </p>
                      <p className="text-xs font-medium text-[#94A6C9]">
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
                  className="w-full py-3.5 px-5 rounded-[14px] bg-[#7C5CFF] hover:bg-[#8F74FF] border-b-[4px] border-[#5A39D6] active:translate-y-[2px] active:border-b-[2px] text-white font-display font-black text-base flex items-center justify-center gap-2 shadow-[0_8px_22px_rgba(124,92,255,0.32)] transition-all cursor-pointer"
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
              className="w-full py-3.5 px-5 rounded-[14px] bg-[#192642] hover:bg-[#223459] border border-[#283B5E] text-[#EEF4FF] font-display font-extrabold text-sm flex items-center justify-center gap-3 transition-colors cursor-pointer"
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
