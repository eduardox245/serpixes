import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const iconsDir = path.join(root, 'public', 'icons');
const assetsDir = path.join(root, 'assets');
fs.mkdirSync(assetsDir, { recursive: true });

async function renderSquare(svgFile, outFile, size, flattenBg) {
  const input = path.join(iconsDir, svgFile);
  let pipeline = sharp(input, { density: 300 }).resize(size, size);
  if (flattenBg) {
    pipeline = pipeline.flatten({ background: flattenBg });
  }
  await pipeline.png().toFile(path.join(assetsDir, outFile));
}

async function renderSplash(svgFile, outFile, bgHex) {
  const size = 2732;
  const iconSize = 860;
  const iconBuf = await sharp(path.join(iconsDir, svgFile), { density: 300 })
    .resize(iconSize, iconSize)
    .png()
    .toBuffer();

  await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: bgHex,
    },
  })
    .composite([{ input: iconBuf, gravity: 'center' }])
    .flatten({ background: bgHex })
    .png()
    .toFile(path.join(assetsDir, outFile));
}

await renderSquare('app-icon.svg', 'icon-only.png', 1024, '#4B5BF0');
await renderSquare('android-foreground.svg', 'icon-foreground.png', 1024, null);
await renderSquare('android-background.svg', 'icon-background.png', 1024, '#4B5BF0');
await renderSquare('android-monochrome.svg', 'icon-monochrome.png', 1024, null);
await renderSplash('app-icon.svg', 'splash.png', '#E3ECFF');
await renderSplash('app-icon.svg', 'splash-dark.png', '#12152A');

console.log('[prepare-cap-assets] Assets PNG listos en assets/ (iconos 1024px + splash 2732px claro/oscuro).');
