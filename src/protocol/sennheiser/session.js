// Sennheiser session. A reply is the command with bit 0x0100 set, a notification with 0x0080, a refusal with both.
import { encode } from "../gaia.js";
import { GaiaSession } from "../gaia-session.js";
import { VENDOR, CMD, specOf, reads, guard, decode } from "./commands.js";

export const DEFAULT_STATE = Object.freeze({
  connected: false, ready: false, firmware: null, deviceName: null,
  battery: null, charging: false, batteryL: null, batteryR: null, batteryCase: null,
  noiseMode: "off", ancOn: false, transparencyOn: false, transparencyLevel: 50, adaptive: false, windMode: 0,
  eq: [0, 0, 0, 0, 0], bassBoost: false, smartPause: true, autoAnswer: false, comfortCall: false, touchLock: false, onHead: true,
  caps: {}, // control -> true when the headset answered its read, false when it refused it
  // The names the 3D scene reads.
  ambientLevel: 10, focusVoice: false, eqBands: [0, 0, 0, 0, 0], eqBass: 0, dsee: false, multipoint: false, touchPanel: true, s2c: false,
});

export class SennheiserSession extends GaiaSession {
  constructor(transport, modelId = "sennheiser-generic") {
    super(transport, DEFAULT_STATE);
    this.spec = specOf(modelId);
  }

  reads() { return reads(this.spec); }
  guard(r) { return guard(r, this.spec); }
  frameOf(r) { return encode(r.cmd, r.payload, { vendor: VENDOR }); }

  handle(f) {
    if (f.vendor !== VENDOR) return;
    const cmd = f.command & ~0x0180;
    const reply = f.command & 0x0100, note = f.command & 0x0080;
    const mine = reply && this.inflight && this.inflight.cmd === cmd ? this.inflight : null;
    if (reply && note) { if (mine) { this.log("info", `${mine.label}: refused`); this._done(false); } return; }
    if (!reply && !note) return;
    const p = decode(cmd, f.payload, this.spec, this.state, mine ? mine.payload : null);
    // The mode takes two answers: wait for the second one before saying which it is.
    if ("noiseMode" in p && this.queue.some((q) => q.cmd === CMD.ancGet || q.cmd === CMD.transparentGet)) delete p.noiseMode;
    if (Object.keys(p).length) this.patch(p);
    if (mine) this._done(true);
  }
}
