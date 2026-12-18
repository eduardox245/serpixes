const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktopBridge', {
  isDesktop: true,
  platform: process.platform,
  windowControl: (action) => ipcRenderer.invoke('window:control', action),
  setTheme: (theme) => ipcRenderer.invoke('window:setTheme', theme),
  storageGet: (key) => ipcRenderer.invoke('storage:get', key),
  storageSet: (key, value) => ipcRenderer.invoke('storage:set', key, value),
  storageRemove: (key) => ipcRenderer.invoke('storage:remove', key),
  readLegacySave: () => ipcRenderer.invoke('storage:readLegacy'),
  getUserDataPath: () => ipcRenderer.invoke('storage:getUserDataPath'),
  signInWithGoogleDesktop: (opts) => ipcRenderer.invoke('auth:googlePkce', opts),
});
