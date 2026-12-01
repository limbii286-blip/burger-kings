const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('burgerDesktop', {
  isDesktop: true,
  toggleFullscreen: () => ipcRenderer.send('toggle-fullscreen'),
  quit: () => ipcRenderer.send('quit-app'),
  unlockAchievement: id => ipcRenderer.send('unlock-achievement', id),
});
