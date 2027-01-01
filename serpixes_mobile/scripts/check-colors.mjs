import fs from 'node:fs';
import path from 'node:path';

/**
 * Verifica que no existan colores hexadecimales sueltos fuera de `src/shared/theme/tokens.ts`.
 * Excepciones permitidas (arte puro SVG): ByteWidget.tsx y AchievementBadge.tsx (< 60 hex en total).
 *
 * Uso (desde serpixes_mobile):  node scripts/check-colors.mjs
 */
const SRC_DIR = path.join(process.cwd(), 'src');
const TOKENS_FILE = path.normalize(path.join(SRC_DIR, 'shared', 'theme', 'tokens.ts'));
const ART_ALLOWLIST = new Set([
  path.normalize(path.join(SRC_DIR, 'shared', 'components', 'ByteWidget.tsx')),
  path.normalize(path.join(SRC_DIR, 'features', 'achievements', 'AchievementBadge.tsx')),
]);
const MAX_ART_HEXES = 60;
const HEX_RE = /#[0-9a-fA-F]{3,8}\b/g;

const violations = [];
const artHexes = new Set();

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'generated') walk(full);
      continue;
    }
    if (!/\.(ts|tsx)$/.test(entry.name)) continue;
    const norm = path.normalize(full);
    if (norm === TOKENS_FILE) continue;

    const content = fs.readFileSync(full, 'utf8');
    const lines = content.split(/\r?\n/);

    lines.forEach((line, idx) => {
      // Ignorar líneas puras de comentario
      if (/^\s*(\/\/|\*|\/\*)/.test(line)) return;
      const matches = line.match(HEX_RE);
      if (!matches) return;

      if (ART_ALLOWLIST.has(norm)) {
        matches.forEach((m) => artHexes.add(m.toUpperCase()));
      } else {
        violations.push({
          file: path.relative(process.cwd(), full).replace(/\\/g, '/'),
          line: idx + 1,
          hexes: matches,
        });
      }
    });
  }
}

walk(SRC_DIR);

if (violations.length > 0) {
  console.error(`ERROR: Se encontraron ${violations.length} líneas con colores hex fuera de tokens.ts:`);
  violations.slice(0, 30).forEach((v) => {
    console.error(`  - ${v.file}:${v.line} -> ${v.hexes.join(', ')}`);
  });
  if (violations.length > 30) console.error(`  ... y ${violations.length - 30} líneas más.`);
  console.error('Usa `palette` (useSelvaTheme) o `UI_COLORS` de src/shared/theme/tokens.ts.');
  process.exit(1);
}

if (artHexes.size >= MAX_ART_HEXES) {
  console.error(
    `ERROR: Los archivos de arte acumulan ${artHexes.size} hex distintos (máximo permitido: < ${MAX_ART_HEXES}).`
  );
  process.exit(1);
}

console.log(
  `OK: 0 colores hex en UI fuera de tokens.ts | ${artHexes.size} hex distintos en arte puro (< ${MAX_ART_HEXES}).`
);
