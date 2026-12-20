// Realme, OnePlus and OPPO earbuds: one protocol, one table of models. Values come from two open-source clients that
// talk to these earbuds over Bluetooth, and agree with each other where they overlap:
//   - Gadgetbridge (AGPL-3.0), service/devices/oppo and devices/realme: framing, battery, firmware, noise control, touch
//     controls, game mode, hi-res and multipoint switches. It supports the Realme Buds T100/T110/T200/T300/T500 Pro and
//     Air 5 Pro / Air 6 / Air 6 Pro, and OPPO's Enco family.
//   - BudsLink (GPL-3.0), devices/opoBuds: per-model tables for the Realme Buds Air 7 / Air 7 Pro / Air 8, Wireless 3 and
//     Wireless 5 ANC, and the OnePlus Buds 4, with product ids, equalizer presets and feature-switch ids.
// "Cracking OPOv1" (aasheesh.vercel.app/blog/oneplus-buds, no licence, one OnePlus Nord Buds 3 Pro) shows the same framing
// and the same command ids in captured packets; it is used only to check the bytes in the tests.
//
// Deliberately NOT here: "find my earbuds" (a loud tone, 0x0400), custom equalizer add / modify / delete (0x0418), the
// connected-device actions that disconnect or forget a paired phone (0x040B), the ear-fit test (0x0405), bulk key
// changes (0x0402), and anything else not listed in ALLOWED. There is no firmware update message in this family that
// the app knows, and the session refuses anything unknown.

export const UUID = {
  vendor: "0000079a-d102-11e1-9b23-00025b00a5a5", // the RFCOMM service of Realme Link / HeyMelody earbuds
  spp: "00001101-0000-1000-8000-00805f9b34fb", // some models (Realme Buds Air 6, T200, T500 Pro) expose plain Serial Port instead
};

export const CMD = {
  HANDSHAKE: 0x0100,
  PRODUCT_ID: 0x0103,
  VERSION: 0x0105,
  BATTERY: 0x0106,
  KEY_GET: 0x0108,
  EARBUDS_STATUS: 0x0109,
  ANC_GET: 0x010c,
  FEATURES_GET: 0x010d,
  EQ_GET: 0x010f,
  SUBSCRIBE: 0x0205,
  KEY_SET: 0x0401,
  FEATURE_SET: 0x0403,
  ANC_SET: 0x0404,
  EQ_SET: 0x0406,
  SPATIAL_SET: 0x041e,
  // notifications from the earbuds
  EVENT: 0x0204,
  FEATURE_EVENT: 0x0503,
  EQ_EVENT: 0x0504,
};
export const RESPONSE = 0x8000;
/** Every command the app may put on the wire. */
export const ALLOWED = new globalThis.Set(Object.values(CMD).filter((c) => c !== CMD.EVENT && c !== CMD.FEATURE_EVENT && c !== CMD.EQ_EVENT));
export const REFUSED = new Map([
  [0x0400, "Find my earbuds plays a loud tone"],
  [0x0402, "bulk button changes are not used"],
  [0x0405, "the ear fit test plays test tones"],
  [0x040b, "the connected-device actions can disconnect or forget a phone"],
  [0x0418, "custom equalizer changes are not used"],
]);

// Notification event codes (inside CMD.EVENT).
export const EVENT = { BATTERY: 1, STATUS: 2, ANC: 3, GAME: 5 };
export const SUBSCRIBE_EVENTS = [EVENT.BATTERY, EVENT.STATUS, EVENT.ANC, 0x04, EVENT.GAME, 0x06];

