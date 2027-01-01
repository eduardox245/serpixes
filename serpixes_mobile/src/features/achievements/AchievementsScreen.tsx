import React, { useCallback, useMemo, useState } from 'react';
import { FlatList, Image, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Award, Check, Gift, Lock, Sparkles, Users, X } from 'lucide-react-native';
import { ACHIEVEMENTS_CATALOG } from '../../content/catalogLoader';
import { useAppProgress } from '../../core/storage/useAppProgress';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { DailyQuestsCard } from '../../shared/components/DailyQuestsCard';
import { ElasticProgressBar } from '../../shared/components/ElasticProgressBar';
import {
  FloatingBob,
  ScreenTransition,
  SpringPressable,
} from '../../shared/components/MotionPrimitives';
import { SocialScreen } from '../social/SocialScreen';
import {
  AchievementBadge,
  TIER_V3_PALETTE,
  getAchievementMeta,
} from './AchievementBadge';
import { AchievementUnlockModal } from './AchievementUnlockModal';
import { UI_COLORS } from '../../shared/theme/tokens';

const TROPHY_SPRITE = require('../../../assets/path/trophy.png');

type AchievementItem = (typeof ACHIEVEMENTS_CATALOG)[number];

/**
 * Vitrina coleccionable 3×N con tus propias medallas (AchievementBadge),
 * conservando sus animaciones y sonido al tocarlas (AchievementUnlockModal).
 */
const AchievementTile = React.memo(function AchievementTile({
  ach,
  unlocked,
  onPress,
}: {
  ach: AchievementItem;
  unlocked: boolean;
  onPress: (id: string) => void;
}) {
  const { palette } = useSelvaTheme();
  const meta = getAchievementMeta(ach.id);
  const tier = TIER_V3_PALETTE[meta.rarity];

  return (
    <SpringPressable
      onPress={() => onPress(ach.id)}
      pressScale={0.94}
      containerStyle={styles.tileSlot}
      style={[
        styles.tileCard,
        {
          backgroundColor: palette.surface,
          borderColor: unlocked ? tier.c1 : palette.border,
          borderBottomWidth: 4,
          borderBottomColor: unlocked ? tier.c1 : palette.borderStrong,
        },
      ]}
    >
      <View
        style={[
          styles.rankDot,
          { backgroundColor: unlocked ? tier.c1 : `${tier.c1}28` },
        ]}
      >
        <Text
          style={[
            styles.rankDotText,
            { color: unlocked ? UI_COLORS.bgObsidian : tier.c1 },
          ]}
        >
          {tier.label.toUpperCase()}
        </Text>
      </View>

      <AchievementBadge artwork={ach.id} unlocked={unlocked} size={62} />

      <Text style={[styles.tileTitle, { color: palette.text }]} numberOfLines={2}>
        {ach.title}
      </Text>

      <View style={styles.tileFoot}>
        {unlocked ? (
          <View style={styles.doneRow}>
            <Check size={11} color={UI_COLORS.mintBright} strokeWidth={3} />
            <Text style={styles.doneText}>LISTO</Text>
          </View>
        ) : (
          <Text style={[styles.rewardMini, { color: UI_COLORS.cyan }]}>
            +{ach.rewardGems} gemas
          </Text>
        )}
      </View>
    </SpringPressable>
  );
});

