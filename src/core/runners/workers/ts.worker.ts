/// <reference lib="webworker" />
import * as ts from 'typescript';
import { checkAndTranspileTypeScriptWithModule } from '../tsTypeChecker';

interface TsWorkerRequest {
  id: number;
  code: string;
  maxOutputChars: number;
}

interface TsWorkerResponse {
  id: number;
  ok: boolean;
  stdout: string;
  stderr: string;
  friendlyError?: string;
  truncated: boolean;
  isTypeError?: boolean;
}

function executeSandboxedJs(
  jsCode: string,
  maxOutputChars: number
): { ok: boolean; stdout: string; stderr: string; truncated: boolean } {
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
    const fn = new Function(
      'console',
      'fetch',
      'XMLHttpRequest',
      'WebSocket',
      'EventSource',
      'importScripts',
      'self',
      'globalThis',
      `"use strict";\n${jsCode}`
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
    return { ok: true, stdout: output.trimEnd(), stderr: '', truncated };
  } catch (err) {
    const message =
      err instanceof Error ? `${err.name}: ${err.message}` : String(err);
    return { ok: false, stdout: output.trimEnd(), stderr: message, truncated };
  }
}

self.onmessage = (event: MessageEvent<TsWorkerRequest>) => {
  const { id, code, maxOutputChars } = event.data;

  try {
    const check = checkAndTranspileTypeScriptWithModule(code, ts);
    if (!check.ok) {
      const response: TsWorkerResponse = {
        id,
        ok: false,
        stdout: '',
        stderr: check.rawError,
        friendlyError: check.friendlyError,
        truncated: false,
        isTypeError: true,
      };
      self.postMessage(response);
      return;
    }

    const exec = executeSandboxedJs(check.jsCode, maxOutputChars);
    const response: TsWorkerResponse = {
      id,
      ok: exec.ok,
      stdout: exec.stdout,
      stderr: exec.stderr,
      truncated: exec.truncated,
      isTypeError: false,
    };
    self.postMessage(response);
  } catch (err) {
    const message =
      err instanceof Error ? `${err.name}: ${err.message}` : String(err);
    const response: TsWorkerResponse = {
      id,
      ok: false,
      stdout: '',
      stderr: message,
      truncated: false,
    };
    self.postMessage(response);
  }
};
