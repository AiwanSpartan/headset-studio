// Samsung Galaxy Buds session. The earbuds push their status as soon as the link opens and again whenever
// something changes, so there is nothing to poll: the session listens, answers with the "manager info"
// message the Galaxy Wearable app sends, and writes settings one at a time with a short gap between them.
// Exposes the same surface as the other sessions (on / state / known / send / sendRaw / start / close).

import { encode, Parser, hex } from "./framing.js";
import { specOf, decode, Set as Cmd, MSG } from "./commands.js";

export const DEFAULT_STATE = Object.freeze({
  connected: false,
  ready: false,
  revision: null,
  batteryL: null,
  batteryR: null,
  batteryCase: null,
  chargingL: false,
  chargingR: false,
  chargingCase: false,
  twsConnected: true,
  mainSide: "R",
  wearL: "disconnected",
  wearR: "disconnected",
  noise: "off", // "off" | "anc" | "ambient" | "adaptive"
  noiseMode: 0,
  ambientOn: false,
  ancOn: false,
  ambientVolume: 0,
  voiceFocus: false,
  extraLoud: false,
  ambientCustom: false,
  ambientL: 0,
  ambientR: 0,
  ambientTone: 2,
  ancLevel: 0,
  ancOneBud: false,
  detectConv: false,
  detectSecs: 1,
  eqOn: false,
  eqPreset: 2,
  customEq: [0, 0, 0, 0, 0, 0, 0, 0, 0],
  touchLock: false,
  touchL: "voice",
  touchR: "voice",
  gestureSingle: true,
  gestureDouble: true,
  gestureTriple: true,
  gestureHold: true,
  gestureDoubleCall: true,
  gestureHoldCall: true,
  cycleL: "ancOff",
  cycleR: "ancOff",
  seamless: true,
  gameMode: false,
  sidetone: false,
  doubleTapVolume: false,
  extraClearCall: false,
  balance: 16,
});

/** Message ids this app refuses to send, whatever calls sendRaw: firmware update, reset, reboot, power off, find my earbuds. */
export const BLOCKED_IDS = new Set([80, 82, 83, 160, 161, 166, ...Array.from({ length: 15 }, (_, i) => 176 + i)]);

const SEND_GAP = 70; // ms between writes
const STATUS_WAIT = 1800; // ms to wait for the earbuds' own status before nudging them
const READY_WAIT = 4500;

export class SamsungSession {
  constructor(transport, modelId = "samsung-generic") {
    this.t = transport;
    this.spec = specOf(modelId);
    this.parser = new Parser({ legacy: this.spec.legacy });
    this.queue = [];
    this.timer = null;
    this.timers = [];
    this.listeners = { state: [], log: [], frame: [] };
    this.state = structuredClone({ ...DEFAULT_STATE });
    this.known = new Set();
    this.t.onData((bytes) => this._onBytes(bytes));
  }

  on(evt, fn) { this.listeners[evt].push(fn); return () => (this.listeners[evt] = this.listeners[evt].filter((f) => f !== fn)); }
  _emit(evt, arg) { for (const f of this.listeners[evt]) { try { f(arg); } catch (e) { console.error(e); } } }
  log(kind, text) { this._emit("log", { kind, text, time: new Date() }); }

  patch(p, fromDevice = true) {
    Object.assign(this.state, p);
    if (fromDevice) for (const k of Object.keys(p)) this.known.add(k);
    this._emit("state", { patch: p, state: this.state, fromDevice });
  }

  start() {
    this.patch({ connected: true, ready: false }, false);
    // The earbuds normally send their status unprompted. If they stay quiet, tell them who we are.
    this.timers.push(setTimeout(() => { if (!this.state.ready) this.send(Cmd.managerInfo()); }, STATUS_WAIT));
    this.timers.push(setTimeout(() => { if (!this.state.ready) { this.log("warn", "The earbuds have not sent their status yet"); this.patch({ ready: true }, false); } }, READY_WAIT));
  }

  /** Queue one request or a list of them. A newer request replaces an older queued one with the same key. */
  send(r) {
    for (const item of Array.isArray(r) ? r : [r]) {
      if (BLOCKED_IDS.has(item.id)) { this.log("err", `Refusing to send message ${item.id}`); continue; }
      if (item.key) this.queue = this.queue.filter((q) => q.key !== item.key);
      this.queue.push(item);
    }
    this._pump();
  }

  sendRaw(id, payload = []) { this.send({ id, payload, label: "raw", key: "raw" + Math.random() }); }

  _pump() {
    if (this.timer || !this.queue.length) return;
    const r = this.queue.shift();
    const pkt = encode(r.id, r.payload, { legacy: this.spec.legacy });
    this.log("tx", `${r.label}  ·  ${r.id}  ${hex(r.payload)}`);
    this._emit("frame", { dir: "tx", bytes: pkt });
    Promise.resolve(this.t.send(pkt)).catch((e) => this.log("err", "write failed: " + e.message));
    this.timer = setTimeout(() => { this.timer = null; this._pump(); }, SEND_GAP);
  }

  _onBytes(bytes) {
    for (const m of this.parser.push(bytes)) {
      if (m.error) {
        if (m.raw.some((b) => b !== 0)) this.log("err", `${m.error}: ${hex(m.raw.slice(0, 32))}`);
        continue;
      }
      this._emit("frame", { dir: "rx", frame: m });
      let d = null;
      try { d = decode(this.spec, m.id, m.payload); } catch (e) { this.log("err", `message ${m.id}: ${e.message}`); }
      if (!d) { this.log("rx", `message ${m.id}  ${hex(m.payload.slice(0, 24))}${m.payload.length > 24 ? " …" : ""}`); continue; }
      this.log("rx", `${d.name}  ·  ${m.id}  ${hex(m.payload.slice(0, 24))}${m.payload.length > 24 ? " …" : ""}`);
      if (Object.keys(d.patch).length) this.patch(d.patch);
      if (m.id === MSG.EXTENDED_STATUS_UPDATED) {
        if (!this.state.ready) this.patch({ ready: true }, false);
        this.send(Cmd.managerInfo()); // like the Galaxy Wearable app after every status message
      }
    }
  }

  close() {
    clearTimeout(this.timer);
    this.timer = null;
    for (const t of this.timers) clearTimeout(t);
    this.timers = [];
    this.queue = [];
    this.patch({ connected: false, ready: false }, false);
  }
}
