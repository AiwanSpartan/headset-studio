// Huawei FreeBuds commands: what the app may read and write, per model, and how every reply is decoded.
//
// Learned from OpenFreebuds (GPL-3.0; per-model feature sets, the handler for each setting and real traffic dumps used as test
// vectors) and cross-checked against Gadgetbridge's Huawei earphone support (AGPL-3.0: device names, service UUID, noise-control and
// in-ear messages). Nothing is copied; the layout of a frame is described in framing.js.
//
// The commands are two bytes (service, command). Most settings live in service 0x2B, the "earphones" service. A read and its reply
// share the command; a write is answered on its own command with either tag 0x7F (an error code, 0x000186A0 = success) or tag 3.
//
// Models are matched by their Bluetooth name. Only the models OpenFreebuds (or, for the FreeBuds 6, Gadgetbridge) documents get
// real control, and only the settings those projects list for them. The rest are preview-only or battery-only.

import { encode } from "./framing.js";

/** RFCOMM services to try. Huawei's own service first (Gadgetbridge), then the generic serial port. */
export const UUID = {
  huawei: "82ff3820-8411-400c-b85a-55bdb32cf060",
  spp: "00001101-0000-1000-8000-00805f9b34fb",
};

export const key = (cmd) => cmd.map((b) => b.toString(16).padStart(2, "0")).join("");
const C = (s, c) => [s, c];
export const CMD = {
  info: C(0x01, 0x07),
  battery: C(0x01, 0x08),
  batteryPush: C(0x01, 0x27),
  noiseRead: C(0x2b, 0x2a),
  noiseWrite: C(0x2b, 0x04),
  noiseButton: C(0x2b, 0x03), // pushed when the buds' own button changes the mode; also the older in-ear event
  inEar: C(0x2b, 0x25),
  eqRead: C(0x2b, 0x4a),
  eqWrite: C(0x2b, 0x49),
  pauseRead: C(0x2b, 0x11),
  pauseWrite: C(0x2b, 0x10),
  doubleRead: C(0x01, 0x20),
  doubleWrite: C(0x01, 0x1f),
  tripleRead: C(0x01, 0x26),
  tripleWrite: C(0x01, 0x25),
  holdRead: C(0x2b, 0x17),
  holdWrite: C(0x2b, 0x16),
  cycleRead: C(0x2b, 0x19),
  cycleWrite: C(0x2b, 0x18),
  swipeRead: C(0x2b, 0x1f),
  swipeWrite: C(0x2b, 0x1e),
  latency: C(0x2b, 0x6c), // one command id for the read (tag 2 in the reply) and the write (tag 1)
  qualityRead: C(0x2b, 0xa3),
  qualityWrite: C(0x2b, 0xa2),
};

export const SUCCESS = 100000; // value of tag 0x7F in a write reply

/* ------------------------------------------------------------------ value tables */

export const NOISE_CODE = { off: 0, anc: 1, ambient: 2 };
export const CODE_NOISE = ["off", "anc", "ambient"];
/** Noise-cancelling strength. The first byte of the mode reply while cancelling is on. */
export const CANCEL_LEVELS = [
  { code: 1, key: "comfort", label: "Comfortable" },
  { code: 0, key: "normal", label: "General" },
  { code: 2, key: "ultra", label: "Ultra" },
  { code: 3, key: "dynamic", label: "Dynamic" },
];
/** Awareness mode: normal, or "voice boost" (the first byte of the mode reply while awareness is on). */
export const AWARE_LEVELS = [
  { code: 2, key: "normal", label: "Normal" },
  { code: 1, key: "voice", label: "Voice boost" },
];
/** What a double or triple tap can do. Codes are signed bytes (-1 = off). */
export const TAP_ACTIONS = [
  { code: 1, key: "pause", label: "Play / pause", hint: "Starts or stops the music" },
  { code: 2, key: "next", label: "Next track", hint: "Skips to the next song" },
  { code: 7, key: "prev", label: "Previous track", hint: "Goes back a song" },
  { code: 0, key: "assistant", label: "Voice assistant", hint: "Opens your phone's voice assistant" },
  { code: -1, key: "off", label: "Nothing", hint: "Does nothing" },
];
/** Touch and hold on a bud. Only "switch noise control" is offered; the others OpenFreebuds lists exist on a few models. */
export const HOLD_ACTIONS = [
  { code: 10, key: "anc", label: "Switch noise control", hint: "Steps through the modes chosen below" },
  { code: -1, key: "off", label: "Nothing", hint: "Does nothing" },
];
/** Which modes a touch and hold steps through. */
export const CYCLES = [
  { code: 1, key: "offOn", label: "Noise cancelling and off" },
  { code: 2, key: "offOnAware", label: "Noise cancelling, awareness and off" },
  { code: 3, key: "onAware", label: "Noise cancelling and awareness" },
  { code: 4, key: "offAware", label: "Awareness and off" },
];
export const SWIPE_ACTIONS = [
  { code: 0, key: "volume", label: "Change the volume", hint: "Slide a finger along the stem" },
  { code: -1, key: "off", label: "Nothing", hint: "Does nothing" },
];
export const EQ_LABEL = { default: "Default", hardbass: "Heavy bass", treble: "Treble boost", voices: "Voices" };
export const QUALITY = [
  { value: false, key: "connectivity", label: "Stable connection" },
  { value: true, key: "quality", label: "Best sound quality" },
];

