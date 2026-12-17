import initSqlJs from 'sql.js';
import { translateRuntimeError } from './errorTranslator';
import {
  DEFAULT_MAX_OUTPUT_CHARS,
  DEFAULT_TIMEOUT_MS,
  type CodeRunner,
  type CodeRunRequest,
  type CodeRunResult,
  type RunnerStatus,
  type RunnerTestOutcome,
  type RunnerTestSpec,
} from './types';

export const DEFAULT_SQL_SEED = `
CREATE TABLE estudiantes (
  id INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL,
  curso TEXT NOT NULL,
  puntos INTEGER NOT NULL
);
INSERT INTO estudiantes (nombre, curso, puntos) VALUES
  ('Ana', 'Python', 95),
  ('Mateo', 'JavaScript', 82),
  ('Sofía', 'Python', 100),
  ('Lucas', 'SQL', 78);
`;

function formatSqlResults(
  results: { columns: string[]; values: unknown[][] }[],
  maxOutputChars: number
): { stdout: string; truncated: boolean } {
  if (results.length === 0) {
    return { stdout: 'Consulta ejecutada correctamente (sin filas devueltas).', truncated: false };
  }

  const blocks = results.map((table) => {
    const header = table.columns.join(' | ');
    const divider = table.columns.map((c) => '-'.repeat(Math.max(3, c.length))).join('-+-');
    const rows = table.values.map((row) => row.map((v) => String(v ?? 'NULL')).join(' | '));
    return [header, divider, ...rows].join('\n');
  });

  const joined = blocks.join('\n\n');
  if (joined.length > maxOutputChars) {
    return { stdout: joined.slice(0, maxOutputChars), truncated: true };
  }
  return { stdout: joined, truncated: false };
}

function evaluateSqlTests(
  code: string,
  stdout: string,
  tests?: RunnerTestSpec[]
): RunnerTestOutcome[] | undefined {
  if (!tests || tests.length === 0) return undefined;
  const normStdout = stdout.replace(/\r\n/g, '\n').trim();
  const normCode = code.replace(/\s+/g, ' ').toUpperCase();

  return tests.map((t) => {
    let passed = true;
    let detail: string | undefined;

    if (t.expectedStdout !== undefined) {
      const expected = t.expectedStdout.replace(/\r\n/g, '\n').trim();
      passed = normStdout.includes(expected);
      if (!passed && !t.hidden) {
        detail = `Se esperaba ver "${expected}" en el resultado.`;
      }
    } else if (t.assertionCode) {
      passed = normCode.includes(t.assertionCode.trim().toUpperCase());
      if (!passed && !t.hidden) {
        detail = `Asegúrate de usar \`${t.assertionCode.trim()}\`.`;
      }
    }

    return {
      id: t.id,
      description: t.description,
      hidden: Boolean(t.hidden),
      passed,
      detail,
    };
  });
}

export class SqlCodeRunner implements CodeRunner {
  readonly id = 'sql-js';
  readonly languages = ['sql'] as const;
  private status: RunnerStatus = 'idle';
  private sqlPromise: ReturnType<typeof initSqlJs> | null = null;

  getStatus(): RunnerStatus {
    return this.status;
  }

  private async getSqlEngine() {
    if (!this.sqlPromise) {
      this.status = 'loading';
      const isNode = typeof process !== 'undefined' && Boolean(process.versions?.node);
      this.sqlPromise = initSqlJs(
        isNode
          ? undefined
          : {
              locateFile: () => './sql-wasm.wasm',
            }
      ).then((sql) => {
        this.status = 'ready';
        return sql;
      });
    }
    return this.sqlPromise;
  }

  async run(request: CodeRunRequest): Promise<CodeRunResult> {
    const started = performance.now();
    const timeoutMs = request.timeoutMs ?? DEFAULT_TIMEOUT_MS;
    const maxOutputChars = request.maxOutputChars ?? DEFAULT_MAX_OUTPUT_CHARS;

    try {
      request.onStatusChange?.('loading', 'Preparando motor SQL (WebAssembly)...');
      const SQL = await Promise.race([
        this.getSqlEngine(),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('Execution timed out')), timeoutMs)
        ),
      ]);
      request.onStatusChange?.('ready', 'Motor SQL listo.');

      const db = new SQL.Database();
      try {
        db.run(request.sqlSeed ?? DEFAULT_SQL_SEED);
        const results = db.exec(request.code);
        const { stdout, truncated } = formatSqlResults(results, maxOutputChars);
        const testResults = evaluateSqlTests(request.code, stdout, request.tests);
        const allTestsPassed = testResults ? testResults.every((t) => t.passed) : true;

        return {
          ok: allTestsPassed,
          stdout,
          stderr: '',
          durationMs: Math.round(performance.now() - started),
          timedOut: false,
          truncated,
          testResults,
        };
      } finally {
        db.close();
      }
    } catch (err) {
      const raw = err instanceof Error ? err.message : String(err);
      const timedOut = /timed out/i.test(raw);
      return {
        ok: false,
        stdout: '',
        stderr: raw,
        friendlyError: translateRuntimeError(raw),
        durationMs: Math.round(performance.now() - started),
        timedOut,
        truncated: false,
      };
    }
  }
}
