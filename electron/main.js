const { app, BrowserWindow, ipcMain } = require('electron')
const path = require('path')
const { spawn } = require('child_process')

let mainWindow
let pythonProcess

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    }
  })

  const isDev = !app.isPackaged

  if (isDev) {
    mainWindow.loadURL('http://localhost:5173')
    mainWindow.webContents.openDevTools()
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'))
  }
}

function startPythonServer() {
  const isDev = !app.isPackaged
  
  let pythonPath
  let scriptPath
  
  if (isDev) {
    pythonPath = 'python3'
    scriptPath = path.join(__dirname, '../python/server.py')
  } else {
    pythonPath = process.platform === 'win32' 
      ? path.join(__dirname, '../python/venv/Scripts/python.exe')
      : path.join(__dirname, '../python/venv/bin/python')
    scriptPath = path.join(__dirname, '../python/server.py')
  }

  pythonProcess = spawn(pythonPath, [scriptPath], {
    cwd: path.join(__dirname, '../python')
  })

  pythonProcess.stdout.on('data', (data) => {
    console.log(`Python: ${data}`)
  })

  pythonProcess.stderr.on('data', (data) => {
    console.error(`Python Error: ${data}`)
  })

  pythonProcess.on('error', (err) => {
    console.error('Failed to start Python server:', err)
  })
}

app.whenReady().then(() => {
  createWindow()
  
  const isDev = !app.isPackaged
  if (!isDev) {
    startPythonServer()
  }

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('before-quit', () => {
  if (pythonProcess) {
    pythonProcess.kill()
  }
})

ipcMain.handle('get-python-server-url', () => {
  return 'http://localhost:8765'
})
