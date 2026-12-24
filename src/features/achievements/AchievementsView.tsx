import { useMemo, useState } from 'react';
import { Check, Play, Sparkles, Lock } from 'lucide-react';
import { useProgressStore } from '@/core/store/useProgressStore';
import { AchievementBadge } from './AchievementBadge';
import { AchievementUnlockModal } from './AchievementUnlockModal';
import { preloadAchievementVoice, unlockAchievementAudio } from './achievementAudio';
import {
  ACHIEVEMENTS_CATALOG,
  CATEGORY_LABELS,
  RARITY_META,
  type AchievementCategory,
  type AchievementDef,
  type BadgeArtworkId,
} from './achievementsCatalog';

function getProgressForAchievement(
  item: AchievementDef,
  ctx: {
    completedCount: number;
    crownsCount: number;
    streakDays: number;
    xp: number;
    reviewsCompletedCount: number;
    coursesCount: number;
    completedKeys: string[];
    unlockedIds: string[];
  }
): number {
  switch (item.metric) {
    case 'lessons':
      return ctx.completedCount;
    case 'crowns':
      return ctx.crownsCount;
    case 'streak':
      return ctx.streakDays;
    case 'xp':
      return ctx.xp;
    case 'reviews':
      return ctx.reviewsCompletedCount;
    case 'courses':
      return ctx.coursesCount;
    case 'course_prefix':
      return item.coursePrefix
        ? ctx.completedKeys.filter((id) => id.startsWith(item.coursePrefix!)).length
        : 0;
    case 'flag':
      return ctx.unlockedIds.includes(item.id) ? 1 : 0;
  }
}

function formatShortDate(iso?: string): string | null {
  if (!iso) return null;
  try {
    return new Date(iso).toLocaleDateString('es-PE', {
      day: '2-digit',
      month: 'short',
    });
  } catch {
    return null;
  }
}

