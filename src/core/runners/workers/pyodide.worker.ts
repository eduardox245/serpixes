/// <reference lib="webworker" />

interface PyodideInstance {
  runPythonAsync: (code: string) => Promise<unknown>;
  setStdout: (opts: { batched: (text: string) => void }) => void;
  setStderr: (opts: { batched: (text: string) => void }) => void;
}

declare function loadPyodide(opts: { indexURL: string }): Promise<PyodideInstance>;

let pyodideInstance: PyodideInstance | null = null;
let pyodideInitPromise: Promise<PyodideInstance> | null = null;

async function ensurePyodide(indexURL: string): Promise<PyodideInstance> {
  if (pyodideInstance) return pyodideInstance;
  if (!pyodideInitPromise) {
    pyodideInitPromise = (async () => {
      self.postMessage({ type: 'status', status: 'loading' });
      const scriptUrl = `${indexURL.replace(/\/$/, '')}/pyodide.js`;
      importScripts(scriptUrl);
      const py = await loadPyodide({ indexURL });
      pyodideInstance = py;
      self.postMessage({ type: 'status', status: 'ready' });
      return py;
    })();
  }
  return pyodideInitPromise;
}

self.onmessage = async (
  event: MessageEvent<{ code: string; maxOutputChars: number; indexURL: string }>
) => {
  const { code, maxOutputChars, indexURL } = event.data;
  let stdout = '';
  let stderr = '';
  let truncated = false;

  const appendOut = (line: string) => {
    if (truncated) return;
    const chunk = `${line}\n`;
    if (stdout.length + chunk.length > maxOutputChars) {
      stdout += chunk.slice(0, Math.max(0, maxOutputChars - stdout.length));
      truncated = true;
    } else {
      stdout += chunk;
    }
  };

  try {
    const py = await ensurePyodide(indexURL);
    py.setStdout({ batched: appendOut });
    py.setStderr({
      batched: (line) => {
        stderr += `${line}\n`;
      },
    });

    await py.runPythonAsync(code);
    self.postMessage({
      type: 'result',
      ok: true,
      stdout: stdout.trimEnd(),
      stderr: stderr.trimEnd(),
      truncated,
    });
  } catch (err) {
    const raw = err instanceof Error ? err.message : String(err);
    self.postMessage({
      type: 'result',
      ok: false,
      stdout: stdout.trimEnd(),
      stderr: raw,
      truncated,
    });
  }
};
