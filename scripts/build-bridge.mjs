// Compiles the native Bluetooth bridge into bridge/HeadsetBridge.exe with the C# compiler that ships with
// the .NET Framework on every Windows install, so users never compile code at runtime.
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

if (process.platform !== "win32") { console.log("build-bridge: skipped (Windows only)"); process.exit(0); }
const windir = process.env.WINDIR || "C:\\Windows";
const csc = [path.join(windir, "Microsoft.NET", "Framework64", "v4.0.30319", "csc.exe"), path.join(windir, "Microsoft.NET", "Framework", "v4.0.30319", "csc.exe")].find(existsSync);
if (!csc) { console.error("build-bridge: csc.exe not found (.NET Framework 4.x)"); process.exit(1); }
const out = path.join("bridge", "HeadsetBridge.exe");
execFileSync(csc, ["/nologo", "/optimize+", "/target:exe", "/platform:anycpu", `/out:${out}`, path.join("bridge", "SonyBridge.cs"), path.join("bridge", "Program.cs")], { stdio: "inherit" });
console.log("build-bridge: wrote " + out);
