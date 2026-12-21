// The store's side of the Apple, Sennheiser and EarFun drivers: sessions, demo transports and actions.
import { SennheiserSession, DEFAULT_STATE as SENNHEISER_DEFAULT } from "../protocol/sennheiser/session.js";
import { Set as SennCmd, specOf as sennSpec } from "../protocol/sennheiser/commands.js";
import { createSennheiserDemoTransport } from "../protocol/sennheiser/fake-device.js";
import { EarFunSession, DEFAULT_STATE as EARFUN_DEFAULT } from "../protocol/earfun/session.js";
import { Set as EfCmd, specOf as earfunSpec } from "../protocol/earfun/commands.js";
import { createEarFunDemoTransport } from "../protocol/earfun/fake-device.js";
import { AppleSession, DEFAULT_STATE as APPLE_DEFAULT, createAppleDemoTransport } from "../protocol/apple/session.js";

export const EXTRA_SESSION = { apple: AppleSession, sennheiser: SennheiserSession, earfun: EarFunSession };
export const EXTRA_STATE = { apple: APPLE_DEFAULT, sennheiser: SENNHEISER_DEFAULT, earfun: EARFUN_DEFAULT };
export const EXTRA_DEMO = { apple: createAppleDemoTransport, sennheiser: createSennheiserDemoTransport, earfun: createEarFunDemoTransport };
export const isExtraDriver = (driver) => driver in EXTRA_SESSION;

export const APPLE_UNSUPPORTED = "APPLE-UNSUPPORTED";
export const APPLE_UNSUPPORTED_TEXT = "AirPods settings travel over a channel a Windows app can't open, so AirPods are shown in the demo only. Nothing is sent to your AirPods.";

/** The raw console: command (2 bytes), then the payload. Still checked against the driver's allow-list. */
export const extraRaw = (session, bytes) => session.send({ cmd: (bytes[0] << 8) | bytes[1], payload: Array.from(bytes.slice(2)), label: "raw" });

/** The "apple", "senn" and "earfun" action groups. Changes show at once and are then sent. */
export function extraActions({ store, patchState, send }) {
  const spec = () => sennSpec(store.model);
  const ef = () => earfunSpec(store.model);
  const sennSet = (patch, reqs) => { patchState(patch); send(reqs); };
  const flag = (key, build) => (on) => sennSet({ [key]: on }, build(on));
  return {
    apple: {
      noise(mode) { patchState({ noiseMode: mode }); if (store.session) store.session.noise(mode); },
    },
    senn: {
      noise(mode) { sennSet({ noiseMode: mode, ancOn: mode === "anc", transparencyOn: mode === "ambient" }, SennCmd.noise(mode)); },
      level(v) { sennSet({ transparencyLevel: v, ambientLevel: Math.round(v / 5) }, SennCmd.level(spec(), v)); },
      wind: (v) => sennSet({ windMode: v }, SennCmd.wind(v)),
      adaptive: flag("adaptive", SennCmd.adaptive),
      eq(bands) { sennSet({ eq: [...bands] }, SennCmd.eq(spec(), bands)); },
      bass: flag("bassBoost", SennCmd.bass),
      smartPause: flag("smartPause", SennCmd.smartPause),
      autoAnswer: flag("autoAnswer", SennCmd.autoAnswer),
      comfortCall: flag("comfortCall", SennCmd.comfortCall),
      onHead: flag("onHead", SennCmd.onHead),
      touch(on) { sennSet({ touchLock: !on, touchPanel: on }, SennCmd.touchLock(!on)); },
    },
    earfun: {
      noise(mode) { sennSet({ noiseMode: mode }, EfCmd.noise(mode)); },
      ancMode: (v) => sennSet({ ancMode: v }, EfCmd.ancMode(v)),
      transMode: (v) => sennSet({ transMode: v }, EfCmd.transMode(v)),
      game: flag("gameMode", EfCmd.game),
      touch(on) { sennSet({ touchOn: on, touchPanel: on }, EfCmd.touch(on)); },
      inEar: flag("inEar", EfCmd.inEar),
      prompt: (v) => sennSet({ promptVolume: v }, EfCmd.prompt(v)),
      /** gains: dB per band. The earbuds cannot report their equalizer back. */
      eq(gains) { sennSet({ eq: [...gains] }, EfCmd.eq(ef(), gains)); },
    },
  };
}
