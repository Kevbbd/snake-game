/**
 * Preload Script - Expose les APIs sécurisées au renderer
 */

const { contextBridge, ipcMain } = require('electron');

// Exemple d'API sécurisée (optionnel)
contextBridge.exposeInMainWorld('electronAPI', {
  getVersion: () => process.versions.electron,
});
