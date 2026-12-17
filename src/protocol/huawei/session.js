// Huawei FreeBuds session. The earbuds answer each read with the same command and push a few changes on their own (battery, in-ear
// state, a mode change made with the buds' own button). The session asks everything the model has once at the start, writes
// settings one at a time with a short gap, and reads a setting back after the earbuds confirm it.
// Exposes the same surface as the other sessions (on / state / known / send / sendRaw / start / close).

import { encode, Parser, hex } from "./framing.js";
import { specOf, decode, Get, refusal, key, CMD } from "./commands.js";

export const DEFAULT_STATE = Object.freeze({
  connected: false,
  ready: false,
  firmware: null,
  hardware: null,
  deviceName: null,
  battery: null,
  batteryL: null,
  batteryR: null,
  batteryCase: null,
  chargingL: false,
  chargingR: false,
  chargingCase: false,
  wearL: null,
  wearR: null,
  noise: "off", // "off" | "anc" | "ambient"
  noiseRaw: null,
  ancLevel: "normal",
  awareLevel: "normal",
  eqPreset: null, // a preset key, or "custom"
  eqId: null,
  autoPause: false,
  preferQuality: false,
  latency: false,
  doubleL: "pause",
  doubleR: "next",
  doubleOptions: null,
  tripleL: "prev",
  tripleR: "prev",
  tripleOptions: null,
  holdL: "anc",
  holdR: "anc",
  cycleL: "offOnAware",
  cycleR: "offOnAware",
  swipe: "volume",
});

const SEND_GAP = 90; // ms between writes
const READBACK_WAIT = 250; // ms after a confirmed write before reading it back (low latency and sound quality take about a second)
const SLOW_READBACK = 1100;
const READ_TIMEOUT = 4500; // ms to wait for the first answers before moving on
const READY_WAIT = 6000;

const SLOW = new globalThis.Set([key(CMD.latency), key(CMD.qualityWrite)]);

export class HuaweiSession {
  constructor(transport, modelId = "huawei-generic") {
    this.t = transport;
    this.spec = specOf(modelId);
    this.parser = new Parser();
    this.queue = [];
    this.timer = null;
    this.timers = [];
    this.awaiting = new globalThis.Set();
    this.listeners = { state: [], log: [], frame: [] };
    this.state = structuredClone({ ...DEFAULT_STATE });
    this.known = new globalThis.Set();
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
    this.refresh();
    this.timers.push(setTimeout(() => {
      if (!this.state.ready) { this.log("warn", "The earbuds have not answered every question yet"); this.patch({ ready: true }, false); }
    }, READY_WAIT));
  }

  /** Read everything this model answers. */
  refresh() {
    const reads = Get.all(this.spec);
    this.awaiting = new globalThis.Set(reads.map((r) => key(r.cmd)));
    this.send(reads);
    this.timers.push(setTimeout(() => this._maybeReady(true), READ_TIMEOUT));
  }

  /** Queue one request or a list of them. A newer request replaces an older queued one with the same key. */
  send(r) {
    for (const item of Array.isArray(r) ? r : [r]) {
      const why = refusal(this.spec, item);
      if (why) { this.log("err", `Refusing to send ${key(item.cmd)}: ${why}`); continue; }
      if (item.key) this.queue = this.queue.filter((q) => q.key !== item.key);
      this.queue.push(item);
    }
    this._pump();
  }

  /** For experiments: goes through exactly the same checks as everything else. */
  sendRaw(service, command, params = []) {
    this.send({ cmd: [service, command], params, label: "raw", key: "raw" + Math.random() });
  }

  _pump() {
    if (this.timer || !this.queue.length) return;
    const r = this.queue.shift();
    let pkt;
    try { pkt = encode(r.cmd, r.params); } catch (e) { this.log("err", `${r.label}: ${e.message}`); return this._pump(); }
    this.log("tx", `${r.label}  ·  ${key(r.cmd)}  ${hex(pkt)}`);
    this._emit("frame", { dir: "tx", bytes: pkt });
    Promise.resolve(this.t.send(pkt)).catch((e) => this.log("err", "write failed: " + e.message));
    this.timer = setTimeout(() => { this.timer = null; this._pump(); }, SEND_GAP);
  }

  _onBytes(bytes) {
    for (const m of this.parser.push(bytes)) {
      if (m.error) { if (m.raw.some((b) => b !== 0)) this.log("err", `${m.error}: ${hex(m.raw.slice(0, 32))}`); continue; }
      this._emit("frame", { dir: "rx", frame: m });
      const k = key(m.cmd);
      let d = null;
      try { d = decode(this.spec, m, this.state); } catch (e) { this.log("err", `message ${k}: ${e.message}`); }
      this.awaiting.delete(k);
      if (!d) { this.log("rx", `message ${k}  ${hex(m.raw.slice(4, 36))}`); this._maybeReady(); continue; }
      if (d.error) this.log("warn", `${d.name}: the earbuds answered with ${d.error}`);
      else this.log("rx", `${d.name}  ·  ${k}  ${hex(m.raw.slice(6, 34))}${m.raw.length > 34 ? " …" : ""}`);
      if (Object.keys(d.patch).length) this.patch(d.patch);
      if (d.ack) this._readBack(d.ack, k);
      this._maybeReady();
    }
  }

  _maybeReady(force = false) {
    if (!this.state.ready && (force || !this.awaiting.size)) this.patch({ ready: true }, false);
  }

  _readBack(name, writeKey) {
    const read = Get[name];
    if (!read || !this.spec.features.has(READ_FEATURE[name] || name)) return;
    this.timers.push(setTimeout(() => this.send(read()), SLOW.has(writeKey) ? SLOW_READBACK : READBACK_WAIT));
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

// A read to repeat after a write maps to the feature it needs (the noise read needs "anc", and so on).
const READ_FEATURE = { noise: "anc" };
