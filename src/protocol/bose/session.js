// Bose session (BMAP over RFCOMM). One request at a time: the reply carries the same function block and function as the
// request, so the session sends the next message when the reply (or an error, or a timeout) arrives. Everything is read
// once at the start; a write is answered with the new value, which is what the screen then shows. Every outgoing packet
// goes through `guard`. Exposes the same surface as the other sessions (on / state / known / send / sendRaw / start / close).

import { encode, Parser, hex, OP, OP_NAMES, ERRORS } from "./framing.js";
import { specOf, decode, Get, Set as Cmd, guard, addrKey, GET_KEYS } from "./commands.js";

export const DEFAULT_STATE = Object.freeze({
  connected: false,
  ready: false,
  firmware: null,
  deviceName: null,
  battery: null,
  anrRaw: null,
  cnc: 0,
  cncMax: 10,
  noise: "off", // "off" | "low" | "anc", and "ambient" | "custom" on models that switch listening modes
  modeIndex: null,
  promptsOn: false,
  promptLang: 1,
  sidetone: 0,
  autoOff: 0,
  caps: {}, // feature -> true when the headphones answered its read, false when they refused it
});

const SEND_GAP = 40; // ms between packets
const REPLY_WAIT = 2500; // ms to wait for one reply
const READY_WAIT = 9000;

export class BoseSession {
  constructor(transport, modelId = "bose-generic") {
    this.t = transport;
    this.spec = specOf(modelId);
    this.parser = new Parser();
    this.queue = [];
    this.timer = null;
    this.timers = [];
    this.inflight = null;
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
    // The 700 applies a write but only answers it once it has been told what to report on.
    if (this.spec.notifications) this.send(Cmd.notifications());
    this.refresh();
    this.timers.push(setTimeout(() => {
      if (!this.state.ready) {
        this.log("warn", this.known.size ? "The headphones have not answered every question yet" : "The headphones have not answered. Close the Bose app on your phone, then try again.");
        this.patch({ ready: true }, false);
      }
    }, READY_WAIT));
  }

  /** Read everything this model answers. */
  refresh() {
    const reads = Get.all(this.spec);
    this.awaiting = new (globalThis.Set)(reads.map((r) => addrKey(r.fblock, r.func)));
    this.send(reads);
  }

  /** Queue one message or a list of them. A newer message replaces an older queued one with the same key. */
  send(r) {
    for (const item of Array.isArray(r) ? r : [r]) {
      const why = guard(item, this.spec);
      if (why) { this.log("err", `Refusing to send ${item.label || "that"}: ${why}`); continue; }
      if (item.key) this.queue = this.queue.filter((q) => q.key !== item.key);
      this.queue.push(item);
    }
    this._pump();
  }

  /** For experiments: goes through exactly the same checks as everything else. */
  sendRaw(fblock, func, op, payload = []) { this.send({ fblock, func, op, payload: Array.from(payload), label: "raw", key: "raw" + Math.random() }); }

  _pump() {
    if (this.timer || this.inflight || !this.queue.length) return;
    const r = this.queue.shift();
    const pkt = encode(r.fblock, r.func, r.op, r.payload);
    this.log("tx", `${r.label}  ·  ${addrKey(r.fblock, r.func)} ${OP_NAMES[r.op]}  ${hex(pkt)}`);
    this._emit("frame", { dir: "tx", bytes: pkt });
    this.inflight = { fblock: r.fblock, func: r.func, label: r.label, op: r.op, timer: setTimeout(() => this._timeout(), REPLY_WAIT) };
    Promise.resolve(this.t.send(pkt)).catch((e) => this.log("err", "write failed: " + e.message));
    this.timer = setTimeout(() => { this.timer = null; this._pump(); }, SEND_GAP);
  }

  _timeout() {
    const w = this.inflight;
    if (!w) return;
    this.log("warn", `No reply to ${w.label}`);
    this._answered(w.fblock, w.func, false);
  }

  /** The request for this address is over (reply, error or timeout): free the line for the next one. */
  _answered(fblock, func, supported) {
    const k = addrKey(fblock, func);
    this.awaiting.delete(k);
    const name = GET_KEYS.get(k);
    if (name && !supported && this.inflight && this.inflight.op === OP.GET) this.patch({ caps: { ...this.state.caps, [name]: false } });
    if (this.inflight && this.inflight.fblock === fblock && this.inflight.func === func) {
      clearTimeout(this.inflight.timer);
      this.inflight = null;
    }
    this._maybeReady();
    this._pump();
  }

  _onBytes(bytes) {
    for (const m of this.parser.push(bytes)) {
      if (m.error) { this.log("err", `${m.error}: ${hex(m.raw)}`); continue; }
      this._emit("frame", { dir: "rx", packet: m });
      const k = addrKey(m.fblock, m.func);
      if (m.op === OP.ERROR) {
        // A failed read means this model does not have the setting; a failed write means it refused the value.
        this.log("info", `${k}: the headphones answered with "${ERRORS[m.payload[0]] || "error " + m.payload[0]}"`);
        this._answered(m.fblock, m.func, false);
        continue;
      }
      // A mode switch may be acknowledged with PROCESSING and applied a moment later.
      if (m.op === OP.PROCESSING) { this._answered(m.fblock, m.func, true); continue; }
      if (m.op !== OP.STATUS && m.op !== OP.RESULT) continue;
      const d = decode(m);
      if (!d) { this.log("rx", `${k}  ${hex(m.payload)}`); this._answered(m.fblock, m.func, true); continue; }
      this.log("rx", `${d.name}  ·  ${k}  ${hex(m.payload)}`);
      const p = { ...d.patch };
      if (Object.keys(p).length) {
        if (GET_KEYS.has(k)) p.caps = { ...this.state.caps, [d.name]: true };
        this.patch(p);
      }
      this._answered(m.fblock, m.func, true);
    }
  }

  _maybeReady() {
    if (!this.state.ready && !this.awaiting.size && !this.queue.length && !this.inflight) this.patch({ ready: true }, false);
  }

  close() {
    clearTimeout(this.timer);
    this.timer = null;
    if (this.inflight) clearTimeout(this.inflight.timer);
    this.inflight = null;
    for (const t of this.timers) clearTimeout(t);
    this.timers = [];
    this.queue = [];
    this.patch({ connected: false, ready: false }, false);
  }
}
