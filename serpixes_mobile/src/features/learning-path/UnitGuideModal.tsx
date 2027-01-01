import React, { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Search,
  Sparkles,
  X,
} from 'lucide-react-native';
import { GLOSSARY_CATALOG } from '../../content/catalogLoader';
import type { UnitData } from '../../content/types';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { RADIUS, UI_COLORS } from '../../shared/theme/tokens';
import { ByteWidget } from '../../shared/components/ByteWidget';
import { CourseIcon, getCourseVisualTheme } from '../../shared/components/CourseEmblem';
import { SyntaxCodeBlock } from '../../shared/components/SyntaxCodeBlock';

interface UnitGuideModalProps {
  visible: boolean;
  unit: UnitData | null;
  courseTitle: string;
  onClose: () => void;
}

/**
 * Guía rápida por unidad para repaso sin salir del mapa:
 * resume los conceptos clave de cada lección, muestra ejemplos de código con
 * color de sintaxis y ofrece un mini glosario con buscador 100 % sin internet.
 */
export function UnitGuideModal({
  visible,
  unit,
  courseTitle,
  onClose,
}: UnitGuideModalProps) {
  const { palette } = useSelvaTheme();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<'resumen' | 'glosario'>('resumen');
  const [query, setQuery] = useState('');

  const visual = getCourseVisualTheme(unit?.courseId ?? 'fundamentos');

  const glossaryList = useMemo(() => {
    if (!unit) return [];
    const seen = new Set<string>();
    const combined: Array<{ term: string; simpleDefinition: string; example: string }> = [];

    // 1. Términos propios de las lecciones de esta unidad
    for (const lesson of unit.lessons) {
      for (const g of lesson.terminosGlosario ?? []) {
        const key = g.term.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          combined.push(g);
        }
      }
    }

    // 2. Complementar con términos del mismo curso desde glossary.json
    for (const entry of GLOSSARY_CATALOG) {
      if (entry.courseId === unit.courseId) {
        const key = entry.term.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          combined.push({
            term: entry.term,
            simpleDefinition: entry.simpleDefinition,
            example: entry.example,
          });
        }
      }
    }

    const q = query.trim().toLowerCase();
    if (!q) return combined;

    // Si el usuario escribe en el buscador, busca también en todo el glosario global
    const filteredLocal = combined.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.simpleDefinition.toLowerCase().includes(q)
    );
    if (filteredLocal.length > 0) return filteredLocal;

    return GLOSSARY_CATALOG.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.simpleDefinition.toLowerCase().includes(q)
    ).slice(0, 20);
  }, [unit, query]);

  if (!visible || !unit) return null;

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View
        style={[
          styles.root,
          { backgroundColor: palette.bg, paddingBottom: insets.bottom },
        ]}
      >
        {/* Encabezado fijo con botón de cierre y título de la unidad */}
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
          <View style={styles.headerLeft}>
            <View style={[styles.headerBadge, { backgroundColor: visual.bg }]}>
              <CourseIcon courseId={unit.courseId} size={20} color={UI_COLORS.white} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.kicker, { color: palette.primary }]}>
                GUÍA · MÓDULO {unit.order} · {courseTitle.toUpperCase()}
              </Text>
              <Text style={[styles.title, { color: palette.text }]} numberOfLines={1}>
                {unit.title}
              </Text>
            </View>
          </View>
          <Pressable
            onPress={onClose}
            accessibilityLabel="Cerrar guía de unidad"
            style={[
              styles.closeBtn,
              { backgroundColor: palette.surfaceAlt, borderColor: palette.border },
            ]}
          >
            <X size={20} color={palette.text} strokeWidth={2.5} />
          </Pressable>
        </View>

        {/* Selector de pestaña: Apuntes vs Glosario */}
        <View
          style={[
            styles.segmentWrap,
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          <Pressable
            onPress={() => setTab('resumen')}
            style={[
              styles.segmentBtn,
              tab === 'resumen' && { backgroundColor: palette.primary },
            ]}
          >
            <BookOpen size={15} color={tab === 'resumen' ? UI_COLORS.white : palette.textMuted} />
            <Text
              style={[
                styles.segmentText,
                { color: tab === 'resumen' ? UI_COLORS.white : palette.textMuted },
              ]}
            >
              Apuntes ({unit.lessons.length})
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setTab('glosario')}
            style={[
              styles.segmentBtn,
              tab === 'glosario' && { backgroundColor: palette.primary },
            ]}
          >
            <Sparkles size={15} color={tab === 'glosario' ? UI_COLORS.white : palette.textMuted} />
            <Text
              style={[
                styles.segmentText,
                { color: tab === 'glosario' ? UI_COLORS.white : palette.textMuted },
              ]}
            >
              Glosario ({glossaryList.length})
            </Text>
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {tab === 'resumen' ? (
            <>
              {/* Tarjeta de bienvenida de Byte */}
              <View
                style={[
                  styles.byteCard,
                  { backgroundColor: palette.surface, borderColor: palette.border },
                ]}
              >
                <ByteWidget mood="feliz" size={62} />
                <View style={{ flex: 1, gap: 4 }}>
                  <Text style={[styles.byteTitle, { color: palette.text }]}>
                    Tu cuaderno de repaso rápido
                  </Text>
                  <Text style={[styles.byteSub, { color: palette.textMuted }]}>
                    {unit.description ||
                      'Consulta las ideas clave y ejemplos de este módulo cuando quieras, sin repetir la lección entera.'}
                  </Text>
                </View>
              </View>

              {/* Tarjeta de resumen por cada lección de la unidad */}
              {unit.lessons.map((lesson) => {
                const snippetCode = lesson.ejemploComentado
                  ? lesson.ejemploComentado.lines.map((l) => l.code).join('\n')
                  : null;
                const keyPoints = lesson.resumen?.learnedPoints ?? [];

                return (
                  <View
                    key={lesson.id}
                    style={[
                      styles.lessonCard,
                      { backgroundColor: palette.surface, borderColor: palette.border },
                    ]}
                  >
                    <View style={styles.lessonTop}>
                      <View style={[styles.lessonNum, { backgroundColor: visual.bg }]}>
                        <Text style={styles.lessonNumText}>{lesson.order}</Text>
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={[styles.lessonTitle, { color: palette.text }]}>
                          {lesson.title}
                        </Text>
                        <Text style={[styles.lessonSub, { color: palette.textMuted }]}>
                          {lesson.subtitle}
                        </Text>
                      </View>
                    </View>

                    {/* Idea principal en palabras sencillas */}
                    <View
                      style={[
                        styles.ideaBox,
                        { backgroundColor: palette.surfaceAlt, borderColor: palette.border },
                      ]}
                    >
                      <View style={styles.ideaHead}>
                        <Lightbulb size={14} color={UI_COLORS.amber} />
                        <Text style={[styles.ideaLabel, { color: UI_COLORS.amber }]}>
                          EN PALABRAS SENCILLAS
                        </Text>
                      </View>
                      <Text style={[styles.ideaText, { color: palette.text }]}>
                        {lesson.conceptAnalogy}
                      </Text>
                      {lesson.paraQue ? (
                        <Text style={[styles.paraQueText, { color: palette.textMuted }]}>
                          Para qué sirve: {lesson.paraQue}
                        </Text>
                      ) : null}
                    </View>

                    {/* Ejemplo de código resaltado si existe */}
                    {snippetCode ? (
                      <SyntaxCodeBlock
                        code={snippetCode}
                        language={lesson.ejemploComentado?.language || 'python'}
                      />
                    ) : null}

                    {/* Puntos clave aprendidos */}
                    {keyPoints.length > 0 ? (
                      <View style={styles.pointsWrap}>
                        {keyPoints.slice(0, 3).map((pt, idx) => (
                          <View key={idx} style={styles.pointRow}>
                            <CheckCircle2 size={14} color={UI_COLORS.mint} style={{ marginTop: 2 }} />
                            <Text style={[styles.pointText, { color: palette.text }]}>{pt}</Text>
                          </View>
                        ))}
                      </View>
                    ) : null}

                    {/* Error común a evitar */}
                    {lesson.erroresComunes && lesson.erroresComunes.length > 0 ? (
                      <View
                        style={[
                          styles.pitfallBox,
                          {
                            backgroundColor: 'rgba(245, 158, 11, 0.1)',
                            borderColor: 'rgba(245, 158, 11, 0.35)',
                          },
                        ]}
                      >
                        <AlertTriangle size={14} color={UI_COLORS.amber} style={{ marginTop: 2 }} />
                        <Text style={[styles.pitfallText, { color: palette.text }]}>
                          Ojo: {lesson.erroresComunes[0]}
                        </Text>
                      </View>
                    ) : null}
                  </View>
                );
              })}
            </>
          ) : (
            <>
              {/* Buscador offline de términos */}
              <View
                style={[
                  styles.searchBox,
                  { backgroundColor: palette.surface, borderColor: palette.border },
                ]}
              >
                <Search size={17} color={palette.textMuted} />
                <TextInput
                  value={query}
                  onChangeText={setQuery}
                  placeholder="Buscar término (ej. variable, bucle, API...)"
                  placeholderTextColor={palette.textMuted}
                  style={[styles.searchInput, { color: palette.text }]}
                />
                {query.length > 0 && (
                  <Pressable onPress={() => setQuery('')} hitSlop={8}>
                    <X size={16} color={palette.textMuted} />
                  </Pressable>
                )}
              </View>

              {glossaryList.length === 0 ? (
                <View
                  style={[
                    styles.emptyBox,
                    { backgroundColor: palette.surface, borderColor: palette.border },
                  ]}
                >
                  <Text style={[styles.emptyText, { color: palette.textMuted }]}>
                    No encontramos ese término. Prueba con otra palabra como "función" o "lista".
                  </Text>
                </View>
              ) : (
                glossaryList.map((item, i) => (
                  <View
                    key={`${item.term}-${i}`}
                    style={[
                      styles.glossaryCard,
                      { backgroundColor: palette.surface, borderColor: palette.border },
                    ]}
                  >
                    <Text style={[styles.glossaryTerm, { color: palette.primary }]}>
                      {item.term}
                    </Text>
                    <Text style={[styles.glossaryDef, { color: palette.text }]}>
                      {item.simpleDefinition}
                    </Text>
                    {item.example ? (
                      <View
                        style={[
                          styles.glossaryEx,
                          { backgroundColor: palette.surfaceAlt, borderColor: palette.border },
                        ]}
                      >
                        <Text style={[styles.glossaryExText, { color: palette.textMuted }]}>
                          Ejemplo: {item.example}
                        </Text>
                      </View>
                    ) : null}
                  </View>
                ))
              )}
            </>
          )}
        </ScrollView>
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
    paddingHorizontal: 18,
    paddingTop: 46,
    paddingBottom: 14,
    borderBottomWidth: 1.5,
    gap: 12,
  },
  headerLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerBadge: {
    width: 42,
    height: 42,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kicker: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.7,
  },
  title: {
    fontSize: 18,
    fontWeight: '900',
    marginTop: 2,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 13,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentWrap: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 14,
    padding: 4,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    gap: 6,
  },
  segmentBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '800',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 42,
    gap: 14,
  },
  byteCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: RADIUS.xl,
    borderWidth: 1.5,
  },
  byteTitle: { fontSize: 15, fontWeight: '900' },
  byteSub: { fontSize: 12.5, lineHeight: 18, fontWeight: '600' },
  lessonCard: {
    padding: 15,
    borderRadius: RADIUS.xl,
    borderWidth: 1.5,
    gap: 12,
  },
  lessonTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  lessonNum: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lessonNumText: { color: UI_COLORS.white, fontSize: 13, fontWeight: '900' },
  lessonTitle: { fontSize: 15.5, fontWeight: '900' },
  lessonSub: { fontSize: 12, fontWeight: '600', marginTop: 1 },
  ideaBox: {
    padding: 12,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    gap: 5,
  },
  ideaHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  ideaLabel: { fontSize: 10, fontWeight: '900', letterSpacing: 0.6 },
  ideaText: { fontSize: 13, lineHeight: 19, fontWeight: '600' },
  paraQueText: { fontSize: 12, lineHeight: 17, fontWeight: '600', marginTop: 2 },
  pointsWrap: { gap: 6 },
  pointRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 7 },
  pointText: { flex: 1, fontSize: 12.5, lineHeight: 18, fontWeight: '600' },
  pitfallBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    padding: 10,
    borderRadius: RADIUS.md,
    borderWidth: 1,
  },
  pitfallText: { flex: 1, fontSize: 12, lineHeight: 17, fontWeight: '700' },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    paddingVertical: 2,
  },
  emptyBox: {
    padding: 20,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    alignItems: 'center',
  },
  emptyText: { fontSize: 13, textAlign: 'center', fontWeight: '600' },
  glossaryCard: {
    padding: 14,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    gap: 6,
  },
  glossaryTerm: { fontSize: 15, fontWeight: '900' },
  glossaryDef: { fontSize: 13, lineHeight: 19, fontWeight: '600' },
  glossaryEx: {
    padding: 9,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    marginTop: 2,
  },
  glossaryExText: { fontSize: 12, lineHeight: 17, fontWeight: '600' },
});
