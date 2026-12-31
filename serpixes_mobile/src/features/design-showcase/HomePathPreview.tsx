import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import {
  BookOpen,
  Check,
  Flame,
  Gem,
  Gift,
  Lock,
  Moon,
  Play,
  Sun,
} from 'lucide-react-native';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { RADIUS, TOUCH_MIN } from '../../shared/theme/tokens';
import { ByteWidget } from '../../shared/components/ByteWidget';
import { ElasticProgressBar } from '../../shared/components/ElasticProgressBar';
import { TactileButton } from '../../shared/components/TactileButton';

interface HomePathPreviewProps {
  onOpenLesson: () => void;
}

export function HomePathPreview({ onOpenLesson }: HomePathPreviewProps) {
  const { palette, mode, toggleMode } = useSelvaTheme();

  return (
    <View style={[styles.root, { backgroundColor: palette.bg }]}>
      {/* Barra superior: curso, racha, gemas y cambio Claro/Oscuro */}
      <View
        style={[
          styles.topBar,
          { backgroundColor: palette.surface, borderBottomColor: palette.border },
        ]}
      >
        <View style={styles.coursePill}>
          <BookOpen size={20} color={palette.primary} strokeWidth={2.4} />
          <Text style={[styles.courseName, { color: palette.text }]}>Fundamentos</Text>
        </View>

        <View style={styles.topStats}>
          <View style={[styles.statChip, { backgroundColor: palette.streakBg }]}>
            <Flame size={16} color={palette.streak} fill={palette.streak} />
            <Text style={[styles.statText, { color: palette.streakText }]}>7</Text>
          </View>

          <View style={[styles.statChip, { backgroundColor: palette.skyBg }]}>
            <Gem size={16} color={palette.sky} />
            <Text style={[styles.statText, { color: palette.sky }]}>140</Text>
          </View>

          <Pressable
            onPress={toggleMode}
            accessibilityRole="button"
            accessibilityLabel={mode === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            style={[
              styles.themeBtn,
              { backgroundColor: palette.surfaceAlt, borderColor: palette.border },
            ]}
          >
            {mode === 'dark' ? (
              <Sun size={18} color={palette.text} />
            ) : (
              <Moon size={18} color={palette.text} />
            )}
          </Pressable>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Meta diaria de XP compacta arriba (tomada de la Propuesta B) */}
        <View
          style={[
            styles.goalCard,
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          <View style={styles.goalHeader}>
            <Text style={[styles.goalTitle, { color: palette.text }]}>Meta de hoy</Text>
            <Text style={[styles.goalXp, { color: palette.primary }]}>35 / 50 XP</Text>
          </View>
          <ElasticProgressBar progress={0.7} height={10} />
          <Text style={[styles.goalHint, { color: palette.textMuted }]}>
            Te falta 1 bloque corto (4 min) para completar tu día.
          </Text>
        </View>

        {/* Escenario propio: El Rastro de Byte — Claro del Bosque */}
        <View
          style={[
            styles.trailCard,
            { backgroundColor: palette.sceneSkyTop, borderColor: palette.border },
          ]}
        >
          {/* Paisaje ilustrado vectorial del bioma */}
          <View style={styles.sceneBackdrop} pointerEvents="none">
            <Svg width="100%" height="100%" viewBox="0 0 340 430" preserveAspectRatio="none">
              <Path
                d="M0 95 Q85 55 170 88 T340 78 L340 430 L0 430 Z"
                fill={palette.sceneHillBack}
                opacity={0.75}
              />
              <Path
                d="M0 160 Q110 120 210 158 T340 142 L340 430 L0 430 Z"
                fill={palette.sceneHillFront}
                opacity={0.55}
              />
              {/* Sendero orgánico del Rastro de Byte */}
              <Path
                d="M 96 98 C 96 155, 240 145, 232 214 C 224 282, 110 278, 120 356"
                stroke={palette.trailPath}
                strokeWidth="22"
                strokeLinecap="round"
                fill="none"
              />
              <Path
                d="M 96 98 C 96 155, 240 145, 232 214 C 224 282, 110 278, 120 356"
                stroke={palette.trailDash}
                strokeWidth="4"
                strokeDasharray="10 10"
                strokeLinecap="round"
                fill="none"
              />
              {/* Detalles botánicos suaves */}
              <Circle cx="290" cy="54" r="18" fill={palette.primaryBright} opacity={0.14} />
              <Circle cx="46" cy="245" r="24" fill={palette.primaryBright} opacity={0.12} />
            </Svg>
          </View>

          {/* Cabecera del escenario */}
          <View style={styles.sceneHeader}>
            <View>
              <Text style={[styles.sceneKicker, { color: palette.primary }]}>
                EL RASTRO DE BYTE · UNIDAD 1
              </Text>
              <Text style={[styles.sceneTitle, { color: palette.text }]}>
                Claro del Bosque: guardar datos
              </Text>
            </View>
          </View>

          {/* Paso 1 completado */}
          <View style={[styles.nodeRow, { justifyContent: 'flex-start', paddingLeft: 28 }]}>
            <View style={[styles.nodeShadow, { backgroundColor: palette.primaryShadow }]}>
              <View style={[styles.nodeCircle, { backgroundColor: palette.primary }]}>
                <Check size={28} color={palette.onPrimary} strokeWidth={3} />
              </View>
            </View>
            <View style={[styles.nodeTag, { backgroundColor: palette.surface, borderColor: palette.border }]}>
              <Text style={[styles.nodeTagTitle, { color: palette.text }]}>1. Receta en orden</Text>
              <Text style={[styles.nodeTagSub, { color: palette.primary }]}>2/2 bloques listos</Text>
            </View>
          </View>

          {/* Paso 2 activo: Byte avanzando en el sendero (sin botón duplicado compitiendo) */}
          <Pressable
            onPress={onOpenLesson}
            accessibilityRole="button"
            accessibilityLabel="Abrir lección 2: Cajas con etiqueta"
            style={[styles.nodeRow, { justifyContent: 'flex-end', paddingRight: 16, marginVertical: 14 }]}
          >
            <View style={styles.byteOnTrail}>
              <View
                style={[
                  styles.speechBubble,
                  { backgroundColor: palette.surface, borderColor: palette.borderStrong },
                ]}
              >
                <Text style={[styles.speechText, { color: palette.text }]}>
                  ¡Vamos por el bloque 2 de Cajas con etiqueta!
                </Text>
              </View>
              <ByteWidget mood="feliz" size={96} />
            </View>

            <View style={[styles.activeRing, { borderColor: palette.sky }]}>
              <View style={[styles.nodeShadow, { backgroundColor: palette.skyShadow }]}>
                <View style={[styles.nodeCircle, { backgroundColor: palette.sky }]}>
                  <Play size={26} color={palette.onSky} fill={palette.onSky} />
                </View>
              </View>
            </View>
          </Pressable>

          {/* Paso 3: Cofre de unidad en el camino */}
          <View style={[styles.nodeRow, { justifyContent: 'flex-start', paddingLeft: 44 }]}>
            <View style={[styles.chestShadow, { backgroundColor: palette.comboShadow }]}>
              <View style={[styles.chestBox, { backgroundColor: palette.combo }]}>
                <Gift size={26} color={palette.onCombo} strokeWidth={2.3} />
              </View>
            </View>
            <View style={[styles.nodeTag, { backgroundColor: palette.surface, borderColor: palette.border }]}>
              <Text style={[styles.nodeTagTitle, { color: palette.text }]}>Cofre de Unidad 1</Text>
              <Text style={[styles.nodeTagSub, { color: palette.textMuted }]}>+30 gemas al terminar</Text>
            </View>
          </View>

          {/* Paso 4 bloqueado */}
          <View style={[styles.nodeRow, { justifyContent: 'flex-end', paddingRight: 52, marginTop: 14, opacity: 0.75 }]}>
            <View style={[styles.nodeTag, { backgroundColor: palette.surface, borderColor: palette.border }]}>
              <Text style={[styles.nodeTagTitle, { color: palette.textMuted }]}>3. Tipos de cajas</Text>
            </View>
            <View style={[styles.nodeShadow, { backgroundColor: palette.borderStrong }]}>
              <View style={[styles.nodeCircleSmall, { backgroundColor: palette.trackBg }]}>
                <Lock size={20} color={palette.textMuted} />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* ÚNICA acción principal de la pantalla de Inicio */}
      <View
        style={[
          styles.ctaDock,
          { backgroundColor: palette.surface, borderTopColor: palette.border },
        ]}
      >
        <TactileButton
          label="CONTINUAR BLOQUE 2 DE 2"
          variant="primary"
          onPress={onOpenLesson}
          icon={<Play size={18} color={palette.onPrimary} fill={palette.onPrimary} />}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1.5,
  },
  coursePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  courseName: {
    fontSize: 17,
    fontWeight: '800',
  },
  topStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
  },
  statText: {
    fontSize: 13,
    fontWeight: '800',
  },
  themeBtn: {
    width: TOUCH_MIN - 8,
    height: TOUCH_MIN - 8,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: 16,
    gap: 14,
    paddingBottom: 24,
  },
  goalCard: {
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    padding: 14,
    gap: 8,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  goalTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  goalXp: {
    fontSize: 14,
    fontWeight: '800',
  },
  goalHint: {
    fontSize: 12,
    fontWeight: '600',
  },
  trailCard: {
    borderRadius: RADIUS.xl,
    borderWidth: 1.5,
    padding: 16,
    overflow: 'hidden',
    minHeight: 420,
    position: 'relative',
  },
  sceneBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  sceneHeader: {
    marginBottom: 16,
  },
  sceneKicker: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  sceneTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginTop: 2,
  },
  nodeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  nodeShadow: {
    borderRadius: 999,
    paddingBottom: 5,
  },
  nodeCircle: {
    width: 62,
    height: 62,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeCircleSmall: {
    width: 52,
    height: 52,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeRing: {
    padding: 5,
    borderRadius: 999,
    borderWidth: 3,
  },
  chestShadow: {
    borderRadius: RADIUS.lg,
    paddingBottom: 5,
  },
  chestBox: {
    width: 58,
    height: 58,
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeTag: {
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  nodeTagTitle: {
    fontSize: 13,
    fontWeight: '800',
  },
  nodeTagSub: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: 1,
  },
  byteOnTrail: {
    flex: 1,
    alignItems: 'flex-end',
    gap: 4,
  },
  speechBubble: {
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    paddingHorizontal: 10,
    paddingVertical: 7,
    maxWidth: 185,
  },
  speechText: {
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 16,
  },
  ctaDock: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1.5,
  },
});
