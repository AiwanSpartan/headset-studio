// AirPods are shown in the demo only. Their settings travel over an L2CAP channel (PSM 0x1001), and a Windows app can
// only open RFCOMM and Bluetooth LE GATT links without a kernel driver (see docs/apple-airpods.md). So there is no
// protocol here: this "session" only holds what the demo screen shows, and it never writes a single byte.

export const DEFAULT_STATE = Object.freeze({
  connected: false, ready: false, firmware: null, deviceName: null,
  battery: null, charging: false, batteryL: null, batteryR: null, batteryCase: null,
  noiseMode: "off",
  // The names the 3D scene reads.
  ambientLevel: 10, focusVoice: false, eqBands: [0, 0, 0, 0, 0], eqBass: 0, dsee: false, multipoint: false, touchPanel: true, s2c: false,
});

export class AppleSession {
  constructor(transport, modelId = "apple-generic") {
    this.t = transport;
    this.overEar = modelId === "airpodsmax";
    this.anc = !["airpods4", "apple-generic"].includes(modelId);
    this.listeners = { state: [], log: [] };
    this.state = structuredClone(DEFAULT_STATE);
    this.known = new Set();
  }

  on(evt, fn) { this.listeners[evt].push(fn); return () => (this.listeners[evt] = this.listeners[evt].filter((f) => f !== fn)); }
  _emit(evt, arg) { for (const f of this.listeners[evt]) f(arg); }
  log(kind, text) { this._emit("log", { kind, text, time: new Date() }); }

  patch(p, fromDevice = true) {
    Object.assign(this.state, p);
    if (fromDevice) for (const k of Object.keys(p)) this.known.add(k);
    this._emit("state", { patch: p, state: this.state, fromDevice });
  }

  start() {
    this.log("info", "Demo only: AirPods settings can't be read or changed from Windows, so nothing is sent.");
    this.patch({
      connected: true, ready: true, deviceName: "AirPods (demo)", noiseMode: this.anc ? "anc" : "off",
      ...(this.overEar ? { battery: 76 } : { batteryL: 88, batteryR: 92, batteryCase: 54 }),
    });
  }

  noise(mode) { this.patch({ noiseMode: mode }, false); }
  refresh() {}
  send() {}
  sendRaw() { this.log("warn", "Demo only: there is nothing to send to."); }
  close() { this.patch({ connected: false, ready: false }, false); }
}

export const createAppleDemoTransport = () => ({ kind: "demo", service: "simulated", send() {}, onData() {}, close() {} });
