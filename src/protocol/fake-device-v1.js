// A simulated headset of Sony's older MDR dialect (WH-1000XM3 / XM2 / WF-1000XM3) for demo mode and tests.
// It answers the v1 messages in commands-v1.js with the layouts the decoder reads: 4-byte init reply,
// battery 11, codec 19, noise 67/69, EQ 57/59 (Clear Bass + 5 bands), touch d7/d9, DSEE and LDAC e7/e9,
// pause and auto power off f7/f9. Only what the model's capability list has is answered.

import { MT, encodeFrame, FrameParser } from "./framing.js";

export class FakeHeadphonesV1 {
  constructor(spec) {
    this.spec = spec;
    this.parser = new FrameParser();
    this.seq = 0;
    this.out = () => {};
    this.s = {
      mode: "anc", level: 10, voice: false, preset: 0x00, bass: 0, bands: [0, 0, 0, 0, 0],
      dsee: true, ldac: true, touch: true, ncFn: 0x00, pauseOff: true, autoOff: [0x11, 0x00],
      guide: true, surround: 0, position: 0, battery: 88, batteryL: 91, batteryR: 90, batteryCase: 70, btnL: 0x00, btnR: 0x20,
    };
    this.drain = setInterval(() => { if (this.s.battery > 5) this.s.battery -= 1; }, 90_000);
  }

  receive(bytes) {
    for (const f of this.parser.push(bytes)) {
      if (f.error || f.type === MT.ACK) continue;
      this.out(encodeFrame(MT.ACK, 1 - f.seq, []));
      setTimeout(() => this._handle(f.type, f.payload), 25 + Math.random() * 40);
    }
  }

  dispose() { clearInterval(this.drain); }

  _notify(p, type = MT.CMD1) { this.out(encodeFrame(type, this.seq, p)); this.seq ^= 1; }
  _has(c) { return this.spec.caps.includes(c); }

  _noise(op) {
    const s = this.s, wind = this._has("wind");
    const b3 = wind ? 0x02 : 0x00;
    const b4 = wind ? (s.mode === "anc" ? 2 : s.mode === "wind" ? 1 : 0) : s.mode === "anc" ? 1 : 0;
    return [op, 0x02, s.mode === "off" ? 0 : 1, b3, b4, 0x01, s.voice ? 1 : 0, s.level];
  }
  _eq(op) { return [op, 0x01, this.s.preset, 0x06, this.s.bass + 10, ...this.s.bands.map((b) => b + 10)]; }

  _handle(type, p) {
    const s = this.s;
    if (type === MT.CMD2) {
      if (p[0] === 0x46 && p[1] === 0x01) this._notify([0x47, 0x01, 0x01, s.guide ? 1 : 0], MT.CMD2);
      if (p[0] === 0x48 && p[1] === 0x01) { s.guide = p[3] === 1; this._notify([0x49, 0x01, 0x01, p[3]], MT.CMD2); }
      return;
    }
    switch (p[0]) {
      case 0x00: return this._notify([0x01, 0x00, 0x40, 0x10]); // 4 bytes = the older dialect
      case 0x04: { const v = [..."4.5.2"].map((c) => c.charCodeAt(0)); return this._notify([0x05, 0x02, v.length, ...v]); }
      case 0x10:
        if (p[1] === 0x00) return this._notify([0x11, 0x00, s.battery, 0]);
        if (p[1] === 0x01) return this._notify([0x11, 0x01, s.batteryL, 0, s.batteryR, 0]);
        if (p[1] === 0x02) return this._notify([0x11, 0x02, s.batteryCase, 0]);
        return;
      case 0x18: return this._notify([0x19, 0x00, 0x02]); // AAC
      case 0x22: return; // power off: the real headset would drop the link
      case 0x46: return this._notify([0x47, p[1], p[1] === 0x01 ? s.surround : s.position]);
      case 0x48:
        if (p[1] === 0x01) s.surround = p[2]; else s.position = p[2];
        return this._notify([0x49, p[1], p[2]]);
      case 0x56: return this._notify(this._eq(0x57));
      case 0x58:
        if (p[1] !== 0x01) return;
        if (p[2] === 0xff && p[3] === 0x06) { s.preset = 0xa0; s.bass = p[4] - 10; s.bands = Array.from(p.slice(5, 10), (v) => v - 10); }
        else { s.preset = p[2]; if (p[2] < 0xa0) { s.bass = 0; s.bands = [0, 0, 0, 0, 0]; } }
        return this._notify(this._eq(0x59));
      case 0x66: return p[1] === 0x02 ? this._notify(this._noise(0x67)) : undefined;
      case 0x68:
        if (p[1] !== 0x02) return;
        s.mode = p[2] === 0 ? "off" : this._has("wind") ? (p[4] === 2 ? "anc" : p[4] === 1 ? "wind" : "ambient") : p[4] === 1 ? "anc" : "ambient";
        s.voice = p[6] === 1; s.level = p[7];
        return this._notify(this._noise(0x69));
      case 0xd6:
        if (p[1] === 0xd1) return this._notify([0xd7, 0xd1, 0x02, s.ncFn]);
        if (p[1] === 0xd2) return this._notify([0xd7, 0xd2, 0x01, s.touch ? 1 : 0]);
        return;
      case 0xd8:
        if (p[1] === 0xd1) { s.ncFn = p[3]; return this._notify([0xd9, 0xd1, 0x02, p[3]]); }
        if (p[1] === 0xd2) { s.touch = p[3] === 1; return this._notify([0xd9, 0xd2, 0x01, p[3]]); }
        return;
      case 0xe6: return this._notify([0xe7, p[1], 0x00, p[1] === 0x01 ? (s.ldac ? 0 : 1) : s.dsee ? 1 : 0]);
      case 0xe8:
        if (p[1] === 0x01) s.ldac = p[3] === 0; else s.dsee = p[3] === 1;
        return this._notify([0xe9, p[1], 0x00, p[3]]);
      case 0xf6:
        if (p[1] === 0x03) return this._notify([0xf7, 0x03, 0x00, s.pauseOff ? 1 : 0]);
        if (p[1] === 0x04) return this._notify([0xf7, 0x04, 0x01, ...s.autoOff]);
        if (p[1] === 0x06) return this._notify([0xf7, 0x06, 0x02, s.btnL, s.btnR]);
        return;
      case 0xf8:
        if (p[1] === 0x03) { s.pauseOff = p[3] === 1; return this._notify([0xf9, 0x03, 0x00, p[3]]); }
        if (p[1] === 0x04) { s.autoOff = [p[3], p[4]]; return this._notify([0xf9, 0x04, 0x01, p[3], p[4]]); }
        if (p[1] === 0x06) { s.btnL = p[3]; s.btnR = p[4]; return this._notify([0xf9, 0x06, 0x02, p[3], p[4]]); }
        return;
    }
  }
}
