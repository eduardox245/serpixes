import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  Compass,
  Cpu,
  Flame,
  GraduationCap,
  Layers,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  useProfileStore,
  type ExperienceLevel,
  type LearningGoal,
} from '@/core/store/useProfileStore';
import { useProgressStore } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { Button } from '@/shared/components/Button';
import { Mascot } from '@/shared/components/Mascot';
import { ProgressBar } from '@/shared/components/ProgressBar';
import { useToastStore } from '@/shared/components/useToastStore';
import { soundEngine } from '@/shared/audio/soundEngine';
import { ByteSpeechBubble } from '@/shared/byte/ByteSpeechBubble';
import { SaveProgressScreen } from '@/features/auth/SaveProgressScreen';

interface OnboardingFlowProps {
  onCancel?: () => void;
  onComplete?: () => void;
}

const GOALS: { id: LearningGoal; title: string; subtitle: string; icon: typeof Briefcase }[] = [
  {
    id: 'career',
    title: 'Conseguir un trabajo en tecnología',
    subtitle: 'Construir bases sólidas paso a paso.',
    icon: Briefcase,
  },
  {
    id: 'projects',
    title: 'Crear mis propias apps y webs',
    subtitle: 'Dar vida a ideas propias desde cero.',
    icon: Layers,
  },
  {
    id: 'automation',
    title: 'Automatizar tareas repetitivas',
    subtitle: 'Ahorrar horas en el trabajo o estudios.',
    icon: Wrench,
  },
  {
    id: 'curiosity',
    title: 'Aprender por curiosidad o estudios',
    subtitle: 'Entender cómo funciona la tecnología.',
    icon: GraduationCap,
  },
];

const LEVELS: {
  id: ExperienceLevel;
  title: string;
  subtitle: string;
  recommendedCourse: string;
  icon: typeof Compass;
}[] = [
  {
    id: 'zero',
    title: 'Nunca he programado',
    subtitle: 'Empezaremos con analogías cotidianas y cero jerga.',
    recommendedCourse: 'fundamentos',
    icon: Compass,
  },
  {
    id: 'basics',
    title: 'Conozco conceptos básicos',
    subtitle: 'Sé qué es una variable o un bloque de código sencillo.',
    recommendedCourse: 'fundamentos',
    icon: Sparkles,
  },
  {
    id: 'some_code',
    title: 'Ya he escrito algo de código',
    subtitle: 'Quiero practicar con constancia y dominar nuevos lenguajes.',
    recommendedCourse: 'python',
    icon: Cpu,
  },
];

const DAILY_GOALS = [
  { xp: 20, label: 'Relajada', minutes: '5 min al día' },
  { xp: 50, label: 'Constante', minutes: '10 min al día', recommended: true },
  { xp: 100, label: 'Intensa', minutes: '15 min al día' },
  { xp: 150, label: 'Apasionada', minutes: '20 min al día' },
];

