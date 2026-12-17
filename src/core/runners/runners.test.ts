import { describe, expect, it } from 'vitest';
import { runCode, translateRuntimeError } from './index';

describe('CodeRunner Suite', () => {
  it('runs JavaScript isolated without network access and enforces output cap', async () => {
    const res = await runCode({
      language: 'javascript',
      code: 'console.log(2 + 3); console.log(typeof fetch);',
      tests: [{ id: 't1', description: 'Imprime 5', expectedStdout: '5' }],
    });
    expect(res.ok).toBe(true);
    expect(res.stdout).toBe('5\nundefined');

    const capped = await runCode({
      language: 'javascript',
      code: 'console.log("a".repeat(200));',
      maxOutputChars: 20,
    });
    expect(capped.truncated).toBe(true);
    expect(capped.stdout.length).toBeLessThanOrEqual(20);
  });

  it('transpiles and runs TypeScript with sucrase', async () => {
    const res = await runCode({
      language: 'typescript',
      code: 'const msg: string = "Hola TS"; console.log(msg);',
    });
    expect(res.ok).toBe(true);
    expect(res.stdout).toBe('Hola TS');
  });

  it('runs SQL queries with sql.js against default tables', async () => {
    const res = await runCode({
      language: 'sql',
      code: 'SELECT nombre FROM estudiantes WHERE puntos = 100;',
      tests: [{ id: 's1', description: 'Incluye Sofía', expectedStdout: 'Sofía' }],
    });
    expect(res.ok).toBe(true);
    expect(res.stdout).toContain('Sofía');
  });

  it('runs HTML/CSS sandbox and validates DOM selectors', async () => {
    const res = await runCode({
      language: 'html',
      code: '<main><h1 class="titulo">Hola Web</h1></main>',
      tests: [
        {
          id: 'h1',
          description: 'Existe h1.titulo con Hola Web',
          domSelector: 'h1.titulo',
          expectedStdout: 'Hola Web',
        },
      ],
    });
    expect(res.ok).toBe(true);
    expect(res.htmlPreview).toContain('Hola Web');
  });

  it('keeps RemoteRunner disabled by default for compiled languages', async () => {
    const res = await runCode({
      language: 'rust',
      code: 'fn main() {}',
    });
    expect(res.ok).toBe(false);
    expect(res.friendlyError).toContain('desactivada');
  });

  it('translates common Python, JS, and SQL errors into friendly Spanish', () => {
    expect(translateRuntimeError("NameError: name 'edad' is not defined")).toContain('`edad`');
    expect(translateRuntimeError('IndentationError: unexpected indent')).toContain('sangría');
    expect(translateRuntimeError('ReferenceError: total is not defined')).toContain('`total`');
    expect(translateRuntimeError('SQLITE_ERROR: no such table: alumnos')).toContain('`alumnos`');
    expect(translateRuntimeError('Execution timed out')).toContain('4 segundos');
  });
});
