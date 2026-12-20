// Byte-level Realme / OnePlus earbuds simulator for demo mode and the tests. It speaks the real packet layout, answers
// each request with the same sequence number and the command's reply code, confirms every setting and sends the unsolicited
// notification the earbuds send when the noise mode or a switch changes. A value outside what the model's table allows is
// answered with status 4, and any request outside the app's allow-list is counted in `unexpected` so tests can prove the
// app never sent it.

import { encode, Parser } from "./framing.js";
import { CMD, RESPONSE, EVENT, FEATURES, ACTIONS, GESTURES, SPECS, specOf, ALLOWED } from "./commands.js";

const FEATURE_BY_ID = new Map(Object.entries(FEATURES).map(([k, f]) => [f.id, k]));
const ACTION_BY_CODE = new Map(Object.entries(ACTIONS).map(([k, a]) => [a.code, k]));
const GESTURE_BY_CODE = new Map(Object.entries(GESTURES).map(([k, g]) => [g.code, k]));

export function initialState(spec) {
  const gestures = {};
  for (const side of spec.sides) for (const t of spec.touch) gestures[`${side.key}.${t.type}`] = t.actions.includes("playPause") ? "playPause" : t.actions[0];
  if (gestures["L.hold"] !== undefined && spec.touch.find((t) => t.type === "hold")?.actions.includes("noise")) { gestures["L.hold"] = "noise"; gestures["R.hold"] = "noise"; }
  const on = Object.fromEntries(spec.features.map((f) => [f, f === "inEar" || f === "autoAnswer"]));
  return {
    productId: spec.productId || "000000",
    firmware: "1,2,1.0.36.6",
    battery: [78, 74, 91],
    charging: [false, false, false],
    noise: spec.anc ? (spec.anc.levels ? "anc" : "anc") : "off",
    ancLevel: "high",
    cycle: spec.cycle ? ["off", "ambient", "anc"] : null,
    eqPreset: spec.eq ? spec.eq[0].id : 0,
    gestures,
    features: on,
    wear: [3, 3],
  };
}

const bytesOf = (n) => { const out = []; do { out.push(n & 0xff); n >>>= 8; } while (n); return out; };

export class FakeOpo {
  constructor(emit, modelId = "realme-air7") {
    const found = specOf(modelId);
    this.spec = found.generic ? SPECS["realme-air7"] : found;
    this.emit = emit;
    this.parser = new Parser();
    this.s = initialState(this.spec);
    this.pending = new globalThis.Set();
    this.received = []; // command id of every request
    this.unexpected = []; // requests outside the allow-list
    this.seq = 100;
  }

  later(fn, ms) { const t = setTimeout(() => { this.pending.delete(t); fn(); }, ms); this.pending.add(t); }
  out(bytes) { this.later(() => this.emit(bytes), 10 + Math.random() * 20); }
  reply(req, payload) { this.out(encode(req.cmd | RESPONSE, req.seq, payload)); }
  notify(cmd, payload, delay = 40) { this.later(() => this.out(encode(cmd, (this.seq = (this.seq + 1) & 0xff), payload)), delay); }

  ancBytes(noise, level) {
    const t = this.spec.anc;
    const e = noise === "off" ? t.off : noise === "ambient" ? t.ambient : t.levels ? t.levels[level] : t.anc;
    return e.event;
  }
  noteAnc() { this.notify(CMD.EVENT, [EVENT.ANC, 0x01, 0x01, ...this.ancBytes(this.s.noise, this.s.ancLevel)]); }

  receive(bytes) {
    for (const m of this.parser.push(bytes)) {
      if (m.error) continue;
      this.received.push(m.cmd);
      if (!ALLOWED.has(m.cmd)) { this.unexpected.push(m.cmd); this.reply(m, [1]); continue; }
      this.handle(m);
    }
  }

