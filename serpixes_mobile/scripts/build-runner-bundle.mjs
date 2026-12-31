import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const mobileRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(mobileRoot, '..');
const outDir = path.resolve(mobileRoot, 'runner-dist');
const viteCli = path.resolve(repoRoot, 'node_modules/vite/bin/vite.js');
const viteConfig = path.resolve(mobileRoot, 'runner-bridge/vite.config.ts');

console.log('Compilando runner-bridge con Vite...');
execFileSync(process.execPath, [viteCli, 'build', '--config', viteConfig], {
  cwd: repoRoot,
  stdio: 'inherit',
});

const pyodideSrc = path.resolve(repoRoot, 'public/pyodide');
const pyodideDest = path.resolve(outDir, 'pyodide');
console.log('Copiando Pyodide local...');
fs.cpSync(pyodideSrc, pyodideDest, { recursive: true });

const sqlWasmSrc = path.resolve(repoRoot, 'public/sql-wasm.wasm');
const sqlWasmDest = path.resolve(outDir, 'sql-wasm.wasm');
console.log('Copiando sql-wasm.wasm...');
fs.copyFileSync(sqlWasmSrc, sqlWasmDest);

console.log('Bundle offline de runners listo en:', outDir);
