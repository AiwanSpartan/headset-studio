// Google Pixel Buds session (Maestro over Pigweed RPC). The earbuds announce their software info as soon as the link
// opens; the channel that answers is the one every later call uses. If they stay quiet, the session asks on each
// candidate channel (a read). Then it subscribes to battery and setting changes and reads each setting the model has,
// one call at a time (a reply carries no id of its own besides the method). Every outgoing packet goes through `guard`.
// Exposes the same surface as the other sessions (on / state / known / send / sendRaw / start / close).

import { RpcParser, encodeRpc, PT, PROBE_CHANNELS, hex } from "./framing.js";
import { specOf, METHOD, METHOD_BY_ID, METHOD_NAMES, SERVICE_ID, SETTING, Get, cancel, guard, decodeSoftware, decodeRuntime, decodeSetting, STATE_KEY_FOR_SETTING } from "./commands.js";

export const DEFAULT_STATE = Object.freeze({
  connected: false,
  ready: false,
  firmware: null,
  firmwareCase: null,
  firmwareLeft: null,
  firmwareRight: null,
  batteryL: null,
  batteryR: null,
  batteryCase: null,
  chargingL: false,
  chargingR: false,
  chargingCase: false,
  inCaseL: false,
  inCaseR: false,
  noise: "off", // "off" | "anc" | "ambient" | "adaptive"
  ohd: true,
  gestures: true,
  holdLeft: "anc",
  holdRight: "anc",
  multipoint: false,
  loopActive: true,
  loopOff: true,
  loopAware: true,
  loopAdaptive: false,
  volumeEq: false,
  eq: { lowBass: 0, bass: 0, mid: 0, treble: 0, upperTreble: 0 },
  balance: 0,
  mono: false,
  speech: false,
  caps: {}, // feature -> true when the earbuds answered its read, false when they refused it
});

const SEND_GAP = 50; // ms between packets
const REPLY_WAIT = 2500; // ms to wait for the earbuds' own announcement before asking
const CALL_TIMEOUT = 2500; // ms to wait for a reply to one call
const READY_WAIT = 9000;
const READBACK_WAIT = 250;

export class GoogleSession {
  constructor(transport, modelId = "google-generic") {
    this.t = transport;
    this.spec = specOf(modelId);
    this.parser = new RpcParser();
    this.queue = [];
    this.timer = null;
    this.timers = [];
    this.channel = null;
    this.inflight = null; // the unary call waiting for its reply
    this.pendingReads = new (globalThis.Set)();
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
    this.timers.push(setTimeout(() => { if (this.channel == null) this._probe(); }, REPLY_WAIT));
    this.timers.push(setTimeout(() => {
      if (!this.state.ready) {
        this.log("warn", this.channel == null ? "The earbuds have not answered. Take them out of the case and close the Pixel Buds app on your phone." : "The earbuds have not answered every question yet");
        this.patch({ ready: true }, false);
      }
    }, READY_WAIT));
  }

  /** Ask for the software info on every candidate channel (a read); the first answer decides the channel. */
  _probe() {
    this.log("info", "Asking the earbuds for their software info");
    for (const channel of PROBE_CHANNELS) this._write({ ...Get.software(), channel });
  }

  /** Called once the channel is known: subscribe to the live data and read each setting this model has. */
  _begin() {
    this.send([Get.runtime(), Get.changes()]);
    this.refresh();
  }

  /** Read every setting the model has, one at a time. */
  refresh() {
    if (this.channel == null) return;
    const ids = this.spec.features.map((f) => SETTING[f]);
    this.pendingReads = new (globalThis.Set)(ids);
    this.send(ids.map((id) => Get.setting(id)));
    if (!ids.length) this._maybeReady();
  }

  /** Queue one request or a list of them. A newer request replaces an older queued one with the same key. */
  send(r) {
    for (const item of Array.isArray(r) ? r : [r]) {
      const why = guard(item, this.spec);
      if (why) { this.log("err", `Refusing to send ${item.label || "that"}: ${why}`); continue; }
      if (item.key) this.queue = this.queue.filter((q) => q.key !== item.key);
      this.queue.push(item);
    }
    this._pump();
  }

  /** For experiments: a call by its method name ("readSetting", ...) and protobuf bytes; goes through the same checks. */
  sendRaw(method, payload = []) {
    if (!(method in METHOD)) { this.log("err", "Refusing to send an unknown call"); return; }
    this.send({ type: PT.REQUEST, service: SERVICE_ID, method: METHOD[method], payload: Uint8Array.from(payload), key: "raw" + Math.random(), label: "raw " + METHOD_NAMES[method] });
  }

  _pump() {
    if (this.timer || this.channel == null || !this.queue.length) return;
    // One unary call at a time: its reply is matched by method, so two of the same kind must not overlap.
    const i = this.queue.findIndex((q) => !this._unary(q) || !this.inflight);
    if (i < 0) return;
    const [r] = this.queue.splice(i, 1);
    this._write({ ...r, channel: this.channel });
    if (this._unary(r)) {
      this.inflight = { method: r.method, label: r.label, key: r.key };
      this.inflight.timer = setTimeout(() => { if (this.inflight) { this.log("warn", `No reply to ${r.label}`); this._done(); } }, CALL_TIMEOUT);
    }
    this.timer = setTimeout(() => { this.timer = null; this._pump(); }, SEND_GAP);
  }

