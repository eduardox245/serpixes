import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronRight,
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

const GOAL_LABELS = {
  career: 'Impulsar mi carrera',
  projects: 'Crear apps y sitios',
  automation: 'Automatizar tareas',
  curiosity: 'Aprender desde cero',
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

export function LocalAuthView({ onStartOnboarding }: LocalAuthViewProps) {
  const profiles = useProfileStore((s) => s.profiles);
  const selectProfile = useProfileStore((s) => s.selectProfile);
  const createProfile = useProfileStore((s) => s.createProfile);
  const xp = useProgressStore((s) => s.xp);
  const setDailyGoalXp = useSettingsStore((s) => s.setDailyGoalXp);
  const pushToast = useToastStore((s) => s.push);
  const [showGoogleModal, setShowGoogleModal] = useState(false);

  const currentLevel = Math.floor(xp / 100) + 1;

  const handleSelectProfile = (id: string, name: string, dailyGoalXp: number) => {
    soundEngine.tap();
    setDailyGoalXp(dailyGoalXp);
    selectProfile(id);
    pushToast(`Hola de nuevo, ${name}.`, 'success');
  };

  const handleGoogleConnected = () => {
    setShowGoogleModal(false);
    if (profiles.length > 0) {
      const first = profiles[0];
      handleSelectProfile(first.id, first.name, first.dailyGoalXp);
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
    <div className="min-h-[100dvh] flex flex-col items-center justify-center px-4 sm:px-8 pt-[calc(1.5rem+env(safe-area-inset-top,0px))] pb-[calc(2rem+env(safe-area-inset-bottom,0px))] bg-[#0B1222] text-white relative overflow-hidden">
      {/* Soft turquoise & violet ambient waves matching Login reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-28 -left-24 w-[420px] h-[420px] rounded-full bg-[#2ED69E]/16 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-28 right-0 w-[380px] h-[380px] rounded-full bg-[#7C5CFF]/16 blur-[110px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="w-full max-w-[1040px] rounded-[30px] sm:bg-[#0E182D]/80 sm:border sm:border-[#1E2E50] sm:p-10 lg:p-12 shadow-[0_24px_60px_rgba(3,6,15,0.65)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10"
      >
        {/* LEFT COLUMN: Brand Logo + Protagonist Animated Byte + Welcome Phrase */}
        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left space-y-5">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <img
              src="./icons/app-icon-small.svg"
              alt=""
              width={40}
              height={40}
              className="rounded-[12px] shadow-md"
              aria-hidden="true"
            />
            <span className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white">
              {BRAND.appName}
            </span>
          </div>

          {/* Expressive Protagonist Byte + Welcome Copy */}
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-5 pt-2">
            <div className="relative shrink-0">
              <div
                aria-hidden="true"
                className="absolute inset-x-4 bottom-3 h-10 rounded-full bg-[#2ED69E]/25 blur-xl"
              />
              <Mascot mood="greeting" size={196} followCursor />
            </div>

            <div className="space-y-2.5 max-w-xs">
              <h1 className="font-display text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                ¡Bienvenido a {BRAND.appName}!
              </h1>
              <p className="text-sm sm:text-base font-medium text-[#A9B9D8] leading-relaxed">
                Aprende, practica y alcanza tus metas con Byte.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Rounded Navy Auth Card */}
        <div className="lg:col-span-6 w-full max-w-[440px] mx-auto">
          <div className="rounded-[26px] bg-[#131F36] border border-[#26385C] p-6 sm:p-7 shadow-[0_14px_34px_rgba(4,8,18,0.45)] space-y-5">
            {profiles.length > 0 ? (
              <>
                <div className="space-y-1">
                  <h2 className="font-display text-2xl font-black tracking-tight">
                    Bienvenido de nuevo
                  </h2>
                  <p className="text-xs font-semibold text-[#98ABC9]">
                    Elige tu perfil local
                  </p>
                </div>

                {/* Existing local profiles with level & XP */}
                <div className="space-y-2.5">
                  {profiles.map((profile) => (
                    <button
                      key={profile.id}
                      type="button"
                      onClick={() =>
                        handleSelectProfile(profile.id, profile.name, profile.dailyGoalXp)
                      }
                      className="w-full flex items-center gap-3.5 p-3.5 rounded-[18px] bg-[#192846] hover:bg-[#1F3154] border border-[#2C416E] hover:border-[#2ED69E] text-left transition-all cursor-pointer group"
                    >
                      <div className="w-12 h-12 rounded-full bg-[#0E182D] border border-[#2C416E] flex items-center justify-center shrink-0 overflow-hidden">
                        <img
                          src="./icons/app-icon-small.svg"
                          alt=""
                          width={38}
                          height={38}
                          className="rounded-full"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-display font-extrabold text-base text-white truncate">
                          {profile.name}
                        </p>
                        <p className="text-xs font-semibold text-[#9EB0D2] truncate">
                          Nivel {currentLevel} · {xp} XP · {GOAL_LABELS[profile.goal]}
                        </p>
                      </div>
                      <ChevronRight
                        className="w-5 h-5 text-[#7C8FB5] group-hover:text-[#2ED69E] shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>

                {/* Primary Turquoise CTA: Crear otro perfil */}
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.tap();
                    onStartOnboarding();
                  }}
                  className="w-full py-3.5 px-5 rounded-[16px] bg-[#2ED69E] hover:bg-[#40E4AD] border-b-[4px] border-[#1CA477] active:translate-y-[2px] active:border-b-[2px] text-[#06211A] font-display font-black text-base flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Plus className="w-5 h-5 stroke-[2.8]" aria-hidden="true" />
                  <span>Crear otro perfil</span>
                </button>
              </>
            ) : (
              <>
                <div className="space-y-1">
                  <h2 className="font-display text-2xl font-black tracking-tight">
                    Inicia sesión
                  </h2>
                  <p className="text-xs font-semibold text-[#98ABC9]">
                    Empieza gratis en menos de un minuto.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3.5 rounded-[16px] bg-[#182643] border border-[#26385C]">
                    <div className="w-10 h-10 rounded-[12px] bg-[#2ED69E]/20 text-[#2ED69E] flex items-center justify-center shrink-0">
                      <HardDrive className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-white">
                        Sin cuenta ni contraseñas
                      </p>
                      <p className="text-xs font-medium text-[#9DB0D4]">
                        Tu perfil, rachas y progreso se guardan en tu dispositivo y funcionan sin internet.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-[16px] bg-[#182643] border border-[#26385C]">
                    <div className="w-10 h-10 rounded-[12px] bg-[#7C5CFF]/20 text-[#9B82FF] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-white">
                        Pensado para empezar desde cero
                      </p>
                      <p className="text-xs font-medium text-[#9DB0D4]">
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
                  className="w-full py-4 px-5 rounded-[16px] bg-[#2ED69E] hover:bg-[#40E4AD] border-b-[4px] border-[#1CA477] active:translate-y-[2px] active:border-b-[2px] text-[#06211A] font-display font-black text-base flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Empezar ahora</span>
                  <ArrowRight className="w-5 h-5 stroke-[2.8]" aria-hidden="true" />
                </button>
              </>
            )}

            {/* Divider + Google Sign-In button */}
            <div className="flex items-center gap-3">
              <span className="flex-1 h-px bg-[#243456]" />
              <span className="text-xs font-bold text-[#7C8FB5]">o continúa con</span>
              <span className="flex-1 h-px bg-[#243456]" />
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.tap();
                setShowGoogleModal(true);
              }}
              className="w-full py-3.5 px-5 rounded-[16px] bg-[#192846] hover:bg-[#223459] border border-[#2E4370] text-white font-display font-extrabold text-sm flex items-center justify-center gap-3 transition-colors cursor-pointer"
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
