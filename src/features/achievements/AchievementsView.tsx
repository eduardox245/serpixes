import { CheckCircle2 } from 'lucide-react';
import { useProgressStore } from '@/core/store/useProgressStore';
import { Card } from '@/shared/components/Card';
import { Mascot } from '@/shared/components/Mascot';
import { ProgressBar } from '@/shared/components/ProgressBar';
import { StreakFlame } from '@/shared/components/StreakFlame';
import { XPBadge } from '@/shared/components/XPBadge';
import { AchievementBadge, type BadgeArtworkId } from './AchievementBadge';

interface AchievementDef {
  id: BadgeArtworkId;
  title: string;
  description: string;
  target: number;
  metric: 'lessons' | 'crowns' | 'streak' | 'xp' | 'reviews' | 'courses' | 'flag';
}

const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first_lesson',
    title: 'Primer paso',
    description: 'Completa tu primera lección guiada.',
    target: 1,
    metric: 'lessons',
  },
  {
    id: 'perfect_score',
    title: 'Precisión total',
    description: 'Termina una lección sin cometer ningún error.',
    target: 1,
    metric: 'flag',
  },
  {
    id: 'first_crown',
    title: 'Corona de maestría',
    description: 'Consigue tu primera corona al dominar una lección.',
    target: 1,
    metric: 'crowns',
  },
  {
    id: 'streak_3',
    title: 'Ritmo constante',
    description: 'Mantén una racha de 3 días seguidos practicando.',
    target: 3,
    metric: 'streak',
  },
  {
    id: 'streak_7',
    title: 'Semana imparable',
    description: 'Llega a 7 días consecutivos de aprendizaje.',
    target: 7,
    metric: 'streak',
  },
  {
    id: 'xp_250',
    title: 'Impulso inicial',
    description: 'Acumula 250 XP practicando en cualquier ruta.',
    target: 250,
    metric: 'xp',
  },
  {
    id: 'first_review',
    title: 'Sin miedo al error',
    description: 'Completa tu primer ejercicio en modo repaso.',
    target: 1,
    metric: 'reviews',
  },
  {
    id: 'explorer',
    title: 'Mente curiosa',
    description: 'Completa lecciones en al menos 2 rutas distintas.',
    target: 2,
    metric: 'courses',
  },
];

export function AchievementsView() {
  const xp = useProgressStore((s) => s.xp);
  const streakDays = useProgressStore((s) => s.streakDays);
  const completedLessons = useProgressStore((s) => s.completedLessons);
  const unlockedIds = useProgressStore((s) => s.unlockedAchievements);
  const reviewsCompletedCount = useProgressStore((s) => s.reviewsCompletedCount);

  const completedList = Object.entries(completedLessons);
  const completedCount = completedList.length;
  const crownsCount = completedList.filter(([, rec]) => rec.masteryLevel === 2).length;
  const coursesCount = new Set(completedList.map(([id]) => id.split('-')[0])).size;

  const unlockedTotal = ACHIEVEMENTS.filter((item) => unlockedIds.includes(item.id)).length;

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-[24px] bg-[#FF8A24] text-[#2B1400] border-b-[6px] border-[#C75A00] p-5 sm:p-6 shadow-[var(--shadow-md)] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <div className="shrink-0">
            <Mascot mood="celebrating" size={80} />
          </div>
          <div className="min-w-0">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-black/15 text-[11px] font-extrabold uppercase tracking-wide mb-1">
              {unlockedTotal} de {ACHIEVEMENTS.length} insignias desbloqueadas
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Logros e insignias</h1>
            <p className="text-xs sm:text-sm font-bold opacity-85 mt-0.5">
              Cada racha, lección y corona suma medallas a tu perfil de programador.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2.5 bg-white/85 dark:bg-[#152528]/90 px-3 py-2 rounded-[16px]">
          <StreakFlame days={streakDays} showLabel />
          <XPBadge xp={xp} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {ACHIEVEMENTS.map((item) => {
          const current =
            item.metric === 'lessons'
              ? completedCount
              : item.metric === 'crowns'
              ? crownsCount
              : item.metric === 'streak'
              ? streakDays
              : item.metric === 'xp'
              ? xp
              : item.metric === 'reviews'
              ? reviewsCompletedCount
              : item.metric === 'courses'
              ? coursesCount
              : unlockedIds.includes(item.id)
              ? 1
              : 0;

          const unlocked = unlockedIds.includes(item.id) || current >= item.target;
          const pct = Math.min(100, (current / item.target) * 100);

          return (
            <Card
              key={item.id}
              variant={unlocked ? 'elevated' : 'tinted'}
              className={[
                'p-4 flex items-start gap-4 transition-colors',
                unlocked ? 'border-2 border-[var(--accent-streak)]/45' : 'opacity-85',
              ].join(' ')}
            >
              <AchievementBadge artwork={item.id} unlocked={unlocked} size={56} />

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
    </div>
  );
}
