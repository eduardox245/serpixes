import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const BRANDING_DIR = path.join(ROOT, 'branding');
const BUILD_DIR = path.join(ROOT, 'build');
const ASSETS_DIR = path.join(ROOT, 'assets');
const PUBLIC_DIR = path.join(ROOT, 'public');
const PUBLIC_ICONS_DIR = path.join(PUBLIC_DIR, 'icons');

for (const dir of [BRANDING_DIR, BUILD_DIR, ASSETS_DIR, PUBLIC_ICONS_DIR]) {
  fs.mkdirSync(dir, { recursive: true });
}

// Concepto 3 aprobado: "Sello Cerámica Crema y Coral"
// Vector 100 % fiel a Byte (aprobado para 1024/512) sobre cerámica crema cálida (#FFF8EE)
// con marco doble coral (#FF6B57) y tinta oscura (#1D1A26).
function buildByteVectorGroup({ scale = 1, offsetY = 0, simplified = false } = {}) {
  const details = simplified
    ? ''
    : `
      <ellipse cx="404" cy="456" rx="28" ry="16" fill="#FF7B94" opacity="0.28"/>
      <ellipse cx="654" cy="456" rx="28" ry="16" fill="#FF7B94" opacity="0.28"/>
      <path d="M430 270 Q536 238 632 278" stroke="#6EF2C2" stroke-width="20" stroke-linecap="round" fill="none" opacity="0.75"/>
      <g stroke="#38DAA0" stroke-width="26" stroke-linecap="round">
        <line x1="766" y1="264" x2="812" y2="210"/>
        <line x1="794" y1="322" x2="856" y2="300"/>
      </g>
    `;

  return `<g transform="translate(512, ${(545 + offsetY).toFixed(1)}) scale(${scale}) translate(-512, -545)">
    <ellipse cx="500" cy="872" rx="240" ry="38" fill="#1D1A26" opacity="0.16"/>
    <!-- Left curled tail -->
    <path d="M432 848 C275 862 178 784 202 694 C224 612 346 616 408 672 C448 708 446 806 432 848 Z"
      fill="#32D49B" stroke="#1D1A26" stroke-width="26" stroke-linejoin="round"/>
    <path d="M262 734 C290 694 352 694 382 726" stroke="#1FA679" stroke-width="22" stroke-linecap="round" fill="none"/>
    <!-- Main S-curve turquoise body -->
    <path d="M430 510 C406 608 286 656 268 750 C252 840 364 888 510 888 C656 888 746 822 738 718 C730 622 648 582 632 504 Z"
      fill="#38DAA0" stroke="#1D1A26" stroke-width="26" stroke-linejoin="round"/>
    <path d="M294 750 C294 814 374 854 470 858 C390 830 350 782 358 726 C366 678 414 646 454 614 C366 646 294 686 294 750 Z"
      fill="#22B583" opacity="0.55"/>
    <!-- Cream belly -->
    <path d="M526 526 C510 622 462 704 446 784 C438 832 494 864 574 856 C662 848 702 784 694 704 C686 632 630 574 614 518 Z"
      fill="#FFF3D4"/>
    <path d="M526 526 C510 622 462 704 446 784 C438 832 494 864 574 856 C662 848 702 784 694 704 C686 632 630 574 614 518"
      stroke="#1D1A26" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <!-- Head -->
    <path d="M332 392 C332 256 444 198 558 214 C670 230 734 320 726 424 C718 520 630 568 518 560 C398 552 332 496 332 392 Z"
      fill="#38DAA0" stroke="#1D1A26" stroke-width="26" stroke-linejoin="round"/>
    <!-- Eyes -->
    <g transform="translate(460, 404)">
      <ellipse cx="0" cy="0" rx="44" ry="56" fill="#1D1A26"/>
      <ellipse cx="-14" cy="-18" rx="16" ry="20" fill="#FFFFFF"/>
      <circle cx="13" cy="17" r="7.5" fill="#FFFFFF"/>
    </g>
    <g transform="translate(612, 404)">
      <ellipse cx="0" cy="0" rx="44" ry="56" fill="#1D1A26"/>
      <ellipse cx="-14" cy="-18" rx="16" ry="20" fill="#FFFFFF"/>
      <circle cx="13" cy="17" r="7.5" fill="#FFFFFF"/>
    </g>
    <!-- Smile -->
    <path d="M510 468 Q544 498 578 466" stroke="#1D1A26" stroke-width="19" stroke-linecap="round" fill="none"/>
    <!-- Iconic Purple Beanie with Orange Patch -->
    <g transform="translate(496, 260) rotate(-14) translate(-496, -260)">
      <path d="M294 274 C294 138 408 74 536 90 C648 106 704 186 704 274 Z"
        fill="#7B5CE6" stroke="#1D1A26" stroke-width="26" stroke-linejoin="round"/>
      <path d="M384 146 Q496 106 600 146" stroke="#9A80F5" stroke-width="20" stroke-linecap="round" fill="none" opacity="0.72"/>
      <path d="M270 258 C384 210 608 210 720 258 C736 290 720 330 688 330 C576 290 416 290 304 330 C272 330 256 290 270 258 Z"
        fill="#6645CC" stroke="#1D1A26" stroke-width="26" stroke-linejoin="round"/>
      <rect x="528" y="238" width="74" height="48" rx="12" fill="#FF9B30" stroke="#1D1A26" stroke-width="16"/>
    </g>
    ${details}
  </g>`;
}

