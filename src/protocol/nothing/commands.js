// Nothing and CMF earbuds: message ids, per-model specs, request builders and reply decoders.
//
// Sources (facts only, the code is this project's own): Gadgetbridge's Nothing support (AGPL-3.0; command ids, battery,
// audio-mode, equaliser, custom-equaliser, ultra-bass, touch-gesture layouts, which models use which header and which
// features), EarA by oneydef (GPL-3.0-or-later; tested on an Ear (a); the legacy equaliser commands, the CMF Buds 2
// equaliser list, model names) and the Ear (2) captures in bharadwaj-raju's "Creating a Linux controller for the Nothing
// Ear (2)" (the six noise values, in-ear, low latency and gesture frames, used as test vectors).
//
// Evidence per model is in SPECS. A model with `readOnly` only has its battery, firmware, noise mode and in-ear state read:
// no project documents (or tested) the values it would accept, so the app never writes to it.

import { DIR, CTRL_COUNTER, CTRL_FIXED } from "./framing.js";

export const UUID = "aeac4a03-dff5-498f-843a-34487cf133eb"; // Nothing's vendor RFCOMM service (the channel is found by this UUID)

/* ------------------------------------------------------------------ features */

// Each feature is a read command (direction C0), a write command (direction F0), or both. Command ids are one byte.
export const FEATURES = Object.freeze({
  battery: { get: 0x07, notify: 0x01 },
  firmware: { get: 0x42 },
  noise: { get: 0x1e, set: 0x0f, notify: 0x03 },
  inEar: { get: 0x0e, set: 0x04 },
  latency: { get: 0x41, set: 0x40 },
  eqLegacy: { get: 0x1f, set: 0x10 }, // Balanced / More bass / More treble / Voice / Custom (Ear (a), Ear (2) family)
  eqStyles: { get: 0x50, set: 0x1d }, // Rock / Electronic / Pop / ... (CMF Buds 2 and later, Ear (open))
  customEq: { get: 0x44, set: 0x41 },
  bass: { get: 0x4e, set: 0x51 },
  spatial: { get: 0x4f, set: 0x52 },
  gestures: { get: 0x18, set: 0x03 },
});

const keyOf = (dir, cmd) => dir.toString(16) + ":" + cmd.toString(16).padStart(2, "0");
/** "c0:07" -> "battery" for every read the app may send, and "f0:0f" -> "noise" for every write. */
export const GET_KEYS = new Map(Object.entries(FEATURES).filter(([, f]) => f.get != null).map(([n, f]) => [keyOf(DIR.GET, f.get), n]));
export const SET_KEYS = new Map(Object.entries(FEATURES).filter(([, f]) => f.set != null).map(([n, f]) => [keyOf(DIR.SET, f.set), n]));
export const reqKey = keyOf;

/** Messages the app never sends, with the reason (anything not on the two allow-lists above is refused too). */
export const REFUSED = new Map([
  [keyOf(DIR.SET, 0x02), "Find my earbuds (a loud tone in the ear)"],
  [keyOf(DIR.SET, 0x44), "Find my earbuds (older form)"],
  [keyOf(DIR.SET, 0x14), "The ear-tip fit test (plays tones in the ear)"],
  [keyOf(DIR.GET, 0x0a), "The ear-tip fit test"],
  [keyOf(DIR.SET, 0x1c), "The LDAC switch (the earbuds reconnect)"],
  [keyOf(DIR.SET, 0x29), "The codec switch (the earbuds reconnect)"],
  [keyOf(DIR.SET, 0x11), "Personalised noise cancelling (runs a hearing test)"],
  [keyOf(DIR.GET, 0x06), "The device info read (it carries the serial number)"],
]);

/* ------------------------------------------------------------------ values */