/** The switches on / off in FEATURE_SET. `id` is the feature byte. */
export const FEATURES = {
  inEar: { id: 0x04, label: "In-ear detection", sub: "Pauses the music when you take an earbud out and resumes it when you put it back" },
  gameMode: { id: 0x06, label: "Game mode", sub: "Less delay between a game or video and what you hear" },
  autoAnswer: { id: 0x08, label: "Answer calls automatically", sub: "Pick up an incoming call when you put the earbuds in" },
  volumeEnhancer: { id: 0x09, label: "Volume enhancer", sub: "A little extra loudness for quiet recordings" },
  dualConnection: { id: 0x11, label: "Connect to two devices", sub: "Stay connected to your phone and your PC at the same time" },
  hiRes: { id: 0x18, label: "High-resolution audio (LHDC)", sub: "Better quality over Bluetooth, on phones that support it" },
  windNoise: { id: 0x1a, label: "Wind noise reduction", sub: "Calms the rush of wind in the microphones" },
  spatial: { id: 0x1b, label: "Spatial audio", sub: "A wider, more surrounding sound" },
  dynamicBass: { id: 0x1d, label: "Dynamic bass", sub: "A stronger low end" },
};
const FEATURE_BY_ID = new Map(Object.entries(FEATURES).map(([k, f]) => [f.id, k]));

/** What a touch or button gesture can do: key -> { code, label }. */
export const ACTIONS = {
  none: { code: 0x00, label: "Nothing" },
  playPause: { code: 0x01, label: "Play / pause" },
  voice: { code: 0x04, label: "Voice assistant" },
  prev: { code: 0x05, label: "Previous track" },
  next: { code: 0x06, label: "Next track" },
  volume: { code: 0x07, label: "Change volume" },
  noise: { code: 0x08, label: "Switch noise control" },
  switchTrack: { code: 0x0a, label: "Next or previous track" },
  volUp: { code: 0x0b, label: "Volume up" },
  volDown: { code: 0x0c, label: "Volume down" },
  game: { code: 0x11, label: "Game mode" },
};
const ACTION_BY_CODE = new Map(Object.entries(ACTIONS).map(([k, a]) => [a.code, k]));
export const GESTURES = {
  single: { code: 1, label: "Tap" },
  double: { code: 2, label: "Double tap" },
  triple: { code: 3, label: "Triple tap" },
  hold: { code: 4, label: "Touch and hold" },
  swipe: { code: 5, label: "Swipe" },
};
const GESTURE_BY_CODE = new Map(Object.entries(GESTURES).map(([k, g]) => [g.code, k]));

const m = (set, event = set) => ({ set: [].concat(set), event: [].concat(event) });
// Noise control codes. Most models: off 1, transparency 2, noise cancelling in four strengths (8 high, 0x10 mid, 4 low, 0x20 auto).
const LEVELS_A = { auto: m(0x20), low: m(0x04), mid: m(0x10), high: m(0x08) };
const ANC_A = { off: m(0x01), ambient: m(0x02), levels: LEVELS_A };
const ANC_A_PLAIN = { off: m(0x01), ambient: m(0x02), anc: m(0x08) };
// The OnePlus Buds 4 use their own codes, and report them as two bytes.
const ANC_B = {
  off: m(0x01, [0x08, 0x00]), ambient: m(0x04, [0x00, 0x01]),
  levels: { auto: m(0x80, [0x80, 0x00]), low: m(0x40, [0x40, 0x00]), mid: m(0x20, [0x20, 0x00]), high: m(0x10, [0x10, 0x00]) },
};
export const ANC_LEVELS = [{ key: "auto", label: "Adaptive" }, { key: "low", label: "Light" }, { key: "mid", label: "Medium" }, { key: "high", label: "Strong" }];

const EQ_REALME = [{ id: 0, name: "Original sound" }, { id: 1, name: "Deep bass" }, { id: 2, name: "Serenade" }, { id: 3, name: "Clear bass" }];
const EQ_ONEPLUS = [{ id: 0, name: "Original sound" }, { id: 1, name: "Serenade" }, { id: 2, name: "Bass" }];

const BUDS_SIDES = [{ key: "L", dev: 0x01, label: "Left earbud" }, { key: "R", dev: 0x02, label: "Right earbud" }];
const NECK_SIDES = [{ key: "M", dev: 0x01, label: "Button" }];
const gestures = (types, actions) => types.map((t) => ({ type: t, actions }));
const BASIC = ["none", "playPause", "prev", "next", "volUp", "volDown", "voice"];
const WITH_ANC = [...BASIC, "game", "noise"];
const tapsA = [
  { type: "double", actions: ["playPause", "next", "prev", "voice", "game", "none"] },
  { type: "triple", actions: ["next", "prev", "playPause", "voice", "game", "none"] },
  { type: "hold", actions: ["noise", "voice", "game", "none"] },
];

