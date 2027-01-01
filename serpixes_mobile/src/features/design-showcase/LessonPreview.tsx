import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CheckCircle2, Pause, Sparkles, X, XCircle, Zap } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { RADIUS, TOUCH_MIN, UI_COLORS } from '../../shared/theme/tokens';
import { ByteWidget, type ByteMood } from '../../shared/components/ByteWidget';
import { SegmentedBlockProgress } from '../../shared/components/ElasticProgressBar';
import { AnswerChipGrid } from '../../shared/components/AnswerChipGrid';
import { TactileButton } from '../../shared/components/TactileButton';

interface LessonPreviewProps {
  onExit: () => void;
}

const CHIPS = [
  { id: 'eq', label: '=' },
  { id: 'eqeq', label: '==' },
  { id: 'plus', label: '+' },
  { id: 'colon', label: ':' },
];

export function LessonPreview({ onExit }: LessonPreviewProps) {
  const { palette } = useSelvaTheme();
  // Cero respuestas pre-marcadas ni pre-llenadas antes de tocar
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [result, setResult] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [combo, setCombo] = useState(3);
  const [completedBlock, setCompletedBlock] = useState(false);

  const selectedLabel = CHIPS.find((c) => c.id === selectedId)?.label ?? null;

  const byteMood: ByteMood =
    result === 'correct'
      ? 'celebrando'
      : result === 'wrong'
      ? 'pensando'
      : selectedId
      ? 'pensando'
      : 'idle';

  // Byte más grande, sobre todo al acertar (140 px) y al terminar bloque (156 px)
  const byteSize = result === 'correct' ? 140 : 108;

  const handleCheck = () => {
    if (!selectedId) return;
    if (selectedId === 'eq') {
      setResult('correct');
      setCombo((c) => c + 1);
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    } else {
      setResult('wrong');
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
    }
  };

  const handleResetTry = () => {
    setSelectedId(null);
    setResult('idle');
  };

  if (completedBlock) {
    return (
      <View style={[styles.root, styles.celebrationRoot, { backgroundColor: palette.bg }]}>
        <View style={styles.celebrationCenter}>
          <ByteWidget mood="celebrando" size={156} />
          <View style={[styles.comboBadgeBig, { backgroundColor: palette.comboBg }]}>
            <Sparkles size={18} color={palette.combo} />
            <Text style={[styles.comboBigText, { color: palette.combo }]}>
              BLOQUE 1 DE 2 COMPLETADO
            </Text>
          </View>
          <Text style={[styles.celebTitle, { color: palette.text }]}>
            Vas muy bien
          </Text>
          <Text style={[styles.celebSub, { color: palette.textMuted }]}>
            Ganaste +20 XP y tu avance ya quedó guardado. Puedes hacer una pausa o seguir con el bloque 2.
          </Text>

          <View style={styles.statsRow}>
            <View style={[styles.miniStat, { backgroundColor: palette.surface, borderColor: palette.border }]}>
              <Text style={[styles.miniStatValue, { color: palette.primary }]}>+20 XP</Text>
              <Text style={[styles.miniStatLabel, { color: palette.textMuted }]}>Ganados</Text>
            </View>
            <View style={[styles.miniStat, { backgroundColor: palette.surface, borderColor: palette.border }]}>
              <Text style={[styles.miniStatValue, { color: palette.combo }]}>x{combo}</Text>
              <Text style={[styles.miniStatLabel, { color: palette.textMuted }]}>Combo</Text>
            </View>
          </View>
        </View>

        <View style={styles.celebActions}>
          <TactileButton
            label="VOLVER AL RASTRO DE BYTE"
            variant="primary"
            onPress={onExit}
          />
          <TactileButton
            label="PAUSAR Y GUARDAR AVANCE"
            variant="surface"
            icon={<Pause size={17} color={palette.text} />}
            onPress={onExit}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.root, { backgroundColor: palette.bg }]}>
      {/* Cabecera de lección: cerrar, progreso segmentado por bloque, combo */}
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

        <SegmentedBlockProgress total={4} completed={result === 'correct' ? 4 : 3} />

        <View style={[styles.comboPill, { backgroundColor: palette.combo }]}>
          <Zap size={14} color={palette.onCombo} fill={palette.onCombo} />
          <Text style={[styles.comboText, { color: palette.onCombo }]}>x{combo}</Text>
        </View>
      </View>

      <View style={styles.blockMetaRow}>
        <Text style={[styles.blockMeta, { color: palette.textMuted }]}>
          Bloque 1 de 2 · Ejercicio {result === 'correct' ? 4 : 3} de 4
        </Text>
        <Text style={[styles.blockXp, { color: palette.primary }]}>+15 XP</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Byte grande acompañando y reaccionando */}
        <View style={styles.byteSection}>
          <ByteWidget mood={byteMood} size={byteSize} />
          <View
            style={[
              styles.promptBubble,
              { backgroundColor: palette.surface, borderColor: palette.borderStrong },
            ]}
          >
            <Text style={[styles.promptText, { color: palette.text }]}>
              {result === 'correct'
                ? 'Bien ahí. Un solo signo = guarda S/ 50 dentro de la caja.'
                : result === 'wrong'
                ? 'Casi: recuerda que un solo signo = guarda el dato; dos == comparan.'
                : 'En tu bodega quieres guardar S/ 50 en la caja precio. ¿Qué símbolo falta?'}
            </Text>
          </View>
        </View>

        {/* Bloque de código con hueco inicialmente VACÍO */}
        <View
          style={[
            styles.codeCard,
            { backgroundColor: palette.codeBg, borderColor: palette.codeBorder },
          ]}
        >
          <View style={styles.codeLine}>
            <Text style={[styles.codeMono, { color: palette.codeKeyword }]}>precio</Text>
            <View
              style={[
                styles.blankSlot,
                {
                  borderColor: selectedLabel
                    ? result === 'correct'
                      ? palette.primaryBright
                      : result === 'wrong'
                      ? palette.danger
                      : palette.skyBright
                    : UI_COLORS.inkSubtle,
                  backgroundColor: selectedLabel ? 'rgba(28, 176, 246, 0.18)' : 'rgba(255,255,255,0.06)',
                },
              ]}
            >
              <Text style={[styles.blankText, { color: selectedLabel ? UI_COLORS.white : UI_COLORS.inkLightMuted }]}>
                {selectedLabel ?? '___'}
              </Text>
            </View>
            <Text style={[styles.codeMono, { color: palette.codeNumber }]}>50</Text>
          </View>
          <Text style={[styles.codeMono, { color: palette.codeText }]}>
            <Text style={{ color: palette.codeFn }}>print</Text>(precio)
          </Text>
        </View>

        {/* Fichas 3D en rejilla 2x2 (sin ninguna marcada al inicio) */}
        <View style={styles.gridWrap}>
          <Text style={[styles.gridHint, { color: palette.textMuted }]}>
            Toca una ficha para completar el espacio:
          </Text>
          <AnswerChipGrid
            options={CHIPS}
            selectedId={selectedId}
            locked={result === 'correct'}
            correctId={result !== 'idle' ? 'eq' : null}
            onSelect={(id) => {
              setSelectedId(id);
              if (result === 'wrong') setResult('idle');
            }}
          />
        </View>
      </ScrollView>

      {/* Pie fijo: única acción principal (deshabilitada si no eligió respuesta) */}
      <View
        style={[
          styles.footer,
          {
            backgroundColor:
              result === 'correct'
                ? palette.successBg
                : result === 'wrong'
                ? palette.dangerBg
                : palette.surface,
            borderTopColor: palette.border,
          },
        ]}
      >
        {result === 'correct' && (
          <View style={styles.feedbackRow}>
            <CheckCircle2 size={20} color={palette.success} />
            <Text style={[styles.feedbackTitle, { color: palette.success }]}>
              Bien ahí · +15 XP · Combo x{combo}
            </Text>
          </View>
        )}

        {result === 'wrong' && (
          <View style={styles.feedbackRow}>
            <XCircle size={20} color={palette.danger} />
            <Text style={[styles.feedbackTitle, { color: palette.danger }]}>
              Inténtalo de nuevo: elige el signo que guarda un dato.
            </Text>
          </View>
        )}

        {result === 'correct' ? (
          <TactileButton
            label="CONTINUAR"
            variant="primary"
            onPress={() => setCompletedBlock(true)}
          />
        ) : result === 'wrong' ? (
          <TactileButton
            label="REINTENTAR"
            variant="danger"
            onPress={handleResetTry}
          />
        ) : (
          <TactileButton
            label="COMPROBAR"
            variant="primary"
            disabled={!selectedId}
            onPress={handleCheck}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 6,
  },
  closeBtn: {
    width: TOUCH_MIN - 4,
    height: TOUCH_MIN - 4,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  comboPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
  },
  comboText: {
    fontSize: 12,
    fontWeight: '800',
  },
  blockMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  blockMeta: {
    fontSize: 12,
    fontWeight: '700',
  },
  blockXp: {
    fontSize: 12,
    fontWeight: '800',
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 16,
  },
  byteSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingTop: 4,
  },
  promptBubble: {
    flex: 1,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    padding: 12,
  },
  promptText: {
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 20,
  },
  codeCard: {
    borderRadius: RADIUS.lg,
    borderWidth: 2,
    padding: 16,
    gap: 8,
  },
  codeLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  codeMono: {
    fontFamily: 'monospace',
    fontSize: 17,
    fontWeight: '700',
  },
  blankSlot: {
    minWidth: 58,
    height: 36,
    borderRadius: RADIUS.sm,
    borderWidth: 2,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  blankText: {
    fontFamily: 'monospace',
    fontSize: 17,
    fontWeight: '800',
  },
  gridWrap: {
    gap: 10,
  },
  gridHint: {
    fontSize: 13,
    fontWeight: '700',
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1.5,
    gap: 10,
  },
  feedbackRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  feedbackTitle: {
    fontSize: 14,
    fontWeight: '800',
    flex: 1,
  },
  celebrationRoot: {
    padding: 20,
    justifyContent: 'space-between',
  },
  celebrationCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  comboBadgeBig: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
  },
  comboBigText: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  celebTitle: {
    fontSize: 26,
    fontWeight: '900',
    textAlign: 'center',
  },
  celebSub: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 310,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 6,
  },
  miniStat: {
    minWidth: 120,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  miniStatValue: {
    fontSize: 20,
    fontWeight: '900',
  },
  miniStatLabel: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },
  celebActions: {
    gap: 10,
  },
});
