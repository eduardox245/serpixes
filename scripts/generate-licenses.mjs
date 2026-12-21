#!/usr/bin/env node
/**
 * Generates:
 *  - public/LICENSES.txt (packaged in dist/, Windows installer, and Android APK)
 *  - src/core/licenses/openSourceLicenses.generated.ts (lazy-loaded by Profile UI)
 *
 * Reads dependencies directly from package.json & node_modules, and appends
 * explicit notices for bundled fonts, WebAssembly runtimes, icons, sounds,
 * sprites, and illustrations.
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
  'OFL.txt',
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
  const isFont = name.startsWith('@fontsource');

  entries.push({
    name,
    version: meta.version || '0.0.0',
    category: isFont ? 'tipografia' : 'codigo',
    license,
    url,
    copyright,
    licenseText: rawText || `Licencia declarada en package.json: ${license}.`,
  });
}

// Explicit notices for bundled runtimes & visual/audio assets
const ASSET_NOTICES = [
  {
    name: 'Python Standard Library (python_stdlib.zip en Pyodide)',
    version: '3.x',
    category: 'codigo',
    license: 'PSF-2.0',
    url: 'https://docs.python.org/3/license.html',
    copyright: 'Copyright © Python Software Foundation',
    licenseText:
      'Empaquetada localmente en public/pyodide/python_stdlib.zip como parte de Pyodide bajo la licencia Python Software Foundation License Version 2 (PSF-2.0).',
  },
  {
    name: 'SQLite (motor embebido en sql-wasm.wasm)',
    version: '3.x',
    category: 'codigo',
    license: 'Public Domain',
    url: 'https://www.sqlite.org/copyright.html',
    copyright: 'SQLite — Dominio público',
    licenseText:
      'El motor SQLite compilado a WebAssembly en public/sql-wasm.wasm (vía sql.js) está dedicado al dominio público por sus autores.',
  },
  {
    name: 'Iconos de marca, portadas cerámicas e insignias (Serpixes)',
    version: '1.0.0',
    category: 'asset',
    license: 'Propio (Serpixes)',
    url: '',
    copyright: 'Copyright © 2026 Serpixes',
    licenseText:
      'Iconos de aplicación (public/icons/*, public/favicon.*), portadas vectoriales de cursos (CourseCoverArt.tsx), insignias (AchievementBadge.tsx) y piezas cerámicas (CeramicAssets.tsx) diseñados originalmente para Serpixes. No utilizan logos ni mascotas registradas de terceros.',
  },
  {
    name: 'Sprites 2D de la mascota Byte (public/assets/byte/sheets/*)',
    version: '1.0.0',
    category: 'asset',
    license: 'Propio (Serpixes)',
    url: '',
    copyright: 'Copyright © 2026 Serpixes',
    licenseText:
      'Las 8 hojas de sprites PNG transparentes de Byte (idle, happy, celebrate, greeting, sad, sleep, surprised, thinking) y sprites.json se generan de forma determinista mediante scripts/generate-byte-sprites.mjs como recurso original de Serpixes.',
  },
  {
    name: 'Efectos de sonido y audio (src/shared/audio/soundEngine.ts)',
    version: '1.0.0',
    category: 'asset',
    license: 'Propio (Web Audio API)',
    url: '',
    copyright: 'Copyright © 2026 Serpixes',
    licenseText:
      'Todos los sonidos de interfaz y de Byte se sintetizan localmente en tiempo real mediante la Web Audio API del navegador. No se redistribuyen archivos MP3, WAV ni bibliotecas de audio de terceros.',
  },
  {
    name: 'Ilustraciones de regiones del Mundo de Byte (public/scenes/*)',
    version: '1.0.0',
    category: 'asset',
    license: 'Propio / Generado para Serpixes',
    url: '',
    copyright: 'Serpixes (16 fondos WebP día/noche)',
    licenseText:
      'Las 16 imágenes WebP de fondo en public/scenes/ (bovedas, dunas, el-nido, puertos, selva, villa) fueron creadas específicamente para Serpixes y no proceden de bancos de terceros con atribución obligatoria.',
  },
];

const allEntries = [...entries, ...ASSET_NOTICES];

// 1. Write public/LICENSES.txt
const header = [
  'SERPIXES — AVISOS DE LICENCIAS DE CÓDIGO ABIERTO, TIPOGRAFÍAS Y RECURSOS',
  '========================================================================',
  `Generado automáticamente desde package.json y el inventario de recursos (${allEntries.length} entradas).`,
  'Serpixes incorpora software y tipografías de terceros bajo sus respectivas licencias,',
  'además de recursos visuales y sonoros propios documentados al final de este archivo.',
  '',
].join('\n');

const CATEGORY_LABELS = {
  codigo: 'Código / Biblioteca',
  tipografia: 'Tipografía',
  asset: 'Recurso visual o sonoro',
};

const body = allEntries
  .map((e) => {
    const lines = [
      '--------------------------------------------------------------------------------',
      `Elemento:  ${e.name}@${e.version}`,
      `Categoría: ${CATEGORY_LABELS[e.category] || e.category}`,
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

export type LicenseCategory = 'codigo' | 'tipografia' | 'asset';

export interface OpenSourceLicenseEntry {
  name: string;
  version: string;
  category: LicenseCategory;
  license: string;
  url: string;
  copyright: string;
  licenseText: string;
}

export const OPEN_SOURCE_LICENSES: OpenSourceLicenseEntry[] = ${JSON.stringify(allEntries, null, 2)};
`;

fs.writeFileSync(path.join(outDir, 'openSourceLicenses.generated.ts'), tsContent, 'utf8');

console.log(
  `Generated LICENSES.txt (${(Buffer.byteLength(header + body) / 1024).toFixed(1)} KB) and openSourceLicenses.generated.ts for ${allEntries.length} entries.`
);
