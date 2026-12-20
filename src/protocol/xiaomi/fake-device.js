// Byte-level Xiaomi / Redmi earbuds simulator for demo mode and the tests. It speaks the real message layout, answers every
// request with the same sequence number, confirms each setting and sends the notification the earbuds send when the noise
// mode changes. A value outside what the model has is answered with an error status, and any request outside the app's
// allow-list is counted in `unexpected` so tests can prove the app never sent it. It does not run the handshake.

import { encode, Parser, TYPE } from "./framing.js";
import { OP, CFG, MODES, ANC_STRENGTHS, TRANSPARENCY, EQ_PRESETS, ACTIONS, LONG_ACTIONS, CYCLES, GESTURE_TYPES, EQ_HZ, SPECS, specOf, supports } from "./commands.js";

const byCode = (list, code) => list.find((x) => x.code === code);
const by = (list, key) => list.find((x) => x.key === key);

export function initialState(spec) {
  const gestures = {};
  for (const g of spec.touch) for (const side of ["L", "R"]) gestures[`${g.type}.${side}`] = g.type === "long" ? (spec.long.includes("noise") ? "noise" : spec.long[0]) : g.type === "double" ? "playPause" : g.type === "triple" ? (side === "L" ? "prev" : "next") : "playPause";
  return {
    battery: [82, 79, 94],
    noise: spec.modes.length ? "anc" : "off",
    ancStrength: spec.ancStrengths[0] || "balanced",
    transStrength: spec.transStrengths[0] || "regular",
    adaptiveAnc: false,
    adaptiveSound: false,
    autoAnswer: false,
    dualConnection: false,
    wear: true,
    eqPreset: spec.eq[0] || "standard",
    customEq: new Array(10).fill(0),
    gestures,
    cycleL: "all",
    cycleR: "all",
  };
}

const batt = (b) => b.map((v) => v & 0x7f);

export class FakeXiaomi {
  constructor(emit, modelId = "redmi-buds-5-pro") {
    const found = specOf(modelId);
    this.spec = found.generic ? SPECS["redmi-buds-4-active"] : found;
    this.emit = emit;
    this.parser = new Parser();
    this.s = initialState(this.spec);
    this.pending = new globalThis.Set();
    this.received = []; // opcode of every request
    this.unexpected = []; // requests outside the allow-list
    this.seq = 100;
  }

  later(fn, ms) { const t = setTimeout(() => { this.pending.delete(t); fn(); }, ms); this.pending.add(t); }
  out(bytes) { this.later(() => this.emit(bytes), 10 + Math.random() * 20); }
  reply(req, opcode, payload = []) { this.out(encode(TYPE.RESPONSE, opcode, req.seq, payload)); }
  notify(opcode, payload, delay = 40) { this.later(() => this.out(encode(TYPE.EARBUDS_NOTIFY, opcode, (this.seq = (this.seq + 1) & 0xff), payload)), delay); }

  receive(bytes) {
    for (const m of this.parser.push(bytes)) {
      if (m.error || m.response) continue;
      this.handle(m);
    }
  }

  strengthPayload(target) {
    return target === 1 ? [1, by(ANC_STRENGTHS, this.s.ancStrength).code] : [2, by(TRANSPARENCY, this.s.transStrength).code];
  }
  noteMode() {
    const s = this.s;
    const strength = s.noise === "anc" ? by(ANC_STRENGTHS, s.ancStrength).code : s.noise === "ambient" ? by(TRANSPARENCY, s.transStrength).code : 0;
    this.notify(OP.NOTIFY_CONFIG, [4, 0x00, 0x0b, by(MODES, s.noise).code, strength]);
  }

