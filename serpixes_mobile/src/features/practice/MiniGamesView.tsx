import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ArrowLeft, Bug, Clock, RotateCw, Zap } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { GLOSSARY_CATALOG } from '../../content/catalogLoader';
import { useAppProgress } from '../../core/storage/useAppProgress';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { RADIUS, TOUCH_MIN, UI_COLORS } from '../../shared/theme/tokens';
import { ByteWidget } from '../../shared/components/ByteWidget';
import { TactileButton } from '../../shared/components/TactileButton';

const BUG_CHALLENGES = [
  {
    lang: 'Python',
    lines: ['precio = 50', 'if precio = 50:', '  print("Exacto")'],
    bugIdx: 1,
    tip: 'Para comparar en un if se usa doble ==, no un solo =.',
  },
  {
    lang: 'JavaScript',
    lines: ['const total = 20;', 'total = 30;', 'console.log(total);'],
    bugIdx: 1,
    tip: 'Una constante (const) no se puede reasignar después.',
  },
  {
    lang: 'SQL',
    lines: ['SELECT nombre', 'FROM clientes', 'WHER ciudad = "Lima";'],
    bugIdx: 2,
    tip: 'La palabra correcta en SQL es WHERE.',
  },
  {
    lang: 'HTML',
    lines: ['<h1>Mi tienda</h1>', '<p>Bienvenidos</h1', '<p>Gracias</p>'],
    bugIdx: 1,
    tip: 'Una etiqueta <p> debe cerrarse con </p>.',
  },
  {
    lang: 'Python',
    lines: ['panes = "6"', 'total = panes + 2', 'print(total)'],
    bugIdx: 0,
    tip: '"6" con comillas es texto; para sumar debe ser el número 6.',
  },
];

const LIGHTNING_Q = [
  { code: 'x = 10\nx = 25\nprint(x)', options: ['10', '25', '35'], answer: '25' },
  { code: 'print(3 * 4 + 2)', options: ['14', '18', '10'], answer: '14' },
  { code: 'lista = ["pan", "leche"]\nprint(lista[0])', options: ['"pan"', '"leche"', '0'], answer: '"pan"' },
  { code: 'const a = 8;\nconsole.log(a > 5);', options: ['true', 'false', '8'], answer: 'true' },
];

export function BugHuntScreen({ onBack }: { onBack: () => void }) {
  const { palette } = useSelvaTheme();
  const { addPracticeReward } = useAppProgress();
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (finished) return;
    if (secondsLeft <= 0) {
      setFinished(true);
      if (score > 0) addPracticeReward(score * 10, score * 3);
      return;
    }
    const id = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [secondsLeft, finished, score, addPracticeReward]);

  const item = BUG_CHALLENGES[idx % BUG_CHALLENGES.length];

  const handleTapLine = (lineIdx: number) => {
    if (lineIdx === item.bugIdx) {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      const nextScore = score + 1;
      setScore(nextScore);
      setFeedback(`Bug cazado. ${item.tip}`);
      if (idx + 1 >= BUG_CHALLENGES.length) {
        setFinished(true);
        addPracticeReward(nextScore * 10, nextScore * 3);
      } else {
        setTimeout(() => {
          setIdx((i) => i + 1);
          setFeedback(null);
        }, 700);
      }
    } else {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
      setFeedback('Esa línea está bien. Revisa las demás.');
    }
  };

  return (
    <View style={[styles.root, { backgroundColor: palette.bg }]}>
      <HeaderBar title="Caza de bugs (60 s)" onBack={onBack} rightText={`${secondsLeft}s · ${score} pts`} />
      {finished ? (
        <View style={styles.centerBox}>
          <ByteWidget mood="celebrando" size={148} />
          <Text style={[styles.bigTitle, { color: palette.text }]}>
            Cazaste {score} bugs
          </Text>
          <Text style={[styles.subText, { color: palette.textMuted }]}>
            Ganaste +{score * 10} XP y +{score * 3} gemas.
          </Text>
          <TactileButton label="VOLVER A PRÁCTICA" variant="primary" onPress={onBack} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.metaLine}>
            <Bug size={16} color={palette.streak} />
            <Text style={[styles.metaLabel, { color: palette.text }]}>
              Reto {idx + 1} de {BUG_CHALLENGES.length} · {item.lang}
            </Text>
          </View>
          <View style={[styles.codeBox, { backgroundColor: palette.codeBg, borderColor: palette.codeBorder }]}>
            {item.lines.map((ln, i) => (
              <Pressable key={i} onPress={() => handleTapLine(i)} style={styles.codeLineBtn}>
                <Text style={styles.lineNum}>{i + 1}</Text>
                <Text style={[styles.codeLineText, { color: palette.codeText }]}>{ln}</Text>
              </Pressable>
            ))}
          </View>
          {feedback && (
            <View style={[styles.fbCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
              <Text style={[styles.fbText, { color: palette.text }]}>{feedback}</Text>
            </View>
          )}
        </ScrollView>
      )}
    </View>
  );
}

