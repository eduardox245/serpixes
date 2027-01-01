import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { TOUCH_MIN, UI_COLORS } from '../../shared/theme/tokens';
import { ByteWidget } from '../../shared/components/ByteWidget';
import { TactileButton } from '../../shared/components/TactileButton';
import { ScreenTransition, SpringPressable } from '../../shared/components/MotionPrimitives';

interface OnboardingScreenProps {
  onComplete: (params: {
    name: string;
    dailyGoalXp: number;
    recommendedCourseId: string;
  }) => void;
}

const GOALS = [
  { xp: 30, label: 'Tranquilo', detail: '30 XP · 1 bloque (3 min)', accent: UI_COLORS.mintBright },
  { xp: 50, label: 'Constante', detail: '50 XP · 2 bloques (5 min)', accent: UI_COLORS.cyan },
  { xp: 80, label: 'Intenso', detail: '80 XP · 3 bloques (9 min)', accent: UI_COLORS.yellowBright },
];

const PLACEMENT_QUESTIONS = [
  {
    q: '¿Qué guarda una variable cuando escribes precio = 50 y luego precio = 32?',
    options: ['Solo 32 (reemplaza el 50)', 'Ambos valores', 'No lo sé aún'],
    correct: 0,
  },
  {
    q: 'En SQL, ¿qué palabra se usa para leer datos de una tabla?',
    options: ['DELETE', 'SELECT', 'No lo sé aún'],
    correct: 1,
  },
];

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const { palette } = useSelvaTheme();
  const [step, setStep] = useState<'welcome' | 'goal' | 'placement'>('welcome');
  const [name, setName] = useState('');
  const [goalXp, setGoalXp] = useState(50);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const stepIndex = step === 'welcome' ? 0 : step === 'goal' ? 1 : 2;

  const finishWithCourse = (courseId: string) => {
    onComplete({
      name: name.trim() || 'Estudiante',
      dailyGoalXp: goalXp,
      recommendedCourseId: courseId,
    });
  };

  const evaluatePlacement = () => {
    const score = PLACEMENT_QUESTIONS.filter((item, idx) => answers[idx] === item.correct).length;
    finishWithCourse(score >= 2 ? 'python' : 'fundamentos');
  };

  return (
    <ScrollView
      style={[styles.root, { backgroundColor: palette.bg }]}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {/* Indicador de pasos moderno estilo iOS */}
      <View style={styles.dotsRow}>
        {[0, 1, 2].map((i) => (
          <View
            key={i}
            style={[
              styles.dot,
              {
                width: i === stepIndex ? 28 : 8,
                backgroundColor: i <= stepIndex ? palette.sky : palette.border,
              },
            ]}
          />
        ))}
      </View>

      <ScreenTransition key={`onb-${step}`} direction="right">
        <View style={styles.hero}>
          <ByteWidget mood={step === 'welcome' ? 'feliz' : 'pensando'} size={132} />
          <Text style={[styles.title, { color: palette.text }]}>
            {step === 'welcome'
              ? 'Qué tal, soy Byte'
              : step === 'goal'
              ? 'Elige tu ritmo diario'
              : 'Prueba rápida opcional'}
          </Text>
          <Text style={[styles.sub, { color: palette.textMuted }]}>
            {step === 'welcome'
              ? 'Aprenderás a programar desde cero en sesiones cortas, en español y sin internet.'
              : step === 'goal'
              ? 'Cada bloque dura de 3 a 5 minutos. Puedes ajustar tu meta cuando quieras.'
              : 'Dos preguntas cortas para sugerirte el mejor curso inicial.'}
          </Text>
        </View>

        {step === 'welcome' && (
          <View style={styles.block}>
            <Text style={[styles.label, { color: palette.textMuted }]}>
              ¿CÓMO TE GUSTARÍA LLAMARTE?
            </Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Ejemplo: Eduardo"
              placeholderTextColor={palette.textMuted}
              style={[
                styles.input,
                { backgroundColor: palette.surface, borderColor: palette.border, color: palette.text },
              ]}
            />
            <TactileButton label="CONTINUAR" variant="sky" onPress={() => setStep('goal')} />
          </View>
        )}

        {step === 'goal' && (
          <View style={styles.block}>
            {GOALS.map((g) => {
              const selected = goalXp === g.xp;
              return (
                <SpringPressable
                  key={g.xp}
                  onPress={() => setGoalXp(g.xp)}
                  pressScale={0.96}
                  style={[
                    styles.choiceCard,
                    {
                      backgroundColor: selected ? `${g.accent}1A` : palette.surface,
                      borderColor: selected ? g.accent : palette.border,
                    },
                  ]}
                >
                  <Text style={[styles.choiceTitle, { color: palette.text }]}>{g.label}</Text>
                  <Text
                    style={[
                      styles.choiceSub,
                      { color: selected ? g.accent : palette.textMuted },
                    ]}
                  >
                    {g.detail}
                  </Text>
                </SpringPressable>
              );
            })}
            <TactileButton
              label="EMPEZAR DESDE CERO"
              variant="sky"
              onPress={() => finishWithCourse('fundamentos')}
            />
            <TactileButton
              label="HACER PRUEBA DE NIVEL OPCIONAL"
              variant="surface"
              onPress={() => setStep('placement')}
            />
          </View>
        )}

        {step === 'placement' && (
          <View style={styles.block}>
            {PLACEMENT_QUESTIONS.map((item, qIdx) => (
              <View
                key={qIdx}
                style={[
                  styles.qCard,
                  { backgroundColor: palette.surface, borderColor: palette.border },
                ]}
              >
                <Text style={[styles.qText, { color: palette.text }]}>{item.q}</Text>
                {item.options.map((opt, oIdx) => {
                  const selected = answers[qIdx] === oIdx;
                  return (
                    <SpringPressable
                      key={oIdx}
                      onPress={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                      pressScale={0.97}
                      style={[
                        styles.choiceCard,
                        {
                          backgroundColor: selected ? palette.skyBg : palette.bg,
                          borderColor: selected ? palette.sky : palette.border,
                        },
                      ]}
                    >
                      <Text style={[styles.choiceTitle, { color: palette.text }]}>{opt}</Text>
                    </SpringPressable>
                  );
                })}
              </View>
            ))}
            <TactileButton
              label="VER MI CURSO RECOMENDADO"
              variant="sky"
              onPress={evaluatePlacement}
            />
          </View>
        )}
      </ScreenTransition>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: 22, gap: 18, paddingBottom: 34 },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
  },
  dot: { height: 6, borderRadius: 999 },
  hero: { alignItems: 'center', gap: 10, marginTop: 10, marginBottom: 16 },
  title: { fontSize: 27, fontWeight: '900', textAlign: 'center', letterSpacing: -0.5 },
  sub: { fontSize: 14.5, textAlign: 'center', lineHeight: 21, maxWidth: 310, fontWeight: '500' },
  block: { gap: 12 },
  label: { fontSize: 11, fontWeight: '900', letterSpacing: 0.7 },
  input: {
    minHeight: TOUCH_MIN + 4,
    borderRadius: 16,
    borderWidth: 1.5,
    paddingHorizontal: 15,
    fontSize: 16,
    fontWeight: '700',
  },
  choiceCard: {
    minHeight: TOUCH_MIN + 4,
    borderRadius: 16,
    borderWidth: 1.5,
    paddingHorizontal: 15,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  choiceTitle: { fontSize: 14.5, fontWeight: '800', flexShrink: 1 },
  choiceSub: { fontSize: 12.5, fontWeight: '700' },
  qCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 15,
    gap: 9,
  },
  qText: { fontSize: 14.5, fontWeight: '800', lineHeight: 20 },
});
