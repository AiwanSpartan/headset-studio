// A USB gaming headset: the same surface as the other sessions (on, state, known, start, close), over HID reports.
// Every write is checked against the family's allow-list before it reaches the device.
import { HID_SPECS } from "./specs.js";
import { FAMILIES, allowed, NOVA7P, VIRTUOSO_XT } from "./families.js";
import { hex } from "../framing.js";

export const DEFAULT_STATE = {
  battery: null, charging: false, online: true, chatmix: null, sidetone: null, inactive: null, lights: null, micLed: null,
  voicePrompts: null, eqPreset: null, eqBands: [], firmware: null,
  // What the 3D effects expect from any headset.
  noiseMode: "off", ambientLevel: 14, focusVoice: false, eqBass: null, dsee: false, multipoint: false, touchPanel: true, s2c: false,
};

/** The model's features on this particular product id (some variants have fewer). */
export function specFor(model, pid) {
  const spec = { ...HID_SPECS[model] };
  if (model === "arctisnova7" && NOVA7P.includes(pid)) { delete spec.sidetone; delete spec.chatmix; }
  if (model === "virtuoso" && pid != null && !VIRTUOSO_XT.includes(pid)) delete spec.sidetone;
  return spec;
}

export class HidSession {
  constructor(transport, model, { debounce = 250 } = {}) {
    this.transport = transport;
    this.model = model;
    this.spec = specFor(model, transport.productId);
    this.family = FAMILIES[this.spec.family] || null;
    this.state = structuredClone(DEFAULT_STATE);
    if (this.spec.eq) this.state.eqBands = this.spec.eq.bands.map(() => 0);
    this.known = new Set();
    this.handlers = {};
    this.debounce = debounce;
    this.pending = new Map();
    this.chain = Promise.resolve();
    this.closed = false;
    this.inbox = [];
    this.waiter = null;
    transport.onData((report) => this._receive(report));
    this.ctx = { pid: transport.productId, spec: this.spec, memo: {}, io: this._io() };
  }

  on(event, cb) { (this.handlers[event] ||= []).push(cb); }
  _emit(event, data) { for (const cb of this.handlers[event] || []) cb(data); }
  _log(kind, text) { this._emit("log", { kind, text }); }

  _receive(report) {
    const bytes = Array.from(report);
    this._log("rx", hex(bytes.slice(0, 24)));
    if (this.waiter && this.waiter.match(bytes)) { const w = this.waiter; this.waiter = null; w.resolve(bytes); }
    else { this.inbox.push(bytes); if (this.inbox.length > 16) this.inbox.shift(); }
  }

  _check(bytes) {
    if (this.closed) throw new Error("Disconnected");
    if (!allowed(this.spec.family, bytes, this.ctx)) throw new Error("Blocked: not a command this app is allowed to send");
    this._log("tx", hex(bytes.slice(0, 24)));
  }

  _io() {
    return {
      write: async (bytes) => { this._check(bytes); await this.transport.write(bytes); },
      feature: async (bytes) => { this._check(bytes); await this.transport.feature(bytes); },
      drain: () => (this.inbox.length = 0),
      read: (ms, match = () => true) => {
        const i = this.inbox.findIndex((r) => match(r));
        if (i >= 0) return Promise.resolve(this.inbox.splice(i, 1)[0]);
        return new Promise((resolve) => {
          const timer = setTimeout(() => { this.waiter = null; resolve(null); }, ms);
          this.waiter = { match, resolve: (r) => { clearTimeout(timer); resolve(r); } };
        });
      },
      pause: (ms) => new Promise((r) => setTimeout(r, ms)),
    };
  }

  /** One exchange with the headset at a time. */
  _queue(label, job) {
    this.chain = this.chain.then(async () => {
      if (this.closed) return;
      try { await job(); } catch (e) { if (!this.closed) this._log("warn", `${label}: ${e.message}`); }
    });
    return this.chain;
  }

  _apply(patch, fromDevice) {
    if (fromDevice) for (const k of Object.keys(patch)) this.known.add(k);
    Object.assign(this.state, patch);
    this._emit("state", { patch, fromDevice });
  }

  refresh() {
    if (!this.family) {
      // A demo of a headset the app can't talk to: show example readings, send nothing.
      if (this.transport.kind === "demo") this._apply({ ...(this.spec.battery ? { battery: 76 } : {}), ...(this.spec.chatmix ? { chatmix: 64 } : {}) }, true);
      return this.chain;
    }
    return this._queue("Read", async () => {
      const patch = await this.family.read(this.ctx);
      if (patch.eqPreset != null && this.pending.has("eqPreset")) delete patch.eqPreset;
      if (!this.closed) this._apply(patch, true);
    });
  }

  start() {
    this.refresh();
    const s = this.spec;
    // The ChatMix dial is only seen by asking again.
    if (this.family && (s.battery || s.chatmix)) this.timer = setInterval(() => { if (!this.pending.size) this.refresh(); }, s.chatmix ? 5000 : 30000);
    return this.chain;
  }

  /** Send one setting. Rapid changes (dragging a slider) collapse into the last value, to spare the headset's memory. */
  set(key, value) {
    const feature = key === "eqPreset" || key === "eqBands" ? "eq" : key;
    if (!this.spec[feature]) return;
    if (key === "eqPreset" && this.spec.eq.presets[value]?.bands) this._apply({ eqBands: [...this.spec.eq.presets[value].bands] }, false);
    if (!this.family) return;
    clearTimeout(this.pending.get(key)?.timer);
    const run = () => {
      this.pending.delete(key);
      return this._queue(`Set ${key}`, () => this.family.set(this.ctx, key, value));
    };
    this.pending.set(key, { run, timer: setTimeout(run, this.debounce) });
  }

  /** Send everything still waiting, and wait for the headset (tests). */
  flush() {
    for (const { run, timer } of [...this.pending.values()]) { clearTimeout(timer); run(); }
    return this.chain;
  }

  send() {}
  /** Same allow-list as everything else. */
  sendRaw(a, b) { return this._queue("Raw", () => this.ctx.io.write(Array.from(b ?? a))); }

  close() {
    this.closed = true;
    clearInterval(this.timer);
    for (const { timer } of this.pending.values()) clearTimeout(timer);
    this.pending.clear();
    if (this.waiter) { this.waiter.resolve(null); this.waiter = null; }
  }
}