const byCode = (list, code) => list.find((x) => x.code === code);
const byKey = (list, k) => list.find((x) => x.key === k);
export const tapKey = (code) => (byCode(TAP_ACTIONS, code) || { key: `code${code}` }).key;
const s8 = (b) => (b > 127 ? b - 256 : b);

/* ------------------------------------------------------------------ models */

// Feature names (a model shows a setting only when it lists it):
//   anc ancLevels ancDynamic voiceBoost  noise control, cancelling strength, the Dynamic level, awareness voice boost
//   eq          built-in equaliser presets (the list per model, see `presets`)
//   autoPause   pause when a bud comes out; wear   in-ear events
//   quality     "best sound quality" or "stable connection";   latency   low latency (game) mode
//   double triple hold cycle swipe       gestures; `holdSides` says which buds have a touch and hold
const SPECS = {};
const spec = (id, name, kind, source, features, extra = {}) => {
  SPECS[id] = {
    id, name, kind, source, generic: false, control: features.length > 0,
    features: new globalThis.Set(features),
    presets: extra.presets || null, // [[id, key], ...] built-in equaliser presets
    holdSides: extra.holdSides || "both",
    tws: extra.tws !== false, // reports left, right and case levels
    ...extra,
  };
};
const P_A = [[1, "default"], [2, "hardbass"], [3, "treble"], [9, "voices"]]; // 5i, 6i, SE 2, FreeClip 2
const P_B = [[5, "default"], [1, "hardbass"], [2, "treble"], [9, "voices"]]; // Pro 3, Pro 4, FreeClip
const P_C = [[1, "default"], [2, "hardbass"], [3, "treble"]]; // Pro 2
const ANC_ALL = ["anc", "ancLevels", "ancDynamic", "voiceBoost"];
const COMMON = ["autoPause", "wear"];
const OF = "OpenFreebuds";

spec("huawei-pro", "FreeBuds Pro", "earbuds", OF, [...ANC_ALL, "wear", "swipe", "hold", "cycle"]);
spec("huawei-pro2", "FreeBuds Pro 2", "earbuds", OF, ["anc", "ancLevels", ...COMMON, "quality", "eq", "swipe", "hold", "cycle"], { presets: P_C });
spec("huawei-pro3", "FreeBuds Pro 3", "earbuds", OF, [...ANC_ALL, ...COMMON, "quality", "eq", "double", "swipe", "hold", "cycle", "latency"], { presets: P_B });
spec("huawei-pro4", "FreeBuds Pro 4", "earbuds", OF + " (a Pro 3 behind the same protocol, tested there on Windows)", [...ANC_ALL, ...COMMON, "quality", "eq", "double", "swipe", "hold", "cycle", "latency"], { presets: P_B });
spec("huawei-freebuds5", "FreeBuds 5", "earbuds", null, []);
spec("huawei-freebuds6", "FreeBuds 6", "earbuds", "Gadgetbridge", ["anc", "autoPause", "wear", "quality"]);
spec("huawei-freebuds7", "FreeBuds 7", "earbuds", OF, ["anc", "ancLevels", "ancDynamic", ...COMMON, "quality", "latency"]);
spec("huawei-freebuds5i", "FreeBuds 5i", "earbuds", OF, ["anc", "ancLevels", "ancDynamic", ...COMMON, "quality", "eq", "double", "triple", "swipe", "hold", "cycle", "latency"], { presets: P_A });
spec("huawei-freebuds6i", "FreeBuds 6i", "earbuds", OF, ["anc", "ancLevels", "ancDynamic", ...COMMON, "quality", "eq", "double", "triple", "swipe", "hold", "cycle", "latency"], { presets: P_A });
spec("huawei-freebuds4i", "FreeBuds 4i", "earbuds", OF, ["anc", ...COMMON, "double", "hold", "cycle"], { holdSides: "left" });
spec("huawei-freebudsse2", "FreeBuds SE 2", "earbuds", OF, ["eq", "double", "triple", "latency"], { presets: P_A });
spec("huawei-freeclip", "FreeClip", "earbuds", OF, [...COMMON, "quality", "eq", "double", "swipe", "latency"], { presets: P_B });
spec("huawei-freeclip2", "FreeClip 2", "earbuds", OF, [...COMMON, "quality", "eq", "double", "triple", "swipe", "latency"], { presets: P_A });
spec("huawei-freebudsstudio", "FreeBuds Studio", "headphones", OF, [...ANC_ALL, "autoPause"], { tws: false });
// A FreeBuds nobody listed: the app reads the battery and the name and changes nothing.
spec("huawei-generic", "Huawei earbuds", "earbuds", null, []);
SPECS["huawei-generic"].generic = true;
SPECS["huawei-generic"].control = false;
SPECS["huawei-freebuds5"].control = false;

