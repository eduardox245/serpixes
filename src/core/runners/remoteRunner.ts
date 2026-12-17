import type {
  CodeRunner,
  CodeRunRequest,
  CodeRunResult,
  RunnerStatus,
} from './types';

/**
 * Prepared interface for optional remote execution of compiled languages
 * (Java, C#, C++, Go, Rust, Kotlin, Swift, PHP). Disabled by default.
 */
export class RemoteCodeRunner implements CodeRunner {
  readonly id = 'remote-runner';
  readonly languages = [
    'java',
    'csharp',
    'cpp',
    'php',
    'go',
    'kotlin',
    'swift',
    'rust',
  ] as const;

  public readonly enabled = false;

  getStatus(): RunnerStatus {
    return 'idle';
  }

  async run(_request: CodeRunRequest): Promise<CodeRunResult> {
    return {
      ok: false,
      stdout: '',
      stderr: 'RemoteRunner is disabled by default.',
      friendlyError:
        'Este lenguaje se practica con ejercicios interactivos sin ejecución local. La ejecución remota está desactivada por defecto.',
      durationMs: 0,
      timedOut: false,
      truncated: false,
    };
  }
}
