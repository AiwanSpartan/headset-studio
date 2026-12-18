// Byte-level Nothing / CMF simulator for demo mode and the tests. It speaks the real framing: answers each read with the
// response frame (direction 0x40), acknowledges each write (0x70), pushes the battery as the earbuds do when the link opens
// (an 0xE0 notification without a checksum) and pushes the noise mode when it changes. Messages outside the allow-lists are
// counted in `unexpected` so tests can prove the app never sent them.

import { encode, Parser, DIR } from "./framing.js";
import { FEATURES, specOf, GET_KEYS, SET_KEYS, reqKey, NOISE_CODES, ACTIONS, GESTURE_TYPES, readsOf, writesOf, hasNoise, CUSTOM_EQ_BANDS } from "./commands.js";

const f32 = (v) => { const b = new DataView(new ArrayBuffer(4)); b.setFloat32(0, v, true); return [b.getUint8(0), b.getUint8(1), b.getUint8(2), b.getUint8(3)]; };
const ACTION_CODE = Object.fromEntries(ACTIONS.map((a) => [a.key, a.code]));

export function initialState(spec) {
  const s = {
    firmware: spec.id === "cmfbuds2" ? "1.0.1.52" : "1.0.1.101",
    battery: { 2: 87, 3: 84, 4: 62 },
    chargingCase: false,
    noiseCode: hasNoise(spec) ? NOISE_CODES[spec.levels[0] || "off"] : NOISE_CODES.off,
    inEar: true,
    latency: false,
    eq: spec.presets.length ? spec.presets[0].code : 0,
    custom: [0, 0, 0],
    bass: [0, 6],
    spatial: false,
    gestures: {},
  };
  const defaults = { Ltap2: "next", Ltap3: "previous", Lhold: "noiseAll", Lhold2: "assistant", Rtap2: "next", Rtap3: "previous", Rhold: "assistant", Rhold2: "noiseTransOff" };
  for (const g of spec.gestures) {
    const k = g.side + g.type;
    const allowed = spec.gestureActions && spec.gestureActions[k];
    s.gestures[k] = allowed ? allowed[0] === "off" && allowed[1] ? allowed[1] : allowed[0] : defaults[k] && (!defaults[k].startsWith("noise") || (spec.levels.length && spec.transparency)) ? defaults[k] : "off";
  }
  return s;
}

export class FakeNothing {
  constructor(emit, modelId = "nothingeara") {
    this.spec = specOf(modelId);
    this.emit = emit;
    this.s = initialState(this.spec);
    this.reads = readsOf(this.spec);
    this.writes = writesOf(this.spec);
    this.parser = new Parser();
    this.pending = new (globalThis.Set)();
    this.received = []; // "dir:cmd" of every request
    this.unexpected = []; // requests outside the allow-lists
    this.later(() => this.notifyBattery(), 120);
  }

  later(fn, ms) { const t = setTimeout(() => { this.pending.delete(t); fn(); }, ms); this.pending.add(t); }
  deliver(bytes) { this.later(() => this.emit(bytes), 12 + Math.random() * 20); }

  /** A reply keeps the request's control word and sequence number, as the earbuds do. */
  reply(req, dir, payload = []) { this.deliver(encode(req.cmd, dir, payload, { control: req.control, seq: req.seq })); }
  /** News from the earbuds: control 0x0100, no checksum. */
  notify(cmd, payload) { this.deliver(encode(cmd, DIR.NOTIFY, payload, { control: 0x0100, seq: 0 })); }

  batteryPayload() {
    const b = this.s.battery;
    const items = [[2, b[2]], [3, b[3]], [4, b[4] | (this.s.chargingCase ? 0x80 : 0)]];
    return [items.length, ...items.flat()];
  }
  notifyBattery() { this.notify(FEATURES.battery.notify, this.batteryPayload()); }

