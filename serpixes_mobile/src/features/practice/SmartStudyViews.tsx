import React, { useMemo, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import {
  CheckCircle2,
  ChevronLeft,
  Flame,
  RotateCcw,
  Search,
  Sparkles,
  XCircle,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { COURSE_CATALOG, getCourseById } from '../../content/catalogLoader';
import type { ExerciseData, LessonData, MultipleChoiceExercise } from '../../content/types';
import { playGameSfx } from '../../core/audio/sfxService';
import { getTodayIso } from '../../core/storage/database';
import { useAppProgress } from '../../core/storage/useAppProgress';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { ByteWidget } from '../../shared/components/ByteWidget';
import { TactileButton } from '../../shared/components/TactileButton';
import { SpringPressable } from '../../shared/components/MotionPrimitives';
import { UI_COLORS } from '../../shared/theme/tokens';

function HeaderBar({ title, sub, onBack }: { title: string; sub: string; onBack: () => void }) {
  const { palette } = useSelvaTheme();
  return (
    <View
      style={[
        styles.header,
        { backgroundColor: palette.surface, borderBottomColor: palette.border },
      ]}
    >
      <SpringPressable onPress={onBack} pressScale={0.9} style={styles.backBtn}>
        <ChevronLeft size={22} color={palette.sky} strokeWidth={2.6} />
      </SpringPressable>
      <View style={styles.headerText}>
        <Text style={[styles.headerTitle, { color: palette.text }]}>{title}</Text>
        <Text style={[styles.headerSub, { color: palette.textMuted }]}>{sub}</Text>
      </View>
    </View>
  );
}

interface QuickQuestion {
  id: string;
  courseTitle: string;
  prompt: string;
  code?: string;
  options: Array<{ id: string; label: string }>;
  correctId: string;
  feedbackCorrect: string;
}

function extractQuickQuestions(courseIds: string[]): QuickQuestion[] {
  const out: QuickQuestion[] = [];
  for (const cid of courseIds) {
    const course = getCourseById(cid);
    for (const unit of course.units) {
      for (const lesson of unit.lessons) {
        for (const ex of lesson.exercises) {
          if (ex.type === 'multiple_choice') {
            out.push({
              id: ex.id,
              courseTitle: course.config.shortTitle,
              prompt: ex.prompt,
              code: ex.codeSnippet,
              options: ex.options.map((o) => ({ id: o.id, label: o.label })),
              correctId: ex.correctOptionId,
              feedbackCorrect: ex.feedbackCorrect,
            });
          } else if (ex.type === 'predict_output') {
            out.push({
              id: ex.id,
              courseTitle: course.config.shortTitle,
              prompt: ex.prompt,
              code: ex.code,
              options: ex.options.map((o) => ({ id: o, label: o })),
              correctId: ex.correctOutput,
              feedbackCorrect: ex.feedbackCorrect,
            });
          }
        }
      }
    }
  }
  return out;
}

/**
 * 1) RETO DIARIO DE 2 MINUTOS (cambia automáticamente cada fecha, 100 % offline)
 */
export function DailyChallengeView({ onBack }: { onBack: () => void }) {
  const { palette } = useSelvaTheme();
  const { progress, completeDailyChallenge } = useAppProgress();
  const today = getTodayIso();
  const alreadyDone = progress.dailyChallengeDate === today;

  const questions = useMemo(() => {
    const pool = extractQuickQuestions([progress.activeCourseId, 'fundamentos', 'python']);
    if (pool.length === 0) return [];
    // Semilla determinista basada en la fecha de hoy
    const seed = today.split('-').reduce((acc, part) => acc * 31 + Number(part), 7);
    const chosen: QuickQuestion[] = [];
    for (let i = 0; i < Math.min(3, pool.length); i++) {
      const idx = Math.abs(seed + i * 17) % pool.length;
      if (!chosen.some((c) => c.id === pool[idx].id)) {
        chosen.push(pool[idx]);
      }
    }
    return chosen;
  }, [progress.activeCourseId, today]);

  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [finished, setFinished] = useState(false);

  const current = questions[step];

  const handleCheck = () => {
    if (!current || !selected) return;
    if (selected === current.correctId) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      setChecked('correct');
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
      setChecked('wrong');
    }
  };

  const handleNext = () => {
    if (step + 1 >= questions.length) {
      completeDailyChallenge();
      setFinished(true);
    } else {
      setStep((s) => s + 1);
      setSelected(null);
      setChecked('idle');
    }
  };

  return (
    <View style={[styles.root, { backgroundColor: palette.bg }]}>
      <HeaderBar
        title="Reto del Día"
        sub={`Desafío del ${today} · +35 XP y +20 gemas`}
        onBack={onBack}
      />

      {alreadyDone && !finished ? (
        <View style={styles.centerBox}>
          <ByteWidget mood="fuego" size={144} />
          <Text style={[styles.bigTitle, { color: palette.text }]}>Reto diario completado</Text>
          <Text style={[styles.bigSub, { color: palette.textMuted }]}>
            Ya reclamaste tu premio de hoy. Vuelve mañana para un nuevo desafío.
          </Text>
          <TactileButton label="VOLVER A PRÁCTICA" variant="sky" onPress={onBack} />
        </View>
      ) : finished ? (
        <View style={styles.centerBox}>
          <ByteWidget mood="fuego" size={156} />
          <View style={[styles.rewardPill, { backgroundColor: palette.streakBg }]}>
            <Flame size={15} color={palette.streak} />
            <Text style={[styles.rewardPillText, { color: palette.streakText }]}>
              +35 XP · +20 GEMAS
            </Text>
          </View>
          <Text style={[styles.bigTitle, { color: palette.text }]}>Desafío completado</Text>
          <Text style={[styles.bigSub, { color: palette.textMuted }]}>
            Tu racha y tus gemas ya se actualizaron automáticamente.
          </Text>
          <TactileButton label="LISTO" variant="sky" onPress={onBack} />
        </View>
      ) : current ? (
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <Text style={[styles.kicker, { color: palette.sky }]}>
            PREGUNTA {step + 1} DE {questions.length} · {current.courseTitle.toUpperCase()}
          </Text>
          <Text style={[styles.prompt, { color: palette.text }]}>{current.prompt}</Text>

          {current.code && (
            <View
              style={[
                styles.codeBox,
                { backgroundColor: palette.codeBg, borderColor: palette.codeBorder },
              ]}
            >
              <Text style={[styles.codeText, { color: palette.codeText }]}>{current.code}</Text>
            </View>
          )}

          <View style={styles.optionsCol}>
            {current.options.map((opt) => {
              const isSel = selected === opt.id;
              const isGood = checked === 'correct' && opt.id === current.correctId;
              const isBad = checked === 'wrong' && isSel;
              return (
                <SpringPressable
                  key={opt.id}
                  disabled={checked === 'correct'}
                  onPress={() => {
                    setSelected(opt.id);
                    if (checked === 'wrong') setChecked('idle');
                  }}
                  pressScale={0.96}
                  style={[
                    styles.optCard,
                    {
                      backgroundColor: isGood
                        ? palette.successBg
                        : isBad
                        ? palette.dangerBg
                        : isSel
                        ? palette.skyBg
                        : palette.surface,
                      borderColor: isGood
                        ? palette.primary
                        : isBad
                        ? palette.danger
                        : isSel
                        ? palette.sky
                        : palette.border,
                    },
                  ]}
                >
                  <Text style={[styles.optText, { color: palette.text }]}>{opt.label}</Text>
                </SpringPressable>
              );
            })}
          </View>

          {checked === 'correct' && (
            <View style={styles.fbRow}>
              <CheckCircle2 size={18} color={palette.success} />
              <Text style={[styles.fbText, { color: palette.success }]}>
                {current.feedbackCorrect}
              </Text>
            </View>
          )}
          {checked === 'wrong' && (
            <View style={styles.fbRow}>
              <XCircle size={18} color={palette.danger} />
              <Text style={[styles.fbText, { color: palette.danger }]}>
                Casi. Prueba otra opción.
              </Text>
            </View>
          )}

          <View style={styles.ctaWrap}>
            {checked === 'correct' ? (
              <TactileButton label="SIGUIENTE" variant="sky" onPress={handleNext} />
            ) : (
              <TactileButton
                label="COMPROBAR"
                variant="sky"
                disabled={!selected}
                onPress={handleCheck}
              />
            )}
          </View>
        </ScrollView>
      ) : null}
    </View>
  );
}

/**
 * 2) REPASO INTELIGENTE DE ERRORES (tu memoria de fallos en SQLite)
 */
export function MistakeReviewView({ onBack }: { onBack: () => void }) {
  const { palette } = useSelvaTheme();
  const { progress, resolveMistake, addPracticeReward } = useAppProgress();

  const mistakeQuestions = useMemo(() => {
    const ids = new Set(progress.mistakes.map((m) => m.exerciseId));
    if (ids.size === 0) return [];
    const courseIds = Array.from(new Set(progress.mistakes.map((m) => m.courseId)));
    const pool = extractQuickQuestions(courseIds);
    return pool.filter((q) => ids.has(q.id));
  }, [progress.mistakes]);

  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [fixedCount, setFixedCount] = useState(0);

  const current = mistakeQuestions[0];

  const handleCheck = () => {
    if (!current || !selected) return;
    if (selected === current.correctId) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      setChecked('correct');
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
      setChecked('wrong');
    }
  };

  const handleMarkFixed = () => {
    if (!current) return;
    resolveMistake(current.id);
    addPracticeReward(12, 3);
    setFixedCount((c) => c + 1);
    setSelected(null);
    setChecked('idle');
  };

  return (
    <View style={[styles.root, { backgroundColor: palette.bg }]}>
      <HeaderBar
        title="Repasa tus errores"
        sub={
          mistakeQuestions.length > 0
            ? `${mistakeQuestions.length} pendiente(s) por dominar`
            : 'Sin errores pendientes'
        }
        onBack={onBack}
      />

      {!current ? (
        <View style={styles.centerBox}>
          <ByteWidget mood="celebrando" size={146} />
          <Text style={[styles.bigTitle, { color: palette.text }]}>
            {fixedCount > 0 ? `Corregiste ${fixedCount} fallo(s)` : 'Sin fallos pendientes'}
          </Text>
          <Text style={[styles.bigSub, { color: palette.textMuted }]}>
            {fixedCount > 0
              ? 'Ganaste XP extra y aclaraste esos puntos difíciles.'
              : 'Cuando te equivoques en algún ejercicio de tus lecciones, aparecerá aquí automáticamente para practicarlo.'}
          </Text>
          <TactileButton label="VOLVER A PRÁCTICA" variant="sky" onPress={onBack} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.badgeRow}>
            <RotateCcw size={14} color={palette.streak} />
            <Text style={[styles.kicker, { color: palette.streak }]}>
              ERROR GUARDADO · {current.courseTitle.toUpperCase()}
            </Text>
          </View>
          <Text style={[styles.prompt, { color: palette.text }]}>{current.prompt}</Text>

          {current.code && (
            <View
              style={[
                styles.codeBox,
                { backgroundColor: palette.codeBg, borderColor: palette.codeBorder },
              ]}
            >
              <Text style={[styles.codeText, { color: palette.codeText }]}>{current.code}</Text>
            </View>
          )}

          <View style={styles.optionsCol}>
            {current.options.map((opt) => {
              const isSel = selected === opt.id;
              const isGood = checked === 'correct' && opt.id === current.correctId;
              const isBad = checked === 'wrong' && isSel;
              return (
                <SpringPressable
                  key={opt.id}
                  disabled={checked === 'correct'}
                  onPress={() => {
                    setSelected(opt.id);
                    if (checked === 'wrong') setChecked('idle');
                  }}
                  pressScale={0.96}
                  style={[
                    styles.optCard,
                    {
                      backgroundColor: isGood
                        ? palette.successBg
                        : isBad
                        ? palette.dangerBg
                        : isSel
                        ? palette.skyBg
                        : palette.surface,
                      borderColor: isGood
                        ? palette.primary
                        : isBad
                        ? palette.danger
                        : isSel
                        ? palette.sky
                        : palette.border,
                    },
                  ]}
                >
                  <Text style={[styles.optText, { color: palette.text }]}>{opt.label}</Text>
                </SpringPressable>
              );
            })}
          </View>

          {checked === 'correct' && (
            <View style={styles.fbRow}>
              <CheckCircle2 size={18} color={palette.success} />
              <Text style={[styles.fbText, { color: palette.success }]}>
                Resuelto · +12 XP · +3 gemas
              </Text>
            </View>
          )}
          {checked === 'wrong' && (
            <View style={styles.fbRow}>
              <XCircle size={18} color={palette.danger} />
              <Text style={[styles.fbText, { color: palette.danger }]}>
                Inténtalo de nuevo con calma.
              </Text>
            </View>
          )}

          <View style={styles.ctaWrap}>
            {checked === 'correct' ? (
              <TactileButton label="MARCAR COMO RESUELTO" variant="sky" onPress={handleMarkFixed} />
            ) : (
              <TactileButton
                label="COMPROBAR"
                variant="sky"
                disabled={!selected}
                onPress={handleCheck}
              />
            )}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

/**
 * 3) GUÍA RÁPIDA (CHEAT SHEET) POR CURSO (consulta instantánea offline)
 */
export function CheatSheetView({ onBack }: { onBack: () => void }) {
  const { palette } = useSelvaTheme();
  const { progress } = useAppProgress();
  const [courseId, setCourseId] = useState(progress.activeCourseId);
  const [query, setQuery] = useState('');

  const availableCourses = useMemo(
    () => COURSE_CATALOG.filter((c) => c.available),
    []
  );

  const lessons = useMemo(() => {
    const course = getCourseById(courseId);
    const all: LessonData[] = course.units.flatMap((u) => u.lessons);
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.conceptAnalogy.toLowerCase().includes(q) ||
        (l.ejemploComentado?.title.toLowerCase().includes(q) ?? false)
    );
  }, [courseId, query]);

  return (
    <View style={[styles.root, { backgroundColor: palette.bg }]}>
      <HeaderBar
        title="Guía Rápida (Cheat Sheet)"
        sub="Consulta ejemplos y sintaxis en segundos sin internet"
        onBack={onBack}
      />

      <View style={styles.cheatTop}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.courseTabs}>
          {availableCourses.map((c) => {
            const active = c.id === courseId;
            return (
              <SpringPressable
                key={c.id}
                onPress={() => setCourseId(c.id)}
                pressScale={0.94}
                style={[
                  styles.courseTab,
                  {
                    backgroundColor: active ? palette.sky : palette.surface,
                    borderColor: active ? palette.sky : palette.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.courseTabText,
                    { color: active ? UI_COLORS.white : palette.text },
                  ]}
                >
                  {c.shortTitle}
                </Text>
              </SpringPressable>
            );
          })}
        </ScrollView>

        <View
          style={[
            styles.searchBox,
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          <Search size={16} color={palette.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Buscar comando o tema (ej. bucle, SELECT...)"
            placeholderTextColor={palette.textMuted}
            style={[styles.searchInput, { color: palette.text }]}
          />
        </View>
      </View>

      <FlatList
        data={lessons}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.cheatList}
        showsVerticalScrollIndicator={false}
        initialNumToRender={5}
        maxToRenderPerBatch={5}
        windowSize={5}
        removeClippedSubviews
        renderItem={({ item }) => {
          const done = Boolean(progress.lessons[item.id]?.completedAt);
          return (
            <View
              style={[
                styles.cheatCard,
                { backgroundColor: palette.surface, borderColor: palette.border },
              ]}
            >
              <View style={styles.cheatHead}>
                <Text style={[styles.cheatTitle, { color: palette.text }]}>
                  {item.order}. {item.title}
                </Text>
                {done && <Sparkles size={15} color={palette.sky} />}
              </View>
              <Text style={[styles.cheatSummary, { color: palette.textMuted }]}>
                {item.conceptAnalogy}
              </Text>
              {item.ejemploComentado && (
                <View style={[styles.cheatCode, { backgroundColor: palette.codeBg }]}>
                  {item.ejemploComentado.lines.slice(0, 4).map((ln, idx) => (
                    <Text key={idx} style={[styles.cheatCodeLine, { color: palette.codeText }]}>
                      {ln.code}
                    </Text>
                  ))}
                </View>
              )}
            </View>
          );
        }}
      />
    </View>
  );
}

/**
 * 4) REPASO INTELIGENTE (Repetición espaciada: mezcla errores + temas anteriores)
 */
export function SmartReviewView({ onBack }: { onBack: () => void }) {
  const { palette } = useSelvaTheme();
  const { progress, addPracticeReward, resolveMistake } = useAppProgress();

  const items = useMemo(() => {
    const picked: Array<{
      id: string;
      sourceTag: string;
      exercise: MultipleChoiceExercise;
      fromMistake?: boolean;
    }> = [];
    const seen = new Set<string>();

    // 1) Priorizar errores registrados
    for (const m of progress.mistakes) {
      const course = getCourseById(m.courseId);
      for (const u of course.units) {
        for (const l of u.lessons) {
          if (l.id !== m.lessonId) continue;
          const ex = l.exercises.find(
            (e): e is MultipleChoiceExercise =>
              e.id === m.exerciseId && e.type === 'multiple_choice'
          );
          if (ex && !seen.has(ex.id)) {
            seen.add(ex.id);
            picked.push({
              id: ex.id,
              sourceTag: 'ERROR RECIENTE',
              exercise: ex,
              fromMistake: true,
            });
          }
        }
      }
      if (picked.length >= 2) break;
    }

    // 2) Completar con lecciones completadas más antiguas o del curso activo
    const activeCourse = getCourseById(progress.activeCourseId);
    const completedIds = Object.values(progress.lessons)
      .filter((r) => Boolean(r.completedAt))
      .sort((a, b) => (a.completedAt || '').localeCompare(b.completedAt || ''))
      .map((r) => r.lessonId);

    const candidateLessons = [
      ...activeCourse.units
        .flatMap((u) => u.lessons)
        .filter((l) => completedIds.includes(l.id)),
      ...activeCourse.units.flatMap((u) => u.lessons),
    ];

    for (const l of candidateLessons) {
      for (const e of l.exercises) {
        if (e.type === 'multiple_choice' && !seen.has(e.id)) {
          seen.add(e.id);
          picked.push({
            id: e.id,
            sourceTag: completedIds.includes(l.id) ? 'REPASO ESPACIADO' : 'REPASO CLAVE',
            exercise: e,
          });
          break;
        }
      }
      if (picked.length >= 4) break;
    }

    return picked;
  }, [progress.mistakes, progress.lessons, progress.activeCourseId]);

  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [finished, setFinished] = useState(false);

  const current = items[idx];

  const handleCheck = () => {
    if (!current || !selected) return;
    if (selected === current.exercise.correctOptionId) {
      setChecked('correct');
      playGameSfx('correct', idx + 1);
      if (current.fromMistake) {
        resolveMistake(current.exercise.id);
      }
    } else {
      setChecked('wrong');
      playGameSfx('wrong');
    }
  };

  const handleNext = () => {
    if (idx + 1 < items.length) {
      setIdx((i) => i + 1);
      setSelected(null);
      setChecked('idle');
    } else {
      addPracticeReward(30, 15);
      playGameSfx('chest');
      setFinished(true);
    }
  };

  return (
    <View style={[styles.root, { backgroundColor: palette.bg }]}>
      <HeaderBar
        title="Repaso Inteligente"
        sub={
          finished
            ? 'Memoria reforzada hoy'
            : `Pregunta ${idx + 1} de ${Math.max(1, items.length)} · 3 min`
        }
        onBack={onBack}
      />

      {finished || !current ? (
        <View style={styles.centerBox}>
          <ByteWidget mood="fuego" size={126} />
          <Text style={[styles.bigTitle, { color: palette.text }]}>Repaso completado</Text>
          <Text style={[styles.bigSub, { color: palette.textMuted }]}>
            Reforzaste tus conceptos clave para no olvidarlos. Ganaste +30 XP y +15 gemas.
          </Text>
          <TactileButton label="VOLVER A PRÁCTICA" variant="sky" onPress={onBack} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.badgeRow}>
            <Sparkles size={14} color={UI_COLORS.mint} />
            <Text style={[styles.kicker, { color: UI_COLORS.mint }]}>{current.sourceTag}</Text>
          </View>
          <Text style={[styles.prompt, { color: palette.text }]}>{current.exercise.prompt}</Text>
          {current.exercise.codeSnippet && (
            <View
              style={[
                styles.codeBox,
                { backgroundColor: palette.codeBg, borderColor: palette.codeBorder },
              ]}
            >
              <Text style={[styles.codeText, { color: palette.codeText }]}>
                {current.exercise.codeSnippet}
              </Text>
            </View>
          )}
          <View style={styles.optionsCol}>
            {current.exercise.options.map((opt) => {
              const isSel = selected === opt.id;
              const isGood =
                checked === 'correct' && opt.id === current.exercise.correctOptionId;
              const isBad = checked === 'wrong' && isSel;
              return (
                <SpringPressable
                  key={opt.id}
                  disabled={checked === 'correct'}
                  onPress={() => {
                    setSelected(opt.id);
                    if (checked === 'wrong') setChecked('idle');
                  }}
                  pressScale={0.96}
                  style={[
                    styles.optCard,
                    {
                      backgroundColor: isGood
                        ? palette.successBg
                        : isBad
                        ? palette.dangerBg
                        : isSel
                        ? palette.skyBg
                        : palette.surface,
                      borderColor: isGood
                        ? palette.primary
                        : isBad
                        ? palette.danger
                        : isSel
                        ? palette.sky
                        : palette.border,
                    },
                  ]}
                >
                  <Text style={[styles.optText, { color: palette.text }]}>{opt.label}</Text>
                </SpringPressable>
              );
            })}
          </View>

          <View style={styles.ctaWrap}>
            {checked === 'correct' ? (
              <TactileButton
                label={idx + 1 < items.length ? 'SIGUIENTE PREGUNTA' : 'RECLAMAR +30 XP Y +15 GEMAS'}
                variant="sky"
                onPress={handleNext}
              />
            ) : (
              <TactileButton
                label="COMPROBAR"
                variant="sky"
                disabled={!selected}
                onPress={handleCheck}
              />
            )}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: { flex: 1 },
  headerTitle: { fontSize: 17, fontWeight: '900' },
  headerSub: { fontSize: 12, fontWeight: '600' },
  centerBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 26,
    gap: 12,
  },
  bigTitle: { fontSize: 22, fontWeight: '900', textAlign: 'center' },
  bigSub: { fontSize: 14, textAlign: 'center', lineHeight: 20, maxWidth: 300, marginBottom: 8 },
  rewardPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
  },
  rewardPillText: { fontSize: 12.5, fontWeight: '900' },
  scroll: { padding: 18, gap: 14, paddingBottom: 30 },
  badgeRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  kicker: { fontSize: 11, fontWeight: '900', letterSpacing: 0.7 },
  prompt: { fontSize: 17, fontWeight: '800', lineHeight: 24 },
  codeBox: { borderRadius: 16, borderWidth: 1, padding: 14 },
  codeText: { fontFamily: 'monospace', fontSize: 13.5, lineHeight: 20 },
  optionsCol: { gap: 10 },
  optCard: { borderRadius: 16, borderWidth: 1.5, padding: 14 },
  optText: { fontSize: 14.5, fontWeight: '700', lineHeight: 20 },
  fbRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  fbText: { fontSize: 13.5, fontWeight: '800', flex: 1 },
  ctaWrap: { marginTop: 6 },
  cheatTop: { paddingTop: 12, gap: 10 },
  courseTabs: { paddingHorizontal: 16, gap: 8 },
  courseTab: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  courseTabText: { fontSize: 12.5, fontWeight: '800' },
  searchBox: {
    marginHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 12,
    height: 44,
  },
  searchInput: { flex: 1, fontSize: 14, fontWeight: '600' },
  cheatList: { padding: 16, gap: 12, paddingBottom: 30 },
  cheatCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 15,
    gap: 8,
  },
  cheatHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cheatTitle: { fontSize: 15, fontWeight: '800', flex: 1 },
  cheatSummary: { fontSize: 13, lineHeight: 19, fontWeight: '500' },
  cheatCode: { borderRadius: 12, padding: 11, gap: 3 },
  cheatCodeLine: { fontFamily: 'monospace', fontSize: 12.5, lineHeight: 18 },
});