  config(id) {
    const s = this.s;
    const sp = this.spec;
    const wrap = (...v) => [v.length + 1, 0x00, id, ...v.slice(0)].map((x, i) => (i === 0 ? v.length + 2 : x));
    switch (id) {
      case CFG.strength: return [3 + 1, 0x00, id, ...this.strengthPayload(s.noise === "ambient" ? 2 : 1)];
      case CFG.adaptiveAnc: return wrap(s.adaptiveAnc ? 1 : 0);
      case CFG.adaptiveSound: return wrap(s.adaptiveSound ? 1 : 0);
      case CFG.autoAnswer: return wrap(s.autoAnswer ? 1 : 0);
      case CFG.dualConnection: return wrap(s.dualConnection ? 1 : 0);
      case CFG.eqPreset: return wrap(by(EQ_PRESETS, s.eqPreset).code);
      case CFG.longGestures: return wrap(by(CYCLES, s.cycleL).code, by(CYCLES, s.cycleR).code);
      case CFG.gestures: {
        const v = [];
        for (const g of sp.touch) {
          const list = g.type === "long" ? LONG_ACTIONS : ACTIONS;
          v.push(by(GESTURE_TYPES, g.type).code, by(list, s.gestures[`${g.type}.L`]).code, by(list, s.gestures[`${g.type}.R`]).code);
        }
        return [v.length + 2, 0x00, id, ...v];
      }
      case CFG.eqCurve: {
        // Seven bytes between the id and the first (frequency, level) entry, so the first level sits at index 12 as Gadgetbridge reads it
        const head = [0x05, 0x01, 0x01, EQ_HZ.length, 0x00, 0x00, 0x00];
        const bands = EQ_HZ.flatMap((hz, i) => { const v = s.customEq[i]; return [(hz >> 8) & 0xff, hz & 0xff, v < 0 ? 0x80 | -v : v]; });
        return [3 + head.length + bands.length - 1, 0x00, id, ...head, ...bands];
      }
    }
    return null;
  }