const ALL_FEATURES_A = ["inEar", "gameMode", "dualConnection", "windNoise", "volumeEnhancer", "spatial", "hiRes", "dynamicBass", "autoAnswer"];

/**
 * One model. battery: "lr" (each earbud and the case) or "one". anc: the tables above, with the cycle bits for the
 * "touch and hold" noise-control cycle (type 1 or 2, depending on the model). handshake: whether BudsLink sends the 0x0100
 * greeting for it (Gadgetbridge connects without one).
 */
const spec = (o) => ({ brand: "realme", battery: "lr", sides: BUDS_SIDES, uuids: [UUID.vendor, UUID.spp], handshake: false, anc: null, eq: null, features: [], touch: [], cycle: null, productId: null, ...o });

export const SPECS = {
  "realme-air7": spec({
    id: "realme-air7", name: "realme Buds Air 7", productId: "064812", handshake: true, anc: ANC_A, eq: EQ_REALME, features: ALL_FEATURES_A,
    touch: tapsA, cycle: { type: 2, bits: { off: 0x01, ambient: 0x02, anc: 0x08 } },
  }),
  "realme-air7-pro": spec({
    id: "realme-air7-pro", name: "realme Buds Air 7 Pro", productId: "064C12", handshake: true, anc: ANC_A, eq: EQ_REALME, features: ALL_FEATURES_A,
    touch: tapsA, cycle: { type: 2, bits: { off: 0x01, ambient: 0x02, anc: 0x08 } },
  }),
  "realme-air8": spec({
    id: "realme-air8", name: "realme Buds Air 8", productId: "066812", handshake: true, anc: ANC_A, eq: EQ_REALME,
    features: ["inEar", "gameMode", "dualConnection", "windNoise", "spatial", "hiRes", "autoAnswer"],
    touch: [
      { type: "double", actions: ["playPause", "next", "voice", "none"] },
      { type: "triple", actions: ["prev", "next", "volUp", "volDown", "voice", "game", "none"] },
      { type: "hold", actions: ["noise", "volUp", "volDown", "voice", "game", "none"] },
    ],
    cycle: { type: 2, bits: { off: 0x01, ambient: 0x02, anc: 0x08 } },
  }),
  "realme-wireless5": spec({
    id: "realme-wireless5", name: "realme Buds Wireless 5 ANC", productId: "051412", handshake: true, battery: "one", sides: NECK_SIDES, anc: ANC_A, eq: EQ_REALME,
    features: ["gameMode", "dualConnection", "windNoise", "volumeEnhancer", "dynamicBass", "spatial", "autoAnswer"],
    touch: [
      { type: "single", actions: ["playPause", "next", "prev", "game", "voice", "none"] },
      { type: "double", actions: ["playPause", "next", "prev", "game", "voice", "none"] },
      { type: "triple", actions: ["playPause", "next", "prev", "game", "voice", "none"] },
      { type: "hold", actions: ["voice", "game", "none"] },
    ],
    cycle: { type: 1, bits: { off: 0x01, ambient: 0x02, anc: 0x08 } },
  }),
  "realme-wireless3": spec({
    id: "realme-wireless3", name: "realme Buds Wireless 3", productId: "200005", handshake: true, battery: "one", sides: NECK_SIDES, anc: ANC_A_PLAIN, eq: EQ_REALME,
    features: ["gameMode", "spatial", "dynamicBass"],
  }),
  "oneplus-buds4": spec({
    id: "oneplus-buds4", name: "OnePlus Buds 4", brand: "OnePlus", productId: "065414", handshake: true, anc: ANC_B, eq: EQ_ONEPLUS,
    features: ["inEar", "gameMode", "dualConnection", "spatial", "hiRes", "dynamicBass"],
    touch: [
      { type: "single", actions: ["playPause", "none"] },
      { type: "double", actions: ["playPause", "next", "prev", "voice", "game", "none"] },
      { type: "triple", actions: ["next", "prev", "voice", "game", "none"] },
      { type: "swipe", actions: ["none", "volume", "switchTrack"] },
    ],
    cycle: { type: 1, bits: { off: 0x01, ambient: 0x04, anc: 0x02 } },
  }),
  // Gadgetbridge-only models (no per-model BudsLink table): its ANC values, touch actions and feature switches.
  "realme-air6": spec({
    id: "realme-air6", name: "realme Buds Air 6", uuids: [UUID.spp, UUID.vendor], anc: ANC_A, features: ["gameMode", "dualConnection", "hiRes"],
    touch: gestures(["double", "triple", "hold"], WITH_ANC), cycle: { type: 1, bits: { off: 0x01, ambient: 0x02, anc: 0x08 } },
  }),
  "realme-air6-pro": spec({
    id: "realme-air6-pro", name: "realme Buds Air 6 Pro", uuids: [UUID.spp, UUID.vendor], anc: ANC_A, features: ["gameMode", "dualConnection", "hiRes"],
    touch: gestures(["double", "triple", "hold"], WITH_ANC), cycle: { type: 1, bits: { off: 0x01, ambient: 0x02, anc: 0x08 } },
  }),
  "realme-t500-pro": spec({
    id: "realme-t500-pro", name: "realme Buds T500 Pro", uuids: [UUID.spp, UUID.vendor], anc: ANC_A, features: ["gameMode", "dualConnection", "hiRes"],
    touch: gestures(["double", "triple", "hold"], WITH_ANC), cycle: { type: 1, bits: { off: 0x01, ambient: 0x02, anc: 0x08 } },
  }),
  "realme-t200": spec({
    id: "realme-t200", name: "realme Buds T200", uuids: [UUID.spp, UUID.vendor], anc: ANC_A_PLAIN, features: ["gameMode", "dualConnection", "hiRes"],
    touch: gestures(["double", "triple", "hold"], WITH_ANC), cycle: { type: 1, bits: { off: 0x01, ambient: 0x02, anc: 0x08 } },
  }),
  // Touch controls and battery only.
  "realme-air5-pro": spec({ id: "realme-air5-pro", name: "realme Buds Air 5 Pro", touch: gestures(["double", "triple", "hold"], BASIC) }),
  "realme-t300": spec({ id: "realme-t300", name: "realme Buds T300", touch: gestures(["double", "triple", "hold"], BASIC) }),
  "realme-t100": spec({ id: "realme-t100", name: "realme Buds T100 / T110", touch: gestures(["double", "triple", "hold"], BASIC) }),
  // Any other Realme, OnePlus or OPPO earbuds: battery and firmware only.
  "opo-generic": spec({ id: "opo-generic", name: "Realme / OnePlus earbuds", generic: true }),
};
export const specOf = (id) => SPECS[id] || SPECS["opo-generic"];
export const specByProductId = (pid) => Object.values(SPECS).find((s) => s.productId && s.productId === String(pid).toUpperCase()) || null;
export const supports = (spec, f) => (f === "anc" ? !!spec.anc : f === "eq" ? !!spec.eq : f === "touch" ? spec.touch.length > 0 : f === "cycle" ? !!spec.cycle : spec.features.includes(f));