// Noise control values on the wire. "high / mid / low / adaptive" are noise cancelling strengths.
export const NOISE_CODES = Object.freeze({ high: 1, mid: 2, low: 3, adaptive: 4, off: 5, transparency: 7 });
const NOISE_FROM_CODE = Object.fromEntries(Object.entries(NOISE_CODES).map(([k, v]) => [v, k]));
export const ANC_LEVELS = [
  { value: "high", label: "High", hint: "Blocks the most outside sound" },
  { value: "mid", label: "Mid", hint: "A balance of quiet and awareness" },
  { value: "low", label: "Low", hint: "Light noise cancelling" },
  { value: "adaptive", label: "Adaptive", hint: "Adjusts to your surroundings" },
];

export const EQ_LEGACY = [
  { code: 0, label: "Balanced" },
  { code: 1, label: "More bass" },
  { code: 2, label: "More treble" },
  { code: 3, label: "Voice" },
  { code: 4, label: "Custom", custom: true },
];
const STYLE = { balanced: { code: 0, label: "Balanced" }, rock: { code: 1, label: "Rock" }, electronic: { code: 2, label: "Electronic" }, pop: { code: 3, label: "Pop" }, vocals: { code: 4, label: "Enhance vocals" }, classical: { code: 5, label: "Classical" }, custom: { code: 6, label: "Custom", custom: true }, dirac: { code: 7, label: "Dirac" } };
const styles = (...keys) => keys.map((k) => STYLE[k]);
export const CUSTOM_EQ_BANDS = [{ id: 0, label: "Bass", hz: 140, q: 0.8 }, { id: 1, label: "Mid", hz: 980, q: 0.7 }, { id: 2, label: "Treble", hz: 6900, q: 1.0 }];
export const CUSTOM_EQ_RANGE = 6; // dB either way
export const BASS_LEVELS = 5;

export const ACTIONS = Object.freeze([
  { code: 0x01, key: "off", label: "No action" },
  { code: 0x02, key: "play", label: "Play or pause" },
  { code: 0x09, key: "next", label: "Next track" },
  { code: 0x08, key: "previous", label: "Previous track" },
  { code: 0x0b, key: "assistant", label: "Voice assistant" },
  { code: 0x12, key: "volumeUp", label: "Volume up" },
  { code: 0x13, key: "volumeDown", label: "Volume down" },
  { code: 0x0a, key: "noiseAll", label: "Noise control: all modes", noise: true },
  { code: 0x16, key: "noiseAncTrans", label: "Noise control: noise cancelling and transparency", noise: true },
  { code: 0x14, key: "noiseAncOff", label: "Noise control: noise cancelling and off", noise: true },
  { code: 0x15, key: "noiseTransOff", label: "Noise control: transparency and off", noise: true },
]);
const ACTION_BY_CODE = new Map(ACTIONS.map((a) => [a.code, a]));
export const GESTURE_TYPES = Object.freeze([
  { type: "tap2", code: 0x02, label: "Double pinch", kind: "double" },
  { type: "tap3", code: 0x03, label: "Triple pinch", kind: "triple" },
  { type: "hold", code: 0x07, label: "Pinch and hold", kind: "long" },
  { type: "hold2", code: 0x09, label: "Double pinch and hold", kind: "long" },
]);
const SIDE_CODE = { L: 0x02, R: 0x03 };
const SIDE_FROM_CODE = { 2: "L", 3: "R" };
export const gestureKey = (side, type) => `g${side}${type}`;
const ALL_GESTURES = ["L", "R"].flatMap((side) => GESTURE_TYPES.map((g) => ({ side, type: g.type })));

/* ------------------------------------------------------------------ model specs */

const SIX = ["high", "mid", "low", "adaptive"];
const base = (id, name, o) => ({
  id, name,
  control: CTRL_COUNTER, // header and sequence rule: Gadgetbridge's "increment counter" models use 60 01 with a counting sequence
  payloadCrc: false,
  levels: [], transparency: false, inEar: false, latency: false, eq: null, presets: [], customEq: false, bass: false, spatial: false,
  gestures: [], gestureActions: null, readOnly: false,
  evidence: "",
  ...o,
});

