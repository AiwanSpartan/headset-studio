// Compiles the native Bluetooth bridge into bridge/HeadsetBridge.exe with the C# compiler that ships with
// the .NET Framework on every Windows install, so users never compile code at runtime.
//
// Bluetooth LE (GATT) support uses the Windows Runtime. Every Windows 10/11 install has what it needs: the
// metadata in C:\Windows\System32\WinMetadata and the .NET Framework's System.Runtime.dll and System.Runtime.InteropServices.WindowsRuntime.dll, so no
// Windows SDK is required (WinRT async calls are awaited with their Completed handlers). If any of those is missing, the bridge is still built, without Bluetooth LE.
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

if (process.platform !== "win32") { console.log("build-bridge: skipped (Windows only)"); process.exit(0); }
const windir = process.env.WINDIR || "C:\\Windows";
const fw = [path.join(windir, "Microsoft.NET", "Framework64", "v4.0.30319"), path.join(windir, "Microsoft.NET", "Framework", "v4.0.30319")].find((d) => existsSync(path.join(d, "csc.exe")));
if (!fw) { console.error("build-bridge: csc.exe not found (.NET Framework 4.x)"); process.exit(1); }
const csc = path.join(fw, "csc.exe");
const out = path.join("bridge", "HeadsetBridge.exe");

const winmd = ["Windows.Devices", "Windows.Foundation", "Windows.Storage"].map((n) => path.join(windir, "System32", "WinMetadata", n + ".winmd"));
const netRefs = [path.join(fw, "System.Runtime.dll"), path.join(fw, "System.Runtime.InteropServices.WindowsRuntime.dll")];
const bleRefs = [...winmd, ...netRefs];
const ble = bleRefs.every(existsSync);
if (!ble) console.warn("build-bridge: Windows Runtime metadata not found, building without Bluetooth LE (missing: " + bleRefs.filter((f) => !existsSync(f)).join(", ") + ")");

const args = ["/nologo", "/optimize+", "/target:exe", "/platform:anycpu", `/out:${out}`];
if (ble) args.push("/define:BLE", ...bleRefs.map((r) => `/reference:${r}`));
args.push(path.join("bridge", "SonyBridge.cs"), path.join("bridge", "Program.cs"));
execFileSync(csc, args, { stdio: "inherit" });
console.log("build-bridge: wrote " + out + (ble ? " (RFCOMM + Bluetooth LE)" : " (RFCOMM only)"));
