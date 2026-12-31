import React, { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import {
  BookOpen,
  Check,
  ChevronDown,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react-native';
import { getCourseById } from '../../content/catalogLoader';
import { splitExercisesIntoBlocks, type LessonData, type UnitData } from '../../content/types';
import { playGameSfx } from '../../core/audio/sfxService';
import { getTodayIso } from '../../core/storage/database';
import { useAppProgress } from '../../core/storage/useAppProgress';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { RADIUS, TOUCH_MIN } from '../../shared/theme/tokens';
import { ByteWidget } from '../../shared/components/ByteWidget';
import { InteractiveByte } from '../../shared/components/InteractiveByte';
import { TactileButton } from '../../shared/components/TactileButton';
import {
  FloatingBob,
  PopOnChange,
  SpringPressable,
} from '../../shared/components/MotionPrimitives';
import { CourseIcon, getCourseVisualTheme } from '../../shared/components/CourseEmblem';
import {
  GemCrystalSprite,
  StreakFlameSprite,
  XpBoltSprite,
} from '../../shared/components/GameHudSprites';
import { StreakCalendarModal } from '../../shared/components/StreakCalendarModal';
import {
  FlyingGemsOverlay,
  ShimmerBarOverlay,
} from '../../shared/components/VisualEffects';
import { DailyChallengeModal } from '../practice/DailyChallengeModal';
import { ProPassModal } from '../profile/ProPassModal';
import { FloatingProOrbButton } from '../../shared/components/FloatingProOrbButton';
import { CourseSelectorModal } from './CourseSelectorModal';
import { UnitGuideModal } from './UnitGuideModal';

const CHEST_SPRITE = require('../../../assets/path/chest.png');
const TROPHY_SPRITE = require('../../../assets/path/trophy.png');
const CODE_PROP_SPRITE = require('../../../assets/path/code-prop.png');

interface LearningPathScreenProps {
  onOpenLesson: (lesson: LessonData, startBlockIndex: number) => void;
}

// Símbolos de código reales flotantes por curso (sutiles y alegres)
const COURSE_CODE_TOKENS: Record<string, string[]> = {
  python: ['def()', 'print()', 'for x in', '[1, 2]', 'import'],
  javascript: ['const', '=> { }', 'async', '===', 'JSON'],
  typescript: ['interface', ': string', 'type T', '<T>', 'readonly'],
  html: ['<div>', '<h1>', '<button>', '</>', 'class=""'],
  css: ['display:', 'flex', 'gap: 12', ':hover', 'grid'],
  react: ['useState()', '<App />', 'props', 'JSX', 'useEffect'],
  sql: ['SELECT *', 'FROM', 'WHERE', 'JOIN', 'COUNT()'],
  nosql: ['{ _id }', 'find()', '$match', 'doc', 'index'],
  git: ['git init', 'commit', 'branch', 'merge', 'push'],
  terminal: ['$_', 'ls -la', 'cd ..', 'mkdir', 'grep'],
  java: ['class', 'public', 'void', 'new ()', 'List<>'],
  csharp: ['namespace', 'async', 'var x', 'LINQ', '=>'],
  cpp: ['#include', 'std::', 'int*', 'vector', 'return 0'],
  go: ['func()', 'go fn', 'chan', 'struct', ':= '],
  rust: ['fn main()', 'let mut', 'Result', 'match', '&str'],
  kotlin: ['fun ()', 'val x', 'data class', '?.', 'when'],
  swift: ['func', 'let', 'struct', 'View', '@State'],
  node: ['req, res', 'export', 'npm run', 'http', 'fs'],
  api: ['GET /', '200 OK', 'JSON', 'POST', 'Bearer'],
  security: ['HTTPS', 'hash()', 'JWT', 'OAuth', 'TLS'],
  algorithms: ['O(n)', 'sort()', 'tree', 'BFS', 'stack'],
  datastructures: ['Map<>', 'Queue', 'Node*', 'Graph', 'Set'],
};

function FloatingCodeAtmosphere({
  courseId,
  accent,
  isDark,
}: {
  courseId: string;
  accent: string;
  isDark: boolean;
}) {
  const tokens = COURSE_CODE_TOKENS[courseId] ?? ['</>', '{ }', 'fn()', 'true', '01'];
  const floatY = useSharedValue(0);

  useEffect(() => {
    floatY.value = withRepeat(
      withSequence(
        withTiming(-7, { duration: 2400, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 2400, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      false
    );
  }, [floatY]);

  const driftStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatY.value }],
  }));

  const spots = [
    { top: 118, right: 16, rotate: '6deg' },
    { top: 270, left: 14, rotate: '-6deg' },
    { top: 430, right: 18, rotate: '-4deg' },
    { top: 590, left: 18, rotate: '5deg' },
    { top: 740, right: 20, rotate: '-5deg' },
  ];

  return (
    <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, driftStyle]}>
      {tokens.slice(0, 5).map((tok, idx) => {
        const s = spots[idx];
        return (
          <View
            key={`${courseId}-${tok}`}
            style={{
              position: 'absolute',
              top: s.top,
              left: s.left,
              right: s.right,
              transform: [{ rotate: s.rotate }],
              backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : `${accent}14`,
              borderColor: isDark ? 'rgba(255,255,255,0.08)' : `${accent}26`,
              borderWidth: 1,
              borderRadius: 10,
              paddingHorizontal: 9,
              paddingVertical: 4,
            }}
          >
            <Text
              style={{
                fontFamily: 'monospace',
                fontSize: 11,
                fontWeight: '700',
                color: isDark ? 'rgba(248,250,255,0.22)' : `${accent}70`,
              }}
            >
              {tok}
            </Text>
          </View>
        );
      })}
    </Animated.View>
  );
}

