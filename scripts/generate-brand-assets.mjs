import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const root = process.cwd();
const iconsDir = path.join(root, 'public', 'icons');
const outDir = path.join(root, 'build-resources');

const ensureDir = (dir) => fs.mkdirSync(dir, { recursive: true });

/**
 * Packs multiple PNG buffers (16, 24, 32, 48, 64, 128, 256) into a standard Windows .ico file.
 */
function buildIcoFromPngs(pngEntries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // ICO type
  header.writeUInt16LE(pngEntries.length, 4);

  const dirEntries = [];
  let offset = 6 + pngEntries.length * 16;

  for (const { size, data } of pngEntries) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2); // color palette
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // planes
    entry.writeUInt16LE(32, 6); // bpp
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    dirEntries.push(entry);
    offset += data.length;
  }

  return Buffer.concat([header, ...dirEntries, ...pngEntries.map((e) => e.data)]);
}

/**
 * Encodes an RGB raw buffer into an uncompressed 24-bit Windows BMP (required by NSIS).
 */
function encodeBmp24(rgbBuffer, width, height) {
  const rowStride = Math.ceil((width * 3) / 4) * 4;
  const pixelArraySize = rowStride * height;
  const fileSize = 54 + pixelArraySize;
  const buf = Buffer.alloc(fileSize);

  // BITMAPFILEHEADER (14 bytes)
  buf.write('BM', 0, 'ascii');
  buf.writeUInt32LE(fileSize, 2);
  buf.writeUInt32LE(54, 10);

  // BITMAPINFOHEADER (40 bytes)
  buf.writeUInt32LE(40, 14);
  buf.writeInt32LE(width, 18);
  buf.writeInt32LE(height, 22); // bottom-up
  buf.writeUInt16LE(1, 26); // planes
  buf.writeUInt16LE(24, 28); // bpp
  buf.writeUInt32LE(0, 30); // BI_RGB
  buf.writeUInt32LE(pixelArraySize, 34);

  for (let y = 0; y < height; y++) {
    const srcRow = (height - 1 - y) * width * 3;
    const dstRow = 54 + y * rowStride;
    for (let x = 0; x < width; x++) {
      const r = rgbBuffer[srcRow + x * 3];
      const g = rgbBuffer[srcRow + x * 3 + 1];
      const b = rgbBuffer[srcRow + x * 3 + 2];
      buf[dstRow + x * 3] = b;
      buf[dstRow + x * 3 + 1] = g;
      buf[dstRow + x * 3 + 2] = r;
    }
  }
  return buf;
}

async function generateNsisBmp(width, height, bgHex, iconSvgPath, iconSize, destPath) {
  const iconPng = await sharp(iconSvgPath).resize(iconSize, iconSize).png().toBuffer();
  const rawRgb = await sharp({
    create: { width, height, channels: 3, background: bgHex },
  })
    .composite([{ input: iconPng, gravity: 'centre' }])
    .removeAlpha()
    .raw()
    .toBuffer();

  fs.writeFileSync(destPath, encodeBmp24(rawRgb, width, height));
}

async function generateSplash(bgHex, iconSvgPath, width, height, destPath) {
  const iconSize = Math.round(Math.min(width, height) * 0.28);
  const iconPng = await sharp(iconSvgPath).resize(iconSize, iconSize).png().toBuffer();

  await sharp({
    create: {
      width,
      height,
      channels: 4,
      background: bgHex,
    },
  })
    .composite([{ input: iconPng, gravity: 'centre' }])
    .png()
    .toFile(destPath);
}

