import { useEffect, useRef } from 'react';
import * as monaco from 'monaco-editor/esm/vs/editor/editor.api';
import 'monaco-editor/esm/vs/basic-languages/python/python.contribution';
import 'monaco-editor/esm/vs/basic-languages/javascript/javascript.contribution';
import 'monaco-editor/esm/vs/basic-languages/typescript/typescript.contribution';
import 'monaco-editor/esm/vs/basic-languages/html/html.contribution';
import 'monaco-editor/esm/vs/basic-languages/css/css.contribution';
import 'monaco-editor/esm/vs/basic-languages/sql/sql.contribution';
import type { SupportedLanguage } from '@/features/exercises/schema';

interface DesktopMonacoEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: SupportedLanguage;
}

function mapMonacoLang(lang: SupportedLanguage): string {
  switch (lang) {
    case 'typescript':
      return 'typescript';
    case 'javascript':
      return 'javascript';
    case 'python':
      return 'python';
    case 'html':
      return 'html';
    case 'css':
      return 'css';
    case 'sql':
      return 'sql';
    default:
      return 'plaintext';
  }
}

export default function DesktopMonacoEditor({
  value,
  onChange,
  language,
}: DesktopMonacoEditorProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const editor = monaco.editor.create(el, {
      value,
      language: mapMonacoLang(language),
      theme: 'vs-dark',
      minimap: { enabled: false },
      fontSize: 14,
      fontFamily: 'JetBrains Mono Variable, JetBrains Mono, monospace',
      automaticLayout: true,
      scrollBeyondLastLine: false,
      padding: { top: 12, bottom: 12 },
      roundedSelection: true,
    });

    editorRef.current = editor;
    const sub = editor.onDidChangeModelContent(() => {
      onChangeRef.current(editor.getValue());
    });

    return () => {
      sub.dispose();
      editor.dispose();
      editorRef.current = null;
    };
  }, []);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    const model = editor.getModel();
    if (model) {
      monaco.editor.setModelLanguage(model, mapMonacoLang(language));
    }
  }, [language]);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    if (editor.getValue() !== value) {
      editor.setValue(value);
    }
  }, [value]);

  return (
    <div
      ref={containerRef}
      className="w-full h-[280px] rounded-[var(--radius-md)] overflow-hidden border-2 border-[var(--border-subtle)]"
      aria-label="Editor de escritorio Monaco"
    />
  );
}