function buildCeramicSealSvg({
  includeBackground = true,
  roundedMask = false,
  byteScale = 0.84,
  byteOffsetY = 14,
  simplified = false,
} = {}) {
  const clipOpen = roundedMask
    ? `<defs><clipPath id="r"><rect x="0" y="0" width="1024" height="1024" rx="224"/></clipPath></defs><g clip-path="url(#r)">`
    : '<g>';

  const bg = includeBackground
    ? `
      <rect x="0" y="0" width="1024" height="1024" fill="#FFF8EE"/>
      <!-- Subtle warm ceramic corner halo -->
      <circle cx="512" cy="512" r="415" fill="#FF6B57" opacity="0.10"/>
      <!-- Coral ceramic seal double ring -->
      <rect x="44" y="44" width="936" height="936" rx="192" fill="none" stroke="#FF6B57" stroke-width="34"/>
      <rect x="82" y="82" width="860" height="860" rx="160" fill="none" stroke="#1D1A26" stroke-width="16" stroke-dasharray="${simplified ? 'none' : '32 18'}" opacity="0.22"/>
    `
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024" fill="none">
  ${clipOpen}
    ${bg}
    ${buildByteVectorGroup({ scale: byteScale, offsetY: byteOffsetY, simplified })}
  </g>
</svg>`;
}

function buildMonochromeSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024" fill="none">
  <g transform="translate(512, 530) scale(0.64) translate(-512, -530)">
    <!-- Beanie -->
    <g transform="translate(496, 260) rotate(-14) translate(-496, -260)">
      <path d="M294 274 C294 138 408 74 536 90 C648 106 704 186 704 274 Z" fill="#FFFFFF"/>
      <path d="M270 258 C384 210 608 210 720 258 C736 290 720 330 688 330 C576 290 416 290 304 330 C272 330 256 290 270 258 Z" fill="#FFFFFF"/>
    </g>
    <!-- Head & Body silhouette -->
    <path d="M332 392 C332 256 444 198 558 214 C670 230 734 320 726 424 C718 520 630 568 518 560 C398 552 332 496 332 392 Z" fill="#FFFFFF"/>
    <path d="M430 520 C406 616 286 656 268 750 C252 840 364 888 510 888 C656 888 746 822 738 718 C730 622 648 582 632 512 Z" fill="#FFFFFF"/>
    <path d="M432 848 C275 862 178 784 202 694 C224 612 346 616 408 672 C448 708 446 806 432 848 Z" fill="#FFFFFF"/>
    <!-- Cutout eyes & smile -->
    <ellipse cx="460" cy="404" rx="40" ry="52" fill="#000000"/>
    <ellipse cx="612" cy="404" rx="40" ry="52" fill="#000000"/>
    <path d="M510 468 Q544 498 578 466" stroke="#000000" stroke-width="20" stroke-linecap="round" fill="none"/>
  </g>
</svg>`;
}

