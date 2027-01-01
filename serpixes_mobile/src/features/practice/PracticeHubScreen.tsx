import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  BookMarked,
  BookOpen,
  Brain,
  ChevronLeft,
  ChevronRight,
  Flame,
  Sparkles,
} from 'lucide-react-native';
import { getTodayIso } from '../../core/storage/database';
import { useAppProgress } from '../../core/storage/useAppProgress';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { InteractiveByte } from '../../shared/components/InteractiveByte';
import {
  ScreenTransition,
  SpringPressable,
} from '../../shared/components/MotionPrimitives';
import { SandboxScreen } from './SandboxScreen';
import { CodeXRayView } from './CodeXRayView';
import { InteractiveTerminalView } from './InteractiveTerminalView';
import { CodeDuelView } from './CodeDuelView';
import { BugHuntScreen, GlossaryFlashcardsScreen, LightningScreen } from './MiniGamesView';
import {
  CheatSheetView,
  DailyChallengeView,
  MistakeReviewView,
  SmartReviewView,
} from './SmartStudyViews';
import { ByteLabPreview } from '../design-showcase/ByteLabPreview';
import { UI_COLORS } from '../../shared/theme/tokens';

type PracticeMode =
  | 'hub'
  | 'daily'
  | 'mistakes'
  | 'smartreview'
  | 'xray'
  | 'terminal'
  | 'duel'
  | 'cheatsheet'
  | 'bughunt'
  | 'lightning'
  | 'glossary'
  | 'sandbox'
  | 'byte';

/**
 * Práctica — Diseño #6 "Suite de Código Oscura"
 * Terminal IDE real + tarjetas de archivos de código (duelo.ts, debug.py,
 * xray.js, lab.sql, errores.log, flash.js) con pestaña superior de color vivo.
 */
