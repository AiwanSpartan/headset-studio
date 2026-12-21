// A simulated MOMENTUM for demo mode and the tests. It speaks real GAIA frames; anything outside the allow-list is
// recorded in `unexpected` so the tests can prove the app never sent it.
import { encode } from "../gaia.js";
import { demoLink } from "../gaia-session.js";
import { VENDOR, CMD, specOf, guard, SPECS, WIND, ADAPTIVE } from "./commands.js";

export class FakeSennheiser {
  constructor(modelId = "momentum4") {
    this.spec = specOf(modelId).readOnly ? SPECS.momentum4 : specOf(modelId);
    this.s = { anc: 1, transparent: 0, wind: 2, adaptive: 0, level: 50, eq: [15, 0, -5, 10, 20], bass: 0, smartPause: 1, autoAnswer: 0, comfortCall: 0, touchLock: 0, onHead: 1 };
    this.received = [];
    this.unexpected = [];
    this.reply = () => {};
  }

  answer(cmd, payload = []) { this.reply(encode(cmd | 0x0100, payload, { vendor: VENDOR, version: 4 })); }
  refuse(cmd) { this.reply(encode(cmd | 0x0180, [0x05], { vendor: VENDOR, version: 4 })); }

  value(cmd, p) {
    const s = this.s, buds = this.spec.buds;
    switch (cmd) {
      case CMD.firmware: return [0, 2, 0, 13, 0, 8];
      case CMD.model: return [...(buds ? "M4TW" : "M4AEBT")].map((c) => c.charCodeAt(0));
      case CMD.battery: return buds ? [84, 80, 60] : [72];
      case CMD.charging: return buds ? [0, 0] : [0];
      case CMD.ancGet: return [s.anc];
      case CMD.transparentGet: return [s.transparent];
      case CMD.ancModeGet: return buds ? [WIND, s.wind ? 1 : 0] : [WIND, s.wind, ADAPTIVE, s.adaptive];
      case this.spec.levelGet: return [s.level];
      case CMD.eqGet: return [s.eq[p[0]] & 0xff];
      case CMD.bassGet: return [s.bass];
      case CMD.smartPauseGet: return [s.smartPause];
      case CMD.autoAnswerGet: return [s.autoAnswer];
      case CMD.comfortCallGet: return buds ? null : [s.comfortCall];
      case CMD.touchLockGet: return [s.touchLock];
      case CMD.onHeadGet: return buds ? null : [s.onHead];
      default: return null;
    }
  }

  onFrame(f) {
    const cmd = f.command, p = f.payload, s = this.s;
    this.received.push(cmd);
    if (f.vendor !== VENDOR || guard({ cmd }, this.spec)) { this.unexpected.push(cmd); return; }
    if (cmd === CMD.register) return this.answer(cmd);
    const v = this.value(cmd, p);
    if (v) return this.answer(cmd, v);
    const flags = {
      [CMD.ancSet]: "anc", [CMD.transparentSet]: "transparent", [this.spec.levelSet]: "level", [CMD.bassSet]: "bass", [CMD.smartPauseSet]: "smartPause",
      [CMD.autoAnswerSet]: "autoAnswer", [CMD.comfortCallSet]: "comfortCall", [CMD.touchLockSet]: "touchLock", [CMD.onHeadSet]: "onHead",
    };
    if (flags[cmd]) s[flags[cmd]] = p[0];
    else if (cmd === CMD.ancModeSet && p[0] === WIND) s.wind = p[1];
    else if (cmd === CMD.ancModeSet && p[0] === ADAPTIVE) s.adaptive = p[1];
    else if (cmd === CMD.eqSet) s.eq[p[0]] = (p[1] << 24) >> 24;
    else if (cmd !== CMD.soundModeSet) return this.refuse(cmd);
    this.answer(cmd);
  }
}

export const createSennheiserDemoTransport = (modelId) => demoLink(new FakeSennheiser(modelId));
