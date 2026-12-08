// Contrato §5. Es .cjs porque el preload con sandbox no admite módulos ES.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  historial: {
    leer: () => ipcRenderer.invoke('historial:leer'),
    guardar: (operaciones) => ipcRenderer.invoke('historial:guardar', operaciones),
  },
});