export function PracticeHubScreen() {
  const { palette } = useSelvaTheme();
  const { progress } = useAppProgress();
  const [mode, setMode] = useState<PracticeMode>('hub');

  const dailyDone = progress.dailyChallengeDate === getTodayIso();
  const mistakesCount = progress.mistakes.length;

  if (mode === 'daily') {
    return (
      <ScreenTransition key="daily" direction="right">
        <DailyChallengeView onBack={() => setMode('hub')} />
      </ScreenTransition>
    );
  }
  if (mode === 'mistakes') {
    return (
      <ScreenTransition key="mistakes" direction="right">
        <MistakeReviewView onBack={() => setMode('hub')} />
      </ScreenTransition>
    );
  }
  if (mode === 'smartreview') {
    return (
      <ScreenTransition key="smartreview" direction="right">
        <SmartReviewView onBack={() => setMode('hub')} />
      </ScreenTransition>
    );
  }
  if (mode === 'xray') {
    return (
      <ScreenTransition key="xray" direction="right">
        <CodeXRayView onBack={() => setMode('hub')} />
      </ScreenTransition>
    );
  }
  if (mode === 'terminal') {
    return (
      <ScreenTransition key="terminal" direction="right">
        <InteractiveTerminalView onBack={() => setMode('hub')} />
      </ScreenTransition>
    );
  }
  if (mode === 'duel') {
    return (
      <ScreenTransition key="duel" direction="right">
        <CodeDuelView onBack={() => setMode('hub')} />
      </ScreenTransition>
    );
  }
  if (mode === 'cheatsheet') {
    return (
      <ScreenTransition key="cheatsheet" direction="right">
        <CheatSheetView onBack={() => setMode('hub')} />
      </ScreenTransition>
    );
  }
  if (mode === 'sandbox') {
    return (
      <ScreenTransition key="sandbox" direction="right">
        <SandboxScreen onBack={() => setMode('hub')} />
      </ScreenTransition>
    );
  }
  if (mode === 'bughunt') {
    return (
      <ScreenTransition key="bughunt" direction="right">
        <BugHuntScreen onBack={() => setMode('hub')} />
      </ScreenTransition>
    );
  }
  if (mode === 'lightning') {
    return (
      <ScreenTransition key="lightning" direction="right">
        <LightningScreen onBack={() => setMode('hub')} />
      </ScreenTransition>
    );
  }
  if (mode === 'glossary') {
    return (
      <ScreenTransition key="glossary" direction="right">
        <GlossaryFlashcardsScreen onBack={() => setMode('hub')} />
      </ScreenTransition>
    );
  }
  if (mode === 'byte') {
    return (
      <ScreenTransition key="byte" direction="right">
        <View style={[styles.root, { backgroundColor: palette.bg }]}>
          <SpringPressable
            onPress={() => setMode('hub')}
            pressScale={0.97}
            style={[
              styles.backStrip,
              { backgroundColor: palette.surface, borderBottomColor: palette.border },
            ]}
          >
            <ChevronLeft size={18} color={palette.sky} strokeWidth={2.5} />
            <Text style={[styles.backText, { color: palette.sky }]}>Volver a Práctica</Text>
          </SpringPressable>
          <ByteLabPreview />
        </View>
      </ScreenTransition>
    );
  }

  return (
    <ScrollView
      style={styles.suiteRoot}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Cabecera con badge de Reto Diario */}
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.headerKicker}>SERPIXES · STUDIO</Text>
          <Text style={styles.pageTitle}>Práctica</Text>
        </View>
        <SpringPressable
          onPress={() => setMode('daily')}
          pressScale={0.94}
          style={[
            styles.dailyPill,
            dailyDone && { backgroundColor: 'rgba(46, 224, 134, 0.14)', borderColor: UI_COLORS.mint },
          ]}
        >
          <Flame size={14} color={dailyDone ? UI_COLORS.mint : UI_COLORS.yellow} />
          <Text style={[styles.dailyPillText, dailyDone && { color: UI_COLORS.mint }]}>
            {dailyDone ? 'Reto listo ✓' : 'Reto +35 XP'}
          </Text>
        </SpringPressable>
      </View>

      {/* 1. Tarjeta protagonista: Terminal Linux y Git (IDE real) */}
      <SpringPressable
        onPress={() => setMode('terminal')}
        pressScale={0.98}
        style={styles.terminalCard}
      >
        <View style={styles.ideTopRow}>
          <View style={styles.ideDots}>
            <View style={[styles.ideDot, { backgroundColor: UI_COLORS.macRed }]} />
            <View style={[styles.ideDot, { backgroundColor: UI_COLORS.macYellow }]} />
            <View style={[styles.ideDot, { backgroundColor: UI_COLORS.macGreen }]} />
          </View>
          <Text style={styles.ideLang}>bash · git</Text>
        </View>

        <View style={styles.terminalMid}>
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={styles.terminalTitle}>Terminal Linux y Git</Text>
            <Text style={styles.terminalSub}>
              6 misiones guiadas con consola real sin internet
            </Text>
          </View>
          <View style={styles.openPill}>
            <Text style={styles.openPillText}>ABRIR</Text>
          </View>
        </View>

        <View style={styles.codePreviewLine}>
          <Text style={styles.codePrompt}>$ </Text>
          <Text style={styles.codeCmd} numberOfLines={1}>
            git commit -m "mi primer reto"
          </Text>
        </View>
      </SpringPressable>

      {/* 2. Reto del Día compacto con Byte interactivo */}
      <SpringPressable
        onPress={() => setMode('daily')}
        pressScale={0.98}
        style={styles.dailyCard}
      >
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={styles.dailyKicker}>
            {dailyDone ? 'COMPLETADO HOY · ✓' : '2 MINUTOS · +35 XP · +20 GEMAS'}
          </Text>
          <Text style={styles.dailyTitle}>Reto del Día</Text>
          <Text style={styles.dailySub}>
            4 preguntas rápidas de código para cuidar tu racha.
          </Text>
        </View>
        <InteractiveByte
          mood={dailyDone ? 'celebrando' : 'feliz'}
          size={68}
          showBubble={false}
        />
      </SpringPressable>

      {/* 3. Cuadrícula de Archivos de Código (2×3 con pestaña superior de color vivo) */}
      <Text style={styles.sectionTitle}>ARCHIVOS DE PRÁCTICA</Text>

      <View style={styles.gridRow}>
        <SpringPressable
          onPress={() => setMode('duel')}
          pressScale={0.96}
          containerStyle={styles.gridCol}
          style={[styles.fileCard, { borderTopColor: UI_COLORS.amber }]}
        >
          <Text style={[styles.fileName, { color: UI_COLORS.gold }]}>duelo.ts</Text>
          <View style={styles.fileTextWrap}>
            <Text style={styles.fileTitle}>Duelo Arena</Text>
            <Text style={styles.fileSub}>5 rondas vs rival</Text>
          </View>
          <View style={styles.snippetBox}>
            <Text style={[styles.snippetText, { color: UI_COLORS.gold }]}>score++ // 1v1</Text>
          </View>
        </SpringPressable>

        <SpringPressable
          onPress={() => setMode('bughunt')}
          pressScale={0.96}
          containerStyle={styles.gridCol}
          style={[styles.fileCard, { borderTopColor: UI_COLORS.dangerRose }]}
        >
          <Text style={[styles.fileName, { color: UI_COLORS.dangerSoft }]}>debug.py</Text>
          <View style={styles.fileTextWrap}>
            <Text style={styles.fileTitle}>Caza Bugs</Text>
            <Text style={styles.fileSub}>Fallo en 60 seg</Text>
          </View>
          <View style={styles.snippetBox}>
            <Text style={[styles.snippetText, { color: UI_COLORS.dangerSoft }]}>Fix Line 2</Text>
          </View>
        </SpringPressable>
      </View>

      <View style={styles.gridRow}>
        <SpringPressable
          onPress={() => setMode('xray')}
          pressScale={0.96}
          containerStyle={styles.gridCol}
          style={[styles.fileCard, { borderTopColor: UI_COLORS.sky }]}
        >
          <Text style={[styles.fileName, { color: UI_COLORS.sky }]}>xray.js</Text>
          <View style={styles.fileTextWrap}>
            <Text style={styles.fileTitle}>Rayos X</Text>
            <Text style={styles.fileSub}>Variables en vivo</Text>
          </View>
          <View style={styles.snippetBox}>
            <Text style={[styles.snippetText, { color: UI_COLORS.sky }]}>x: 4 → 8</Text>
          </View>
        </SpringPressable>

        <SpringPressable
          onPress={() => setMode('sandbox')}
          pressScale={0.96}
          containerStyle={styles.gridCol}
          style={[styles.fileCard, { borderTopColor: UI_COLORS.mint }]}
        >
          <Text style={[styles.fileName, { color: UI_COLORS.mint }]}>lab.sql</Text>
          <View style={styles.fileTextWrap}>
            <Text style={styles.fileTitle}>Laboratorio</Text>
            <Text style={styles.fileSub}>8 motores offline</Text>
          </View>
          <View style={styles.snippetBox}>
            <Text style={[styles.snippetText, { color: UI_COLORS.mint }]}>run() // OK</Text>
          </View>
        </SpringPressable>
      </View>

      <View style={styles.gridRow}>
        <SpringPressable
          onPress={() => setMode('mistakes')}
          pressScale={0.96}
          containerStyle={styles.gridCol}
          style={[styles.fileCard, { borderTopColor: UI_COLORS.violetSoft }]}
        >
          <Text style={[styles.fileName, { color: UI_COLORS.violetLight }]}>errores.log</Text>
          <View style={styles.fileTextWrap}>
            <Text style={styles.fileTitle}>Tus errores</Text>
            <Text style={styles.fileSub}>
              {mistakesCount > 0 ? `${mistakesCount} por repasar` : 'Todo al día'}
            </Text>
          </View>
          <View style={styles.snippetBox}>
            <Text style={[styles.snippetText, { color: UI_COLORS.violetLight }]}>
              {mistakesCount > 0 ? `warn(${mistakesCount})` : '0 errors'}
            </Text>
          </View>
        </SpringPressable>

        <SpringPressable
          onPress={() => setMode('lightning')}
          pressScale={0.96}
          containerStyle={styles.gridCol}
          style={[styles.fileCard, { borderTopColor: UI_COLORS.skyBright }]}
        >
          <Text style={[styles.fileName, { color: UI_COLORS.sky }]}>flash.js</Text>
          <View style={styles.fileTextWrap}>
            <Text style={styles.fileTitle}>Relámpago</Text>
            <Text style={styles.fileSub}>Predice salidas</Text>
          </View>
          <View style={styles.snippetBox}>
            <Text style={[styles.snippetText, { color: UI_COLORS.sky }]}>console.log</Text>
          </View>
        </SpringPressable>
      </View>

      {/* 4. Consulta y repaso en bloque oscuro limpio */}
      <Text style={styles.sectionTitle}>CONSULTA Y REPASO</Text>
      <View style={styles.docsCard}>
        <SpringPressable
          onPress={() => setMode('smartreview')}
          pressScale={0.98}
          style={[styles.docRow, styles.docDivider]}
        >
          <View style={[styles.docIcon, { backgroundColor: 'rgba(56, 189, 248, 0.16)' }]}>
            <Brain size={18} color={UI_COLORS.sky} strokeWidth={2.3} />
          </View>
          <View style={styles.docTextCol}>
            <Text style={styles.docTitle}>Repaso de 3 minutos</Text>
            <Text style={styles.docSub}>Refuerza conceptos con memoria espaciada</Text>
          </View>
          <ChevronRight size={17} color={UI_COLORS.inkSubtle} />
        </SpringPressable>

        <SpringPressable
          onPress={() => setMode('cheatsheet')}
          pressScale={0.98}
          style={[styles.docRow, styles.docDivider]}
        >
          <View style={[styles.docIcon, { backgroundColor: 'rgba(46, 224, 134, 0.16)' }]}>
            <BookOpen size={18} color={UI_COLORS.mint} strokeWidth={2.3} />
          </View>
          <View style={styles.docTextCol}>
            <Text style={styles.docTitle}>Guía Rápida</Text>
            <Text style={styles.docSub}>Comandos y ejemplos de los 24 cursos</Text>
          </View>
          <ChevronRight size={17} color={UI_COLORS.inkSubtle} />
        </SpringPressable>

        <SpringPressable
          onPress={() => setMode('glossary')}
          pressScale={0.98}
          style={[styles.docRow, styles.docDivider]}
        >
          <View style={[styles.docIcon, { backgroundColor: 'rgba(167, 139, 250, 0.16)' }]}>
            <BookMarked size={18} color={UI_COLORS.violetSoft} strokeWidth={2.3} />
          </View>
          <View style={styles.docTextCol}>
            <Text style={styles.docTitle}>Tarjetas del Glosario</Text>
            <Text style={styles.docSub}>261 términos explicados en español claro</Text>
          </View>
          <ChevronRight size={17} color={UI_COLORS.inkSubtle} />
        </SpringPressable>

        <SpringPressable
          onPress={() => setMode('byte')}
          pressScale={0.98}
          style={styles.docRow}
        >
          <View style={[styles.docIcon, { backgroundColor: 'rgba(251, 191, 36, 0.16)' }]}>
            <Sparkles size={18} color={UI_COLORS.gold} strokeWidth={2.3} />
          </View>
          <View style={styles.docTextCol}>
            <Text style={styles.docTitle}>Estudio de Byte</Text>
            <Text style={styles.docSub}>Explora los estados y animaciones de tu mascota</Text>
          </View>
          <ChevronRight size={17} color={UI_COLORS.inkSubtle} />
        </SpringPressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  suiteRoot: {
    flex: 1,
    backgroundColor: UI_COLORS.bgCardDark,
  },
  content: {
    padding: 16,
    gap: 12,
    paddingBottom: 32,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  headerKicker: {
    color: UI_COLORS.inkSubtle,
    fontFamily: 'monospace',
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 1,
  },
  pageTitle: {
    color: UI_COLORS.inkOnDark,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -0.6,
  },
  dailyPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: 'rgba(251, 191, 36, 0.14)',
    borderWidth: 1.5,
    borderColor: 'rgba(251, 191, 36, 0.45)',
  },
  dailyPillText: {
    color: UI_COLORS.yellow,
    fontSize: 12,
    fontWeight: '900',
  },
  terminalCard: {
    backgroundColor: UI_COLORS.bgNavyDeep,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: UI_COLORS.surfaceViolet,
    borderBottomWidth: 5,
    borderBottomColor: UI_COLORS.bgObsidian,
    padding: 15,
    gap: 11,
  },
  ideTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ideDots: {
    flexDirection: 'row',
    gap: 6,
  },
  ideDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
  },
  ideLang: {
    color: UI_COLORS.mintSoft,
    fontFamily: 'monospace',
    fontSize: 11,
    fontWeight: '800',
  },
  terminalMid: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  terminalTitle: {
    color: UI_COLORS.white,
    fontSize: 16.5,
    fontWeight: '900',
  },
  terminalSub: {
    color: UI_COLORS.inkLightMuted,
    fontSize: 12.5,
    fontWeight: '500',
  },
  openPill: {
    backgroundColor: 'rgba(46, 224, 134, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(46, 224, 134, 0.45)',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 10,
  },
  openPillText: {
    color: UI_COLORS.mintSoft,
    fontFamily: 'monospace',
    fontSize: 11,
    fontWeight: '900',
  },
  codePreviewLine: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.36)',
    borderRadius: 11,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },
  codePrompt: {
    color: UI_COLORS.inkSubtle,
    fontFamily: 'monospace',
    fontSize: 12,
    fontWeight: '800',
  },
  codeCmd: {
    color: UI_COLORS.mintSoft,
    fontFamily: 'monospace',
    fontSize: 12,
    fontWeight: '700',
    flex: 1,
  },
  dailyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: UI_COLORS.inkDark,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: UI_COLORS.surfaceVioletAlt,
    borderLeftWidth: 5,
    borderLeftColor: UI_COLORS.mint,
    borderBottomWidth: 4,
    borderBottomColor: UI_COLORS.bgObsidian,
    padding: 14,
  },
  dailyKicker: {
    color: UI_COLORS.mintSoft,
    fontFamily: 'monospace',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  dailyTitle: {
    color: UI_COLORS.white,
    fontSize: 17,
    fontWeight: '900',
  },
  dailySub: {
    color: UI_COLORS.inkLightMuted,
    fontSize: 12,
    lineHeight: 17,
    fontWeight: '500',
  },
  sectionTitle: {
    color: UI_COLORS.inkSubtle,
    fontFamily: 'monospace',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.9,
    marginTop: 6,
    marginLeft: 2,
  },
  gridRow: {
    flexDirection: 'row',
    gap: 10,
  },
  gridCol: {
    flex: 1,
  },
  fileCard: {
    backgroundColor: UI_COLORS.bgNavyDeep,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: UI_COLORS.surfaceViolet,
    borderTopWidth: 3.5,
    borderBottomWidth: 4,
    borderBottomColor: UI_COLORS.bgObsidian,
    padding: 13,
    gap: 10,
    minHeight: 134,
    justifyContent: 'space-between',
  },
  fileName: {
    fontFamily: 'monospace',
    fontSize: 11,
    fontWeight: '800',
  },
  fileTextWrap: {
    gap: 2,
  },
  fileTitle: {
    color: UI_COLORS.inkOnDark,
    fontSize: 15,
    fontWeight: '900',
  },
  fileSub: {
    color: UI_COLORS.inkLightMuted,
    fontSize: 11.5,
    fontWeight: '500',
  },
  snippetBox: {
    backgroundColor: 'rgba(0, 0, 0, 0.34)',
    borderRadius: 9,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },
  snippetText: {
    fontFamily: 'monospace',
    fontSize: 11,
    fontWeight: '800',
  },
  docsCard: {
    backgroundColor: UI_COLORS.bgNavyDeep,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: UI_COLORS.surfaceViolet,
    borderBottomWidth: 4,
    borderBottomColor: UI_COLORS.bgObsidian,
    overflow: 'hidden',
  },
  docRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  docDivider: {
    borderBottomWidth: 1,
    borderBottomColor: UI_COLORS.surfaceViolet,
  },
  docIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docTextCol: {
    flex: 1,
    gap: 2,
  },
  docTitle: {
    color: UI_COLORS.inkOnDark,
    fontSize: 14.5,
    fontWeight: '800',
  },
  docSub: {
    color: UI_COLORS.inkLightMuted,
    fontSize: 12,
    fontWeight: '500',
  },
  backStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  backText: { fontSize: 14, fontWeight: '800' },
});