  handle(m) {
    const s = this.s, sp = this.spec;
    this.received.push(m.opcode);
    const p = m.payload;
    switch (m.opcode) {
      case OP.DEVICE_INFO: {
        const tlv = (idx, data) => [data.length + 1, idx, ...data];
        return this.reply(m, OP.DEVICE_INFO, [...tlv(0x01, [0x20, 0x31, 0x40, 0x12]), ...tlv(0x03, [0x27, 0x17, 0x50, 0x6c]), ...tlv(0x07, s.battery)]);
      }
      case OP.RUN_INFO: return this.reply(m, OP.RUN_INFO, [2, 0x09, by(MODES, s.noise).code, 2, 0x0a, s.wear ? 0 : 1]);
      case OP.GET_CONFIG: {
        if (p.length !== 2 || p[0] !== 0 || !Object.values(CFG).includes(p[1]) || p[1] === CFG.find) { this.unexpected.push(m.opcode); return this.reply(m, OP.GET_CONFIG, [1, 0xff]); }
        const body = this.config(p[1]);
        if (!body) return this.reply(m, OP.GET_CONFIG, [2, 0x00, p[1]]);
        this.reply(m, OP.GET_CONFIG, body);
        if (p[1] === CFG.strength && sp.transStrengths.length && sp.ancStrengths.length) this.later(() => this.out(encode(TYPE.EARBUDS_NOTIFY, OP.GET_CONFIG, (this.seq = (this.seq + 1) & 0xff), [4, 0x00, CFG.strength, ...this.strengthPayload(s.noise === "ambient" ? 1 : 2)])), 30);
        return;
      }
      case OP.NOISE: {
        if (p[0] === 0x02 && p[1] === 0x04) {
          const k = byCode(MODES, p[2]);
          if (!k || !sp.modes.includes(k.key)) return this.reply(m, OP.NOISE, [0x04]);
          s.noise = k.key;
          this.reply(m, OP.NOISE, [0x00]);
          return this.noteMode();
        }
        if (p[0] === 0x02 && p[1] === 0x06 && sp.wear) { s.wear = p[2] === 0; return this.reply(m, OP.NOISE, [0x00]); }
        break;
      }
      case OP.SET_CONFIG: {
        const [len, zero, id, ...v] = p;
        if (zero !== 0 || len !== p.length - 1) break;
        const bad = () => this.reply(m, OP.SET_CONFIG, [0x04]);
        switch (id) {
          case CFG.strength: {
            if (v[0] === 1) { const k = byCode(ANC_STRENGTHS, v[1]); if (!k || !sp.ancStrengths.includes(k.key)) return bad(); s.ancStrength = k.key; }
            else if (v[0] === 2) { const k = byCode(TRANSPARENCY, v[1]); if (!k || !sp.transStrengths.includes(k.key)) return bad(); s.transStrength = k.key; }
            else return bad();
            this.reply(m, OP.SET_CONFIG, [0x00]);
            return this.noteMode();
          }
          case CFG.adaptiveAnc: if (!sp.adaptiveAnc) return bad(); s.adaptiveAnc = v[0] === 1; return this.reply(m, OP.SET_CONFIG, [0]);
          case CFG.adaptiveSound: if (!sp.adaptiveSound) return bad(); s.adaptiveSound = v[0] === 1; return this.reply(m, OP.SET_CONFIG, [0]);
          case CFG.autoAnswer: if (!sp.autoAnswer) return bad(); s.autoAnswer = v[0] === 1; return this.reply(m, OP.SET_CONFIG, [0]);
          case CFG.dualConnection: if (!sp.dualConnection) return bad(); s.dualConnection = v[0] === 1; return this.reply(m, OP.SET_CONFIG, [0]);
          case CFG.eqPreset: { const k = byCode(EQ_PRESETS, v[0]); if (!k || !sp.eq.includes(k.key)) return bad(); s.eqPreset = k.key; return this.reply(m, OP.SET_CONFIG, [0]); }
          case CFG.eqCurve: {
            if (!sp.customEq || v.length !== 4 + EQ_HZ.length * 3) return bad();
            s.customEq = EQ_HZ.map((_, i) => { const b = v[6 + i * 3]; return b & 0x80 ? -(b & 0x7f) : b; });
            return this.reply(m, OP.SET_CONFIG, [0]);
          }
          case CFG.longGestures: {
            const l = byCode(CYCLES, v[0]), r = byCode(CYCLES, v[1]);
            if (!sp.cycle || (v[0] !== 0xff && !l) || (v[1] !== 0xff && !r)) return bad();
            if (l) s.cycleL = l.key;
            if (r) s.cycleR = r.key;
            return this.reply(m, OP.SET_CONFIG, [0]);
          }
          case CFG.gestures: {
            const g = byCode(GESTURE_TYPES, v[0]);
            const def = g && sp.touch.find((x) => x.type === g.key);
            if (!def) return bad();
            const list = g.key === "long" ? LONG_ACTIONS : ACTIONS;
            const l = byCode(list, v[1]), r = byCode(list, v[2]);
            if ((v[1] !== 0xff && (!l || !def.actions.includes(l.key))) || (v[2] !== 0xff && (!r || !def.actions.includes(r.key)))) return bad();
            if (l) s.gestures[`${g.key}.L`] = l.key;
            if (r) s.gestures[`${g.key}.R`] = r.key;
            return this.reply(m, OP.SET_CONFIG, [0]);
          }
        }
        break;
      }
    }
    this.unexpected.push(m.opcode);
    this.reply(m, m.opcode, [0x01]);
  }

  close() { for (const t of this.pending) clearTimeout(t); this.pending.clear(); }
}

export function createXiaomiDemoTransport(modelId = "redmi-buds-5-pro") {
  let dataCb = () => {};
  const dev = new FakeXiaomi((bytes) => dataCb(bytes), modelId);
  return {
    kind: "demo",
    service: "simulated",
    send: (bytes) => dev.receive(bytes),
    onData: (cb) => (dataCb = cb),
    close: () => dev.close(),
    device: dev,
  };
}
export { supports };
