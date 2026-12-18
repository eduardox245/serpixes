import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const srcDir = path.join(root, 'node_modules', 'pyodide');
const dstDir = path.join(root, 'public', 'pyodide');

const CORE_FILES = [
  'pyodide.js',
  'pyodide.asm.mjs',
  'pyodide.asm.wasm',
  'python_stdlib.zip',
  'pyodide-lock.json',
];

if (!fs.existsSync(srcDir)) {
  console.warn('[sync-pyodide] node_modules/pyodide no encontrado; omitiendo copia local.');
  process.exit(0);
}

fs.mkdirSync(dstDir, { recursive: true });

let totalBytes = 0;
for (const file of CORE_FILES) {
  const from = path.join(srcDir, file);
  const to = path.join(dstDir, file);
  if (!fs.existsSync(from)) {
    throw new Error(`[sync-pyodide] Falta archivo requerido de Pyodide: ${file}`);
  }
  const srcStat = fs.statSync(from);
  const needsCopy =
    !fs.existsSync(to) || fs.statSync(to).size !== srcStat.size;
  if (needsCopy) {
    fs.copyFileSync(from, to);
  }
  totalBytes += srcStat.size;
}

const mb = (totalBytes / (1024 * 1024)).toFixed(2);
console.log(`[sync-pyodide] Pyodide local listo en public/pyodide (${CORE_FILES.length} archivos, ${mb} MB).`);
