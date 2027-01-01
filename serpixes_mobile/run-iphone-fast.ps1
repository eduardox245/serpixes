# Arranca Serpixes en Expo Go (iPhone) en modo produccion minificado (sin lag de desarrollo)
# Uso desde PowerShell:
#   cd "c:\Users\EDUARDO\aplicacion student\serpixes_mobile"
#   .\run-iphone-fast.ps1

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$env:EXPO_PUBLIC_STORE_CHANNEL = "personal"

Write-Host ""
Write-Host "=== Serpixes v1.5.0 · Expo Go Modo Rapido (sin lag) ===" -ForegroundColor Green
Write-Host "Escanea el codigo QR con la camara de tu iPhone (misma red Wi-Fi)." -ForegroundColor Cyan
Write-Host "Si tu Wi-Fi bloquea la conexion, ejecuta: .\run-iphone-fast.ps1 -Tunnel" -ForegroundColor DarkGray
Write-Host ""

if ($args -contains "-Tunnel" -or $args -contains "--tunnel") {
  npx expo start --go --no-dev --minify --tunnel
} else {
  npx expo start --go --no-dev --minify
}
