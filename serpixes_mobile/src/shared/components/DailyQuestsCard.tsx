import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { Check, Flame, Gift, Swords, Zap } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { getTodayIso } from '../../core/storage/database';
import { useAppProgress } from '../../core/storage/useAppProgress';
import { playGameSfx } from '../../core/audio/sfxService';
import { ElasticProgressBar } from './ElasticProgressBar';
import { InteractiveByte } from './InteractiveByte';
import { SpringPressable } from './MotionPrimitives';
import { FlyingGemsOverlay } from './VisualEffects';
import { UI_COLORS } from '../theme/tokens';

interface QuestDef {
  id: string;
  title: string;
  current: number;
  target: number;
  rewardGems: number;
  accent: string;
  iconBg: string;
  icon: 'xp' | 'lesson' | 'practice';
}

/**
 * Vista completa de Misiones Diarias — Diseño #3 "Pastel Kawaii Vibrante"
 * A juego con el Pase Pro #6 (fondo degradado lavanda → rosa → menta + tarjetas perladas 3D).
 */
export const DailyQuestsCard = React.memo(function DailyQuestsCard({
  onRewardGems,
}: {
  onRewardGems?: () => void;
}) {
  const { progress, openUnitChest } = useAppProgress();
  const [gemBurstKey, setGemBurstKey] = useState(0);
  const today = getTodayIso();

  const quests = useMemo<QuestDef[]>(() => {
    const lessonsToday = Object.values(progress.lessons).filter(
      (l) => typeof l.completedAt === 'string' && l.completedAt.startsWith(today)
    ).length;
    const practicedToday =
      progress.dailyChallengeDate === today || progress.dailyXp >= 15 ? 1 : 0;

    return [
      {
        id: `daily_quest_${today}_xp30`,
        title: 'Gana 30 XP hoy',
        current: Math.min(30, progress.dailyXp),
        target: 30,
        rewardGems: 15,
        accent: UI_COLORS.success,
        iconBg: UI_COLORS.successBg,
        icon: 'xp',
      },
      {
        id: `daily_quest_${today}_lesson1`,
        title: 'Completa 1 lección hoy',
        current: Math.min(1, lessonsToday),
        target: 1,
        rewardGems: 20,
        accent: UI_COLORS.amber,
        iconBg: UI_COLORS.amberBg,
        icon: 'lesson',
      },
      {
        id: `daily_quest_${today}_practice1`,
        title: 'Entrena en Práctica o Reto',
        current: practicedToday,
        target: 1,
        rewardGems: 25,
        accent: UI_COLORS.violet,
        iconBg: UI_COLORS.violetBg,
        icon: 'practice',
      },
    ];
  }, [progress.dailyXp, progress.lessons, progress.dailyChallengeDate, today]);

  const claimedSet = useMemo(
    () => new Set(progress.claimedChests),
    [progress.claimedChests]
  );

  const completedCount = quests.filter((q) => claimedSet.has(q.id)).length;
  const bonusId = `daily_quest_${today}_bonus50`;
  const bonusClaimed = claimedSet.has(bonusId);
  const bonusReady = completedCount === quests.length && !bonusClaimed;

  const claimReward = (id: string, gems: number) => {
    openUnitChest(id, gems);
    playGameSfx('chest');
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    setGemBurstKey((k) => k + 1);
    onRewardGems?.();
  };

  return (
    <View style={styles.root}>
      {/* Fondo degradado Pastel Kawaii Vibrante */}
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <Svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100">
          <Defs>
            <LinearGradient id="kawaiiQuestsBg" x1="0" y1="0" x2="0.15" y2="1">
              <Stop offset="0%" stopColor={UI_COLORS.borderLight} />
              <Stop offset="52%" stopColor={UI_COLORS.pinkBg} />
              <Stop offset="100%" stopColor={UI_COLORS.successBg} />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100" height="100" fill="url(#kawaiiQuestsBg)" />
        </Svg>
      </View>

      <FlyingGemsOverlay triggerKey={gemBurstKey} />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Cabecera alegre con Byte */}
        <View style={styles.heroCard}>
          <View style={{ flex: 1, gap: 4 }}>
            <View style={styles.heroTopRow}>
              <View style={styles.counterPill}>
                <Text style={styles.counterText}>{completedCount} / 3 LISTAS</Text>
              </View>
            </View>
            <Text style={styles.heroTitle}>Misiones de Hoy</Text>
            <Text style={styles.heroSub}>
              Completa tus 3 metas diarias y llévate hasta +110 gemas para el Vestidor de Byte.
            </Text>
          </View>
          <InteractiveByte
            mood={completedCount === 3 ? 'fuego' : 'feliz'}
            size={76}
            phrases={[
              'Vamos por esas gemas.',
              `${completedCount} de 3 listas`,
              'Vamos, tú puedes hoy.',
            ]}
          />
        </View>

        {/* 3 Tarjetas perladas 3D de Misiones */}
        {quests.map((q) => {
          const claimed = claimedSet.has(q.id);
          const ready = q.current >= q.target && !claimed;
          const ratio = q.target > 0 ? Math.min(1, q.current / q.target) : 0;

          return (
            <View
              key={q.id}
              style={[
                styles.questCard,
                ready && styles.questCardReady,
              ]}
            >
              <View style={styles.questTop}>
                <View style={[styles.iconBox, { backgroundColor: q.iconBg }]}>
                  {q.icon === 'xp' && <Zap size={19} color={UI_COLORS.mintShadow} strokeWidth={2.5} />}
                  {q.icon === 'lesson' && <Flame size={19} color={UI_COLORS.amberShadow} strokeWidth={2.5} />}
                  {q.icon === 'practice' && <Swords size={19} color={UI_COLORS.violet} strokeWidth={2.5} />}
                </View>

                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={styles.questTitle}>{q.title}</Text>
                  <Text style={styles.questMeta}>
                    {claimed
                      ? 'Completada y cobrada'
                      : `${q.current} de ${q.target}`}
                  </Text>
                </View>

                <SpringPressable
                  disabled={!ready}
                  pressScale={0.93}
                  onPress={() => claimReward(q.id, q.rewardGems)}
                  style={[
                    styles.claimBtn,
                    claimed
                      ? styles.claimBtnDone
                      : ready
                      ? styles.claimBtnReady
                      : styles.claimBtnLocked,
                  ]}
                >
                  {claimed ? (
                    <Check size={16} color={UI_COLORS.mintShadow} strokeWidth={3} />
                  ) : (
                    <Text
                      style={[
                        styles.claimText,
                        { color: ready ? UI_COLORS.white : UI_COLORS.violetShadow },
                      ]}
                    >
                      {ready ? 'COBRAR' : `+${q.rewardGems} 💎`}
                    </Text>
                  )}
                </SpringPressable>
              </View>

              <ElasticProgressBar
                progress={ratio}
                height={10}
                color={claimed ? UI_COLORS.success : q.accent}
              />
            </View>
          );
        })}

        {/* Cofre Bonus final al completar las 3 misiones */}
        <SpringPressable
          disabled={!bonusReady}
          pressScale={0.97}
          onPress={() => claimReward(bonusId, 50)}
          style={[
            styles.bonusCard,
            bonusClaimed && styles.bonusCardClaimed,
          ]}
        >
          <View style={styles.bonusIconWrap}>
            <Gift size={24} color={UI_COLORS.white} strokeWidth={2.5} />
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={styles.bonusKicker}>
              {bonusClaimed
                ? 'COFRE BONUS COBRADO ✓'
                : bonusReady
                ? 'ABRIR COFRE'
                : 'COFRE BONUS DEL DÍA'}
            </Text>
            <Text style={styles.bonusTitle}>+50 gemas extra</Text>
            <Text style={styles.bonusSub}>
              {bonusClaimed
                ? 'Vuelve mañana por 3 misiones nuevas.'
                : 'Completa y cobra las 3 misiones de hoy.'}
            </Text>
          </View>
        </SpringPressable>
      </ScrollView>
    </View>
  );
});

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scroll: {
    padding: 16,
    gap: 12,
    paddingBottom: 32,
  },
  heroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: UI_COLORS.indigoLight,
    borderBottomWidth: 4,
    borderBottomColor: UI_COLORS.indigoSoft,
    padding: 16,
  },
  heroTopRow: {
    flexDirection: 'row',
  },
  counterPill: {
    backgroundColor: UI_COLORS.violetBg,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  counterText: {
    color: UI_COLORS.violetShadow,
    fontSize: 10.5,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  heroTitle: {
    color: UI_COLORS.bgIndigoDeep,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: -0.4,
  },
  heroSub: {
    color: UI_COLORS.borderViolet,
    fontSize: 12.5,
    lineHeight: 18,
    fontWeight: '600',
  },
  questCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: UI_COLORS.indigoLight,
    borderBottomWidth: 4,
    borderBottomColor: UI_COLORS.indigoSoft,
    padding: 14,
    gap: 11,
  },
  questCardReady: {
    borderColor: UI_COLORS.success,
    borderBottomColor: UI_COLORS.mintShadow,
  },
  questTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  questTitle: {
    color: UI_COLORS.bgIndigoDeep,
    fontSize: 15,
    fontWeight: '800',
  },
  questMeta: {
    color: UI_COLORS.inkSubtle,
    fontSize: 12,
    fontWeight: '700',
  },
  claimBtn: {
    minWidth: 74,
    height: 36,
    borderRadius: 13,
    paddingHorizontal: 11,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderBottomWidth: 3,
  },
  claimBtnReady: {
    backgroundColor: UI_COLORS.success,
    borderColor: UI_COLORS.success,
    borderBottomColor: UI_COLORS.mintShadow,
  },
  claimBtnLocked: {
    backgroundColor: UI_COLORS.indigoBg,
    borderColor: UI_COLORS.indigoLight,
    borderBottomColor: UI_COLORS.indigoSoft,
  },
  claimBtnDone: {
    backgroundColor: UI_COLORS.successBg,
    borderColor: UI_COLORS.tealLight,
    borderBottomColor: UI_COLORS.tealLight,
  },
  claimText: {
    fontSize: 12,
    fontWeight: '900',
  },
  bonusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    backgroundColor: UI_COLORS.violet,
    borderRadius: 24,
    borderBottomWidth: 5,
    borderBottomColor: UI_COLORS.violetShadow,
    padding: 16,
    marginTop: 4,
  },
  bonusCardClaimed: {
    backgroundColor: UI_COLORS.success,
    borderBottomColor: UI_COLORS.mintShadow,
  },
  bonusIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bonusKicker: {
    color: UI_COLORS.yellow,
    fontSize: 10.5,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  bonusTitle: {
    color: UI_COLORS.white,
    fontSize: 18,
    fontWeight: '900',
  },
  bonusSub: {
    color: 'rgba(255, 255, 255, 0.88)',
    fontSize: 12,
    fontWeight: '600',
  },
});