/** Packs PNG buffers (16..256) into a valid multi-resolution Windows .ico file */
function packIcoFromPngs(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(entries.length, 4);

  const dirEntries = [];
  let offset = 6 + entries.length * 16;

  for (const { size, buffer } of entries) {
    const dir = Buffer.alloc(16);
    dir.writeUInt8(size >= 256 ? 0 : size, 0);
    dir.writeUInt8(size >= 256 ? 0 : size, 1);
    dir.writeUInt8(0, 2);
    dir.writeUInt8(0, 3);
    dir.writeUInt16LE(1, 4);
    dir.writeUInt16LE(32, 6);
    dir.writeUInt32LE(buffer.length, 8);
    dir.writeUInt32LE(offset, 12);
    dirEntries.push(dir);
    offset += buffer.length;
  }

  return Buffer.concat([header, ...dirEntries, ...entries.map((e) => e.buffer)]);
}

/** Writes an uncompressed 24-bit BMP file (required by NSIS installerSidebar/installerHeader) */
function encodeBmp24(rawRgb, width, height) {
  const rowSize = Math.ceil((width * 3) / 4) * 4;
  const pixelArraySize = rowSize * height;
  const fileSize = 54 + pixelArraySize;
  const buf = Buffer.alloc(fileSize);

  buf.write('BM', 0, 2, 'ascii');
  buf.writeUInt32LE(fileSize, 2);
  buf.writeUInt32LE(54, 10);
  buf.writeUInt32LE(40, 14);
  buf.writeInt32LE(width, 18);
  buf.writeInt32LE(height, 22);
  buf.writeUInt16LE(1, 26);
  buf.writeUInt16LE(24, 28);
  buf.writeUInt32LE(pixelArraySize, 34);
  buf.writeInt32LE(2835, 38);
  buf.writeInt32LE(2835, 42);

  for (let y = 0; y < height; y++) {
    const srcRow = height - 1 - y;
    const dstOffset = 54 + y * rowSize;
    for (let x = 0; x < width; x++) {
      const si = (srcRow * width + x) * 3;
      const di = dstOffset + x * 3;
      buf[di] = rawRgb[si + 2];     // B
      buf[di + 1] = rawRgb[si + 1]; // G
      buf[di + 2] = rawRgb[si];     // R
    }
  }
  return buf;
}

