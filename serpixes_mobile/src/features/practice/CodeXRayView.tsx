import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ArrowLeft, ChevronLeft, ChevronRight, Cpu, RotateCcw } from 'lucide-react-native';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { RADIUS, TOUCH_MIN, UI_COLORS } from '../../shared/theme/tokens';
import { ByteWidget } from '../../shared/components/ByteWidget';
import { SyntaxHighlightedLine } from '../../shared/components/SyntaxCodeBlock';
import { SpringPressable } from '../../shared/components/MotionPrimitives';
import { playGameSfx } from '../../core/audio/sfxService';

interface XRayStep {
  lineIndex: number;
  memory: Record<string, string>;
  output?: string;
  explanation: string;
}

interface XRayLesson {
  id: string;
  title: string;
  language: string;
  code: string[];
  steps: XRayStep[];
}

const XRAY_LESSONS: XRayLesson[] = [
  {
    id: 'py_vars',
    title: 'Variables y cálculo',
    language: 'Python',
    code: [
      'precio = 15',
      'cantidad = 4',
      'total = precio * cantidad',
      'print("Total:", total)',
    ],
    steps: [
      {
        lineIndex: 0,
        memory: { precio: '15' },
        explanation: 'La computadora crea una cajita llamada "precio" y guarda el número 15.',
      },
      {
        lineIndex: 1,
        memory: { precio: '15', cantidad: '4' },
        explanation: 'Ahora guarda el número 4 en una segunda cajita llamada "cantidad".',
      },
      {
        lineIndex: 2,
        memory: { precio: '15', cantidad: '4', total: '60' },
        explanation: 'Multiplica 15 × 4 y guarda el resultado (60) dentro de "total".',
      },
      {
        lineIndex: 3,
        memory: { precio: '15', cantidad: '4', total: '60' },
        output: 'Total: 60',
        explanation: 'Muestra en pantalla el texto junto al valor actual de "total".',
      },
    ],
  },
  {
    id: 'py_if',
    title: 'Decisión if / else',
    language: 'Python',
    code: [
      'edad = 16',
      'if edad >= 18:',
      '    estado = "Mayor"',
      'else:',
      '    estado = "Menor"',
      'print(estado)',
    ],
    steps: [
      {
        lineIndex: 0,
        memory: { edad: '16' },
        explanation: 'Guarda 16 dentro de la variable "edad".',
      },
      {
        lineIndex: 1,
        memory: { edad: '16' },
        explanation: 'Pregunta: ¿16 es mayor o igual que 18? La respuesta es FALSO, así que salta la línea 3.',
      },
      {
        lineIndex: 3,
        memory: { edad: '16' },
        explanation: 'Como la condición fue falsa, entra automáticamente al camino "else".',
      },
      {
        lineIndex: 4,
        memory: { edad: '16', estado: '"Menor"' },
        explanation: 'Guarda el texto "Menor" dentro de la variable "estado".',
      },
      {
        lineIndex: 5,
        memory: { edad: '16', estado: '"Menor"' },
        output: 'Menor',
        explanation: 'Imprime el valor guardado en "estado" y termina el programa.',
      },
    ],
  },
  {
    id: 'py_loop',
    title: 'Bucle for (repetición)',
    language: 'Python',
    code: [
      'suma = 0',
      'for n in [2, 5, 3]:',
      '    suma = suma + n',
      'print("Suma:", suma)',
    ],
    steps: [
      {
        lineIndex: 0,
        memory: { suma: '0' },
        explanation: 'Empezamos con el acumulador "suma" en 0.',
      },
      {
        lineIndex: 2,
        memory: { n: '2', suma: '2' },
        explanation: 'Vuelta 1: n toma el valor 2. Ahora suma es 0 + 2 = 2.',
      },
      {
        lineIndex: 2,
        memory: { n: '5', suma: '7' },
        explanation: 'Vuelta 2: n toma el valor 5. Ahora suma es 2 + 5 = 7.',
      },
      {
        lineIndex: 2,
        memory: { n: '3', suma: '10' },
        explanation: 'Vuelta 3: n toma el valor 3. Ahora suma es 7 + 3 = 10.',
      },
      {
        lineIndex: 3,
        memory: { suma: '10' },
        output: 'Suma: 10',
        explanation: 'Al terminar la lista, sale del bucle e imprime el total: 10.',
      },
    ],
  },
  {
    id: 'js_func',
    title: 'Función en JavaScript',
    language: 'JavaScript',
    code: [
      'function aplicarDescuento(p) {',
      '  return p - 10;',
      '}',
      'const final = aplicarDescuento(45);',
      'console.log(final);',
    ],
    steps: [
      {
        lineIndex: 0,
        memory: { aplicarDescuento: 'función' },
        explanation: 'Registra la receta "aplicarDescuento", pero todavía no la ejecuta.',
      },
      {
        lineIndex: 3,
        memory: { p: '45' },
        explanation: 'Llama a la función pasándole 45 como valor del parámetro "p".',
      },
      {
        lineIndex: 1,
        memory: { p: '45', retorno: '35' },
        explanation: 'Calcula 45 - 10 y devuelve 35 hacia donde fue llamada.',
      },
      {
        lineIndex: 3,
        memory: { final: '35' },
        explanation: 'El valor devuelto (35) se guarda en la constante "final".',
      },
      {
        lineIndex: 4,
        memory: { final: '35' },
        output: '35',
        explanation: 'Muestra 35 en la consola.',
      },
    ],
  },
];

