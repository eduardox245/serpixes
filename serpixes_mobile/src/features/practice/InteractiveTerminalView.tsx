import React, { useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { CheckCircle2, ChevronLeft, Send, Terminal as TerminalIcon, Trophy } from 'lucide-react-native';
import { playGameSfx } from '../../core/audio/sfxService';
import { useAppProgress } from '../../core/storage/useAppProgress';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { RADIUS, UI_COLORS } from '../../shared/theme/tokens';
import { ByteWidget } from '../../shared/components/ByteWidget';
import { ConfettiBurst } from '../../shared/components/VisualEffects';

interface InteractiveTerminalViewProps {
  onBack: () => void;
}

interface TermLine {
  id: string;
  kind: 'cmd' | 'out' | 'ok' | 'err' | 'sys';
  text: string;
}

interface MissionDef {
  id: string;
  title: string;
  hint: string;
  quickCmd: string;
}

const MISSIONS: MissionDef[] = [
  {
    id: 'm1',
    title: 'Mira dónde estás y qué archivos hay',
    hint: 'Escribe pwd o ls',
    quickCmd: 'ls',
  },
  {
    id: 'm2',
    title: 'Crea una carpeta llamada "web"',
    hint: 'Usa mkdir web',
    quickCmd: 'mkdir web',
  },
  {
    id: 'm3',
    title: 'Crea un archivo llamado "app.js"',
    hint: 'Usa touch app.js',
    quickCmd: 'touch app.js',
  },
  {
    id: 'm4',
    title: 'Inicia un repositorio Git aquí',
    hint: 'Escribe git init',
    quickCmd: 'git init',
  },
  {
    id: 'm5',
    title: 'Prepara tus archivos para guardar versión',
    hint: 'Escribe git add .',
    quickCmd: 'git add .',
  },
  {
    id: 'm6',
    title: 'Guarda tu primer commit con mensaje',
    hint: 'Escribe git commit -m "inicio"',
    quickCmd: 'git commit -m "inicio"',
  },
];

const QUICK_CHIPS = [
  'pwd',
  'ls',
  'mkdir web',
  'touch app.js',
  'git init',
  'git status',
  'git add .',
  'git commit -m "inicio"',
  'git log',
  'clear',
];

/**
 * Terminal interactiva 100 % offline con sistema de archivos virtual y Git real
 * (pwd, ls, mkdir, cd, touch, cat, git init/status/add/commit/branch/log).
 */
export function InteractiveTerminalView({ onBack }: InteractiveTerminalViewProps) {
  const { palette } = useSelvaTheme();
  const { addPracticeReward } = useAppProgress();
  const scrollRef = useRef<React.ElementRef<typeof ScrollView>>(null);

  const [cwd, setCwd] = useState('/home/dev/serpixes');
  const [dirs, setDirs] = useState<string[]>(['notas']);
  const [files, setFiles] = useState<Record<string, string>>({
    'README.md': '# Mi proyecto en Serpixes\nListo para practicar Linux y Git sin internet.',
  });
  const [gitInit, setGitInit] = useState(false);
  const [gitBranch, setGitBranch] = useState('main');
  const [staged, setStaged] = useState<string[]>([]);
  const [commits, setCommits] = useState<Array<{ hash: string; msg: string }>>([]);

  const [doneMissions, setDoneMissions] = useState<string[]>([]);
  const [rewardClaimed, setRewardClaimed] = useState(false);
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<TermLine[]>([
    {
      id: 'init-1',
      kind: 'sys',
      text: 'Serpixes Terminal v1.3 (Linux + Git offline) · Escribe "help" o toca un comando rápido.',
    },
  ]);

  const markMission = (id: string) => {
    setDoneMissions((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      playGameSfx('correct');
      if (next.length === MISSIONS.length && !rewardClaimed) {
        setRewardClaimed(true);
        addPracticeReward(40, 20);
        playGameSfx('chest');
      }
      return next;
    });
  };

  const pushLines = (entries: Array<{ kind: TermLine['kind']; text: string }>) => {
    setLines((prev) => [
      ...prev.slice(-60),
      ...entries.map((e, i) => ({
        id: `${Date.now()}-${i}-${Math.random()}`,
        kind: e.kind,
        text: e.text,
      })),
    ]);
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 60);
  };

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim();
    if (!cmd) return;
    setInput('');

    if (cmd === 'clear') {
      setLines([{ id: `${Date.now()}`, kind: 'sys', text: 'Pantalla limpia.' }]);
      return;
    }

    const out: Array<{ kind: TermLine['kind']; text: string }> = [
      { kind: 'cmd', text: `dev@serpixes:${cwd}$ ${cmd}` },
    ];

    const parts = cmd.split(/\s+/);
    const bin = parts[0].toLowerCase();

    if (bin === 'help') {
      out.push({
        kind: 'out',
        text: 'Comandos: pwd, ls, mkdir <carpeta>, cd <carpeta|..>, touch <archivo>, cat <archivo>, git init, git status, git add ., git commit -m "msg", git branch, git log, clear',
      });
    } else if (bin === 'pwd') {
      out.push({ kind: 'out', text: cwd });
      markMission('m1');
    } else if (bin === 'ls') {
      const list = [
        ...dirs.map((d) => `${d}/`),
        ...Object.keys(files),
        ...(gitInit ? ['.git/'] : []),
      ];
      out.push({ kind: 'out', text: list.join('   ') || '(carpeta vacía)' });
      markMission('m1');
    } else if (bin === 'mkdir') {
      const target = parts[1];
      if (!target) {
        out.push({ kind: 'err', text: 'Uso: mkdir nombre_carpeta' });
      } else if (dirs.includes(target)) {
        out.push({ kind: 'err', text: `mkdir: la carpeta '${target}' ya existe.` });
      } else {
        setDirs((prev) => [...prev, target]);
        out.push({ kind: 'ok', text: `Carpeta '${target}/' creada.` });
        if (target.toLowerCase() === 'web') markMission('m2');
      }
    } else if (bin === 'cd') {
      const target = parts[1] || '/home/dev/serpixes';
      if (target === '..') {
        setCwd('/home/dev');
      } else if (target === '~' || target === '/home/dev/serpixes') {
        setCwd('/home/dev/serpixes');
      } else if (dirs.includes(target.replace('/', ''))) {
        setCwd(`/home/dev/serpixes/${target.replace('/', '')}`);
      } else {
        out.push({ kind: 'err', text: `cd: no existe la carpeta '${target}'.` });
      }
    } else if (bin === 'touch') {
      const target = parts[1];
      if (!target) {
        out.push({ kind: 'err', text: 'Uso: touch nombre_archivo.js' });
      } else {
        setFiles((prev) => ({ ...prev, [target]: prev[target] ?? '// Nuevo archivo creado en Serpixes' }));
        out.push({ kind: 'ok', text: `Archivo '${target}' creado.` });
        if (target.toLowerCase() === 'app.js') markMission('m3');
      }
    } else if (bin === 'cat') {
      const target = parts[1];
      if (!target || !(target in files)) {
        out.push({ kind: 'err', text: `cat: no se encontró '${target ?? ''}'.` });
      } else {
        out.push({ kind: 'out', text: files[target] });
      }
    } else if (bin === 'git') {
      const sub = (parts[1] || '').toLowerCase();
      if (sub === 'init') {
        setGitInit(true);
        out.push({ kind: 'ok', text: `Repositorio Git inicializado en ${cwd}/.git/ (rama ${gitBranch}).` });
        markMission('m4');
      } else if (!gitInit) {
        out.push({ kind: 'err', text: 'fatal: aún no es un repositorio git. Ejecuta primero: git init' });
      } else if (sub === 'status') {
        const untracked = Object.keys(files).filter((f) => !staged.includes(f));
        out.push({
          kind: 'out',
          text:
            `En la rama ${gitBranch}\n` +
            (staged.length > 0 ? `Listos para commit: ${staged.join(', ')}\n` : '') +
            (untracked.length > 0 ? `Sin seguimiento: ${untracked.join(', ')}` : 'Árbol de trabajo limpio.'),
        });
      } else if (sub === 'add') {
        const allFiles = Object.keys(files);
        setStaged(allFiles);
        out.push({ kind: 'ok', text: `Archivos añadidos al área de preparación (${allFiles.length}).` });
        markMission('m5');
      } else if (sub === 'commit') {
        const msgMatch = cmd.match(/-m\s+["'](.+?)["']/);
        const msg = msgMatch ? msgMatch[1] : parts.slice(3).join(' ') || 'primer commit';
        if (staged.length === 0) {
          out.push({ kind: 'err', text: 'Nada preparado para commit. Ejecuta primero: git add .' });
        } else {
          const hash = Math.random().toString(16).slice(2, 9);
          setCommits((prev) => [{ hash, msg }, ...prev]);
          setStaged([]);
          out.push({ kind: 'ok', text: `[${gitBranch} ${hash}] ${msg}` });
          markMission('m6');
        }
      } else if (sub === 'branch') {
        if (parts[2]) {
          setGitBranch(parts[2]);
          out.push({ kind: 'ok', text: `Rama cambiada/creada: ${parts[2]}` });
        } else {
          out.push({ kind: 'out', text: `* ${gitBranch}` });
        }
      } else if (sub === 'log') {
        if (commits.length === 0) {
          out.push({ kind: 'out', text: 'Todavía no hay commits guardados.' });
        } else {
          out.push({
            kind: 'out',
            text: commits.map((c) => `commit ${c.hash}  (${gitBranch})  ${c.msg}`).join('\n'),
          });
        }
      } else {
        out.push({ kind: 'err', text: `git: subcomando '${sub}' no reconocido. Prueba: init, status, add ., commit -m "msg", log` });
      }
    } else {
      out.push({ kind: 'err', text: `Comando no reconocido: '${bin}'. Escribe 'help' para ver los disponibles.` });
    }

    pushLines(out);
  };

  const currentMission = MISSIONS.find((m) => !doneMissions.includes(m.id)) ?? null;

  return (
    <View style={[styles.root, { backgroundColor: palette.bg }]}>
      {rewardClaimed && <ConfettiBurst />}
      {/* Header */}
      <View
        style={[
          styles.header,
          { backgroundColor: palette.surface, borderBottomColor: palette.border },
        ]}
      >
        <Pressable onPress={onBack} style={styles.backBtn}>
          <ChevronLeft size={20} color={palette.text} strokeWidth={2.6} />
          <Text style={[styles.backText, { color: palette.text }]}>Práctica</Text>
        </Pressable>
        <View style={styles.titlePill}>
          <TerminalIcon size={15} color={UI_COLORS.mintBright} />
          <Text style={styles.titlePillText}>Terminal Linux + Git</Text>
        </View>
        <Text style={[styles.progressTag, { color: UI_COLORS.yellowBright }]}>
          {doneMissions.length}/{MISSIONS.length}
        </Text>
      </View>

      {/* Misión guiada activa */}
      <View
        style={[
          styles.missionCard,
          {
            backgroundColor: palette.surface,
            borderColor: rewardClaimed ? UI_COLORS.mintBright : 'rgba(0, 229, 255, 0.45)',
          },
        ]}
      >
        <ByteWidget mood={rewardClaimed ? 'celebrando' : 'feliz'} size={54} />
        <View style={{ flex: 1, gap: 2 }}>
          {rewardClaimed ? (
            <>
              <View style={styles.doneBadgeRow}>
                <Trophy size={13} color={UI_COLORS.yellowBright} />
                <Text style={[styles.missionKicker, { color: UI_COLORS.yellowBright }]}>
                  ¡Misiones de terminal completas! (+40 XP · +20 gemas)
                </Text>
              </View>
              <Text style={[styles.missionTitle, { color: palette.text }]}>
                Ya manejas Linux básico y tu primer commit en Git.
              </Text>
            </>
          ) : currentMission ? (
            <>
              <Text style={[styles.missionKicker, { color: UI_COLORS.cyan }]}>
                MISIÓN {doneMissions.length + 1} DE {MISSIONS.length}
              </Text>
              <Text style={[styles.missionTitle, { color: palette.text }]}>
                {currentMission.title}
              </Text>
              <Text style={[styles.missionHint, { color: palette.textMuted }]}>
                Pista: {currentMission.hint}
              </Text>
            </>
          ) : null}
        </View>
        {!rewardClaimed && currentMission && (
          <Pressable
            onPress={() => runCommand(currentMission.quickCmd)}
            style={styles.tryChip}
          >
            <Text style={styles.tryChipText}>Probar</Text>
          </Pressable>
        )}
      </View>

      {/* Consola negra estilo IDE */}
      <View style={styles.terminalBox}>
        <View style={styles.termTopBar}>
          <View style={styles.dots}>
            <View style={[styles.dot, { backgroundColor: UI_COLORS.macRed }]} />
            <View style={[styles.dot, { backgroundColor: UI_COLORS.macYellow }]} />
            <View style={[styles.dot, { backgroundColor: UI_COLORS.macGreen }]} />
          </View>
          <Text style={styles.termPath} numberOfLines={1}>
            {cwd} {gitInit ? `(${gitBranch})` : ''}
          </Text>
        </View>

        <ScrollView
          ref={scrollRef}
          style={styles.termScroll}
          contentContainerStyle={styles.termContent}
        >
          {lines.map((l) => (
            <Text
              key={l.id}
              style={[
                styles.termLine,
                l.kind === 'cmd' && { color: UI_COLORS.cyan, fontWeight: '700' },
                l.kind === 'ok' && { color: UI_COLORS.mintBright },
                l.kind === 'err' && { color: UI_COLORS.dangerBright },
                l.kind === 'sys' && { color: UI_COLORS.inkLavenderMuted },
              ]}
            >
              {l.text}
            </Text>
          ))}
        </ScrollView>

        {/* Barra de comandos rápidos de 1 toque */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.quickScroll}
          contentContainerStyle={styles.quickRow}
        >
          {QUICK_CHIPS.map((qc) => (
            <Pressable
              key={qc}
              onPress={() => runCommand(qc)}
              style={styles.quickChip}
            >
              <Text style={styles.quickChipText}>{qc}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Input real de comandos */}
        <View style={styles.inputRow}>
          <Text style={styles.promptChar}>$</Text>
          <TextInput
            value={input}
            onChangeText={setInput}
            onSubmitEditing={() => runCommand(input)}
            placeholder="Escribe un comando (ej. ls, git init)..."
            placeholderTextColor={UI_COLORS.inkSubtle}
            autoCapitalize="none"
            autoCorrect={false}
            style={styles.termInput}
          />
          <Pressable onPress={() => runCommand(input)} style={styles.sendBtn}>
            <Send size={16} color={UI_COLORS.bgObsidian} strokeWidth={2.6} />
          </Pressable>
        </View>
      </View>

      {/* Checklist compacta inferior */}
      <View style={styles.checkStrip}>
        {MISSIONS.map((m, idx) => {
          const done = doneMissions.includes(m.id);
          return (
            <View
              key={m.id}
              style={[
                styles.checkDot,
                {
                  backgroundColor: done ? 'rgba(0, 230, 118, 0.2)' : palette.surface,
                  borderColor: done ? UI_COLORS.mintBright : palette.border,
                },
              ]}
            >
              {done ? (
                <CheckCircle2 size={13} color={UI_COLORS.mintBright} />
              ) : (
                <Text style={{ color: palette.textMuted, fontSize: 10, fontWeight: '900' }}>
                  {idx + 1}
                </Text>
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 12,
    borderBottomWidth: 1.5,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  backText: { fontSize: 14, fontWeight: '800' },
  titlePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(0, 230, 118, 0.14)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 99,
  },
  titlePillText: { color: UI_COLORS.mintBright, fontSize: 12, fontWeight: '900' },
  progressTag: { fontSize: 13, fontWeight: '900' },
  missionCard: {
    margin: 12,
    marginBottom: 8,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  doneBadgeRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  missionKicker: { fontSize: 9.5, fontWeight: '900', letterSpacing: 0.7 },
  missionTitle: { fontSize: 13.5, fontWeight: '900' },
  missionHint: { fontSize: 11.5, fontWeight: '600' },
  tryChip: {
    backgroundColor: UI_COLORS.cyan,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 10,
  },
  tryChipText: { color: UI_COLORS.bgObsidian, fontSize: 11.5, fontWeight: '900' },
  terminalBox: {
    flex: 1,
    marginHorizontal: 12,
    backgroundColor: UI_COLORS.bgObsidian,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: UI_COLORS.surfaceSlate,
    overflow: 'hidden',
  },
  termTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 9,
    backgroundColor: UI_COLORS.bgCardDark,
    borderBottomWidth: 1,
    borderBottomColor: UI_COLORS.inkDark,
    gap: 10,
  },
  dots: { flexDirection: 'row', gap: 6 },
  dot: { width: 9, height: 9, borderRadius: 5 },
  termPath: {
    flex: 1,
    textAlign: 'right',
    color: UI_COLORS.inkLavenderMuted,
    fontFamily: 'monospace',
    fontSize: 11,
  },
  termScroll: { flex: 1 },
  termContent: { padding: 12, gap: 6 },
  termLine: {
    color: UI_COLORS.borderLight,
    fontFamily: 'monospace',
    fontSize: 12.5,
    lineHeight: 18,
  },
  quickScroll: {
    flexGrow: 0,
    flexShrink: 0,
    borderTopWidth: 1,
    borderTopColor: UI_COLORS.inkDark,
  },
  quickRow: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 7,
    alignItems: 'center',
  },
  quickChip: {
    backgroundColor: UI_COLORS.bgNavyDeep,
    borderWidth: 1,
    borderColor: UI_COLORS.surfaceViolet,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  quickChipText: {
    color: UI_COLORS.mintBright,
    fontFamily: 'monospace',
    fontSize: 11.5,
    fontWeight: '700',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: UI_COLORS.bgPlumDark,
    borderTopWidth: 1,
    borderTopColor: UI_COLORS.inkDark,
  },
  promptChar: { color: UI_COLORS.mintBright, fontFamily: 'monospace', fontSize: 16, fontWeight: '900' },
  termInput: {
    flex: 1,
    color: UI_COLORS.white,
    fontFamily: 'monospace',
    fontSize: 13.5,
    paddingVertical: 6,
  },
  sendBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: UI_COLORS.mintBright,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkStrip: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  checkDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
