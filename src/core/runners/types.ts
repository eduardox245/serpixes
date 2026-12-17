import type { SupportedLanguage } from '@/features/exercises/schema';

export const DEFAULT_TIMEOUT_MS = 4000;
export const DEFAULT_MAX_OUTPUT_CHARS = 8000;

export type RunnerStatus = 'idle' | 'loading' | 'ready' | 'error';

export interface RunnerTestSpec {
  id: string;
  description: string;
  hidden?: boolean;
  expectedStdout?: string;
  assertionCode?: string;
  domSelector?: string;
}

export interface RunnerTestOutcome {
  id: string;
  description: string;
  hidden: boolean;
  passed: boolean;
  detail?: string;
}

export interface CodeRunRequest {
  language: SupportedLanguage;
  code: string;
  timeoutMs?: number;
  maxOutputChars?: number;
  tests?: RunnerTestSpec[];
  sqlSeed?: string;
  onStatusChange?: (status: RunnerStatus, message?: string) => void;
}

export interface CodeRunResult {
  ok: boolean;
  stdout: string;
  stderr: string;
  friendlyError?: string;
  durationMs: number;
  timedOut: boolean;
  truncated: boolean;
  htmlPreview?: string;
  testResults?: RunnerTestOutcome[];
}

export interface CodeRunner {
  readonly id: string;
  readonly languages: readonly SupportedLanguage[];
  getStatus(): RunnerStatus;
  run(request: CodeRunRequest): Promise<CodeRunResult>;
}
