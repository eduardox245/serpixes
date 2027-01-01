import React, { useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ChevronLeft,
  ChevronRight,
  Flame,
  Shield,
  Snowflake,
  Trophy,
  X,
  Zap,
} from 'lucide-react-native';
import { getTodayIso } from '../../core/storage/database';
import { useAppProgress } from '../../core/storage/useAppProgress';
import { useSelvaTheme } from '../theme/ThemeProvider';
import { RADIUS, UI_COLORS } from '../theme/tokens';
import { ByteWidget } from './ByteWidget';
import { TactileButton } from './TactileButton';

interface StreakCalendarModalProps {
  visible: boolean;
  onClose: () => void;
  onStartDailyChallenge: () => void;
}

const WEEK_DAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
const MONTH_NAMES = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];

/**
 * Calendario visual mensual de racha para visualizar constancia diaria:
 * muestra días activos con llama, días protegidos con hielo, récord personal
 * y progreso hacia el bono de 7 días del Reto Diario.
 */
export function StreakCalendarModal({
  visible,
  onClose,
  onStartDailyChallenge,
}: StreakCalendarModalProps) {
  const { palette } = useSelvaTheme();
  const insets = useSafeAreaInsets();
  const { progress } = useAppProgress();

  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());

  const todayIso = getTodayIso();
  const activeSet = useMemo(() => new Set(progress.activeDaysHistory), [progress.activeDaysHistory]);
  const frozenSet = useMemo(() => new Set(progress.frozenDaysHistory), [progress.frozenDaysHistory]);
  const challengeDoneToday = progress.dailyChallengeDate === todayIso;

  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1);
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    // Lunes = 0 .. Domingo = 6
    const startOffset = (firstDay.getDay() + 6) % 7;

    const cells: Array<{ day: number | null; iso: string | null }> = [];
    for (let i = 0; i < startOffset; i++) {
      cells.push({ day: null, iso: null });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      cells.push({ day: d, iso });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const activeThisMonth = useMemo(() => {
    const prefix = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-`;
    return progress.activeDaysHistory.filter((d) => d.startsWith(prefix)).length;
  }, [progress.activeDaysHistory, viewYear, viewMonth]);

  const challengeCycle = progress.dailyChallengeStreak % 7;
  const challengeProgressCount =
    progress.dailyChallengeStreak > 0 && challengeCycle === 0 ? 7 : challengeCycle;

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewYear === now.getFullYear() && viewMonth === now.getMonth()) return;
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  if (!visible) return null;

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View
        style={[
          styles.root,
          { backgroundColor: palette.bg, paddingBottom: insets.bottom },
        ]}
      >
        {/* Header */}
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
          <View style={styles.headerTitleRow}>
            <Flame size={22} color={UI_COLORS.amber} fill={UI_COLORS.amber} />
            <Text style={[styles.headerTitle, { color: palette.text }]}>Tu Racha y Calendario</Text>
          </View>
          <Pressable
            onPress={onClose}
            accessibilityLabel="Cerrar calendario de racha"
            style={[
              styles.closeBtn,
              { backgroundColor: palette.surfaceAlt, borderColor: palette.border },
            ]}
          >
            <X size={20} color={palette.text} strokeWidth={2.5} />
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {/* Hero de Racha con Byte */}
          <View
            style={[
              styles.heroCard,
              { backgroundColor: palette.surface, borderColor: palette.border },
            ]}
          >
            <ByteWidget
              mood={progress.streakDays > 0 ? 'celebrando' : 'feliz'}
              size={84}
            />
            <View style={{ flex: 1, gap: 3 }}>
              <Text style={[styles.heroCount, { color: UI_COLORS.amber }]}>
                {progress.streakDays} {progress.streakDays === 1 ? 'día' : 'días'} en llamas
              </Text>
              <Text style={[styles.heroSub, { color: palette.textMuted }]}>
                {progress.streakDays > 0
                  ? 'Practica un bloque o el Reto Diario hoy para mantener tu fuego encendido.'
                  : 'Completa hoy tu primer bloque o Reto del Día para encender tu racha.'}
              </Text>
            </View>
          </View>

          {/* 3 KPIs rápidos */}
          <View style={styles.kpiRow}>
            <View
              style={[
                styles.kpiBox,
                { backgroundColor: palette.surface, borderColor: palette.border },
              ]}
            >
              <Trophy size={18} color={UI_COLORS.amber} />
              <Text style={[styles.kpiVal, { color: palette.text }]}>{progress.longestStreak}</Text>
              <Text style={[styles.kpiLab, { color: palette.textMuted }]}>Mejor récord</Text>
            </View>
            <View
              style={[
                styles.kpiBox,
                { backgroundColor: palette.surface, borderColor: palette.border },
              ]}
            >
              <Snowflake size={18} color={UI_COLORS.sky} />
              <Text style={[styles.kpiVal, { color: palette.text }]}>
                {progress.streakFreezes}/3
              </Text>
              <Text style={[styles.kpiLab, { color: palette.textMuted }]}>Protectores</Text>
            </View>
            <View
              style={[
                styles.kpiBox,
                { backgroundColor: palette.surface, borderColor: palette.border },
              ]}
            >
              <Flame size={18} color={UI_COLORS.mint} />
              <Text style={[styles.kpiVal, { color: palette.text }]}>{activeThisMonth}</Text>
              <Text style={[styles.kpiLab, { color: palette.textMuted }]}>Días este mes</Text>
            </View>
          </View>

          {/* Calendario mensual visual */}
          <View
            style={[
              styles.calCard,
              { backgroundColor: palette.surface, borderColor: palette.border },
            ]}
          >
            <View style={styles.calHeader}>
              <Pressable onPress={goPrevMonth} style={styles.calArrow} hitSlop={10}>
                <ChevronLeft size={20} color={palette.text} />
              </Pressable>
              <Text style={[styles.calMonthTitle, { color: palette.text }]}>
                {MONTH_NAMES[viewMonth]} {viewYear}
              </Text>
              <Pressable
                onPress={goNextMonth}
                style={[
                  styles.calArrow,
                  viewYear === now.getFullYear() &&
                    viewMonth === now.getMonth() && { opacity: 0.3 },
                ]}
                hitSlop={10}
              >
                <ChevronRight size={20} color={palette.text} />
              </Pressable>
            </View>

            {/* Encabezados L M M J V S D */}
            <View style={styles.weekRow}>
              {WEEK_DAYS.map((wd, idx) => (
                <Text key={idx} style={[styles.weekLabel, { color: palette.textMuted }]}>
                  {wd}
                </Text>
              ))}
            </View>

            {/* Rejilla de días */}
            <View style={styles.daysGrid}>
              {calendarCells.map((cell, idx) => {
                if (!cell.day || !cell.iso) {
                  return <View key={`empty-${idx}`} style={styles.dayCell} />;
                }
                const isActive = activeSet.has(cell.iso);
                const isFrozen = !isActive && frozenSet.has(cell.iso);
                const isToday = cell.iso === todayIso;

                return (
                  <View key={cell.iso} style={styles.dayCell}>
                    <View
                      style={[
                        styles.dayCircle,
                        isActive && { backgroundColor: UI_COLORS.amber },
                        isFrozen && { backgroundColor: UI_COLORS.skyShadow },
                        !isActive &&
                          !isFrozen && { backgroundColor: palette.surfaceAlt },
                        isToday && {
                          borderWidth: 2,
                          borderColor: palette.primary,
                        },
                      ]}
                    >
                      {isActive ? (
                        <Flame size={13} color={UI_COLORS.white} fill={UI_COLORS.white} />
                      ) : isFrozen ? (
                        <Shield size={13} color={UI_COLORS.white} />
                      ) : (
                        <Text
                          style={[
                            styles.dayNum,
                            { color: isToday ? palette.text : palette.textMuted },
                          ]}
                        >
                          {cell.day}
                        </Text>
                      )}
                    </View>
                  </View>
                );
              })}
            </View>

            {/* Leyenda */}
            <View style={[styles.legendRow, { borderTopColor: palette.border }]}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: UI_COLORS.amber }]} />
                <Text style={[styles.legendText, { color: palette.textMuted }]}>Día completado</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: UI_COLORS.skyShadow }]} />
                <Text style={[styles.legendText, { color: palette.textMuted }]}>
                  Salvado con hielo
                </Text>
              </View>
            </View>
          </View>

          {/* Tarjeta del Reto del Día (2 min) con bono de 7 días */}
          <View
            style={[
              styles.challengeCard,
              { backgroundColor: palette.surface, borderColor: palette.primary },
            ]}
          >
            <View style={styles.challengeTop}>
              <View style={[styles.challengeIcon, { backgroundColor: palette.primary }]}>
                <Zap size={20} color={UI_COLORS.white} fill={UI_COLORS.white} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.challengeTitle, { color: palette.text }]}>
                  Reto del Día · 2 minutos
                </Text>
                <Text style={[styles.challengeSub, { color: palette.textMuted }]}>
                  4 preguntas relámpago (+35 XP y +20 gemas). Encadena 7 días para ganar +50 gemas extra.
                </Text>
              </View>
            </View>

            {/* Progreso 7 días */}
            <View style={styles.sevenRow}>
              {[1, 2, 3, 4, 5, 6, 7].map((dayNum) => {
                const done = dayNum <= challengeProgressCount;
                const isBonus = dayNum === 7;
                return (
                  <View
                    key={dayNum}
                    style={[
                      styles.sevenDot,
                      {
                        backgroundColor: done
                          ? isBonus
                            ? UI_COLORS.amber
                            : UI_COLORS.mint
                          : palette.surfaceAlt,
                        borderColor: isBonus ? UI_COLORS.amber : palette.border,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.sevenText,
                        { color: done ? UI_COLORS.bgSlateDeep : palette.textMuted },
                      ]}
                    >
                      {isBonus ? '+50' : dayNum}
                    </Text>
                  </View>
                );
              })}
            </View>

            <TactileButton
              label={
                challengeDoneToday
                  ? 'RETO DE HOY COMPLETADO · PRACTICAR DE NUEVO'
                  : 'JUGAR RETO DEL DÍA (2 MIN)'
              }
              variant={challengeDoneToday ? 'sky' : 'primary'}
              icon={<Zap size={17} color={UI_COLORS.white} />}
              onPress={() => {
                onClose();
                onStartDailyChallenge();
              }}
            />
          </View>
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
  },
  headerTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerTitle: { fontSize: 19, fontWeight: '900' },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 13,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { padding: 16, paddingBottom: 42, gap: 14 },
  heroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    borderRadius: RADIUS.xl,
    borderWidth: 1.5,
  },
  heroCount: { fontSize: 21, fontWeight: '900' },
  heroSub: { fontSize: 12.5, lineHeight: 18, fontWeight: '600' },
  kpiRow: { flexDirection: 'row', gap: 10 },
  kpiBox: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    gap: 4,
  },
  kpiVal: { fontSize: 18, fontWeight: '900' },
  kpiLab: { fontSize: 11, fontWeight: '700', textAlign: 'center' },
  calCard: {
    padding: 16,
    borderRadius: RADIUS.xl,
    borderWidth: 1.5,
    gap: 12,
  },
  calHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  calArrow: { padding: 6 },
  calMonthTitle: { fontSize: 16, fontWeight: '900' },
  weekRow: { flexDirection: 'row' },
  weekLabel: {
    flex: 1,
    textAlign: 'center',
    fontSize: 11,
    fontWeight: '800',
  },
  daysGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  dayCell: {
    width: '14.285%',
    alignItems: 'center',
    paddingVertical: 4,
  },
  dayCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayNum: { fontSize: 12, fontWeight: '800' },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 18,
    paddingTop: 10,
    borderTopWidth: 1,
  },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendText: { fontSize: 11.5, fontWeight: '700' },
  challengeCard: {
    padding: 16,
    borderRadius: RADIUS.xl,
    borderWidth: 2,
    gap: 14,
  },
  challengeTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  challengeIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  challengeTitle: { fontSize: 16, fontWeight: '900' },
  challengeSub: { fontSize: 12, lineHeight: 17, fontWeight: '600', marginTop: 2 },
  sevenRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
  },
  sevenDot: {
    flex: 1,
    height: 34,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sevenText: { fontSize: 11, fontWeight: '900' },
});
