const { app, BrowserWindow, ipcMain, protocol, net } = require('electron');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');

const PROTOCOL_SCHEME = 'serpixes';

protocol.registerSchemesAsPrivileged([
  {
    scheme: PROTOCOL_SCHEME,
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: true,
    },
  },
]);

let mainWindow = null;

function getStateFilePath() {
  const userDataDir = app.getPath('userData');
  if (!fs.existsSync(userDataDir)) {
    fs.mkdirSync(userDataDir, { recursive: true });
  }
  return path.join(userDataDir, 'serpixes-state.json');
}

function readStateStore() {
  try {
    const filePath = getStateFilePath();
    if (!fs.existsSync(filePath)) return {};
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeStateStore(storeObj) {
  const filePath = getStateFilePath();
  const tmpPath = `${filePath}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(storeObj, null, 2), 'utf8');
  fs.renameSync(tmpPath, filePath);
}

/**
 * Checks legacy data folders from previous versions so users keep their progress.
 */
function readLegacyElectronSave() {
  const appDataDir = app.getPath('appData');
  const userDataDir = app.getPath('userData');
  const candidates = [
    path.join(userDataDir, 'neonbyte-data', 'coderunner-save.json'),
    path.join(appDataDir, 'neonbyte-coderunner', 'neonbyte-data', 'coderunner-save.json'),
    path.join(appDataDir, 'NEONBYTE CodeRunner', 'neonbyte-data', 'coderunner-save.json'),
  ];

  for (const candidate of candidates) {
    try {
      if (fs.existsSync(candidate)) {
        const raw = fs.readFileSync(candidate, 'utf8');
        return JSON.parse(raw);
      }
    } catch {
      // Ignore unreadable legacy file and try next candidate
    }
  }
  return null;
}

function getWindowIconPath() {
  if (app.isPackaged) {
    return path.join(process.resourcesPath, 'icon.ico');
  }
  return path.join(__dirname, '..', 'build', 'icon.ico');
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 840,
    minWidth: 380,
    minHeight: 640,
    backgroundColor: '#12152A',
    title: 'Serpixes',
    icon: getWindowIconPath(),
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
    mainWindow.loadURL(`${PROTOCOL_SCHEME}://app/index.html`);
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  if (process.platform === 'win32') {
    app.setAppUserModelId('com.serpixes.app');
  }
  const distDir = path.join(__dirname, '..', 'dist');

  protocol.handle(PROTOCOL_SCHEME, (request) => {
    const url = new URL(request.url);
    let relPath = decodeURIComponent(url.pathname).replace(/^\/+/, '');
    if (!relPath) relPath = 'index.html';
    let targetPath = path.join(distDir, relPath);
    if (!fs.existsSync(targetPath) || fs.statSync(targetPath).isDirectory()) {
      targetPath = path.join(distDir, 'index.html');
    }
    return net.fetch(pathToFileURL(targetPath).toString());
  });

  ipcMain.handle('window:control', (_event, action) => {
    if (!mainWindow) return;
    if (action === 'minimize') mainWindow.minimize();
    if (action === 'maximize') {
      if (mainWindow.isMaximized()) mainWindow.unmaximize();
      else mainWindow.maximize();
    }
    if (action === 'close') mainWindow.close();
  });

  ipcMain.handle('storage:get', (_event, key) => {
    const store = readStateStore();
    return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null;
  });

  ipcMain.handle('storage:set', (_event, key, value) => {
    const store = readStateStore();
    store[key] = value;
    writeStateStore(store);
    return true;
  });

  ipcMain.handle('storage:remove', (_event, key) => {
    const store = readStateStore();
    delete store[key];
    writeStateStore(store);
    return true;
  });

  ipcMain.handle('storage:readLegacy', () => readLegacyElectronSave());
  ipcMain.handle('storage:getUserDataPath', () => app.getPath('userData'));

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