export const SPECS = {
  nothingear1: base("nothingear1", "Nothing Ear (1)", {
    control: CTRL_FIXED, levels: ["high", "low"], transparency: true, inEar: true,
    gestures: [{ side: "L", type: "tap3" }, { side: "L", type: "hold" }, { side: "R", type: "tap3" }],
    gestureActions: { Ltap3: ["off", "previous"], Lhold: ["off", "noiseAll"], Rtap3: ["off", "next"] },
    evidence: "Gadgetbridge (battery, noise control, in-ear, gestures, firmware)",
  }),
  nothingear2: base("nothingear2", "Nothing Ear (2)", {
    control: CTRL_FIXED, levels: SIX, transparency: true, inEar: true, latency: true, gestures: ALL_GESTURES,
    evidence: "Gadgetbridge and the Ear (2) captures (noise control, in-ear, low latency, gestures)",
  }),
  nothingear2024: base("nothingear2024", "Nothing Ear", {
    readOnly: true, levels: SIX, transparency: true, inEar: true,
    evidence: "EarA's model table only (no captures): read-only",
  }),
  nothingeara: base("nothingeara", "Nothing Ear (a)", {
    levels: SIX, transparency: true, inEar: true, latency: true, eq: "legacy", presets: EQ_LEGACY, customEq: true, bass: true, gestures: ALL_GESTURES,
    evidence: "EarA (tested on an Ear (a)) and Gadgetbridge",
  }),
  nothingstick: base("nothingstick", "Nothing Ear (stick)", {
    inEar: true,
    evidence: "Gadgetbridge (battery, in-ear)",
  }),
  nothingopen: base("nothingopen", "Nothing Ear (open)", {
    inEar: true, latency: true, eq: "styles", presets: styles("pop", "rock", "electronic", "vocals", "classical", "dirac"), bass: true,
    evidence: "Gadgetbridge (experimental there: the developers have no Ear (open))",
  }),
  cmfbuds: base("cmfbuds", "CMF Buds", {
    readOnly: true, levels: SIX, transparency: true, inEar: true,
    evidence: "EarA's model table only (no captures): read-only",
  }),
  cmfbudspro: base("cmfbudspro", "CMF Buds Pro", {
    readOnly: true, levels: SIX, transparency: true, inEar: true,
    evidence: "EarA's model table only (no captures): read-only",
  }),
  cmfbudspro2: base("cmfbudspro2", "CMF Buds Pro 2", {
    control: CTRL_FIXED, payloadCrc: true, levels: SIX, transparency: true, inEar: true, latency: true, eq: "styles",
    presets: styles("pop", "rock", "electronic", "vocals", "classical", "custom", "dirac"), customEq: true, bass: true, spatial: true,
    evidence: "Gadgetbridge (noise control, equaliser, custom equaliser, ultra bass, low latency, spatial audio, in-ear)",
  }),
  cmfbuds2: base("cmfbuds2", "CMF Buds 2", {
    control: CTRL_FIXED, levels: ["high", "low"], transparency: true, inEar: true, eq: "styles",
    presets: styles("balanced", "rock", "electronic", "pop", "vocals", "classical", "custom"), customEq: true, bass: true, spatial: true,
    evidence: "Gadgetbridge and EarA (battery, noise control and equaliser confirmed on a CMF Buds 2)",
  }),
  cmfbuds2plus: base("cmfbuds2plus", "CMF Buds 2 Plus", {
    control: CTRL_FIXED, levels: SIX, transparency: true, inEar: true, latency: true, eq: "styles",
    presets: styles("pop", "rock", "electronic", "vocals", "classical", "custom"), customEq: true, bass: true, spatial: true, gestures: ALL_GESTURES,
    evidence: "Gadgetbridge (all of these); EarA could not confirm the protocol on this model",
  }),
  cmfbuds2a: base("cmfbuds2a", "CMF Buds 2a", {
    levels: ["high"], transparency: true, latency: true, eq: "styles", presets: styles("pop", "rock", "electronic", "vocals", "classical", "dirac"), bass: true, gestures: ALL_GESTURES,
    evidence: "Gadgetbridge (experimental there: the developers have no CMF Buds 2a)",
  }),
  // Ear (3) and Ear (3a): noise values, in-ear and low latency from BudsLink's profiles (GPL-3.0). Its equaliser names use other
  // codes than the ones above and its gestures another layout, so neither is written.
  nothingear3: base("nothingear3", "Nothing Ear (3)", {
    levels: SIX, transparency: true, inEar: true, latency: true,
    evidence: "BudsLink (noise control, in-ear, low latency)",
  }),
  nothingear3a: base("nothingear3a", "Nothing Ear (3a)", {
    levels: SIX, transparency: true, inEar: true, latency: true,
    evidence: "BudsLink (noise control, in-ear, low latency)",
  }),
  // Any other Nothing or CMF earbuds: the battery and the current mode, nothing changed.
  "nothing-generic": base("nothing-generic", "Nothing earbuds", {
    readOnly: true, levels: SIX, transparency: true, inEar: true, generic: true,
    evidence: "none: read-only",
  }),
};
export const SCENES = ["nothing-ear1", "nothing-ear", "nothing-ear-a", "nothing-ear-stick", "nothing-ear-open", "cmf-buds", "cmf-buds-pro"];

