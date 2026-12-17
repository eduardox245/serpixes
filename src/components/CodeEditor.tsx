import React, { useEffect, useRef } from 'react';
import * as monaco from 'monaco-editor';
import { Play, RotateCcw, Lightbulb, Loader2 } from 'lucide-react';
import { LanguageId } from '../types/game';
import { sfx } from '../audio/sfx';

let themesRegistered = false;

function registerCalmThemes() {
  if (themesRegistered) return;
  themesRegistered = true;

  monaco.editor.defineTheme('neonbyte-dark', {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'comment', foreground: '6272a4', fontStyle: 'italic' },
      { token: 'keyword', foreground: 'ff79c6', fontStyle: 'bold' },
      { token: 'identifier', foreground: 'e2e8f0' },
      { token: 'type', foreground: '22d3ee' },
      { token: 'string', foreground: '34d399' },
      { token: 'number', foreground: 'fbbf24' },
      { token: 'delimiter', foreground: '94a3b8' },
    ],
    colors: {
      'editor.background': '#08070e',
      'editor.lineHighlightBackground': '#141124',
      'editorCursor.foreground': '#00f0ff',
      'editorLineNumber.foreground': '#4f4673',
      'editorLineNumber.activeForeground': '#00f0ff',
      'editor.selectionBackground': '#5a4fcf44',
    },
  });

  monaco.editor.defineTheme('neonbyte-cyberpunk', {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'comment', foreground: '7c6b99', fontStyle: 'italic' },
      { token: 'keyword', foreground: 'f472b6', fontStyle: 'bold' },
      { token: 'string', foreground: 'fde047' },
      { token: 'number', foreground: '38bdf8' },
    ],
    colors: {
      'editor.background': '#130e20',
      'editor.lineHighlightBackground': '#1e1633',
      'editorCursor.foreground': '#f472b6',
      'editorLineNumber.foreground': '#645282',
      'editorLineNumber.activeForeground': '#e2e8f0',
    },
  });

  monaco.editor.defineTheme('neonbyte-gameboy', {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'comment', foreground: '5a7d3a', fontStyle: 'italic' },
      { token: 'keyword', foreground: 'a3e635', fontStyle: 'bold' },
      { token: 'string', foreground: 'd9f99d' },
      { token: 'number', foreground: 'bef264' },
    ],
    colors: {
      'editor.background': '#101d12',
      'editor.lineHighlightBackground': '#182b1b',
      'editorCursor.foreground': '#a3e635',
      'editorLineNumber.foreground': '4c6b4e',
      'editorLineNumber.activeForeground': '#d9f99d',
    },
  });

  monaco.editor.defineTheme('neonbyte-dracula', {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'comment', foreground: '6272a4', fontStyle: 'italic' },
      { token: 'keyword', foreground: 'ff79c6', fontStyle: 'bold' },
      { token: 'string', foreground: 'f1fa8c' },
      { token: 'number', foreground: 'bd93f9' },
    ],
    colors: {
      'editor.background': '#191a26',
      'editor.lineHighlightBackground': '#252738',
      'editorCursor.foreground': '#ff79c6',
      'editorLineNumber.foreground': '#6272a4',
      'editorLineNumber.activeForeground': '#f8f8f2',
    },
  });

  monaco.editor.defineTheme('neonbyte-matrix', {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'comment', foreground: '2e6f40', fontStyle: 'italic' },
      { token: 'keyword', foreground: '4ade80', fontStyle: 'bold' },
      { token: 'string', foreground: '86efac' },
      { token: 'number', foreground: '22c55e' },
    ],
    colors: {
      'editor.background': '#08120b',
      'editor.lineHighlightBackground': '#0f2114',
      'editorCursor.foreground': '#4ade80',
      'editorLineNumber.foreground': '#2d5c3a',
      'editorLineNumber.activeForeground': '#86efac',
    },
  });
}

function mapLanguage(lang: LanguageId): string {
  if (lang === 'python') return 'python';
  if (lang === 'html') return 'html';
  if (lang === 'sql') return 'sql';
  return 'javascript';
}

