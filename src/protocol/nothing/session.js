// Nothing / CMF session. The earbuds answer each read, acknowledge each write and push news (battery, noise mode) on their own.
// The session reads everything the model has once at the start, writes settings one at a time with a short gap, and reads a
// setting back after the earbuds acknowledge it. Every outgoing message is checked against two allow-lists (reads and writes,
// per model), so even sendRaw cannot send anything else. Same surface as the other sessions (on / state / known / send / sendRaw / start / close).

import { encode, Parser, hex, DIR, CTRL_COUNTER } from "./framing.js";
import { specOf, decode, Get, readsOf, writesOf, GET_KEYS, SET_KEYS, REFUSED, reqKey, FEATURES } from "./commands.js";

export const DEFAULT_STATE = Object.freeze({
  connected: false,
  ready: false,
  firmware: null,
  batteryL: null,
  batteryR: null,
  batteryCase: null,
  chargingL: false,
  chargingR: false,
  chargingCase: false,
  noise: "off", // "off" | "anc" | "ambient"
  ancLevel: "high", // "high" | "mid" | "low" | "adaptive" (what "anc" means on this model)
  inEar: true,
  latency: false,
  eqPreset: 0,
  customEq: [0, 0, 0], // bass, mid, treble in dB
  bassOn: false,
  bassLevel: 3,
  spatial: false,
  // Touch gestures are flat keys: gLtap2, gLtap3, gLhold, gLhold2 and the same for R, each an action key ("next", "previous", ...).
  gLtap2: "off", gLtap3: "off", gLhold: "off", gLhold2: "off",
  gRtap2: "off", gRtap3: "off", gRhold: "off", gRhold2: "off",
});

const SEND_GAP = 70; // ms between writes
const READBACK_WAIT = 160; // ms after an acknowledged write before reading it back
const READY_WAIT = 4500;

export class NothingSession {
  constructor(transport, modelId = "nothing-generic") {
    this.t = transport;
    this.spec = specOf(modelId);
    this.reads = readsOf(this.spec);
    this.writes = writesOf(this.spec);
    this.parser = new Parser({ payloadCrc: this.spec.payloadCrc });
    this.queue = [];
    this.timer = null;
    this.timers = [];
    this.seq = 0;
    this.awaiting = new (globalThis.Set)();
    this.listeners = { state: [], log: [], frame: [] };
    this.state = structuredClone({ ...DEFAULT_STATE });
    this.known = new (globalThis.Set)();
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
    this.awaiting = new (globalThis.Set)(reads.map((r) => r.key.slice(4)));
    this.send(reads);
  }

  /** Why a message may not be sent, or null if it may. Only the reads and writes on the allow-lists, per model. */
  refusal(r) {
    const k = reqKey(r.dir, r.cmd);
    if (REFUSED.has(k)) return `${REFUSED.get(k)} is never sent`;
    if (r.dir === DIR.GET) {
      const name = GET_KEYS.get(k);
      if (!name || (r.payload && r.payload.length)) return "not a message this app sends";
      return this.reads.has(name) ? null : `${name} is not read on this model`;
    }
    if (r.dir === DIR.SET) {
      const name = SET_KEYS.get(k);
      if (!name) return "not a message this app sends";
      return this.writes.has(name) ? null : `${name} is not changed on this model (no evidence for its values)`;
    }
    return "not a message this app sends";
  }

  /** Queue one request or a list of them. A newer request replaces an older queued one with the same key. */
  send(r) {
    for (const item of Array.isArray(r) ? r : [r]) {
      const why = this.refusal(item);
      if (why) { this.log("err", `Refusing to send ${reqKey(item.dir, item.cmd)}: ${why}`); continue; }
      if (item.key) this.queue = this.queue.filter((q) => q.key !== item.key);
      this.queue.push(item);
    }
    this._pump();
  }

  /** For experiments: goes through exactly the same checks as everything else. */
  sendRaw(cmd, dir, payload = []) { this.send({ cmd, dir, payload, label: "raw", key: "raw" + Math.random() }); }

  _nextSeq() {
    if (this.spec.control !== CTRL_COUNTER) return 0;
    const s = this.seq;
    this.seq = (this.seq + 1) % 0xfd;
    return s;
  }

  _pump() {
    if (this.timer || !this.queue.length) return;
    const r = this.queue.shift();
    const pkt = encode(r.cmd, r.dir, r.payload || [], { control: this.spec.control, seq: this._nextSeq() });
    this.log("tx", `${r.label}  ·  ${reqKey(r.dir, r.cmd)}  ${hex(pkt)}`);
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
      try { d = decode(this.spec, m); } catch (e) { this.log("err", `message ${m.cmd.toString(16)}: ${e.message}`); }
      if (!d) { this.log("rx", `${m.dir.toString(16)}:${m.cmd.toString(16).padStart(2, "0")}  ${hex(m.payload.slice(0, 24))}${m.payload.length > 24 ? " …" : ""}`); continue; }
      this.log("rx", `${d.name}  ·  ${reqKey(m.dir, m.cmd)}  ${hex(m.payload.slice(0, 24))}${m.payload.length > 24 ? " …" : ""}`);
      this.awaiting.delete(d.ack ? "" : d.name);
      if (Object.keys(d.patch).length) {
        // Earbuds out of the case report no case level: keep the last one instead of blanking it.
        this.patch(d.patch);
      }
      if (d.ack) this._readBack(d.ack);
      if (!this.state.ready && !this.awaiting.size) this.patch({ ready: true }, false);
    }
  }

  _readBack(name) {
    const reads = { noise: Get.noise, inEar: Get.inEar, latency: Get.latency, eqLegacy: () => Get.eq(this.spec), eqStyles: () => Get.eq(this.spec), customEq: Get.customEq, bass: Get.bass, spatial: Get.spatial, gestures: Get.gestures };
    const read = reads[name];
    if (!read || !FEATURES[name] || !this.reads.has(name)) return;
    this.timers.push(setTimeout(() => this.send(read()), READBACK_WAIT));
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