export const specOf = (id) => SPECS[id] || SPECS["nothing-generic"];
export const hasNoise = (spec) => spec.levels.length > 0 || spec.transparency;
/** Which feature names the app may read / write on this model. */
export function readsOf(spec) {
  const r = ["battery", "firmware"];
  if (hasNoise(spec)) r.push("noise");
  if (spec.inEar) r.push("inEar");
  if (spec.readOnly) return new globalThis.Set(r);
  if (spec.latency) r.push("latency");
  if (spec.eq) r.push(spec.eq === "legacy" ? "eqLegacy" : "eqStyles");
  if (spec.customEq) r.push("customEq");
  if (spec.bass) r.push("bass");
  if (spec.spatial) r.push("spatial");
  if (spec.gestures.length) r.push("gestures");
  return new globalThis.Set(r);
}
export function writesOf(spec) {
  if (spec.readOnly) return new globalThis.Set();
  return new globalThis.Set([...readsOf(spec)].filter((n) => FEATURES[n].set != null));
}
export const supports = (spec, feature) => (feature === "noise" ? hasNoise(spec) : feature === "eq" ? !!spec.eq : feature === "gestures" ? spec.gestures.length > 0 : !!spec[feature]);
export const canWrite = (spec, feature) => (spec.readOnly ? false : supports(spec, feature));
/** The actions a gesture slot may be set to on this model. */
export function actionsFor(spec, side, type) {
  const limited = spec.gestureActions && spec.gestureActions[side + type];
  const noise = hasNoise(spec) && (spec.levels.length > 0) && spec.transparency;
  return ACTIONS.filter((a) => (limited ? limited.includes(a.key) : !a.noise || noise));
}
export const customPreset = (spec) => (spec.presets.find((p) => p.custom) || {}).code;

/* ------------------------------------------------------------------ requests */

const req = (cmd, dir, payload, label, key) => ({ cmd, dir, payload, label, key: key || label });
const get = (name, label = name) => req(FEATURES[name].get, DIR.GET, [], "read " + label, "get:" + name);
export const Get = {
  battery: () => get("battery"),
  firmware: () => get("firmware"),
  noise: () => get("noise", "noise control"),
  inEar: () => get("inEar", "in-ear detection"),
  latency: () => get("latency", "low latency"),
  eq: (spec) => get(spec.eq === "legacy" ? "eqLegacy" : "eqStyles", "equaliser"),
  customEq: () => get("customEq", "custom equaliser"),
  bass: () => get("bass", "ultra bass"),
  spatial: () => get("spatial", "spatial audio"),
  gestures: () => get("gestures", "touch controls"),
  /** The reads for everything this model answers, in the order the official app asks. */
  all(spec) {
    const out = [Get.firmware(), Get.battery()];
    if (spec.inEar) out.push(Get.inEar());
    if (hasNoise(spec)) out.push(Get.noise());
    if (spec.readOnly) return out;
    if (spec.eq) out.push(Get.eq(spec));
    if (spec.customEq) out.push(Get.customEq());
    if (spec.bass) out.push(Get.bass());
    if (spec.latency) out.push(Get.latency());
    if (spec.gestures.length) out.push(Get.gestures());
    if (spec.spatial) out.push(Get.spatial());
    return out;
  },
};

