import type { SupportedLanguage } from '@/features/exercises/schema';
import { HtmlCssCodeRunner } from './htmlRunner';
import { JsTsCodeRunner } from './jsRunner';
import { PyodidePythonRunner } from './pythonRunner';
import { RemoteCodeRunner } from './remoteRunner';
import { SqlCodeRunner } from './sqlRunner';
import type { CodeRunner, CodeRunRequest, CodeRunResult } from './types';

const jsRunner = new JsTsCodeRunner();
const pythonRunner = new PyodidePythonRunner();
const sqlRunner = new SqlCodeRunner();
const htmlRunner = new HtmlCssCodeRunner();
const remoteRunner = new RemoteCodeRunner();

const ALL_RUNNERS: CodeRunner[] = [
  jsRunner,
  pythonRunner,
  sqlRunner,
  htmlRunner,
  remoteRunner,
];

export function getRunnerForLanguage(language: SupportedLanguage): CodeRunner | undefined {
  return ALL_RUNNERS.find((r) => r.languages.includes(language));
}

export async function runCode(request: CodeRunRequest): Promise<CodeRunResult> {
  const runner = getRunnerForLanguage(request.language);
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
