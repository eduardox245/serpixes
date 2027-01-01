import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { Check, Play, RotateCcw } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { SpringPressable } from '../../shared/components/MotionPrimitives';
import type {
  ExerciseData,
  FindBugExercise,
  MatchPairsExercise,
  MiniProjectExercise,
  MultipleChoiceExercise,
  PredictOutputExercise,
  ReorderExercise,
  TapFillExercise,
  TypeCodeExercise,
} from '../../content/types';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { RADIUS, TOUCH_MIN, UI_COLORS } from '../../shared/theme/tokens';
import { AnswerChipGrid } from '../../shared/components/AnswerChipGrid';
import { CodeSymbolBar } from '../../shared/components/CodeSymbolBar';
import {
  SyntaxCodeBlock,
  SyntaxHighlightedLine,
  TerminalConsoleBox,
} from '../../shared/components/SyntaxCodeBlock';
import { TactileButton } from '../../shared/components/TactileButton';
import {
  ExpressHandlerView,
  HttpRequestView,
  NoSqlQueryView,
  type BackendDraft,
} from './BackendExerciseViews';

export interface ExerciseDraft extends BackendDraft {
  tapFillValues?: string[];
  selectedOptionId?: string | null;
  reorderSelected?: string[];
  bugLineIndex?: number | null;
  matchedPairs?: Record<string, string>;
  activeLeftId?: string | null;
  codeText?: string;
}

interface ExerciseBodyProps {
  exercise: ExerciseData;
  draft: ExerciseDraft;
  locked: boolean;
  runningCode: boolean;
  onChangeDraft: (patch: Partial<ExerciseDraft>) => void;
  onRunCode: () => void;
}

export function ExerciseBody({
  exercise,
  draft,
  locked,
  runningCode,
  onChangeDraft,
  onRunCode,
}: ExerciseBodyProps) {
  switch (exercise.type) {
    case 'tap_fill':
      return (
        <TapFillView
          exercise={exercise}
          values={draft.tapFillValues ?? []}
          locked={locked}
          onChange={(vals) => onChangeDraft({ tapFillValues: vals })}
        />
      );
    case 'multiple_choice':
      return (
        <MultipleChoiceView
          exercise={exercise}
          selectedId={draft.selectedOptionId ?? null}
          locked={locked}
          onSelect={(id) => onChangeDraft({ selectedOptionId: id })}
        />
      );
    case 'predict_output':
      return (
        <PredictOutputView
          exercise={exercise}
          selected={draft.selectedOptionId ?? null}
          locked={locked}
          onSelect={(val) => onChangeDraft({ selectedOptionId: val })}
        />
      );
    case 'reorder':
      return (
        <ReorderView
          exercise={exercise}
          selected={draft.reorderSelected ?? []}
          locked={locked}
          onChange={(list) => onChangeDraft({ reorderSelected: list })}
        />
      );
    case 'find_bug':
      return (
        <FindBugView
          exercise={exercise}
          selectedLine={draft.bugLineIndex ?? null}
          locked={locked}
          onSelectLine={(idx) => onChangeDraft({ bugLineIndex: idx })}
        />
      );
    case 'match_pairs':
      return (
        <MatchPairsView
          exercise={exercise}
          matched={draft.matchedPairs ?? {}}
          activeLeftId={draft.activeLeftId ?? null}
          locked={locked}
          onChange={(patch) => onChangeDraft(patch)}
        />
      );
    case 'type_code':
    case 'mini_project':
      return (
        <CodeEditorView
          exercise={exercise}
          code={draft.codeText ?? exercise.starterCode}
          output={draft.lastRunOutput ?? null}
          passed={draft.lastRunPassed ?? null}
          running={runningCode}
          locked={locked}
          onChangeCode={(codeText) => onChangeDraft({ codeText })}
          onRunCode={onRunCode}
        />
      );
    case 'http_request':
      return (
        <HttpRequestView
          exercise={exercise}
          draft={draft}
          running={runningCode}
          locked={locked}
          onChange={onChangeDraft}
          onRun={onRunCode}
        />
      );
    case 'nosql_query':
      return (
        <NoSqlQueryView
          exercise={exercise}
          draft={draft}
          running={runningCode}
          locked={locked}
          onChange={onChangeDraft}
          onRun={onRunCode}
        />
      );
    case 'express_handler':
      return (
        <ExpressHandlerView
          exercise={exercise}
          draft={draft}
          running={runningCode}
          locked={locked}
          onChange={onChangeDraft}
          onRun={onRunCode}
        />
      );
  }
}