const clampInt = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(v)));
const setReq = (name, payload, label, key) => req(FEATURES[name].set, DIR.SET, payload, label, key || "set:" + name);

/** A little-endian float32. */
const f32 = (v) => { const b = new DataView(new ArrayBuffer(4)); b.setFloat32(0, v, true); return [b.getUint8(0), b.getUint8(1), b.getUint8(2), b.getUint8(3)]; };

export const Set = {
  /** mode "anc" | "ambient" | "off"; `level` is the noise cancelling strength to use (default: the model's first). Nothing for a mode the model lacks. */
  noise(spec, mode, level) {
    if (!canWrite(spec, "noise")) return [];
    let code;
    if (mode === "anc") {
      const l = spec.levels.includes(level) ? level : spec.levels[0];
      if (!l) return [];
      code = NOISE_CODES[l];
    } else if (mode === "ambient") { if (!spec.transparency) return []; code = NOISE_CODES.transparency; }
    else code = NOISE_CODES.off;
    return setReq("noise", [0x01, code, 0x00], "noise control", "noise");
  },
  inEar: (spec, on) => (canWrite(spec, "inEar") ? setReq("inEar", [0x01, 0x01, on ? 1 : 0], "in-ear detection") : []),
  /** Low latency: 1 = on, 2 = off, then a zero (the Ear (2) captures send two bytes; Gadgetbridge sends the first only). */
  latency: (spec, on) => (canWrite(spec, "latency") ? setReq("latency", [on ? 1 : 2, 0], "low latency") : []),
  eqPreset(spec, code) {
    if (!canWrite(spec, "eq") || !spec.presets.some((p) => p.code === code)) return [];
    return setReq(spec.eq === "legacy" ? "eqLegacy" : "eqStyles", [code, 0x00], "equaliser", "eq");
  },
  /** bands: [bass, mid, treble] in whole dB (-6..6). Selects the Custom preset first. */
  customEq(spec, bands) {
    if (!canWrite(spec, "customEq")) return [];
    const [bass, mid, treble] = bands.map((v) => clampInt(v ?? 0, -CUSTOM_EQ_RANGE, CUSTOM_EQ_RANGE));
    const gain = { 0: bass, 1: mid, 2: treble };
    const payload = [3, ...f32(-Math.max(0, bass, mid, treble))];
    for (const id of [1, 2, 0]) { // the official app sends mid, treble, bass
      const b = CUSTOM_EQ_BANDS[id];
      payload.push(id, ...f32(gain[id]), ...f32(b.hz), ...f32(b.q));
    }
    payload.push(0, 0, 0, 0, 0, 0, 0, 0, 0);
    return [Set.eqPreset(spec, customPreset(spec)), setReq("customEq", payload, "custom equaliser", "customEq")].flat();
  },
  bass: (spec, on, level = 3) => (canWrite(spec, "bass") ? setReq("bass", [on ? 1 : 0, clampInt(level, 1, BASS_LEVELS) * 2], "ultra bass") : []),
  spatial: (spec, on) => (canWrite(spec, "spatial") ? setReq("spatial", [on ? 1 : 0], "spatial audio") : []),
  gesture(spec, side, type, action) {
    const t = GESTURE_TYPES.find((g) => g.type === type);
    const a = ACTIONS.find((x) => x.key === action);
    if (!canWrite(spec, "gestures") || !t || !a || !spec.gestures.some((g) => g.side === side && g.type === type)) return [];
    if (!actionsFor(spec, side, type).some((x) => x.key === action)) return [];
    return setReq("gestures", [0x01, SIDE_CODE[side], 0x01, t.code, a.code], `touch ${side === "L" ? "left" : "right"} ${t.label.toLowerCase()}`, "gesture:" + side + type);
  },
};

/* ------------------------------------------------------------------ decoding */