export { SPECS };
export const specOf = (id) => SPECS[id] || SPECS["huawei-generic"];
export const supports = (sp, feature) => sp.features.has(feature);
export const holdSides = (sp) => (sp.holdSides === "left" ? ["L"] : ["L", "R"]);
export const presetLabel = (k) => EQ_LABEL[k] || k;

/* ------------------------------------------------------------------ requests */

const ask = (cmd, tags, label, k) => ({ cmd, params: tags.map((t) => [t, []]), label, key: k || "read" + key(cmd), read: true });
const write = (cmd, params, label, k) => ({ cmd, params, label, key: k || "write" + key(cmd) + params.map((p) => p[0]).join("") });
const sb = (n) => n & 0xff;

export const Get = {
  info: () => ask(CMD.info, [3, 7, 10, 15], "device info"),
  battery: () => ask(CMD.battery, [1, 2, 3], "battery"),
  noise: () => ask(CMD.noiseRead, [1, 2], "noise control"),
  eq: () => ask(CMD.eqRead, [1, 2, 3, 4, 5, 6, 7, 8], "equalizer"),
  autoPause: () => ask(CMD.pauseRead, [1], "pause when removed"),
  double: () => ask(CMD.doubleRead, [1, 2], "double tap"),
  triple: () => ask(CMD.tripleRead, [1, 2], "triple tap"),
  hold: () => ask(CMD.holdRead, [1, 2], "touch and hold"),
  cycle: () => ask(CMD.cycleRead, [1, 2], "noise control cycle"),
  swipe: () => ask(CMD.swipeRead, [1, 2], "swipe"),
  latency: () => ask(CMD.latency, [2], "low latency"),
  quality: () => ask(CMD.qualityRead, [1], "sound quality preference"),
  /** The reads a model answers, in the order the app asks them. */
  all(sp) {
    const f = (x) => supports(sp, x);
    return [
      Get.info(), Get.battery(),
      ...(f("anc") ? [Get.noise()] : []),
      ...(f("eq") ? [Get.eq()] : []),
      ...(f("autoPause") ? [Get.autoPause()] : []),
      ...(f("quality") ? [Get.quality()] : []),
      ...(f("latency") ? [Get.latency()] : []),
      ...(f("double") ? [Get.double()] : []),
      ...(f("triple") ? [Get.triple()] : []),
      ...(f("hold") ? [Get.hold()] : []),
      ...(f("cycle") ? [Get.cycle()] : []),
      ...(f("swipe") ? [Get.swipe()] : []),
    ];
  },
};

