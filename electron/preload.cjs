const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('neonbyte', {
  isDesktop: true,
  platform: process.platform,
  runCode: (payload) => ipcRenderer.invoke('code:run', payload),
  getRuntimeInfo: () => ipcRenderer.invoke('system:runtime'),
  loadState: () => ipcRenderer.invoke('storage:load'),
  saveState: (state) => ipcRenderer.invoke('storage:save', state),
  windowControl: (action) => ipcRenderer.invoke('window:control', action),
});
