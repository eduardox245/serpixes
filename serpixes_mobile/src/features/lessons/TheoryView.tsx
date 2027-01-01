import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Code2,
  Lightbulb,
  X,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import type { LessonData } from '../../content/types';
import { useAppProgress } from '../../core/storage/useAppProgress';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { TOUCH_MIN, UI_COLORS } from '../../shared/theme/tokens';
import { ByteWidget } from '../../shared/components/ByteWidget';
import { SyntaxHighlightedLine } from '../../shared/components/SyntaxCodeBlock';
import { TactileButton } from '../../shared/components/TactileButton';
import { CourseIcon, getCourseVisualTheme } from '../../shared/components/CourseEmblem';
import { ScreenTransition, SpringPressable } from '../../shared/components/MotionPrimitives';

interface TheoryViewProps {
  lesson: LessonData;
  totalBlocks: number;
  onStartBlock: () => void;
  onExit: () => void;
}

export function TheoryView({ lesson, totalBlocks, onStartBlock, onExit }: TheoryViewProps) {
  const { palette, mode } = useSelvaTheme();
  const { progress } = useAppProgress();
  const isDark = mode === 'dark';

  const hasExample = Boolean(lesson.ejemploComentado && lesson.ejemploComentado.lines.length > 0);
  const hasNotes = Boolean(lesson.analogiaAlternativa || lesson.dondeDejaDeParecerse);

  const steps: Array<'idea' | 'code' | 'notes'> = ['idea'];
  if (hasExample) steps.push('code');
  if (hasNotes) steps.push('notes');

  const [stepIdx, setStepIdx] = useState(0);
  const [selectedLine, setSelectedLine] = useState(0);

  const currentStep = steps[stepIdx] ?? 'idea';
  const isLastStep = stepIdx >= steps.length - 1;

  const courseId = lesson.courseId || progress.activeCourseId;
  const courseVisual = getCourseVisualTheme(courseId);
  const accentColor = isDark ? UI_COLORS.mintSoft : courseVisual.bg;

  const exampleLines = lesson.ejemploComentado?.lines ?? [];
  const activeLineObj = exampleLines[selectedLine] ?? exampleLines[0];

  const handleNext = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    if (currentStep === 'code' && selectedLine + 1 < exampleLines.length) {
      setSelectedLine((l) => l + 1);
      return;
    }
    if (!isLastStep) {
      setStepIdx((s) => s + 1);
      return;
    }
    onStartBlock();
  };

  const handleBack = () => {
    if (stepIdx > 0) {
      setStepIdx((s) => s - 1);
    }
  };

  const nextLabel =
    currentStep === 'code' && selectedLine + 1 < exampleLines.length
      ? `VER LÍNEA ${selectedLine + 2} DE ${exampleLines.length}`
      : isLastStep
      ? 'EMPEZAR EJERCICIOS'
      : 'SIGUIENTE PASO';

  return (
    <View style={[styles.root, { backgroundColor: palette.bg }]}>
      {/* Cabecera con progreso por pasos y botón saltar */}
      <View style={styles.topRow}>
        <Pressable
          onPress={onExit}
          accessibilityRole="button"
          accessibilityLabel="Salir de la lección"
          style={[
            styles.closeBtn,
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          <X size={20} color={palette.textMuted} strokeWidth={2.5} />
        </Pressable>

        <View style={styles.stepBarWrap}>
          {steps.map((s, idx) => (
            <Pressable
              key={s}
              onPress={() => setStepIdx(idx)}
              style={[
                styles.stepSegment,
                {
                  backgroundColor:
                    idx <= stepIdx ? palette.primary : palette.trackBg,
                },
              ]}
            />
          ))}
        </View>

        <Pressable
          onPress={onStartBlock}
          accessibilityRole="button"
          accessibilityLabel="Ir directo a los ejercicios"
          style={styles.skipBtn}
        >
          <Text style={[styles.skipText, { color: palette.textMuted }]}>Saltar</Text>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <ScreenTransition key={`theory-step-${currentStep}`} direction="right">
          {currentStep === 'idea' && (
            <View style={styles.stepCol}>
              <View style={styles.stepBadgeRow}>
                <View
                  style={[
                    styles.stepChip,
                    { backgroundColor: isDark ? UI_COLORS.surfaceSlate : UI_COLORS.mintBg },
                  ]}
                >
                  <BookOpen size={14} color={palette.primary} />
                  <Text style={[styles.stepChipText, { color: palette.primary }]}>
                    PASO 1 DE {steps.length} · LA IDEA SIMPLE
                  </Text>
                </View>
              </View>

              <View style={styles.heroRow}>
                <ByteWidget mood="feliz" size={82} auraId={progress.equippedAura} />
                <View style={styles.heroTextCol}>
                  <Text style={[styles.lessonKicker, { color: palette.textMuted }]}>
                    Lección {lesson.order} · {totalBlocks} bloques
                  </Text>
                  <Text style={[styles.title, { color: palette.text }]}>
                    {lesson.title}
                  </Text>
                </View>
              </View>

              {/* Tarjeta 1: Analogía cotidiana */}
              <View
                style={[
                  styles.teachCard,
                  {
                    backgroundColor: palette.surface,
                    borderColor: palette.border,
                    borderBottomColor: palette.borderStrong,
                  },
                ]}
              >
                <Text style={[styles.cardKicker, { color: accentColor }]}>
                  IMAGÍNALO ASÍ
                </Text>
                <Text style={[styles.analogyText, { color: palette.text }]}>
                  {lesson.conceptAnalogy}
                </Text>
              </View>

              {/* Tarjeta 2: Para qué sirve */}
              <View
                style={[
                  styles.teachCard,
                  {
                    backgroundColor: isDark ? UI_COLORS.inkDark : UI_COLORS.indigoBg,
                    borderColor: isDark ? UI_COLORS.surfaceVioletAlt : UI_COLORS.borderLight,
                    borderBottomColor: isDark ? UI_COLORS.bgNavyDeep : UI_COLORS.indigoLight,
                  },
                ]}
              >
                <View style={styles.cardKickerRow}>
                  <Lightbulb size={15} color={isDark ? UI_COLORS.yellow : UI_COLORS.amberShadow} />
                  <Text
                    style={[
                      styles.cardKicker,
                      { color: isDark ? UI_COLORS.yellow : UI_COLORS.amberBrown },
                    ]}
                  >
                    ¿PARA QUÉ SIRVE EN LA VIDA REAL?
                  </Text>
                </View>
                <Text style={[styles.bodyText, { color: palette.text }]}>
                  {lesson.paraQue}
                </Text>
              </View>
            </View>
          )}

          {currentStep === 'code' && lesson.ejemploComentado && (
            <View style={styles.stepCol}>
              <View style={styles.stepBadgeRow}>
                <View
                  style={[
                    styles.stepChip,
                    { backgroundColor: isDark ? UI_COLORS.surfaceSlate : UI_COLORS.skyBg },
                  ]}
                >
                  <Code2 size={14} color={isDark ? UI_COLORS.sky : UI_COLORS.skyShadow} />
                  <Text
                    style={[
                      styles.stepChipText,
                      { color: isDark ? UI_COLORS.sky : UI_COLORS.skyShadow },
                    ]}
                  >
                    PASO 2 DE {steps.length} · CÓDIGO LÍNEA POR LÍNEA
                  </Text>
                </View>
              </View>

              <Text style={[styles.stepHeading, { color: palette.text }]}>
                Toca cada línea para ver qué hace
              </Text>

              {/* Bloque estilo IDE interactivo */}
              <View
                style={[
                  styles.exampleBox,
                  {
                    backgroundColor: UI_COLORS.bgNavyDeep,
                    borderColor: UI_COLORS.surfaceVioletAlt,
                  },
                ]}
              >
                <View style={styles.ideTopRow}>
                  <View style={styles.ideDots}>
                    <View style={[styles.ideDot, { backgroundColor: UI_COLORS.macRed }]} />
                    <View style={[styles.ideDot, { backgroundColor: UI_COLORS.macYellow }]} />
                    <View style={[styles.ideDot, { backgroundColor: UI_COLORS.macGreen }]} />
                  </View>
                  <Text style={styles.exampleLabel}>
                    {lesson.ejemploComentado.title}
                  </Text>
                </View>

                {exampleLines.map((line, idx) => {
                  const isFocused = idx === selectedLine;
                  return (
                    <Pressable
                      key={idx}
                      onPress={() => {
                        Haptics.selectionAsync().catch(() => {});
                        setSelectedLine(idx);
                      }}
                      style={[
                        styles.interactiveLine,
                        isFocused && styles.interactiveLineFocused,
                      ]}
                    >
                      <Text
                        style={[
                          styles.stepDot,
                          isFocused && { color: UI_COLORS.mintSoft },
                        ]}
                      >
                        {idx + 1}
                      </Text>
                      <View style={styles.exampleTextCol}>
                        <SyntaxHighlightedLine
                          code={line.code.replace(/^\d+\.\s*/, '')}
                        />
                      </View>
                    </Pressable>
                  );
                })}
              </View>

              {/* Explicación grande y clara de la línea seleccionada */}
              {activeLineObj && (
                <View
                  style={[
                    styles.lineExplainCard,
                    {
                      backgroundColor: palette.surface,
                      borderColor: palette.primary,
                      borderBottomColor: palette.primaryShadow,
                    },
                  ]}
                >
                  <ByteWidget mood="pensando" size={56} auraId={progress.equippedAura} />
                  <View style={styles.lineExplainTextCol}>
                    <Text style={[styles.lineExplainTag, { color: palette.primary }]}>
                      LÍNEA {selectedLine + 1} DE {exampleLines.length}
                    </Text>
                    <Text style={[styles.lineExplainBody, { color: palette.text }]}>
                      {activeLineObj.explanation}
                    </Text>
                  </View>
                </View>
              )}
            </View>
          )}

          {currentStep === 'notes' && (
            <View style={styles.stepCol}>
              <View style={styles.stepBadgeRow}>
                <View
                  style={[
                    styles.stepChip,
                    { backgroundColor: isDark ? UI_COLORS.bgWarmDark : UI_COLORS.orangeBg },
                  ]}
                >
                  <AlertTriangle size={14} color={UI_COLORS.amber} />
                  <Text style={[styles.stepChipText, { color: UI_COLORS.amberShadow }]}>
                    PASO {steps.length} DE {steps.length} · ANTES DE EMPEZAR
                  </Text>
                </View>
              </View>

              <Text style={[styles.stepHeading, { color: palette.text }]}>
                Recuerda esto en los ejercicios
              </Text>

              {lesson.analogiaAlternativa && (
                <View
                  style={[
                    styles.teachCard,
                    {
                      backgroundColor: palette.surface,
                      borderColor: palette.border,
                      borderBottomColor: palette.borderStrong,
                    },
                  ]}
                >
                  <Text style={[styles.cardKicker, { color: accentColor }]}>
                    OTRA FORMA FÁCIL DE RECORDARLO
                  </Text>
                  <Text style={[styles.bodyText, { color: palette.text }]}>
                    {lesson.analogiaAlternativa}
                  </Text>
                </View>
              )}

              {lesson.dondeDejaDeParecerse && (
                <View
                  style={[
                    styles.teachCard,
                    {
                      backgroundColor: isDark ? UI_COLORS.bgWarmDark : UI_COLORS.orangeBg,
                      borderColor: isDark ? UI_COLORS.borderSlate : UI_COLORS.amberBg,
                      borderBottomColor: isDark ? UI_COLORS.bgCardDark : UI_COLORS.dangerBg,
                    },
                  ]}
                >
                  <View style={styles.cardKickerRow}>
                    <AlertTriangle size={15} color={UI_COLORS.amberShadow} />
                    <Text style={[styles.cardKicker, { color: UI_COLORS.amberShadow }]}>
                      OJO CON ESTE DETALLE
                    </Text>
                  </View>
                  <Text style={[styles.bodyText, { color: palette.text }]}>
                    {lesson.dondeDejaDeParecerse}
                  </Text>
                </View>
              )}

              <View
                style={[
                  styles.tipBanner,
                  { backgroundColor: palette.surfaceAlt, borderColor: palette.border },
                ]}
              >
                <BookOpen size={16} color={palette.primary} />
                <Text style={[styles.tipBannerText, { color: palette.textMuted }]}>
                  Si olvidas algo durante el ejercicio, toca el ícono de libro arriba para volver a ver esta explicación.
                </Text>
              </View>
            </View>
          )}
        </ScreenTransition>
      </ScrollView>

      {/* Pie con Atrás + Siguiente / Empezar */}
      <View
        style={[
          styles.footer,
          { backgroundColor: palette.bg, borderTopColor: palette.border },
        ]}
      >
        {stepIdx > 0 && (
          <SpringPressable
            onPress={handleBack}
            accessibilityRole="button"
            accessibilityLabel="Paso anterior"
            style={[
              styles.backBtn,
              {
                backgroundColor: palette.surface,
                borderColor: palette.border,
                borderBottomColor: palette.borderStrong,
              },
            ]}
          >
            <ArrowLeft size={20} color={palette.text} strokeWidth={2.5} />
          </SpringPressable>
        )}
        <View style={styles.footerPrimary}>
          <TactileButton
            label={nextLabel}
            variant={isLastStep ? 'primary' : 'sky'}
            icon={
              isLastStep ? (
                <CourseIcon courseId={courseId} size={18} color={palette.onPrimary} />
              ) : (
                <ArrowRight size={18} color={palette.onSky} />
              )
            }
            onPress={handleNext}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 8,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBarWrap: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
  },
  stepSegment: {
    flex: 1,
    height: 8,
    borderRadius: 999,
  },
  skipBtn: {
    minHeight: TOUCH_MIN - 10,
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  skipText: {
    fontSize: 13,
    fontWeight: '800',
  },
  scroll: {
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 28,
  },
  stepCol: {
    gap: 14,
  },
  stepBadgeRow: {
    flexDirection: 'row',
  },
  stepChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  stepChipText: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  heroTextCol: {
    flex: 1,
    gap: 3,
  },
  lessonKicker: {
    fontSize: 12,
    fontWeight: '700',
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: -0.4,
    lineHeight: 27,
  },
  stepHeading: {
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: -0.3,
  },
  teachCard: {
    borderRadius: 22,
    borderWidth: 1.5,
    borderBottomWidth: 4,
    padding: 18,
    gap: 8,
  },
  cardKickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  cardKicker: {
    fontSize: 11.5,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  analogyText: {
    fontSize: 16.5,
    lineHeight: 25,
    fontWeight: '600',
  },
  bodyText: {
    fontSize: 15,
    lineHeight: 23,
    fontWeight: '500',
  },
  exampleBox: {
    borderRadius: 20,
    borderWidth: 1.5,
    padding: 14,
    gap: 8,
  },
  ideTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: UI_COLORS.surfaceViolet,
  },
  ideDots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  ideDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  exampleLabel: {
    color: UI_COLORS.indigoSoft,
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  interactiveLine: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  interactiveLineFocused: {
    backgroundColor: 'rgba(46, 224, 134, 0.12)',
    borderColor: 'rgba(74, 222, 128, 0.55)',
  },
  stepDot: {
    color: UI_COLORS.borderVioletSoft,
    fontFamily: 'monospace',
    fontSize: 13,
    fontWeight: '800',
    width: 18,
    marginTop: 1,
    textAlign: 'right',
  },
  exampleTextCol: { flex: 1 },
  lineExplainCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 22,
    borderWidth: 2,
    borderBottomWidth: 4,
    padding: 14,
  },
  lineExplainTextCol: {
    flex: 1,
    gap: 4,
  },
  lineExplainTag: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  lineExplainBody: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '600',
  },
  tipBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 16,
    borderWidth: 1,
    padding: 13,
  },
  tipBannerText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
    borderTopWidth: 1,
  },
  backBtn: {
    width: 52,
    height: 52,
    borderRadius: 16,
    borderWidth: 1.5,
    borderBottomWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerPrimary: {
    flex: 1,
  },
});
