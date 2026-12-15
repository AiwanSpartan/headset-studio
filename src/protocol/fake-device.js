// A simulated WH-1000XM6 that speaks the same framed protocol, for demo mode and tests.
// It answers GETs with RET frames, applies SETs and sends NOTIFY frames back, like the real headset.
// Matches what a real XM6 (firmware 3.1.5) reported: noise control type 0x19, 10-band EQ with 13 steps
// (-6..+6, no Clear Bass), its own preset list and curves, and only two auto power off choices.

import { MT, encodeFrame, FrameParser } from "./framing.js";
import { AUTO_OFF } from "./commands.js";

// Curves read from a real XM6 for each of its presets.
const PRESET_CURVES = {
  0x00: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  0x30: [4, 4, -1, -1, 0, 0, 0, 0, 0, 0],   // Heavy
  0x31: [0, 0, 0, 0, 0, 0, 0, 2, 2, 3],     // Clear
  0x32: [4, 4, -1, -1, 0, 0, 0, 2, 2, 3],   // Hard
  0x33: [-3, -2, -1, 1, 1, 1, 0, 0, -2, -3], // Soft
  0x20: [-6, -2, 2, 3, 1, -1, 1, 3, 0, -2], // Gaming
};
const PRESET_IDS = [0x00, 0x30, 0x31, 0x32, 0x33, 0x20, 0xa0, 0xa1, 0xa2];
const EQ_STEPS = 13, EQ_MID = 6;
const AUTO_OFF_ELEMENTS = [0x10, 0x11];
const GS_NAMES = { 0xd1: "SIDETONE_SETTING", 0xd2: "MULTIPOINT_SETTING", 0xd3: "TOUCH_PANEL_SETTING" };
const GS_KEYS = { 0xd1: "capture", 0xd2: "multipoint", 0xd3: "touch" };

export class FakeHeadphones {
  constructor() {
    this.parser = new FrameParser();
    this.seq = 0;
    this.out = () => {};
    this.s = {
      mode: "anc", level: 12, voice: false, autoAmb: false, sens: 0,
      preset: 0x00, bands: [...PRESET_CURVES[0x00]],
      slots: { 0xa0: [...PRESET_CURVES[0x00]], 0xa1: [...PRESET_CURVES[0x00]], 0xa2: [...PRESET_CURVES[0x32]] },
      dsee: true, quality: true, autoOff: "takenOff", pauseOff: true,
      touch: true, multipoint: true, capture: true,
      s2c: false, s2cSens: 0, s2cTimeout: 1, ncButton: 0x02, quick: [0, 0], assistant: 0x30,
      guide: true, guideVol: 0, battery: 84, charging: false,
    };
    this.drain = setInterval(() => {
      if (this.s.battery > 5) { this.s.battery -= 1; this._notify([0x25, 0x00, this.s.battery, 0x00]); }
    }, 90_000);
  }

  /** Bytes from the app arrive here. */
  receive(bytes) {
    for (const f of this.parser.push(bytes)) {
      if (f.error || f.type === MT.ACK) continue;
      this.out(encodeFrame(MT.ACK, 1 - f.seq, []));
      setTimeout(() => this._handle(f.type, f.payload), 25 + Math.random() * 40);
    }
  }

  dispose() { clearInterval(this.drain); }

  _send(type, payload) {
    this.out(encodeFrame(type, this.seq, payload));
    this.seq ^= 1;
  }
  _notify(p, type = MT.CMD1) { this._send(type, p); }

  _noise(op) {
    const s = this.s;
    return [op, 0x19, 0x01, s.mode === "off" ? 0 : 1, s.mode === "ambient" ? 1 : 0, s.voice ? 1 : 0, s.level, s.autoAmb ? 1 : 0, s.sens];
  }
  _eq(op) { return [op, op === 0x59 ? 0x04 : 0x00, this.s.preset, this.s.bands.length, ...this.s.bands.map((b) => b + EQ_MID)]; }