export function AchievementsScreen() {
  const { palette } = useSelvaTheme();
  const { progress } = useAppProgress();
  const [subTab, setSubTab] = useState<'quests' | 'achievements' | 'social'>('achievements');
  const [previewAchId, setPreviewAchId] = useState<string | null>(null);
  const [lockedDetailAch, setLockedDetailAch] = useState<AchievementItem | null>(null);

  const unlockedSet = useMemo(
    () => new Set(progress.unlockedAchievements),
    [progress.unlockedAchievements]
  );
  const unlockedCount = unlockedSet.size;
  const total = ACHIEVEMENTS_CATALOG.length;

  const nextAch = useMemo(
    () => ACHIEVEMENTS_CATALOG.find((a) => !unlockedSet.has(a.id)) ?? ACHIEVEMENTS_CATALOG[0],
    [unlockedSet]
  );

  const handleTilePress = useCallback(
    (id: string) => {
      if (unlockedSet.has(id)) {
        setPreviewAchId(id);
      } else {
        const found = ACHIEVEMENTS_CATALOG.find((a) => a.id === id) ?? null;
        setLockedDetailAch(found);
      }
    },
    [unlockedSet]
  );

  const renderItem = useCallback(
    ({ item }: { item: AchievementItem }) => (
      <AchievementTile
        ach={item}
        unlocked={unlockedSet.has(item.id)}
        onPress={handleTilePress}
      />
    ),
    [unlockedSet, handleTilePress]
  );

  return (
    <View style={[styles.root, { backgroundColor: palette.bg }]}>
      <View style={styles.segmentWrap}>
        <View style={[styles.segmentTrack, { backgroundColor: palette.surfaceAlt }]}>
          <SpringPressable
            onPress={() => setSubTab('quests')}
            pressScale={0.96}
            containerStyle={styles.segSlot}
            style={[
              styles.segBtn,
              subTab === 'quests' && [
                styles.segBtnActive,
                { backgroundColor: palette.surface },
              ],
            ]}
          >
            <Gift
              size={14}
              color={subTab === 'quests' ? UI_COLORS.pink : palette.textMuted}
            />
            <Text
              style={[
                styles.segText,
                { color: subTab === 'quests' ? palette.text : palette.textMuted },
              ]}
            >
              Misiones
            </Text>
          </SpringPressable>

          <SpringPressable
            onPress={() => setSubTab('achievements')}
            pressScale={0.96}
            containerStyle={styles.segSlot}
            style={[
              styles.segBtn,
              subTab === 'achievements' && [
                styles.segBtnActive,
                { backgroundColor: palette.surface },
              ],
            ]}
          >
            <Award
              size={14}
              color={subTab === 'achievements' ? UI_COLORS.amber : palette.textMuted}
            />
            <Text
              style={[
                styles.segText,
                { color: subTab === 'achievements' ? palette.text : palette.textMuted },
              ]}
            >
              Medallas
            </Text>
          </SpringPressable>

          <SpringPressable
            onPress={() => setSubTab('social')}
            pressScale={0.96}
            containerStyle={styles.segSlot}
            style={[
              styles.segBtn,
              subTab === 'social' && [
                styles.segBtnActive,
                { backgroundColor: palette.surface },
              ],
            ]}
          >
            <Users
              size={14}
              color={subTab === 'social' ? UI_COLORS.skyBright : palette.textMuted}
            />
            <Text
              style={[
                styles.segText,
                { color: subTab === 'social' ? palette.text : palette.textMuted },
              ]}
            >
              Ligas
            </Text>
          </SpringPressable>
        </View>
      </View>

      {subTab === 'quests' ? (
        <ScreenTransition key="quests-sub" direction="left">
          <DailyQuestsCard />
        </ScreenTransition>
      ) : subTab === 'social' ? (
        <ScreenTransition key="social-sub" direction="right">
          <SocialScreen />
        </ScreenTransition>
      ) : (
        <ScreenTransition key="ach-sub" direction="left">
          <FlatList
            data={ACHIEVEMENTS_CATALOG}
            keyExtractor={(item) => item.id}
            numColumns={3}
            columnWrapperStyle={styles.gridRow}
            renderItem={renderItem}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
            initialNumToRender={9}
            maxToRenderPerBatch={9}
            windowSize={5}
            removeClippedSubviews
            ListHeaderComponent={
              <View style={styles.headerStack}>
                {/* Resumen Salón de Trofeos */}
                <View
                  style={[
                    styles.summaryCard,
                    {
                      backgroundColor: palette.surface,
                      borderColor: palette.border,
                      borderBottomWidth: 4,
                      borderBottomColor: palette.borderStrong,
                    },
                  ]}
                >
                  <View style={styles.summaryTop}>
                    <FloatingBob amplitude={4} duration={2300}>
                      <Image source={TROPHY_SPRITE} style={styles.trophyImg} resizeMode="contain" />
                    </FloatingBob>
                    <View style={styles.summaryInfo}>
                      <Text style={[styles.title, { color: palette.text }]}>
                        {unlockedCount} de {total} medallas
                      </Text>
                      <Text style={[styles.sub, { color: palette.textMuted }]}>
                        Consigue medallas para ver su animación y sonido. Toca cualquiera para ver cómo ganarla.
                      </Text>
                    </View>
                  </View>
                  <ElasticProgressBar
                    progress={total > 0 ? unlockedCount / total : 0}
                    height={9}
                    color={palette.primary}
                  />
                </View>

                {/* Próximo desbloqueo destacado */}
                {nextAch && (
                  <SpringPressable
                    onPress={() => handleTilePress(nextAch.id)}
                    pressScale={0.97}
                    style={[
                      styles.nextCard,
                      {
                        backgroundColor: palette.surface,
                        borderColor: palette.border,
                        borderBottomWidth: 4,
                        borderBottomColor: palette.borderStrong,
                      },
                    ]}
                  >
                    <AchievementBadge artwork={nextAch.id} unlocked={false} size={52} />
                    <View style={{ flex: 1, gap: 2 }}>
                      <View style={styles.nextKickerRow}>
                        <Sparkles size={11} color={UI_COLORS.cyan} />
                        <Text style={styles.nextKicker}>PRÓXIMO DESBLOQUEO</Text>
                      </View>
                      <Text style={[styles.nextTitle, { color: palette.text }]}>
                        {nextAch.title}
                      </Text>
                      <Text style={[styles.nextDesc, { color: palette.textMuted }]} numberOfLines={2}>
                        {nextAch.description}
                      </Text>
                    </View>
                  </SpringPressable>
                )}
              </View>
            }
          />
        </ScreenTransition>
      )}

      {previewAchId !== null && (
        <AchievementUnlockModal
          achievementId={previewAchId}
          onClose={() => setPreviewAchId(null)}
        />
      )}

      {/* Tarjeta limpia para medallas bloqueadas (sin revelar la animación de desbloqueo) */}
      {lockedDetailAch !== null && (
        <Modal
          visible
          transparent
          animationType="fade"
          onRequestClose={() => setLockedDetailAch(null)}
        >
          <Pressable
            style={styles.lockedBackdrop}
            onPress={() => setLockedDetailAch(null)}
          >
            <Pressable
              onPress={(e) => e.stopPropagation()}
              style={[
                styles.lockedCard,
                {
                  backgroundColor: palette.surface,
                  borderColor: palette.border,
                  borderBottomColor: palette.borderStrong,
                },
              ]}
            >
              <View style={styles.lockedTopRow}>
                <View style={[styles.lockedPill, { backgroundColor: palette.surfaceAlt }]}>
                  <Lock size={12} color={palette.textMuted} />
                  <Text style={[styles.lockedPillText, { color: palette.textMuted }]}>
                    MEDALLA BLOQUEADA
                  </Text>
                </View>
                <Pressable
                  onPress={() => setLockedDetailAch(null)}
                  accessibilityLabel="Cerrar detalle de medalla"
                  style={styles.lockedClose}
                >
                  <X size={18} color={palette.textMuted} />
                </Pressable>
              </View>

              <AchievementBadge artwork={lockedDetailAch.id} unlocked={false} size={86} />

              <Text style={[styles.lockedTitle, { color: palette.text }]}>
                {lockedDetailAch.title}
              </Text>
              <Text style={[styles.lockedDesc, { color: palette.textMuted }]}>
                {lockedDetailAch.description}
              </Text>

              <View style={[styles.lockedReward, { backgroundColor: palette.surfaceAlt }]}>
                <Text style={[styles.lockedRewardText, { color: palette.primary }]}>
                  Recompensa al lograrlo: +{lockedDetailAch.rewardGems} gemas
                </Text>
              </View>
            </Pressable>
          </Pressable>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  segmentWrap: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 6 },
  segmentTrack: {
    flexDirection: 'row',
    borderRadius: 14,
    padding: 4,
    gap: 4,
  },
  segSlot: { flex: 1 },
  segBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 9,
    borderRadius: 11,
  },
  segBtnActive: {
    elevation: 2,
  },
  segText: { fontSize: 13, fontWeight: '800' },
  content: { padding: 14, paddingTop: 8, gap: 10, paddingBottom: 32 },
  headerStack: { gap: 10, marginBottom: 4 },
  summaryCard: {
    borderRadius: 20,
    borderWidth: 1.5,
    padding: 15,
    gap: 12,
  },
  summaryTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  trophyImg: { width: 54, height: 54 },
  summaryInfo: { flex: 1, gap: 2 },
  kicker: { fontSize: 10, fontWeight: '900', letterSpacing: 0.9 },
  title: { fontSize: 19, fontWeight: '900', letterSpacing: -0.3 },
  sub: { fontSize: 12, fontWeight: '600' },
  nextCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 18,
    borderWidth: 1.5,
    padding: 12,
  },
  nextKickerRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  nextKicker: { color: UI_COLORS.cyan, fontSize: 9.5, fontWeight: '900', letterSpacing: 0.7 },
  nextTitle: { fontSize: 14.5, fontWeight: '900' },
  nextDesc: { fontSize: 11.5, lineHeight: 16, fontWeight: '600' },
  gridRow: { gap: 9 },
  tileSlot: { flex: 1 },
  tileCard: {
    flex: 1,
    borderRadius: 18,
    borderWidth: 1.5,
    paddingVertical: 11,
    paddingHorizontal: 7,
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 148,
    gap: 6,
  },
  rankDot: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 99,
  },
  rankDotText: { fontSize: 8.5, fontWeight: '900', letterSpacing: 0.5 },
  tileTitle: {
    fontSize: 11.5,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 14.5,
  },
  tileFoot: { marginTop: 2 },
  doneRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  doneText: { color: UI_COLORS.mintBright, fontSize: 10, fontWeight: '900' },
  rewardMini: { fontSize: 10, fontWeight: '800' },
  lockedBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 17, 38, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  lockedCard: {
    width: '100%',
    maxWidth: 330,
    borderRadius: 26,
    borderWidth: 1.5,
    borderBottomWidth: 5,
    padding: 20,
    alignItems: 'center',
    gap: 10,
  },
  lockedTopRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lockedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  lockedPillText: {
    fontSize: 10.5,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  lockedClose: {
    padding: 4,
  },
  lockedTitle: {
    fontSize: 19,
    fontWeight: '900',
    textAlign: 'center',
    marginTop: 4,
  },
  lockedDesc: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    fontWeight: '600',
  },
  lockedReward: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
    marginTop: 4,
  },
  lockedRewardText: {
    fontSize: 12.5,
    fontWeight: '800',
  },
});
