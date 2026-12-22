# Procedencia y Origen de Recursos Gráficos y Sonoros — Serpixes

Este documento registra el origen de los recursos gráficos, tipográficos y sonoros incluidos en el repositorio de Serpixes, distinguiendo qué se generó programáticamente dentro del proyecto, qué proviene de bibliotecas con licencia abierta y qué detalles debes completar manualmente para tu archivo de publicación.

---

## 1. Inventario de recursos

| Recurso / Ruta | Tipo | Licencia | Cómo se creó | Herramienta y fecha |
| :--- | :--- | :--- | :--- | :--- |
| `public/scenes/bovedas/bovedas-{day,night}.webp`<br>`public/scenes/dunas/dunas-{day,night}.webp`<br>`public/scenes/el-nido/{arroyo,nido}-{day,night}.webp`<br>`public/scenes/puertos/puertos-{day,night}.webp`<br>`public/scenes/selva/{selva,templo}-{day,night}.webp`<br>`public/scenes/villa/villa-{day,night}.webp`<br>*(16 fondos WebP)* | Ilustraciones de fondo (Mundo de Byte) | Propio / Generado para Serpixes | Ilustraciones generadas para las 6 regiones de Serpixes (día y noche) siguiendo `docs/estilo-ilustracion.md` | **[POR COMPLETAR POR EL AUTOR: herramienta de generación de imágenes, versión/plan, fecha exacta y prompts usados]** |
| `public/assets/byte/sheets/*.png` (`celebrate`, `greeting`, `happy`, `idle`, `sad`, `sleep`, `surprised`, `thinking`) y `sprites.json` | Sprites 2D de la mascota Byte (8 hojas) | Propio (Serpixes) | Generados de forma determinista por script propio (`scripts/generate-byte-sprites.mjs`) a partir de geometría SVG + composición con `sharp` | Node.js + `sharp` (`scripts/generate-byte-sprites.mjs`), repositorio local |
| `public/icons/*.svg`, `public/icons/ios-1024.png`, `public/icons/play-store-512.png`, `public/favicon.*`, `build/icon.ico`, `build/icon.png`, `build/installer*.bmp` | Iconos de marca, favicon y recursos del instalador | Propio (Serpixes) | Generados por script propio (`scripts/generate-brand-icons.mjs`) con diseño original de Byte 3A (sin marcas ni logos de terceros) | Node.js + `sharp` (`scripts/generate-brand-icons.mjs`), repositorio local |
| `src/features/learning-path/CourseCoverArt.tsx` | Portadas de cuaderno y emblemas SVG de cursos | Propio (Serpixes) | SVG escritos a mano en estilo Cerámica Botánica (un emblema geométrico único por curso, prohibidos logos oficiales de terceros) | Código fuente propio en TypeScript/SVG, repositorio local |
| `src/features/achievements/AchievementBadge.tsx` | Insignias vectoriales de logros | Propio (Serpixes) | SVG escritos a mano por insignia | Código fuente propio en TypeScript/SVG, repositorio local |
| `src/shared/components/CeramicAssets.tsx` | Piezas decorativas cerámicas del camino | Propio (Serpixes) | SVG escritos a mano | Código fuente propio en TypeScript/SVG, repositorio local |
| `lucide-react` (`^0.475.0`) | Iconos de interfaz (UI) | ISC License | Paquete npm oficial; aviso completo incluido en `public/LICENSES.txt` | npm (`lucide-react`), ver `package.json` |
| `@fontsource-variable/bricolage-grotesque`<br>`@fontsource-variable/figtree`<br>`@fontsource-variable/jetbrains-mono` | Tipografías locales (`.woff2`) | SIL Open Font License 1.1 (`OFL-1.1`) | Paquetes npm oficiales empaquetados offline; texto OFL-1.1 incluido en `public/LICENSES.txt` | npm (`@fontsource-variable/*`), ver `package.json` |
| `src/shared/audio/soundEngine.ts` | Efectos de sonido de interfaz y de Byte | Propio (Web Audio API) | Síntesis procedural en tiempo real con osciladores y envolventes Web Audio API; **cero archivos MP3/WAV de terceros** | Código fuente propio en TypeScript, repositorio local |
| `public/pyodide/*` (`pyodide.js`, `pyodide.asm.wasm`, `python_stdlib.zip`) | Runtime Python offline (WASM) | MPL-2.0 (Pyodide) + PSF-2.0 (Python stdlib) | Copiado localmente desde el paquete `pyodide` vía `scripts/sync-pyodide.mjs` | npm (`pyodide`), ver `public/LICENSES.txt` |
| `public/sql-wasm.wasm` | Runtime SQLite offline (WASM) | MIT (`sql.js`) + Dominio público (SQLite) | Copiado localmente desde el paquete `sql.js` | npm (`sql.js`), ver `public/LICENSES.txt` |

---

## 2. Campos pendientes de rellenar por el autor antes de publicar en tiendas

- [ ] **Escenas en `public/scenes/**/*.webp`**: anotar en la fila correspondiente qué herramienta de generación de imágenes se usó, si el plan/licencia otorga derechos de uso comercial, la fecha aproximada y guardar los prompts o comprobantes en tu carpeta privada fuera del repositorio.
- [ ] **Revisión de marca**: confirmar que ninguna portada o icono nuevo en futuros lotes usa logos o mascotas registradas de terceros (regla vigente en `docs/plan-cursos.md`).
