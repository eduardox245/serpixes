import type {
  CodeRunner,
  CodeRunRequest,
  CodeRunResult,
  RunnerStatus,
  RunnerTestOutcome,
} from './types';

function wrapHtmlDocument(code: string, isCssOnly: boolean): string {
  if (isCssOnly) {
    return `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8" /><style>body{font-family:system-ui,sans-serif;padding:16px;margin:0;}${code}</style></head><body><h1>Vista previa</h1><p class="card">Tu estilo CSS aplicado aquí.</p><button>Botón de ejemplo</button></body></html>`;
  }
  if (/<html[\s>]/i.test(code)) {
    return code;
  }
  return `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8" /><style>body{font-family:system-ui,sans-serif;padding:16px;margin:0;color:#0f172a;}</style></head><body>${code}</body></html>`;
}

export class HtmlCssCodeRunner implements CodeRunner {
  readonly id = 'html-css-sandbox';
  readonly languages = ['html', 'css'] as const;

  getStatus(): RunnerStatus {
    return 'ready';
  }

  async run(request: CodeRunRequest): Promise<CodeRunResult> {
    const started = performance.now();
    const htmlPreview = wrapHtmlDocument(request.code, request.language === 'css');

    let testResults: RunnerTestOutcome[] | undefined;

    if (request.tests && request.tests.length > 0) {
      const parser = new DOMParser();
      const doc = parser.parseFromString(htmlPreview, 'text/html');
      const bodyText = (doc.body?.textContent ?? '').trim();

      testResults = request.tests.map((t) => {
        let passed = true;
        let detail: string | undefined;

        if (t.domSelector) {
          const el = doc.querySelector(t.domSelector);
          passed = el !== null;
          if (passed && t.expectedStdout !== undefined) {
            passed = (el?.textContent ?? '').includes(t.expectedStdout);
          }
          if (!passed && !t.hidden) {
            detail = `No se encontró el elemento \`${t.domSelector}\` con el contenido esperado.`;
          }
        } else if (t.expectedStdout !== undefined) {
          passed = bodyText.includes(t.expectedStdout);
          if (!passed && !t.hidden) {
            detail = `Asegúrate de mostrar "${t.expectedStdout}" en tu página.`;
          }
        } else if (t.assertionCode) {
          passed = request.code.includes(t.assertionCode.trim());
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

    const allPassed = testResults ? testResults.every((t) => t.passed) : true;
    return {
      ok: allPassed,
      stdout: 'Vista previa HTML/CSS actualizada.',
      stderr: '',
      durationMs: Math.round(performance.now() - started),
      timedOut: false,
      truncated: false,
      htmlPreview,
      testResults,
    };
  }
}
