// Soundcore session: one request in flight; the earbuds answer a request with a packet carrying the
// same command id. Unsolicited packets (battery, sound-mode changes from a long-press) are decoded too.
// Exposes the same surface as the Sony Session (on/state/known/send/sendRaw/start/close).

import { encode, Parser, hex, cmdKey } from "./framing.js";
import { Get, EQ_PRESETS } from "./commands.js";
import { scSpecOf } from "./models.js";
import { decodeLayout } from "./layouts.js";

export const DEFAULT_STATE = Object.freeze({
  connected: false,
  ready: false,
  host: 0,
  twsConnected: true,
  batteryL: null,
  batteryR: null,
  chargingL: false,
  chargingR: false,
  caseBattery: null,
  firmwareL: null,
  firmwareR: null,
  serial: null,
  ambient: "nc",
  ncMode: 0,
  ncManual: 5,
  ncAdaptive: 3,
  transparency: 0,
  windNoise: false,
  windDetected: false,
  envDetection: true,
  transport: 0,
  eqPreset: 0,
  eqBands: [...EQ_PRESETS[0].v],
  eqBandsR: null,
  hearId: null,
  buttons: [6, 5, 2, 3, 4, 4, 1, 0],
  buttonsRaw: [0x66, 0x65, 0x22, 0x33, 0x44, 0x44, 0x11, 0x00],
  cycle: { nc: true, transparency: true, normal: false },
  soundLeak: false,
  gamingMode: false,
  touchTone: true,
  dualConnections: false,
  surround: false,
  volumeLimit: false,
  volumeLimitDb: 85,
  volumeRefresh: 1,
  autoPlayPause: true,
  wearingTone: false,
  autoOff: false,
  autoOffCode: 1,
  touchLock: false,
  lowBatteryPrompt: true,
  ldac: false,
  // other layouts
  modesRaw: [0, 0x30, 0, 0, 0, 0],
  hearIdInit: false,
  ncCustom: 0,
  wearingDetection: true,
  ambientPrompt: true,
});

const RESPONSE_TIMEOUT = 1600;

export class SoundcoreSession {
  constructor(transport, model) {
    this.t = transport;
    this.spec = scSpecOf(model);
    this.layout = this.spec.layout;
    this.parser = new Parser();
    this.queue = [];
    this.inflight = null;
    this.timer = null;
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
    // A demo-only model never reaches a real device (the store refuses the connection); the simulator answers for it.
    this.send(Get.state());
    if (this.spec.caps.includes("ldac")) this.send(Get.ldac());
  }

  send(r) {
    for (const item of Array.isArray(r) ? r : [r]) {
      if (!item.key.startsWith("get")) this.queue = this.queue.filter((q) => q.key !== item.key);
      this.queue.push(item);
    }
    this._pump();
  }

  sendRaw(cmd, body) { this.send({ cmd, body, label: "raw", key: "raw" + Math.random() }); }

  _pump() {
    if (this.inflight || !this.queue.length) return;
    const r = (this.inflight = this.queue.shift());
    const pkt = encode(r.cmd, r.body);
    this.log("tx", `${r.label}  ·  ${cmdKey(r.cmd)}  ${hex(r.body)}`);
    this._emit("frame", { dir: "tx", bytes: pkt });
    Promise.resolve(this.t.send(pkt)).catch((e) => this.log("err", "write failed: " + e.message));
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.log("warn", `no reply to "${r.label}"`);
      if (r.key === "get state" && !this.state.ready) this.patch({ ready: true }, false);
      this.inflight = null;
      this._pump();
    }, RESPONSE_TIMEOUT);
  }

  _onBytes(bytes) {
    for (const p of this.parser.push(bytes)) {
      if (p.error) { this.log("err", `${p.error}: ${hex(p.raw)}`); continue; }
      this._emit("frame", { dir: "rx", frame: p });
      let d = null;
      try { d = decodeLayout(this.layout, p.cmd, p.body, this.spec); } catch (e) { this.log("err", `${cmdKey(p.cmd)}: ${e.message}`); }
      if (d) {
        this.log("rx", `${d.name}  ·  ${cmdKey(p.cmd)}  ${hex(p.body.slice(0, 24))}${p.body.length > 24 ? " …" : ""}`);
        this.patch(d.patch);
        if (d.name === "state" && !this.state.ready) this.patch({ ready: true }, false);
      } else {
        this.log("rx", `${cmdKey(p.cmd)}  ${hex(p.body)}`);
      }
      if (this.inflight && this.inflight.cmd[0] === p.cmd[0] && this.inflight.cmd[1] === p.cmd[1]) {
        clearTimeout(this.timer);
        this.inflight = null;
        this._pump();
      }
    }
  }

  close() {
    clearTimeout(this.timer);
    this.queue = [];
    this.inflight = null;
    this.patch({ connected: false, ready: false }, false);
  }
}