/* ------------------------------------------------------------------ builders: each returns { cmd, payload, label, key } */

const req = (cmd, payload = [], label = "request", key = null) => ({ cmd, payload, label, key });

/** Reads the app sends after connecting to a model. */
export function startupReads(spec) {
  const out = [];
  if (spec.handshake) out.push(req(CMD.HANDSHAKE, [], "handshake"));
  out.push(req(CMD.SUBSCRIBE, [SUBSCRIBE_EVENTS.length, ...SUBSCRIBE_EVENTS], "subscribe to changes"));
  out.push(req(CMD.PRODUCT_ID, [], "model id"), req(CMD.VERSION, [], "firmware"), req(CMD.BATTERY, [], "battery"), req(CMD.EARBUDS_STATUS, [], "earbuds state"));
  if (spec.anc) out.push(req(CMD.ANC_GET, [0x01, 0x01], "noise control"));
  if (spec.cycle) out.push(req(CMD.ANC_GET, [0x02, 0x01], "noise control cycle"));
  if (spec.features.length) out.push(req(CMD.FEATURES_GET, [spec.features.length, ...spec.features.map((f) => FEATURES[f].id)], "switches"));
  if (spec.eq) out.push(req(CMD.EQ_GET, [], "equalizer"));
  if (spec.touch.length) out.push(req(CMD.KEY_GET, [0x02, 0x01, 0x02], "touch controls"));
  return out;
}
export const Get = {
  battery: () => req(CMD.BATTERY, [], "battery"),
};