async function generateIcons() {
  const masterOpaqueSvg = buildCeramicSealSvg({ includeBackground: true, roundedMask: false, byteScale: 0.84, byteOffsetY: 14 });
  const masterRoundedSvg = buildCeramicSealSvg({ includeBackground: true, roundedMask: true, byteScale: 0.84, byteOffsetY: 14 });
  const smallSimplifiedSvg = buildCeramicSealSvg({ includeBackground: true, roundedMask: true, byteScale: 0.96, byteOffsetY: 22, simplified: true });
  const androidFgSvg = buildCeramicSealSvg({ includeBackground: false, roundedMask: false, byteScale: 0.62, byteOffsetY: 16 });
  const androidBgSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024"><rect width="1024" height="1024" fill="#FFF8EE"/><circle cx="512" cy="512" r="420" fill="#FF6B57" opacity="0.12"/><circle cx="512" cy="512" r="370" fill="none" stroke="#FF6B57" stroke-width="26" opacity="0.35"/></svg>`;
  const monoSvg = buildMonochromeSvg();

  // Save layered master originals in /branding/
  fs.writeFileSync(path.join(BRANDING_DIR, 'icon-master-1024.svg'), masterOpaqueSvg);
  fs.writeFileSync(path.join(BRANDING_DIR, 'icon-rounded-1024.svg'), masterRoundedSvg);
  fs.writeFileSync(path.join(BRANDING_DIR, 'icon-foreground-1024.svg'), androidFgSvg);
  fs.writeFileSync(path.join(BRANDING_DIR, 'icon-background-1024.svg'), androidBgSvg);
  fs.writeFileSync(path.join(BRANDING_DIR, 'icon-monochrome-1024.svg'), monoSvg);

  // Save SVGs for web/favicon/android
  fs.writeFileSync(path.join(PUBLIC_ICONS_DIR, 'app-icon.svg'), masterRoundedSvg);
  fs.writeFileSync(path.join(PUBLIC_ICONS_DIR, 'app-icon-small.svg'), smallSimplifiedSvg);
  fs.writeFileSync(path.join(PUBLIC_ICONS_DIR, 'app-icon-dark.svg'), masterRoundedSvg);
  fs.writeFileSync(path.join(PUBLIC_ICONS_DIR, 'app-icon-light.svg'), masterRoundedSvg);
  fs.writeFileSync(path.join(PUBLIC_DIR, 'favicon.svg'), masterRoundedSvg);
  fs.writeFileSync(path.join(PUBLIC_ICONS_DIR, 'android-foreground.svg'), androidFgSvg);
  fs.writeFileSync(path.join(PUBLIC_ICONS_DIR, 'android-background.svg'), androidBgSvg);
  fs.writeFileSync(path.join(PUBLIC_ICONS_DIR, 'android-monochrome.svg'), monoSvg);
  fs.writeFileSync(path.join(PUBLIC_ICONS_DIR, 'ic_stat_byte.svg'), monoSvg);

  // Master opaque PNG 1024x1024 (iOS + branding)
  const iosPng = await sharp(Buffer.from(masterOpaqueSvg))
    .resize(1024, 1024)
    .flatten({ background: '#FFF8EE' })
    .png({ compressionLevel: 9 })
    .toBuffer();
  fs.writeFileSync(path.join(BRANDING_DIR, 'icon-master-1024.png'), iosPng);
  fs.writeFileSync(path.join(ASSETS_DIR, 'icon-only.png'), iosPng);
  fs.writeFileSync(path.join(PUBLIC_ICONS_DIR, 'ios-1024.png'), iosPng);
  fs.writeFileSync(path.join(BUILD_DIR, 'icon.png'), iosPng);

  // Play Store 512x512 & Apple Touch Icon 180x180
  await sharp(iosPng).resize(512, 512).png({ compressionLevel: 9 }).toFile(path.join(PUBLIC_ICONS_DIR, 'play-store-512.png'));
  await sharp(iosPng).resize(180, 180).png({ compressionLevel: 9 }).toFile(path.join(PUBLIC_DIR, 'apple-touch-icon.png'));

  // PWA Manifest icons (PNG + WebP)
  for (const sz of [48, 72, 96, 128, 192, 256, 512]) {
    await sharp(iosPng).resize(sz, sz).webp({ quality: 92 }).toFile(path.join(PUBLIC_ICONS_DIR, `icon-${sz}.webp`));
    if (sz === 192 || sz === 512) {
      await sharp(iosPng).resize(sz, sz).png({ compressionLevel: 9 }).toFile(path.join(PUBLIC_ICONS_DIR, `icon-${sz}.png`));
    }
  }

  // Android Adaptive Foreground, Background, Monochrome + Splash Light/Dark
  await sharp(Buffer.from(androidFgSvg)).resize(1024, 1024).png({ compressionLevel: 9 }).toFile(path.join(ASSETS_DIR, 'icon-foreground.png'));
  await sharp(Buffer.from(androidBgSvg)).resize(1024, 1024).flatten({ background: '#FFF8EE' }).png({ compressionLevel: 9 }).toFile(path.join(ASSETS_DIR, 'icon-background.png'));
  await sharp(Buffer.from(monoSvg)).resize(1024, 1024).png({ compressionLevel: 9 }).toFile(path.join(ASSETS_DIR, 'icon-monochrome.png'));

  const splashSealBuf = await sharp(Buffer.from(masterRoundedSvg)).resize(620, 620).png().toBuffer();
  for (const [name, bg] of [['splash.png', '#FFF8EE'], ['splash-dark.png', '#171522']]) {
    await sharp({ create: { width: 2732, height: 2732, channels: 4, background: bg } })
      .composite([{ input: splashSealBuf, gravity: 'center' }])
      .flatten({ background: bg })
      .png({ compressionLevel: 9 })
      .toFile(path.join(ASSETS_DIR, name));
  }

  // Windows Multi-Resolution .ico (16, 24 simplified; 32..256 full)
  const roundedPngFull = await sharp(Buffer.from(masterRoundedSvg)).resize(1024, 1024).png().toBuffer();
  const roundedPngSmall = await sharp(Buffer.from(smallSimplifiedSvg)).resize(256, 256).png().toBuffer();
  const icoEntries = [];
  for (const s of [16, 24, 32, 48, 64, 128, 256]) {
    const src = s <= 24 ? roundedPngSmall : roundedPngFull;
    const buf = await sharp(src).resize(s, s).png({ compressionLevel: 9 }).toBuffer();
    icoEntries.push({ size: s, buffer: buf });
  }
  const icoBuffer = packIcoFromPngs(icoEntries);
  fs.writeFileSync(path.join(BUILD_DIR, 'icon.ico'), icoBuffer);
  fs.writeFileSync(path.join(PUBLIC_DIR, 'favicon.ico'), icoBuffer);

  // NSIS installerSidebar.bmp (164x314) & installerHeader.bmp (150x57)
  const sidebarSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="164" height="314" viewBox="0 0 164 314">
    <rect width="164" height="314" fill="#FFF8EE"/>
    <rect x="0" y="0" width="164" height="8" fill="#FF6B57"/>
    <rect x="0" y="306" width="164" height="8" fill="#1D1A26"/>
    <circle cx="82" cy="118" r="56" fill="#FF6B57" opacity="0.14"/>
    <text x="82" y="216" text-anchor="middle" fill="#1D1A26" font-family="Segoe UI,sans-serif" font-size="22" font-weight="900">Serpixes</text>
    <text x="82" y="238" text-anchor="middle" fill="#635B70" font-family="Segoe UI,sans-serif" font-size="11" font-weight="700">Aprende a programar</text>
    <text x="82" y="254" text-anchor="middle" fill="#635B70" font-family="Segoe UI,sans-serif" font-size="11" font-weight="700">paso a paso</text>
  </svg>`;
  const sidebarIcon = await sharp(roundedPngFull).resize(92, 92).png().toBuffer();
  const sidebarRaw = await sharp(Buffer.from(sidebarSvg))
    .composite([{ input: sidebarIcon, left: 36, top: 72 }])
    .flatten({ background: '#FFF8EE' })
    .removeAlpha()
    .raw()
    .toBuffer();
  fs.writeFileSync(path.join(BUILD_DIR, 'installerSidebar.bmp'), encodeBmp24(sidebarRaw, 164, 314));

  const headerSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="57" viewBox="0 0 150 57">
    <rect width="150" height="57" fill="#FFF8EE"/>
    <rect x="0" y="54" width="150" height="3" fill="#FF6B57"/>
    <text x="58" y="34" fill="#1D1A26" font-family="Segoe UI,sans-serif" font-size="16" font-weight="900">Serpixes</text>
  </svg>`;
  const headerIcon = await sharp(roundedPngFull).resize(38, 38).png().toBuffer();
  const headerRaw = await sharp(Buffer.from(headerSvg))
    .composite([{ input: headerIcon, left: 10, top: 9 }])
    .flatten({ background: '#FFF8EE' })
    .removeAlpha()
    .raw()
    .toBuffer();
  fs.writeFileSync(path.join(BUILD_DIR, 'installerHeader.bmp'), encodeBmp24(headerRaw, 150, 57));

  console.log('✓ Concepto 3 (Sello Cerámica Crema y Coral) generado en todas las plataformas.');
}

generateIcons().catch((err) => {
  console.error(err);
  process.exit(1);
});