export const Set = {
  /** Change the mode: [mode, 0] for off, [mode, 0xFF] for the others ("keep the last strength"). */
  noise: (mode) => write(CMD.noiseWrite, [[1, [NOISE_CODE[mode], mode === "off" ? 0x00 : 0xff]]], "noise control", "noise"),
  /** Change the strength of the mode that is on now: [mode, level]. */
  noiseLevel: (mode, code) => write(CMD.noiseWrite, [[1, [NOISE_CODE[mode], code & 0xff]]], "noise strength", "noise"),
  eq: (id) => write(CMD.eqWrite, [[1, [id & 0xff]]], "equalizer preset", "eq"),
  autoPause: (on) => write(CMD.pauseWrite, [[1, on ? 1 : 0]], "pause when removed", "autoPause"),
  tap: (kind, side, code) => write(kind === "triple" ? CMD.tripleWrite : CMD.doubleWrite, [[side === "L" ? 1 : 2, sb(code)]], `${kind} tap`, `${kind}${side}`),
  hold: (side, code) => write(CMD.holdWrite, [[side === "L" ? 1 : 2, sb(code)]], "touch and hold", "hold" + side),
  cycle: (side, code) => write(CMD.cycleWrite, [[side === "L" ? 1 : 2, sb(code)]], "noise control cycle", "cycle" + side),
  swipe: (code) => write(CMD.swipeWrite, [[1, sb(code)], [2, sb(code)]], "swipe", "swipe"),
  latency: (on) => write(CMD.latency, [[1, on ? 1 : 0]], "low latency", "latency"),
  quality: (on) => write(CMD.qualityWrite, [[1, on ? 1 : 0]], "sound quality preference", "quality"),
};

/* ------------------------------------------------------------------ allow-lists */

/** Reads and writes by command: the feature a model needs, and a check on what the request carries. */
const tagsOnly = (...tags) => (r) => r.params.every(([t]) => tags.includes(t));
const one = (len, ok = () => true) => (r) => r.params.length === 1 && r.params[0][0] === 1 && asList(r.params[0][1]).length === len && ok(asList(r.params[0][1]));
const asList = (v) => (typeof v === "number" ? [v] : Array.from(v));
const READS = new Map([
  [key(CMD.info), [null, tagsOnly(3, 7, 10, 15)]],
  [key(CMD.battery), [null, tagsOnly(1, 2, 3)]],
  [key(CMD.noiseRead), ["anc", tagsOnly(1, 2)]],
  [key(CMD.eqRead), ["eq", tagsOnly(1, 2, 3, 4, 5, 6, 7, 8)]],
  [key(CMD.pauseRead), ["autoPause", tagsOnly(1)]],
  [key(CMD.doubleRead), ["double", tagsOnly(1, 2)]],
  [key(CMD.tripleRead), ["triple", tagsOnly(1, 2)]],
  [key(CMD.holdRead), ["hold", tagsOnly(1, 2)]],
  [key(CMD.cycleRead), ["cycle", tagsOnly(1, 2)]],
  [key(CMD.swipeRead), ["swipe", tagsOnly(1, 2)]],
  [key(CMD.qualityRead), ["quality", tagsOnly(1)]],
]);
const WRITES = new Map([
  [key(CMD.noiseWrite), ["anc", one(2, ([m, l]) => m <= 2 && (m === 0 ? l === 0 : l === 0xff || l <= 3))]],
  [key(CMD.eqWrite), ["eq", one(1)]], // a built-in preset only; the model's own list is checked in `refusal`
  [key(CMD.pauseWrite), ["autoPause", one(1, ([v]) => v <= 1)]],
  [key(CMD.doubleWrite), ["double", (r) => r.params.length === 1 && [1, 2].includes(r.params[0][0])]],
  [key(CMD.tripleWrite), ["triple", (r) => r.params.length === 1 && [1, 2].includes(r.params[0][0])]],
  [key(CMD.holdWrite), ["hold", (r) => r.params.length === 1 && [1, 2].includes(r.params[0][0])]],
  [key(CMD.cycleWrite), ["cycle", (r) => r.params.length === 1 && [1, 2].includes(r.params[0][0])]],
  [key(CMD.swipeWrite), ["swipe", tagsOnly(1, 2)]],
  [key(CMD.qualityWrite), ["quality", one(1, ([v]) => v <= 1)]],
]);
// The low-latency command is both a read and a write: tag 2 asks, tag 1 sets.
const LATENCY = key(CMD.latency);

/** Messages that are never sent, whatever calls sendRaw. Anything not on the allow-lists above is refused too. */
export const REFUSED = new Map([
  ["2b32", "choosing the preferred device (dual connection)"],
  ["2b33", "connecting, disconnecting or unpairing a device (dual connection)"],
  ["2b2e", "turning dual connection on or off"],
  ["2b5d", "find my earbuds (a loud beep)"],
  ["2b5e", "find my earbuds"],
  ["2b92", "pinch gestures (not readable, so a change cannot be confirmed)"],
  ["0c01", "voice language (replaces the language pack)"],
]);

