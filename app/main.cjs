// Electron main process: window, native Bluetooth bridge process, and Web Serial permissions.
const { app, BrowserWindow, ipcMain, session, shell, dialog, Tray, Menu } = require("electron");
const { spawn } = require("node:child_process");
const path = require("node:path");
const fs = require("node:fs");
const { hidAllowed } = require("./hid-allow.cjs");
const { PERMISSIONS, linkAllowed, bridgeLineAllowed, assetPath, serialAllowed, powershell, UPDATE_HEADERS } = require("./security.cjs");

// Laptops with two GPUs otherwise render on the low-power integrated chip; ask for the
// discrete one (e.g. NVIDIA) so the 3D scenes stay smooth.
app.commandLine.appendSwitch("force_high_performance_gpu");

const SONY_UUIDS = ["956c7b26-d49a-4ba8-b03f-b17d393cb6e2", "96cc203e-5068-46ad-b32d-e316f5e069ba"];

let win = null;
let bridge = null;
let bridgeBuf = "";

// Developer aid (see runScriptedSnapshots): it runs any script it is given, so the installed app ignores it.
const STEPS_FILE = app.isPackaged ? null : process.env.XM6_STEPS_FILE;

function bridgeDir() {
  const packed = path.join(process.resourcesPath || "", "bridge");
  return fs.existsSync(packed) ? packed : path.join(__dirname, "..", "bridge");
}
// The installed app ships a precompiled HeadsetBridge.exe; a source checkout without it falls back to
// compiling SonyBridge.cs through Windows PowerShell.
function bridgeCommand() {
  const dir = bridgeDir();
  const exe = path.join(dir, "HeadsetBridge.exe");
  if (fs.existsSync(exe) || app.isPackaged) return [exe, []];
  return [powershell(), ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-File", path.join(dir, "bridge.ps1")]];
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
  // The program is missing or blocked (an antivirus can remove it): say so instead of crashing.
  bridge.on("error", (e) => {
    bridge = null;
    if (win && !win.isDestroyed()) win.webContents.send("bridge:line", `EXIT ${e.code || "failed"}`);
  });
  bridge.stdin.on("error", () => {});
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
  if (STEPS_FILE) runScriptedSnapshots(win, STEPS_FILE);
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

// The window only ever shows index.html: no other page, no pop-ups, no embedded pages. Links open in the browser.
app.on("web-contents-created", (_e, contents) => {
  contents.on("will-navigate", (event) => event.preventDefault());
  contents.on("will-redirect", (event) => event.preventDefault());
  contents.on("will-attach-webview", (event) => event.preventDefault());
  contents.setWindowOpenHandler(({ url }) => {
    if (linkAllowed(url)) shell.openExternal(url);
    return { action: "deny" };
  });
});

/** ipcMain.handle, but only the app's own page may call it. */
const handle = (channel, fn) => ipcMain.handle(channel, (event, ...args) => {
  if (!win || event.sender !== win.webContents || !event.senderFrame || event.senderFrame.parent) throw new Error("Not allowed");
  return fn(event, ...args);
});

app.whenReady().then(() => {
  const ses = session.defaultSession;

  // Web Serial fallback: pick the Sony RFCOMM service automatically when Chromium lists it.
  ses.on("select-serial-port", (event, portList, _wc, callback) => {
    event.preventDefault();
    const sony = portList.find((p) => SONY_UUIDS.includes(String(p.bluetoothServiceClassId || "").toLowerCase()));
    portList = portList.filter(serialAllowed);
    if (win) win.webContents.send("serial:ports", portList.map((p) => ({ id: p.portId, name: p.displayName || p.portName, uuid: p.bluetoothServiceClassId })));
    callback(sony ? sony.portId : portList[0] ? portList[0].portId : "");
  });
  ses.setPermissionCheckHandler((_wc, permission) => PERMISSIONS.has(permission));
  ses.setPermissionRequestHandler((_wc, permission, callback) => callback(PERMISSIONS.has(permission))); // without this Electron says yes to everything
  // USB HID: only the gaming headset dongles listed in hid-allow.cjs; every other HID device (mice, keyboards) is refused.
  ses.setDevicePermissionHandler((details) => (details.deviceType === "serial" && serialAllowed(details.device)) || (details.deviceType === "hid" && hidAllowed(details.device)));
  ses.on("select-hid-device", (event, details, callback) => {
    event.preventDefault();
    const found = details.deviceList.find(hidAllowed);
    callback(found ? found.deviceId : null);
  });

  handle("bridge:start", () => startBridge());
  handle("bridge:send", (_e, line) => {
    if (!bridge || !bridgeLineAllowed(line)) return false;
    bridge.stdin.write(line + "\n");
    return true;
  });
  // Read a bundled asset (3D models) from the project's assets folder, never outside it.
  handle("asset:read", async (_e, rel) => {
    // Installed: resources/assets next to the app; from source: the project's assets folder.
    const packed = path.join(process.resourcesPath || "", "assets");
    const file = assetPath(fs.existsSync(packed) ? packed : path.join(__dirname, "..", "assets"), rel);
    if (!file) throw new Error("Not a bundled 3D model");
    return fs.promises.readFile(file);
  });
  handle("app:info", () => ({ platform: process.platform, version: app.getVersion(), electron: process.versions.electron }));

  const sharing = require("./sharing.cjs").createSharing({
    ...require("../dist/compatibility.json"),
    file: path.join(app.getPath("userData"), "compatibility-consent.json"),
    version: app.getVersion(),
    confirm: async (origin) => (await dialog.showMessageBox(win, {
      type: "question", buttons: ["Keep off", "Turn on sharing"], defaultId: 0, cancelId: 0,
      message: "Automatically share headset compatibility summaries?",
      detail: "For current and future real connections, Headset Studio will send the catalogue model and match type, app version, connection type and result, firmware major version, protocol, EQ band count and names of successful or failed feature reads to " + origin +
        ". The server sees your IP during delivery. The collector keeps counts for up to three calendar months. Turn sharing off anytime under Compatibility.",
    })).response === 1,
  });
  handle("sharing:status", sharing.status);
  handle("sharing:change", (_e, on) => sharing.change(on));
  handle("sharing:send", (_e, report) => sharing.send(report));

  require("./ldac.cjs")({ handle });
  handle("update:install", () => { if (updateReady) updater.quitAndInstall(true, true); });

  createWindow();
  require("./tray.cjs").installTray({
    Tray, Menu, win, handle, icon: path.join(__dirname, "..", "dist", "tray.ico"), quit: () => app.quit(),
  });
  setupAutoUpdate();
});

// Auto-update from GitHub Releases (installed app only). Downloads in the background, then the renderer
// offers "Restart to update"; otherwise the update installs the next time the app quits.
// The portable version never updates: the update is the installer, which would install the app.
let updater = null;
let updateReady = false;
function setupAutoUpdate() {
  // The Microsoft Store version is updated by the Store itself.
  if (!app.isPackaged || process.windowsStore || process.env.PORTABLE_EXECUTABLE_DIR) return;
  try {
    ({ autoUpdater: updater } = require("electron-updater"));
  } catch (e) {
    console.warn("Auto-update unavailable:", e.message);
    return;
  }
  updater.autoDownload = true;
  updater.autoInstallOnAppQuit = true;
  updater.allowDowngrade = false; // never swap a fixed version for an older one
  updater.allowPrerelease = false;
  updater.disableWebInstaller = true;
  updater.requestHeaders = UPDATE_HEADERS;
  const send = (state, extra = {}) => { if (win && !win.isDestroyed()) win.webContents.send("update:state", { state, ...extra }); };
  updater.on("update-available", (i) => send("downloading", { version: i.version }));
  updater.on("update-downloaded", (i) => { updateReady = true; send("ready", { version: i.version }); });
  updater.on("error", (e) => console.warn("Update check failed:", e && e.message));
  const check = () => updater.checkForUpdates().catch(() => {});
  setTimeout(check, 8000);
  setInterval(check, 6 * 60 * 60 * 1000);
}

app.on("window-all-closed", () => {
  if (bridge) { try { bridge.stdin.write("QUIT\n"); } catch {} setTimeout(() => bridge && bridge.kill(), 400); }
  app.quit();
});