  _unary(r) { const n = METHOD_BY_ID.get(r.method); return r.type === PT.REQUEST && (n === "readSetting" || n === "writeSetting" || n === "getSoftwareInfo"); }

  _done() {
    if (this.inflight) clearTimeout(this.inflight.timer);
    this.inflight = null;
    this._pump();
  }

  _write(r) {
    const pkt = { type: r.type, channel: r.channel, service: r.service, method: r.method, payload: r.payload, status: r.status || 0, call: 0 };
    let bytes;
    try { bytes = encodeRpc(pkt); } catch (e) { this.log("err", `${r.label}: ${e.message}`); return; }
    this.log("tx", `${r.label}  ·  channel ${r.channel}  ${hex(r.payload)}`);
    this._emit("frame", { dir: "tx", bytes });
    Promise.resolve(this.t.send(bytes)).catch((e) => this.log("err", "write failed: " + e.message));
  }

  _onBytes(bytes) {
    for (const m of this.parser.push(bytes)) {
      if (m.error) { this.log("err", `${m.error}: ${hex((m.raw || []).slice(0, 24))}`); continue; }
      this._emit("frame", { dir: "rx", packet: m.packet });
      this._onPacket(m.packet);
    }
  }

  _onPacket(p) {
    if (p.service !== SERVICE_ID) return;
    const name = METHOD_BY_ID.get(p.method);
    if (this.channel == null) {
      // The first software info (announced or asked for) settles which channel the earbuds use.
      if (name === "getSoftwareInfo" && (p.type === PT.RESPONSE || p.type === PT.SERVER_STREAM) && p.status === 0) {
        this.channel = p.channel;
        this.log("info", `Maestro channel ${p.channel}`);
        this.patch(decodeSoftware(p.payload));
        this._begin();
      }
      return;
    }
    if (p.channel !== this.channel) return;
    if (p.type === PT.SERVER_ERROR) {
      this.log("warn", `${METHOD_NAMES[name] || "call"}: the earbuds answered with error ${p.status}`);
      if (this.inflight && this.inflight.method === p.method) this._failed();
      return;
    }
    if (p.type !== PT.RESPONSE && p.type !== PT.SERVER_STREAM) return;
    switch (name) {
      case "getSoftwareInfo": { const d = decodeSoftware(p.payload); if (Object.keys(d).length) this.patch(d); if (this.inflight?.method === p.method) this._done(); break; }
      case "subscribeRuntimeInfo": { const d = decodeRuntime(p.payload); if (Object.keys(d).length) this.patch(d); break; }
      case "subscribeSettings": this._setting(p); break;
      case "readSetting":
        if (p.status !== 0) { this.log("info", `A setting is not available on these earbuds (status ${p.status})`); this._failed(); break; }
        this._setting(p);
        if (this.inflight?.method === p.method) this._done();
        break;
      case "writeSetting": {
        const w = this.inflight;
        if (p.status !== 0) this.log("warn", `The earbuds refused a change (status ${p.status})`);
        this._done();
        // Read it back a moment later so the screen shows what the earbuds really did.
        if (w && w.key) { const id = Number(w.key.replace("write", "")); if (id) this.timers.push(setTimeout(() => this.send(Get.setting(id)), READBACK_WAIT)); }
        break;
      }
      default: break;
    }
  }

  _setting(p) {
    const d = decodeSetting(p.payload);
    if (!d) { this.log("info", "A setting this app does not use changed"); return; }
    const feature = STATE_KEY_FOR_SETTING[d.id];
    this.log("rx", `${feature}  ${JSON.stringify(d.patch)}`);
    const caps = { ...this.state.caps, [feature]: true };
    this.pendingReads.delete(d.id);
    this.patch({ ...d.patch, caps });
    this._maybeReady();
  }

  /** The call in flight failed: the earbuds do not have that setting. */
  _failed() {
    const w = this.inflight;
    if (w && w.key && w.key.startsWith("read")) {
      const id = Number(w.key.slice(4));
      this.pendingReads.delete(id);
      this.patch({ caps: { ...this.state.caps, [STATE_KEY_FOR_SETTING[id]]: false } });
    }
    this._done();
    this._maybeReady();
  }

  _maybeReady() {
    if (!this.state.ready && this.channel != null && !this.pendingReads.size) this.patch({ ready: true }, false);
  }

  close() {
    // Be polite: end our two subscriptions.
    if (this.channel != null) {
      for (const m of ["subscribeRuntimeInfo", "subscribeSettings"]) {
        const c = cancel(m);
        if (!guard(c, this.spec)) { try { this._write({ ...c, channel: this.channel }); } catch {} }
      }
    }
    clearTimeout(this.timer);
    if (this.inflight) clearTimeout(this.inflight.timer);
    this.timer = null;
    this.inflight = null;
    for (const t of this.timers) clearTimeout(t);
    this.timers = [];
    this.queue = [];
    this.patch({ connected: false, ready: false }, false);
  }
}
