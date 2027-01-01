# Guía de Sonidos Físicos (SFX) y Licencias — Serpixes

Objetivo: reemplazar los 4 tonos senoidales actuales (`assets/audio/sfx-*.wav`) por sonidos **físicos y cálidos** (`0.2–0.6 s`, sin voz ni música comercial) que estén al nivel de los 4 MP3 de medallas (`sonido-bronze/silver/gold/diamond.mp3`).

---

## 1. Los 4 sonidos físicos recomendados y qué buscar

| Archivo destino | Evento | Sensación física ideal | Duración | Términos de búsqueda exactos |
| :--- | :--- | :--- | :---: | :--- |
| `assets/audio/sfx-correct.wav` | Acierto | Golpe suave de marimba / xilófono de madera o click mecánico cálido + nota corta ascendente | `0.25–0.40 s` | `marimba ui positive`, `wood chime click`, `kalimba note` |
| `assets/audio/sfx-wrong.wav` | Error suave | Toque apagado de madera hueca o papel/cartón suave (sin chicharra ni alarma agresiva) | `0.20–0.35 s` | `soft wood thud`, `muted wood tap`, `paper thump ui` |
| `assets/audio/sfx-combo.wav` | Combo / Racha | Dos o tres notas cálidas de marimba o campanita metálica ligera subiendo rápido | `0.35–0.55 s` | `marimba arpeggio`, `small bell chime`, `wood xylophone up` |
| `assets/audio/sfx-chest.wav` | Cofre | Pestillo mecánico de madera/metal + campanita corta al abrir | `0.40–0.60 s` | `wooden chest latch`, `box open chime`, `latch click bell` |

---

## 2. Las 3 fuentes verificadas con licencia clara (para los 4 sonidos)

### Fuente 1 — **Kenney.nl (Packs *UI Audio* e *Interface Sounds*)**
- **Dónde:** `kenney.nl/assets/ui-audio` y `kenney.nl/assets/interface-sounds`
- **Qué aporta:** clicks físicos limpios, toques de madera/botón mecánico, confirmaciones y aperturas listas para apps móviles.
- **Licencia verificada:** **CC0 1.0 Universal (Dominio Público)**. Uso comercial y modificación/recorte 100 % permitidos, sin regalías.
- **Atribución:** No es legalmente obligatoria (opcional por cortesía: *"Audio UI base: Kenney (kenney.nl) — CC0"*).

### Fuente 2 — **Freesound.org (usando filtro de licencia `Creative Commons 0` o `Attribution`)**
- **Dónde:** `freesound.org` → activar filtro lateral **License: Creative Commons 0 (CC0)** (evitar `CC BY-NC` y `Sampling+`, que restringen uso comercial).
- **Qué aporta:** grabaciones acústicas reales de marimba, kalimba, teclas mecánicas, madera, campanitas y papel.
- **Licencia verificada:**
  - **CC0:** uso comercial permitido sin atribución obligatoria.
  - **CC BY 4.0:** uso comercial permitido **con atribución obligatoria**.
- **Cómo atribuir si usas CC BY 4.0** (en `Créditos` dentro de Perfil o `ASSETS_CREDITS.txt`):
  > `"[Título del sonido]" por [Autor] (freesound.org/s/[ID]) — Licencia CC BY 4.0`

### Fuente 3 — **OpenGameArt.org (filtro `CC0` / `Public Domain`)**
- **Dónde:** `opengameart.org` → sección **Sound Effects** → filtrar por licencia **CC0**.
- **Qué aporta:** packs curados de interfaz para videojuegos (cofres de madera, campanas cortas, pops cálidos, inventario).
- **Licencia verificada:** **CC0** (uso comercial libre sin atribución obligatoria) o **CC BY 3.0 / 4.0** (uso comercial permitido acreditando autor, título, enlace y licencia, igual que en Freesound).

---

## 3. Cómo reemplazarlos en Serpixes (sin tocar código)

1. Descarga los 4 clips elegidos y recórtalos a `0.2–0.6 s` (normalizados a `-3 dB`, mono 44.1 kHz WAV o MP3) en Audacity o `ffmpeg`.
2. Reemplaza los 4 archivos manteniendo exactamente estos nombres en `serpixes_mobile/assets/audio/`:
   - `sfx-correct.wav`
   - `sfx-wrong.wav`
   - `sfx-combo.wav`
   - `sfx-chest.wav`
3. [sfxService.ts](../src/core/audio/sfxService.ts) ya los reproduce de forma nativa con `expo-audio` (incluyendo modo silencio en iOS).
4. Si alguno de los 4 archivos usa **CC BY**, agrega su línea de crédito en `docs/ATRIBUCION_AUDIO.md` antes de publicar en tiendas.
