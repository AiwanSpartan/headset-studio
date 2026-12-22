// Byte-level Liberty 4 NC simulator for demo mode and tests. Starts from a real state packet
// captured in OpenSCQ30's test suite and answers set commands the way the earbuds do (echoing
// the command id), applying the change to its own state packet so a re-read reflects it.

import { Parser, encodeInbound, OUT_HDR } from "./framing.js";
import { CMD } from "./commands.js";
import { scSpecOf } from "./models.js";
import { A3953_OFF, A3028_OFF, A3949_OFF, A3004_OFF } from "./layouts.js";

// Device-specific serial number digits are zeroed in every sample: they belong to somebody's real earbuds.

// Known-good A3947 state body (OpenSCQ30 a3947.rs tests). Firmware 05.88, case 2/5, NC manual 5.
export const SAMPLE_STATE = [
  1, 1, 4, 4, 0, 0, 48, 53, 46, 56, 56, 48, 53, 46, 56, 56, 51, 57, 52, 55, 48, 48, 48, 48, 48, 48, 48, 48, 48, 48, 48, 48,
  48, 48, 46, 48, 48, 254, 254, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 255, 255, 255, 255, 255, 255, 255, 255,
  255, 255, 0, 0, 112, 117, 140, 148, 150, 142, 134, 131, 60, 60, 112, 117, 140, 148, 150, 142, 134, 131, 60, 60, 104, 100,
  34, 64, 0, 112, 117, 140, 148, 150, 142, 134, 131, 60, 60, 112, 117, 140, 148, 150, 142, 134, 131, 60, 60, 0, 0, 18, 17,
  102, 17, 101, 17, 50, 17, 51, 17, 68, 17, 68, 0, 33, 0, 32, 0x35, 0, 0x50, 1, 0, 1, 1, 3, 0, 0, 0, 0, 255, 1, 3, 49, 1, 0,
  0, 1, 0, 0, 1, 0, 1, 80, 1, 0, 0, 1, 1, 1, 1, 255,
];

// Offsets into SAMPLE_STATE, matching decodeState's read order.
const OFF = { bat: 2, eqPreset: 37, eqL: 39, eqR: 49, hearEnabled: 60, buttons: 109, cycle: 125, modes: 126, caseBat: 139,
  soundLeak: 141, gaming: 143, touchTone: 144, surround: 148, volLimit: 149, autoPlay: 152, wearTone: 153, autoOff: 154,
  touchLock: 156, lowBat: 157 };
const FLAG_OFF = { "0183": OFF.touchTone, "0181": OFF.autoPlay, "018c": OFF.wearTone, "0486": OFF.touchLock,
  "0286": OFF.surround, "1085": OFF.gaming, "1086": OFF.soundLeak, "1082": OFF.lowBat };

// Known-good A3953 (Liberty 4) state body, a real capture from OpenSCQ30's tests. Firmware 03.23, ambient mode Normal, 30 min auto-off.
export const SAMPLE_A3953 = [
  1, 1, 5, 5, 0, 0, 48, 51, 46, 50, 51, 48, 51, 46, 50, 51, 51, 57, 53, 51, 48, 48, 48, 48, 48, 48, 48, 48, 48, 48, 48, 48,
  0, 0, 120, 120, 120, 120, 120, 120, 120, 120, 0, 0, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 0, 60, 60, 60,
  60, 60, 60, 60, 60, 0, 0, 60, 60, 60, 60, 60, 60, 60, 60, 0, 0, 0, 0, 0, 0, 0, 60, 60, 60, 60, 60, 60, 60, 60, 0, 0, 60,
  60, 60, 60, 60, 60, 60, 60, 0, 0, 0, 0, 18, 17, 102, 17, 102, 17, 52, 17, 52, 17, 36, 17, 36, 17, 82, 17, 83, 3, 2, 48,
  0, 0, 1, 1, 0, 0, 0, 0, 255, 255, 1, 1, 0, 5, 0, 0, 0, 1, 2, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0, 120, 255, 50, 0, 255, 255,
];

