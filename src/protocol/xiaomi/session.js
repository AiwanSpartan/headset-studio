// Xiaomi / Redmi earbuds session. One request at a time: the next goes out when the earbuds answer the current one (or after
// half a second). The earbuds only talk to a client that passes their challenge-response handshake, which this app does not
// implement yet: a session on a real link therefore needs an `auth` object ({ challenge(): 16 bytes, respond(challenge): 16
// bytes }) and refuses to start without one. The demo transport needs none. Same surface as the other sessions
// (on / state / known / send / sendRaw / start / close).

import { encode, Parser, TYPE, hex } from "./framing.js";
import { OP, CFG, specOf, startupReads, Get, decode, refusal, UUID } from "./commands.js";

export const DEFAULT_STATE = Object.freeze({
  connected: false,
  ready: false,
  modelName: null,
  firmware: null,
  hardware: null,
  batteryL: null,
  batteryR: null,
  batteryCase: null,
  chargingL: false,
  chargingR: false,
  chargingCase: false,
  noise: "off", // "off" | "anc" | "ambient"
  ancStrength: "balanced",
  transStrength: "regular",
  adaptiveAnc: false,
  adaptiveSound: false,
  eqPreset: "standard",
  customEq: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  gestures: {},
  cycleL: "all",
  cycleR: "all",
  wear: false,
  autoAnswer: false,
  dualConnection: false,
});

const REPLY_WAIT = 500;
const GAP = 25;
const READY_WAIT = 6000;
const rnd16 = () => Array.from({ length: 16 }, () => Math.floor(Math.random() * 256));

export class XiaomiSession {
  constructor(transport, modelId = "xiaomi-generic", opts = {}) {
    this.t = transport;
    this.spec = specOf(modelId);
    this.auth = opts.auth || null;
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
    if (this.t.kind === "demo") return this._begin();
    if (!this.auth) {
      this.log("err", "These earbuds need a handshake this app does not have yet, so nothing is sent to them");
      this.patch({ ready: true }, false);
      return;
    }
    // handshake: our challenge goes out first; the earbuds send theirs and we answer it (see _onBytes)
    this._handshake = { challenge: rnd16(), answered: false };
    this._raw(TYPE.PHONE_REQUEST, OP.AUTH_CHALLENGE, [0x01, ...this._handshake.challenge], "handshake");
    this.timers.push(setTimeout(() => { if (!this._began) { this.log("err", "The earbuds did not complete the handshake"); this.patch({ ready: true }, false); } }, 4000));
  }

  _begin() {
    if (this._began) return;
    this._began = true;
    this.send(startupReads(this.spec));
    this.timers.push(setTimeout(() => { if (!this.state.ready) { this.log("warn", "The earbuds have not answered every question yet"); this.patch({ ready: true }, false); } }, READY_WAIT));
  }

  /** Queue one request or a list of them ({ op, payload, label, key }). A newer request replaces a queued one with the same key. */
  send(r) {
    for (const item of Array.isArray(r) ? r.flat() : [r]) {
      const why = refusal(this.spec, item.op, item.payload || []);
      if (why) { this.log("err", `Refusing to send ${item.label || "0x" + item.op.toString(16)}: ${why}`); continue; }
      if (item.key) this.queue = this.queue.filter((q) => q.key !== item.key);
      this.queue.push(item);
    }
    this._pump();
  }

  /** For experiments: goes through the same allow-list as everything else. */
  sendRaw(op, payload = []) { this.send({ op, payload, label: "raw", key: "raw" + Math.random() }); }

  _next() { this.seq = (this.seq + 1) & 0xff; return this.seq; }
  _write(bytes) { this._emit("frame", { dir: "tx", bytes }); Promise.resolve(this.t.send(bytes)).catch((e) => this.log("err", "write failed: " + e.message)); }
  _raw(type, op, payload, label, seq = this._next()) {
    this.log("tx", `${label}  ·  ${op.toString(16).padStart(2, "0")}  ${op === OP.AUTH_CHALLENGE || op === OP.AUTH_CONFIRM ? "…" : hex(payload)}`);
    this._write(encode(type, op, seq, payload));
    return seq;
  }

  _pump() {
    if (this.pending || !this.queue.length) return;
    if (this.t.kind !== "demo" && !this._began) return;
    const r = this.queue.shift();
    const seq = this._raw(TYPE.PHONE_REQUEST, r.op, r.payload || [], r.label);
    this.pending = { op: r.op, seq, item: r };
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
    if (this.started && this._began && !this.state.ready && !this.pending && !this.queue.length) this.patch({ ready: true }, false);
  }

  _onBytes(bytes) {
    for (const m of this.parser.push(bytes)) {
      if (m.error) { if (m.raw.some((b) => b !== 0)) this.log("err", `${m.error}: ${hex(m.raw.slice(0, 32))}`); continue; }
      this._emit("frame", { dir: "rx", frame: m });
      if (m.opcode === OP.AUTH_CHALLENGE || m.opcode === OP.AUTH_CONFIRM) { this._onAuth(m); continue; }
      let d = null;
      try { d = decode(this.spec, m); } catch (e) { this.log("err", `message ${m.opcode.toString(16)}: ${e.message}`); }
      const mine = this.pending && m.response && m.seq === this.pending.seq;
      if (!d) { this.log("rx", `message ${m.opcode.toString(16).padStart(2, "0")}  ${hex(m.payload.slice(0, 24))}`); if (mine) this._answered(m); continue; }
      this.log("rx", `${d.name}  ·  ${m.opcode.toString(16).padStart(2, "0")}  ${hex(m.payload.slice(0, 24))}${m.payload.length > 24 ? " …" : ""}`);
      if (d.reply) this._write(encode(TYPE.RESPONSE, d.reply.opcode, m.seq, [])); // acknowledge a status report or notification
      if (d.ack && mine) this._readBack(this.pending.item);
      const p = d.patch;
      if (d.merge) p[d.merge] = { ...this.state[d.merge], ...p[d.merge] };
      if (Object.keys(p).length) this.patch(p);
      if (mine) this._answered(m);
    }
  }

  _onAuth(m) {
    const h = this._handshake;
    if (!this.auth || !h) return;
    if (m.opcode === OP.AUTH_CHALLENGE && !m.response) {
      const ch = m.payload.slice(1, 17);
      this._write(encode(TYPE.RESPONSE, OP.AUTH_CHALLENGE, m.seq, [0x01, ...this.auth.respond(ch)]));
    } else if (m.opcode === OP.AUTH_CHALLENGE && m.response) {
      this._raw(TYPE.PHONE_REQUEST, OP.AUTH_CONFIRM, [0x01, 0x00], "handshake");
    } else if (m.opcode === OP.AUTH_CONFIRM && !m.response) {
      this._write(encode(TYPE.RESPONSE, OP.AUTH_CONFIRM, m.seq, [0x01]));
      this._begin();
    }
  }

  /** After a confirmed setting, read it back: the earbuds can refuse a change without saying why. */
  _readBack(item) {
    let again = null;
    if (item.op === OP.NOISE) again = Get.run();
    else if (item.op === OP.SET_CONFIG && item.payload[2] !== CFG.find) again = Get.config(item.payload[2]);
    if (again) this.timers.push(setTimeout(() => this.send({ ...again, key: "rb-" + again.payload.join() }), 150));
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
export { UUID };
