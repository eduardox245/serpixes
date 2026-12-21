import { describe, expect, it } from 'vitest';
import { runCode } from './index';
import {
  formatTsDiagnostics,
  MAX_VISIBLE_TS_ERRORS,
  TS_ERROR_TRANSLATORS,
} from './tsErrorTranslator';
import { checkAndTranspileTypeScript } from './tsTypeChecker';

describe('TsCodeRunner & Real TypeScript Compiler', () => {
  it('includes at least 25 translated beginner TypeScript error codes', () => {
    expect(Object.keys(TS_ERROR_TRANSLATORS).length).toBeGreaterThanOrEqual(25);
  });

  it('compiles and executes clean TypeScript with console.log under strict mode', async () => {
    const code = `
interface Producto {
  nombre: string;
  precio: number;
}

function formatear(item: Producto): string {
  return \`\${item.nombre}: S/ \${item.precio.toFixed(2)}\`;
}

const pan: Producto = { nombre: "Pan", precio: 0.4 };
console.log(formatear(pan));
`;
    const res = await runCode({
      language: 'typescript',
      code,
      tests: [
        {
          id: 't1',
          description: 'Imprime el precio formateado',
          expectedStdout: 'Pan: S/ 0.40',
        },
      ],
    });

    expect(res.ok).toBe(true);
    expect(res.stdout).toBe('Pan: S/ 0.40');
    expect(res.stderr).toBe('');
    expect(res.friendlyError).toBeUndefined();
  });

  it('catches TS2322 (type mismatch) and translates it to friendly Spanish', async () => {
    const res = await runCode({
      language: 'typescript',
      code: 'const edad: number = "veinte";\nconsole.log(edad);',
    });

    expect(res.ok).toBe(false);
    expect(res.stderr).toContain('TS2322');
    expect(res.friendlyError).toContain('Línea 1:');
    expect(res.friendlyError).toContain('caja etiquetada');
  });

  it('catches TS2339 (missing property), TS2345 (wrong argument), TS18047 (possibly null), TS7006 (implicit any)', async () => {
    const propCheck = await checkAndTranspileTypeScript(
      'const u = { nombre: "Ana" };\nconsole.log(u.edad);'
    );
    expect(propCheck.ok).toBe(false);
    expect(propCheck.diagnostics.some((d) => d.code === 2339)).toBe(true);
    expect(propCheck.friendlyError).toContain('no existe en el contrato');

    const argCheck = await checkAndTranspileTypeScript(
      'function doble(n: number): number { return n * 2; }\ndoble("5");'
    );
    expect(argCheck.ok).toBe(false);
    expect(argCheck.diagnostics.some((d) => d.code === 2345)).toBe(true);
    expect(argCheck.friendlyError).toContain('puerta de entrada');

    const nullCheck = await checkAndTranspileTypeScript(
      'function largo(texto: string | null): number { return texto.length; }'
    );
    expect(nullCheck.ok).toBe(false);
    expect(nullCheck.diagnostics.some((d) => d.code === 18047)).toBe(true);
    expect(nullCheck.friendlyError).toContain('podría estar vacío (null)');

    const anyCheck = await checkAndTranspileTypeScript(
      'function saludar(nombre) { return nombre; }'
    );
    expect(anyCheck.ok).toBe(false);
    expect(anyCheck.diagnostics.some((d) => d.code === 7006)).toBe(true);
    expect(anyCheck.friendlyError).toContain('no tiene etiqueta de tipo');
  });

  it('sorts diagnostics by line number and shows at most 2 errors at once', async () => {
    const code = `
const a: number = "uno";
const b: string = 2;
const c: boolean = "si";
const d: number = false;
`;
    const check = await checkAndTranspileTypeScript(code);
    expect(check.ok).toBe(false);
    expect(check.diagnostics.length).toBeGreaterThanOrEqual(4);

    const lines = check.friendlyError.split('\n').filter(Boolean);
    expect(lines.length).toBe(MAX_VISIBLE_TS_ERRORS);
    expect(lines[0]).toContain('Línea 2:');
    expect(lines[1]).toContain('Línea 3:');
  });

  it('falls back to a clear generic message with line number and original text for untranslated codes', () => {
    const formatted = formatTsDiagnostics([
      {
        code: 99999,
        line: 7,
        character: 3,
        message: 'Some uncommon compiler diagnostic.',
      },
      {
        code: 2322,
        line: 2,
        character: 1,
        message: "Type 'string' is not assignable to type 'number'.",
      },
    ]);

    const lines = formatted.split('\n');
    expect(lines.length).toBe(2);
    expect(lines[0]).toContain('Línea 2:');
    expect(lines[1]).toBe(
      'Línea 7: Error de tipos (TS99999) — Some uncommon compiler diagnostic.'
    );
  });

  it('explains without blaming the student when using unsupported globals like Map, Date, Promise, or fetch', async () => {
    for (const sample of [
      'const m = new Map();',
      'const hoy = new Date();',
      'const p = Promise.resolve(1);',
      'fetch("https://ejemplo.com");',
    ]) {
      const check = await checkAndTranspileTypeScript(sample);
      expect(check.ok).toBe(false);
      expect(check.friendlyError).toContain('no está disponible en este editor offline');
      expect(check.friendlyError).not.toContain('olvidaste declararlo');
    }
  });
});