async function main() {
  const mainIconSvg = path.join(iconsDir, 'app-icon-dark.svg');
  const smallIconSvg = path.join(iconsDir, 'app-icon-small.svg');
  const fgSvg = path.join(iconsDir, 'android-foreground.svg');
  const bgSvg = path.join(iconsDir, 'android-background.svg');
  const androidMonoSvg = path.join(iconsDir, 'android-monochrome.svg');
  const notifMonoSvg = path.join(iconsDir, 'ic_stat_byte.svg');

  // Keep app-icon-light.svg and public/favicon.svg synced with the redesigned icon
  fs.copyFileSync(mainIconSvg, path.join(iconsDir, 'app-icon-light.svg'));
  fs.copyFileSync(smallIconSvg, path.join(root, 'public', 'favicon.svg'));

  const buildDir = path.join(root, 'build');
  const androidDir = path.join(outDir, 'android');
  const iosDir = path.join(outDir, 'ios');
  const splashDir = path.join(outDir, 'splash');
  ensureDir(buildDir);
  ensureDir(androidDir);
  ensureDir(iosDir);
  ensureDir(splashDir);

  // 1. Android icons (mipmap densities + adaptive foreground/background/monochrome + Play Store 512 + notification)
  const androidSizes = [
    ['mipmap-mdpi', 48],
    ['mipmap-hdpi', 72],
    ['mipmap-xhdpi', 96],
    ['mipmap-xxhdpi', 144],
    ['mipmap-xxxhdpi', 192],
  ];
  for (const [folder, size] of androidSizes) {
    const dir = path.join(androidDir, folder);
    ensureDir(dir);
    await sharp(mainIconSvg).resize(size, size).png().toFile(path.join(dir, 'ic_launcher.png'));
    await sharp(mainIconSvg).resize(size, size).png().toFile(path.join(dir, 'ic_launcher_round.png'));
    await sharp(fgSvg).resize(size, size).png().toFile(path.join(dir, 'ic_launcher_foreground.png'));
    await sharp(bgSvg).resize(size, size).png().toFile(path.join(dir, 'ic_launcher_background.png'));
    await sharp(androidMonoSvg).resize(size, size).png().toFile(path.join(dir, 'ic_launcher_monochrome.png'));
  }
  await sharp(mainIconSvg).resize(512, 512).png().toFile(path.join(androidDir, 'playstore-icon-512.png'));
  await sharp(notifMonoSvg).resize(96, 96).png().toFile(path.join(androidDir, 'ic_stat_byte.png'));

  // 2. iOS AppIcon sizes (including 1024x1024 opaque, no alpha, no rounded corners)
  const iosSizes = [40, 58, 60, 80, 87, 120, 152, 167, 180, 1024];
  for (const size of iosSizes) {
    await sharp(mainIconSvg)
      .resize(size, size)
      .flatten({ background: '#4B5BF0' })
      .removeAlpha()
      .png()
      .toFile(path.join(iosDir, `AppIcon-${size}.png`));
  }

  // 3. Windows multi-resolution .ico (ALL 7 sizes: 16, 24, 32 simplified; 48, 64, 128, 256 detailed)
  const icoSizes = [16, 24, 32, 48, 64, 128, 256];
  const pngEntries = [];
  for (const size of icoSizes) {
    const src = size <= 32 ? smallIconSvg : mainIconSvg;
    const data = await sharp(src).resize(size, size).png({ compressionLevel: 9 }).toBuffer();
    pngEntries.push({ size, data });
  }
  const icoBuffer = buildIcoFromPngs(pngEntries);
  fs.writeFileSync(path.join(buildDir, 'icon.ico'), icoBuffer);
  fs.writeFileSync(path.join(outDir, 'icon.ico'), icoBuffer);
  fs.writeFileSync(path.join(root, 'public', 'favicon.ico'), icoBuffer);
  await sharp(mainIconSvg).resize(512, 512).png().toFile(path.join(outDir, 'icon.png'));
  await sharp(mainIconSvg).resize(512, 512).png().toFile(path.join(outDir, 'icon-light.png'));

  // 4. Splash screens (Palette 3A light #EAF0FF & dark #12152A + universal 2732x2732)
  await generateSplash('#EAF0FF', mainIconSvg, 1080, 1920, path.join(splashDir, 'splash-light-1080x1920.png'));
  await generateSplash('#12152A', mainIconSvg, 1080, 1920, path.join(splashDir, 'splash-dark-1080x1920.png'));
  await generateSplash('#12152A', mainIconSvg, 2732, 2732, path.join(splashDir, 'splash-2732x2732.png'));

  // 5. Branded NSIS installer BMPs (164x314 sidebar, 150x57 header, 24-bit RGB)
  await generateNsisBmp(164, 314, '#12152A', mainIconSvg, 112, path.join(buildDir, 'installerSidebar.bmp'));
  await generateNsisBmp(150, 57, '#4B5BF0', smallIconSvg, 44, path.join(buildDir, 'installerHeader.bmp'));

  console.log('Generated all Byte 3A brand assets (Windows 7-res .ico, NSIS BMPs, Android adaptive+mono, iOS 1024 opaque, favicon, splash).');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
