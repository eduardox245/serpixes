# Regla de oro: Byte intocable

Este documento lista todos los archivos de la mascota **Byte** (sprites, reproductor, animaciones, estados, sonidos y capas FX) que **NO deben modificarse** durante el rediseño de icono, splash y pantallas.

- **Resolución real verificada de los sprites:** cada fotograma en `public/assets/byte/sheets/*.png` mide **`256×256 px`** a `24 fps`.
- **Qué SÍ puede cambiar:** únicamente lo que rodea a Byte (contenedor, fondo, color de entorno, ubicación y espacio asignado).
- **Verificación obligatoria:** al final de cada etapa, el hash SHA-256 de todos los archivos listados abajo debe ser **idéntico** y `git diff` sobre esta lista debe estar vacío.

## Hashes SHA-256 de referencia (línea base)

| SHA-256 | Archivo |
| :--- | :--- |
| `B97C79AA582FFA9B3795A29A56F84A3E1E350D058BB8C230E75CB8B0241679EB` | `public/assets/byte/sheets/celebrate.png` |
| `015AA843ACBACF0ACBE3FCFF94FB26EDE8E2B5FF09BAD4BA535D6BE44CD67910` | `public/assets/byte/sheets/greeting.png` |
| `A4C13CAAF1325116A6AA6E3C7149C8399567F0B632BD85B8B8CC15F40F593D16` | `public/assets/byte/sheets/happy.png` |
| `8D7A6C10327F9725C174E44A88348D1D91786F820F65204AFF0F18B34D76D145` | `public/assets/byte/sheets/idle.png` |
| `5A9ADA29734CE9F75D15EC4AC332856512F59130B130E411B4EF6ED848A78902` | `public/assets/byte/sheets/sad.png` |
| `F81EF3E8803C0B8EB78C7040DEDAC60DE54D9CEEF7A3BA201F19BB0A57D37F71` | `public/assets/byte/sheets/sleep.png` |
| `A4505A9FAD7738531840902C6DF83CCB3F7DAC624D5A4205971E957266B2564F` | `public/assets/byte/sheets/surprised.png` |
| `EA8C0B037AA2216A2CE3D400972644C05A46F01128E1013AB1DBC55F7EE41E20A` | `public/assets/byte/sheets/thinking.png` |
| `05F55CBEAD5ADA617A23C4B82460F9D3736997AC28A94EC8AA02321DB71BBA26` | `public/assets/byte/sprites.json` |
| `6ED8B6AE72E063614E4EF4B79422A4620D0FFE1A4BB5642E59FDCD432BC57BA9` | `src/core/store/useByteStageStore.ts` |
| `193EDAA222A1C6336CC2151D795AF3A5693D00451B81E45A9623F0F3E4C45018` | `src/core/store/useByteStore.ts` |
| `252E8C61FB63F80F9E9AE1F3BD169A65BB99C7E93CCB0E9B6937BE9EB4769A15` | `src/shared/byte/byteAudio.ts` |
| `4D4EC8FAB40B1F773A903590705B914A33ADEB589065B9AFE35BAA8074093D58` | `src/shared/byte/ByteBrain.ts` |
| `0BF6056C8E14E59B92225E345E460652FDCBEF2409B2C6D51CC68268C1EBB521` | `src/shared/byte/byteMessages.ts` |
| `2BCDA7FE050500DD39B7B9A7F3C6C62B86F8D1C49FFC06567FC502ABC4A071D2` | `src/shared/byte/ByteRigCanvas.tsx` |
| `28F933CC7AA6BF6DAB7732C336F459404D29D129E939DF79A65AB0E699F167D0` | `src/shared/byte/ByteSpeechBubble.tsx` |
| `2319123CCEE1BF737E10067BCB452D7DF36CB4DFE314AC074C5F293E3B46B04C` | `src/shared/byte/byteSpriteManifest.ts` |
| `C3D4F80ED12C2A4AD551A8B178B3100582F5C449F6CFD0D6092B3DC555B3BFA0` | `src/shared/byte/ByteSpritePlayer.tsx` |
| `E188455E535E14D6C3432A00C17F424BEFE862FA152639704B004B74A3862E14` | `src/shared/byte/ByteStageOverlay.tsx` |
| `7E5E1F4978AF64952E34425735E84A7674DB2A0A0590A5B846627CA8EBD2E689` | `src/shared/byte/ByteStudioSprite.tsx` |
| `428233E70C1894D4AAEF76442A645F3B43D6DB705347FCD34D1E2E9B7F4FBD84` | `src/shared/byte/types.ts` |
| `D917B28B4E99771051358D30B0EDE5DF0E6EC7DB1FF22259FF8F1F88A224F331` | `src/shared/components/Byte.tsx` |
| `FAE85EDEC995047B5C3B2EC7DFA61A9D003B0C7DB9768B2D66E6D61F55D73BA2` | `src/shared/components/Mascot.tsx` |
