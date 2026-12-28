import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { mock } from "node:test";
import { installTray } from "../app/tray.cjs";
import { batteryStatus, startTray } from "../src/renderer/tray.js";
import { deviceId, knownDevices } from "../src/renderer/devices.js";
import { summary } from "../src/renderer/compatibility.js";

const storage = new Map();
globalThis.localStorage = {
  getItem: k => storage.get(k) ?? null,
  setItem: (k, v) => storage.set(k, String(v)),
  removeItem: k => storage.delete(k),
};
let finishInfo;
globalThis.window = { native: {
  onBridgeLine() {}, bridgeSend: async () => true,
  info: () => new Promise(resolve => { finishInfo = resolve; }),
} };
const { actions, store, subscribe, log } = await import("../src/renderer/store.js");
const { buildLog, buildReport } = await import("../src/renderer/ui/report.js");
const { bridge } = await import("../src/renderer/transports.js");
bridge.ready = Promise.resolve();
window.native.bridgeSend = async () => false;
await assert.rejects(bridge.list(), /unavailable/);
await assert.rejects(bridge.connect("001122334455"), /unavailable/);
window.native.bridgeSend = async () => true;
const listing = bridge.list();
await Promise.resolve();
bridge._line("EXIT 1");
await assert.rejects(listing, /stopped/);
bridge.ready = Promise.resolve();
const mismatch = bridge.connect("001122334455");
await Promise.resolve();
bridge._line("CONNECTED 112233445566 service");
await assert.rejects(mismatch, /paired device changed/);
assert.equal(bridge.handlers.size, 0);
let opens = 0;
bridge.connect = async () => { opens++; return "service"; };
const first = { kind: "native", address: "112233445566", name: "WH-1000XM6", model: "xm6" };
const second = { kind: "native", address: "AA0022334455", name: "WH-1000XM5" };
const renamed = { ...first, name: "My work headset" };
storage.set("xm6.lastDevice", JSON.stringify(renamed));
assert.equal(actions.lastDevice().id, deviceId(first));
assert(!storage.has("xm6.lastDevice"));
storage.set("xm6.lastDevice", JSON.stringify(renamed));
storage.set("studio.homeSel", "dev:" + deviceId(first));
actions.forget(deviceId(first));
assert.equal(actions.lastDevice(), null);
assert(!JSON.stringify([...storage]).includes(first.address));
for (const target of [renamed, { ...first, name: "Keyboard" }, { ...first, kind: "invalid" }, { kind: "hid", model: "xm6" }]) {
  assert.equal(await actions.connect(target), false);
  assert.equal(summary(store, "0.4.3"), null);
}
assert.equal(opens, 0);