  receive(bytes) {
    for (const m of this.parser.push(bytes)) {
      if (m.error) continue;
      const k = reqKey(m.dir, m.cmd);
      this.received.push(k);
      const req = { cmd: m.cmd, seq: m.seq, control: m.control };
      const name = m.dir === DIR.GET ? GET_KEYS.get(k) : m.dir === DIR.SET ? SET_KEYS.get(k) : null;
      if (!name) { this.unexpected.push(k); continue; }
      if (m.dir === DIR.GET) {
        if (m.payload.length || !this.reads.has(name)) { this.unexpected.push(k); continue; }
        const payload = this.read(name);
        if (payload) this.reply(req, DIR.RESPONSE, payload);
        continue;
      }
      if (!this.writes.has(name)) { this.unexpected.push(k); continue; }
      if (this.write(name, m.payload)) {
        this.reply(req, DIR.ACK, []);
        if (name === "noise") this.later(() => this.notify(FEATURES.noise.notify, [1, this.s.noiseCode, 0]), 40);
      }
    }
  }

  read(name) {
    const s = this.s;
    switch (name) {
      case "battery": return this.batteryPayload();
      case "firmware": return Array.from(s.firmware, (c) => c.charCodeAt(0));
      case "noise": return [1, s.noiseCode, 0, 2, 4, 0];
      case "inEar": return [1, 1, s.inEar ? 1 : 0];
      case "latency": return [s.latency ? 1 : 2];
      case "eqLegacy": case "eqStyles": return [s.eq, 0];
      case "customEq": {
        const gains = s.custom, out = [3, ...f32(-Math.max(0, ...gains))];
        for (const id of [1, 2, 0]) out.push(id, ...f32(gains[id]), ...f32(CUSTOM_EQ_BANDS[id].hz), ...f32(CUSTOM_EQ_BANDS[id].q));
        return [...out, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      }
      case "bass": return [...s.bass];
      case "spatial": return [s.spatial ? 1 : 0];
      case "gestures": {
        const out = [];
        for (const g of this.spec.gestures) {
          const t = GESTURE_TYPES.find((x) => x.type === g.type);
          out.push(g.side === "L" ? 2 : 3, 1, t.code, ACTION_CODE[s.gestures[g.side + g.type]] ?? 1);
        }
        return [this.spec.gestures.length, ...out];
      }
      default: return null;
    }
  }

  write(name, p) {
    const s = this.s, sp = this.spec;
    switch (name) {
      case "noise": {
        const code = p[1];
        const mode = Object.keys(NOISE_CODES).find((k) => NOISE_CODES[k] === code);
        const ok = p[0] === 1 && mode && (mode === "off" || (mode === "transparency" ? sp.transparency : sp.levels.includes(mode)));
        if (!ok) return false;
        s.noiseCode = code; return true;
      }
      case "inEar": if (p.length !== 3 || p[0] !== 1) return false; s.inEar = p[2] === 1; return true;
      case "latency": if (p.length !== 2 || ![1, 2].includes(p[0])) return false; s.latency = p[0] === 1; return true;
      case "eqLegacy": case "eqStyles": if (!sp.presets.some((x) => x.code === p[0])) return false; s.eq = p[0]; return true;
      case "customEq": {
        if (p[0] !== 3 || p.length !== 53) return false;
        const dv = new DataView(Uint8Array.from(p).buffer);
        for (let i = 0; i < 3; i++) { const o = 5 + i * 13; s.custom[p[o]] = Math.round(dv.getFloat32(o + 1, true)); }
        return true;
      }
      case "bass": if (p.length !== 2 || p[1] < 2 || p[1] > 10 || p[1] % 2) return false; s.bass = [p[0] ? 1 : 0, p[1]]; return true;
      case "spatial": s.spatial = p[0] === 1; return true;
      case "gestures": {
        if (p.length !== 5 || p[0] !== 1 || p[2] !== 1) return false;
        const side = p[1] === 2 ? "L" : p[1] === 3 ? "R" : null;
        const t = GESTURE_TYPES.find((x) => x.code === p[3]);
        const a = ACTIONS.find((x) => x.code === p[4]);
        if (!side || !t || !a || !sp.gestures.some((g) => g.side === side && g.type === t.type)) return false;
        s.gestures[side + t.type] = a.key; return true;
      }
      default: return false;
    }
  }

  close() { for (const t of this.pending) clearTimeout(t); this.pending.clear(); }
}

export function createNothingDemoTransport(modelId = "nothingeara") {
  let dataCb = () => {};
  const dev = new FakeNothing((bytes) => dataCb(bytes), modelId);
  return {
    kind: "demo",
    service: "simulated",
    send: (bytes) => dev.receive(bytes),
    onData: (cb) => (dataCb = cb),
    close: () => dev.close(),
    device: dev,
  };
}
