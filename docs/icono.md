# Identidad de Icono y Splash — Serpixes (Concepto 3)

## Concepto aprobado
- **Nombre:** Sello Cerámica Crema y Coral (Concepto 3)
- **Paleta oficial:** Cerámica crema `#FFF8EE` (claro), carbón cálido `#171522` (oscuro), marco coral `#FF6B57`, tinta `#1D1A26`.
- **Arte de Byte:** Vector SVG 100 % fiel a Byte aprobado exclusivamente para los maestros de `1024×1024` y `512×512`. Todos los sprites y archivos internos de Byte (`docs/byte-intocable.md`) permanecen 100 % intactos.

## Originales maestros (`/branding/`)
- `branding/icon-master-1024.svg` y `branding/icon-master-1024.png` (opaco `1024×1024` sin esquinas redondeadas)
- `branding/icon-rounded-1024.svg` (versión redondeada para Web/Desktop)
- `branding/icon-foreground-1024.svg` (zona segura 62 % para icono adaptativo de Android)
- `branding/icon-background-1024.svg` (fondo crema con halo coral)
- `branding/icon-monochrome-1024.svg` (silueta monocromática para iconos temáticos de Android 13+ y notificaciones)

## Cómo regenerar todos los tamaños
```powershell
node scripts/generate-brand-icons.mjs
npx capacitor-assets generate --android --ios --iconBackgroundColor "#FFF8EE" --iconBackgroundColorDark "#171522" --splashBackgroundColor "#FFF8EE" --splashBackgroundColorDark "#171522"
```

## Plataformas cubiertas
- **Windows:** `build/icon.ico` multirresolución (`16`, `24` simplificados + `32`, `48`, `64`, `128`, `256`), `build/installerSidebar.bmp` (`164×314`), `build/installerHeader.bmp` (`150×57`), incrustado en `Serpixes.exe` mediante `scripts/after-pack.cjs` (`rcedit`).
- **Android:** icono adaptativo (`foreground`, `background`, `monochrome`), `public/icons/play-store-512.png`, `public/icons/ic_stat_byte.svg`, splash claro (`#FFF8EE`) y oscuro (`#171522`) en `android/app/src/main/res/`.
- **iOS:** `public/icons/ios-1024.png` (opaco sin canal alfa) y catálogo `AppIcon.appiconset` generado en `ios/`.
- **Web / PWA:** `public/favicon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png` (`180×180`), `public/icons/icon-*.{webp,png}` y `public/manifest.webmanifest`.

## Cómo limpiar la caché de iconos de Windows (si el Explorador muestra el icono anterior)
```powershell
ie4uinit.exe -show
taskkill /IM explorer.exe /F
Remove-Item "$env:LOCALAPPDATA\IconCache.db" -Force -ErrorAction SilentlyContinue
Remove-Item "$env:LOCALAPPDATA\Microsoft\Windows\Explorer\iconcache*" -Force -ErrorAction SilentlyContinue
Start-Process explorer.exe
```
