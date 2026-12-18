import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Cloud,
  Flame,
  HardDrive,
  Plus,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react';
import { BRAND } from '@/config/brand';
import { useProfileStore } from '@/core/store/useProfileStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { SaveProgressScreen } from '@/features/auth/SaveProgressScreen';
import { ByteSpeechBubble } from '@/shared/byte/ByteSpeechBubble';
import { Button } from '@/shared/components/Button';
import { Card } from '@/shared/components/Card';
import { Mascot } from '@/shared/components/Mascot';
import { Modal } from '@/shared/components/Modal';
import { useToastStore } from '@/shared/components/useToastStore';

interface LocalAuthViewProps {
  onStartOnboarding: () => void;
}

const GOAL_LABELS = {
  career: 'Impulsar mi carrera',
  projects: 'Crear apps y sitios',
  automation: 'Automatizar tareas',
  curiosity: 'Aprender desde cero',
} as const;

export function LocalAuthView({ onStartOnboarding }: LocalAuthViewProps) {
  const profiles = useProfileStore((s) => s.profiles);
  const selectProfile = useProfileStore((s) => s.selectProfile);
  const createProfile = useProfileStore((s) => s.createProfile);
  const setDailyGoalXp = useSettingsStore((s) => s.setDailyGoalXp);
  const pushToast = useToastStore((s) => s.push);
  const [showGoogleModal, setShowGoogleModal] = useState(false);

  const handleSelectProfile = (id: string, name: string, dailyGoalXp: number) => {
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
    <div className="min-h-[100dvh] flex flex-col items-center justify-center px-4 py-8 bg-[var(--bg-canvas)] text-[var(--text-primary)] relative overflow-hidden">
      {/* Formas suaves de fondo con los colores de Byte */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-24 -left-24 w-72 h-72 rounded-full bg-[#3DDC97]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#FF8A24]/15 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10"
      >
        {/* Columna izquierda: Escenario protagonista de Byte */}
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--brand-primary-soft)] border-2 border-[var(--brand-primary)]/35 text-xs font-extrabold text-[var(--brand-primary-depth)] dark:text-[var(--brand-primary)]">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Aprende programando 5 minutos al día</span>
          </div>

          <ByteSpeechBubble text="¡Hola! Soy Byte. Tócame y empecemos tu aventura." />

          <div className="relative py-2">
            <div
              aria-hidden="true"
              className="absolute inset-x-4 bottom-2 h-8 rounded-full bg-[#19B57D]/20 blur-md"
            />
            <Mascot mood="greeting" size={168} followCursor />
          </div>

          <div className="space-y-1.5">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
              {BRAND.appName}
            </h1>
            <p className="text-base font-semibold text-[var(--text-secondary)] max-w-sm mx-auto">
              {BRAND.tagline}
            </p>
          </div>

          {/* Píldoras vibrantes estilo gamificado */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <span className="px-3 py-1.5 rounded-full text-xs font-extrabold bg-[var(--brand-primary-soft)] text-[var(--brand-primary-depth)] dark:text-[var(--brand-primary)] border border-[var(--brand-primary)]/30">
              6 cursos completos
            </span>
            <span className="px-3 py-1.5 rounded-full text-xs font-extrabold bg-[var(--action-primary-soft)] text-[#B85200] dark:text-[#FF9A42] border border-[var(--action-primary)]/30">
              100 % sin internet
            </span>
            <span className="px-3 py-1.5 rounded-full text-xs font-extrabold bg-[var(--brand-secondary-soft)] text-[var(--brand-secondary)] border border-[var(--brand-secondary)]/30">
              Sin anuncios
            </span>
          </div>
        </div>

        {/* Columna derecha: Tarjeta táctil de acceso / perfiles */}
        <div className="w-full max-w-md mx-auto">
          {profiles.length > 0 ? (
            <Card variant="featured" className="p-6 space-y-4">
              <div>
                <h2 className="text-xl font-extrabold">Elige tu perfil local</h2>
                <p className="text-xs font-semibold text-[var(--text-secondary)] mt-0.5">
                  Tu avance se guarda en este dispositivo y puedes sincronizarlo con Google.
                </p>
              </div>

              <div className="space-y-2.5">
                {profiles.map((profile) => (
                  <button
                    key={profile.id}
                    type="button"
                    onClick={() =>
                      handleSelectProfile(profile.id, profile.name, profile.dailyGoalXp)
                    }
                    className="w-full flex items-center gap-3.5 p-3.5 rounded-[18px] border-2 border-[var(--border-subtle)] border-b-[5px] border-b-[var(--border-strong)] hover:border-[var(--brand-primary)] hover:border-b-[var(--brand-primary-depth)] active:translate-y-[2px] active:border-b-[3px] bg-[var(--bg-surface)] text-left transition-all cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] flex items-center justify-center shrink-0">
                      <User className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-extrabold text-base truncate">{profile.name}</p>
                      <p className="text-xs font-semibold text-[var(--text-secondary)] truncate flex items-center gap-1.5">
                        <Flame className="w-3.5 h-3.5 text-[var(--action-primary)] shrink-0" aria-hidden="true" />
                        <span>
                          {GOAL_LABELS[profile.goal]} · Meta {profile.dailyGoalXp} XP/día
                        </span>
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-[var(--brand-primary)] shrink-0" aria-hidden="true" />
                  </button>
                ))}
              </div>

              <div className="space-y-2.5 pt-1">
                <Button variant="mint" size="md" fullWidth onClick={onStartOnboarding}>
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Crear otro perfil en este dispositivo</span>
                </Button>

                <Button
                  variant="secondary"
                  size="md"
                  fullWidth
                  onClick={() => setShowGoogleModal(true)}
                >
                  <Cloud className="w-4 h-4 text-[var(--brand-primary)]" aria-hidden="true" />
                  <span>Continuar con Google</span>
                </Button>
              </div>
            </Card>
          ) : (
            <Card variant="featured" className="p-6 space-y-5">
              <div className="space-y-3.5">
                <div className="flex items-start gap-3 p-3 rounded-[16px] bg-[var(--brand-primary-soft)]/55 border border-[var(--brand-primary)]/25">
                  <div className="w-10 h-10 rounded-[12px] bg-[var(--brand-primary)] text-white flex items-center justify-center shrink-0">
                    <HardDrive className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold">Sin cuenta ni contraseñas</p>
                    <p className="text-xs font-medium text-[var(--text-secondary)]">
                      Tu perfil, rachas y progreso se guardan en tu dispositivo y funcionan sin internet.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-[16px] bg-[var(--bg-cream)] border border-[#F2D59B]/60 dark:border-[#49523D]">
                  <div className="w-10 h-10 rounded-[12px] bg-[var(--action-primary)] text-white flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold">Pensado para empezar desde cero</p>
                    <p className="text-xs font-medium text-[var(--text-secondary)]">
                      Lecciones de 4 minutos con analogías cotidianas y práctica guiada.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <Button variant="mint" size="lg" fullWidth onClick={onStartOnboarding}>
                  <span>Empezar ahora</span>
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </Button>

                <Button
                  variant="secondary"
                  size="md"
                  fullWidth
                  onClick={() => setShowGoogleModal(true)}
                >
                  <Cloud className="w-4 h-4 text-[var(--brand-primary)]" aria-hidden="true" />
                  <span>Ya tengo cuenta de Google</span>
                </Button>
              </div>
            </Card>
          )}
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