function TapFillView({
  exercise,
  values,
  locked,
  onChange,
}: {
  exercise: TapFillExercise;
  values: string[];
  locked: boolean;
  onChange: (vals: string[]) => void;
}) {
  const { palette } = useSelvaTheme();
  const parts = exercise.codeTemplate.split('___');
  const blanksCount = Math.max(1, parts.length - 1);

  const chipOptions = exercise.options.map((opt, idx) => ({
    id: `${idx}::${opt}`,
    label: opt,
  }));

  const handleSelectChip = (chipId: string) => {
    const label = chipId.split('::').slice(1).join('::');
    if (blanksCount === 1) {
      onChange([label]);
      return;
    }
    if (values.length < blanksCount) {
      onChange([...values, label]);
    } else {
      onChange([...values.slice(0, blanksCount - 1), label]);
    }
  };

  const selectedChipId =
    blanksCount === 1 && values[0]
      ? chipOptions.find((c) => c.label === values[0])?.id ?? null
      : null;

  return (
    <View style={styles.section}>
      <View
        style={[
          styles.codeBox,
          { backgroundColor: palette.codeBg, borderColor: palette.codeBorder },
        ]}
      >
        <Text style={[styles.codeText, { color: palette.codeText }]}>
          {parts.map((part, idx) => (
            <React.Fragment key={idx}>
              {part}
              {idx < blanksCount && (
                <Text
                  style={[
                    styles.inlineBlank,
                    {
                      color: values[idx] ? UI_COLORS.white : UI_COLORS.inkLightMuted,
                      backgroundColor: values[idx]
                        ? 'rgba(28, 176, 246, 0.35)'
                        : 'rgba(255,255,255,0.1)',
                    },
                  ]}
                >
                  {` ${values[idx] ?? '___'} `}
                </Text>
              )}
            </React.Fragment>
          ))}
        </Text>
      </View>

      {blanksCount > 1 && values.length > 0 && !locked && (
        <Pressable
          onPress={() => onChange([])}
          style={[styles.clearLink, { borderColor: palette.border }]}
        >
          <RotateCcw size={14} color={palette.textMuted} />
          <Text style={[styles.clearLinkText, { color: palette.textMuted }]}>
            Limpiar espacios ({values.length}/{blanksCount})
          </Text>
        </Pressable>
      )}

      <Text style={[styles.hintLabel, { color: palette.textMuted }]}>
        {blanksCount > 1
          ? `Toca ${blanksCount} fichas en orden para completar:`
          : 'Toca una ficha para completar el espacio:'}
      </Text>

      <AnswerChipGrid
        options={chipOptions}
        selectedId={selectedChipId}
        locked={locked}
        onSelect={handleSelectChip}
      />
    </View>
  );
}

