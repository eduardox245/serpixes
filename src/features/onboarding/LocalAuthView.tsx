import { motion } from 'framer-motion';
import { ArrowRight, HardDrive, Plus, ShieldCheck, User } from 'lucide-react';
import { BRAND } from '@/config/brand';
import { useProfileStore } from '@/core/store/useProfileStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { Button } from '@/shared/components/Button';
import { Card } from '@/shared/components/Card';
import { Mascot } from '@/shared/components/Mascot';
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
  const setDailyGoalXp = useSettingsStore((s) => s.setDailyGoalXp);
  const pushToast = useToastStore((s) => s.push);

  const handleSelectProfile = (id: string, name: string, dailyGoalXp: number) => {
    setDailyGoalXp(dailyGoalXp);
    selectProfile(id);
    pushToast(`Hola de nuevo, ${name}.`, 'success');
  };

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center px-4 py-10 bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md space-y-6"
      >
        <div className="text-center space-y-3">
          <Mascot mood="greeting" size={96} followCursor className="mx-auto" />
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              {BRAND.appName}
            </h1>
            <p className="text-sm text-[var(--text-secondary)] mt-1.5">
              {BRAND.tagline}
            </p>
          </div>
        </div>

        {profiles.length > 0 ? (
          <Card variant="elevated" className="p-5 space-y-4">
            <div>
              <h2 className="text-base font-extrabold">Elige tu perfil local</h2>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Tu avance se guarda únicamente en este dispositivo.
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
                  className="w-full flex items-center gap-3.5 p-3.5 rounded-[var(--radius-md)] border-2 border-[var(--border-subtle)] hover:border-[var(--brand-primary)] bg-[var(--bg-surface)] text-left transition-colors cursor-pointer"
                >
                  <div className="w-11 h-11 rounded-full bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] flex items-center justify-center shrink-0">
                    <User className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-extrabold text-sm truncate">{profile.name}</p>
                    <p className="text-xs text-[var(--text-muted)] truncate">
                      {GOAL_LABELS[profile.goal]} · Meta {profile.dailyGoalXp} XP/día
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>

            <Button variant="secondary" fullWidth onClick={onStartOnboarding}>
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Crear otro perfil en este dispositivo</span>
            </Button>
          </Card>
        ) : (
          <Card variant="elevated" className="p-6 space-y-5">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-[var(--radius-sm)] bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] flex items-center justify-center shrink-0">
                  <HardDrive className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-extrabold">Sin cuenta ni contraseñas</p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Tu perfil, rachas y progreso se guardan en tu dispositivo y funcionan sin internet.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-[var(--radius-sm)] bg-[var(--semantic-success-soft)] text-[var(--semantic-success)] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-extrabold">Pensado para empezar desde cero</p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Lecciones de 4 minutos con analogías cotidianas y práctica guiada.
                  </p>
                </div>
              </div>
            </div>

            <Button variant="primary" size="lg" fullWidth onClick={onStartOnboarding}>
              <span>Empezar ahora</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Button>
          </Card>
        )}
      </motion.div>
    </div>
  );
}
