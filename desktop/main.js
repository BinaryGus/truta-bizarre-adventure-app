const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

function criar() {
  const janela = new BrowserWindow({
    width: 860,
    height: 900,
    minWidth: 380,
    minHeight: 600,
    autoHideMenuBar: true,
    title: 'Truta Bizarre Adventure',
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { contextIsolation: true, sandbox: true }
  });
  Menu.setApplicationMenu(null);
  janela.loadFile(path.join(__dirname, 'www', 'index.html'));
  janela.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });
}

app.whenReady().then(criar);
app.on('window-all-closed', () => app.quit());