export function OnboardingFlow({ onCancel, onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [name, setName] = useState('');
  const [goal, setGoal] = useState<LearningGoal | null>(null);
  const [level, setLevel] = useState<ExperienceLevel | null>(null);
  const [dailyGoalXp, setDailyGoalXp] = useState<number>(50);

  const createProfile = useProfileStore((s) => s.createProfile);
  const setSettingsGoal = useSettingsStore((s) => s.setDailyGoalXp);
  const setActiveCourse = useProgressStore((s) => s.setActiveCourse);
  const pushToast = useToastStore((s) => s.push);

  const canContinue =
    (step === 1 && name.trim().length >= 2) ||
    (step === 2 && goal !== null) ||
    (step === 3 && level !== null) ||
    step === 4;

  const finalizeOnboarding = () => {
    const selectedLevel = LEVELS.find((l) => l.id === level);
    const created = createProfile({
      name: name.trim(),
      goal: goal ?? 'curiosity',
      experienceLevel: level ?? 'zero',
      dailyGoalXp,
    });
    setSettingsGoal(dailyGoalXp);
    if (selectedLevel) {
      setActiveCourse(selectedLevel.recommendedCourse);
    }
    soundEngine.lessonComplete();
    pushToast(`¡Bienvenido, ${created.name}! Tu plan diario está listo.`, 'success');
    onComplete?.();
  };

  const handleNext = () => {
    if (!canContinue) return;
    if (step < 5) {
      setStep((s) => (s + 1) as 1 | 2 | 3 | 4 | 5);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((s) => (s - 1) as 1 | 2 | 3 | 4 | 5);
    } else {
      onCancel?.();
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Top Progress Header */}
      <header className="max-w-lg w-full mx-auto px-4 pt-5 pb-3 flex items-center gap-3">
        <button
          type="button"
          onClick={handleBack}
          aria-label="Paso anterior"
          className="p-2 rounded-full text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
        </button>
        <div className="flex-1">
          <ProgressBar value={(step / 5) * 100} label={`Paso ${step} de 5`} />
        </div>
        <span className="text-xs font-extrabold text-[var(--text-muted)] min-w-[36px] text-right">
          {step}/5
        </span>
      </header>

      {/* Step Body */}
      <main className="flex-1 max-w-lg w-full mx-auto px-4 py-4 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="flex-1 space-y-6"
          >
            {step === 1 && (
              <div className="space-y-5">
                <div className="flex items-center gap-3.5">
                  <Mascot
                    mood={name.trim().length >= 2 ? 'acierto' : 'saludo'}
                    size={72}
                    followCursor
                  />
                  <ByteSpeechBubble
                    text={
                      name.trim().length >= 2
                        ? `¡Mucho gusto, ${name.trim()}! Aprenderemos paso a paso.`
                        : '¡Hola! Soy Byte. ¿Cómo te gustaría que te llamemos?'
                    }
                    className="flex-1"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="onboarding-name" className="block text-sm font-extrabold">
                    Tu nombre o apodo
                  </label>
                  <input
                    id="onboarding-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && canContinue) handleNext();
                    }}
                    placeholder="Por ejemplo: Sofía"
                    autoFocus
                    maxLength={32}
                    className="w-full min-h-[52px] px-4 rounded-[var(--radius-md)] bg-[var(--bg-surface)] border-2 border-[var(--border-subtle)] focus:border-[var(--brand-primary)] text-base font-bold text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition-colors"
                  />
                  <p className="text-xs text-[var(--text-muted)]">
                    Solo se guarda en este dispositivo. Puedes cambiarlo cuando quieras.
                  </p>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <h1 className="text-2xl font-extrabold tracking-tight">
                    ¿Por qué quieres aprender a programar?
                  </h1>
                  <p className="text-sm text-[var(--text-secondary)] mt-1">
                    Adaptaremos los ejemplos a tu objetivo principal.
                  </p>
                </div>

                <div className="space-y-3" role="radiogroup" aria-label="Objetivo de aprendizaje">
                  {GOALS.map((item) => {
                    const Icon = item.icon;
                    const selected = goal === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => {
                          soundEngine.tap();
                          setGoal(item.id);
                        }}
                        className={[
                          'w-full flex items-center gap-3.5 p-4 rounded-[var(--radius-lg)] border-2 border-b-4 text-left transition-all cursor-pointer',
                          selected
                            ? 'bg-[var(--brand-primary-soft)] border-[var(--brand-primary)] text-[var(--text-primary)]'
                            : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]',
                        ].join(' ')}
                      >
                        <div className="w-10 h-10 rounded-[var(--radius-md)] bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-extrabold">{item.title}</p>
                          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                        {selected && (
                          <Check className="w-5 h-5 text-[var(--brand-primary)] shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div>
                  <h1 className="text-2xl font-extrabold tracking-tight">
                    ¿Cuál es tu nivel de experiencia?
                  </h1>
                  <p className="text-sm text-[var(--text-secondary)] mt-1">
                    No necesitas experiencia previa; empezamos exactamente donde estás.
                  </p>
                </div>

                <div className="space-y-3" role="radiogroup" aria-label="Nivel de experiencia">
                  {LEVELS.map((item) => {
                    const Icon = item.icon;
                    const selected = level === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => {
                          soundEngine.tap();
                          setLevel(item.id);
                        }}
                        className={[
                          'w-full flex items-center gap-3.5 p-4 rounded-[var(--radius-lg)] border-2 border-b-4 text-left transition-all cursor-pointer',
                          selected
                            ? 'bg-[var(--brand-primary-soft)] border-[var(--brand-primary)]'
                            : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]',
                        ].join(' ')}
                      >
                        <div className="w-10 h-10 rounded-[var(--radius-md)] bg-[var(--semantic-success-soft)] text-[var(--semantic-success)] flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-extrabold">{item.title}</p>
                          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                        {selected && (
                          <Check className="w-5 h-5 text-[var(--brand-primary)] shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <div>
                  <h1 className="text-2xl font-extrabold tracking-tight">
                    Elige tu meta diaria
                  </h1>
                  <p className="text-sm text-[var(--text-secondary)] mt-1">
                    Unos pocos minutos al día construyen un hábito duradero.
                  </p>
                </div>

                <div className="space-y-3" role="radiogroup" aria-label="Meta diaria de XP">
                  {DAILY_GOALS.map((item) => {
                    const selected = dailyGoalXp === item.xp;
                    return (
                      <button
                        key={item.xp}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => {
                          soundEngine.tap();
                          setDailyGoalXp(item.xp);
                        }}
                        className={[
                          'w-full flex items-center justify-between gap-3 p-4 rounded-[var(--radius-lg)] border-2 border-b-4 text-left transition-all cursor-pointer',
                          selected
                            ? 'bg-[var(--brand-primary-soft)] border-[var(--brand-primary)]'
                            : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]',
                        ].join(' ')}
                      >
                        <div className="flex items-center gap-3">
                          <Flame
                            className={`w-5 h-5 ${selected ? 'text-[var(--accent-streak)]' : 'text-[var(--text-muted)]'}`}
                            aria-hidden="true"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-extrabold">{item.label}</span>
                              {item.recommended && (
                                <span className="px-2 py-0.5 text-[10px] font-extrabold uppercase rounded-full bg-[var(--semantic-success-soft)] text-[var(--semantic-success)]">
                                  Recomendada
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-[var(--text-secondary)]">{item.minutes}</p>
                          </div>
                        </div>
                        <span className="text-sm font-extrabold text-[var(--brand-primary)]">
                          {item.xp} XP
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 5 && (
              <SaveProgressScreen
                secondaryLabel="Más tarde"
                onSkip={finalizeOnboarding}
                onSuccess={finalizeOnboarding}
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Sticky Footer CTA (oculto en paso 5 que trae sus propios botones) */}
        {step < 5 && (
          <div className="pt-6 pb-4">
            <Button
              variant={step === 4 ? 'success' : 'primary'}
              size="lg"
              fullWidth
              disabled={!canContinue}
              onClick={handleNext}
            >
              <span>{step === 4 ? 'Crear mi plan y comenzar' : 'Continuar'}</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