// Known-good A3028 (Life Q30) state body (OpenSCQ30 a3028.rs): battery 5/5, custom EQ, Normal mode, firmware 02.30,
// plus the optional trailing block (touch on, auto power off 30 min). The Q35 (A3027) swaps that block for a wearing-detection flag.
const Q30_CORE = [
  5, 0, 0xfe, 0xfe, 0x3c, 0xb4, 0x8f, 0xa0, 0x8e, 0xb4, 0x74, 0x88, // battery, charging, preset, 8 bands
  ...Array(23).fill(0), // gender, age range, basic Hear ID
  2, 0, 1, 0, // sound modes: Normal, Transport, vocal transparency, custom level 0
  0x30, 0x32, 0x2e, 0x33, 0x30, // firmware "02.30"
  0x30, 0x32, 0x39, 0x30, ...Array(12).fill(0x30), // serial
];
export const SAMPLE_A3028 = [...Q30_CORE, 0, 1, 0, 1, 2, 1, 1];
export const SAMPLE_A3027 = [...Q30_CORE, 1, 1];

// Known-good A3949 (R50i, the same hardware code as the P20i) state body, a real capture from OpenSCQ30's tests. Firmware 19.43.
export const SAMPLE_A3949 = [
  0, 1, 3, 3, 0, 0, 49, 57, 46, 52, 51, 49, 57, 46, 52, 51, 51, 57, 52, 57, 48, 48, 48, 48, 48, 48, 48, 48, 48, 48, 48, 48,
  0, 0, 120, 120, 120, 120, 120, 120, 120, 120, 120, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 14, 1, 246, 1, 246, 1, 98, 1, 99, 1, 51, 1, 51,
  255, 255, 255, 49, 0, 0, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255,
];

// A3004 (Q20i) state body built from OpenSCQ30's packet definition (it has no capture): battery 4/5, firmware 02.15, flat EQ, Normal.
export const SAMPLE_A3004 = [
  4, 0, ...Array.from("02.153004000000000000", (c) => c.charCodeAt(0)),
  0, 0, 120, 120, 120, 120, 120, 120, 120, 120, 120, 0, 2, 0, 0, 0,
];

const SAMPLES = { a3947: SAMPLE_STATE, a3953: SAMPLE_A3953, a3028: SAMPLE_A3028, a3949: SAMPLE_A3949, a3004: SAMPLE_A3004 };

export class FakeLiberty {
  constructor(emit, model) {
    this.emit = emit;
    this.parser = new Parser(OUT_HDR);
    this.spec = scSpecOf(model);
    this.layout = this.spec.layout;
    this.state = [...(this.spec.code === "A3027" ? SAMPLE_A3027 : SAMPLES[this.layout])];
    this.ldac = 0;
    this.drain = this.layout !== "a3947" ? null : setInterval(() => {
      const b = this.state;
      if (b[OFF.bat] > 1 && Math.random() < 0.35) b[OFF.bat] -= 1;
      if (b[OFF.bat + 1] > 1 && Math.random() < 0.35) b[OFF.bat + 1] -= 1;
      this.reply([0x01, 0x03], [b[OFF.bat], b[OFF.bat + 1]]);
    }, 120000);
  }

  reply(cmd, body) { setTimeout(() => this.emit(encodeInbound(cmd, body)), 25 + Math.random() * 40); }

  receive(bytes) {
    for (const p of this.parser.push(bytes)) {
      if (p.error) continue;
      this.handle(p.cmd, p.body);
    }
  }

  /** The two newer layouts: the same command ids, different byte positions. */
  handleOther(k, cmd, body) {
    const b = this.state;
    const a = this.layout === "a3953";
    if (this.layout === "a3949" || this.layout === "a3004") return this.handleBudget(k, cmd, body);
    if (k === "017f") return this.reply(cmd, [b[A3953_OFF.ldac]]);
    if (k === "01ff") { b[A3953_OFF.ldac] = body[0] ? 1 : 0; return this.reply(cmd, []); }
    if (k === "0681") {
      const at = a ? A3953_OFF.modes : A3028_OFF.modes;
      const n = a ? 6 : 4;
      b.splice(at, n, ...body.slice(0, n));
      this.reply(cmd, []);
      return this.reply(CMD.soundModesUpdate, body.slice(0, n));
    }
    if (a && k === "0682") { b[A3953_OFF.cycle] = (b[A3953_OFF.cycle] & 0xf0) | (body[0] & 0x0f); return this.reply(cmd, []); }
    if (a && k === "0387") {
      b[A3953_OFF.eqPreset] = body[0]; b[A3953_OFF.eqPreset + 1] = body[1];
      b.splice(A3953_OFF.eqL, 10, ...body.slice(4, 14));
      b.splice(A3953_OFF.eqR, 10, ...body.slice(14, 24));
      b[A3953_OFF.hearEnabled] = body[26];
      return this.reply(cmd, []);
    }
    if (!a && k === "0281") {
      b[A3028_OFF.eqPreset] = body[0]; b[A3028_OFF.eqPreset + 1] = body[1];
      b.splice(A3028_OFF.eqBands, 8, ...body.slice(2, 10));
      return this.reply(cmd, []);
    }
    if (k === "0186") {
      const at = a ? A3953_OFF.autoOff : A3028_OFF.extras + 3;
      if (a || b.length >= A3028_OFF.extras + 5) { b[at] = body[0]; b[at + 1] = body[1]; }
      return this.reply(cmd, []);
    }
    this.reply(cmd, []);
  }

