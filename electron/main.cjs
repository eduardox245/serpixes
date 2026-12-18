const { app, BrowserWindow, Menu, ipcMain, protocol, net } = require('electron');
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

function getWindowStatePath() {
  return path.join(app.getPath('userData'), 'window-state.json');
}

function readWindowState() {
  try {
    const filePath = getWindowStatePath();
    if (!fs.existsSync(filePath)) return {};
    const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveWindowState(win) {
  try {
    if (!win || win.isDestroyed()) return;
    const isMaximized = win.isMaximized();
    const bounds = isMaximized ? win.getNormalBounds() : win.getBounds();
    fs.writeFileSync(
      getWindowStatePath(),
      JSON.stringify({ ...bounds, isMaximized }, null, 2),
      'utf8'
    );
  } catch {
    // Ignore persistence errors on close
  }
}

function createWindow() {
  const saved = readWindowState();
  const width = typeof saved.width === 'number' && saved.width >= 900 ? saved.width : 1180;
  const height = typeof saved.height === 'number' && saved.height >= 640 ? saved.height : 780;

  mainWindow = new BrowserWindow({
    x: typeof saved.x === 'number' ? saved.x : undefined,
    y: typeof saved.y === 'number' ? saved.y : undefined,
    width,
    height,
    minWidth: 900,
    minHeight: 640,
    frame: false,
    show: false,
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

  mainWindow.once('ready-to-show', () => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    if (saved.isMaximized) {
      mainWindow.maximize();
    }
    mainWindow.show();
  });

  mainWindow.webContents.on('context-menu', (_event, params) => {
    if (params.isEditable) {
      const ctxMenu = Menu.buildFromTemplate([
        { role: 'cut', label: 'Cortar' },
        { role: 'copy', label: 'Copiar' },
        { role: 'paste', label: 'Pegar' },
        { type: 'separator' },
        { role: 'selectAll', label: 'Seleccionar todo' },
      ]);
      ctxMenu.popup({ window: mainWindow });
    }
  });

  mainWindow.on('close', () => {
    saveWindowState(mainWindow);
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
  Menu.setApplicationMenu(null);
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
    if (!mainWindow) return false;
    if (action === 'minimize') mainWindow.minimize();
    if (action === 'maximize') {
      if (mainWindow.isMaximized()) mainWindow.unmaximize();
      else mainWindow.maximize();
    }
    if (action === 'close') mainWindow.close();
    return mainWindow && !mainWindow.isDestroyed() ? mainWindow.isMaximized() : false;
  });

  ipcMain.handle('window:setTheme', (_event, resolvedTheme) => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    mainWindow.setBackgroundColor(resolvedTheme === 'dark' ? '#12152A' : '#EAF0FF');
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