/**
 * Why a request may not be sent on this model, or null if it may. Only the reads and writes above, only the features a model
 * has, and the equaliser only picks one of the model's own built-in presets (custom curves are never written).
 */
export function refusal(sp, r) {
  const k = key(r.cmd);
  if (REFUSED.has(k)) return `${REFUSED.get(k)} is never sent`;
  const isRead = r.params.every(([, v]) => asList(v).length === 0);
  if (k === LATENCY) {
    if (!supports(sp, "latency")) return "low latency is not a setting of this model";
    if (isRead) return r.params.length === 1 && r.params[0][0] === 2 ? null : "unexpected parameters";
    return r.params.length === 1 && r.params[0][0] === 1 && asList(r.params[0][1]).length === 1 && asList(r.params[0][1])[0] <= 1 ? null : "unexpected parameters";
  }
  const table = isRead ? READS : WRITES;
  const entry = table.get(k);
  if (!entry) return isRead ? "not a read this app sends" : "not a write this app sends";
  const [feature, check] = entry;
  if (feature && !supports(sp, feature)) return `${feature} is not a setting of this model`;
  if (!check(r)) return "unexpected parameters";
  if (!isRead && k === key(CMD.eqWrite) && !(sp.presets || []).some(([id]) => id === asList(r.params[0][1])[0])) return "not one of this model's built-in presets";
  if (!isRead && !sp.control) return "this model is preview only";
  return null;
}

export function frameOf(r) { return encode(r.cmd, r.params); }

/* ------------------------------------------------------------------ decoding */

const text = (bytes) => { try { return new TextDecoder("utf-8", { fatal: false }).decode(Uint8Array.from(bytes)).replace(/\0+$/, "").trim(); } catch { return ""; } };
const flag = (bytes) => bytes.length >= 1 && bytes[0] === 1;

/**
 * Decode one reply or push. Returns null for an unknown command, otherwise
 * { name, patch, ack?: <read to repeat after a confirmed write>, error?: <text>, button?: true }.
 */