  _handle(type, p) {
    const s = this.s;
    const inv = (b) => (b ? 0 : 1);
    if (type === MT.CMD2) {
      if (p[0] === 0x46 && p[1] === 0x01) this._send(MT.CMD2, [0x47, 0x01, inv(s.guide), 0x00]);
      if (p[0] === 0x46 && p[1] === 0x20) this._send(MT.CMD2, [0x47, 0x20, s.guideVol & 0xff, 0x00]);
      if (p[0] === 0x48 && p[1] === 0x01) { s.guide = p[2] === 0; this._send(MT.CMD2, [0x49, 0x01, p[2], 0x00]); }
      if (p[0] === 0x48 && p[1] === 0x20) { s.guideVol = p[2] > 127 ? p[2] - 256 : p[2]; this._send(MT.CMD2, [0x49, 0x20, p[2], 0x00]); }
      return;
    }
    switch (p[0]) {
      case 0x00: return this._notify([0x01, 0x00, 0x03, 0x00, 0x10, 0x04, 0x00, 0x00]);
      case 0x04: { const v = [..."3.1.5"].map((c) => c.charCodeAt(0)); return this._notify([0x05, 0x02, v.length, ...v]); }
      case 0x12: return this._notify([0x13, 0x02, 0x10]);
      case 0x22: return this._notify([0x23, 0x00, s.battery, s.charging ? 1 : 0]);
      case 0x24: return; // power off: the real headset would drop the link
      case 0x20: // auto power off options
        if (p[1] === 0x05) return this._notify([0x21, 0x05, AUTO_OFF_ELEMENTS.length, ...AUTO_OFF_ELEMENTS]);
        return;
      case 0x50: // EQ capability: bands, steps, then each preset id with an empty name
        return this._notify([0x51, 0x04, 0x0a, EQ_STEPS, PRESET_IDS.length, ...PRESET_IDS.flatMap((id) => [id, 0x00])]);
      case 0x26:
        if (p[1] === 0x05) { const m = AUTO_OFF.find((a) => a.key === s.autoOff); return this._notify([0x27, 0x05, ...m.code]); }
        return;
      case 0x28: { // like the XM6: choices it does not have are ignored
        const m = AUTO_OFF.find((a) => a.code[0] === p[2] && a.code[1] === p[3]);
        if (!m || !AUTO_OFF_ELEMENTS.includes(p[2])) return;
        s.autoOff = m.key;
        return this._notify([0x29, 0x05, p[2], p[3]]);
      }
      case 0x56: return this._notify(this._eq(0x57));
      case 0x58:
        if (!PRESET_IDS.includes(p[2])) return; // like the XM6: unknown presets are silently ignored
        s.preset = p[2];
        if (p[2] >= 0xa0 && p.length > 4) s.slots[p[2]] = Array.from(p.slice(4), (v) => Math.max(-EQ_MID, Math.min(EQ_MID, v - EQ_MID)));
        s.bands = [...(p[2] >= 0xa0 ? s.slots[p[2]] : PRESET_CURVES[p[2]])];
        return this._notify(this._eq(0x59));
      case 0x66: return p[1] === 0x19 ? this._notify(this._noise(0x67)) : undefined; // like the XM6: no reply to 0x15
      case 0x68:
        if (p[1] !== 0x19) return;
        s.mode = p[3] === 0 ? "off" : p[4] === 1 ? "ambient" : "anc";
        s.voice = p[5] === 1; s.level = p[6]; s.autoAmb = p[7] === 1; s.sens = p[8];
        return this._notify(this._noise(0x69));
      // General-setting slots, laid out like the XM6: D1 sidetone, D2 multipoint, D3 touch panel.
      case 0xd0: {
        const name = GS_NAMES[p[1]];
        if (!name) return;
        const bytes = [...name].map((c) => c.charCodeAt(0));
        return this._notify([0xd1, p[1], 0x00, 0x01, bytes.length, ...bytes, 0x00]);
      }
      case 0xd6: {
        const key = GS_KEYS[p[1]];
        if (!key) return;
        return this._notify([0xd7, p[1], 0x00, inv(s[key])]);
      }
      case 0xd8: {
        const key = GS_KEYS[p[1]];
        if (!key) return;
        s[key] = p[3] === 0;
        return this._notify([0xd9, p[1], 0x00, p[3]]);
      }
      case 0xe6: return this._notify([0xe7, p[1], p[1] === 0x01 ? (s.dsee ? 1 : 0) : inv(s.quality)]);
      case 0xe8:
        if (p[1] === 0x01) s.dsee = p[2] === 1; else s.quality = p[2] === 0;
        return this._notify([0xe9, p[1], p[2]]);
      case 0xf6:
        if (p[1] === 0x01) return this._notify([0xf7, 0x01, inv(s.pauseOff)]);
        if (p[1] === 0x04) return this._notify([0xf7, 0x04, s.assistant]);
        if (p[1] === 0x0c) return this._notify([0xf7, 0x0c, inv(s.s2c), 0x01]);
        if (p[1] === 0x0d) return this._notify([0xf7, 0x0d, 0x02, ...s.quick]);
        return;
      case 0xf8:
        if (p[1] === 0x01) { s.pauseOff = p[2] === 0; return this._notify([0xf9, 0x01, p[2]]); }
        if (p[1] === 0x04) { s.assistant = p[2]; return this._notify([0xf9, 0x04, p[2]]); }
        if (p[1] === 0x0c) { s.s2c = p[2] === 0; return this._notify([0xf9, 0x0c, p[2], 0x01]); }
        if (p[1] === 0x0d) { s.quick = [p[3], p[4]]; return this._notify([0xf9, 0x0d, 0x02, p[3], p[4]]); }
        return;
      case 0xfa:
        if (p[1] === 0x0c) return this._notify([0xfb, 0x0c, s.s2cSens, s.s2cTimeout]);
        if (p[1] === 0x03) return this._notify([0xfb, 0x03, 0x01, 0x35, 0x01, 0x00, s.ncButton]);
        return;
      case 0xfc:
        if (p[1] === 0x0c) { s.s2cSens = p[2]; s.s2cTimeout = p[3]; return this._notify([0xfd, 0x0c, p[2], p[3]]); }
        if (p[1] === 0x03) { s.ncButton = p[6]; return this._notify([0xfd, 0x03, 0x01, p[3], 0x01, 0x00, p[6]]); }
        return;
    }
  }
}

/** Transport wrapper so the Session can talk to the simulated headset. */
export function createDemoTransport() {
  const dev = new FakeHeadphones();
  let cb = () => {};
  dev.out = (bytes) => setTimeout(() => cb(bytes), 8);
  return {
    kind: "demo",
    device: dev,
    send: (bytes) => dev.receive(bytes),
    onData: (fn) => (cb = fn),
    close: () => dev.dispose(),
  };
}
