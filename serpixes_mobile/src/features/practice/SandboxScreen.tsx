import React, { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { ArrowLeft, CheckCircle2, FolderOpen, Play, Save, Trash2 } from 'lucide-react-native';
import { offlineRunnerClient, type RunnerLanguage } from '../../core/runners/runnerClient';
import {
  deleteUserProjectLocal,
  listSavedProjectsLocal,
  saveUserProjectLocal,
  type SavedProjectRecord,
} from '../../core/storage/database';
import { useAppProgress } from '../../core/storage/useAppProgress';
import { playGameSfx } from '../../core/audio/sfxService';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { RADIUS, TOUCH_MIN, UI_COLORS } from '../../shared/theme/tokens';
import { TactileButton } from '../../shared/components/TactileButton';
import { CodeSymbolBar } from '../../shared/components/CodeSymbolBar';
import { TerminalConsoleBox } from '../../shared/components/SyntaxCodeBlock';
import { SpringPressable } from '../../shared/components/MotionPrimitives';

type SandboxMode = RunnerLanguage | 'http' | 'nosql' | 'express';
type SandboxTab = 'editor' | 'guided' | 'saved';

interface GuidedProject {
  id: string;
  title: string;
  language: SandboxMode;
  summary: string;
  starterCode: string;
  goalChecks: Array<{ label: string; token: string }>;
}

const GUIDED_PROJECTS: GuidedProject[] = [
  {
    id: 'gp_budget',
    title: 'Calculadora de gastos',
    language: 'python',
    summary: 'Suma tus gastos del día y muestra cuánto te sobra de tu presupuesto.',
    starterCode:
      'presupuesto = 100\nalmuerzo = 22\npasaje = 8\n# Calcula restante = presupuesto - almuerzo - pasaje\nrestante = presupuesto - almuerzo - pasaje\nprint("Te sobran: S/", restante)',
    goalChecks: [
      { label: 'Usa una variable "restante"', token: 'restante' },
      { label: 'Imprime el resultado con print()', token: 'print(' },
    ],
  },
  {
    id: 'gp_card',
    title: 'Mi tarjeta web personal',
    language: 'html',
    summary: 'Crea una presentación HTML con tu nombre y tu meta de programación.',
    starterCode:
      '<h1>Hola, soy Estudiante</h1>\n<p>Estoy aprendiendo a programar con Serpixes.</p>\n<button>Ver mis proyectos</button>',
    goalChecks: [
      { label: 'Incluye un título <h1>', token: '<h1>' },
      { label: 'Incluye un párrafo <p>', token: '<p>' },
    ],
  },
  {
    id: 'gp_discount',
    title: 'Descuento de tienda',
    language: 'javascript',
    summary: 'Aplica 20% de descuento a un producto y muéstralo en consola.',
    starterCode:
      'const precio = 80;\nconst descuento = precio * 0.2;\nconst final = precio - descuento;\nconsole.log("Precio final: S/", final);',
    goalChecks: [
      { label: 'Define precio y descuento', token: 'descuento' },
      { label: 'Muestra el resultado con console.log', token: 'console.log' },
    ],
  },
  {
    id: 'gp_sql_top',
    title: 'Ranking de estudiantes',
    language: 'sql',
    summary: 'Consulta los mejores puntajes ordenados de mayor a menor.',
    starterCode:
      'SELECT nombre, puntos FROM estudiantes ORDER BY puntos DESC;',
    goalChecks: [
      { label: 'Usa SELECT ... FROM estudiantes', token: 'SELECT' },
      { label: 'Ordena con ORDER BY', token: 'ORDER BY' },
    ],
  },
];

const MODES: Array<{ id: SandboxMode; label: string; sample: string }> = [
  { id: 'python', label: 'Python', sample: 'precio = 50\ncantidad = 3\nprint("Total: S/", precio * cantidad)' },
  { id: 'javascript', label: 'JS', sample: 'const panes = 6;\nconsole.log("Panes:", panes * 2);' },
  { id: 'typescript', label: 'TS', sample: 'const vuelto: number = 15;\nconsole.log("Vuelto: S/", vuelto);' },
  { id: 'sql', label: 'SQL', sample: 'SELECT nombre, puntos FROM estudiantes ORDER BY puntos DESC;' },
  { id: 'html', label: 'HTML', sample: '<h1>Mi bodega</h1>\n<p>Abierto hoy</p>' },
  { id: 'http', label: 'HTTP', sample: 'GET /api/productos' },
  { id: 'nosql', label: 'NoSQL', sample: 'db.productos.find({})' },
  {
    id: 'express',
    label: 'Express',
    sample: "app.get('/hola', (req, res) => {\n  res.status(200).json({ saludo: 'Hola desde Express' });\n});",
  },
];

export function SandboxScreen({ onBack }: { onBack: () => void }) {
  const { palette } = useSelvaTheme();
  const { addPracticeReward } = useAppProgress();
  const [tab, setTab] = useState<SandboxTab>('editor');
  const [mode, setMode] = useState<SandboxMode>('python');
  const [projectTitle, setProjectTitle] = useState('Mi primer programa');
  const [activeGuided, setActiveGuided] = useState<GuidedProject | null>(null);
  const [code, setCode] = useState(MODES[0].sample);
  const [output, setOutput] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [savedProjects, setSavedProjects] = useState<SavedProjectRecord[]>(() =>
    listSavedProjectsLocal()
  );

  const handleSelectMode = (next: SandboxMode) => {
    setMode(next);
    setActiveGuided(null);
    const found = MODES.find((m) => m.id === next);
    if (found) setCode(found.sample);
    setOutput(null);
  };

  const handleOpenGuided = (gp: GuidedProject) => {
    setActiveGuided(gp);
    setMode(gp.language);
    setProjectTitle(gp.title);
    setCode(gp.starterCode);
    setOutput(null);
    setTab('editor');
  };

  const handleSaveProject = () => {
    const list = saveUserProjectLocal({
      title: projectTitle || 'Mi proyecto',
      language: mode,
      code,
    });
    setSavedProjects(list);
    playGameSfx('correct');
    setSavedNotice(`"${projectTitle || 'Mi proyecto'}" guardado en Mis Proyectos.`);
    setTimeout(() => setSavedNotice(null), 2600);
  };

  const handleRun = async () => {
    setRunning(true);
    try {
      let ok = true;
      if (mode === 'http') {
        const [methodRaw, pathRaw] = code.trim().split(/\s+/);
        const method = (['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].includes(methodRaw?.toUpperCase())
          ? methodRaw.toUpperCase()
          : 'GET') as 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
        const res = await offlineRunnerClient.runHttp(
          { method, path: pathRaw || '/api/productos' },
          true
        );
        setOutput(`HTTP ${res.status} ${res.statusText}\n${JSON.stringify(res.body, null, 2)}`);
      } else if (mode === 'nosql') {
        const res = await offlineRunnerClient.runNoSql(code.trim(), true);
        ok = res.ok;
        setOutput(
          res.ok
            ? `${res.friendlyMessage ?? 'OK'}\n${res.rawJson ?? JSON.stringify(res.data, null, 2)}`
            : res.friendlyError ?? res.error ?? 'Error'
        );
      } else if (mode === 'express') {
        const res = await offlineRunnerClient.runExpress(code, [{ method: 'GET', path: '/hola' }]);
        ok = res.ok;
        setOutput(
          res.ok
            ? JSON.stringify(res.responses, null, 2)
            : res.friendlyError ?? 'Error en Express'
        );
      } else {
        const res = await offlineRunnerClient.runCode(mode, code);
        ok = res.ok;
        setOutput(res.ok ? res.stdout || '(sin salida)' : res.friendlyError ?? res.stderr);
      }

      if (ok && activeGuided) {
        const allMet = activeGuided.goalChecks.every((g) => code.includes(g.token));
        if (allMet) {
          addPracticeReward(25, 10);
          playGameSfx('chest');
          setSavedNotice('Proyecto verificado. +25 XP y +10 gemas.');
        }
      }
    } catch (err) {
      setOutput(err instanceof Error ? err.message : String(err));
    } finally {
      setRunning(false);
    }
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
          <Text style={[styles.title, { color: palette.text }]}>Laboratorio y Proyectos</Text>
          <Text style={[styles.sub, { color: palette.textMuted }]}>
            8 motores offline · Proyectos guiados y guardados
          </Text>
        </View>
      </View>

      {/* Pestañas Editor / Proyectos Guiados / Mis Proyectos */}
      <View style={styles.tabsOuter}>
        <View
          style={[
            styles.tabsBar,
            { backgroundColor: palette.surfaceAlt, borderColor: palette.border },
          ]}
        >
          {(
            [
              { id: 'editor', label: 'Editor' },
              { id: 'guided', label: 'Proyectos' },
              { id: 'saved', label: `Guardados (${savedProjects.length})` },
            ] as const
          ).map((t) => {
            const active = tab === t.id;
            return (
              <View key={t.id} style={{ flex: 1 }}>
                <SpringPressable
                  pressScale={0.96}
                  onPress={() => setTab(t.id)}
                  style={[styles.tabBtn, active && { backgroundColor: palette.sky }]}
                >
                  <Text
                    style={{
                      color: active ? UI_COLORS.white : palette.textMuted,
                      fontSize: 12,
                      fontWeight: '800',
                    }}
                  >
                    {t.label}
                  </Text>
                </SpringPressable>
              </View>
            );
          })}
        </View>
      </View>

      {tab === 'guided' ? (
        <ScrollView contentContainerStyle={styles.scroll}>
          <Text style={[styles.secKicker, { color: palette.textMuted }]}>
            CONSTRUYE PROYECTOS REALES PASO A PASO (+25 XP)
          </Text>
          {GUIDED_PROJECTS.map((gp) => (
            <SpringPressable
              key={gp.id}
              pressScale={0.97}
              onPress={() => handleOpenGuided(gp)}
              style={[
                styles.projCard,
                { backgroundColor: palette.surface, borderColor: palette.border },
              ]}
            >
              <View style={styles.projTop}>
                <Text style={[styles.projTitle, { color: palette.text }]}>{gp.title}</Text>
                <View style={[styles.langTag, { backgroundColor: palette.skyBg }]}>
                  <Text style={{ color: palette.sky, fontSize: 10.5, fontWeight: '900' }}>
                    {gp.language.toUpperCase()}
                  </Text>
                </View>
              </View>
              <Text style={[styles.projDesc, { color: palette.textMuted }]}>{gp.summary}</Text>
              <View style={styles.checksList}>
                {gp.goalChecks.map((g, i) => (
                  <View key={i} style={styles.checkRow}>
                    <CheckCircle2 size={13} color={UI_COLORS.mint} />
                    <Text style={{ color: palette.textMuted, fontSize: 12, fontWeight: '600' }}>
                      {g.label}
                    </Text>
                  </View>
                ))}
              </View>
            </SpringPressable>
          ))}
        </ScrollView>
      ) : tab === 'saved' ? (
        <ScrollView contentContainerStyle={styles.scroll}>
          <Text style={[styles.secKicker, { color: palette.textMuted }]}>
            TUS PROGRAMAS GUARDADOS EN ESTE TELÉFONO
          </Text>
          {savedProjects.length === 0 ? (
            <View
              style={[
                styles.emptySaved,
                { backgroundColor: palette.surface, borderColor: palette.border },
              ]}
            >
              <FolderOpen size={28} color={palette.textMuted} />
              <Text style={{ color: palette.text, fontSize: 15, fontWeight: '800' }}>
                Aún no tienes proyectos guardados
              </Text>
              <Text style={{ color: palette.textMuted, fontSize: 12.5, textAlign: 'center' }}>
                Escribe código en el Editor y toca el botón Guardar para conservarlo aquí.
              </Text>
            </View>
          ) : (
            savedProjects.map((sp) => (
              <View
                key={sp.id}
                style={[
                  styles.projCard,
                  { backgroundColor: palette.surface, borderColor: palette.border },
                ]}
              >
                <View style={styles.projTop}>
                  <Pressable
                    style={{ flex: 1 }}
                    onPress={() => {
                      setMode(sp.language as SandboxMode);
                      setProjectTitle(sp.title);
                      setCode(sp.code);
                      setActiveGuided(null);
                      setTab('editor');
                    }}
                  >
                    <Text style={[styles.projTitle, { color: palette.text }]}>{sp.title}</Text>
                    <Text style={{ color: palette.sky, fontSize: 11, fontWeight: '800' }}>
                      {sp.language.toUpperCase()} · Tocar para abrir
                    </Text>
                  </Pressable>
                  <Pressable
                    onPress={() => setSavedProjects(deleteUserProjectLocal(sp.id))}
                    style={{ padding: 8 }}
                    accessibilityLabel="Eliminar proyecto"
                  >
                    <Trash2 size={17} color={palette.danger} />
                  </Pressable>
                </View>
              </View>
            ))
          )}
        </ScrollView>
      ) : (
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          {activeGuided && (
            <View
              style={[
                styles.guidedBanner,
                { backgroundColor: palette.surface, borderColor: UI_COLORS.mint },
              ]}
            >
              <Text style={{ color: UI_COLORS.mint, fontSize: 10.5, fontWeight: '900' }}>
                PROYECTO GUIADO ACTIVO
              </Text>
              <Text style={{ color: palette.text, fontSize: 14, fontWeight: '800' }}>
                {activeGuided.title}
              </Text>
              {activeGuided.goalChecks.map((g, i) => {
                const ok = code.includes(g.token);
                return (
                  <View key={i} style={styles.checkRow}>
                    <CheckCircle2 size={14} color={ok ? UI_COLORS.mint : palette.textMuted} />
                    <Text
                      style={{
                        color: ok ? UI_COLORS.mint : palette.textMuted,
                        fontSize: 12,
                        fontWeight: '700',
                      }}
                    >
                      {g.label}
                    </Text>
                  </View>
                );
              })}
            </View>
          )}

          <View style={styles.chipsRow}>
            {MODES.map((m) => {
              const active = m.id === mode;
              return (
                <Pressable
                  key={m.id}
                  onPress={() => handleSelectMode(m.id)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active ? palette.sky : palette.surface,
                      borderColor: active ? palette.skyShadow : palette.borderStrong,
                    },
                  ]}
                >
                  <Text style={[styles.chipText, { color: active ? palette.onSky : palette.text }]}>
                    {m.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.saveBar}>
            <TextInput
              value={projectTitle}
              onChangeText={setProjectTitle}
              placeholder="Nombre de tu proyecto..."
              placeholderTextColor={palette.textMuted}
              style={[
                styles.titleInput,
                {
                  backgroundColor: palette.surface,
                  borderColor: palette.border,
                  color: palette.text,
                },
              ]}
            />
            <SpringPressable
              pressScale={0.94}
              onPress={handleSaveProject}
              style={[styles.saveBtn, { backgroundColor: palette.surfaceAlt, borderColor: palette.border }]}
            >
              <Save size={15} color={UI_COLORS.mint} />
              <Text style={{ color: palette.text, fontSize: 12, fontWeight: '800' }}>Guardar</Text>
            </SpringPressable>
          </View>

          {savedNotice && (
            <Text style={{ color: UI_COLORS.mint, fontSize: 12.5, fontWeight: '800' }}>
              {savedNotice}
            </Text>
          )}

          <CodeSymbolBar
            language={mode}
            onInsert={(tok) => setCode((prev) => prev + tok)}
          />

          <View style={styles.ideEditorFrame}>
            <View style={styles.ideEditorHeader}>
              <View style={styles.ideDots}>
                <View style={[styles.ideDot, { backgroundColor: UI_COLORS.macRed }]} />
                <View style={[styles.ideDot, { backgroundColor: UI_COLORS.macYellow }]} />
                <View style={[styles.ideDot, { backgroundColor: UI_COLORS.macGreen }]} />
              </View>
              <Text style={styles.ideEditorLang}>{mode.toUpperCase()} · EDITOR OFFLINE</Text>
            </View>
            <TextInput
              value={code}
              onChangeText={setCode}
              multiline
              autoCapitalize="none"
              autoCorrect={false}
              textAlignVertical="top"
              style={[styles.editor, { backgroundColor: UI_COLORS.bgNavyDeep, color: UI_COLORS.violetBg }]}
            />
          </View>

          <TactileButton
            label={running ? 'EJECUTANDO...' : 'EJECUTAR SIN INTERNET'}
            variant="sky"
            disabled={running}
            icon={
              running ? (
                <ActivityIndicator size="small" color={palette.onSky} />
              ) : (
                <Play size={17} color={palette.onSky} fill={palette.onSky} />
              )
            }
            onPress={() => {
              void handleRun();
            }}
          />

          {output !== null && (
            <TerminalConsoleBox output={output} title={`${mode} · salida >`} />
          )}
        </ScrollView>
      )}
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
  tabsOuter: { paddingHorizontal: 16, paddingTop: 12 },
  tabsBar: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 14,
    borderWidth: 1,
    gap: 4,
  },
  tabBtn: {
    width: '100%',
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: 'center',
  },
  scroll: { padding: 16, gap: 12, paddingBottom: 30 },
  secKicker: { fontSize: 11, fontWeight: '900', letterSpacing: 0.7 },
  projCard: {
    borderRadius: 18,
    borderWidth: 1.5,
    padding: 14,
    gap: 8,
  },
  projTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  projTitle: { fontSize: 15, fontWeight: '800' },
  projDesc: { fontSize: 12.5, lineHeight: 18, fontWeight: '500' },
  langTag: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 99 },
  checksList: { gap: 4, marginTop: 2 },
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  emptySaved: {
    borderRadius: 20,
    borderWidth: 1.5,
    padding: 26,
    alignItems: 'center',
    gap: 8,
  },
  guidedBanner: {
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 12,
    gap: 5,
  },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
    borderWidth: 1.5,
  },
  chipText: { fontSize: 12, fontWeight: '800' },
  saveBar: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  titleInput: {
    flex: 1,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    fontSize: 13.5,
    fontWeight: '700',
  },
  saveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 42,
    paddingHorizontal: 13,
    borderRadius: 12,
    borderWidth: 1,
  },
  ideEditorFrame: {
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    borderColor: UI_COLORS.surfaceVioletAlt,
    overflow: 'hidden',
    backgroundColor: UI_COLORS.bgNavyDeep,
  },
  ideEditorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: UI_COLORS.bgSlateDeep,
    borderBottomWidth: 1,
    borderBottomColor: UI_COLORS.surfaceViolet,
  },
  ideDots: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  ideDot: { width: 9, height: 9, borderRadius: 5 },
  ideEditorLang: {
    color: UI_COLORS.inkLavenderMuted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  editor: {
    minHeight: 150,
    padding: 14,
    fontFamily: 'monospace',
    fontSize: 14,
    lineHeight: 22,
  },
});
