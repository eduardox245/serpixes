import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const child = spawn(process.execPath, [path.join(root, 'scripts', 'launch-electron.cjs')], {
  cwd: root,
  env: { ...process.env, NEONBYTE_SMOKE_TEST: '1' },
  stdio: 'inherit',
});

const timer = setTimeout(() => {
  child.kill();
  console.error('Smoke test timed out');
  process.exit(1);
}, 25000);

child.on('close', (code) => {
  clearTimeout(timer);
  process.exit(code ?? 0);
});
