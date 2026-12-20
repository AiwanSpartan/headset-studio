// Talks to the headphones over any byte transport.
// Flow (from Gadgetbridge SonyHeadphonesProtocol):
//  - one command in flight at a time; the headset ACKs it and the ACK's seq becomes our next seq
//  - every data frame from the headset is ACKed with seq = 1 - its seq
//  - handshake: send [00 00]; the reply (0x01...) tells protocol v1 (4 bytes) or v2 (8 bytes)

import { MT, encodeFrame, FrameParser, hex } from "./framing.js";
import { Get, INITIAL_QUERIES, decode, queriesV2 } from "./commands.js";
import { queriesV1, V1_EQ_PRESETS } from "./commands-v1.js";
import { sonySpecOf } from "./sony-models.js";

export const DEFAULT_STATE = Object.freeze({
  connected: false,
  ready: false,
  protocol: null,
  firmware: null,
  codec: null,
  battery: null,
  charging: false,
  batteryL: null,        // earbuds: each bud and the case, when the model reports them
  batteryR: null,
  batteryCase: null,
  chargingL: false,
  chargingR: false,
  chargingCase: false,
  buttonL: 0x00,         // earbuds: left / right button mode
  buttonR: 0x00,
  surround: 0,           // older headphones: virtual surround mode and sound position
  soundPosition: 0,
  ncButtonFn: 0,         // WH-1000XM3: what the NC/AMB button does
  noiseMode: "anc",
  ambientLevel: 10,
  focusVoice: false,
  noiseVariant: 0x19,
  noiseWind: false,
  autoAmbient: false,
  ambientSensitivity: 0,
  eqPreset: 0x00,
  eqBass: null,
  eqBands: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  eqStep: 13,            // steps per band, from the EQ capability (XM6: 13 = -6..+6)
  eqPresetIds: null,     // presets the headset supports, from the EQ capability
  autoOffOptions: null,  // auto power off elements the headset supports
  gsMap: null,           // what each general-setting slot (D1-D3) controls, from the headset
  dsee: false,
  preferQuality: true,
  autoOff: "off",
  pauseOff: true,
  touchPanel: true,
  multipoint: false,
  captureVoice: true,
  s2c: false,
  s2cSensitivity: 0,
  s2cTimeout: 1,
  ncButton: 0x02,
  ncButtonByte: 0x35,
  quickDouble: 0,
  quickTriple: 0,
  assistant: 0x30,
  voiceGuide: true,
  voiceGuideVolume: 0,
});

const ACK_TIMEOUT = 1500;

export class Session {
  /** `model` is the models.js id: it picks the capability list (sony-models.js). Without one, everything is asked for. */
  constructor(transport, model) {
    this.t = transport;
    this.model = model || null;
    this.spec = model ? sonySpecOf(model) : null;
    this.parser = new FrameParser();
    this.seq = 0;
    this.queue = [];
    this.inflight = null;
    this.timer = null;
    this.listeners = { state: [], log: [], frame: [] };
    this.state = { ...DEFAULT_STATE, eqBands: [...DEFAULT_STATE.eqBands] };
    this.known = new Set(); // which state keys the headset actually reported
    if (this.spec && this.spec.ncVariant) this.state.noiseVariant = this.spec.ncVariant;
    if (this.spec && this.spec.caps.includes("wind")) this.state.noiseWind = true;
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

  async start() {
    this.patch({ connected: true, ready: false }, false);
    this.send(Get.init());
    this.initTimer = setTimeout(() => {
      if (!this.state.ready) {
        this.log("warn", "No handshake reply yet, asking for settings anyway");
        this._afterInit();
      }
    }, 3000);
  }

  _afterInit() {
    if (this.state.ready) return;
    clearTimeout(this.initTimer);
    // The init reply names the dialect. With no reply, trust the model's own table (else v2, as before).
    if (!this.state.protocol && this.spec && this.spec.dialect === "v1") this.patch({ protocol: "v1" }, false);
    this.patch({ ready: true }, false);
    const spec = this.spec;
    if (this.state.protocol === "v1") {
      if (!spec) {
        this.log("warn", "This headset uses Sony's older protocol (v1) and this model has no settings table, so the app only reads its battery and firmware.");
        for (const g of [Get.firmware]) this.send(g());
        return;
      }
      // v1 has no capability queries: the model table supplies the lists the panels need.
      this.patch({ eqPresetIds: [...V1_EQ_PRESETS], eqStep: 21, ...(spec.autoOffOptions ? { autoOffOptions: [...spec.autoOffOptions] } : {}), eqBands: [0, 0, 0, 0, 0], eqBass: 0 }, false);
      for (const g of queriesV1(spec)) this.send(g());
      return;
    }
    const list = spec && !spec.readOnly ? queriesV2(spec) : spec ? [Get.firmware, Get.codec, ...(spec.battery === "single" ? [Get.battery] : [() => Get.batteryBuds(spec.battery), ...(spec.case ? [Get.batteryCase] : [])])] : INITIAL_QUERIES;
    for (const g of list) this.send(g());
  }

  /** Queue one request (or an array). Requests with the same key replace queued ones, so slider drags coalesce. */
  send(r) {
    const list = Array.isArray(r) ? r : [r];
    for (const item of list) {
      if (item.key && !item.key.startsWith("get") && item.key !== "init") {
        this.queue = this.queue.filter((q) => q.key !== item.key);
      }
      this.queue.push(item);
    }
    this._pump();
  }

  sendRaw(type, payload) { this.send({ type, payload, label: "raw", key: "raw" + Math.random() }); }

  _pump() {
    if (this.inflight || !this.queue.length) return;
    const r = (this.inflight = this.queue.shift());
    const frame = encodeFrame(r.type, this.seq, r.payload);
    this.log("tx", `${r.label}  ·  ${hex(r.payload)}`);
    this._emit("frame", { dir: "tx", bytes: frame });
    Promise.resolve(this.t.send(frame)).catch((e) => this.log("err", "write failed: " + e.message));
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.log("warn", `no ACK for "${r.label}"`);
      this.inflight = null;
      this._pump();
    }, ACK_TIMEOUT);
  }

  _onBytes(bytes) {
    for (const f of this.parser.push(bytes)) {
      if (f.error) { this.log("err", `${f.error}: ${hex(f.raw)}`); continue; }
      this._emit("frame", { dir: "rx", frame: f });
      if (f.type === MT.ACK) {
        this.seq = f.seq;
        clearTimeout(this.timer);
        this.inflight = null;
        this._pump();
        continue;
      }
      // ACK every data frame right away (outside the queue).
      Promise.resolve(this.t.send(encodeFrame(MT.ACK, 1 - f.seq, []))).catch(() => {});
      const d = decode(f.type, f.payload, this.state);
      if (d) {
        this.log("rx", `${d.name}  ·  ${hex(f.payload)}`);
        this.patch(d.patch);
        if (d.name === "init") this._afterInit();
      } else {
        this.log("rx-unknown", `type ${f.type.toString(16)}  ·  ${hex(f.payload)}`);
      }
    }
  }

  close() {
    clearTimeout(this.timer);
    clearTimeout(this.initTimer);
    this.queue = [];
    this.inflight = null;
    this.patch({ connected: false, ready: false }, false);
  }
}