function MultipleChoiceView({
  exercise,
  selectedId,
  locked,
  onSelect,
}: {
  exercise: MultipleChoiceExercise;
  selectedId: string | null;
  locked: boolean;
  onSelect: (id: string) => void;
}) {
  const { palette } = useSelvaTheme();
  return (
    <View style={styles.section}>
      {exercise.codeSnippet && (
        <SyntaxCodeBlock code={exercise.codeSnippet} showLineNumbers showHeader />
      )}
      <View style={styles.optionList}>
        {exercise.options.map((opt, idx) => {
          const letter = String.fromCharCode(65 + idx);
          const isSelected = selectedId === opt.id;
          const isCorrect = locked && opt.id === exercise.correctOptionId;
          const isWrong = locked && isSelected && opt.id !== exercise.correctOptionId;
          return (
            <Pressable
              key={opt.id}
              disabled={locked}
              onPress={() => {
                void Haptics.selectionAsync().catch(() => {});
                onSelect(opt.id);
              }}
              style={[
                styles.optionCard,
                {
                  backgroundColor: isCorrect
                    ? palette.successBg
                    : isWrong
                    ? palette.dangerBg
                    : isSelected
                    ? palette.skyBg
                    : palette.surface,
                  borderColor: isCorrect
                    ? palette.primary
                    : isWrong
                    ? palette.danger
                    : isSelected
                    ? palette.sky
                    : palette.borderStrong,
                  borderBottomColor: isCorrect
                    ? palette.primaryShadow
                    : isWrong
                    ? palette.dangerShadow
                    : isSelected
                    ? palette.skyShadow
                    : palette.borderStrong,
                },
              ]}
            >
              <View style={styles.optionRow}>
                <View
                  style={[
                    styles.letterBadge,
                    {
                      backgroundColor: isCorrect
                        ? palette.primary
                        : isWrong
                        ? palette.danger
                        : isSelected
                        ? palette.sky
                        : palette.surfaceAlt,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.letterText,
                      {
                        color:
                          isCorrect || isWrong || isSelected ? UI_COLORS.white : palette.textMuted,
                      },
                    ]}
                  >
                    {letter}
                  </Text>
                </View>
                <View style={styles.optionTextWrap}>
                  <Text style={[styles.optionLabel, { color: palette.text }]}>{opt.label}</Text>
                  {(isCorrect || isWrong) && (
                    <Text
                      style={[
                        styles.optionExplain,
                        { color: isCorrect ? palette.primary : palette.danger },
                      ]}
                    >
                      {opt.explanation}
                    </Text>
                  )}
                </View>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function PredictOutputView({
  exercise,
  selected,
  locked,
  onSelect,
}: {
  exercise: PredictOutputExercise;
  selected: string | null;
  locked: boolean;
  onSelect: (val: string) => void;
}) {
  const { palette } = useSelvaTheme();
  return (
    <View style={styles.section}>
      <SyntaxCodeBlock code={exercise.code} showLineNumbers showHeader />
      <View style={styles.optionList}>
        {exercise.options.map((opt, idx) => {
          const isSelected = selected === opt;
          const isCorrect = locked && opt === exercise.correctOutput;
          const isWrong = locked && isSelected && opt !== exercise.correctOutput;
          return (
            <Pressable
              key={idx}
              disabled={locked}
              onPress={() => {
                void Haptics.selectionAsync().catch(() => {});
                onSelect(opt);
              }}
              style={[
                styles.optionCard,
                {
                  backgroundColor: isCorrect
                    ? palette.successBg
                    : isWrong
                    ? palette.dangerBg
                    : isSelected
                    ? palette.skyBg
                    : palette.surface,
                  borderColor: isCorrect
                    ? palette.primary
                    : isWrong
                    ? palette.danger
                    : isSelected
                    ? palette.sky
                    : palette.borderStrong,
                },
              ]}
            >
              <Text style={[styles.monoOption, { color: palette.text }]}>{opt}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function ReorderView({
  exercise,
  selected,
  locked,
  onChange,
}: {
  exercise: ReorderExercise;
  selected: string[];
  locked: boolean;
  onChange: (list: string[]) => void;
}) {
  const { palette } = useSelvaTheme();
  const remaining = exercise.items.filter((item) => !selected.includes(item));

  return (
    <View style={styles.section}>
      <Text style={[styles.hintLabel, { color: palette.textMuted }]}>
        Tu orden ({selected.length} / {exercise.items.length}) — toca un paso para quitarlo:
      </Text>
      <View
        style={[
          styles.orderBox,
          { backgroundColor: palette.surfaceAlt, borderColor: palette.borderStrong },
        ]}
      >
        {selected.length === 0 ? (
          <Text style={[styles.emptyOrder, { color: palette.textMuted }]}>
            Toca los pasos de abajo en el orden correcto.
          </Text>
        ) : (
          selected.map((item, idx) => (
            <Pressable
              key={item}
              disabled={locked}
              onPress={() => onChange(selected.filter((s) => s !== item))}
              style={[
                styles.orderItem,
                { backgroundColor: palette.skyBg, borderColor: palette.sky },
              ]}
            >
              <Text style={[styles.orderNum, { color: palette.sky }]}>{idx + 1}.</Text>
              <Text style={[styles.orderText, { color: palette.text }]}>{item}</Text>
            </Pressable>
          ))
        )}
      </View>

      <View style={styles.optionList}>
        {remaining.map((item) => (
          <Pressable
            key={item}
            disabled={locked}
            onPress={() => {
              void Haptics.selectionAsync().catch(() => {});
              onChange([...selected, item]);
            }}
            style={[
              styles.optionCard,
              { backgroundColor: palette.surface, borderColor: palette.borderStrong },
            ]}
          >
            <Text style={[styles.optionLabel, { color: palette.text }]}>{item}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

function FindBugView({
  exercise,
  selectedLine,
  locked,
  onSelectLine,
}: {
  exercise: FindBugExercise;
  selectedLine: number | null;
  locked: boolean;
  onSelectLine: (idx: number) => void;
}) {
  const { palette } = useSelvaTheme();
  return (
    <View style={styles.section}>
      <Text style={[styles.hintLabel, { color: palette.textMuted }]}>
        Toca la línea que tiene el error:
      </Text>
      <View
        style={[
          styles.codeBox,
          { backgroundColor: palette.codeBg, borderColor: palette.codeBorder, padding: 8 },
        ]}
      >
        {exercise.lines.map((line, idx) => {
          const isSelected = selectedLine === idx;
          const isBug = locked && idx === exercise.bugLineIndex;
          return (
            <Pressable
              key={idx}
              disabled={locked}
              onPress={() => {
                void Haptics.selectionAsync().catch(() => {});
                onSelectLine(idx);
              }}
              style={[
                styles.bugLineRow,
                {
                  backgroundColor: isBug
                    ? 'rgba(22, 184, 119, 0.28)'
                    : isSelected
                    ? 'rgba(28, 176, 246, 0.28)'
                    : 'transparent',
                  borderColor: isBug
                    ? palette.primaryBright
                    : isSelected
                    ? palette.skyBright
                    : 'transparent',
                },
              ]}
            >
              <Text style={styles.lineNum}>{idx + 1}</Text>
              <View style={{ flex: 1 }}>
                <SyntaxHighlightedLine code={line || ' '} />
              </View>
            </Pressable>
          );
        })}
      </View>

      {locked && (
        <View
          style={[
            styles.fixedBox,
            { backgroundColor: palette.successBg, borderColor: palette.primary },
          ]}
        >
          <Text style={[styles.fixedLabel, { color: palette.primary }]}>
            Línea corregida:
          </Text>
          <Text style={[styles.monoOption, { color: palette.text }]}>
            {exercise.fixedLine}
          </Text>
        </View>
      )}
    </View>
  );
}

function MatchPairsView({
  exercise,
  matched,
  activeLeftId,
  locked,
  onChange,
}: {
  exercise: MatchPairsExercise;
  matched: Record<string, string>;
  activeLeftId: string | null;
  locked: boolean;
  onChange: (patch: Partial<ExerciseDraft>) => void;
}) {
  const { palette, reducedMotion } = useSelvaTheme();
  const [wrongPair, setWrongPair] = useState<{ leftId: string; rightText: string } | null>(null);
  const shakeX = useSharedValue(0);

  const shuffledRight = useMemo(() => {
    const arr = [...exercise.pairs];
    return arr.sort((a, b) => a.right.localeCompare(b.right));
  }, [exercise.pairs]);

  const matchedRightValues = new Set(Object.values(matched));

  const shakeStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shakeX.value }],
  }));

  const handleRightPress = (rightText: string) => {
    if (!activeLeftId || locked || matchedRightValues.has(rightText)) return;
    const leftPair = exercise.pairs.find((p) => p.id === activeLeftId);
    if (!leftPair) return;

    if (leftPair.right === rightText) {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      setWrongPair(null);
      onChange({
        matchedPairs: { ...matched, [activeLeftId]: rightText },
        activeLeftId: null,
      });
    } else {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
      setWrongPair({ leftId: activeLeftId, rightText });
      if (!reducedMotion) {
        shakeX.value = withSequence(
          withTiming(-9, { duration: 55 }),
          withTiming(9, { duration: 55 }),
          withTiming(-6, { duration: 55 }),
          withTiming(6, { duration: 55 }),
          withTiming(0, { duration: 55 })
        );
      }
      setTimeout(() => {
        setWrongPair(null);
        onChange({ activeLeftId: null });
      }, 450);
    }
  };

  return (
    <View style={styles.section}>
      <Text style={[styles.hintLabel, { color: palette.textMuted }]}>
        Toca un elemento de la izquierda y luego su pareja correcta a la derecha:
      </Text>
      <Animated.View style={[styles.pairsCols, shakeStyle]}>
        <View style={styles.pairsCol}>
          {exercise.pairs.map((p) => {
            const isMatched = Boolean(matched[p.id]);
            const isWrong = wrongPair?.leftId === p.id;
            const isActive = activeLeftId === p.id && !isWrong;
            return (
              <SpringPressable
                key={p.id}
                disabled={locked || isMatched}
                pressScale={0.94}
                haptic={false}
                onPress={() => {
                  void Haptics.selectionAsync().catch(() => {});
                  setWrongPair(null);
                  onChange({ activeLeftId: p.id });
                }}
                style={[
                  styles.pairCard,
                  {
                    opacity: isMatched ? 0.58 : 1,
                    backgroundColor: isWrong
                      ? palette.dangerBg
                      : isActive
                      ? palette.skyBg
                      : isMatched
                      ? palette.successBg
                      : palette.surface,
                    borderColor: isWrong
                      ? palette.danger
                      : isActive
                      ? palette.sky
                      : isMatched
                      ? palette.primary
                      : palette.borderStrong,
                  },
                ]}
              >
                <Text style={[styles.pairText, { color: palette.text }]}>{p.left}</Text>
                {isMatched && <Check size={15} color={palette.primary} />}
              </SpringPressable>
            );
          })}
        </View>

        <View style={styles.pairsCol}>
          {shuffledRight.map((p) => {
            const used = matchedRightValues.has(p.right);
            const isWrong = wrongPair?.rightText === p.right;
            return (
              <SpringPressable
                key={p.id}
                disabled={locked || used}
                pressScale={0.94}
                haptic={false}
                onPress={() => handleRightPress(p.right)}
                style={[
                  styles.pairCard,
                  {
                    opacity: used ? 0.58 : 1,
                    backgroundColor: isWrong
                      ? palette.dangerBg
                      : used
                      ? palette.successBg
                      : palette.surface,
                    borderColor: isWrong
                      ? palette.danger
                      : used
                      ? palette.primary
                      : palette.borderStrong,
                  },
                ]}
              >
                <Text style={[styles.pairText, { color: palette.text }]}>{p.right}</Text>
                {used && <Check size={15} color={palette.primary} />}
              </SpringPressable>
            );
          })}
        </View>
      </Animated.View>
    </View>
  );
}

function CodeEditorView({
  exercise,
  code,
  output,
  passed,
  running,
  locked,
  onChangeCode,
  onRunCode,
}: {
  exercise: TypeCodeExercise | MiniProjectExercise;
  code: string;
  output: string | null;
  passed: boolean | null;
  running: boolean;
  locked: boolean;
  onChangeCode: (c: string) => void;
  onRunCode: () => void;
}) {
  const { palette } = useSelvaTheme();
  return (
    <View style={styles.section}>
      {exercise.type === 'mini_project' && (
        <View
          style={[
            styles.briefCard,
            { backgroundColor: palette.surfaceAlt, borderColor: palette.border },
          ]}
        >
          <Text style={[styles.briefTitle, { color: palette.primary }]}>
            {exercise.title}
          </Text>
          <Text style={[styles.briefBody, { color: palette.text }]}>{exercise.brief}</Text>
          {exercise.checklist.map((item, idx) => (
            <Text key={idx} style={[styles.checklistItem, { color: palette.textMuted }]}>
              • {item}
            </Text>
          ))}
        </View>
      )}

      {!locked && (
        <CodeSymbolBar
          language={exercise.language}
          onInsert={(tok) => onChangeCode(code + tok)}
        />
      )}

      <TextInput
        value={code}
        onChangeText={onChangeCode}
        editable={!locked}
        multiline
        autoCapitalize="none"
        autoCorrect={false}
        spellCheck={false}
        textAlignVertical="top"
        style={[
          styles.codeInput,
          {
            backgroundColor: palette.codeBg,
            borderColor: palette.codeBorder,
            color: palette.codeText,
          },
        ]}
      />

      <TactileButton
        label={running ? 'EJECUTANDO SIN INTERNET...' : 'EJECUTAR CÓDIGO'}
        variant="sky"
        disabled={running || locked}
        icon={
          running ? (
            <ActivityIndicator size="small" color={palette.onSky} />
          ) : (
            <Play size={17} color={palette.onSky} fill={palette.onSky} />
          )
        }
        onPress={onRunCode}
      />

      {output !== null && (
        <TerminalConsoleBox
          output={output || '(sin salida)'}
          passed={passed}
          title={`${exercise.language || 'código'} · salida >`}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: 12 },
  codeBox: {
    borderRadius: RADIUS.lg,
    borderWidth: 2,
    padding: 14,
  },
  codeText: {
    fontFamily: 'monospace',
    fontSize: 15,
    lineHeight: 24,
    fontWeight: '700',
  },
  inlineBlank: {
    fontFamily: 'monospace',
    fontWeight: '800',
    borderRadius: 6,
  },
  clearLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
  },
  clearLinkText: { fontSize: 12, fontWeight: '700' },
  hintLabel: { fontSize: 13, fontWeight: '700' },
  optionList: { gap: 10 },
  optionCard: {
    minHeight: TOUCH_MIN + 6,
    borderRadius: RADIUS.lg,
    borderWidth: 2,
    borderBottomWidth: 4,
    paddingHorizontal: 14,
    paddingVertical: 12,
    justifyContent: 'center',
    gap: 4,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  letterBadge: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterText: {
    fontSize: 13,
    fontWeight: '900',
  },
  optionTextWrap: {
    flex: 1,
    gap: 3,
  },
  optionLabel: { fontSize: 14, fontWeight: '700', lineHeight: 20 },
  optionExplain: { fontSize: 12, fontWeight: '700', lineHeight: 17 },
  monoOption: { fontFamily: 'monospace', fontSize: 14, fontWeight: '700' },
  orderBox: {
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    padding: 10,
    gap: 8,
    minHeight: 74,
    justifyContent: 'center',
  },
  emptyOrder: { fontSize: 13, textAlign: 'center', fontWeight: '600' },
  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    padding: 10,
  },
  orderNum: { fontSize: 13, fontWeight: '900' },
  orderText: { fontSize: 13, fontWeight: '700', flex: 1 },
  bugLineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: TOUCH_MIN - 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.sm,
    borderWidth: 1.5,
  },
  lineNum: { fontFamily: 'monospace', fontSize: 12, color: UI_COLORS.inkSubtle, width: 18 },
  fixedBox: {
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    padding: 12,
    gap: 4,
  },
  fixedLabel: { fontSize: 12, fontWeight: '800' },
  pairsCols: { flexDirection: 'row', gap: 10 },
  pairsCol: { flex: 1, gap: 8 },
  pairCard: {
    minHeight: TOUCH_MIN + 6,
    borderRadius: RADIUS.md,
    borderWidth: 2,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  pairText: { fontSize: 12, fontWeight: '700', flex: 1 },
  briefCard: {
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    padding: 12,
    gap: 6,
  },
  briefTitle: { fontSize: 14, fontWeight: '800' },
  briefBody: { fontSize: 13, lineHeight: 19, fontWeight: '600' },
  checklistItem: { fontSize: 12, lineHeight: 18, fontWeight: '600' },
  codeInput: {
    minHeight: 130,
    borderRadius: RADIUS.lg,
    borderWidth: 2,
    padding: 14,
    fontFamily: 'monospace',
    fontSize: 14,
    lineHeight: 22,
  },
  outputBox: {
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    padding: 12,
    gap: 4,
  },
  outputLabel: { fontSize: 12, fontWeight: '800' },
});
