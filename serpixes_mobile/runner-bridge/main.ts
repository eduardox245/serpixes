import { runCode } from '../../src/core/runners';
import type { CodeRunRequest, CodeRunResult } from '../../src/core/runners/types';
import { translateRuntimeError } from '../../src/core/runners/errorTranslator';
import { MockHttpRunner } from '../../src/core/runners/mockHttp/mockHttpRunner';
import type { MockHttpRequest } from '../../src/core/runners/mockHttp/mockHttpTypes';
import { MockNoSqlRunner } from '../../src/core/runners/mockNoSql/mockNoSqlRunner';
import { MockExpressRunner } from '../../src/core/runners/mockExpress/mockExpressRunner';
import type { MockExpressRequest } from '../../src/core/runners/mockExpress/mockExpressTypes';

interface PyodideInstance {
  runPythonAsync: (code: string) => Promise<unknown>;
  setStdout: (opts: { batched: (text: string) => void }) => void;
  setStderr: (opts: { batched: (text: string) => void }) => void;
}

declare global {
  interface Window {
    ReactNativeWebView?: {
      postMessage: (data: string) => void;
    };
    __serpixesDispatch?: (rawJson: string) => void;
    loadPyodide?: (opts: { indexURL: string }) => Promise<PyodideInstance>;
  }
}

type BridgeCommand =
  | { id: string; kind: 'code'; request: CodeRunRequest }
  | { id: string; kind: 'http'; request: MockHttpRequest; reset?: boolean }
  | { id: string; kind: 'nosql'; query: string; reset?: boolean }
  | { id: string; kind: 'express'; code: string; requests: MockExpressRequest[]; timeoutMs?: number }
  | { id: string; kind: 'ping' };

const httpRunner = new MockHttpRunner();
const nosqlRunner = new MockNoSqlRunner();
const expressRunner = new MockExpressRunner();

let pyodidePromise: Promise<PyodideInstance> | null = null;

async function runPythonInWebView(request: CodeRunRequest): Promise<CodeRunResult> {
  const started = performance.now();
  const maxOutputChars = request.maxOutputChars ?? 8000;
  let stdout = '';
  let stderr = '';
  let truncated = false;

  try {
    if (!window.loadPyodide) {
      throw new Error('Pyodide no está cargado en el WebView offline.');
    }
    if (!pyodidePromise) {
      pyodidePromise = window.loadPyodide({ indexURL: './pyodide/' });
    }
    const py = await pyodidePromise;
    py.setStdout({
      batched: (line: string) => {
        if (truncated) return;
        const chunk = `${line}\n`;
        if (stdout.length + chunk.length > maxOutputChars) {
          stdout += chunk.slice(0, Math.max(0, maxOutputChars - stdout.length));
          truncated = true;
        } else {
          stdout += chunk;
        }
      },
    });
    py.setStderr({
      batched: (line: string) => {
        stderr += `${line}\n`;
      },
    });

    await py.runPythonAsync(request.code);
    return {
      ok: true,
      stdout: stdout.trimEnd(),
      stderr: stderr.trimEnd(),
      durationMs: Math.round(performance.now() - started),
      timedOut: false,
      truncated,
    };
  } catch (err) {
    const raw = err instanceof Error ? err.message : String(err);
    return {
      ok: false,
      stdout: stdout.trimEnd(),
      stderr: raw,
      friendlyError: translateRuntimeError(raw),
      durationMs: Math.round(performance.now() - started),
      timedOut: false,
      truncated,
    };
  }
}

function postToNative(payload: Record<string, unknown>): void {
  const serialized = JSON.stringify(payload);
  if (window.ReactNativeWebView?.postMessage) {
    window.ReactNativeWebView.postMessage(serialized);
  }
}

async function handleCommand(cmd: BridgeCommand): Promise<void> {
  try {
    if (cmd.kind === 'ping') {
      postToNative({ id: cmd.id, ok: true, result: { pong: true } });
      return;
    }

    if (cmd.kind === 'code') {
      const result =
        cmd.request.language === 'python'
          ? await runPythonInWebView(cmd.request)
          : await runCode(cmd.request);
      postToNative({ id: cmd.id, ok: true, result });
      return;
    }

    if (cmd.kind === 'http') {
      if (cmd.reset) {
        await httpRunner.reset();
      }
      const result = await httpRunner.send(cmd.request);
      postToNative({ id: cmd.id, ok: true, result });
      return;
    }

    if (cmd.kind === 'nosql') {
      if (cmd.reset) {
        await nosqlRunner.reset();
      }
      const result = await nosqlRunner.execute(cmd.query);
      postToNative({ id: cmd.id, ok: true, result });
      return;
    }

    if (cmd.kind === 'express') {
      const result = await expressRunner.run(cmd.code, cmd.requests, cmd.timeoutMs);
      postToNative({ id: cmd.id, ok: true, result });
      return;
    }

    postToNative({
      id: (cmd as { id?: string }).id ?? 'unknown',
      ok: false,
      error: 'Tipo de comando no soportado.',
    });
  } catch (err) {
    postToNative({
      id: cmd.id,
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    });
  }
}

window.__serpixesDispatch = (rawJson: string) => {
  try {
    const cmd = JSON.parse(rawJson) as BridgeCommand;
    void handleCommand(cmd);
  } catch (err) {
    postToNative({
      id: 'parse-error',
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    });
  }
};

postToNative({ type: 'bridge-ready' });
