const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  showNotification: (title, body) => {
    return ipcRenderer.invoke('show-notification', title, body)
  },
  getServerPort: () => {
    return ipcRenderer.invoke('get-server-port')
  },
  platform: process.platform,
  versions: {
    node: process.versions.node,
    chrome: process.versions.chrome,
    electron: process.versions.electron
  }
})
