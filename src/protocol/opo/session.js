// Realme / OnePlus earbuds session. One request at a time: the next goes out when the earbuds answer the current one (or
// after half a second), which is how the open-source clients pace it. After each confirmed setting the session reads it
// back, because the earbuds can refuse a change (for example noise cancelling while a bud is out of the ear) without
// saying why. Exposes the same surface as the other sessions (on / state / known / send / sendRaw / start / close).

import { encode, Parser, hex } from "./framing.js";
import { CMD, RESPONSE, specOf, specByProductId, startupReads, decode, refusal } from "./commands.js";

export const DEFAULT_STATE = Object.freeze({
  connected: false,
  ready: false,
  productId: null,
  modelName: null,
  firmware: null,
  battery: null,
  charging: false,
  batteryL: null,
  batteryR: null,
  batteryCase: null,
  chargingL: false,
  chargingR: false,
  chargingCase: false,
  wearL: null,
  wearR: null,
  noise: "off", // "off" | "anc" | "ambient"
  ancLevel: "high",
  cycle: null,
  eqPreset: null,
  gestures: {},
  inEar: false,
  gameMode: false,
  autoAnswer: false,
  volumeEnhancer: false,
  dualConnection: false,
  hiRes: false,
  windNoise: false,
  spatial: false,
  dynamicBass: false,
});

const REPLY_WAIT = 500; // ms to wait for an answer before sending the next request
const GAP = 25; // ms between a reply and the next request
const READY_WAIT = 6000;

export class OpoSession {
  constructor(transport, modelId = "opo-generic") {
    this.t = transport;
    this.spec = specOf(modelId);
    this.parser = new Parser();
    this.queue = [];
    this.pending = null;
    this.timer = null;
    this.timers = [];
    this.seq = 0;
    this.started = false;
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
    this.patch({ connected: true, ready: false, modelName: this.spec.name }, false);
    this.started = true;
    this.send(startupReads(this.spec));
    this.timers.push(setTimeout(() => { if (!this.state.ready) { this.log("warn", "The earbuds have not answered every question yet"); this.patch({ ready: true }, false); } }, READY_WAIT));
  }

  /** Queue one request or a list of them ({ cmd, payload, label, key }). A newer request replaces a queued one with the same key. */
  send(r) {
    for (const item of Array.isArray(r) ? r.flat() : [r]) {
      const why = refusal(this.spec, item.cmd, item.payload || []);
      if (why) { this.log("err", `Refusing to send ${item.label || "0x" + item.cmd.toString(16)}: ${why}`); continue; }
      if (item.key) this.queue = this.queue.filter((q) => q.key !== item.key);
      this.queue.push(item);
    }
    this._pump();
  }

  /** For experiments: goes through the same allow-list as everything else. */
  sendRaw(cmd, payload = []) { this.send({ cmd, payload, label: "raw", key: "raw" + Math.random() }); }

