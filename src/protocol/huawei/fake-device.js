// Byte-level Huawei FreeBuds simulator for demo mode and the tests. It speaks the real frame layout, answers each read in the
// shape the captured replies have (tags, widths), confirms every write the way the earbuds do (tag 0x7F with 0x000186A0 for most
// settings, tag 3 for the gesture settings), refuses values the model does not have, and pushes the battery and a mode change made
// "with the button". Requests outside the messages the app may send are counted in `unexpected` so tests can prove none was sent.

import { encode, decodeFrame } from "./framing.js";
import { SPECS, specOf, supports, key, CMD, SUCCESS, NOISE_CODE, CANCEL_LEVELS, AWARE_LEVELS, TAP_ACTIONS, HOLD_ACTIONS, CYCLES, SWIPE_ACTIONS } from "./commands.js";

const u32 = (n) => [(n >>> 24) & 0xff, (n >>> 16) & 0xff, (n >>> 8) & 0xff, n & 0xff];
const sb = (n) => n & 0xff;
const s8 = (b) => (b > 127 ? b - 256 : b);

export function initialState(sp) {
  return {
    firmware: "11.0.0.226",
    hardware: "1.0.0.1",
    name: sp.generic ? "HUAWEI FreeBuds" : `HUAWEI ${sp.name}`,
    battery: sp.tws ? 72 : 64,
    batteryL: 76, batteryR: 72, batteryCase: 58,
    charging: [0, 0, 0],
    mode: 0, // 0 off, 1 cancelling, 2 awareness
    ancLevel: 0, // code while cancelling
    awareLevel: 2,
    eqId: sp.presets ? sp.presets[0][0] : null,
    autoPause: true,
    quality: 0,
    latency: 0,
    double: [1, 2], triple: [7, 7], hold: [10, 10], cycle: [2, 2], swipe: 0,
  };
}

export class FakeHuawei {
  constructor(emit, modelId = "huawei-freebuds5i") {
    const sp = specOf(modelId);
    this.spec = sp.generic ? SPECS["huawei-freebuds5i"] : sp;
    this.limited = sp; // answers only what this model has
    this.emit = emit;
    this.s = initialState(this.spec);
    this.pending = new globalThis.Set();
    this.received = []; // key of every request
    this.unexpected = []; // requests outside what the app may send
  }

  later(fn, ms) { const t = setTimeout(() => { this.pending.delete(t); fn(); }, ms); this.pending.add(t); }
  send(cmd, params) { this.later(() => this.emit(encode(cmd, params)), 12 + Math.random() * 25); }

  has(f) { return supports(this.limited, f); }

  /** What pressing the button on a bud does: changes the mode and tells the app. */
  buttonPress(mode) {
    this.s.mode = NOISE_CODE[mode];
    this.send(CMD.noiseButton, [[1, [this.s.mode]]]);
    this.later(() => this.reply(CMD.noiseRead, [[1, this.noiseBytes()]]), 30);
  }
  pushBattery(l, r, c) {
    Object.assign(this.s, { batteryL: l, batteryR: r, batteryCase: c });
    this.send(CMD.batteryPush, [[1, Math.min(l, r)], [2, [l, r, c]], [3, this.s.charging]]);
  }

  noiseBytes() {
    const s = this.s;
    return [s.mode === 1 ? s.ancLevel : s.mode === 2 ? s.awareLevel : 0, s.mode];
  }
  reply(cmd, params) { this.send(cmd, params); }

