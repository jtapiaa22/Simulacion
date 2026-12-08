import path from 'node:path';
import { app, BrowserWindow, ipcMain } from 'electron';
import { guardarHistorial, leerHistorial } from './archivo-historial.js';

function crearVentana() {
  const ventana = new BrowserWindow({
    width: 800,
    height: 640,
    webPreferences: {
      preload: path.join(import.meta.dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  ventana.loadFile(path.join(import.meta.dirname, '../renderer/index.html'));
}

app.whenReady().then(() => {
  const ruta = path.join(app.getPath('userData'), 'historial.json');
  ipcMain.handle('historial:leer', () => leerHistorial(ruta));
  ipcMain.handle('historial:guardar', (_evento, operaciones) =>
    guardarHistorial(ruta, operaciones),
  );
  crearVentana();
});

app.on('window-all-closed', () => app.quit());
