// Bowers & Wilkins session. Messages are request/reply with no transaction id, so the session matches a reply to
// its request by command and namespace, reads everything once at the start, writes settings one at a time with a
// short gap, and reads a setting back after the headphones confirm it (some models apply it a moment later).
// Exposes the same surface as the other sessions (on / state / known / send / sendRaw / start / close).

import { encodeRequest, Parser, hex } from "./framing.js";
import { specOf, decode, noiseFrom, Get, idKey, GET_KEYS, PUT_KEYS, REFUSED } from "./commands.js";

export const DEFAULT_STATE = Object.freeze({
  connected: false,
  ready: false,
  firmware: null,
  firmwareSub: null,
  deviceName: null,
  battery: null,
  batteryL: null,
  batteryR: null,
  batteryCase: null,
  ancRaw: null,
  noise: "off", // "off" | "anc" | "ambient"
  vptEnabled: false,
  vptLevel: 0,
  wearSensor: true,
  bass: 0,
  treble: 0,
});

const SEND_GAP = 60; // ms between writes
const READBACK_WAIT = 180; // ms after a confirmed write before reading it back
const READY_WAIT = 4000;

export class BwSession {
  constructor(transport, modelId = "bw-generic") {
    this.t = transport;
    this.spec = specOf(modelId);
    this.parser = new Parser();
    this.queue = [];
    this.timer = null;
    this.timers = [];
    this.awaiting = new Set();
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
    this.refresh();
    this.timers.push(setTimeout(() => {
      if (!this.state.ready) { this.log("warn", "The headphones have not answered every question yet"); this.patch({ ready: true }, false); }
    }, READY_WAIT));
  }

  /** Read everything this model answers. */
  refresh() {
    const reads = Get.all(this.spec);
    this.awaiting = new (globalThis.Set)(reads.map((r) => idKey(r.ns, r.cmd)));
    this.send(reads);
  }

  /** Why a message may not be sent, or null if it may. Only reads and writes on the two allow-lists, per model. */
  refusal(r) {
    const k = idKey(r.ns, r.cmd);
    if (REFUSED.has(k)) return `${REFUSED.get(k)} is never sent`;
    if (!r.values || !r.values.length) {
      const name = GET_KEYS.get(k);
      if (!name) return "not a message this app sends";
      return this.spec.reads.has(name) ? null : `${name} is not read on this model`;
    }
    const name = PUT_KEYS.get(k);
    if (!name) return "not a message this app sends";
    return this.spec.writes.has(name) ? null : `${name} is not changed on this model (no evidence for its values)`;
  }

  /** Queue one request or a list of them. A newer request replaces an older queued one with the same key. */
  send(r) {
    for (const item of Array.isArray(r) ? r : [r]) {
      const why = this.refusal(item);
      if (why) { this.log("err", `Refusing to send ${idKey(item.ns, item.cmd)}: ${why}`); continue; }
      if (item.key) this.queue = this.queue.filter((q) => q.key !== item.key);
      this.queue.push(item);
    }
    this._pump();
  }

  /** For experiments: goes through exactly the same checks as everything else. */
  sendRaw(ns, cmd, values = []) { this.send({ ns, cmd, values, label: "raw", key: "raw" + Math.random() }); }

  _pump() {
    if (this.timer || !this.queue.length) return;
    const r = this.queue.shift();
    let pkt;
    try { pkt = encodeRequest(r.ns, r.cmd, r.values || []); } catch (e) { this.log("err", `${r.label}: ${e.message}`); return this._pump(); }
    this.log("tx", `${r.label}  ·  ${idKey(r.ns, r.cmd)}  ${hex(pkt)}`);
    this._emit("frame", { dir: "tx", bytes: pkt });
    Promise.resolve(this.t.send(pkt)).catch((e) => this.log("err", "write failed: " + e.message));
    this.timer = setTimeout(() => { this.timer = null; this._pump(); }, SEND_GAP);
  }

  _onBytes(bytes) {
    for (const m of this.parser.push(bytes)) {
      if (m.error && m.kind === undefined) { this.log("err", `${m.error}: ${hex(m.raw.slice(0, 32))}`); continue; }
      this._emit("frame", { dir: "rx", frame: m });
      const k = idKey(m.ns, m.cmd);
      let d = null;
      try { d = decode(this.spec, m); } catch (e) { this.log("err", `message ${k}: ${e.message}`); }
      this.awaiting.delete(k);
      if (!d) { this.log("rx", `${m.kind} ${k}  error ${m.error}  ${JSON.stringify(m.values).slice(0, 80)}`); this._maybeReady(); continue; }
      if (d.error) {
        // A failed read just means this model does not have the setting. A failed write means it refused the value.
        this.log(d.ack ? "warn" : "info", `${d.name}: the headphones answered with error ${d.error}`);
        if (d.ack) this._readBack(d.ack);
      } else {
        this.log("rx", `${d.name}  ·  ${k}  ${JSON.stringify(m.values).slice(0, 80)}`);
        const p = d.patch;
        if (Object.keys(p).length) {
          if ("ancRaw" in p || "vptEnabled" in p) {
            const next = noiseFrom(this.spec, { ...this.state, ...p });
            if (next) p.noise = next;
          }
          this.patch(p);
        }
        if (d.ack) this._readBack(d.ack);
      }
      this._maybeReady();
    }
  }

  _maybeReady() {
    if (!this.state.ready && !this.awaiting.size) this.patch({ ready: true }, false);
  }

  _readBack(name) {
    const read = Get[name];
    if (!read || !this.spec.reads.has(name)) return;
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
