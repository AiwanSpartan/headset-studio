// What the window is allowed to do. The page draws names that come from Bluetooth devices, so the main process checks
// everything it asks for instead of trusting it. Pure functions, covered by scripts/test-safety.mjs.
const path = require("node:path");

/** Browser permissions the app uses. Everything else (camera, microphone, location, notifications, ...) is refused. */
const PERMISSIONS = new Set(["serial", "hid", "clipboard-sanitized-write"]);

/** Websites a button or link in the app may open in the browser. Add a host here when adding a link. */
const LINK_HOSTS = new Set(["github.com", "sketchfab.com", "fiio.com", "www.fiio.com", "www.bluetoothgoodies.com"]);
function linkAllowed(url) {
  let u;
  try { u = new URL(String(url)); } catch { return false; }
  return u.protocol === "https:" && !u.username && !u.password && !u.port && LINK_HOSTS.has(u.hostname);
}

// The commands transports.js sends to HeadsetBridge.exe (see bridge/SonyBridge.cs).
const UUID = "[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}";
const BRIDGE = [
  /^(?:LIST|CLOSE)$/,
  new RegExp(`^CONNECT [0-9a-f]{12}(?: ${UUID}(?:,${UUID})*)?$`, "i"),
  new RegExp(`^BLECONNECT [0-9a-f]{12} ${UUID} ${UUID} ${UUID}(?: (?:[0-9a-f]{2})+)?$`, "i"),
  /^TX(?:NR)?(?: [0-9a-f]{2})+$/i,
];
const bridgeLineAllowed = (line) => typeof line === "string" && line.length <= 16384 && BRIDGE.some((re) => re.test(line));

/** The full path of a bundled 3D model, or null for anything outside `base` or of another type. */
function assetPath(base, rel) {
  const file = path.resolve(base, String(rel));
  return file.startsWith(path.resolve(base) + path.sep) && /\.(?:glb|bin)$/i.test(file) ? file : null;
}

/** Web Serial fallback: headsets are Bluetooth ports, so a USB gadget (a microcontroller, a GPS, ...) is never offered. */
const serialAllowed = (port) => !!port && !/^(?:USB|FTDIBUS)\\/i.test(String(port.deviceInstanceId || ""));

/** Windows' own PowerShell by full path: a bare "powershell.exe" is looked up in the current folder first. */
const powershell = () => path.join(process.env.SystemRoot || "C:\\Windows", "System32", "WindowsPowerShell", "v1.0", "powershell.exe");

/** electron-updater adds a permanent random id for each install to every update request. The app has no staged rollouts, so all copies send this one. */
const UPDATE_HEADERS = { "x-user-staging-id": "00000000-0000-0000-0000-000000000000" };

module.exports = { PERMISSIONS, LINK_HOSTS, linkAllowed, bridgeLineAllowed, assetPath, serialAllowed, powershell, UPDATE_HEADERS };
