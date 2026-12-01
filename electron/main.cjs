const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

let steamClient = null;
try {
  // Optional Steamworks integration: install `steamworks.js` + place `steam_appid.txt` at root
  const appIdPath = path.join(__dirname, '..', 'steam_appid.txt');
  if (fs.existsSync(appIdPath)) {
    const steamworks = require('steamworks.js');
    steamClient = steamworks.init();
  }
} catch {
  steamClient = null;
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 760,
    minWidth: 960,
    minHeight: 600,
    backgroundColor: '#1f1312',
    title: 'Burger Krallığı',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  if (process.env.ELECTRON_DEV === '1') {
    win.loadURL('http://localhost:5173/');
  } else {
    win.loadFile(path.join(__dirname, '..', 'dist', 'app.html'));
  }

  win.webContents.on('before-input-event', (_event, input) => {
    if (input.key === 'F11' && input.type === 'keyDown') {
      win.setFullScreen(!win.isFullScreen());
    }
  });
}

ipcMain.on('toggle-fullscreen', e => {
  const win = BrowserWindow.fromWebContents(e.sender);
  if (win) win.setFullScreen(!win.isFullScreen());
});

ipcMain.on('quit-app', () => {
  app.quit();
});

ipcMain.on('unlock-achievement', (_e, id) => {
  try {
    if (steamClient?.achievement?.activate) {
      steamClient.achievement.activate(String(id));
    }
  } catch {
    // ignore in local offline mode
  }
});

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
