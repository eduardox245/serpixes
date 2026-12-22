import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const mode = process.argv[2] || 'debug'; // 'debug' | 'release' | 'aab'
const root = process.cwd();
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const version = pkg.version || '1.0.0';

function detectJavaHome() {
  if (process.env.JAVA_HOME && fs.existsSync(process.env.JAVA_HOME)) {
    return process.env.JAVA_HOME;
  }
  const adoptiumRoot = 'C:\\Program Files\\Eclipse Adoptium';
  if (fs.existsSync(adoptiumRoot)) {
    const jdk21 = fs
      .readdirSync(adoptiumRoot)
      .filter((d) => d.startsWith('jdk-21'))
      .sort()
      .reverse()[0];
    if (jdk21) return path.join(adoptiumRoot, jdk21);
  }
  const candidates = [
    'C:\\Program Files\\Java\\jdk-21',
    'C:\\Program Files\\Android\\Android Studio\\jbr',
    'C:\\Program Files\\Java\\latest',
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return undefined;
}

function detectAndroidHome() {
  const existing = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT;
  if (existing && fs.existsSync(existing)) return existing;
  const localAppData = process.env.LOCALAPPDATA;
  if (localAppData) {
    const sdk = path.join(localAppData, 'Android', 'Sdk');
    if (fs.existsSync(sdk)) return sdk;
  }
  return undefined;
}

const env = { ...process.env };
const javaHome = detectJavaHome();
if (javaHome) {
  env.JAVA_HOME = javaHome;
  env.PATH = `${path.join(javaHome, 'bin')}${path.delimiter}${env.PATH || ''}`;
}
const androidHome = detectAndroidHome();
if (androidHome) {
  env.ANDROID_HOME = androidHome;
  env.ANDROID_SDK_ROOT = androidHome;
}

function run(cmd, args, cwd = root) {
  const res = spawnSync(cmd, args, {
    cwd,
    env,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });
  if (res.status !== 0) {
    process.exit(res.status ?? 1);
  }
}

const startedAt = Date.now();
console.log(`[build-android] Modo: ${mode} | Versión: ${version}`);
if (javaHome) console.log(`[build-android] JAVA_HOME: ${javaHome}`);
if (androidHome) console.log(`[build-android] ANDROID_HOME: ${androidHome}`);

if (mode !== 'debug') {
  const ksProps = path.join(root, 'android', 'keystore.properties');
  if (!fs.existsSync(ksProps)) {
    console.error('[build-android] Falta android/keystore.properties para firmar release.');
    process.exit(1);
  }
}

run('node', ['scripts/sync-pyodide.mjs']);
run('npm', ['run', 'build']);
run('npx', ['cap', 'sync', 'android']);

const gradleCmd = process.platform === 'win32' ? '.\\gradlew.bat' : './gradlew';
const gradleTask =
  mode === 'debug'
    ? 'assembleDebug'
    : mode === 'release'
    ? 'assembleRelease'
    : 'bundleRelease';

run(gradleCmd, [gradleTask, '--no-daemon'], path.join(root, 'android'));

const srcArtifact =
  mode === 'debug'
    ? path.join(root, 'android', 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk')
    : mode === 'release'
    ? path.join(root, 'android', 'app', 'build', 'outputs', 'apk', 'release', 'app-release.apk')
    : path.join(root, 'android', 'app', 'build', 'outputs', 'bundle', 'release', 'app-release.aab');

if (!fs.existsSync(srcArtifact)) {
  console.error(`[build-android] No se encontró el artefacto esperado en ${srcArtifact}`);
  process.exit(1);
}

const outDir = path.join(root, 'release-mobile');
fs.mkdirSync(outDir, { recursive: true });
const outName =
  mode === 'debug'
    ? `Serpixes-${version}-debug.apk`
    : mode === 'release'
    ? `Serpixes-${version}.apk`
    : `Serpixes-${version}.aab`;
const dstArtifact = path.join(outDir, outName);
fs.copyFileSync(srcArtifact, dstArtifact);

const stat = fs.statSync(dstArtifact);
const sizeMb = (stat.size / (1024 * 1024)).toFixed(2);
const elapsedSec = ((Date.now() - startedAt) / 1000).toFixed(1);
console.log(`[build-android] OK -> ${dstArtifact} (${sizeMb} MB) en ${elapsedSec}s`);
