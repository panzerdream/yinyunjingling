const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  getPythonServerUrl: () => ipcRenderer.invoke('get-python-server-url')
})