  receive(bytes) {
    const m = decodeFrame(bytes);
    if (!m) return;
    const k = key(m.cmd);
    this.received.push(k);
    const s = this.s, sp = this.limited;
    const p = m.params;
    const isRead = [...p.values()].every((v) => v.length === 0);
    const ok = () => this.reply(m.cmd, [[0x7f, u32(SUCCESS)]]);
    const okTag3 = () => this.reply(m.cmd, [[3, [0]]]);
    const bad = () => this.reply(m.cmd, [[0x7f, u32(SUCCESS + 1)]]);
    const known = Object.values(CMD).some((c) => key(c) === k);
    if (!known) { this.unexpected.push(k); return; }
    if (isRead) {
      switch (k) {
        case key(CMD.info): return this.reply(m.cmd, [[3, s.hardware], [7, s.firmware], [10, s.name], [15, s.name]]);
        case key(CMD.battery): return this.reply(m.cmd, [[1, s.battery], ...(sp.tws ? [[2, [s.batteryL, s.batteryR, s.batteryCase]]] : []), [3, s.charging]]);
        case key(CMD.noiseRead): return this.has("anc") ? this.reply(m.cmd, [[1, this.noiseBytes()]]) : undefined;
        case key(CMD.eqRead): return this.has("eq") ? this.reply(m.cmd, [[2, sb(s.eqId)], [3, sp.presets.map(([id]) => id)]]) : undefined;
        case key(CMD.pauseRead): return this.has("autoPause") ? this.reply(m.cmd, [[1, s.autoPause ? 1 : 0]]) : undefined;
        case key(CMD.doubleRead): return this.has("double") ? this.reply(m.cmd, [[1, sb(s.double[0])], [2, sb(s.double[1])], [3, [1, 7, 2, 0, 0xff]], [4, 0xff], [6, [0, 0xff]]]) : undefined;
        case key(CMD.tripleRead): return this.has("triple") ? this.reply(m.cmd, [[1, sb(s.triple[0])], [2, sb(s.triple[1])], [3, [2, 7, 0xff]]]) : undefined;
        case key(CMD.holdRead): return this.has("hold") ? this.reply(m.cmd, [[1, sb(s.hold[0])], [2, sb(s.hold[1])], [3, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 15]], [4, 0], [6, [0, 0xff]]]) : undefined;
        case key(CMD.cycleRead): return this.has("cycle") ? this.reply(m.cmd, [[1, s.cycle[0]], [2, s.cycle[1]], [3, [1, 2, 3, 4]]]) : undefined;
        case key(CMD.swipeRead): return this.has("swipe") ? this.reply(m.cmd, [[1, sb(s.swipe)], [3, [0, 0xff]]]) : undefined;
        case key(CMD.latency): return this.has("latency") ? this.reply(m.cmd, [[2, s.latency]]) : undefined;
        case key(CMD.qualityRead): return this.has("quality") ? this.reply(m.cmd, [[2, s.quality]]) : undefined;
        default: this.unexpected.push(k); return;
      }
    }
    const v = (tag) => (p.get(tag) || [])[0];
    switch (k) {
      case key(CMD.noiseWrite): {
        const [mode, lv] = p.get(1) || [];
        if (!this.has("anc") || !(mode <= 2)) return bad();
        if (mode === 1 && lv !== 0xff) {
          const ok1 = CANCEL_LEVELS.some((c) => c.code === lv && (c.key !== "dynamic" || this.has("ancDynamic")) && (this.has("ancLevels") || c.key === "normal"));
          if (!ok1) return bad();
          s.ancLevel = lv;
        } else if (mode === 2 && lv !== 0xff) {
          if (!this.has("voiceBoost") && lv === 1) return bad();
          if (!AWARE_LEVELS.some((a) => a.code === lv)) return bad();
          s.awareLevel = lv;
        }
        s.mode = mode;
        ok();
        return this.later(() => this.reply(CMD.noiseRead, [[1, this.noiseBytes()]]), 40);
      }
      case key(CMD.eqWrite): {
        const id = s8(v(1));
        if (!this.has("eq") || !sp.presets.some(([pid]) => pid === id)) return bad();
        s.eqId = id; return ok();
      }
      case key(CMD.pauseWrite): if (!this.has("autoPause")) return bad(); s.autoPause = v(1) === 1; return ok();
      case key(CMD.doubleWrite): case key(CMD.tripleWrite): {
        const kind = k === key(CMD.doubleWrite) ? "double" : "triple";
        const side = p.has(1) ? 0 : 1, code = s8(v(side + 1));
        if (!this.has(kind) || !TAP_ACTIONS.some((a) => a.code === code)) return bad();
        s[kind][side] = code; return okTag3();
      }
      case key(CMD.holdWrite): {
        const side = p.has(1) ? 0 : 1, code = s8(v(side + 1));
        if (!this.has("hold") || !HOLD_ACTIONS.some((a) => a.code === code)) return bad();
        s.hold[side] = code; return okTag3();
      }
      case key(CMD.cycleWrite): {
        const side = p.has(1) ? 0 : 1, code = v(side + 1);
        if (!this.has("cycle") || !CYCLES.some((c) => c.code === code)) return bad();
        s.cycle[side] = code; return okTag3();
      }
      case key(CMD.swipeWrite): {
        const code = s8(v(1));
        if (!this.has("swipe") || !SWIPE_ACTIONS.some((a) => a.code === code)) return bad();
        s.swipe = code; return okTag3();
      }
      case key(CMD.latency): if (!this.has("latency")) return bad(); s.latency = v(1); return ok();
      case key(CMD.qualityWrite): if (!this.has("quality")) return bad(); s.quality = v(1); return ok();
      default: this.unexpected.push(k); return;
    }
  }

  close() { for (const t of this.pending) clearTimeout(t); this.pending.clear(); }
}

export function createHuaweiDemoTransport(modelId = "huawei-freebuds5i") {
  let dataCb = () => {};
  const dev = new FakeHuawei((bytes) => dataCb(bytes), modelId);
  return {
    kind: "demo",
    service: "simulated",
    send: (bytes) => dev.receive(bytes),
    onData: (cb) => (dataCb = cb),
    close: () => dev.close(),
    device: dev,
  };
}