export function decode(sp, msg, state = {}) {
  const k = key(msg.cmd);
  const p = msg.params;
  const out = (name, patch = {}, more = {}) => ({ name, patch, ...more });
  const ack = (name, readName) => {
    const e = p.get(0x7f);
    const code = e && e.length === 4 ? ((e[0] << 24) | (e[1] << 16) | (e[2] << 8) | e[3]) >>> 0 : null;
    return out(name + " (confirmed)", {}, code != null && code !== SUCCESS ? { error: `error ${code}`, ack: readName } : { ack: readName });
  };
  switch (k) {
    case key(CMD.info): {
      const patch = {};
      if (p.has(7)) patch.firmware = text(p.get(7));
      if (p.has(3)) patch.hardware = text(p.get(3));
      if (p.has(15) || p.has(10)) patch.deviceName = text(p.get(15) || p.get(10));
      return out("device info", patch);
    }
    case key(CMD.battery):
    case key(CMD.batteryPush): {
      const patch = {};
      const g = p.get(1);
      if (g && g.length === 1) patch.battery = g[0];
      const t = p.get(2);
      if (t && t.length === 3) Object.assign(patch, { batteryL: t[0], batteryR: t[1], batteryCase: t[2] });
      const c = p.get(3);
      if (c && c.length === 3) Object.assign(patch, { chargingL: c[0] === 1, chargingR: c[1] === 1, chargingCase: c[2] === 1 });
      else if (c && c.length) Object.assign(patch, { chargingL: c.includes(1), chargingR: c.includes(1), chargingCase: false });
      return out("battery", patch);
    }
    case key(CMD.noiseRead): {
      const v = p.get(1);
      if (!v || v.length !== 2) return out("noise control", {});
      const mode = CODE_NOISE[v[1]] || "off";
      const patch = { noise: mode, noiseRaw: [v[0], v[1]] };
      if (mode === "anc") patch.ancLevel = (byCode(CANCEL_LEVELS, v[0]) || { key: state.ancLevel || "normal" }).key;
      if (mode === "ambient") patch.awareLevel = (byCode(AWARE_LEVELS, v[0]) || { key: state.awareLevel || "normal" }).key;
      return out("noise control", patch);
    }
    case key(CMD.noiseWrite): return ack("noise control", "noise");
    case key(CMD.noiseButton): {
      // Pushed when a bud's own button changes the mode (tag 1 holds the new mode); older models send the in-ear state here instead.
      const v = p.get(1);
      if (v && v.length === 1 && v[0] <= 2) return out("noise control changed on the earbuds", {}, { ack: "noise", button: true });
      const l = p.get(8), r = p.get(9);
      const patch = {};
      if (l && l.length === 1) patch.wearL = l[0] === 1;
      if (r && r.length === 1) patch.wearR = r[0] === 1;
      return out("in-ear state", patch);
    }
    case key(CMD.inEar): {
      const l = p.get(1), r = p.get(2);
      const patch = {};
      if (l && l.length === 1) patch.wearL = l[0] === 1;
      if (r && r.length === 1) patch.wearR = r[0] === 1;
      return out("in-ear state", patch);
    }
    case key(CMD.eqRead): {
      const cur = p.get(2);
      const patch = {};
      if (cur && cur.length === 1) {
        const id = s8(cur[0]);
        const hit = (sp.presets || []).find(([pid]) => (pid & 0xff) === (id & 0xff));
        patch.eqId = id;
        patch.eqPreset = hit ? hit[1] : "custom";
      }
      return out("equalizer", patch);
    }
    case key(CMD.eqWrite): return ack("equalizer", "eq");
    case key(CMD.pauseRead): return out("pause when removed", p.has(1) ? { autoPause: flag(p.get(1)) } : {});
    case key(CMD.pauseWrite): return ack("pause when removed", "autoPause");
    case key(CMD.doubleRead): return out("double tap", tapPatch("double", p));
    case key(CMD.tripleRead): return out("triple tap", tapPatch("triple", p));
    case key(CMD.doubleWrite): return ack("double tap", "double");
    case key(CMD.tripleWrite): return ack("triple tap", "triple");
    case key(CMD.holdRead): {
      const patch = {};
      for (const [t, f] of [[1, "holdL"], [2, "holdR"]]) {
        const v = p.get(t);
        if (v && v.length === 1) patch[f] = (byCode(HOLD_ACTIONS, s8(v[0])) || { key: `code${s8(v[0])}` }).key;
      }
      return out("touch and hold", patch);
    }
    case key(CMD.holdWrite): return ack("touch and hold", "hold");
    case key(CMD.cycleRead): {
      const patch = {};
      for (const [t, f] of [[1, "cycleL"], [2, "cycleR"]]) {
        const v = p.get(t);
        if (v && v.length === 1) patch[f] = (byCode(CYCLES, v[0]) || { key: `code${v[0]}` }).key;
      }
      return out("noise control cycle", patch);
    }
    case key(CMD.cycleWrite): return ack("noise control cycle", "cycle");
    case key(CMD.swipeRead): {
      const v = p.get(1);
      return out("swipe", v && v.length === 1 ? { swipe: (byCode(SWIPE_ACTIONS, s8(v[0])) || { key: `code${s8(v[0])}` }).key } : {});
    }
    case key(CMD.swipeWrite): return ack("swipe", "swipe");
    case LATENCY: {
      if (p.has(2)) return out("low latency", { latency: flag(p.get(2)) });
      return ack("low latency", "latency");
    }
    case key(CMD.qualityRead): return out("sound quality preference", p.has(2) ? { preferQuality: flag(p.get(2)) } : {});
    case key(CMD.qualityWrite): return ack("sound quality preference", "quality");
    default: return null;
  }
}

function tapPatch(kind, p) {
  const patch = {};
  const K = (c) => tapKey(s8(c));
  const l = p.get(1), r = p.get(2), opts = p.get(3);
  if (l && l.length === 1) patch[kind + "L"] = K(l[0]);
  if (r && r.length === 1) patch[kind + "R"] = K(r[0]);
  if (opts && opts.length) {
    const known = [];
    for (const b of opts) { const a = byCode(TAP_ACTIONS, s8(b)); if (a && !known.includes(a.key)) known.push(a.key); }
    patch[kind + "Options"] = known;
  }
  return patch;
}

export const tapLabel = (k) => (byKey(TAP_ACTIONS, k) || { label: "Not set" }).label;
export const cancelLevelCode = (k) => (byKey(CANCEL_LEVELS, k) || CANCEL_LEVELS[1]).code;
export const awareLevelCode = (k) => (byKey(AWARE_LEVELS, k) || AWARE_LEVELS[0]).code;
export const codeOf = (list, k) => (byKey(list, k) || { code: -1 }).code;
export { byKey, byCode };
