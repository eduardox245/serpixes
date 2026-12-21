const path = require('path');
const fs = require('fs');
const { rcedit } = require('rcedit');

/**
 * Guarantees the multi-res Byte icon and Serpixes version metadata are embedded
 * directly inside Serpixes.exe even when winCodeSign is skipped on Windows.
 */
exports.default = async function afterPack(context) {
  if (context.electronPlatformName !== 'win32') return;

  const exePath = path.join(context.appOutDir, 'Serpixes.exe');
  const iconPath = path.resolve(context.packager.projectDir, 'build', 'icon.ico');

  if (!fs.existsSync(exePath) || !fs.existsSync(iconPath)) {
    console.warn('[afterPack] Missing exe or icon:', { exePath, iconPath });
    return;
  }

  await rcedit(exePath, {
    icon: iconPath,
    'file-version': '1.0.0.0',
    'product-version': '1.0.0.0',
    'version-string': {
      CompanyName: 'Serpixes',
      FileDescription: 'Serpixes — Aprende a programar paso a paso',
      ProductName: 'Serpixes',
      LegalCopyright: 'Copyright © 2026 Serpixes',
      OriginalFilename: 'Serpixes.exe',
      InternalName: 'Serpixes',
    },
  });

  console.log('[afterPack] Embedded build/icon.ico and Serpixes metadata into Serpixes.exe');

  // Prune Chromium locales to es, es-419, and en-US to reduce installer & disk size
  const localesDir = path.join(context.appOutDir, 'locales');
  const keepLocales = new Set(['es.pak', 'es-419.pak', 'en-US.pak']);
  if (fs.existsSync(localesDir)) {
    let removed = 0;
    for (const file of fs.readdirSync(localesDir)) {
      if (!keepLocales.has(file)) {
        fs.rmSync(path.join(localesDir, file), { force: true });
        removed++;
      }
    }
    console.log(`[afterPack] Pruned ${removed} unused Chromium locale files (kept es, es-419, en-US)`);
  }
};
