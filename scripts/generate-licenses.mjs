#!/usr/bin/env node
/**
 * Generates:
 *  - public/LICENSES.txt (packaged in dist/, Windows installer, and Android APK)
 *  - src/core/licenses/openSourceLicenses.generated.ts (lazy-loaded by Profile UI)
 *
 * Reads dependencies directly from package.json and node_modules.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const pkgJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));

// All runtime dependencies plus runtime-shipped tools from devDependencies
const EXTRA_SHIPPED_PACKAGES = ['typescript', 'pyodide', 'electron', 'tailwindcss'];

const packageNames = Array.from(
  new Set([
    ...Object.keys(pkgJson.dependencies ?? {}),
    ...EXTRA_SHIPPED_PACKAGES.filter((p) => pkgJson.devDependencies?.[p]),
  ])
).sort((a, b) => a.localeCompare(b));

const LICENSE_FILE_CANDIDATES = [
  'LICENSE',
  'LICENSE.txt',
  'LICENSE.md',
  'LICENSE.MIT',
  'LICENSE-MIT',
  'License.txt',
  'license',
  'license.txt',
  'license.md',
  'COPYING',
  'COPYING.txt',
];

function extractLicenseName(meta) {
  if (!meta) return 'Desconocida';
  if (typeof meta.license === 'string') return meta.license;
  if (meta.license && typeof meta.license.type === 'string') return meta.license.type;
  if (Array.isArray(meta.licenses) && meta.licenses.length > 0) {
    return meta.licenses.map((l) => l.type || l).join(' / ');
  }
  return 'Ver texto de licencia';
}

function extractUrl(meta) {
  if (!meta) return '';
  if (typeof meta.homepage === 'string' && meta.homepage.startsWith('http')) {
    return meta.homepage;
  }
  if (typeof meta.repository === 'string') {
    return meta.repository.replace(/^git\+/, '').replace(/\.git$/, '');
  }
  if (meta.repository && typeof meta.repository.url === 'string') {
    return meta.repository.url
      .replace(/^git\+/, '')
      .replace(/^git:\/\//, 'https://')
      .replace(/\.git$/, '');
  }
  return '';
}

function readLicenseText(pkgDir) {
  for (const candidate of LICENSE_FILE_CANDIDATES) {
    const full = path.join(pkgDir, candidate);
    if (fs.existsSync(full) && fs.statSync(full).isFile()) {
      return fs.readFileSync(full, 'utf8').replace(/\r\n/g, '\n').trim();
    }
  }
  return '';
}

function extractFirstCopyrightLine(text, meta) {
  const match = text.match(/^.*copyright.*$/im);
  if (match) return match[0].trim();
  if (typeof meta?.author === 'string') return meta.author.trim();
  if (meta?.author && typeof meta.author.name === 'string') return meta.author.name.trim();
  return '';
}

const entries = [];

for (const name of packageNames) {
  const pkgDir = path.join(ROOT, 'node_modules', ...name.split('/'));
  const metaPath = path.join(pkgDir, 'package.json');
  if (!fs.existsSync(metaPath)) continue;

  const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
  const license = extractLicenseName(meta);
  const url = extractUrl(meta);
  const rawText = readLicenseText(pkgDir);
  const copyright = extractFirstCopyrightLine(rawText, meta);

  // Truncate extremely long boilerplate texts only in the TS UI file if needed,
  // while keeping full notices in LICENSES.txt.
  entries.push({
    name,
    version: meta.version || '0.0.0',
    license,
    url,
    copyright,
    licenseText: rawText || `Licencia declarada en package.json: ${license}.`,
  });
}

// 1. Write public/LICENSES.txt
const header = [
  'SERPIXES — AVISOS DE LICENCIAS DE CÓDIGO ABIERTO',
  '=================================================',
  `Generado automáticamente desde package.json (${entries.length} paquetes).`,
  'Serpixes incorpora software de terceros bajo sus respectivas licencias de código abierto.',
  '',
].join('\n');

const body = entries
  .map((e) => {
    const lines = [
      '--------------------------------------------------------------------------------',
      `Paquete:   ${e.name}@${e.version}`,
      `Licencia:  ${e.license}`,
    ];
    if (e.url) lines.push(`Sitio web: ${e.url}`);
    lines.push('', e.licenseText, '');
    return lines.join('\n');
  })
  .join('\n');

const publicDir = path.join(ROOT, 'public');
fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(publicDir, 'LICENSES.txt'), `${header}\n${body}`, 'utf8');

// 2. Write src/core/licenses/openSourceLicenses.generated.ts
const outDir = path.join(ROOT, 'src', 'core', 'licenses');
fs.mkdirSync(outDir, { recursive: true });

const tsContent = `// Archivo generado automáticamente por scripts/generate-licenses.mjs
// No editar a mano; ejecutar: npm run licenses:generate

export interface OpenSourceLicenseEntry {
  name: string;
  version: string;
  license: string;
  url: string;
  copyright: string;
  licenseText: string;
}

export const OPEN_SOURCE_LICENSES: OpenSourceLicenseEntry[] = ${JSON.stringify(entries, null, 2)};
`;

fs.writeFileSync(path.join(outDir, 'openSourceLicenses.generated.ts'), tsContent, 'utf8');

console.log(
  `Generated LICENSES.txt (${(Buffer.byteLength(header + body) / 1024).toFixed(1)} KB) and openSourceLicenses.generated.ts for ${entries.length} packages.`
);