  handle(m) {
    const sp = this.spec, s = this.s, p = m.payload;
    switch (m.cmd) {
      case CMD.HANDSHAKE: return this.reply(m, [0]);
      case CMD.SUBSCRIBE: return this.reply(m, [0]);
      case CMD.PRODUCT_ID: return this.reply(m, [0, ...[0, 8, 16].map((sh) => parseInt(s.productId, 16) >> sh & 0xff)]);
      case CMD.VERSION: return this.reply(m, [0, s.firmware.length, ...new TextEncoder().encode(s.firmware)]);
      case CMD.BATTERY: {
        const lvl = (i) => s.battery[i] | (s.charging[i] ? 0x80 : 0);
        return this.reply(m, sp.battery === "one" ? [0, 1, 1, lvl(0)] : [0, 3, 1, lvl(0), 2, lvl(1), 3, lvl(2)]);
      }
      case CMD.EARBUDS_STATUS: return this.reply(m, [0, 2, 1, s.wear[0], 2, s.wear[1]]);
      case CMD.ANC_GET: {
        if (!sp.anc) return this.reply(m, [4]);
        if (p[0] === 0x01) return this.reply(m, [0, 1, 1, ...this.ancBytes(s.noise, s.ancLevel)]);
        if (p[0] === 0x02 && sp.cycle) return this.reply(m, [0, 2, 1, ...bytesOf(s.cycle.reduce((n, k) => n | sp.cycle.bits[k], 0))]);
        return this.reply(m, [4]);
      }
      case CMD.FEATURES_GET: {
        const ids = p.slice(1, 1 + p[0]).filter((id) => sp.features.includes(FEATURE_BY_ID.get(id)));
        return this.reply(m, [0, ids.length, ...ids.flatMap((id) => [id, s.features[FEATURE_BY_ID.get(id)] ? 1 : 0])]);
      }
      case CMD.EQ_GET: return sp.eq ? this.reply(m, [0, s.eqPreset]) : this.reply(m, [4]);
      case CMD.KEY_GET: {
        const out = [];
        for (const side of sp.sides) for (const t of sp.touch) out.push(side.dev, 0x01, GESTURES[t.type].code, ACTIONS[s.gestures[`${side.key}.${t.type}`]].code);
        return this.reply(m, [0, out.length / 4, ...out]);
      }
      case CMD.ANC_SET: {
        if (!sp.anc) return this.reply(m, [4]);
        if (p[0] === 0x01) {
          const body = p.slice(2).join();
          const t = sp.anc;
          const hit = [["off", null, t.off], ["ambient", null, t.ambient], ["anc", null, t.anc], ...(t.levels ? Object.entries(t.levels).map(([l, e]) => ["anc", l, e]) : [])].find(([, , e]) => e && e.set.join() === body);
          if (!hit) return this.reply(m, [4]);
          s.noise = hit[0]; if (hit[1]) s.ancLevel = hit[1];
          this.reply(m, [0]);
          return this.noteAnc();
        }
        if (p[0] === 0x02 && sp.cycle) {
          const mask = p.slice(2).reduce((n, b, i) => n | (b << (8 * i)), 0);
          const modes = Object.keys(sp.cycle.bits).filter((k) => (mask & sp.cycle.bits[k]) === sp.cycle.bits[k]);
          if (modes.length < 2) return this.reply(m, [4]);
          s.cycle = modes;
          return this.reply(m, [0]);
        }
        return this.reply(m, [4]);
      }
      case CMD.FEATURE_SET: {
        const name = FEATURE_BY_ID.get(p[0]);
        if (!name || !sp.features.includes(name) || p[1] > 1) return this.reply(m, [4]);
        s.features[name] = p[1] === 1;
        this.reply(m, [0]);
        return this.notify(CMD.FEATURE_EVENT, [1, p[0], p[1]]);
      }
      case CMD.SPATIAL_SET: return this.reply(m, [0]);
      case CMD.EQ_SET: {
        if (!sp.eq || !sp.eq.some((e) => e.id === p[0])) return this.reply(m, [4]);
        s.eqPreset = p[0];
        this.reply(m, [0]);
        return this.notify(CMD.EQ_EVENT, [0, p[0]]);
      }
      case CMD.KEY_SET: {
        const side = sp.sides.find((x) => x.dev === p[1]);
        const type = GESTURE_BY_CODE.get(p[3]);
        const act = ACTION_BY_CODE.get(p[4]);
        const g = sp.touch.find((t) => t.type === type);
        if (!side || !g || !act || !g.actions.includes(act)) return this.reply(m, [4]);
        s.gestures[`${side.key}.${type}`] = act;
        return this.reply(m, [0]);
      }
    }
    this.unexpected.push(m.cmd);
    this.reply(m, [1]);
  }

  close() { for (const t of this.pending) clearTimeout(t); this.pending.clear(); }
}

export function createOpoDemoTransport(modelId = "realme-air7") {
  let dataCb = () => {};
  const dev = new FakeOpo((bytes) => dataCb(bytes), modelId);
  return {
    kind: "demo",
    service: "simulated",
    send: (bytes) => dev.receive(bytes),
    onData: (cb) => (dataCb = cb),
    close: () => dev.close(),
    device: dev,
  };
}
