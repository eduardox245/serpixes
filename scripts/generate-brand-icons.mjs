import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const BUILD_DIR = path.join(ROOT, 'build');
const ASSETS_DIR = path.join(ROOT, 'assets');
const PUBLIC_DIR = path.join(ROOT, 'public');
const PUBLIC_ICONS_DIR = path.join(PUBLIC_DIR, 'icons');

fs.mkdirSync(BUILD_DIR, { recursive: true });
fs.mkdirSync(ASSETS_DIR, { recursive: true });
fs.mkdirSync(PUBLIC_ICONS_DIR, { recursive: true });

// Exact Byte brand icon SVG faithful to the 3rd reference image:
// Deep navy background (#0D182D) with subtle dark blue hills, turquoise Byte with cream belly,
// dark navy clean outline, purple beanie with orange patch, 2 turquoise accent dashes on the right.
// Zero text, zero clutter.
function buildIconSvg({
  includeBackground = true,
  roundedMask = false,
  byteScale = 1,
  byteOffsetY = 0,
} = {}) {
  const clipOpen = roundedMask
    ? `<defs><clipPath id="r"><rect x="0" y="0" width="1024" height="1024" rx="224"/></clipPath></defs><g clip-path="url(#r)">`
    : '<g>';
  const bg = includeBackground
    ? `
      <rect x="0" y="0" width="1024" height="1024" fill="#0D182D"/>
      <!-- Subtle soft night hills matching the brand reference -->
      <ellipse cx="180" cy="170" rx="340" ry="220" fill="#162747" opacity="0.55"/>
      <ellipse cx="890" cy="880" rx="380" ry="260" fill="#162747" opacity="0.65"/>
      <ellipse cx="140" cy="860" rx="290" ry="210" fill="#13223F" opacity="0.7"/>
    `
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024" fill="none">
  ${clipOpen}
    ${bg}
    <g transform="translate(512, ${(545 + byteOffsetY).toFixed(1)}) scale(${byteScale}) translate(-512, -545)">
      <!-- Subtle ground shadow under Byte -->
      <ellipse cx="500" cy="872" rx="250" ry="40" fill="#070E1C" opacity="0.45"/>

      <!-- Left curled tail -->
      <path d="M432 848 C275 862 178 784 202 694 C224 612 346 616 408 672 C448 708 446 806 432 848 Z"
        fill="#32D49B" stroke="#1E274D" stroke-width="24" stroke-linejoin="round"/>
      <path d="M262 734 C290 694 352 694 382 726" stroke="#1FA679" stroke-width="22" stroke-linecap="round" fill="none"/>

      <!-- Main S-curve turquoise body -->
      <path d="M430 510 C406 608 286 656 268 750 C252 840 364 888 510 888 C656 888 746 822 738 718 C730 622 648 582 632 504 Z"
        fill="#38DAA0" stroke="#1E274D" stroke-width="24" stroke-linejoin="round"/>
      <!-- Soft inner turquoise shading -->
      <path d="M294 750 C294 814 374 854 470 858 C390 830 350 782 358 726 C366 678 414 646 454 614 C366 646 294 686 294 750 Z"
        fill="#22B583" opacity="0.55"/>

      <!-- Continuous cream belly -->
      <path d="M526 526 C510 622 462 704 446 784 C438 832 494 864 574 856 C662 848 702 784 694 704 C686 632 630 574 614 518 Z"
        fill="#FFF3D4"/>
      <path d="M526 526 C510 622 462 704 446 784 C438 832 494 864 574 856 C662 848 702 784 694 704 C686 632 630 574 614 518"
        stroke="#1E274D" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" fill="none"/>

      <!-- Rounded adorable head -->
      <path d="M332 392 C332 256 444 198 558 214 C670 230 734 320 726 424 C718 520 630 568 518 560 C398 552 332 496 332 392 Z"
        fill="#38DAA0" stroke="#1E274D" stroke-width="24" stroke-linejoin="round"/>
      <!-- Forehead soft highlight -->
      <path d="M430 270 Q536 238 632 278" stroke="#6EF2C2" stroke-width="20" stroke-linecap="round" fill="none" opacity="0.75"/>

      <!-- Rosy cheeks -->
      <ellipse cx="404" cy="456" rx="28" ry="16" fill="#FF7B94" opacity="0.28"/>
      <ellipse cx="654" cy="456" rx="28" ry="16" fill="#FF7B94" opacity="0.28"/>

      <!-- Big expressive glossy eyes -->
      <g transform="translate(460, 404)">
        <ellipse cx="0" cy="0" rx="42" ry="54" fill="#1A2242"/>
        <ellipse cx="-14" cy="-18" rx="16" ry="19" fill="#FFFFFF"/>
        <circle cx="13" cy="17" r="7.5" fill="#FFFFFF"/>
      </g>
      <g transform="translate(612, 404)">
        <ellipse cx="0" cy="0" rx="42" ry="54" fill="#1A2242"/>
        <ellipse cx="-14" cy="-18" rx="16" ry="19" fill="#FFFFFF"/>
        <circle cx="13" cy="17" r="7.5" fill="#FFFFFF"/>
      </g>

      <!-- Warm gentle smile -->
      <path d="M510 468 Q544 498 578 466" stroke="#1A2242" stroke-width="18" stroke-linecap="round" fill="none"/>

      <!-- Iconic Purple Beanie with Orange Patch -->
      <g transform="translate(496, 260) rotate(-14) translate(-496, -260)">
        <path d="M294 274 C294 138 408 74 536 90 C648 106 704 186 704 274 Z"
          fill="#7B5CE6" stroke="#1E274D" stroke-width="24" stroke-linejoin="round"/>
        <path d="M384 146 Q496 106 600 146" stroke="#9A80F5" stroke-width="20" stroke-linecap="round" fill="none" opacity="0.72"/>
        <path d="M270 258 C384 210 608 210 720 258 C736 290 720 330 688 330 C576 290 416 290 304 330 C272 330 256 290 270 258 Z"
          fill="#6645CC" stroke="#1E274D" stroke-width="24" stroke-linejoin="round"/>
        <rect x="528" y="238" width="74" height="48" rx="12" fill="#FF9B30" stroke="#1E274D" stroke-width="15"/>
      </g>

      <!-- Two clean turquoise accent marks on top-right matching the reference -->
      <g stroke="#38DAA0" stroke-width="26" stroke-linecap="round">
        <line x1="766" y1="264" x2="812" y2="210"/>
        <line x1="794" y1="322" x2="856" y2="300"/>
      </g>
    </g>
  </g>
</svg>`;
}

/** Packs PNG buffers (16..256) into a valid multi-resolution Windows .ico file */
function packIcoFromPngs(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // ICO type
  header.writeUInt16LE(entries.length, 4);

  const dirEntries = [];
  let offset = 6 + entries.length * 16;

  for (const { size, buffer } of entries) {
    const dir = Buffer.alloc(16);
    dir.writeUInt8(size >= 256 ? 0 : size, 0);
    dir.writeUInt8(size >= 256 ? 0 : size, 1);
    dir.writeUInt8(0, 2); // palette
    dir.writeUInt8(0, 3); // reserved
    dir.writeUInt16LE(1, 4); // planes
    dir.writeUInt16LE(32, 6); // bpp
    dir.writeUInt32LE(buffer.length, 8);
    dir.writeUInt32LE(offset, 12);
    dirEntries.push(dir);
    offset += buffer.length;
  }

  return Buffer.concat([header, ...dirEntries, ...entries.map((e) => e.buffer)]);
}

async function generateIcons() {
  // 1. Master opaque 1024x1024 (iOS + Windows base, no rounded corners drawn manually)
  const masterOpaqueSvg = buildIconSvg({ includeBackground: true, roundedMask: false, byteScale: 0.96, byteOffsetY: 8 });
  const masterRoundedSvg = buildIconSvg({ includeBackground: true, roundedMask: true, byteScale: 0.96, byteOffsetY: 8 });
  // Android adaptive foreground (safe zone: Byte centered within inner 66%)
  const androidFgSvg = buildIconSvg({ includeBackground: false, roundedMask: false, byteScale: 0.66, byteOffsetY: 16 });
  const androidBgSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024"><rect width="1024" height="1024" fill="#0D182D"/><ellipse cx="180" cy="170" rx="340" ry="220" fill="#162747" opacity="0.55"/><ellipse cx="890" cy="880" rx="380" ry="260" fill="#162747" opacity="0.65"/></svg>`;

  // Save SVGs for web/sidebar/header/favicon
  fs.writeFileSync(path.join(PUBLIC_ICONS_DIR, 'app-icon.svg'), masterRoundedSvg);
  fs.writeFileSync(path.join(PUBLIC_ICONS_DIR, 'app-icon-small.svg'), masterRoundedSvg);
  fs.writeFileSync(path.join(PUBLIC_ICONS_DIR, 'app-icon-dark.svg'), masterRoundedSvg);
  fs.writeFileSync(path.join(PUBLIC_ICONS_DIR, 'app-icon-light.svg'), masterRoundedSvg);
  fs.writeFileSync(path.join(PUBLIC_DIR, 'favicon.svg'), masterRoundedSvg);
  fs.writeFileSync(path.join(PUBLIC_ICONS_DIR, 'android-foreground.svg'), androidFgSvg);
  fs.writeFileSync(path.join(PUBLIC_ICONS_DIR, 'android-background.svg'), androidBgSvg);

  // 2. iOS 1024x1024 PNG (opaque, no alpha, no manual rounded corners)
  const iosPng = await sharp(Buffer.from(masterOpaqueSvg))
    .resize(1024, 1024)
    .flatten({ background: '#0D182D' })
    .png({ compressionLevel: 9 })
    .toBuffer();
  fs.writeFileSync(path.join(ASSETS_DIR, 'icon-only.png'), iosPng);
  fs.writeFileSync(path.join(PUBLIC_ICONS_DIR, 'ios-1024.png'), iosPng);
  fs.writeFileSync(path.join(BUILD_DIR, 'icon.png'), iosPng);

  // 3. Google Play Store 512x512 PNG
  await sharp(iosPng)
    .resize(512, 512)
    .png({ compressionLevel: 9 })
    .toFile(path.join(PUBLIC_ICONS_DIR, 'play-store-512.png'));

  // 4. Android Adaptive Foreground & Background PNGs (1024x1024)
  await sharp(Buffer.from(androidFgSvg))
    .resize(1024, 1024)
    .png({ compressionLevel: 9 })
    .toFile(path.join(ASSETS_DIR, 'icon-foreground.png'));

  await sharp(Buffer.from(androidBgSvg))
    .resize(1024, 1024)
    .flatten({ background: '#0D182D' })
    .png({ compressionLevel: 9 })
    .toFile(path.join(ASSETS_DIR, 'icon-background.png'));

  // 5. Windows Multi-Resolution .ico (16, 24, 32, 48, 64, 128, 256)
  const icoSizes = [16, 24, 32, 48, 64, 128, 256];
  const roundedPng1024 = await sharp(Buffer.from(masterRoundedSvg))
    .resize(1024, 1024)
    .png({ compressionLevel: 9 })
    .toBuffer();

  const icoEntries = [];
  for (const s of icoSizes) {
    const buf = await sharp(roundedPng1024)
      .resize(s, s)
      .png({ compressionLevel: 9 })
      .toBuffer();
    icoEntries.push({ size: s, buffer: buf });
  }
  const icoBuffer = packIcoFromPngs(icoEntries);
  fs.writeFileSync(path.join(BUILD_DIR, 'icon.ico'), icoBuffer);
  fs.writeFileSync(path.join(PUBLIC_DIR, 'favicon.ico'), icoBuffer);

  console.log('✓ Generated brand icons:');
  console.log('  - build/icon.png (1024x1024) & build/icon.ico (7 sizes)');
  console.log('  - assets/icon-only.png & public/icons/ios-1024.png (1024x1024 opaque)');
  console.log('  - assets/icon-foreground.png & assets/icon-background.png (Android adaptive 1024x1024)');
  console.log('  - public/icons/play-store-512.png (512x512)');
  console.log('  - public/icons/app-icon*.svg & public/favicon.{svg,ico}');
}

generateIcons().catch((err) => {
  console.error(err);
  process.exit(1);
});