export const Set = {
  /** noise: "anc" | "ambient" | "off"; level: "auto" | "low" | "mid" | "high" (models with strengths) */
  noise(spec, noise, level = "high") {
    const t = spec.anc;
    let entry = noise === "off" ? t.off : noise === "ambient" ? t.ambient : t.levels ? (t.levels[level] || t.levels.high) : t.anc;
    return req(CMD.ANC_SET, [0x01, 0x01, ...entry.set], "noise control", "noise");
  },
  /** The modes the touch-and-hold gesture steps through: a list of "off" | "ambient" | "anc" (at least two). */
  cycle(spec, modes) {
    let mask = 0;
    for (const k of modes) mask |= spec.cycle.bits[k] || 0;
    const bytes = [];
    do { bytes.push(mask & 0xff); mask >>>= 8; } while (mask);
    return req(CMD.ANC_SET, [0x02, spec.cycle.type, ...bytes], "noise control cycle", "cycle");
  },
  feature(spec, name, on) {
    if (!spec.features.includes(name)) throw new Error(`${spec.name} has no "${name}" switch`);
    const out = [req(CMD.FEATURE_SET, [FEATURES[name].id, on ? 1 : 0], FEATURES[name].label, "feature-" + name)];
    if (name === "spatial") out.push(req(CMD.SPATIAL_SET, [on ? 1 : 0], "spatial audio type", "spatial-type"));
    return out;
  },
  eq: (spec, id) => req(CMD.EQ_SET, [id], "equalizer", "eq"),
  /** side: key from spec.sides; type: "single" | "double" | ...; action: key of ACTIONS */
  gesture(spec, side, type, action) {
    const s = spec.sides.find((x) => x.key === side);
    if (!s) throw new Error("no such side");
    return req(CMD.KEY_SET, [0x01, s.dev, 0x01, GESTURES[type].code, ACTIONS[action].code], "touch control", `gesture-${side}-${type}`);
  },
};

/** Why a message may not be sent for this model, or null. Checked by the session for every outgoing message. */
export function refusal(spec, cmd, payload) {
  if (REFUSED.has(cmd)) return REFUSED.get(cmd);
  if (!ALLOWED.has(cmd)) return "not a message this app sends";
  const writes = new globalThis.Set([CMD.KEY_SET, CMD.FEATURE_SET, CMD.ANC_SET, CMD.EQ_SET, CMD.SPATIAL_SET]);
  if (!writes.has(cmd)) return null;
  if (spec.generic) return "this model is read-only";
  switch (cmd) {
    case CMD.FEATURE_SET: {
      const name = FEATURE_BY_ID.get(payload[0]);
      return name && spec.features.includes(name) && payload.length === 2 && payload[1] <= 1 ? null : "not a switch this model has";
    }
    case CMD.SPATIAL_SET: return spec.features.includes("spatial") && payload.length === 1 && payload[0] <= 1 ? null : "not a switch this model has";
    case CMD.EQ_SET: return spec.eq && payload.length === 1 && spec.eq.some((p) => p.id === payload[0]) ? null : "not a preset this model has";
    case CMD.ANC_SET: {
      if (!spec.anc) return "no noise control on this model";
      if (payload[0] === 0x01 && payload[1] === 0x01) {
        const body = payload.slice(2).join();
        const t = spec.anc;
        const all = [t.off, t.ambient, t.anc, ...(t.levels ? Object.values(t.levels) : [])].filter(Boolean);
        return all.some((e) => e.set.join() === body) ? null : "not a noise control value this model has";
      }
      if (payload[0] === 0x02 && spec.cycle && payload[1] === spec.cycle.type && payload.length >= 3) return null;
      return "not a noise control message this app sends";
    }
    case CMD.KEY_SET: {
      if (payload.length !== 5 || payload[0] !== 1) return "not a touch message this app sends";
      const side = spec.sides.find((s) => s.dev === payload[1]);
      const g = spec.touch.find((t) => GESTURES[t.type].code === payload[3]);
      const act = ACTION_BY_CODE.get(payload[4]);
      return side && g && payload[2] === 0x01 && act && g.actions.includes(act) ? null : "not a touch setting this model has";
    }
  }
  return "not a message this app sends";
}