let menu, tray, listener, handleState, hidden = false;
const balloons = [], states = [];
class Tray extends EventEmitter {
  constructor() { super(); tray = this; }
  setContextMenu(items) { menu = items; }
  setToolTip(text) { this.tip = text; }
  displayBalloon(b) { balloons.push(b); }
  destroy() { this.destroyed = true; }
}
const win = Object.assign(new EventEmitter(), {
  isDestroyed: () => false, isMinimized: () => false, show: () => { hidden = false; }, hide: () => { hidden = true; }, focus() {},
  webContents: { send(key, value) { assert.equal(key, "tray:action"); listener(value); } },
});
installTray({ win, Tray, Menu: { buildFromTemplate: t => t }, handle(key, fn) { assert.equal(key, "tray:state"); handleState = fn; } });
const stop = startTray({ store, subscribe, actions, native: {
  onTrayAction(fn) { listener = fn; return () => {}; },
  trayState: async data => { states.push(data); return handleState(null, data); },
} });
const item = name => menu.find(i => i.label === name);
const threshold = value => item("Low battery alert").submenu.find(i => i.label === value).click();
item("Hide to tray").click();
assert(hidden);
tray.emit("click");
assert(!hidden);
const connected = [];
subscribe(st => { if (st.conn.status === "connected") connected.push(st.conn.deviceId); });
assert(await actions.connect({ ...renamed, manualModel: true }));
assert.equal(actions.lastDevice().manualModel, true);
assert(!item("Noise control"));
assert.equal(states.at(-1).battery, null);
const old = store.session;
old.patch({ battery: 93, firmware: "1.0.0", noiseMode: "anc" });
assert.equal(summary(store, "0.4.3").match, "selected");
const oldAmbient = item("Noise control").submenu.find(i => i.label === "Ambient sound");
oldAmbient.click();
assert.equal(store.state.noiseMode, "ambient");
log("info", "first-session-marker");
const report = buildReport();
const boundary = connected.length;
assert(await actions.connect(second));
assert(connected.slice(boundary).every(id => id === deviceId(second)));
const s = store.session;
s.patch({ battery: 22, firmware: "2.0.0", noiseMode: "off" });
oldAmbient.click();
old.patch({ battery: 3, firmware: "9.0.0" });
old.log("info", "late-old-marker");
assert.equal(store.state.noiseMode, "off");
assert.equal(store.state.battery, 22);
assert.deepEqual(knownDevices().map(d => [d.battery.pct, d.firmware]), [[22, "2.0.0"], [93, "1.0.0"]]);
assert.doesNotMatch(buildLog(), /first-session-marker|late-old-marker/);
finishInfo({ version: "0.4.3" });
assert.match(await report, /Firmware: 1\.0\.0/);
assert.doesNotMatch(await report, /My work headset|WH-1000XM5|2\.0\.0/);
assert.equal(balloons.length, 0);
assert.match(tray.tip, /22%/);
s.patch({ battery: 20, charging: true });
assert.equal(balloons.length, 0);
s.patch({ charging: false });
s.patch({ battery: 19 });
s.patch({ battery: 21 });
s.patch({ battery: 20 });
assert.equal(balloons.length, 1);
assert.match(balloons[0].content, /20%/);
// A real link drop schedules a fresh handshake. Neither delayed commands nor
// another low battery warning should follow the old session into the new one.
mock.timers.enable({ apis: ["setTimeout"] });
bridge.closeCb("lost");
assert.equal(store.conn.deviceId, null);
assert(store.reconnectToken);
mock.timers.tick(2500);
await new Promise(resolve => setImmediate(resolve));
assert.equal(store.conn.status, "connected");
assert.equal(store.conn.deviceId, deviceId(second));
assert.notEqual(store.session, s);
assert.equal(store.reconnectToken, null);
store.session.patch({ battery: 17 });
assert.equal(balloons.length, 1);
store.session.patch({ battery: 29 });
store.session.patch({ battery: 10 });
assert.equal(balloons.length, 2);
threshold("Off");
assert.equal(storage.get("studio.lowBattery"), "0");
store.session.patch({ battery: 0 });
assert.equal(balloons.length, 2);
assert.doesNotMatch(JSON.stringify(states), /My work headset|112233445566|aa0022334455/i);
const buds = state => batteryStatus("liberty", { state, known: new Set(Object.keys(state)) });
assert.equal(buds({ caseBattery: 0 }).remaining, null);
assert.equal(buds({ batteryL: 0, chargingL: true, batteryR: 1 }).remaining, 20);
assert.equal(buds({ batteryL: 0, chargingL: true }).remaining, null);
assert.equal(buds({ batteryR: 0 }).remaining, 0);
bridge.closeCb("lost");
assert.equal(store.conn.deviceId, null);
assert(store.reconnectToken);
actions.forget(deviceId(second));
assert.equal(store.reconnectToken, null);
const attempts = opens;
mock.timers.tick(60000);
await new Promise(resolve => setImmediate(resolve));
assert.equal(opens, attempts);
mock.timers.reset();
assert.equal(actions.lastDevice().id, deviceId(first));
threshold("20%");
assert(await actions.connect({ kind: "demo", model: "xm6" }));
store.session.patch({ battery: 5 });
assert(!item("Disconnect headset"));
assert.equal(balloons.length, 2);
await actions.disconnect();
let complete;
bridge.connect = () => new Promise(resolve => { complete = resolve; });
const delayed = actions.connect(first);
await new Promise(resolve => setImmediate(resolve));
assert.equal(await actions.connect(second), false);
actions.forget(deviceId(first));
complete("service");
assert.equal(await delayed, false);
assert.equal(store.session, null);
assert.equal(actions.lastDevice(), null);
stop();
win.emit("closed");
assert(tray.destroyed);
console.log("Desktop checks passed. Device history, connection isolation, report snapshots, tray actions and battery alerts.");
process.exit(0);
