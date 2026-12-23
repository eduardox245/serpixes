import { CheckCircle2 } from 'lucide-react';
import { useProgressStore } from '@/core/store/useProgressStore';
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
  metric: 'lessons' | 'crowns' | 'streak' | 'xp' | 'reviews' | 'courses' | 'flag' | 'course_net' | 'course_ia' | 'course_mod' | 'course_prm' | 'course_eti' | 'course_ts' | 'course_api' | 'course_nosql' | 'course_exp' | 'course_sec';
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
  {
    id: 'internet_navigator',
    title: 'Navegante de la red',
    description: 'Completa las 12 lecciones de Cómo funciona internet.',
    target: 12,
    metric: 'course_net',
  },
  {
    id: 'ia_thinker',
    title: 'Criterio en IA',
    description: 'Completa las 12 lecciones de IA para principiantes.',
    target: 12,
    metric: 'course_ia',
  },
  {
    id: 'data_architect',
    title: 'Arquitecto de datos',
    description: 'Completa las 12 lecciones de Modelado de bases de datos.',
    target: 12,
    metric: 'course_mod',
  },
  {
    id: 'prompt_crafter',
    title: 'Maestro de prompts',
    description: 'Completa las 12 lecciones de Prompts efectivos.',
    target: 12,
    metric: 'course_prm',
  },
  {
    id: 'ia_guardian',
    title: 'Guardián ético de IA',
    description: 'Completa las 12 lecciones de Ética y límites de la IA.',
    target: 12,
    metric: 'course_eti',
  },
  {
    id: 'ts_guardian',
    title: 'Escudo de tipos',
    description: 'Completa las 12 lecciones de TypeScript Práctico.',
    target: 12,
    metric: 'course_ts',
  },
  {
    id: 'api_architect',
    title: 'Conector de APIs',
    description: 'Completa las 17 lecciones de APIs REST y HTTP.',
    target: 17,
    metric: 'course_api',
  },
  {
    id: 'nosql_builder',
    title: 'Maestro documental',
    description: 'Completa las 12 lecciones de NoSQL y MongoDB.',
    target: 12,
    metric: 'course_nosql',
  },
  {
    id: 'express_host',
    title: 'Recepcionista Backend',
    description: 'Completa las 12 lecciones de Node.js y Express.',
    target: 12,
    metric: 'course_exp',
  },
  {
    id: 'sec_guardian',
    title: 'Guardián de accesos',
    description: 'Completa las 12 lecciones de Autenticación y seguridad básica.',
    target: 12,
    metric: 'course_sec',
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
  const netLessonsCount = completedList.filter(([id]) => id.startsWith('net-')).length;
  const iaLessonsCount = completedList.filter(([id]) => id.startsWith('ia-')).length;
  const modLessonsCount = completedList.filter(([id]) => id.startsWith('mod-')).length;
  const prmLessonsCount = completedList.filter(([id]) => id.startsWith('prm-')).length;
  const etiLessonsCount = completedList.filter(([id]) => id.startsWith('eti-')).length;
  const tsLessonsCount = completedList.filter(([id]) => id.startsWith('ts-')).length;
  const apiLessonsCount = completedList.filter(([id]) => id.startsWith('api-')).length;
  const nosqlLessonsCount = completedList.filter(([id]) => id.startsWith('nosql-')).length;
  const expLessonsCount = completedList.filter(([id]) => id.startsWith('exp-')).length;
  const secLessonsCount = completedList.filter(([id]) => id.startsWith('sec-')).length;

  const unlockedTotal = ACHIEVEMENTS.filter((item) => unlockedIds.includes(item.id)).length;

  return (
    <div className="space-y-8">
      {/* Minimalist Header */}
      <header className="flex flex-wrap items-center justify-between gap-5 pb-2">
        <div className="flex items-center gap-4 min-w-0">
          <Mascot mood="celebrating" size={76} className="shrink-0" />
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Logros
            </h1>
            <p className="text-sm text-[var(--text-secondary)] mt-0.5">
              {unlockedTotal} de {ACHIEVEMENTS.length} insignias desbloqueadas
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <StreakFlame days={streakDays} showLabel />
          <XPBadge xp={xp} />
        </div>
      </header>

      {/* Clean Illustrated Badge Grid */}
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
              : item.metric === 'course_net'
              ? netLessonsCount
              : item.metric === 'course_ia'
              ? iaLessonsCount
              : item.metric === 'course_mod'
              ? modLessonsCount
              : item.metric === 'course_prm'
              ? prmLessonsCount
              : item.metric === 'course_eti'
              ? etiLessonsCount
              : item.metric === 'course_ts'
              ? tsLessonsCount
              : item.metric === 'course_api'
              ? apiLessonsCount
              : item.metric === 'course_nosql'
              ? nosqlLessonsCount
              : item.metric === 'course_exp'
              ? expLessonsCount
              : item.metric === 'course_sec'
              ? secLessonsCount
              : unlockedIds.includes(item.id)
              ? 1
              : 0;

          const unlocked = unlockedIds.includes(item.id) || current >= item.target;
          const pct = Math.min(100, (current / item.target) * 100);

          return (
            <div
              key={item.id}
              className={[
                'rounded-[20px] p-5 flex items-start gap-4 transition-colors',
                unlocked
                  ? 'bg-[var(--bg-surface)]'
                  : 'bg-[var(--bg-surface-muted)]/60 opacity-85',
              ].join(' ')}
            >
              <AchievementBadge artwork={item.id} unlocked={unlocked} size={56} />

              <div className="flex-1 min-w-0 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-extrabold text-[var(--text-primary)]">
                    {item.title}
                  </h2>
                  {unlocked && (
                    <CheckCircle2
                      className="w-4 h-4 text-[var(--trail-progress)] shrink-0"
                      aria-label="Logro desbloqueado"
                    />
                  )}
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {item.description}
                </p>
                <div className="space-y-1">
                  <ProgressBar
                    value={pct}
                    label={`Progreso de ${item.title}`}
                    heightClass="h-2"
                    colorVar={unlocked ? 'var(--trail-progress)' : 'var(--accent-warm)'}
                  />
                  <p className="text-[11px] font-bold text-[var(--text-muted)] text-right tabular-nums">
                    {Math.min(current, item.target)} / {item.target}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