export function LightningScreen({ onBack }: { onBack: () => void }) {
  const { palette } = useSelvaTheme();
  const { addPracticeReward } = useAppProgress();
  const [idx, setIdx] = useState(0);
  const [hits, setHits] = useState(0);
  const [done, setDone] = useState(false);

  const q = LIGHTNING_Q[idx];

  const handlePick = (opt: string) => {
    const ok = opt === q.answer;
    const nextHits = ok ? hits + 1 : hits;
    setHits(nextHits);
    void Haptics.impactAsync(
      ok ? Haptics.ImpactFeedbackStyle.Light : Haptics.ImpactFeedbackStyle.Medium
    ).catch(() => {});

    if (idx + 1 >= LIGHTNING_Q.length) {
      setDone(true);
      addPracticeReward(nextHits * 8, nextHits * 2);
    } else {
      setIdx((i) => i + 1);
    }
  };

  return (
    <View style={[styles.root, { backgroundColor: palette.bg }]}>
      <HeaderBar title="Modo Relámpago" onBack={onBack} rightText={`${idx + 1}/${LIGHTNING_Q.length}`} />
      {done ? (
        <View style={styles.centerBox}>
          <ByteWidget mood="celebrando" size={148} />
          <Text style={[styles.bigTitle, { color: palette.text }]}>
            {hits} de {LIGHTNING_Q.length} aciertos
          </Text>
          <Text style={[styles.subText, { color: palette.textMuted }]}>
            Ganaste +{hits * 8} XP y +{hits * 2} gemas.
          </Text>
          <TactileButton label="VOLVER A PRÁCTICA" variant="primary" onPress={onBack} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.metaLine}>
            <Zap size={16} color={palette.combo} />
            <Text style={[styles.metaLabel, { color: palette.text }]}>
              ¿Qué imprime este código?
            </Text>
          </View>
          <View style={[styles.codeBox, { backgroundColor: palette.codeBg, borderColor: palette.codeBorder }]}>
            <Text style={[styles.codeLineText, { color: palette.codeText }]}>{q.code}</Text>
          </View>
          <View style={styles.opts}>
            {q.options.map((opt) => (
              <TactileButton
                key={opt}
                label={opt}
                variant="surface"
                onPress={() => handlePick(opt)}
              />
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

export function GlossaryFlashcardsScreen({ onBack }: { onBack: () => void }) {
  const { palette } = useSelvaTheme();
  const { addPracticeReward } = useAppProgress();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mastered, setMastered] = useState(0);

  const terms = useMemo(() => GLOSSARY_CATALOG, []);
  const item = terms[index % terms.length];

  const handleKnown = () => {
    const next = mastered + 1;
    setMastered(next);
    if (next % 3 === 0) {
      addPracticeReward(15, 5);
    }
    setFlipped(false);
    setIndex((i) => (i + 1) % terms.length);
  };

  return (
    <View style={[styles.root, { backgroundColor: palette.bg }]}>
      <HeaderBar
        title={`Glosario (${terms.length} términos)`}
        onBack={onBack}
        rightText={`Dominados: ${mastered}`}
      />
      <View style={styles.flashBody}>
        <Pressable
          onPress={() => setFlipped((f) => !f)}
          style={[
            styles.flashCard,
            { backgroundColor: palette.surface, borderColor: palette.primary },
          ]}
        >
          <Text style={[styles.courseTag, { color: palette.primary }]}>
            {item.courseTitle.toUpperCase()}
          </Text>
          <Text style={[styles.termTitle, { color: palette.text }]}>{item.term}</Text>
          {flipped ? (
            <>
              <Text style={[styles.termDef, { color: palette.text }]}>
                {item.simpleDefinition}
              </Text>
              <Text style={[styles.termEx, { color: palette.textMuted }]}>
                Ejemplo: {item.example}
              </Text>
            </>
          ) : (
            <View style={styles.flipHint}>
              <RotateCw size={16} color={palette.sky} />
              <Text style={[styles.flipHintText, { color: palette.sky }]}>
                Toca la tarjeta para ver la explicación
              </Text>
            </View>
          )}
        </Pressable>

        <View style={styles.opts}>
          <TactileButton label="YA LO ENTIENDO (+XP cada 3)" variant="primary" onPress={handleKnown} />
          <TactileButton
            label="SIGUIENTE TÉRMINO"
            variant="surface"
            onPress={() => {
              setFlipped(false);
              setIndex((i) => (i + 1) % terms.length);
            }}
          />
        </View>
      </View>
    </View>
  );
}

function HeaderBar({
  title,
  rightText,
  onBack,
}: {
  title: string;
  rightText?: string;
  onBack: () => void;
}) {
  const { palette } = useSelvaTheme();
  return (
    <View
      style={[
        styles.header,
        { backgroundColor: palette.surface, borderBottomColor: palette.border },
      ]}
    >
      <Pressable onPress={onBack} style={styles.backBtn} accessibilityLabel="Volver">
        <ArrowLeft size={20} color={palette.text} />
      </Pressable>
      <Text style={[styles.headerTitle, { color: palette.text }]}>{title}</Text>
      {rightText && (
        <View style={[styles.rightBadge, { backgroundColor: palette.surfaceAlt }]}>
          <Clock size={13} color={palette.primary} />
          <Text style={[styles.rightText, { color: palette.primary }]}>{rightText}</Text>
        </View>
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
    borderBottomWidth: 1.5,
  },
  backBtn: {
    width: TOUCH_MIN - 4,
    height: TOUCH_MIN - 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { fontSize: 16, fontWeight: '900', flex: 1 },
  rightBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
  },
  rightText: { fontSize: 12, fontWeight: '800' },
  scroll: { padding: 16, gap: 14 },
  metaLine: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  metaLabel: { fontSize: 14, fontWeight: '800' },
  codeBox: { borderRadius: RADIUS.lg, borderWidth: 2, padding: 12, gap: 6 },
  codeLineBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: TOUCH_MIN - 4,
    paddingHorizontal: 8,
  },
  lineNum: { fontFamily: 'monospace', fontSize: 12, color: UI_COLORS.inkSubtle, width: 18 },
  codeLineText: { fontFamily: 'monospace', fontSize: 14, fontWeight: '700', lineHeight: 22 },
  fbCard: { borderRadius: RADIUS.md, borderWidth: 1.5, padding: 12 },
  fbText: { fontSize: 13, fontWeight: '700' },
  opts: { gap: 10 },
  centerBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  bigTitle: { fontSize: 24, fontWeight: '900', textAlign: 'center' },
  subText: { fontSize: 15, textAlign: 'center' },
  flashBody: { flex: 1, padding: 16, justifyContent: 'space-between', gap: 16 },
  flashCard: {
    flex: 1,
    borderRadius: RADIUS.xl,
    borderWidth: 2,
    padding: 22,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  courseTag: { fontSize: 11, fontWeight: '900', letterSpacing: 0.7 },
  termTitle: { fontSize: 26, fontWeight: '900', textAlign: 'center' },
  termDef: { fontSize: 15, textAlign: 'center', lineHeight: 22, fontWeight: '600' },
  termEx: { fontSize: 13, textAlign: 'center', fontFamily: 'monospace' },
  flipHint: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 },
  flipHintText: { fontSize: 13, fontWeight: '800' },
});
