import type { SupportedLanguage } from '@/features/exercises/schema';
import type { CodeRunner, CodeRunRequest, CodeRunResult } from './types';

const runnerCache = new Map<string, Promise<CodeRunner>>();

async function loadRunnerForLanguage(
  language: SupportedLanguage
): Promise<CodeRunner | undefined> {
  if (language === 'javascript') {
    if (!runnerCache.has('js')) {
      runnerCache.set(
        'js',
        import('./jsRunner').then((m) => new m.JsTsCodeRunner())
      );
    }
    return runnerCache.get('js');
  }
  if (language === 'typescript') {
    if (!runnerCache.has('ts')) {
      runnerCache.set(
        'ts',
        import('./tsRunner').then((m) => new m.TsCodeRunner())
      );
    }
    return runnerCache.get('ts');
  }
  if (language === 'python') {
    if (!runnerCache.has('python')) {
      runnerCache.set(
        'python',
        import('./pythonRunner').then((m) => new m.PyodidePythonRunner())
      );
    }
    return runnerCache.get('python');
  }
  if (language === 'sql') {
    if (!runnerCache.has('sql')) {
      runnerCache.set(
        'sql',
        import('./sqlRunner').then((m) => new m.SqlCodeRunner())
      );
    }
    return runnerCache.get('sql');
  }
  if (language === 'html' || language === 'css') {
    if (!runnerCache.has('html')) {
      runnerCache.set(
        'html',
        import('./htmlRunner').then((m) => new m.HtmlCssCodeRunner())
      );
    }
    return runnerCache.get('html');
  }
  if (['java', 'csharp', 'cpp', 'php', 'go', 'kotlin', 'swift', 'rust'].includes(language)) {
    if (!runnerCache.has('remote')) {
      runnerCache.set(
        'remote',
        import('./remoteRunner').then((m) => new m.RemoteCodeRunner())
      );
    }
    return runnerCache.get('remote');
  }
  return undefined;
}

export async function getRunnerForLanguage(
  language: SupportedLanguage
): Promise<CodeRunner | undefined> {
  return loadRunnerForLanguage(language);
}

export async function runCode(request: CodeRunRequest): Promise<CodeRunResult> {
  request.onStatusChange?.('loading', 'Preparando el editor...');
  const runner = await loadRunnerForLanguage(request.language);
  if (!runner) {
    return {
      ok: false,
      stdout: '',
      stderr: `No runner available for ${request.language}`,
      friendlyError: `No hay un entorno de ejecución configurado para ${request.language}.`,
      durationMs: 0,
      timedOut: false,
      truncated: false,
    };
  }
  return runner.run(request);
}

export * from './types';
export { translateRuntimeError } from './errorTranslator';
