import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../..');

export default defineConfig({
  root: __dirname,
  base: './',
  resolve: {
    alias: {
      '@': path.resolve(repoRoot, 'src'),
    },
  },
  build: {
    outDir: path.resolve(__dirname, '../runner-dist'),
    emptyOutDir: true,
    target: 'es2020',
    sourcemap: false,
  },
});