const f32at = (p, i) => new DataView(Uint8Array.from(p.slice(i, i + 4)).buffer).getFloat32(0, true);

/**
 * Decode one frame from the earbuds into { name, patch, ack } or null if it is not one the app understands.
 * `ack` names the feature a write acknowledgement belongs to (the session reads it back).
 */
export function decode(spec, f) {
  const p = f.payload;
  if (f.dir === DIR.ACK) {
    const name = SET_KEYS.get(keyOf(DIR.SET, f.cmd));
    return name ? { name: name + " (acknowledged)", patch: {}, ack: name } : null;
  }
  if (f.dir !== DIR.RESPONSE && f.dir !== DIR.NOTIFY) return null;
  const name = Object.keys(FEATURES).find((n) => (f.dir === DIR.NOTIFY ? FEATURES[n].notify : FEATURES[n].get) === f.cmd);
  if (!name) return null;
  const patch = {};
  switch (name) {
    case "battery": {
      const n = p[0] || 0;
      for (let i = 0; i < n && 2 + i * 2 < p.length; i++) {
        const id = p[1 + i * 2], raw = p[2 + i * 2], level = raw & 0x7f;
        if (level > 100) continue;
        const charging = !!(raw & 0x80);
        if (id === 2) Object.assign(patch, { batteryL: level, chargingL: charging });
        else if (id === 3) Object.assign(patch, { batteryR: level, chargingR: charging });
        else if (id === 4) Object.assign(patch, { batteryCase: level, chargingCase: charging });
        else if (id === 1) Object.assign(patch, { batteryL: level, chargingL: charging, batteryR: level, chargingR: charging });
        else if (id === 6) Object.assign(patch, { batteryL: level, chargingL: charging }); // a one-piece headset
      }
      break;
    }
    case "firmware": patch.firmware = String.fromCharCode(...p.filter((b) => b >= 0x20 && b < 0x7f)).trim(); break;
    case "noise": {
      let code = null;
      for (let i = 0; i + 1 < p.length; i += 3) if (p[i] === 1) { code = p[i + 1]; break; }
      if (code == null && p.length >= 2) code = p[1];
      const mode = NOISE_FROM_CODE[code];
      if (!mode) break;
      if (mode === "off") patch.noise = "off";
      else if (mode === "transparency") patch.noise = "ambient";
      else Object.assign(patch, { noise: "anc", ancLevel: mode });
      break;
    }
    case "inEar": if (p.length) patch.inEar = p.length >= 3 ? !!p[2] : !!p[p.length - 1]; break;
    case "latency": if (p.length) patch.latency = p[0] === 1; break;
    case "eqLegacy": case "eqStyles": if (p.length) patch.eqPreset = p[0]; break;
    case "customEq": {
      const n = p[0] || 0;
      const gains = [0, 0, 0];
      let seen = 0;
      for (let i = 0; i < n && 5 + i * 13 + 13 <= p.length; i++) {
        const o = 5 + i * 13, id = p[o];
        if (id > 2) continue;
        gains[id] = clampInt(f32at(p, o + 1), -CUSTOM_EQ_RANGE, CUSTOM_EQ_RANGE); seen++;
      }
      if (seen) patch.customEq = gains;
      break;
    }
    case "bass": if (p.length) Object.assign(patch, { bassOn: p[0] === 1, ...(p.length > 1 ? { bassLevel: clampInt((p[1] || 2) / 2, 1, BASS_LEVELS) } : {}) }); break;
    case "spatial": if (p.length) patch.spatial = p[0] === 1; break;
    case "gestures": {
      const n = p[0] || 0;
      for (let i = 0; i < n && 1 + i * 4 + 3 < p.length; i++) {
        const o = 1 + i * 4, side = SIDE_FROM_CODE[p[o]], t = GESTURE_TYPES.find((g) => g.code === p[o + 2]), a = ACTION_BY_CODE.get(p[o + 3]);
        if (side && t && a) patch[gestureKey(side, t.type)] = a.key;
      }
      break;
    }
    default: return null;
  }
  return { name, patch, ack: null };
}
