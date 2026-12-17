import { Award, CheckCircle2, Flame, Lock, Sparkles, Target, Trophy } from 'lucide-react';
import { useProgressStore } from '@/core/store/useProgressStore';
import { Card } from '@/shared/components/Card';
import { ProgressBar } from '@/shared/components/ProgressBar';
import { StreakFlame } from '@/shared/components/StreakFlame';
import { XPBadge } from '@/shared/components/XPBadge';

const ACHIEVEMENTS = [
  {
    id: 'first_lesson',
    title: 'Primer paso',
    description: 'Completa tu primera lección guiada.',
    icon: Sparkles,
    target: 1,
    metric: 'lessons' as const,
  },
  {
    id: 'perfect_score',
    title: 'Precisión total',
    description: 'Termina una lección sin cometer ningún error.',
    icon: Target,
    target: 1,
    metric: 'achievement' as const,
  },
  {
    id: 'streak_3',
    title: 'Ritmo constante',
    description: 'Mantén una racha de 3 días seguidos practicando.',
    icon: Flame,
    target: 3,
    metric: 'streak' as const,
  },
  {
    id: 'xp_250',
    title: 'Impulso inicial',
    description: 'Acumula 250 XP practicando en cualquier ruta.',
    icon: Trophy,
    target: 250,
    metric: 'xp' as const,
  },
];

export function AchievementsView() {
  const xp = useProgressStore((s) => s.xp);
  const streakDays = useProgressStore((s) => s.streakDays);
  const completedCount = useProgressStore((s) => Object.keys(s.completedLessons).length);
  const unlockedIds = useProgressStore((s) => s.unlockedAchievements);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Logros y progreso</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Cada hábito pequeño cuenta. Desbloquea medallas mientras aprendes.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <StreakFlame days={streakDays} showLabel />
          <XPBadge xp={xp} />
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {ACHIEVEMENTS.map((item) => {
          const Icon = item.icon;
          const current =
            item.metric === 'lessons'
              ? completedCount
              : item.metric === 'streak'
              ? streakDays
              : item.metric === 'xp'
              ? xp
              : unlockedIds.includes(item.id)
              ? 1
              : 0;
          const unlocked = unlockedIds.includes(item.id) || current >= item.target;
          const pct = Math.min(100, (current / item.target) * 100);

          return (
            <Card key={item.id} className="p-4 flex items-start gap-4">
              <div
                className={[
                  'w-12 h-12 rounded-[var(--radius-md)] flex items-center justify-center shrink-0',
                  unlocked
                    ? 'bg-[var(--semantic-success-soft)] text-[var(--semantic-success)]'
                    : 'bg-[var(--bg-surface-muted)] text-[var(--text-muted)]',
                ].join(' ')}
              >
                {unlocked ? (
                  <Icon className="w-6 h-6" aria-hidden="true" />
                ) : (
                  <Lock className="w-5 h-5" aria-hidden="true" />
                )}
              </div>
              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-extrabold truncate">{item.title}</h2>
                  {unlocked && (
                    <CheckCircle2
                      className="w-4 h-4 text-[var(--semantic-success)] shrink-0"
                      aria-label="Logro desbloqueado"
                    />
                  )}
                </div>
                <p className="text-xs text-[var(--text-secondary)]">{item.description}</p>
                <div className="space-y-1">
                  <ProgressBar
                    value={pct}
                    label={`Progreso de ${item.title}`}
                    heightClass="h-2.5"
                    colorVar={unlocked ? 'var(--semantic-success)' : 'var(--brand-primary)'}
                  />
                  <p className="text-[11px] font-bold text-[var(--text-muted)] text-right">
                    {Math.min(current, item.target)} / {item.target}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Card className="p-5 flex items-center gap-3.5">
        <Award className="w-6 h-6 text-[var(--brand-primary)] shrink-0" aria-hidden="true" />
        <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
          Las ligas semanales locales y cofres por hitos se amplían en la Fase 5 junto con el historial de actividad.
        </p>
      </Card>
    </div>
  );
}
