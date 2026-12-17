/// <reference lib="webworker" />

interface WorkerRunMessage {
  code: string;
  maxOutputChars: number;
}

interface WorkerResultMessage {
  ok: boolean;
  stdout: string;
  stderr: string;
  truncated: boolean;
}

self.onmessage = (event: MessageEvent<WorkerRunMessage>) => {
  const { code, maxOutputChars } = event.data;
  let output = '';
  let truncated = false;

  const append = (chunk: string) => {
    if (truncated) return;
    if (output.length + chunk.length > maxOutputChars) {
      output += chunk.slice(0, Math.max(0, maxOutputChars - output.length));
      truncated = true;
    } else {
      output += chunk;
    }
  };

  const formatArg = (arg: unknown): string => {
    if (typeof arg === 'string') return arg;
    try {
      return JSON.stringify(arg);
    } catch {
      return String(arg);
    }
  };

  const sandboxConsole = {
    log: (...args: unknown[]) => append(`${args.map(formatArg).join(' ')}\n`),
    info: (...args: unknown[]) => append(`${args.map(formatArg).join(' ')}\n`),
    warn: (...args: unknown[]) => append(`${args.map(formatArg).join(' ')}\n`),
    error: (...args: unknown[]) => append(`${args.map(formatArg).join(' ')}\n`),
  };

  try {
    // Shadow network & worker globals so user code runs isolated with zero network access
    const fn = new Function(
      'console',
      'fetch',
      'XMLHttpRequest',
      'WebSocket',
      'EventSource',
      'importScripts',
      'self',
      'globalThis',
      `"use strict";\n${code}`
    );
    fn(
      sandboxConsole,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined
    );

    const res: WorkerResultMessage = {
      ok: true,
      stdout: output.trimEnd(),
      stderr: '',
      truncated,
    };
    self.postMessage(res);
  } catch (err) {
    const message = err instanceof Error ? `${err.name}: ${err.message}` : String(err);
    const res: WorkerResultMessage = {
      ok: false,
      stdout: output.trimEnd(),
      stderr: message,
      truncated,
    };
    self.postMessage(res);
  }
};
