const { app, BrowserWindow, Menu, ipcMain, protocol, net, shell } = require('electron');
const path = require('path');
const fs = require('fs');
const http = require('http');
const crypto = require('crypto');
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
    mainWindow.setBackgroundColor(resolvedTheme === 'dark' ? '#0D191B' : '#F3FBF7');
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

  // OAuth 2.0 + PKCE (S256) loopback flow on 127.0.0.1 for Windows desktop
  ipcMain.handle('auth:googlePkce', async (_event, opts) => {
    const clientId = String(opts?.clientId || '').trim();
    if (!clientId) {
      return {
        ok: false,
        errorCode: 'config',
        errorMessage: 'Falta configurar VITE_GOOGLE_DESKTOP_CLIENT_ID en .env.',
      };
    }

    const codeVerifier = crypto.randomBytes(32).toString('base64url');
    const codeChallenge = crypto
      .createHash('sha256')
      .update(codeVerifier)
      .digest('base64url');
    const state = crypto.randomBytes(16).toString('base64url');

    return new Promise((resolve) => {
      let settled = false;
      const finish = (result) => {
        if (settled) return;
        settled = true;
        clearTimeout(timeoutId);
        try {
          server.close();
        } catch {
          // ignore
        }
        if (mainWindow && !mainWindow.isDestroyed()) {
          mainWindow.focus();
        }
        resolve(result);
      };

      const server = http.createServer(async (req, res) => {
        try {
          const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
          if (reqUrl.pathname !== '/callback') {
            res.writeHead(404);
            res.end();
            return;
          }

          const returnedState = reqUrl.searchParams.get('state');
          const code = reqUrl.searchParams.get('code');
          const oauthError = reqUrl.searchParams.get('error');

          res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
          res.end(
            '<!doctype html><html lang="es"><body style="font-family:system-ui,sans-serif;background:#12152A;color:#F1F3FF;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;text-align:center;"><div><h2>¡Listo! Ya puedes volver a Serpixes</h2><p style="color:#98A0C8;">Puedes cerrar esta pestaña del navegador.</p></div></body></html>'
          );

          if (oauthError === 'access_denied') {
            finish({ ok: false, errorCode: 'cancelled' });
            return;
          }

          if (!code || returnedState !== state) {
            finish({
              ok: false,
              errorCode: 'exchange_failed',
              errorMessage: 'Respuesta de Google inválida o estado no coincidente.',
            });
            return;
          }

          const addr = server.address();
          const redirectUri = `http://127.0.0.1:${addr.port}/callback`;
          const bodyParams = new URLSearchParams({
            client_id: clientId,
            code,
            code_verifier: codeVerifier,
            grant_type: 'authorization_code',
            redirect_uri: redirectUri,
          });
          // Load optional GOOGLE_DESKTOP_CLIENT_SECRET from process.env or local .env (never committed)
          let desktopSecret = process.env.GOOGLE_DESKTOP_CLIENT_SECRET || '';
          if (!desktopSecret) {
            try {
              const envPath = path.join(__dirname, '..', '.env');
              if (fs.existsSync(envPath)) {
                const envRaw = fs.readFileSync(envPath, 'utf8');
                const match = envRaw.match(/^\s*GOOGLE_DESKTOP_CLIENT_SECRET\s*=\s*(.+)\s*$/m);
                if (match && match[1]) {
                  desktopSecret = match[1].trim().replace(/^["']|["']$/g, '');
                }
              }
            } catch {
              // Ignore unreadable local .env
            }
          }
          if (desktopSecret) {
            bodyParams.set('client_secret', desktopSecret);
          }

          const tokenResp = await fetch('https://oauth2.googleapis.com/token', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: bodyParams.toString(),
          });
          const tokenJson = await tokenResp.json();

          if (!tokenResp.ok || !tokenJson.id_token) {
            finish({
              ok: false,
              errorCode: 'exchange_failed',
              errorMessage:
                tokenJson.error_description ||
                'No se pudo intercambiar el código de Google por el token de sesión.',
            });
            return;
          }

          finish({
            ok: true,
            idToken: tokenJson.id_token,
            accessToken: tokenJson.access_token,
          });
        } catch (err) {
          finish({
            ok: false,
            errorCode: 'exchange_failed',
            errorMessage: err instanceof Error ? err.message : 'Error de red en OAuth.',
          });
        }
      });

      const timeoutId = setTimeout(() => {
        finish({
          ok: false,
          errorCode: 'timeout',
          errorMessage: 'Se agotó el tiempo de espera para iniciar sesión en el navegador.',
        });
      }, 180000);

      server.listen(0, '127.0.0.1', () => {
        const addr = server.address();
        const redirectUri = `http://127.0.0.1:${addr.port}/callback`;
        const authUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
        authUrl.searchParams.set('client_id', clientId);
        authUrl.searchParams.set('redirect_uri', redirectUri);
        authUrl.searchParams.set('response_type', 'code');
        authUrl.searchParams.set('scope', 'openid email profile');
        authUrl.searchParams.set('code_challenge', codeChallenge);
        authUrl.searchParams.set('code_challenge_method', 'S256');
        authUrl.searchParams.set('state', state);
        authUrl.searchParams.set('prompt', 'select_account');
        void shell.openExternal(authUrl.toString());
      });
    });
  });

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
