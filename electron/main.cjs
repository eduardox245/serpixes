const { app, BrowserWindow, ipcMain, protocol, net } = require('electron');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');
const { runCodePayload, resolvePythonCmd } = require('./runner.cjs');

protocol.registerSchemesAsPrivileged([
  {
    scheme: 'neonbyte',
    privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true },
  },
]);

let mainWindow = null;

function getStateFilePath() {
  const dir = path.join(app.getPath('userData'), 'neonbyte-data');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return path.join(dir, 'coderunner-save.json');
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1460,
    height: 920,
    minWidth: 1120,
    minHeight: 700,
    backgroundColor: '#090b14',
    frame: false,
    titleBarStyle: 'hidden',
    title: 'NEONBYTE — Chronicles of the CodeRunner',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });

  const devUrl = process.env.VITE_DEV_SERVER_URL;
  if (devUrl) {
    mainWindow.loadURL(devUrl);
  } else {
    mainWindow.loadURL('neonbyte://app/index.html');
  }

  if (process.env.NEONBYTE_SMOKE_TEST === '1') {
    const errors = [];
    mainWindow.webContents.on('console-message', (details) => {
      if (details && details.level === 'error') errors.push(details.message);
    });
    mainWindow.webContents.on('did-finish-load', async () => {
      try {
        await new Promise((r) => setTimeout(r, 1200));
        const report = await mainWindow.webContents.executeJavaScript(`
          (async () => {
            const wait = (ms) => new Promise((r) => setTimeout(r, ms));
            // 1. Screen 1: Real 60 FPS Playable Canvas Lobby (NO static photo, NO editor)
            const lobbyCanvas = document.querySelector('canvas.lobby-canvas');
            const homeHasPlayableCanvas = !!lobbyCanvas;
            const homeHasNoStaticPhoto = !document.querySelector('.lobby-room-bg');
            const homeHasVolumeControl = !!document.querySelector('input[type="range"][aria-label="Volumen de sonido"]');
            const homeHasMusicControl = !!document.querySelector('input[type="range"][aria-label="Volumen de música"]');
            const homeHasNoEditor = !document.querySelector('.monaco-editor');

            // 2. Walk into the Python portal (704, 118) by clicking on it on the 960x540 canvas
            const rect = lobbyCanvas.getBoundingClientRect();
            const clickX = rect.left + (704 / 960) * rect.width;
            const clickY = rect.top + (118 / 540) * rect.height;
            lobbyCanvas.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: clickX, clientY: clickY }));
            await wait(2400);
            await wait(350);
            const mapHasDungeonCanvas = !!document.querySelector('canvas.dungeon-map-canvas');
            const mapHasLessons = document.querySelectorAll('.lesson-row-card').length === 10;
            const mapHasBackBtn = document.body.innerText.includes('Volver al Lobby');

            // 3. Click Lesson 1 -> Screen 3: Focused Lesson View with Combat Room
            document.querySelector('.lesson-row-card').click();
            await wait(800);
            const lessonHasBattleRoom = !!document.querySelector('canvas.battle-room-canvas');
            const lessonHasMonaco = !!document.querySelector('.monaco-editor');
            const hintClosedInitially = !document.querySelector('.clean-modal');

            // 4. Open Hint modal -> verify open -> close it
            const hintBtn = Array.from(document.querySelectorAll('button')).find((b) => b.innerText.trim() === 'Pista');
            hintBtn.click();
            await wait(250);
            const hintOpened = !!document.querySelector('.clean-modal');
            const closeBtn = Array.from(document.querySelectorAll('button')).find((b) => b.innerText.trim() === 'Entendido');
            closeBtn.click();
            await wait(200);
            const hintClosedAfter = !document.querySelector('.clean-modal');

            // 5. Click Ejecutar -> verify real output appears in console
            const runBtn = Array.from(document.querySelectorAll('button')).find((b) => b.innerText.includes('Ejecutar'));
            runBtn.click();
            await wait(1200);
            const consoleText = document.querySelector('.console-pane')?.innerText || '';
            const consoleHasResult = consoleText.includes('pruebas pasaron');

            return {
              homeHasPlayableCanvas,
              homeHasNoStaticPhoto,
              homeHasVolumeControl,
              homeHasMusicControl,
              homeHasNoEditor,
              mapHasDungeonCanvas,
              mapHasLessons,
              mapHasBackBtn,
              lessonHasBattleRoom,
              lessonHasMonaco,
              hintClosedInitially,
              hintOpened,
              hintClosedAfter,
              consoleHasResult,
            };
          })()
        `);
        console.log('FLOW_TEST_REPORT:', JSON.stringify(report));
        console.log('RENDERER_ERRORS:', JSON.stringify(errors));
        const ok = Object.values(report).every(Boolean) && errors.length === 0;
        app.exit(ok ? 0 : 1);
      } catch (err) {
        console.error('SMOKE_TEST_EXCEPTION:', err);
        app.exit(1);
      }
    });
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  const distDir = path.join(__dirname, '..', 'dist');
  protocol.handle('neonbyte', (request) => {
    const url = new URL(request.url);
    const relPath = decodeURIComponent(url.pathname).replace(/^\/+/, '') || 'index.html';
    const filePath = path.join(distDir, relPath);
    return net.fetch(pathToFileURL(filePath).toString());
  });

  ipcMain.handle('code:run', async (_event, payload) => {
    return runCodePayload(payload);
  });

  ipcMain.handle('system:runtime', async () => {
    const py = await resolvePythonCmd();
    return {
      platform: process.platform,
      nodeVersion: process.versions.node,
      electronVersion: process.versions.electron,
      pythonCmd: py,
      savePath: getStateFilePath(),
    };
  });

  ipcMain.handle('storage:load', async () => {
    const file = getStateFilePath();
    try {
      if (fs.existsSync(file)) {
        const raw = fs.readFileSync(file, 'utf8');
        return JSON.parse(raw);
      }
    } catch (err) {
      console.error('Failed to load save state:', err);
    }
    return null;
  });

  ipcMain.handle('storage:save', async (_event, state) => {
    const file = getStateFilePath();
    try {
      fs.writeFileSync(file, JSON.stringify(state, null, 2), 'utf8');
      return { ok: true, path: file };
    } catch (err) {
      return { ok: false, error: String(err) };
    }
  });

  ipcMain.handle('window:control', (_event, action) => {
    if (!mainWindow) return;
    if (action === 'minimize') mainWindow.minimize();
    else if (action === 'maximize') {
      if (mainWindow.isMaximized()) mainWindow.unmaximize();
      else mainWindow.maximize();
    } else if (action === 'close') mainWindow.close();
  });

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