/* ------------------------------------------------------------------ decoders */

const text = (bytes) => new TextDecoder().decode(Uint8Array.from(bytes)).replace(/\0+$/, "").trim();
const lsb = (bytes) => bytes.reduce((n, b, i) => n | (b << (8 * i)), 0);

function batteryPatch(spec, entries) {
  const p = {};
  const set = (key, e) => { p[key] = e.level; p["charging" + key.slice(7)] = e.charging; };
  for (const e of entries) {
    if (spec.battery === "one") { if (p.battery === undefined) { p.battery = e.level; p.charging = e.charging; } continue; }
    if (e.comp === 1) set("batteryL", e);
    else if (e.comp === 2) set("batteryR", e);
    else if (e.comp === 3 && e.level > 0) set("batteryCase", e);
  }
  return p;
}
function batteryEntries(bytes) {
  // bytes: count, then (component, value) pairs. 0xff = not present.
  const out = [];
  const count = bytes[0] || 0;
  for (let i = 0; i < count && 2 + i * 2 < bytes.length; i++) {
    const comp = bytes[1 + i * 2], v = bytes[2 + i * 2];
    if (comp === undefined || v === undefined || comp === 0xff) continue;
    out.push({ comp, level: v & 0x7f, charging: (v & 0x80) !== 0 });
  }
  return out;
}

function ancFromBytes(spec, bytes) {
  const t = spec.anc;
  if (!t) return null;
  const is = (e) => e && e.event.join() === bytes.join();
  if (is(t.off)) return { noise: "off" };
  if (is(t.ambient)) return { noise: "ambient" };
  if (is(t.anc)) return { noise: "anc" };
  if (t.levels) for (const [level, e] of Object.entries(t.levels)) if (is(e)) return { noise: "anc", ancLevel: level };
  return null;
}
const decodeAnc = (spec, action, body) => {
  if (action === 0x01) return ancFromBytes(spec, body);
  if (action === 0x02 && spec.cycle) {
    const mask = lsb(body);
    return { cycle: Object.keys(spec.cycle.bits).filter((k) => (mask & spec.cycle.bits[k]) === spec.cycle.bits[k]) };
  }
  return null;
};

function featurePairs(spec, bytes) {
  const p = {};
  const count = bytes[0] || 0;
  for (let i = 0; i < count && 2 + i * 2 < bytes.length; i++) {
    const id = bytes[1 + i * 2], v = bytes[2 + i * 2];
    const name = FEATURE_BY_ID.get(id);
    if (name && v !== undefined && spec.features.includes(name)) p[name] = v === 1;
  }
  return p;
}

function wearFrom(bytes) {
  // count, then (side, state) pairs; side 1 = left, 2 = right; state 0 in case, 1 out of the ear, 3 in the ear
  const p = {};
  const word = { 0: "case", 1: "out", 3: "in" };
  for (let i = 0; i < (bytes[0] || 0); i++) {
    const side = bytes[1 + i * 2], v = bytes[2 + i * 2];
    if (side === 1) p.wearL = word[v] || null;
    if (side === 2) p.wearR = word[v] || null;
  }
  return p;
}

