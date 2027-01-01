import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Easing,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import { Check, ChevronRight, Compass, Crown, Lock, X } from 'lucide-react-native';
import { COURSE_CATALOG } from '../../content/catalogLoader';
import { isCourseLockedForUser, isProCourse } from '../../core/entitlements/entitlements';
import { ProPassModal } from '../profile/ProPassModal';
import { useAppProgress } from '../../core/storage/useAppProgress';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { RADIUS, TOUCH_MIN, UI_COLORS } from '../../shared/theme/tokens';
import { ByteWidget } from '../../shared/components/ByteWidget';
import {
  CourseAnimatedBackdrop,
  CourseIcon,
  getCourseVisualTheme,
} from '../../shared/components/CourseEmblem';
import { SpringPressable } from '../../shared/components/MotionPrimitives';

interface CourseSelectorModalProps {
  visible: boolean;
  activeCourseId: string;
  onSelectCourse: (courseId: string) => void;
  onClose: () => void;
}

const CATEGORY_LABELS: Record<string, string> = {
  base: '1. Para empezar desde cero',
  herramientas: '2. Herramientas esenciales',
  frontend: '3. Desarrollo Web (Frontend)',
  backend: '4. Servidores y Backend',
  datos: '5. Bases de Datos',
  ia: '6. Inteligencia Artificial',
  lenguajes: '7. Otros Lenguajes',
};

const COURSE_LESSON_PREFIX: Record<string, string> = {
  'apis-rest': 'api-u',
  'auth-seguridad': 'sec-u',
  'como-funciona-internet': 'net-u',
  'consumir-apis-ia': 'apisia-u',
  cpp: 'cpp-u',
  csharp: 'csharp-u',
  'etica-ia': 'eti-u',
  fundamentos: 'fund-u',
  go: 'go-u',
  'html-css': 'html-u',
  'ia-principiantes': 'ia-u',
  java: 'java-u',
  javascript: 'js-u',
  kotlin: 'kotlin-u',
  'modelado-bd': 'mod-u',
  'node-express': 'exp-u',
  nosql: 'nosql-u',
  php: 'php-u',
  'prompts-efectivos': 'prm-u',
  python: 'py-u',
  react: 'react-u',
  sql: 'sql-u',
  'terminal-git': 'git-u',
  typescript: 'ts-u',
};

const FILTER_CHIPS = [
  { id: 'all', label: 'Todos (24)' },
  { id: 'base', label: 'Desde cero' },
  { id: 'frontend', label: 'Web' },
  { id: 'backend', label: 'Backend' },
  { id: 'datos', label: 'Datos' },
  { id: 'ia', label: 'IA' },
  { id: 'lenguajes', label: 'Lenguajes' },
];

const LEVEL_BY_CATEGORY: Record<string, string> = {
  base: 'Desde cero',
  herramientas: 'Práctico',
  frontend: 'Práctico',
  backend: 'Avanzado',
  datos: 'Práctico',
  ia: 'Desde cero',
  lenguajes: 'Práctico',
};

const CAREER_PATHS: Array<{
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  courseIds: string[];
}> = [
  {
    id: 'web',
    title: 'Ruta Desarrollo Web',
    subtitle: 'Crea páginas y apps web interactivas desde cero',
    accent: UI_COLORS.amberShadow,
    courseIds: ['fundamentos', 'html-css', 'javascript', 'typescript'],
  },
  {
    id: 'python-data',
    title: 'Ruta Python y Datos',
    subtitle: 'Aprende lógica, automatización y bases de datos SQL',
    accent: UI_COLORS.sky,
    courseIds: ['fundamentos', 'python', 'sql', 'modelado-bd'],
  },
  {
    id: 'backend',
    title: 'Ruta Backend y APIs',
    subtitle: 'Construye servidores, APIs REST y seguridad',
    accent: UI_COLORS.mint,
    courseIds: ['terminal-git', 'como-funciona-internet', 'apis-rest', 'node-express', 'nosql'],
  },
];