  _pump() {
    if (this.pending || !this.queue.length) return;
    const r = this.queue.shift();
    this.seq = this.seq >= 250 ? 1 : this.seq + 1;
    const pkt = encode(r.cmd, this.seq, r.payload || []);
    this.pending = { cmd: r.cmd, seq: this.seq, item: r };
    this.log("tx", `${r.label}  ·  ${r.cmd.toString(16).padStart(4, "0")}  ${hex(r.payload || [])}`);
    this._emit("frame", { dir: "tx", bytes: pkt });
    Promise.resolve(this.t.send(pkt)).catch((e) => this.log("err", "write failed: " + e.message));
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this._answered(null), REPLY_WAIT);
  }

  _answered(reply) {
    clearTimeout(this.timer);
    this.timer = null;
    if (!this.pending) return;
    const p = this.pending;
    this.pending = null;
    if (!reply) this.log("info", `No answer to ${p.item.label}`);
    this.timer = setTimeout(() => { this.timer = null; this._pump(); this._maybeReady(); }, GAP);
  }

  _maybeReady() {
    if (this.started && !this.state.ready && !this.pending && !this.queue.length) this.patch({ ready: true }, false);
  }

  _onBytes(bytes) {
    for (const m of this.parser.push(bytes)) {
      if (m.error) { if (m.raw.some((b) => b !== 0)) this.log("err", `${m.error}: ${hex(m.raw.slice(0, 32))}`); continue; }
      this._emit("frame", { dir: "rx", frame: m });
      let d = null;
      try { d = decode(this.spec, m); } catch (e) { this.log("err", `message ${m.cmd.toString(16)}: ${e.message}`); }
      const mine = this.pending && m.response && m.seq === this.pending.seq;
      if (!d) { this.log("rx", `message ${m.cmd.toString(16).padStart(4, "0")}  ${hex(m.payload.slice(0, 24))}${m.payload.length > 24 ? " …" : ""}`); if (mine) this._answered(m); continue; }
      this.log("rx", `${d.name}  ·  ${m.cmd.toString(16).padStart(4, "0")}  ${hex(m.payload.slice(0, 24))}${m.payload.length > 24 ? " …" : ""}`);
      if (d.ack !== undefined) {
        if (d.ack !== 0) this.log("warn", `The earbuds refused ${this.pending ? this.pending.item.label : "that change"} (status ${d.ack})`);
        if (mine) this._readBack(this.pending.cmd, this.pending.item.payload || []);
      }
      const p = d.patch;
      if (d.merge) p[d.merge] = { ...this.state[d.merge], ...p[d.merge] };
      if (Object.keys(p).length) this.patch(p);
      if ("productId" in p) this._checkModel(p.productId);
      if (mine) this._answered(m);
    }
  }

  /** The earbuds name their own model: if it is another one the app knows, switch to its table. */
  _checkModel(pid) {
    const found = specByProductId(pid);
    if (!found || found.id === this.spec.id) return;
    this.log("info", `These earbuds say they are a ${found.name}: using its settings`);
    this.spec = found;
    this.patch({ modelName: found.name }, false);
    this.queue = this.queue.filter((q) => q.cmd === CMD.PRODUCT_ID || q.cmd === CMD.VERSION || q.cmd === CMD.BATTERY || q.cmd === CMD.EARBUDS_STATUS || q.cmd === CMD.SUBSCRIBE);
    this.send(startupReads(found).filter((r) => ![CMD.HANDSHAKE, CMD.SUBSCRIBE, CMD.PRODUCT_ID, CMD.VERSION, CMD.BATTERY, CMD.EARBUDS_STATUS].includes(r.cmd)));
  }

  _readBack(cmd, payload = []) {
    const s = this.spec;
    const again = {
      [CMD.ANC_SET]: s.anc && (payload[0] === 0x02
        ? { cmd: CMD.ANC_GET, payload: [0x02, 0x01], label: "noise control cycle", key: "rb-cycle" }
        : { cmd: CMD.ANC_GET, payload: [0x01, 0x01], label: "noise control", key: "rb-anc" }),
      [CMD.FEATURE_SET]: s.features.length && { cmd: CMD.FEATURES_GET, payload: startupReads(s).find((r) => r.cmd === CMD.FEATURES_GET).payload, label: "switches", key: "rb-features" },
      [CMD.EQ_SET]: s.eq && { cmd: CMD.EQ_GET, payload: [], label: "equalizer", key: "rb-eq" },
      [CMD.KEY_SET]: s.touch.length && { cmd: CMD.KEY_GET, payload: [0x02, 0x01, 0x02], label: "touch controls", key: "rb-key" },
    }[cmd];
    if (again) this.timers.push(setTimeout(() => this.send(again), 150));
  }

  close() {
    clearTimeout(this.timer);
    this.timer = null;
    for (const t of this.timers) clearTimeout(t);
    this.timers = [];
    this.queue = [];
    this.pending = null;
    this.patch({ connected: false, ready: false }, false);
  }
}
