// Byte-level Bose simulator for demo mode and the tests. It speaks real BMAP packets and behaves like the two headphones with
// evidence behind them: the QC35 ignores everything until it has been sent the [0.1] handshake read; the 700 applies a noise
// cancelling write but only answers it once the notification set-up message ([9.2]) has been sent. A value it would not accept
// is answered with an error packet. Anything outside the messages the app may send is counted in `unexpected` so tests can
// prove the app never sent it.

import { encode, Parser, OP } from "./framing.js";
import { SPECS, specOf, GET_KEYS, PUT_KEYS, addrKey, NOTIFICATIONS, ANR, AUTO_OFF, CNC_STEPS, MODE_INDEX } from "./commands.js";

export function initialState(spec) {
  return {
    firmware: { nc700: "1.8.2-11524+e0f7590", qc45: "4.0.4-4360+de6a887", qcheadphones: "1.0.6-80+f5f219b", qcultra: "1.0.0" }[spec.id] || "4.8.1",
    name: { nc700: "Bose NC 700", qc45: "Bose QC45", qcheadphones: "Bose QC Headphones", qcultra: "Bose QC Ultra HP" }[spec.id] || "Bose QC35 II",
    battery: spec.id === "nc700" ? 66 : 82,
    mode: MODE_INDEX.anc,
    anr: ANR.anc,
    cnc: 0,
    promptsOn: true,
    promptLang: 1,
    sidetone: 0,
    autoOff: 20,
    inited: !spec.init, // the QC35 stays silent until it has been asked [0.1]
    notify: !spec.notifications, // the 700 answers writes only after [9.2]
  };
}

export class FakeBose {
  constructor(emit, modelId = "qc35") {
    this.spec = specOf(modelId) === SPECS["bose-generic"] ? SPECS.qc35 : specOf(modelId);
    this.generic = specOf(modelId) === SPECS["bose-generic"];
    this.emit = emit;
    this.parser = new Parser();
    this.s = initialState(this.spec);
    if (this.generic) { this.s.inited = true; this.s.notify = true; }
    this.pending = new (globalThis.Set)();
    this.received = []; // "fblock.func" of every request
    this.unexpected = []; // requests outside the allow-lists
  }

  later(fn, ms) { const t = setTimeout(() => { this.pending.delete(t); fn(); }, ms); this.pending.add(t); }
  send(bytes) { this.later(() => this.emit(bytes), 10 + Math.random() * 25); }
  status(b, f, payload) { this.send(encode(b, f, OP.STATUS, payload)); }
  error(b, f, code) { this.send(encode(b, f, OP.ERROR, [code])); }

  receive(bytes) {
    for (const m of this.parser.push(bytes)) if (!m.error) this.onPacket(m);
  }

  value(name) {
    const s = this.s, sp = this.spec;
    switch (name) {
      case "init": return [0x05];
      case "firmware": return [...s.firmware].map((c) => c.charCodeAt(0));
      case "name": return [0, ...new TextEncoder().encode(s.name)];
      case "battery": return sp.id === "nc700" ? [s.battery, 0x02, 0xd8, 0x00] : [s.battery];
      case "anr": return sp.id === "qc35" ? [s.anr, 0x0b] : null;
      case "cnc": return sp.id === "nc700" ? [CNC_STEPS + 1, s.cnc, 0x01] : null;
      case "prompts": return sp.reads.has("prompts") ? [((s.promptsOn ? 1 : 0) << 5) | s.promptLang, 0x00, 0x03, 0x00, 0xde] : null;
      case "sidetone": return sp.reads.has("sidetone") ? [0x0f, s.sidetone, 0x03] : null;
      case "mode": return sp.reads.has("mode") ? [s.mode] : null;
      case "autoOff": return sp.id === "qc35" ? [s.autoOff] : null;
      default: return null;
    }
  }

  onPacket(m) {
    const k = addrKey(m.fblock, m.func);
    this.received.push(k);
    const get = GET_KEYS.get(k), put = PUT_KEYS.get(k);
    if (!this.s.inited && !(m.op === OP.GET && get === "init")) return; // the QC35 ignores everything before its handshake
    if (m.op === OP.GET) {
      if (!get) { this.unexpected.push(k); return this.error(m.fblock, m.func, 4); }
      const v = this.generic && !["firmware", "name", "battery"].includes(get) ? null : this.value(get);
      if (get === "init") this.s.inited = true;
      return v ? this.status(m.fblock, m.func, v) : this.error(m.fblock, m.func, 4);
    }
    if (m.op === OP.START && put === "mode" && this.spec.writes.has("mode")) {
      if (m.payload.length !== 2 || m.payload[0] > 3) return this.error(m.fblock, m.func, 6);
      this.s.mode = m.payload[0];
      this.send(encode(m.fblock, m.func, OP.RESULT, []));
      return this.status(m.fblock, m.func, [this.s.mode]);
    }
    if (m.op !== OP.SETGET || !put) { this.unexpected.push(k + ":op" + m.op); return this.error(m.fblock, m.func, 4); }
    const p = Array.from(m.payload), s = this.s;
    const reply = () => { if (s.notify) this.status(m.fblock, m.func, this.value(put)); };
    switch (put) {
      case "notifications":
        if (p.length !== NOTIFICATIONS.length || !p.every((b, i) => b === NOTIFICATIONS[i])) return this.error(m.fblock, m.func, 6);
        s.notify = true; return this.status(m.fblock, m.func, p);
      case "anr":
        if (this.spec.id !== "qc35") return this.error(m.fblock, m.func, 4);
        if (p.length !== 1 || ![0, 1, 2, 3].includes(p[0])) return this.error(m.fblock, m.func, 6);
        s.anr = p[0]; return reply();
      case "cnc":
        if (this.spec.id !== "nc700") return this.error(m.fblock, m.func, 4);
        if (p.length !== 2 || p[0] > CNC_STEPS) return this.error(m.fblock, m.func, 6);
        s.cnc = p[0]; return reply();
      case "prompts":
        if (!this.spec.writes.has("prompts")) return this.error(m.fblock, m.func, 4);
        if (p.length !== 1 || (p[0] & 0x1f) > 22) return this.error(m.fblock, m.func, 6);
        s.promptsOn = !!(p[0] & 0x20); s.promptLang = p[0] & 0x1f; return reply();
      case "sidetone":
        if (!this.spec.writes.has("sidetone")) return this.error(m.fblock, m.func, 4);
        if (p.length !== 2 || p[1] > 3) return this.error(m.fblock, m.func, 6);
        s.sidetone = p[1]; return reply();
      case "autoOff":
        if (this.spec.id !== "qc35") return this.error(m.fblock, m.func, 4);
        if (p.length !== 1 || !AUTO_OFF.some((o) => o.value === p[0])) return this.error(m.fblock, m.func, 6);
        s.autoOff = p[0]; return reply();
      default: this.unexpected.push(k); return this.error(m.fblock, m.func, 4);
    }
  }

  close() { for (const t of this.pending) clearTimeout(t); this.pending.clear(); }
}

export function createBoseDemoTransport(modelId = "qc35") {
  let dataCb = () => {};
  const dev = new FakeBose((bytes) => dataCb(bytes), modelId);
  return {
    kind: "demo",
    service: "simulated",
    send: (bytes) => dev.receive(bytes),
    onData: (cb) => (dataCb = cb),
    close: () => dev.close(),
    device: dev,
  };
}