/** The earbuds' answer to a request, or one of their notifications. Returns { name, patch } or null. */
export function decode(spec, packet) {
  const { cmd, payload } = packet;
  const ok = payload.length && payload[0] === 0;
  switch (cmd) {
    case CMD.PRODUCT_ID | RESPONSE:
      if (ok && payload.length >= 4) { const pid = (payload[1] | (payload[2] << 8) | (payload[3] << 16)).toString(16).padStart(6, "0").toUpperCase(); return { name: "model id", patch: { productId: pid } }; }
      return null;
    case CMD.VERSION | RESPONSE: {
      if (!ok || payload.length < 3) return null;
      const parts = text(payload.slice(2)).split(",");
      const v = parts.find((q) => /^\d+(\.\d+){1,3}$/.test(q)) ?? parts[0];
      return v ? { name: "firmware", patch: { firmware: v } } : null;
    }
    case CMD.BATTERY | RESPONSE:
      return ok ? { name: "battery", patch: batteryPatch(spec, batteryEntries(payload.slice(1))) } : null;
    case CMD.ANC_GET | RESPONSE: {
      if (!ok || payload.length < 3) return null;
      const body = payload.length >= 4 ? payload.slice(3) : [payload[2]];
      const patch = decodeAnc(spec, payload[1], body);
      return patch ? { name: "noise control", patch } : null;
    }
    case CMD.FEATURES_GET | RESPONSE:
      return ok ? { name: "switches", patch: featurePairs(spec, payload.slice(1)) } : null;
    case CMD.EQ_GET | RESPONSE:
      return ok && payload.length >= 2 ? { name: "equalizer", patch: { eqPreset: payload[1] } } : null;
    case CMD.EARBUDS_STATUS | RESPONSE:
      return ok ? { name: "earbuds state", patch: wearFrom(payload.slice(1)) } : null;
    case CMD.KEY_GET | RESPONSE: {
      if (!ok || payload.length < 2) return null;
      const g = {};
      for (let i = 0; i < payload[1] && 2 + i * 4 + 3 < payload.length; i++) {
        const [dev, btn, type, act] = payload.slice(2 + i * 4, 6 + i * 4);
        const side = spec.sides.find((s) => s.dev === dev);
        const gk = GESTURE_BY_CODE.get(type);
        const ak = ACTION_BY_CODE.get(act);
        if (side && gk && btn === 0x01 && ak && spec.touch.some((t) => t.type === gk)) g[`${side.key}.${gk}`] = ak;
      }
      return { name: "touch controls", patch: { gestures: g }, merge: "gestures" };
    }
    case CMD.EQ_EVENT: {
      const id = payload.length >= 2 && payload[0] === 0 ? payload[1] : payload[0];
      return { name: "equalizer", patch: { eqPreset: id } };
    }
    case CMD.FEATURE_EVENT:
      return { name: "switches", patch: featurePairs(spec, payload) };
    case CMD.EVENT: {
      if (!payload.length) return null;
      const body = payload.slice(1);
      switch (payload[0]) {
        case EVENT.BATTERY: return { name: "battery", patch: batteryPatch(spec, batteryEntries(body)) };
        case EVENT.STATUS: return { name: "earbuds state", patch: wearFrom(body) };
        case EVENT.ANC: {
          if (body.length < 2) return null;
          const patch = decodeAnc(spec, body[0], body.length >= 3 ? body.slice(2) : [body[body.length - 1]]);
          return patch ? { name: "noise control", patch } : null;
        }
        case EVENT.GAME: return body.length && spec.features.includes("gameMode") ? { name: "game mode", patch: { gameMode: body[0] === 1 } } : null;
      }
      return null;
    }
    case CMD.ANC_SET | RESPONSE: case CMD.FEATURE_SET | RESPONSE: case CMD.KEY_SET | RESPONSE: case CMD.EQ_SET | RESPONSE:
    case CMD.SPATIAL_SET | RESPONSE: case CMD.SUBSCRIBE | RESPONSE: case CMD.HANDSHAKE | RESPONSE:
      return { name: "acknowledged", patch: {}, ack: payload.length ? payload[0] : 0 };
  }
  return null;
}
