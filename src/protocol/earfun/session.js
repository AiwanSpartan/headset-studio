// EarFun session. A reply carries the request's command (sometimes with bit 0x8000 set) and a status byte.
import { encode } from "../gaia.js";
import { GaiaSession } from "../gaia-session.js";
import { VENDOR, specOf, reads, guard, decode } from "./commands.js";

export const DEFAULT_STATE = Object.freeze({
  connected: false, ready: false, firmware: null, deviceName: null,
  batteryL: null, batteryR: null, batteryCase: null,
  noiseMode: "off", ancMode: 2, transMode: 0, gameMode: false, touchOn: true, inEar: true, promptVolume: 2,
  eq: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], // write only: what this app last sent, in dB
  caps: {},
  // The names the 3D scene reads.
  ambientLevel: 10, focusVoice: false, eqBands: [0, 0, 0, 0, 0], eqBass: 0, dsee: false, multipoint: false, touchPanel: true, s2c: false,
});

export class EarFunSession extends GaiaSession {
  constructor(transport, modelId = "earfun-generic") {
    super(transport, DEFAULT_STATE);
    this.spec = specOf(modelId);
  }

  reads() { return reads(this.spec); }
  guard(r) { return guard(r, this.spec); }
  frameOf(r) { return encode(r.cmd, r.payload, { vendor: r.vendor || VENDOR, version: 4 }); }

  handle(f) {
    if (f.vendor !== VENDOR) return; // the equalizer's acknowledgements carry nothing
    const cmd = f.command & 0x7fff;
    const p = decode(cmd, f.payload);
    if (Object.keys(p).length) this.patch(p);
    if (this.inflight && this.inflight.cmd === cmd) this._done(f.payload[0] === 0);
  }
}