// Curva en S suave estilo estudio (desplazamiento horizontal en px desde el centro)
const S_CURVE_X = [0, -48, -72, -32, 36, 72, 42, 0];

const UNIT_PALETTE_MIMO = [
  { bg: '#3C3F70', shadow: '#2B2E59', lightBg: '#6D3BD6', lightShadow: '#5225B3' },
  { bg: '#483878', shadow: '#312357', lightBg: '#7E4BDB', lightShadow: '#5A2EC2' },
  { bg: '#38467A', shadow: '#25315C', lightBg: '#4F46E5', lightShadow: '#3730A3' },
  { bg: '#4E396D', shadow: '#35254D', lightBg: '#9333EA', lightShadow: '#6B21A8' },
];

export function LearningPathScreen({ onOpenLesson }: LearningPathScreenProps) {
  const { palette, mode, toggleMode } = useSelvaTheme();
  const { progress, selectCourse, openUnitChest, openDailyChest } = useAppProgress();
  const [courseModalOpen, setCourseModalOpen] = useState(false);
  const [streakModalOpen, setStreakModalOpen] = useState(false);
  const [dailyChallengeOpen, setDailyChallengeOpen] = useState(false);
  const [proModalOpen, setProModalOpen] = useState(false);
  const [guideUnit, setGuideUnit] = useState<UnitData | null>(null);
  const [gemBurstKey, setGemBurstKey] = useState(0);

  const activeCourse = getCourseById(progress.activeCourseId);
  const courseVisual = getCourseVisualTheme(activeCourse.config.id);
  const allLessons = activeCourse.units.flatMap((u) => u.lessons);
  const dailyChestClaimed = progress.dailyChestClaimedDate === getTodayIso();

  let activeLesson: LessonData = allLessons[allLessons.length - 1];
  let activeStartBlock = 0;
  for (const lesson of allLessons) {
    const rec = progress.lessons[lesson.id];
    const totalBlocks = splitExercisesIntoBlocks(lesson.exercises).length;
    if (!rec?.completedAt) {
      activeLesson = lesson;
      activeStartBlock = Math.min(rec?.completedBlocks ?? 0, totalBlocks - 1);
      break;
    }
  }

  const activeTotalBlocks = splitExercisesIntoBlocks(activeLesson.exercises).length;
  const activeSavedBlocks = progress.lessons[activeLesson.id]?.completedBlocks ?? 0;
  const isResumingBlock = activeSavedBlocks > 0 && activeSavedBlocks < activeTotalBlocks;

  const dailyRatio = Math.min(1, progress.dailyXp / Math.max(1, progress.profile.dailyGoalXp));

  const ctaLabel = isResumingBlock
    ? `CONTINUAR BLOQUE ${activeStartBlock + 1} DE ${activeTotalBlocks}`
    : `EMPEZAR LECCIÓN ${activeLesson.order}`;

  const isLessonUnlocked = (lessonIdx: number): boolean => {
    if (lessonIdx === 0) return true;
    const prevLesson = allLessons[lessonIdx - 1];
    return Boolean(progress.lessons[prevLesson.id]?.completedAt);
  };

  let runningIndex = 0;

  return (
    <View style={[styles.root, { backgroundColor: palette.bg }]}>
      {/* Atmósfera radial sutil del curso activo */}
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <Svg width="100%" height="100%">
          <Defs>
            <RadialGradient id="courseGlow" cx="50%" cy="28%" rx="65%" ry="42%">
              <Stop
                offset="0%"
                stopColor={courseVisual.bg}
                stopOpacity={mode === 'dark' ? '0.16' : '0.07'}
              />
              <Stop offset="100%" stopColor={palette.bg} stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill="url(#courseGlow)" />
        </Svg>
      </View>

      {/* Símbolos de programación reales del curso flotando suavemente */}
      <FloatingCodeAtmosphere
        courseId={activeCourse.config.id}
        accent={courseVisual.bg}
        isDark={mode === 'dark'}
      />

      <FlyingGemsOverlay triggerKey={gemBurstKey} />
      {/* HUD superior estilo Duolingo: limpio, sin cajas grises ni bordes pesados */}
      <View
        style={[
          styles.topBar,
          { backgroundColor: palette.surface, borderBottomColor: palette.border },
        ]}
      >
        <SpringPressable
          onPress={() => setCourseModalOpen(true)}
          accessibilityRole="button"
          accessibilityLabel="Cambiar de curso"
          pressScale={0.94}
          style={styles.courseTrigger}
        >
          <View style={[styles.courseFlagShadow, { backgroundColor: courseVisual.shadow }]}>
            <View style={[styles.courseFlag, { backgroundColor: courseVisual.bg }]}>
              <View style={styles.courseFlagSheen} pointerEvents="none" />
              <CourseIcon courseId={activeCourse.config.id} size={17} color="#FFFFFF" />
            </View>
          </View>
          <Text style={[styles.courseName, { color: palette.text }]} numberOfLines={1}>
            {activeCourse.config.shortTitle}
          </Text>
          <ChevronDown size={15} color={palette.textMuted} strokeWidth={2.8} />
        </SpringPressable>

        <View style={styles.topStats}>
          <SpringPressable
            onPress={() => setStreakModalOpen(true)}
            accessibilityRole="button"
            accessibilityLabel="Ver racha y personalidades de Byte"
            pressScale={0.9}
            style={styles.hudStat}
          >
            <StreakFlameSprite size={24} active={progress.streakDays > 0} />
            <PopOnChange value={progress.streakDays}>
              <Text
                style={[
                  styles.hudStatText,
                  { color: progress.streakDays > 0 ? '#EA580C' : palette.textMuted },
                ]}
              >
                {progress.streakDays}
              </Text>
            </PopOnChange>
          </SpringPressable>

          <View style={styles.hudStat}>
            <GemCrystalSprite size={23} />
            <PopOnChange value={progress.gems}>
              <Text style={[styles.hudStatText, { color: '#0284C7' }]}>{progress.gems}</Text>
            </PopOnChange>
          </View>

          <SpringPressable
            onPress={toggleMode}
            accessibilityRole="button"
            accessibilityLabel={mode === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            pressScale={0.86}
            style={styles.themeIconBtn}
          >
            {mode === 'dark' ? (
              <Sun size={20} color="#FBBF24" strokeWidth={2.4} />
            ) : (
              <Moon size={19} color={palette.textMuted} strokeWidth={2.4} />
            )}
          </SpringPressable>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Barra de meta diaria estilo juego (integrada sin caja de tarjeta, con cofre sprite real) */}
        <View style={styles.dailyHudRow}>
          <XpBoltSprite size={24} />
          <View style={styles.dailyBarCol}>
            <View style={styles.dailyLabelRow}>
              <Text style={[styles.dailyLabel, { color: palette.textMuted }]}>META DIARIA</Text>
              <Text style={[styles.dailyXpText, { color: palette.text }]}>
                {progress.dailyXp} / {progress.profile.dailyGoalXp} XP
              </Text>
            </View>
            <View style={[styles.glossTrack, { backgroundColor: palette.trackBg }]}>
              <View
                style={[
                  styles.glossFill,
                  {
                    width: `${Math.max(dailyRatio > 0 ? 8 : 0, Math.round(dailyRatio * 100))}%`,
                    backgroundColor: dailyRatio >= 1 ? '#19E3A0' : '#F59E0B',
                    overflow: 'hidden',
                  },
                ]}
              >
                <View style={styles.glossShine} />
                <ShimmerBarOverlay active={dailyRatio > 0} />
              </View>
            </View>
          </View>

          <Pressable
            disabled={dailyChestClaimed}
            onPress={() => {
              openDailyChest();
              playGameSfx('chest');
              setGemBurstKey((k) => k + 1);
            }}
            accessibilityRole="button"
            accessibilityLabel={
              dailyChestClaimed ? 'Cofre diario reclamado' : 'Abrir cofre diario (+20 gemas)'
            }
            style={({ pressed }) => [
              styles.dailyChestSpriteBtn,
              dailyChestClaimed && styles.dailyChestDone,
              pressed && !dailyChestClaimed && styles.nodePressed,
            ]}
          >
            <Image source={CHEST_SPRITE} style={styles.dailyChestImg} resizeMode="contain" />
            {!dailyChestClaimed && (
              <View style={styles.dailyChestTag}>
                <Text style={styles.dailyChestTagText}>+20</Text>
              </View>
            )}
          </Pressable>
        </View>

        {/* Camino abierto en S por unidades (sin cajas alrededor, con sprites propios) */}
        {activeCourse.units.map((unit: UnitData) => {
          const unitLessonsDone = unit.lessons.every((l) =>
            Boolean(progress.lessons[l.id]?.completedAt)
          );
          const chestClaimed = progress.claimedChests.includes(unit.id);
          const unitTheme = UNIT_PALETTE_MIMO[(unit.order - 1) % UNIT_PALETTE_MIMO.length];
          const unitAccent =
            mode === 'dark'
              ? {
                  bg: '#13151F',
                  shadow: courseVisual.bg,
                  nodeBg: courseVisual.bg,
                  nodeShadow: courseVisual.shadow,
                }
              : {
                  bg: unitTheme.lightBg,
                  shadow: unitTheme.lightShadow,
                  nodeBg: courseVisual.bg,
                  nodeShadow: courseVisual.shadow,
                };

          const completedInUnit = unit.lessons.filter((l) =>
            Boolean(progress.lessons[l.id]?.completedAt)
          ).length;
          const unitPct =
            unit.lessons.length > 0 ? Math.round((completedInUnit / unit.lessons.length) * 100) : 0;

          return (
            <View key={unit.id} style={styles.unitBlock}>
              {/* Tarjeta de Módulo Obsidiana con acento del curso activo */}
              <View
                style={[
                  styles.unitBanner,
                  {
                    backgroundColor: unitAccent.bg,
                    borderWidth: mode === 'dark' ? 1.5 : 0,
                    borderColor: mode === 'dark' ? `${courseVisual.bg}66` : 'transparent',
                    borderBottomColor: unitAccent.shadow,
                  },
                ]}
              >
                <View style={styles.unitBannerText}>
                  <Text
                    style={[
                      styles.unitKicker,
                      mode === 'dark' && { color: courseVisual.accent },
                    ]}
                  >
                    MÓDULO {unit.order} · {unitPct} %
                  </Text>
                  <Text style={styles.unitTitle}>{unit.title}</Text>
                  <View style={styles.unitProgTrack}>
                    <View
                      style={[
                        styles.unitProgFill,
                        {
                          width: `${Math.max(unitPct > 0 ? 10 : 0, unitPct)}%`,
                          backgroundColor: '#00E676',
                        },
                      ]}
                    />
                  </View>
                </View>
                <SpringPressable
                  onPress={() => setGuideUnit(unit)}
                  accessibilityRole="button"
                  accessibilityLabel={`Abrir guía del módulo ${unit.order}`}
                  pressScale={0.92}
                  style={styles.unitGuideBtn}
                >
                  <BookOpen size={15} color="#FFFFFF" strokeWidth={2.4} />
                  <Text style={styles.unitGuideText}>GUÍA</Text>
                </SpringPressable>
                <View style={styles.unitEmblemBox}>
                  <CourseIcon courseId={activeCourse.config.id} size={22} color="#FFFFFF" />
                </View>
              </View>

              {/* Camino abierto estilo Mimo con línea vertical luminosa */}
              <View style={styles.openPathStage}>
                <View
                  pointerEvents="none"
                  style={[styles.verticalTrack, { backgroundColor: palette.border }]}
                />
                {unitPct > 0 && (
                  <View
                    pointerEvents="none"
                    style={[
                      styles.verticalTrack,
                      {
                        height: `${Math.min(100, unitPct)}%`,
                        bottom: undefined,
                        backgroundColor: '#19E3A0',
                        opacity: 0.75,
                      },
                    ]}
                  />
                )}
                {unit.lessons.map((lesson, idxInUnit) => {
                  const globalIdx = runningIndex++;
                  const rec = progress.lessons[lesson.id];
                  const totalBlocks = splitExercisesIntoBlocks(lesson.exercises).length;
                  const doneBlocks = rec?.completedBlocks ?? 0;
                  const completed = Boolean(rec?.completedAt);
                  const unlocked = isLessonUnlocked(globalIdx);
                  const isActive = lesson.id === activeLesson.id;
                  const offsetX = S_CURVE_X[idxInUnit % S_CURVE_X.length];

                  // Colocar a Byte en el lado libre opuesto a la lección activa
                  const showByteLeft = isActive && offsetX >= 0;
                  const showByteRight = isActive && offsetX < 0;

                  // Colocar el sprite de laptop/código en el lado libre de la lección 3 (si no choca con Byte)
                  const showCodeProp = !isActive && idxInUnit === 2;
                  const codePropOnRight = offsetX <= 0;

                  return (
                    <View key={lesson.id} style={styles.stepSlot}>
                      {/* Mascota Byte interactiva al tacto según tu situación real del día */}
                      {showByteLeft && (
                        <View style={[styles.sideCompanion, styles.sideLeft]}>
                          <InteractiveByte
                            mood={
                              progress.dailyXp >= progress.profile.dailyGoalXp
                                ? 'fuego'
                                : progress.dailyXp === 0
                                ? 'suplica'
                                : 'feliz'
                            }
                            size={96}
                            auraId={progress.equippedAura}
                            phrases={[
                              `¡Vamos con ${activeCourse.config.shortTitle}!`,
                              `Llevas ${progress.dailyXp} XP hoy`,
                              'Un bloque dura 2 min',
                              '¡Toca la lección activa!',
                            ]}
                          />
                        </View>
                      )}
                      {showByteRight && (
                        <View style={[styles.sideCompanion, styles.sideRight]}>
                          <InteractiveByte
                            mood={
                              progress.dailyXp >= progress.profile.dailyGoalXp
                                ? 'fuego'
                                : progress.dailyXp === 0
                                ? 'suplica'
                                : 'feliz'
                            }
                            size={96}
                            auraId={progress.equippedAura}
                            phrases={[
                              `¡Vamos con ${activeCourse.config.shortTitle}!`,
                              `Llevas ${progress.dailyXp} XP hoy`,
                              'Un bloque dura 2 min',
                              '¡Toca la lección activa!',
                            ]}
                          />
                        </View>
                      )}

                      {/* Sprite de estudio (laptop de código) adornando el espacio libre de la curva */}
                      {showCodeProp && (
                        <View
                          style={[
                            styles.sideProp,
                            codePropOnRight ? styles.sideRightProp : styles.sideLeftProp,
                          ]}
                          pointerEvents="none"
                        >
                          <Image
                            source={CODE_PROP_SPRITE}
                            style={styles.codePropImage}
                            resizeMode="contain"
                          />
                        </View>
                      )}

                      {/* Nodo escultórico en la curva en S */}
                      <View style={[styles.nodeAnchor, { transform: [{ translateX: offsetX }] }]}>
                        {/* Etiqueta flotante SOLO en la lección activa */}
                        {isActive && (
                          <View style={styles.floatingTipWrap}>
                            <View
                              style={[
                                styles.floatingTip,
                                {
                                  backgroundColor: palette.surface,
                                  borderColor: unitAccent.nodeBg,
                                },
                              ]}
                            >
                              <Text
                                style={[
                                  styles.floatingTipKicker,
                                  { color: mode === 'dark' ? '#C4B5FD' : '#6D3BD6' },
                                ]}
                                numberOfLines={1}
                              >
                                {doneBlocks > 0
                                  ? `CONTINUAR · BLOQUE ${doneBlocks + 1}/${totalBlocks}`
                                  : `EMPEZAR · LECCIÓN ${lesson.order}`}
                              </Text>
                              <Text
                                style={[styles.floatingTipTitle, { color: palette.text }]}
                                numberOfLines={1}
                              >
                                {lesson.title}
                              </Text>
                            </View>
                            <View
                              style={[
                                styles.floatingTipArrow,
                                {
                                  backgroundColor: palette.surface,
                                  borderColor: unitAccent.nodeBg,
                                },
                              ]}
                            />
                          </View>
                        )}

                        <SpringPressable
                          disabled={!unlocked}
                          onPress={() => {
                            const startBlk = completed
                              ? 0
                              : Math.min(doneBlocks, totalBlocks - 1);
                            onOpenLesson(lesson, startBlk);
                          }}
                          accessibilityRole="button"
                          accessibilityLabel={`Lección ${lesson.order}: ${lesson.title}`}
                          pressScale={0.9}
                          style={styles.nodeTouchable}
                        >
                          <StudioPathNode
                            courseId={activeCourse.config.id}
                            accentBg={unitAccent.nodeBg}
                            accentShadow={unitAccent.nodeShadow}
                            completed={completed}
                            isActive={isActive}
                            unlocked={unlocked}
                            lessonNumber={lesson.order}
                            blockProgress={totalBlocks > 0 ? doneBlocks / totalBlocks : 0}
                          />
                        </SpringPressable>

                        {/* Título breve debajo solo si está completada (sin cajas) */}
                        {completed && !isActive && (
                          <Text
                            style={[styles.completedCaption, { color: palette.textMuted }]}
                            numberOfLines={1}
                          >
                            {lesson.order}. {lesson.title}
                          </Text>
                        )}
                      </View>
                    </View>
                  );
                })}

                {/* Cofre de recompensa integrado en la curva */}
                <View style={styles.milestoneRow}>
                  <Pressable
                    disabled={!unitLessonsDone || chestClaimed}
                    onPress={() => {
                      openUnitChest(unit.id, unit.chestRewardGems);
                      playGameSfx('chest');
                      setGemBurstKey((k) => k + 1);
                    }}
                    accessibilityRole="button"
                    accessibilityLabel={`Cofre de unidad ${unit.order}`}
                    style={({ pressed }) => [
                      styles.chestSpriteWrap,
                      { transform: [{ translateX: -36 }] },
                      (!unitLessonsDone || chestClaimed) && styles.spriteDimmed,
                      pressed && unitLessonsDone && !chestClaimed && styles.nodePressed,
                    ]}
                  >
                    <Image source={CHEST_SPRITE} style={styles.chestImage} resizeMode="contain" />
                    <View
                      style={[
                        styles.spriteBadge,
                        {
                          backgroundColor:
                            unitLessonsDone && !chestClaimed
                              ? palette.combo
                              : palette.surfaceAlt,
                          borderColor:
                            unitLessonsDone && !chestClaimed ? palette.comboShadow : palette.border,
                        },
                      ]}
                    >
                      {unitLessonsDone && !chestClaimed && (
                        <Sparkles size={11} color="#FFFFFF" />
                      )}
                      <Text
                        style={[
                          styles.spriteBadgeText,
                          {
                            color:
                              unitLessonsDone && !chestClaimed ? '#FFFFFF' : palette.textMuted,
                          },
                        ]}
                      >
                        {chestClaimed
                          ? 'Abierto'
                          : unitLessonsDone
                          ? `Abrir +${unit.chestRewardGems}`
                          : `+${unit.chestRewardGems} gemas`}
                      </Text>
                    </View>
                  </Pressable>
                </View>

                {/* Trofeo de fin de unidad */}
                <View style={styles.trophyRow}>
                  <View style={[styles.dividerLine, { backgroundColor: palette.border }]} />
                  <View style={styles.trophyCenter}>
                    <FloatingBob amplitude={4} duration={2400}>
                      <Image
                        source={TROPHY_SPRITE}
                        style={[
                          styles.trophyImage,
                          !unitLessonsDone && styles.spriteDimmed,
                        ]}
                        resizeMode="contain"
                      />
                    </FloatingBob>
                    <Text style={[styles.trophyLabel, { color: palette.textMuted }]}>
                      {unitLessonsDone
                        ? `UNIDAD ${unit.order} COMPLETADA`
                        : `META DE UNIDAD ${unit.order}`}
                    </Text>
                  </View>
                  <View style={[styles.dividerLine, { backgroundColor: palette.border }]} />
                </View>
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Orbe-Moneda 3D flotante de Byte PRO siempre visible en Inicio */}
      <View style={styles.floatingProWrap} pointerEvents="box-none">
        <FloatingProOrbButton
          isProActive={progress.unlimitedHearts}
          onPress={() => setProModalOpen(true)}
        />
      </View>

      {/* ÚNICA acción principal en Inicio — con el icono de programación del curso */}
      <View
        style={[
          styles.ctaDock,
          { backgroundColor: palette.surface, borderTopColor: palette.border },
        ]}
      >
        <TactileButton
          label={ctaLabel}
          variant="sky"
          onPress={() => onOpenLesson(activeLesson, activeStartBlock)}
          icon={<CourseIcon courseId={activeCourse.config.id} size={18} color={palette.onSky} />}
        />
      </View>

      {courseModalOpen && (
        <CourseSelectorModal
          visible={courseModalOpen}
          activeCourseId={progress.activeCourseId}
          onSelectCourse={selectCourse}
          onClose={() => setCourseModalOpen(false)}
        />
      )}

      {streakModalOpen && (
        <StreakCalendarModal
          visible={streakModalOpen}
          onClose={() => setStreakModalOpen(false)}
          onStartDailyChallenge={() => setDailyChallengeOpen(true)}
        />
      )}

      {dailyChallengeOpen && (
        <DailyChallengeModal
          visible={dailyChallengeOpen}
          onClose={() => setDailyChallengeOpen(false)}
        />
      )}

      {proModalOpen && (
        <ProPassModal
          visible={proModalOpen}
          onClose={() => setProModalOpen(false)}
        />
      )}

      {guideUnit !== null && (
        <UnitGuideModal
          visible={Boolean(guideUnit)}
          unit={guideUnit}
          courseTitle={activeCourse.config.shortTitle}
          onClose={() => setGuideUnit(null)}
        />
      )}
    </View>
  );
}

function StudioPathNode({
  courseId,
  accentBg,
  accentShadow,
  completed,
  isActive,
  unlocked,
  lessonNumber,
  blockProgress,
}: {
  courseId: string;
  accentBg: string;
  accentShadow: string;
  completed: boolean;
  isActive: boolean;
  unlocked: boolean;
  lessonNumber: number;
  blockProgress: number;
}) {
  const { palette, mode, reducedMotion } = useSelvaTheme();
  const size = isActive ? 74 : 64;
  const pulse = useSharedValue(1);

  useEffect(() => {
    if (!isActive || reducedMotion) return;
    pulse.value = withRepeat(
      withSequence(
        withTiming(1.06, { duration: 1100, easing: Easing.inOut(Easing.sin) }),
        withTiming(1, { duration: 1100, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      false
    );
  }, [isActive, reducedMotion, pulse]);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
  }));

  const faceColor = completed
    ? '#19E3A0'
    : isActive
    ? accentBg
    : mode === 'dark'
    ? '#32355B'
    : '#E4E1F4';

  const shadowColor = completed
    ? '#0C9B6B'
    : isActive
    ? accentShadow
    : mode === 'dark'
    ? '#222442'
    : '#CBC6E8';

  const disc = (
    <View style={[styles.nodeShadow, { backgroundColor: shadowColor }]}>
      <View
        style={[
          styles.nodeDisc,
          {
            width: size,
            height: size,
            backgroundColor: faceColor,
          },
        ]}
      >
        {(isActive || completed) && <View style={styles.nodeHighlight} pointerEvents="none" />}

        {completed ? (
          <Check size={28} color="#FFFFFF" strokeWidth={3.2} />
        ) : (
          <CourseIcon
            courseId={courseId}
            size={isActive ? 29 : 23}
            color={unlocked ? '#FFFFFF' : palette.textMuted}
            locked={!unlocked}
          />
        )}

        {!isActive && !completed && (
          <View
            style={[
              styles.numPill,
              {
                backgroundColor: palette.surface,
                borderColor: palette.border,
              },
            ]}
          >
            <Text style={[styles.numPillText, { color: palette.textMuted }]}>
              {lessonNumber}
            </Text>
          </View>
        )}
      </View>
    </View>
  );

  if (isActive) {
    const ringSize = 98;
    const strokeW = 4.5;
    const r = (ringSize - strokeW) / 2;
    const circ = 2 * Math.PI * r;
    const ratio = Math.max(0.14, Math.min(1, blockProgress));
    const dashOffset = circ * (1 - ratio);

    return (
      <View style={{ width: ringSize, height: ringSize, alignItems: 'center', justifyContent: 'center' }}>
        <Animated.View
          pointerEvents="none"
          style={[
            {
              position: 'absolute',
              width: ringSize,
              height: ringSize,
              borderRadius: ringSize / 2,
              backgroundColor:
                mode === 'dark' ? 'rgba(126, 75, 219, 0.22)' : 'rgba(109, 59, 214, 0.12)',
            },
            pulseStyle,
          ]}
        />
        <Svg
          width={ringSize}
          height={ringSize}
          style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}
          pointerEvents="none"
        >
          <Circle
            cx={ringSize / 2}
            cy={ringSize / 2}
            r={r}
            stroke={mode === 'dark' ? 'rgba(255,255,255,0.14)' : 'rgba(109,59,214,0.18)'}
            strokeWidth={strokeW}
            fill="none"
          />
          <Circle
            cx={ringSize / 2}
            cy={ringSize / 2}
            r={r}
            stroke={blockProgress > 0 ? '#19E3A0' : '#A78BFA'}
            strokeWidth={strokeW}
            strokeDasharray={`${circ}`}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            fill="none"
          />
        </Svg>
        {disc}
      </View>
    );
  }
  return disc;
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderBottomWidth: 1,
  },
  courseTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    maxWidth: 185,
  },
  hudPressed: { opacity: 0.72 },
  courseFlagShadow: {
    borderRadius: 10,
    paddingBottom: 2.5,
  },
  courseFlag: {
    width: 36,
    height: 28,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  courseFlagSheen: {
    position: 'absolute',
    top: 2,
    left: 4,
    right: 4,
    height: 5,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.22)',
  },
  courseName: { fontSize: 15, fontWeight: '900', flexShrink: 1, letterSpacing: -0.2 },
  topStats: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  hudStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  hudStatText: { fontSize: 15, fontWeight: '900' },
  themeIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 28, gap: 14 },
  dailyHudRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  dailyBarCol: { flex: 1, gap: 5 },
  dailyLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dailyLabel: { fontSize: 11, fontWeight: '900', letterSpacing: 0.6 },
  dailyXpText: { fontSize: 12.5, fontWeight: '900' },
  glossTrack: {
    height: 13,
    borderRadius: 999,
    overflow: 'hidden',
  },
  glossFill: {
    height: '100%',
    borderRadius: 999,
    position: 'relative',
    overflow: 'hidden',
  },
  glossShine: {
    position: 'absolute',
    top: 2.5,
    left: 6,
    right: 6,
    height: 3.5,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.38)',
  },
  dailyChestSpriteBtn: {
    width: 46,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  dailyChestDone: { opacity: 0.4 },
  dailyChestImg: { width: 42, height: 42 },
  dailyChestTag: {
    position: 'absolute',
    bottom: -2,
    right: -3,
    backgroundColor: '#7C3AED',
    borderRadius: 999,
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  dailyChestTagText: { color: '#FFFFFF', fontSize: 9.5, fontWeight: '900' },
  unitBlock: { gap: 10 },
  unitBanner: {
    borderRadius: RADIUS.lg,
    borderBottomWidth: 3.5,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  unitBannerText: { flex: 1, gap: 2 },
  unitKicker: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 10.5,
    fontWeight: '900',
    letterSpacing: 0.7,
  },
  unitTitle: { color: '#FFFFFF', fontSize: 17, fontWeight: '900', lineHeight: 21 },
  unitProgTrack: {
    height: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.18)',
    marginTop: 7,
    overflow: 'hidden',
  },
  unitProgFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#19E3A0',
  },
  unitEmblemBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.34)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  unitGuideBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)',
  },
  unitGuideText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  openPathStage: {
    paddingTop: 14,
    paddingBottom: 6,
    alignItems: 'center',
    gap: 20,
    position: 'relative',
  },
  verticalTrack: {
    position: 'absolute',
    top: 32,
    bottom: 90,
    width: 3,
    borderRadius: 999,
    opacity: 0.55,
  },
  stepSlot: {
    width: '100%',
    minHeight: 82,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  sideCompanion: {
    position: 'absolute',
    bottom: -4,
    zIndex: 2,
  },
  sideLeft: { left: 10 },
  sideRight: { right: 10 },
  sideProp: {
    position: 'absolute',
    top: -4,
    zIndex: 1,
  },
  sideLeftProp: { left: 14 },
  sideRightProp: { right: 14 },
  codePropImage: { width: 88, height: 88 },
  nodeAnchor: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 3,
  },
  floatingTipWrap: {
    alignItems: 'center',
    marginBottom: 8,
  },
  floatingTip: {
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    paddingHorizontal: 13,
    paddingVertical: 7,
    alignItems: 'center',
    maxWidth: 225,
    shadowColor: '#0F172A',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  floatingTipKicker: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  floatingTipTitle: {
    fontSize: 12.5,
    fontWeight: '800',
    marginTop: 1,
  },
  floatingTipArrow: {
    width: 10,
    height: 10,
    transform: [{ rotate: '45deg' }],
    borderRightWidth: 1.5,
    borderBottomWidth: 1.5,
    marginTop: -6,
  },
  nodeTouchable: { alignItems: 'center', justifyContent: 'center' },
  nodePressed: { transform: [{ translateY: 2 }] },
  activeHalo: {
    padding: 6,
    borderRadius: 999,
    borderWidth: 2.5,
  },
  nodeShadow: {
    borderRadius: 999,
    paddingBottom: 4,
  },
  nodeDisc: {
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  nodeHighlight: {
    position: 'absolute',
    top: 7,
    width: '56%',
    height: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.24)',
  },
  numPill: {
    position: 'absolute',
    bottom: -3,
    right: -3,
    minWidth: 22,
    height: 22,
    borderRadius: 999,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  numPillText: { fontSize: 10, fontWeight: '900' },
  completedCaption: {
    fontSize: 11.5,
    fontWeight: '700',
    marginTop: 5,
    maxWidth: 160,
    textAlign: 'center',
  },
  milestoneRow: {
    width: '100%',
    alignItems: 'center',
    marginTop: 2,
  },
  chestSpriteWrap: {
    alignItems: 'center',
    gap: 4,
  },
  chestImage: { width: 76, height: 76 },
  spriteBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: RADIUS.pill,
    borderWidth: 1.2,
  },
  spriteBadgeText: { fontSize: 11, fontWeight: '800' },
  spriteDimmed: { opacity: 0.52 },
  trophyRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 4,
    marginBottom: 4,
  },
  dividerLine: { flex: 1, height: 1.5, borderRadius: 999 },
  trophyCenter: { alignItems: 'center', gap: 4 },
  trophyImage: { width: 78, height: 78 },
  trophyLabel: { fontSize: 10.5, fontWeight: '900', letterSpacing: 0.6 },
  ctaDock: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  floatingProWrap: {
    position: 'absolute',
    right: 16,
    bottom: 84,
    zIndex: 25,
  },
});
