// Simulated EarFun earbuds for demo mode and the tests. They speak real GAIA frames; anything outside the allow-list is
// recorded in `unexpected` so the tests can prove the app never sent it.
import { encode } from "../gaia.js";
import { demoLink } from "../gaia-session.js";
import { VENDOR, VENDOR_EQ, CMD, specOf, guard, SPECS } from "./commands.js";

export class FakeEarFun {
  constructor(modelId = "earfun-airpro4") {
    this.spec = specOf(modelId).readOnly ? SPECS["earfun-airpro4"] : specOf(modelId);
    this.s = { [CMD.batteryL]: 90, [CMD.batteryR]: 100, [CMD.batteryCase]: 70, [CMD.ambientGet]: 1, [CMD.gameGet]: 0, [CMD.ancModeGet]: 2, [CMD.transModeGet]: 0, [CMD.touchGet]: 0, [CMD.inEarGet]: 0, [CMD.promptGet]: 2 };
    this.filters = [];
    this.received = [];
    this.unexpected = [];
    this.reply = () => {};
  }

  answer(cmd, payload) { this.reply(encode(cmd, payload, { vendor: VENDOR })); }

  onFrame(f) {
    const cmd = f.command;
    this.received.push(cmd);
    if ((f.vendor !== VENDOR && f.vendor !== VENDOR_EQ) || guard({ cmd, vendor: f.vendor }, this.spec)) { this.unexpected.push(cmd); return; }
    if (cmd === CMD.eqSet) { this.filters.push(Array.from(f.payload)); return; }
    if (cmd === CMD.firmware) return this.answer(cmd, [0, ...[..."EarFun_1.3.0"].map((c) => c.charCodeAt(0))]);
    if (cmd in this.s) return this.answer(cmd, [0, this.s[cmd]]);
    // Writes: the matching read is the next command number.
    this.s[cmd + 1] = f.payload[0];
    this.answer(cmd, [0, f.payload[0]]);
  }
}

export const createEarFunDemoTransport = (modelId) => demoLink(new FakeEarFun(modelId));
