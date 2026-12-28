// Security, privacy and support-level rules: what the window may do, what a public report may contain, and that the app
// and the website describe each model the same way. Run by `npm test`.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { MODELS, SUPPORT, modelInfo, modelForName, supportOf, supportOfDevice, canConnect, previewModels, unsupportedModels, pairedGroups, searchModels } from "../src/renderer/models.js";
import { HIDDEN, blankText, isFactoryName, publicLog, publicState, redact, secretsOf } from "../src/renderer/report-privacy.js";
import { comparison } from "../src/site/comparison.js";
import * as FAKE from "../src/protocol/soundcore/fake-device.js";
import { hex } from "../src/protocol/framing.js";

const require = createRequire(import.meta.url);
const sec = require("../app/security.cjs");
let passed = 0;
const ok = (name) => { passed++; console.log("  ✓", name); };
const filesIn = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((f) => f.isFile() && /\.(js|cjs|html)$/.test(f.name)).map((f) => path.join(f.parentPath, f.name));
const main = readFileSync("app/main.cjs", "utf8");

/* ---------------------------------------------------------------- security */
{
  for (const p of ["media", "geolocation", "notifications", "clipboard-read", "openExternal", "usb", "fileSystem", "midi", "display-capture"]) assert.ok(!sec.PERMISSIONS.has(p), p);
  assert.match(main, /setPermissionRequestHandler/);
  assert.match(main, /setPermissionCheckHandler/);
  for (const setting of ["contextIsolation: true", "nodeIntegration: false", "sandbox: true"]) assert.ok(main.includes(setting), setting);
  assert.doesNotMatch(main.replace("const handle = (channel, fn) => ipcMain.handle(", ""), /ipcMain\.(handle|on)\(/, "every channel checks who is calling");
  ok("window: only the permissions the app needs, every channel checks its caller");
}
{
  for (const bad of ["http://github.com/x", "file:///C:/Windows/System32/calc.exe", "javascript:alert(1)", "ms-settings:bluetooth", "https://github.com.evil.example/", "https://evil.example/?github.com", "https://a@github.com/", "https://github.com:8443/", "", null]) assert.ok(!sec.linkAllowed(bad), String(bad));
  const links = filesIn("src/renderer").flatMap((f) => readFileSync(f, "utf8").replace(/^\s*(\/\/|\*).*$/gm, "").match(/https:\/\/[^\s"'`<>)\\]+/g) || []);
  assert.ok(links.length >= 5);
  for (const l of links) assert.ok(sec.linkAllowed(l), `${l} opens: add its host to LINK_HOSTS`);
  ok("links: only https to the listed sites, and every link in the app is listed");
}
{
  const u = "956c7b26-d49a-4ba8-b03f-b17d393cb6e2";
  for (const good of ["LIST", "CLOSE", "CONNECT 0123456789ab", `CONNECT 0123456789AB ${u},${u}`, `BLECONNECT 0123456789AB ${u} ${u} ${u}`, `BLECONNECT 0123456789AB ${u} ${u} ${u} 4a424c`, "TX " + hex([1, 2, 255]), "TXNR 00"]) assert.ok(sec.bridgeLineAllowed(good), good);
  for (const bad of ["QUIT", "LIST\nTX 00", "LIST\n", "TX", "TX zz", "TX 0", "CONNECT", "CONNECT ..\\x", `CONNECT 0123456789ab ${u} extra`, "RUN calc", "", null, { toString: () => "LIST" }, "TX" + " 00".repeat(9000)]) assert.ok(!sec.bridgeLineAllowed(bad), String(bad).slice(0, 40));
  // Every service and characteristic in the catalogue fits the rule, or that model could no longer connect.
  for (const m of Object.values(MODELS)) {
    if (m.driver !== "hid" && m.uuids?.length) assert.ok(sec.bridgeLineAllowed(`CONNECT 0123456789ab ${m.uuids.join(",")}`), m.id);
    const b = m.ble;
    if (b?.service) assert.ok(sec.bridgeLineAllowed(`BLECONNECT 0123456789AB ${b.service} ${b.notify || b.response} ${b.write || b.request}`), m.id);
  }
  ok("Bluetooth bridge: only its own commands get through, for every model in the catalogue");
}
{
  const base = path.resolve("assets");
  assert.equal(sec.assetPath(base, "meshes/overear.bin"), path.join(base, "meshes", "overear.bin"));
  for (const bad of ["../package.json", "..\\..\\x.glb", "C:\\Windows\\x.bin", "meshes/../../x.bin", "models/readme.txt", "", "../assets-other/x.glb"]) assert.equal(sec.assetPath(base, bad), null, bad);
  assert.ok(sec.serialAllowed({ deviceInstanceId: "BTHENUM\\{956c7b26}_X" }) && sec.serialAllowed({}));
  assert.ok(!sec.serialAllowed({ deviceInstanceId: "USB\\VID_2341&PID_0043\\1" }) && !sec.serialAllowed(null));
  if (process.platform === "win32") assert.ok(path.isAbsolute(sec.powershell()));
  for (const f of filesIn("app")) assert.doesNotMatch(readFileSync(f, "utf8"), /["']powershell\.exe["'],\s*\[/, f);
  ok("files and ports: models only from assets/, no USB serial gadgets, PowerShell by full path");
}
{
  assert.match(main, /allowDowngrade = false/);
  assert.match(main, /requestHeaders = UPDATE_HEADERS/);
  // The id electron-updater would send for this install must be replaced by the shared one.
  const { AppUpdater } = require("electron-updater/out/AppUpdater.js");
  const sent = AppUpdater.prototype.computeFinalHeaders.call({ requestHeaders: sec.UPDATE_HEADERS }, { "x-user-staging-id": "a-permanent-id" });
  assert.deepEqual(sent, { "x-user-staging-id": "00000000-0000-0000-0000-000000000000" });
  const { build } = require("../package.json");
  assert.deepEqual(build.electronFuses, { runAsNode: false, enableNodeOptionsEnvironmentVariable: false, enableNodeCliInspectArguments: false, enableEmbeddedAsarIntegrityValidation: true, onlyLoadAppFromAsar: true });
  assert.match(main, /STEPS_FILE = app\.isPackaged \? null/);
  ok("updates: no downgrades, no id per install, and the installed app can't be started as a script runner");
}

/* ---------------------------------------------------------------- privacy */
const address = "f8:4e:17:12:34:56";
const utf8 = (t) => hex([...new TextEncoder().encode(t)]);
{
  const xm6 = modelInfo("xm6");
  for (const n of ["WH-1000XM6", "LE_WH-1000XM6", "Sony WH-1000XM6"]) assert.ok(isFactoryName(n, xm6), n);
  for (const n of ["Sam's WH-1000XM6", "Sam", "WH-1000XM6 Sam", "", null]) assert.ok(!isFactoryName(n, xm6), String(n));
  assert.ok(!isFactoryName("WF-SOMETHING", modelInfo("sony-generic")), "an unlisted model's name is never assumed to be the maker's");
  ok("report: a name somebody chose is told apart from the model's own name");
}
for (const name of ["Sam's XM6", "Łukasz słuchawki", "山田のヘッドホン", "🎧 Bo Li"]) {
  const model = modelInfo("liberty");
  const state = { firmware: "1.2.3", serial: "3947A1B2C3D4E5F6", deviceName: name, battery: 80, eqBands: [120, 120, 120], other: { peerName: "Kim's phone" } };
  const secrets = secretsOf({ conn: { name, address: address.replace(/:/g, "") }, state, model });
  const wide = [...Buffer.from(name, "utf16le")];
  const logs = [
    `rx name  ·  05 12 ${utf8(name)} 01`, `rx cut  ·  05 12 ${utf8(name).split(" ").slice(0, 7).join(" ")} …`, `rx wide  ·  ${hex(wide)}`,
    `rx serial  ·  01 ${utf8(state.serial)} 00`, `rx peer  ·  02 0b ${utf8("Kim's phone")}`, `info Reconnecting to ${name}`,
    `rx addr  ·  09 ${address.replace(/:/g, " ")} 01`, `rx addr  ·  09 ${address.split(":").reverse().join(" ")} 01`,
  ].map((text, i) => ({ kind: "rx", text, time: new Date(1e12 + i * 250) }));
  const report = redact(JSON.stringify(publicState(state)) + ` name ${name} serial ${state.serial} at ${address} ${address.replace(/:/g, "-")}`, secrets) + "\n" + publicLog(logs, secrets).join("\n");
  for (const leak of [name, state.serial, "Kim", address, address.replace(/:/g, ""), address.replace(/:/g, " "), address.split(":").reverse().join(" "), utf8(name), utf8(name).split(" ").slice(0, 7).join(" "), utf8(state.serial), utf8("Kim's"), hex(wide)])
    assert.ok(!report.toLowerCase().includes(leak.toLowerCase()), `"${leak}" stays out of the report:\n${report}`);
  assert.match(report, /"battery":80/);
  assert.match(report, /"firmware":"1\.2\.3"/);
  assert.match(report, /^\+0\.25s/m);
}
ok("report: names, serial numbers and addresses are hidden as text and as raw bytes");
{
  assert.equal(blankText("rx  ·  78 78 78 78 78 78"), "rx  ·  78 78 78 78 78 78");
  assert.equal(blankText("tx battery  ·  22 01 00 ff"), "tx battery  ·  22 01 00 ff");
  assert.equal(redact("service 956c7b26-d49a-4ba8-b03f-b17d393cb6e2", []), "service 956c7b26-d49a-4ba8-b03f-b17d393cb6e2");
  assert.equal(redact("Samsung Galaxy, by Sam", ["Sam"]), `Samsung Galaxy, by ${HIDDEN}`);
  ok("report: equalizer values, commands and service ids stay readable");
}
{
  const src = readFileSync("src/renderer/ui/report.js", "utf8");
  const link = src.match(/export const issueUrl = .*/)[0];
  assert.doesNotMatch(link, /store|conn|body|report=/, "the link holds only the catalogue's model name");
  assert.equal(src.match(/window\.open\(/g).length, 1);
  assert.match(src, /window\.open\(issueUrl\(M\), "_blank"\)/);
  assert.doesNotMatch(readFileSync("src/renderer/store.js", "utf8"), /log\([^)\n]*target\.(name|address)/, "names and addresses stay out of the log");
  ok("report: nothing from the headset goes into the GitHub link");
}

{
  const samples = Object.entries(FAKE).filter(([name]) => name.startsWith("SAMPLE_"));
  assert.ok(samples.length >= 6);
  for (const [name, bytes] of samples) {
    // A serial number is sent as text: four model characters, then twelve that belong to one device.
    const texts = String.fromCharCode(...bytes).match(/[0-9A-F]{16,}/g) || [];
    assert.equal(texts.length, 1, name);
    assert.match(texts[0], /0{12}$/, `${name}: no real serial number`);
  }
  ok("demos: simulated earbuds never show somebody's real serial number");
}

/* ---------------------------------------------------------------- support levels */
{
  const count = {};
  for (const id of Object.keys(MODELS).filter((id) => !MODELS[id].generic)) { // the website lists named models only
    const s = supportOf(id);
    assert.equal(s.label, comparison(modelInfo(id)).status, `${id}: the app and the website agree`);
    count[s.label] = (count[s.label] || 0) + 1;
  }
  assert.deepEqual(Object.keys(MODELS).filter((id) => supportOf(id) === SUPPORT.verified), ["xm6", "liberty"], "only models tested on real hardware are Verified");
  assert.equal(supportOf("maxwell").level, "unsupported");
  const seen = (name) => supportOfDevice(modelForName(name), { kind: "native", name });
  assert.equal(seen("WH-1000XM6").level, "verified");
  for (const n of ["Sam's headset", "Logitech K380", "Sony WF-9999"]) {
    assert.equal(modelForName(n), null);
    assert.equal(seen(n).level, "unsupported");
    assert.equal(canConnect(modelForName(n)), false);
  }
  assert.equal(supportOfDevice("xm6", { kind: "native", name: "Sam's headset" }).level, "experimental");
  console.log("   ", count);
  ok("support levels: the app and the website agree on every model");
}
{
  assert.equal(unsupportedModels().length, 39);
  assert.ok(previewModels().every((m) => canConnect(m.id)), "no demo of a model the app can't connect to");
  assert.deepEqual(searchModels("airpods", previewModels()), []);
  const g = pairedGroups(["AirPods Pro", "Sam's keyboard", "WF-1000XM5", "Redmi Buds 6", "WH-1000XM6", "JBL Flip 6", "soundcore Space One"].map((name) => ({ name })));
  assert.deepEqual(g.ready.map((d) => d.name), ["WF-1000XM5", "WH-1000XM6"]);
  assert.deepEqual(g.unsupported.map((d) => d.name).sort(), ["AirPods Pro", "JBL Flip 6", "Redmi Buds 6", "soundcore Space One"]);
  assert.deepEqual(g.other.map((d) => d.name), ["Sam's keyboard"]);
  const store = readFileSync("src/renderer/store.js", "utf8");
  assert.ok(store.indexOf('"UNSUPPORTED:"') < store.indexOf("openNative(target.address"), "refused before a connection is opened");
  for (const f of filesIn("src/renderer")) assert.doesNotMatch(readFileSync(f, "utf8"), /every control works/i, f);
  ok("catalogue: only models the app can connect to are offered; the rest are named as not supported");
}

/* ---------------------------------------------------------------- Store package */
{
  const { storeVersion } = require("./store-version.cjs");
  assert.equal(storeVersion("0.4.1"), "1.4.1.0", "the Store refuses versions that start with 0");
  assert.equal(storeVersion("1.0.0"), "2.0.0.0", "still higher than every 0.x package");
  ok("Store package: version accepted by the Store and always rising");
}
console.log(`\n${passed} safety checks passed`);
process.exit(0);
