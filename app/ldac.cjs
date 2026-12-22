// For the LDAC setup guide: a read-only look at this PC. Returns the names of the sound outputs and whether
// Windows' installed apps list "Alternative A2DP Driver" (the name its maker's FAQ gives). Changes nothing.
const { execFile } = require("node:child_process");
const { powershell } = require("./security.cjs");

const SCRIPT = [
  "$ErrorActionPreference='SilentlyContinue'",
  "[Console]::OutputEncoding=[Text.Encoding]::UTF8",
  // {0.0.0.…} are playback endpoints ({0.0.1.…} are microphones).
  "$o=@(Get-PnpDevice -Class AudioEndpoint -PresentOnly | Where-Object InstanceId -like '*{0.0.0.*' | ForEach-Object FriendlyName)",
  "$k='SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*'",
  "$d=@(Get-ItemProperty \"HKLM:\\$k\",\"HKCU:\\$k\" | Where-Object DisplayName -like 'Alternative A2DP Driver*').Count -gt 0",
  "@{outputs=$o;driver=$d} | ConvertTo-Json -Compress",
].join(";");

module.exports = ({ handle }) => handle("ldac:detect", () => new Promise((resolve) => {
  if (process.platform !== "win32") return resolve(null);
  // Base64 keeps the quotes in the script intact.
  execFile(powershell(), ["-NoProfile", "-NonInteractive", "-EncodedCommand", Buffer.from(SCRIPT, "utf16le").toString("base64")],
    { windowsHide: true, timeout: 20_000 }, (err, stdout) => {
      try { resolve(err ? null : JSON.parse(stdout)); } catch { resolve(null); }
    });
}));