export function CodeXRayView({ onBack }: { onBack: () => void }) {
  const { palette } = useSelvaTheme();
  const [selectedId, setSelectedId] = useState(XRAY_LESSONS[0].id);
  const [stepIdx, setStepIdx] = useState(0);

  const lesson = XRAY_LESSONS.find((l) => l.id === selectedId) ?? XRAY_LESSONS[0];
  const step = lesson.steps[stepIdx] ?? lesson.steps[0];
  const memEntries = Object.entries(step.memory);
  const isLast = stepIdx >= lesson.steps.length - 1;

  const selectLesson = (id: string) => {
    setSelectedId(id);
    setStepIdx(0);
  };

  return (
    <View style={[styles.root, { backgroundColor: palette.bg }]}>
      <View
        style={[
          styles.header,
          { backgroundColor: palette.surface, borderBottomColor: palette.border },
        ]}
      >
        <Pressable onPress={onBack} style={styles.backBtn} accessibilityLabel="Volver a Práctica">
          <ArrowLeft size={20} color={palette.text} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={[styles.title, { color: palette.text }]}>Rayos X del código</Text>
          <Text style={[styles.sub, { color: palette.textMuted }]}>
            Mira qué hace la computadora línea por línea
          </Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Selector de ejemplos */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {XRAY_LESSONS.map((item) => {
            const active = item.id === lesson.id;
            return (
              <SpringPressable
                key={item.id}
                pressScale={0.95}
                onPress={() => selectLesson(item.id)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? palette.sky : palette.surface,
                    borderColor: active ? palette.sky : palette.border,
                  },
                ]}
              >
                <Text style={{ color: active ? UI_COLORS.white : palette.text, fontSize: 12, fontWeight: '800' }}>
                  {item.title}
                </Text>
              </SpringPressable>
            );
          })}
        </ScrollView>

        {/* Bloque de código con línea activa iluminada */}
        <View style={styles.ideFrame}>
          <View style={styles.ideHeader}>
            <View style={styles.dots}>
              <View style={[styles.dot, { backgroundColor: UI_COLORS.macRed }]} />
              <View style={[styles.dot, { backgroundColor: UI_COLORS.macYellow }]} />
              <View style={[styles.dot, { backgroundColor: UI_COLORS.macGreen }]} />
            </View>
            <Text style={styles.ideLang}>
              {lesson.language.toUpperCase()} · PASO {stepIdx + 1} DE {lesson.steps.length}
            </Text>
          </View>
          <View style={styles.codeBody}>
            {lesson.code.map((line, idx) => {
              const active = idx === step.lineIndex;
              return (
                <View
                  key={idx}
                  style={[
                    styles.codeRow,
                    active && styles.codeRowActive,
                  ]}
                >
                  <Text style={[styles.lineArrow, { opacity: active ? 1 : 0 }]}>▶</Text>
                  <Text style={styles.lineNum}>{idx + 1}</Text>
                  <View style={{ flex: 1 }}>
                    <SyntaxHighlightedLine code={line} />
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* Cajitas de Memoria (Variables en vivo) */}
        <View
          style={[
            styles.memCard,
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          <View style={styles.memHeader}>
            <Cpu size={16} color={UI_COLORS.mint} />
            <Text style={[styles.memTitle, { color: palette.textMuted }]}>
              MEMORIA EN ESTE INSTANTE
            </Text>
          </View>
          <View style={styles.memGrid}>
            {memEntries.map(([k, v]) => (
              <View key={k} style={styles.varBox}>
                <Text style={styles.varName}>{k}</Text>
                <Text style={styles.varVal}>{v}</Text>
              </View>
            ))}
          </View>
          {step.output && (
            <View style={styles.outStrip}>
              <Text style={styles.outTag}>SALIDA &gt;</Text>
              <Text style={styles.outVal}>{step.output}</Text>
            </View>
          )}
        </View>

        {/* Explicación amigable de Byte */}
        <View
          style={[
            styles.explainCard,
            { backgroundColor: palette.surface, borderColor: palette.sky },
          ]}
        >
          <ByteWidget mood={isLast ? 'celebrando' : 'pensando'} size={64} />
          <Text style={[styles.explainText, { color: palette.text }]}>
            {step.explanation}
          </Text>
        </View>

        {/* Controles paso a paso */}
        <View style={styles.controls}>
          <SpringPressable
            disabled={stepIdx === 0}
            pressScale={0.94}
            onPress={() => setStepIdx((i) => Math.max(0, i - 1))}
            style={[
              styles.ctrlBtn,
              {
                backgroundColor: palette.surface,
                borderColor: palette.border,
                opacity: stepIdx === 0 ? 0.45 : 1,
              },
            ]}
          >
            <ChevronLeft size={18} color={palette.text} />
            <Text style={[styles.ctrlText, { color: palette.text }]}>Anterior</Text>
          </SpringPressable>

          {isLast ? (
            <SpringPressable
              pressScale={0.94}
              onPress={() => setStepIdx(0)}
              style={[styles.ctrlBtnPrimary, { backgroundColor: UI_COLORS.mint }]}
            >
              <RotateCcw size={17} color={UI_COLORS.bgMintDeep} />
              <Text style={[styles.ctrlText, { color: UI_COLORS.bgMintDeep }]}>Repetir</Text>
            </SpringPressable>
          ) : (
            <SpringPressable
              pressScale={0.94}
              onPress={() => {
                playGameSfx('correct');
                setStepIdx((i) => Math.min(lesson.steps.length - 1, i + 1));
              }}
              style={[styles.ctrlBtnPrimary, { backgroundColor: palette.sky }]}
            >
              <Text style={[styles.ctrlText, { color: UI_COLORS.white }]}>Siguiente paso</Text>
              <ChevronRight size={18} color={UI_COLORS.white} />
            </SpringPressable>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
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
  title: { fontSize: 17, fontWeight: '900' },
  sub: { fontSize: 12, fontWeight: '600' },
  scroll: { padding: 16, gap: 14, paddingBottom: 30 },
  chips: { gap: 8, paddingRight: 10 },
  chip: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
    borderWidth: 1.5,
  },
  ideFrame: {
    borderRadius: 18,
    backgroundColor: UI_COLORS.bgNavyDeep,
    borderWidth: 1.5,
    borderColor: UI_COLORS.surfaceVioletAlt,
    overflow: 'hidden',
  },
  ideHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 9,
    backgroundColor: UI_COLORS.bgSlateDeep,
    borderBottomWidth: 1,
    borderBottomColor: UI_COLORS.surfaceViolet,
  },
  dots: { flexDirection: 'row', gap: 6 },
  dot: { width: 9, height: 9, borderRadius: 5 },
  ideLang: { color: UI_COLORS.indigoSoft, fontSize: 10.5, fontWeight: '800', letterSpacing: 0.7 },
  codeBody: { paddingVertical: 8, gap: 2 },
  codeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderLeftWidth: 3,
    borderLeftColor: 'transparent',
  },
  codeRowActive: {
    backgroundColor: 'rgba(126, 75, 219, 0.28)',
    borderLeftColor: UI_COLORS.mint,
  },
  lineArrow: { color: UI_COLORS.mint, fontSize: 10, width: 14 },
  lineNum: {
    color: UI_COLORS.borderVioletSoft,
    fontFamily: 'monospace',
    fontSize: 12,
    width: 18,
    marginRight: 8,
  },
  memCard: {
    borderRadius: 18,
    borderWidth: 1.5,
    padding: 14,
    gap: 10,
  },
  memHeader: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  memTitle: { fontSize: 11, fontWeight: '900', letterSpacing: 0.7 },
  memGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  varBox: {
    backgroundColor: UI_COLORS.bgNavyDeep,
    borderColor: UI_COLORS.borderViolet,
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    minWidth: 92,
  },
  varName: { color: UI_COLORS.indigoSoft, fontFamily: 'monospace', fontSize: 11, fontWeight: '700' },
  varVal: { color: UI_COLORS.mint, fontFamily: 'monospace', fontSize: 15, fontWeight: '900', marginTop: 2 },
  outStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: UI_COLORS.bgSlateDeep,
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: UI_COLORS.mint,
  },
  outTag: { color: UI_COLORS.sky, fontFamily: 'monospace', fontSize: 11, fontWeight: '900' },
  outVal: { color: UI_COLORS.white, fontFamily: 'monospace', fontSize: 13.5, fontWeight: '800' },
  explainCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 18,
    borderWidth: 1.5,
    padding: 12,
  },
  explainText: { flex: 1, fontSize: 13.5, lineHeight: 20, fontWeight: '600' },
  controls: { flexDirection: 'row', gap: 10 },
  ctrlBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 13,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
  },
  ctrlBtnPrimary: {
    flex: 1.4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 13,
    borderRadius: RADIUS.lg,
  },
  ctrlText: { fontSize: 14, fontWeight: '900' },
});
