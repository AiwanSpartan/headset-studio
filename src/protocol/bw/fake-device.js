// Byte-level Bowers & Wilkins simulator for demo mode and the tests. It speaks the real message layout, answers
// reads like the headphones do, validates writes the way HeadBridge saw the Px8 do (a noise value it does not
// know is refused with error 6, a tone value out of range with error 8), confirms each write and, when the noise
// mode changes, also sends the unsolicited noise notification the headphones send when the buttons are used.
// Anything outside the messages the app is allowed to send is counted in `unexpected` so tests can prove the
// app never sent it.

import { decodeRequest, encodeResponse, encodeNotification } from "./framing.js";
import { SPECS, specOf, GET_KEYS, PUT_KEYS, idKey, TONE_RANGE, VPT_LEVELS } from "./commands.js";

export function initialState(sp) {
  const earbuds = sp.kind === "earbuds";
  return {
    firmware: earbuds ? "1.2.2(8.5.0)" : "3.17.4.17(20.0.2.0)",
    name: sp.generic ? "B&W headphones" : `Bowers & Wilkins ${sp.name}`,
    battery: earbuds ? [88, 84, 61] : 76,
    ancRaw: sp.anc ? sp.anc.anc : 0,
    vptEnabled: false,
    vptLevel: 1,
    wear: true,
    bass: 0,
    treble: 0,
  };
}

export class FakeBw {
  constructor(emit, modelId = "px7s3") {
    this.spec = specOf(modelId) === SPECS["bw-generic"] ? SPECS.px7s3 : specOf(modelId);
    this.emit = emit;
    this.s = initialState(this.spec);
    this.pending = new (globalThis.Set)();
    this.received = []; // "ns:cmd" of every request
    this.unexpected = []; // requests outside the allow-lists
  }

  later(fn, ms) { const t = setTimeout(() => { this.pending.delete(t); fn(); }, ms); this.pending.add(t); }
  send(bytes) { this.later(() => this.emit(bytes), 15 + Math.random() * 25); }

  receive(bytes) {
    const m = decodeRequest(bytes);
    if (m.error) return;
    const k = idKey(m.ns, m.cmd);
    this.received.push(k);
    const sp = this.spec;
    const reply = (error = 0, values = []) => this.send(encodeResponse(m.ns, m.cmd, error, values));
    const get = GET_KEYS.get(k), put = PUT_KEYS.get(k);
    if (!get && !put) { this.unexpected.push(k); return reply(1); }
    if (m.values.length === 0 && get) {
      const s = this.s;
      switch (get) {
        case "firmware": return reply(0, [s.firmware]);
        case "name": return reply(0, [s.name]);
        case "battery": return reply(0, [s.battery]);
        case "anc": return sp.anc ? reply(0, [s.ancRaw]) : reply(1);
        case "vptEnabled": return sp.vpt ? reply(0, [s.vptEnabled]) : reply(1);
        case "vptLevel": return sp.vpt ? reply(0, [s.vptLevel]) : reply(1);
        case "wear": return sp.wear ? reply(0, [s.wear]) : reply(1);
        case "bass": return sp.tone ? reply(0, [s.bass]) : reply(1);
        case "treble": return sp.tone ? reply(0, [s.treble]) : reply(1);
        default: return reply(1);
      }
    }
    if (!put || m.values.length !== 1) { this.unexpected.push(k); return reply(1); }
    const v = m.values[0];
    const s = this.s;
    switch (put) {
      case "anc": {
        if (!sp.anc || !Object.values(sp.anc).includes(v)) return reply(6);
        s.ancRaw = v; reply(0, [0]);
        return this.later(() => this.send(encodeNotification(0x03, 0x01, [s.ancRaw])), 40);
      }
      case "vptEnabled": if (!sp.vpt || typeof v !== "boolean") return reply(6); s.vptEnabled = v; return reply(0, [true]);
      case "vptLevel": if (!sp.vpt || !Number.isInteger(v) || v < 0 || v >= VPT_LEVELS) return reply(8); s.vptLevel = v; return reply(0, [0]);
      case "wear": if (!sp.wear || typeof v !== "boolean") return reply(6); s.wear = v; return reply(0, [v]);
      case "bass": case "treble":
        if (!sp.tone || !Number.isInteger(v) || Math.abs(v) > TONE_RANGE) return reply(8);
        s[put] = v; return reply(0, [0]);
      default: return reply(1);
    }
  }

  close() { for (const t of this.pending) clearTimeout(t); this.pending.clear(); }
}

export function createBwDemoTransport(modelId = "px7s3") {
  let dataCb = () => {};
  const dev = new FakeBw((bytes) => dataCb(bytes), modelId);
  return {
    kind: "demo",
    service: "simulated",
    send: (bytes) => dev.receive(bytes),
    onData: (cb) => (dataCb = cb),
    close: () => dev.close(),
    device: dev,
  };
}
