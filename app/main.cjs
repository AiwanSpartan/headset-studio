// Electron main process: window, native Bluetooth bridge process, and Web Serial permissions.
const { app, BrowserWindow, ipcMain, session, shell } = require("electron");
const { spawn } = require("node:child_process");
const path = require("node:path");
const fs = require("node:fs");
const { hidAllowed } = require("./hid-allow.cjs");

// Laptops with two GPUs otherwise render on the low-power integrated chip; ask for the
// discrete one (e.g. NVIDIA) so the 3D scenes stay smooth.
app.commandLine.appendSwitch("force_high_performance_gpu");

const SONY_UUIDS = ["956c7b26-d49a-4ba8-b03f-b17d393cb6e2", "96cc203e-5068-46ad-b32d-e316f5e069ba"];

let win = null;
let bridge = null;
let bridgeBuf = "";

function bridgeDir() {
  const packed = path.join(process.resourcesPath || "", "bridge");
  return fs.existsSync(packed) ? packed : path.join(__dirname, "..", "bridge");
}
// The installed app ships a precompiled HeadsetBridge.exe; a source checkout without it falls back to
// compiling SonyBridge.cs through Windows PowerShell.
function bridgeCommand() {
  const dir = bridgeDir();
  const exe = path.join(dir, "HeadsetBridge.exe");
  if (fs.existsSync(exe)) return [exe, []];
  return ["powershell.exe", ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-File", path.join(dir, "bridge.ps1")]];
}

function startBridge() {
  if (bridge) return true;
  if (process.platform !== "win32") return false;
  const [cmd, args] = bridgeCommand();
  bridge = spawn(cmd, args, {
    stdio: ["pipe", "pipe", "pipe"],
    windowsHide: true,
  });
  bridgeBuf = "";
  bridge.stdout.on("data", (chunk) => {
    bridgeBuf += chunk.toString("ascii");
    let i;
    while ((i = bridgeBuf.indexOf("\n")) >= 0) {
      const line = bridgeBuf.slice(0, i).trim();
      bridgeBuf = bridgeBuf.slice(i + 1);
      if (line && win && !win.isDestroyed()) win.webContents.send("bridge:line", line);
    }
  });
  bridge.stderr.on("data", (d) => {
    const text = d.toString().trim();
    if (text && win && !win.isDestroyed()) win.webContents.send("bridge:line", "INFO stderr: " + text.split("\n")[0]);
  });
  bridge.on("exit", (code) => {
    bridge = null;
    if (win && !win.isDestroyed()) win.webContents.send("bridge:line", `EXIT ${code}`);
  });
  return true;
}

function createWindow() {
  win = new BrowserWindow({
    width: 1480,
    height: 920,
    minWidth: 1100,
    minHeight: 700,
    show: false,
    backgroundColor: "#06070a",
    icon: path.join(__dirname, "..", "build", "icon.png"),
    title: "Headset Studio",
    titleBarStyle: "hidden",
    titleBarOverlay: { color: "#00000000", symbolColor: "#c9ced8", height: 44 },
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  win.once("ready-to-show", () => win.show());
  win.loadFile(path.join(__dirname, "index.html"));
  if (process.env.XM6_STEPS_FILE) runScriptedSnapshots(win, process.env.XM6_STEPS_FILE);
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https:\/\//.test(url)) shell.openExternal(url);
    return { action: "deny" };
  });
}

// Dev aid: XM6_STEPS_FILE points at JSON [[delayMs, "js to run" | null, "screenshot.png" | null], ...].
// Runs the steps, saves screenshots, prints renderer console output, then quits.
function runScriptedSnapshots(w, file) {
  const steps = JSON.parse(fs.readFileSync(file, "utf8"));
  w.webContents.on("console-message", (e, level, message) => {
    const msg = (e && e.message) || message;
    const lvl = (e && e.level) || level;
    console.log(`[renderer:${lvl}] ${msg}`);
  });
  w.webContents.once("did-finish-load", async () => {
    for (const [delay, js, shot] of steps) {
      await new Promise((r) => setTimeout(r, delay));
      try {
        if (js) { const r = await w.webContents.executeJavaScript(js, true); if (r !== undefined) console.log("[step]", JSON.stringify(r)); }
        if (shot) { const img = await w.webContents.capturePage(); fs.writeFileSync(shot, img.toPNG()); console.log("[shot]", shot); }
      } catch (err) { console.log("[step error]", err.message); }
    }
    app.quit();
  });
}

app.whenReady().then(() => {
  const ses = session.defaultSession;

  // Web Serial fallback: pick the Sony RFCOMM service automatically when Chromium lists it.
  ses.on("select-serial-port", (event, portList, _wc, callback) => {
    event.preventDefault();
    const sony = portList.find((p) => SONY_UUIDS.includes(String(p.bluetoothServiceClassId || "").toLowerCase()));
    if (win) win.webContents.send("serial:ports", portList.map((p) => ({ id: p.portId, name: p.displayName || p.portName, uuid: p.bluetoothServiceClassId })));
    callback(sony ? sony.portId : portList[0] ? portList[0].portId : "");
  });
  ses.setPermissionCheckHandler((_wc, permission) => permission === "serial" || permission === "hid" || permission === "clipboard-sanitized-write");
  // USB HID: only the gaming headset dongles listed in hid-allow.cjs; every other HID device (mice, keyboards) is refused.
  ses.setDevicePermissionHandler((details) => details.deviceType === "serial" || (details.deviceType === "hid" && hidAllowed(details.device)));
  ses.on("select-hid-device", (event, details, callback) => {
    event.preventDefault();
    const found = details.deviceList.find(hidAllowed);
    callback(found ? found.deviceId : null);
  });

  ipcMain.handle("bridge:start", () => startBridge());
  ipcMain.handle("bridge:send", (_e, line) => {
    if (!bridge) return false;
    bridge.stdin.write(String(line).replace(/[\r\n]/g, " ") + "\n");
    return true;
  });
  // Read a bundled asset (3D models) from the project's assets folder, never outside it.
  ipcMain.handle("asset:read", async (_e, rel) => {
    // Installed: resources/assets next to the app; from source: the project's assets folder.
    const packed = path.join(process.resourcesPath || "", "assets");
    const base = path.resolve(fs.existsSync(packed) ? packed : path.join(__dirname, "..", "assets"));
    const file = path.resolve(base, String(rel));
    if (!file.startsWith(base + path.sep)) throw new Error("Asset path outside assets/");
    return fs.promises.readFile(file);
  });
  ipcMain.handle("app:info", () => ({ platform: process.platform, version: app.getVersion(), electron: process.versions.electron }));

  require("./ldac.cjs")(ipcMain);
  ipcMain.handle("update:install", () => { if (updater) updater.quitAndInstall(true, true); });

  createWindow();
  setupAutoUpdate();
});

// Auto-update from GitHub Releases (installed app only). Downloads in the background, then the renderer
// offers "Restart to update"; otherwise the update installs the next time the app quits.
// The portable version never updates: the update is the installer, which would install the app.
let updater = null;
function setupAutoUpdate() {
  // The Microsoft Store version is updated by the Store itself.
  if (!app.isPackaged || process.windowsStore || process.env.PORTABLE_EXECUTABLE_DIR || process.env.XM6_STEPS_FILE) return;
  try {
    ({ autoUpdater: updater } = require("electron-updater"));
  } catch (e) {
    console.warn("Auto-update unavailable:", e.message);
    return;
  }
  updater.autoDownload = true;
  updater.autoInstallOnAppQuit = true;
  const send = (state, extra = {}) => { if (win && !win.isDestroyed()) win.webContents.send("update:state", { state, ...extra }); };
  updater.on("update-available", (i) => send("downloading", { version: i.version }));
  updater.on("update-downloaded", (i) => send("ready", { version: i.version }));
  updater.on("error", (e) => console.warn("Update check failed:", e && e.message));
  const check = () => updater.checkForUpdates().catch(() => {});
  setTimeout(check, 8000);
  setInterval(check, 6 * 60 * 60 * 1000);
}

app.on("window-all-closed", () => {
  if (bridge) { try { bridge.stdin.write("QUIT\n"); } catch {} setTimeout(() => bridge && bridge.kill(), 400); }
  app.quit();
});
