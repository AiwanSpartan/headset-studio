// Byte-level Liberty 4 NC simulator for demo mode and tests. Starts from a real state packet
// captured in OpenSCQ30's test suite and answers set commands the way the earbuds do (echoing
// the command id), applying the change to its own state packet so a re-read reflects it.

import { Parser, encodeInbound, OUT_HDR } from "./framing.js";
import { CMD } from "./commands.js";

// Known-good A3947 state body (OpenSCQ30 a3947.rs tests). Firmware 05.88, case 2/5, NC manual 5.
export const SAMPLE_STATE = [
  1, 1, 4, 4, 0, 0, 48, 53, 46, 56, 56, 48, 53, 46, 56, 56, 51, 57, 52, 55, 66, 54, 54, 50, 70, 68, 67, 67, 69, 69, 69, 56,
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

export class FakeLiberty {
  constructor(emit) {
    this.emit = emit;
    this.parser = new Parser(OUT_HDR);
    this.state = [...SAMPLE_STATE];
    this.ldac = 0;
    this.drain = setInterval(() => {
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

  handle(cmd, body) {
    const k = ((cmd[0] << 8) | cmd[1]).toString(16).padStart(4, "0");
    const b = this.state;
    if (k === "0101") return this.reply(cmd, b);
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

  close() { clearInterval(this.drain); }
}

export function createLibertyDemoTransport() {
  let dataCb = () => {};
  const dev = new FakeLiberty((bytes) => dataCb(bytes));
  return {
    kind: "demo",
    service: "simulated",
    send: (bytes) => dev.receive(bytes),
    onData: (cb) => (dataCb = cb),
    close: () => dev.close(),
  };
}