export function AchievementsView() {
  const xp = useProgressStore((s) => s.xp);
  const streakDays = useProgressStore((s) => s.streakDays);
  const completedLessons = useProgressStore((s) => s.completedLessons);
  const unlockedIds = useProgressStore((s) => s.unlockedAchievements);
  const achievementUnlockedAt = useProgressStore((s) => s.achievementUnlockedAt ?? {});
  const equippedCardId = useProgressStore((s) => s.equippedCardId);
  const equipProfileCard = useProgressStore((s) => s.equipProfileCard);
  const reviewsCompletedCount = useProgressStore((s) => s.reviewsCompletedCount);

  const [category, setCategory] = useState<'todas' | AchievementCategory>('todas');
  const [replayId, setReplayId] = useState<BadgeArtworkId | null>(null);

  const ctx = useMemo(() => {
    const entries = Object.entries(completedLessons);
    const completedKeys = entries.map(([id]) => id);
    return {
      completedCount: entries.length,
      crownsCount: entries.filter(([, rec]) => rec.masteryLevel === 2).length,
      streakDays,
      xp,
      reviewsCompletedCount,
      coursesCount: new Set(completedKeys.map((id) => id.split('-')[0])).size,
      completedKeys,
      unlockedIds,
    };
  }, [completedLessons, streakDays, xp, reviewsCompletedCount, unlockedIds]);

  const enriched = useMemo(
    () =>
      ACHIEVEMENTS_CATALOG.map((item) => {
        const current = getProgressForAchievement(item, ctx);
        const pct = Math.min(100, Math.round((current / item.target) * 100));
        const unlocked = unlockedIds.includes(item.id) || current >= item.target;
        return { item, current, pct, unlocked };
      }),
    [ctx, unlockedIds]
  );

  const unlockedTotal = enriched.filter((e) => e.unlocked).length;
  const totalCount = enriched.length;

  // Pick closest locked achievement as featured "Próximo logro"
  const nextFeatured = useMemo(() => {
    const locked = enriched.filter((e) => !e.unlocked);
    if (locked.length === 0) return enriched[0];
    return [...locked].sort((a, b) => b.pct - a.pct)[0];
  }, [enriched]);

  const filtered = useMemo(
    () => (category === 'todas' ? enriched : enriched.filter((e) => e.item.category === category)),
    [enriched, category]
  );

  const ringRadius = 22;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const featuredOffset = ringCircumference * (1 - (nextFeatured?.pct ?? 0) / 100);

  return (
    <div className="max-w-[920px] mx-auto px-4 py-6 pb-24">
      {/* Carpeta troquelada estilo Dirección K */}
      <div className="relative mt-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-t-xl bg-[#F6CE6B] text-[#1D1A26] border-2 border-b-0 border-[#1D1A26] dark:border-[#FAF6EE]/30 text-xs font-black uppercase tracking-wider">
          <span>Colección de Logros</span>
          <span className="px-2 py-0.5 rounded bg-[#1D1A26] text-[#F6CE6B] text-[10px]">
            {unlockedTotal} / {totalCount}
          </span>
        </div>

        <div className="rounded-b-2xl rounded-tr-2xl bg-[#FFFDF6] dark:bg-[#1B1824] border-2 border-[#1D1A26] dark:border-[#FAF6EE]/25 shadow-[5px_5px_0_#1D1A26] dark:shadow-[5px_5px_0_#0A0810] p-4 sm:p-6 space-y-5">
          {/* Header + Next Featured Achievement */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b-2 border-dashed border-[#C7B9A5] dark:border-[#3A344B]">
            <div>
              <h1 className="text-2xl font-black text-[#1D1A26] dark:text-[#FFFDF6] tracking-tight">
                Logros
              </h1>
              <p className="text-xs font-semibold text-[#5A5268] dark:text-[#B9B2CA] mt-0.5">
                Cada logro desbloquea su emblema, su anuncio de voz y una tarjeta exclusiva para tu Perfil.
              </p>
            </div>

            {nextFeatured && (
              <div className="flex items-center gap-3 rounded-xl bg-[#1D1A26] dark:bg-[#252132] text-[#FFFDF6] px-4 py-3 border-2 border-[#1D1A26] dark:border-[#49425E] shrink-0">
                <svg width="52" height="52" viewBox="0 0 54 54" aria-hidden="true" className="shrink-0">
                  <circle cx="27" cy="27" r={ringRadius} fill="none" stroke="#3B354B" strokeWidth="5" />
                  <circle
                    cx="27"
                    cy="27"
                    r={ringRadius}
                    fill="none"
                    stroke="#F6CE6B"
                    strokeWidth="5"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={featuredOffset}
                    strokeLinecap="round"
                    transform="rotate(-90 27 27)"
                  />
                  <text
                    x="27"
                    y="31"
                    textAnchor="middle"
                    fill="#FFFDF6"
                    fontSize="11"
                    fontWeight="900"
                  >
                    {nextFeatured.pct}%
                  </text>
                </svg>
                <div className="min-w-0">
                  <div className="text-[10px] font-black uppercase tracking-wider text-[#F6CE6B]">
                    Próximo logro destacado
                  </div>
                  <div className="text-sm font-black truncate">{nextFeatured.item.title}</div>
                  <div className="text-[11px] text-[#C4BDD3]">
                    {Math.min(nextFeatured.current, nextFeatured.item.target)} / {nextFeatured.item.target} ·{' '}
                    {RARITY_META[nextFeatured.item.rarity].label}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Category filter pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar logros por categoría">
            {(['todas', 'constancia', 'aprendizaje', 'cursos', 'exploracion'] as const).map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`min-h-[44px] px-4 py-1.5 rounded-xl text-xs font-black uppercase tracking-wide border-2 transition-transform cursor-pointer ${
                    active
                      ? 'bg-[#1D1A26] text-[#FFFDF6] border-[#1D1A26] dark:bg-[#F6CE6B] dark:text-[#1D1A26] dark:border-[#F6CE6B] shadow-[2px_2px_0_#FF6B57]'
                      : 'bg-[#FAF4E6] dark:bg-[#252132] text-[#1D1A26] dark:text-[#DDD6EE] border-[#1D1A26]/30 dark:border-[#49425E]'
                  }`}
                >
                  {CATEGORY_LABELS[cat]}
                </button>
              );
            })}
          </div>

          {/* Grid of 26 Game-Crest Achievement Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(({ item, current, pct, unlocked }) => {
              const rm = RARITY_META[item.rarity];
              const dateLabel = formatShortDate(achievementUnlockedAt[item.id]);
              const isEquipped = equippedCardId === item.id;
              const smallR = 16;
              const smallC = 2 * Math.PI * smallR;
              const smallOffset = smallC * (1 - pct / 100);

              return (
                <article
                  key={item.id}
                  style={
                    unlocked
                      ? {
                          borderColor: item.colors.c1,
                          background: `radial-gradient(circle at 50% 26%, ${item.colors.c2} 0%, #161322 86%)`,
                        }
                      : undefined
                  }
                  className={`rounded-2xl p-4 flex flex-col items-center text-center justify-between gap-3 border-2 transition-transform ${
                    unlocked
                      ? 'text-[#FFFDF6] shadow-[4px_4px_0_#1D1A26] dark:shadow-[4px_4px_0_#0A0810]'
                      : 'bg-[#F4EFE4] dark:bg-[#221E2E] text-[#4E4759] dark:text-[#9D95B0] border-dashed border-[#1D1A26]/35 dark:border-[#49425E]'
                  }`}
                >
                  {/* Top rarity & status row */}
                  <div className="w-full flex items-center justify-between gap-2">
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border border-[#120E1C]"
                      style={{
                        backgroundColor: unlocked ? rm.badgeBg : '#DDD4C3',
                        color: unlocked ? rm.badgeText : '#4E4759',
                      }}
                    >
                      {rm.label}
                    </span>

                    {unlocked ? (
                      <span className="text-[10px] font-bold text-[#DDD6EE]">
                        {dateLabel ? `Logrado · ${dateLabel}` : 'Desbloqueado'}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold">
                        <Lock className="w-3 h-3" />
                        {Math.min(current, item.target)}/{item.target}
                      </span>
                    )}
                  </div>

                  {/* Crest Emblem */}
                  <div className="my-1 relative flex items-center justify-center">
                    <AchievementBadge artwork={item.id} unlocked={unlocked} size={96} />
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-1">
                    <h2 className="text-base font-black leading-tight">{item.title}</h2>
                    <p
                      className={`text-xs leading-snug ${
                        unlocked ? 'text-[#D6CFE6]' : 'text-[#665E73] dark:text-[#8E86A3]'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>

                  {/* Footer: Progress Ring (if locked) OR Replay + Equip Card (if unlocked) */}
                  {unlocked ? (
                    <div className="w-full flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          unlockAchievementAudio();
                          void preloadAchievementVoice(item.id);
                          setReplayId(item.id);
                        }}
                        className="flex-1 min-h-[42px] px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-[11px] font-black uppercase tracking-wide inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        title="Ver animación y escuchar anuncio"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        Ver
                      </button>
                      <button
                        type="button"
                        onClick={() => equipProfileCard(isEquipped ? null : item.id)}
                        className={`flex-1 min-h-[42px] px-2.5 py-1.5 rounded-xl border-2 border-[#120E1C] text-[11px] font-black uppercase tracking-wide inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                          isEquipped
                            ? 'bg-[#34D399] text-[#022C22]'
                            : 'bg-[#FFD644] text-[#120E1C]'
                        }`}
                      >
                        {isEquipped ? <Check className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
                        {isEquipped ? 'Equipada' : 'Equipar'}
                      </button>
                    </div>
                  ) : (
                    <div className="w-full flex items-center justify-center gap-2.5 pt-1">
                      <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true">
                        <circle
                          cx="20"
                          cy="20"
                          r={smallR}
                          fill="none"
                          stroke="currentColor"
                          strokeOpacity="0.2"
                          strokeWidth="4"
                        />
                        <circle
                          cx="20"
                          cy="20"
                          r={smallR}
                          fill="none"
                          stroke={item.colors.c1}
                          strokeWidth="4"
                          strokeDasharray={smallC}
                          strokeDashoffset={smallOffset}
                          strokeLinecap="round"
                          transform="rotate(-90 20 20)"
                        />
                        <text
                          x="20"
                          y="23"
                          textAnchor="middle"
                          fill="currentColor"
                          fontSize="9"
                          fontWeight="900"
                        >
                          {pct}%
                        </text>
                      </svg>
                      <span className="text-[11px] font-bold">
                        +{item.xpReward} XP al lograrlo
                      </span>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Replay / Celebration Modal */}
      <AchievementUnlockModal
        achievementId={replayId}
        onClose={() => setReplayId(null)}
      />
    </div>
  );
}
