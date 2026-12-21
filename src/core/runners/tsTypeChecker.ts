import type * as TsModule from 'typescript';
import {
  TS_MINIMAL_LIB_CONTENT,
  TS_MINIMAL_LIB_FILENAME,
} from './tsMinimalLib';
import {
  formatTsDiagnostics,
  type RawTsDiagnostic,
} from './tsErrorTranslator';

const MAIN_FILENAME = 'main.ts';

let cachedTs: typeof TsModule | null = null;
let cachedLibSourceFile: TsModule.SourceFile | null = null;

export interface TsCheckResult {
  ok: boolean;
  diagnostics: RawTsDiagnostic[];
  friendlyError: string;
  rawError: string;
  jsCode: string;
}

/**
 * Pure TypeScript type-checker + transpiler accepting an already-loaded
 * `typescript` compiler instance. Used directly by `ts.worker.ts` so Vite
 * bundles `typescript` exactly once inside the lazy worker chunk.
 */
export function checkAndTranspileTypeScriptWithModule(
  code: string,
  ts: typeof TsModule
): TsCheckResult {
  const compilerOptions: TsModule.CompilerOptions = {
    strict: true,
    noEmit: true,
    noLib: true,
    target: ts.ScriptTarget.ES2020,
    module: ts.ModuleKind.None,
    skipLibCheck: true,
  };

  if (!cachedLibSourceFile) {
    cachedLibSourceFile = ts.createSourceFile(
      TS_MINIMAL_LIB_FILENAME,
      TS_MINIMAL_LIB_CONTENT,
      ts.ScriptTarget.ES2020,
      true
    );
  }

  const userSourceFile = ts.createSourceFile(
    MAIN_FILENAME,
    code,
    ts.ScriptTarget.ES2020,
    true
  );

  const host: TsModule.CompilerHost = {
    getSourceFile: (fileName) => {
      if (fileName === MAIN_FILENAME) return userSourceFile;
      if (fileName === TS_MINIMAL_LIB_FILENAME) return cachedLibSourceFile!;
      return undefined;
    },
    writeFile: () => {},
    getCurrentDirectory: () => '',
    getDirectories: () => [],
    fileExists: (fileName) =>
      fileName === MAIN_FILENAME || fileName === TS_MINIMAL_LIB_FILENAME,
    readFile: (fileName) => {
      if (fileName === MAIN_FILENAME) return code;
      if (fileName === TS_MINIMAL_LIB_FILENAME) return TS_MINIMAL_LIB_CONTENT;
      return undefined;
    },
    getCanonicalFileName: (fileName) => fileName,
    useCaseSensitiveFileNames: () => true,
    getNewLine: () => '\n',
    getDefaultLibFileName: () => TS_MINIMAL_LIB_FILENAME,
  };

  const program = ts.createProgram(
    [TS_MINIMAL_LIB_FILENAME, MAIN_FILENAME],
    compilerOptions,
    host
  );

  const rawDiagnostics = [
    ...program.getSyntacticDiagnostics(userSourceFile),
    ...program.getSemanticDiagnostics(userSourceFile),
  ];

  const diagnostics: RawTsDiagnostic[] = rawDiagnostics.map((d) => {
    const message = ts.flattenDiagnosticMessageText(d.messageText, ' ');
    let line = 1;
    let character = 1;
    if (d.file && typeof d.start === 'number') {
      const pos = d.file.getLineAndCharacterOfPosition(d.start);
      line = pos.line + 1;
      character = pos.character + 1;
    }
    return {
      code: d.code,
      line,
      character,
      message,
    };
  });

  if (diagnostics.length > 0) {
    const friendlyError = formatTsDiagnostics(diagnostics);
    const rawError = diagnostics
      .map((d) => `TS${d.code} (L${d.line}:${d.character}): ${d.message}`)
      .join('\n');
    return {
      ok: false,
      diagnostics,
      friendlyError,
      rawError,
      jsCode: '',
    };
  }

  const transpiled = ts.transpileModule(code, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2020,
      module: ts.ModuleKind.None,
    },
  });

  return {
    ok: true,
    diagnostics: [],
    friendlyError: '',
    rawError: '',
    jsCode: transpiled.outputText,
  };
}

/**
 * Node / Vitest helper used when `typeof Worker === 'undefined'`.
 * Uses `@vite-ignore` so production builds do not emit a duplicate copy of
 * `typescript` outside `ts.worker.ts`.
 */
export async function checkAndTranspileTypeScript(
  code: string
): Promise<TsCheckResult> {
  if (!cachedTs) {
    const specifier = 'typescript';
    const mod = await import(/* @vite-ignore */ specifier);
    cachedTs = (mod.default ?? mod) as typeof TsModule;
  }
  return checkAndTranspileTypeScriptWithModule(code, cachedTs);
}