  /** P20i and Q20i: EQ with its DRC copy, plus game mode and touch tone (P20i) or sound modes (Q20i). */
  handleBudget(k, cmd, body) {
    const b = this.state, buds = this.layout === "a3949";
    if (k === "0283") {
      const at = buds ? A3949_OFF.eqPreset : A3004_OFF.eqPreset;
      b.splice(at, 12, ...body.slice(0, 12));
    } else if (buds && k === "0187") b[A3949_OFF.gaming] = body[0] ? 1 : 0;
    else if (buds && k === "0183") b[A3949_OFF.touchTone] = body[0] ? 1 : 0;
    else if (!buds && k === "0681") {
      b.splice(A3004_OFF.modes, 4, ...body.slice(0, 4));
      this.reply(cmd, []);
      return this.reply(CMD.soundModesUpdate, body.slice(0, 4));
    }
    this.reply(cmd, []);
  }

  handle(cmd, body) {
    const k = ((cmd[0] << 8) | cmd[1]).toString(16).padStart(4, "0");
    const b = this.state;
    if (k === "0101") return this.reply(cmd, b);
    if (this.layout !== "a3947") return this.handleOther(k, cmd, body);
    if (k === "017f") return this.reply(cmd, [this.ldac]);
    if (k === "01ff") { this.ldac = body[0]; return this.reply(cmd, []); }
    if (k === "0681") {
      b.splice(OFF.modes, 7, ...body.slice(0, 7));
      this.reply(cmd, []);
      // the earbuds also broadcast the new mode, like after a long-press
      return this.reply(CMD.soundModesUpdate, body.slice(0, 7));
    }
    if (k === "0682") { b[OFF.cycle] = (b[OFF.cycle] & 0xf0) | (body[0] & 0x0f); return this.reply(cmd, []); }
    if (k === "0387") {
      b[OFF.eqPreset] = body[0]; b[OFF.eqPreset + 1] = body[1];
      b.splice(OFF.eqL, 10, ...body.slice(4, 14));
      b.splice(OFF.eqR, 10, ...body.slice(14, 24));
      b[OFF.hearEnabled] = body[26];
      return this.reply(cmd, []);
    }
    if (k === "0481") {
      const slot = { 2: 0, 0: 2, 1: 4, 5: 6 }[body[1]] + body[0];
      b[OFF.buttons + slot * 2 + 1] = body[2];
      return this.reply(cmd, []);
    }
    if (k === "0186") { b[OFF.autoOff] = body[0]; b[OFF.autoOff + 1] = body[1]; return this.reply(cmd, []); }
    if (k === "2082") { b[OFF.volLimit] = body[0]; b[OFF.volLimit + 1] = body[1]; return this.reply(cmd, []); }
    if (k === "2081") { b[OFF.volLimit + 2] = body[0]; return this.reply(cmd, []); }
    if (FLAG_OFF[k] !== undefined) { b[FLAG_OFF[k]] = body[0] ? 1 : 0; return this.reply(cmd, []); }
    this.reply(cmd, []);
  }

  close() { if (this.drain) clearInterval(this.drain); }
}

export function createLibertyDemoTransport(model) {
  let dataCb = () => {};
  const dev = new FakeLiberty((bytes) => dataCb(bytes), model);
  return {
    kind: "demo",
    service: "simulated",
    send: (bytes) => dev.receive(bytes),
    onData: (cb) => (dataCb = cb),
    close: () => dev.close(),
  };
}