interface CodeEditorProps {
  code: string;
  language: LanguageId;
  theme: string;
  running: boolean;
  fileLabel: string;
  onChange: (value: string) => void;
  onRun: () => void;
  onReset?: () => void;
  onHint?: () => void;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  code,
  language,
  theme,
  running,
  fileLabel,
  onChange,
  onRun,
  onReset,
  onHint,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);
  const onRunRef = useRef(onRun);
  const onHintRef = useRef(onHint);
  const onChangeRef = useRef(onChange);

  onRunRef.current = onRun;
  onHintRef.current = onHint;
  onChangeRef.current = onChange;

  useEffect(() => {
    registerCalmThemes();
    if (!containerRef.current) return;

    const editor = monaco.editor.create(containerRef.current, {
      value: code,
      language: mapLanguage(language),
      theme: theme || 'neonbyte-dark',
      fontSize: 16,
      lineHeight: 26,
      fontFamily: "'Cascadia Code', 'Fira Code', Consolas, monospace",
      minimap: { enabled: false },
      automaticLayout: true,
      scrollBeyondLastLine: false,
      padding: { top: 18, bottom: 18 },
      tabSize: 2,
      roundedSelection: true,
      cursorBlinking: 'smooth',
      smoothScrolling: true,
      wordWrap: 'on',
      renderLineHighlight: 'line',
      overviewRulerBorder: false,
    });

    editorRef.current = editor;

    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      onRunRef.current();
    });

    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyH, () => {
      onHintRef.current?.();
    });

    const sub = editor.onDidChangeModelContent(() => {
      onChangeRef.current(editor.getValue());
    });

    const keySub = editor.onKeyDown((e) => {
      if (e.keyCode !== monaco.KeyCode.Shift && e.keyCode !== monaco.KeyCode.Ctrl) {
        sfx.playKey();
      }
    });

    // Ensure Monaco measures its full height immediately & on any container resize
    const rafLayout = requestAnimationFrame(() => editor.layout());
    const ro = new ResizeObserver(() => editor.layout());
    ro.observe(containerRef.current);

    return () => {
      cancelAnimationFrame(rafLayout);
      ro.disconnect();
      sub.dispose();
      keySub.dispose();
      editor.dispose();
      editorRef.current = null;
    };
  }, []);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    if (editor.getValue() !== code) {
      editor.setValue(code);
    }
  }, [code]);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    const model = editor.getModel();
    if (model) {
      monaco.editor.setModelLanguage(model, mapLanguage(language));
    }
  }, [language]);

  useEffect(() => {
    monaco.editor.setTheme(theme || 'neonbyte-dark');
  }, [theme]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, height: '100%', minHeight: 0, overflow: 'hidden' }}>
      {/* Combat Code Terminal Header */}
      <div
        style={{
          height: 50,
          background: 'linear-gradient(180deg, #161326 0%, #100e1c 100%)',
          borderBottom: '2px solid var(--border-soft)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 16px',
          gap: 12,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: '#090812',
            border: '2px solid #2d284b',
            borderBottom: '2px solid var(--temple-accent)',
            borderRadius: 5,
            padding: '4px 12px',
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              background: 'var(--temple-accent)',
              boxShadow: '0 0 8px var(--temple-accent)',
              display: 'inline-block',
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 13,
              fontWeight: 700,
              color: '#f4f2ff',
            }}
          >
            {fileLabel}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {onHint && (
            <button className="btn btn-outline" onClick={onHint} title="Ver pista (Ctrl+H)">
              <Lightbulb size={15} color="#fbbf24" /> Pista
            </button>
          )}
          {onReset && (
            <button className="btn btn-ghost" onClick={onReset} title="Restaurar código inicial">
              <RotateCcw size={15} /> Reiniciar
            </button>
          )}
          <button className="btn btn-success" onClick={onRun} disabled={running} title="Ejecutar código (Ctrl+Enter)">
            {running ? <Loader2 size={15} /> : <Play size={15} fill="currentColor" />}
            {running ? 'Ejecutando...' : 'Ejecutar'}
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        onClick={() => editorRef.current?.focus()}
        style={{ flex: 1, minHeight: 180, width: '100%', position: 'relative' }}
      />
    </div>
  );
};