export function CourseSelectorModal({
  visible,
  activeCourseId,
  onSelectCourse,
  onClose,
}: CourseSelectorModalProps) {
  const { palette, reducedMotion } = useSelvaTheme();
  const insets = useSafeAreaInsets();
  const { progress } = useAppProgress();
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [proModalOpen, setProModalOpen] = useState(false);
  const sharedPhase = useSharedValue(0);

  useEffect(() => {
    if (!visible || reducedMotion) {
      sharedPhase.value = 0;
      return;
    }
    sharedPhase.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 2800, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 2800, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      false
    );
  }, [visible, reducedMotion, sharedPhase]);

  const available = useMemo(() => COURSE_CATALOG.filter((c) => c.available), []);

  const flatRows = useMemo(() => {
    const filtered =
      selectedCat === 'all'
        ? available
        : selectedCat === 'base'
        ? available.filter((c) => c.category === 'base' || c.category === 'herramientas')
        : available.filter((c) => c.category === selectedCat);

    const grouped = filtered.reduce<Record<string, typeof available>>((acc, course) => {
      const key = course.category || 'base';
      if (!acc[key]) acc[key] = [];
      acc[key].push(course);
      return acc;
    }, {});

    const rows: Array<
      | { kind: 'header'; key: string; title: string }
      | { kind: 'course'; key: string; course: (typeof available)[number] }
    > = [];
    for (const [cat, list] of Object.entries(grouped)) {
      rows.push({
        kind: 'header',
        key: `h-${cat}`,
        title: (CATEGORY_LABELS[cat] ?? cat).toUpperCase(),
      });
      for (const c of list) {
        rows.push({
          kind: 'course',
          key: `c-${c.id}`,
          course: c,
        });
      }
    }
    return rows;
  }, [available, selectedCat]);

  // No renderizar cursos + SVGs + Byte ocultos mientras el modal está cerrado
  if (!visible) return null;

  const activeEntry = available.find((c) => c.id === activeCourseId) ?? available[0];
  const activeVisual = getCourseVisualTheme(activeEntry.id);

  const completedKeys = Object.keys(progress.lessons).filter((id) =>
    Boolean(progress.lessons[id]?.completedAt)
  );
  const countDoneForCourse = (cid: string): number => {
    const pref = COURSE_LESSON_PREFIX[cid];
    if (!pref) return 0;
    return completedKeys.filter((id) => id.startsWith(pref)).length;
  };

  const activeDone = countDoneForCourse(activeEntry.id);
  const activeTotal = activeEntry.lessonCount;
  const activePct = activeTotal > 0 ? Math.round((activeDone / activeTotal) * 100) : 0;

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View
        style={[
          styles.root,
          { backgroundColor: palette.bg, paddingBottom: insets.bottom },
        ]}
      >
        <View
          style={[
            styles.header,
            {
              backgroundColor: palette.surface,
              borderBottomColor: palette.border,
              paddingTop: Math.max(14, insets.top + 8),
            },
          ]}
        >
          <View>
            <Text style={[styles.title, { color: palette.text }]}>Tus Cursos</Text>
            <Text style={[styles.sub, { color: palette.textMuted }]}>
              {available.length} cursos disponibles ·{' '}
              {available.reduce((s, c) => s + c.lessonCount, 0)} lecciones ·{' '}
              {available.reduce((s, c) => s + c.exerciseCount, 0)} ejercicios
            </Text>
          </View>
          <Pressable
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Cerrar selector de cursos"
            style={[
              styles.closeBtn,
              { backgroundColor: palette.surfaceAlt, borderColor: palette.border },
            ]}
          >
            <X size={20} color={palette.text} />
          </Pressable>
        </View>

        <FlatList
          data={flatRows}
          keyExtractor={(row) => row.key}
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          initialNumToRender={4}
          maxToRenderPerBatch={4}
          windowSize={5}
          removeClippedSubviews
          ListHeaderComponent={
            <View style={{ gap: 16 }}>
              {/* Tarjeta Hero: Curso activo */}
              <Pressable
                onPress={onClose}
                style={[
                  styles.heroCard,
                  {
                    backgroundColor: activeVisual.bg,
                    borderBottomColor: activeVisual.shadow,
                  },
                ]}
              >
                <View style={styles.heroDecor} pointerEvents="none">
                  <Svg width="100%" height="100%" viewBox="0 0 320 120">
                    <Circle cx="285" cy="95" r="62" fill={UI_COLORS.white} opacity={0.14} />
                    <Circle cx="215" cy="115" r="34" fill={UI_COLORS.white} opacity={0.1} />
                  </Svg>
                </View>
                <View style={styles.heroLeft}>
                  <View style={styles.heroBadgeRow}>
                    <CourseIcon courseId={activeEntry.id} size={14} color={UI_COLORS.white} />
                    <Text style={styles.heroBadge}>CURSO ACTIVO</Text>
                  </View>
                  <Text style={styles.heroTitle}>{activeEntry.title}</Text>
                  <Text style={styles.heroSub}>
                    {activeDone} de {activeTotal} lecciones · {activePct}%
                  </Text>
                  <View style={styles.heroTrack}>
                    <View style={[styles.heroFill, { width: `${Math.max(6, activePct)}%` }]} />
                  </View>
                </View>
                <ByteWidget mood="feliz" size={86} auraId={progress.equippedAura} />
              </Pressable>

              {/* Rutas de carrera secuenciales para guiar al principiante curso por curso */}
              <View style={styles.catGroup}>
                <Text style={[styles.catTitle, { color: palette.textMuted }]}>
                  RUTAS DE CARRERA · ORDEN RECOMENDADO
                </Text>
                {CAREER_PATHS.map((path) => {
                  let totalLessons = 0;
                  let doneLessons = 0;
                  let nextCourseId = path.courseIds[0];
                  let foundNext = false;

                  for (const cid of path.courseIds) {
                    const entry = available.find((c) => c.id === cid);
                    const total = entry?.lessonCount ?? 0;
                    const done = countDoneForCourse(cid);
                    totalLessons += total;
                    doneLessons += done;
                    if (!foundNext && done < total) {
                      nextCourseId = cid;
                      foundNext = true;
                    }
                  }

                  const pct = totalLessons > 0 ? Math.round((doneLessons / totalLessons) * 100) : 0;
                  const nextEntry = available.find((c) => c.id === nextCourseId) ?? available[0];

                  return (
                    <SpringPressable
                      key={path.id}
                      pressScale={0.97}
                      onPress={() => {
                        onSelectCourse(nextCourseId);
                        onClose();
                      }}
                      style={[
                        styles.careerCard,
                        { backgroundColor: palette.surface, borderColor: palette.border },
                      ]}
                    >
                      <View style={styles.careerTop}>
                        <View style={[styles.careerDot, { backgroundColor: `${path.accent}24` }]}>
                          <Compass size={17} color={path.accent} />
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={[styles.careerTitle, { color: palette.text }]}>{path.title}</Text>
                          <Text style={[styles.careerSub, { color: palette.textMuted }]}>
                            {path.subtitle}
                          </Text>
                        </View>
                        <Text style={[styles.careerPct, { color: path.accent }]}>{pct}%</Text>
                      </View>

                      <View style={[styles.miniTrack, { backgroundColor: palette.trackBg }]}>
                        <View
                          style={[
                            styles.miniFill,
                            {
                              width: `${Math.max(pct > 0 ? 8 : 0, pct)}%`,
                              backgroundColor: path.accent,
                            },
                          ]}
                        />
                      </View>

                      <View style={styles.careerFoot}>
                        <Text style={[styles.careerNext, { color: palette.textMuted }]}>
                          Siguiente: <Text style={{ color: palette.text, fontWeight: '800' }}>{nextEntry.shortTitle}</Text>
                        </Text>
                        <Text style={[styles.careerCount, { color: palette.textMuted }]}>
                          {path.courseIds.length} cursos
                        </Text>
                      </View>
                    </SpringPressable>
                  );
                })}
              </View>

              {/* Filtro rápido por clasificación de cursos */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.filterRow}
              >
                {FILTER_CHIPS.map((chip) => {
                  const active = selectedCat === chip.id;
                  return (
                    <SpringPressable
                      key={chip.id}
                      pressScale={0.94}
                      onPress={() => setSelectedCat(chip.id)}
                      style={[
                        styles.filterChip,
                        {
                          backgroundColor: active ? palette.sky : palette.surface,
                          borderColor: active ? palette.sky : palette.border,
                        },
                      ]}
                    >
                      <Text
                        style={{
                          color: active ? UI_COLORS.white : palette.textMuted,
                          fontSize: 12,
                          fontWeight: '800',
                        }}
                      >
                        {chip.label}
                      </Text>
                    </SpringPressable>
                  );
                })}
              </ScrollView>
            </View>
          }
          renderItem={({ item: row }) => {
            if (row.kind === 'header') {
              return (
                <Text style={[styles.catTitle, { color: palette.textMuted, marginTop: 8 }]}>
                  {row.title}
                </Text>
              );
            }
            const c = row.course;
            const isActive = c.id === activeCourseId;
            const isLocked = isCourseLockedForUser(c.id, progress.proPlanActive);
            const visual = getCourseVisualTheme(c.id);
            const done = countDoneForCourse(c.id);
            const ratio = c.lessonCount > 0 ? done / c.lessonCount : 0;
            const pct = Math.round(ratio * 100);

            return (
              <SpringPressable
                onPress={() => {
                  if (isLocked) {
                    setProModalOpen(true);
                    return;
                  }
                  onSelectCourse(c.id);
                  onClose();
                }}
                pressScale={0.97}
                style={[
                  styles.courseRow,
                  {
                    backgroundColor: palette.surface,
                    borderColor: isActive ? UI_COLORS.mint : palette.border,
                  },
                ]}
              >
                {/* Emblema cuadrado animado único de cada curso */}
                <View style={[styles.courseTile, { backgroundColor: visual.bg }]}>
                  <CourseAnimatedBackdrop
                    courseId={c.id}
                    accent={visual.accent}
                    sharedPhase={sharedPhase}
                  />
                  <CourseIcon courseId={c.id} size={30} color={UI_COLORS.white} />
                </View>

                {/* Resumen compacto del curso: título, estado, descripción y barra de avance */}
                <View style={styles.courseBody}>
                  <View style={styles.courseTopLine}>
                    <Text
                      style={[styles.courseTitle, { color: palette.text }]}
                      numberOfLines={1}
                    >
                      {c.shortTitle}
                    </Text>
                    {isActive ? (
                      <View style={styles.courseActivePill}>
                        <Check size={10} color={UI_COLORS.mintDeep} strokeWidth={3.2} />
                        <Text style={styles.courseActiveText}>ACTIVO</Text>
                      </View>
                    ) : isProCourse(c.id) ? (
                      <View style={styles.courseProPill}>
                        <Crown size={10} color={UI_COLORS.amberDeep} />
                        <Text style={styles.proBadgeText}>PRO</Text>
                      </View>
                    ) : (
                      <View style={styles.courseFreePill}>
                        <Text style={styles.courseFreeText}>GRATIS</Text>
                      </View>
                    )}
                  </View>

                  <Text
                    style={[styles.courseDesc, { color: palette.textMuted }]}
                    numberOfLines={1}
                  >
                    {c.description}
                  </Text>

                  <View style={styles.courseFoot}>
                    <View style={[styles.courseTrack, { backgroundColor: palette.trackBg }]}>
                      <View
                        style={[
                          styles.miniFill,
                          {
                            width: `${Math.max(ratio > 0 ? 10 : 0, pct)}%`,
                            backgroundColor: isActive ? UI_COLORS.mint : visual.bg,
                          },
                        ]}
                      />
                    </View>
                    <Text style={[styles.courseMeta, { color: palette.textMuted }]}>
                      {c.lessonCount} lec. · {pct}%
                    </Text>
                  </View>
                </View>

                {isLocked ? (
                  <Lock size={17} color={UI_COLORS.amber} />
                ) : (
                  <ChevronRight size={18} color={palette.textMuted} />
                )}
              </SpringPressable>
            );
          }}
        />
        <ProPassModal visible={proModalOpen} onClose={() => setProModalOpen(false)} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1.5,
  },
  title: { fontSize: 20, fontWeight: '900' },
  sub: { fontSize: 12, fontWeight: '600', marginTop: 2 },
  closeBtn: {
    width: TOUCH_MIN - 4,
    height: TOUCH_MIN - 4,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { padding: 16, gap: 18, paddingBottom: 32 },
  heroCard: {
    borderRadius: RADIUS.xl,
    borderBottomWidth: 3,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    overflow: 'hidden',
    position: 'relative',
  },
  heroDecor: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  heroLeft: { flex: 1, gap: 5 },
  heroBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.pill,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  heroBadge: { color: UI_COLORS.white, fontSize: 10, fontWeight: '900', letterSpacing: 0.5 },
  heroTitle: { color: UI_COLORS.white, fontSize: 18, fontWeight: '900' },
  heroSub: { color: 'rgba(255,255,255,0.9)', fontSize: 12, fontWeight: '700' },
  heroTrack: {
    height: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: 'rgba(0,0,0,0.22)',
    overflow: 'hidden',
    marginTop: 2,
  },
  heroFill: { height: '100%', borderRadius: RADIUS.pill, backgroundColor: UI_COLORS.yellow },
  catGroup: { gap: 10 },
  catTitle: { fontSize: 11, fontWeight: '900', letterSpacing: 0.8 },
  filterRow: { gap: 8, paddingVertical: 2 },
  filterChip: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
    borderWidth: 1.5,
  },
  careerCard: {
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    padding: 13,
    gap: 9,
  },
  careerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  careerDot: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  careerTitle: { fontSize: 14.5, fontWeight: '800' },
  careerSub: { fontSize: 11.5, fontWeight: '500', marginTop: 1 },
  careerPct: { fontSize: 14, fontWeight: '900' },
  careerFoot: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  careerNext: { fontSize: 12, fontWeight: '600' },
  careerCount: { fontSize: 11.5, fontWeight: '700' },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gridCardSlot: {
    width: '48%',
  },
  gridCard: {
    width: '100%',
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    borderBottomWidth: 3,
    overflow: 'hidden',
  },
  cardTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  levelChip: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 99,
  },
  levelChipText: {
    fontSize: 9.5,
    fontWeight: '900',
    letterSpacing: 0.3,
  },
  pctText: {
    fontSize: 10.5,
    fontWeight: '800',
  },
  proBadgePill: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: UI_COLORS.gold,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 99,
  },
  proBadgeText: {
    color: UI_COLORS.amberDeep,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  courseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    borderRadius: 20,
    borderWidth: 1.5,
    padding: 12,
  },
  courseTile: {
    width: 62,
    height: 62,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  courseBody: { flex: 1, gap: 5 },
  courseTopLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  courseTitle: { fontSize: 15.5, fontWeight: '900', flex: 1, letterSpacing: -0.2 },
  courseDesc: { fontSize: 12, fontWeight: '500' },
  courseFoot: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 2,
  },
  courseTrack: {
    flex: 1,
    height: 6,
    borderRadius: 99,
    overflow: 'hidden',
  },
  courseMeta: { fontSize: 11, fontWeight: '800' },
  courseProPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: UI_COLORS.gold,
    paddingHorizontal: 7,
    paddingVertical: 2.5,
    borderRadius: 99,
  },
  courseActivePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: UI_COLORS.mint,
    paddingHorizontal: 7,
    paddingVertical: 2.5,
    borderRadius: 99,
  },
  courseActiveText: {
    color: UI_COLORS.mintDeep,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  courseFreePill: {
    backgroundColor: 'rgba(56, 189, 248, 0.18)',
    paddingHorizontal: 7,
    paddingVertical: 2.5,
    borderRadius: 99,
  },
  courseFreeText: {
    color: UI_COLORS.sky,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  coverBanner: {
    height: 82,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  coverDecor: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  emblemBox: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.32)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lessonPill: {
    position: 'absolute',
    top: 7,
    right: 7,
    backgroundColor: 'rgba(0,0,0,0.28)',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 8,
  },
  lessonPillText: { color: UI_COLORS.white, fontSize: 10, fontWeight: '800' },
  activeDot: {
    position: 'absolute',
    top: 7,
    left: 7,
    width: 22,
    height: 22,
    borderRadius: 999,
    backgroundColor: UI_COLORS.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBody: { padding: 11, gap: 6 },
  cardTitle: { fontSize: 13, fontWeight: '800', lineHeight: 17, minHeight: 34 },
  miniTrack: { height: 6, borderRadius: RADIUS.pill, overflow: 'hidden' },
  miniFill: { height: '100%', borderRadius: RADIUS.pill },
  cardMeta: { fontSize: 11, fontWeight: '700' },
  soonGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  soonChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
  },
  soonText: { fontSize: 12, fontWeight: '700' },
});
