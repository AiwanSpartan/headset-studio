// Bose BMAP messages: which headphones the app may change, the allow-list of messages it will ever send, builders for each
// setting and decoders for the replies.
//
// Sources (protocol reference only; this code is written from scratch):
//   - based-connect by Denton-L (GPL-3.0): the QC35's noise cancelling, auto-off, voice prompts and battery messages.
//   - bosectl by Aaron Bockelie (MIT): the same messages confirmed on a QC35 II (firmware 4.8.1) and the Noise Cancelling
//     Headphones 700 (firmware 1.8.2), the 700's CNC level, its notification set-up message, and the RFCOMM details.
//   - bosectl's qc45.py and qc_prince.py (hardware reports for the QuietComfort 45 and the 2023 QuietComfort Headphones) and
//     BudsLink by maniacx (GPL-3.0, the QuietComfort Ultra Headphones profile): switching between the built-in Quiet and
//     Aware modes with START [31.3].
//
// Deliberately NOT here, and refused by the session even through sendRaw: firmware update (DFU), renaming the headphones
// (an identity write), pairing mode and the paired-device list (connect, disconnect, remove), the button and EQ writes, and
// anything else that is not in the two lists below. Every message that is not listed is refused, whatever its operator.

/** RFCOMM services to try, in order. The QC35 and 700 serve BMAP on the serial-port record; newer models on the BMAP one. */
export const UUID = {
  spp: "00001101-0000-1000-8000-00805f9b34fb",
  bmap: "00000000-deca-fade-deca-deafdecacaff",
};

const NativeSet = globalThis.Set; // this module exports its own `Set` (the builders), like the other drivers

export const OP_GET = 1, OP_SETGET = 2, OP_START = 5;
export const addrKey = (fblock, func) => `${fblock}.${func}`;

// Reads (no payload): name -> [function block, function].
export const GET = {
  init: [0, 1], // the QC35 only answers once it has been asked this
  firmware: [0, 5],
  name: [1, 2],
  battery: [2, 2],
  anr: [1, 6], // QC35 noise cancelling
  cnc: [1, 5], // 700 noise cancelling level
  prompts: [1, 3],
  sidetone: [1, 11],
  autoOff: [1, 4],
  mode: [31, 3], // the current listening mode, by index
};
// Writes (SETGET with a payload): name -> [function block, function].
export const PUT = {
  anr: [1, 6],
  cnc: [1, 5],
  prompts: [1, 3],
  sidetone: [1, 11],
  autoOff: [1, 4],
  notifications: [9, 2], // the 700 only answers a write once it has been told which blocks to report on
  mode: [31, 3], // sent with START, not SETGET: [mode index, no spoken announcement]
};
export const GET_KEYS = new Map(Object.entries(GET).map(([name, [b, f]]) => [addrKey(b, f), name]));
export const PUT_KEYS = new Map(Object.entries(PUT).map(([name, [b, f]]) => [addrKey(b, f), name]));
/** Messages that exist but must never be sent. Listed so a refusal can say why. */
export const REFUSED = new Map([
  [addrKey(1, 2), "renaming the headphones"],
  [addrKey(4, 1), "the paired-device list"], [addrKey(4, 2), "the paired-device list"], [addrKey(4, 3), "the paired-device list"],
  [addrKey(4, 8), "pairing mode"],
  [addrKey(5, 0), "firmware update"], [addrKey(5, 1), "firmware update"], [addrKey(5, 2), "firmware update"],
]);

export const ANR = { off: 0, anc: 1, low: 3 }; // QC35 [1.6]: 0 off, 1 high, 2 wind (seen, not written), 3 low
export const ANR_NAMES = { 0: "off", 1: "anc", 2: "anc", 3: "low" };
export const CNC_STEPS = 10; // the 700's noise cancelling level goes from 0 (strongest) to 10
export const CNC_PRESETS = { anc: 0, low: 5, off: 10 }; // the three levels the 700's button cycles through by default
/** Built-in listening modes of the QuietComfort 45 generation and later. Higher indexes are modes made in the Bose app. */
export const MODE_INDEX = { anc: 0, ambient: 1 };
export const SIDETONE = [{ value: 0, label: "Off" }, { value: 3, label: "Low" }, { value: 2, label: "Medium" }, { value: 1, label: "High" }];
export const AUTO_OFF = [{ value: 0, label: "Never" }, { value: 5, label: "5 minutes" }, { value: 20, label: "20 minutes" }, { value: 40, label: "40 minutes" }, { value: 60, label: "1 hour" }, { value: 180, label: "3 hours" }];
export const LANGUAGES = ["UK English", "US English", "French", "Italian", "German", "EU Spanish", "MX Spanish", "BR Portuguese", "Mandarin", "Korean", "Russian", "Polish", "Hebrew", "Turkish", "Dutch", "Japanese", "Cantonese", "Arabic", "Swedish", "Danish", "Norwegian", "Finnish", "Hindi"];
/** SETGET [9.2] payload the Bose app sends on the 700: mask 01, then a bitmap of function blocks 0, 1, 2, 4, 5, 9, 16, 18. */
export const NOTIFICATIONS = [0x01, 0x00, 0x05, 0x02, 0x37];

/* ------------------------------------------------------------------ models */

// `reads` and `writes` are the only messages a model may be sent. A model with no `writes` is read-only.
export const SPECS = {
  // QC35 and QC35 II (baywolf / wolfcastle): verified in bosectl on a QC35 II, RFCOMM channel 8.
  qc35: {
    id: "qc35", name: "QuietComfort 35", kind: "headphones", generic: false, noiseStyle: "anr", modes: ["anc", "low", "off"],
    init: true, notifications: false,
    reads: ["init", "firmware", "name", "battery", "anr", "prompts", "sidetone", "autoOff"],
    writes: ["anr", "prompts", "sidetone", "autoOff"],
    source: "based-connect and bosectl (tested there on a QC35 II)",
  },
  // Noise Cancelling Headphones 700 (goodyear): verified in bosectl, noise cancelling level and the notification set-up only.
  nc700: {
    id: "nc700", name: "Noise Cancelling Headphones 700", kind: "headphones", generic: false, noiseStyle: "cnc", modes: ["anc", "low", "off"],
    init: false, notifications: true,
    reads: ["firmware", "name", "battery", "cnc"],
    writes: ["cnc", "notifications"],
    source: "bosectl (tested there on a Noise Cancelling Headphones 700)",
  },
  // QuietComfort 45 (duran): bosectl's hardware report.
  qc45: {
    id: "qc45", name: "QuietComfort 45", kind: "headphones", generic: false, noiseStyle: "mode", modes: ["anc", "ambient"],
    init: true, notifications: false,
    reads: ["init", "firmware", "name", "battery", "mode", "prompts", "sidetone"],
    writes: ["mode", "prompts", "sidetone"],
    source: "bosectl (hardware report for the QuietComfort 45)",
  },
  // QuietComfort Headphones, 2023 (prince): bosectl, verified there on firmware 1.0.6.
  qcheadphones: {
    id: "qcheadphones", name: "QuietComfort Headphones", kind: "headphones", generic: false, noiseStyle: "mode", modes: ["anc", "ambient"],
    init: false, notifications: false,
    reads: ["firmware", "name", "battery", "mode", "prompts"],
    writes: ["mode", "prompts"],
    source: "bosectl (tested there on QuietComfort Headphones)",
  },
  // QuietComfort Ultra Headphones, first generation (lonestarr): BudsLink's profile only, so nothing but the mode switch.
  qcultra: {
    id: "qcultra", name: "QuietComfort Ultra Headphones", kind: "headphones", generic: false, noiseStyle: "mode", modes: ["anc", "ambient"],
    init: false, notifications: false,
    reads: ["firmware", "name", "battery", "mode"],
    writes: ["mode"],
    source: "BudsLink (QuietComfort Ultra Headphones profile)",
  },
  // Any other Bose headset: name, firmware and battery are read, nothing is changed.
  "bose-generic": {
    id: "bose-generic", name: "Bose headphones", kind: "headphones", generic: true, noiseStyle: null, modes: [],
    init: false, notifications: false,
    reads: ["firmware", "name", "battery"],
    writes: [],
    source: null,
  },
};
for (const s of Object.values(SPECS)) { s.reads = new NativeSet(s.reads); s.writes = new NativeSet(s.writes); }
// The catalogue ids (qc35ii is the same protocol as qc35) and the spec ids both work.
const SPEC_ALIAS = { qc35ii: "qc35" };
export const specOf = (id) => SPECS[SPEC_ALIAS[id] || id] || SPECS["bose-generic"];
/** Features the panels can show for a model. */
export const supports = (spec, feature) => {
  switch (feature) {
    case "noise": return spec.writes.has("anr") || spec.writes.has("cnc") || spec.writes.has("mode");
    case "cnc": return spec.writes.has("cnc");
    case "prompts": return spec.writes.has("prompts");
    case "sidetone": return spec.writes.has("sidetone");
    case "autoOff": return spec.writes.has("autoOff");
    default: return false;
  }
};

/* ------------------------------------------------------------------ builders */

const item = (name, payload, label, key = name) => ({ fblock: PUT[name][0], func: PUT[name][1], op: OP_SETGET, payload, label, key });
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export const Get = {
  one: (name) => ({ fblock: GET[name][0], func: GET[name][1], op: OP_GET, payload: [], label: "read " + name, key: "get" + name }),
  /** Everything a model answers, in the order the app asks. The handshake message comes first where a model needs one. */
  all: (spec) => [
    ...(spec.init ? [Get.one("init")] : []),
    ...[...spec.reads].filter((n) => n !== "init").map((n) => Get.one(n)),
  ],
  battery: () => Get.one("battery"),
};

export const Set = {
  /** "anc" | "low" | "off". Models that cannot be changed get nothing (an empty list). */
  noise(spec, mode) {
    if (spec.writes.has("anr")) {
      if (!(mode in ANR)) throw new Error("unknown noise mode " + mode);
      return [item("anr", [ANR[mode]], "noise cancelling")];
    }
    if (spec.writes.has("cnc")) {
      if (!(mode in CNC_PRESETS)) throw new Error("unknown noise mode " + mode);
      return [item("cnc", [CNC_PRESETS[mode], 1], "noise cancelling")];
    }
    if (spec.writes.has("mode")) {
      if (!(mode in MODE_INDEX)) throw new Error("unknown noise mode " + mode);
      return [{ ...item("mode", [MODE_INDEX[mode], 0], "listening mode"), op: OP_START }];
    }
    return [];
  },
  /** 700: step 0 (strongest) to 10 */
  cnc: (step) => [item("cnc", [clamp(Math.round(step), 0, CNC_STEPS), 1], "noise cancelling level")],
  prompts: (on, language = 1) => [item("prompts", [((on ? 1 : 0) << 5) | (clamp(Math.round(language), 0, 22) & 0x1f)], "voice prompts")],
  sidetone: (level) => [item("sidetone", [1, clamp(Math.round(level), 0, 3)], "self voice")],
  autoOff: (minutes) => {
    if (!AUTO_OFF.some((o) => o.value === minutes)) throw new Error("not an auto-off time: " + minutes);
    return [item("autoOff", [minutes], "auto-off")];
  },
  notifications: () => [item("notifications", NOTIFICATIONS, "notifications")],
};

/* ------------------------------------------------------------------ guard */

/** Why a packet may not be sent, or null if it may. `r` is { fblock, func, op, payload }. */
export function guard(r, spec) {
  const k = addrKey(r.fblock, r.func);
  if (REFUSED.has(k) && r.op !== OP_GET) return `${REFUSED.get(k)} is never sent`;
  if (r.op === OP_GET) {
    if (r.payload.length) return "a read carries no payload";
    const name = GET_KEYS.get(k);
    if (!name) return "not a message this app sends";
    return spec.reads.has(name) ? null : `${name} is not read on this model`;
  }
  if (r.op === OP_START) {
    if (PUT_KEYS.get(k) !== "mode" || !spec.writes.has("mode")) return "not a message this app sends";
    return r.payload.length === 2 && Object.values(MODE_INDEX).includes(r.payload[0]) && r.payload[1] === 0 ? null : "bad listening mode";
  }
  if (r.op !== OP_SETGET) return "only reads, SETGET writes and the mode switch are ever sent";
  const name = PUT_KEYS.get(k);
  if (!name || name === "mode") return "not a message this app sends";
  if (!spec.writes.has(name)) return `${name} is not changed on this model`;
  const p = r.payload;
  switch (name) {
    case "anr": return p.length === 1 && [0, 1, 3].includes(p[0]) ? null : "bad noise cancelling value";
    case "cnc": return p.length === 2 && p[0] <= CNC_STEPS && p[1] === 1 ? null : "bad noise cancelling level";
    case "prompts": return p.length === 1 && (p[0] & 0x1f) <= 22 && (p[0] & 0xc0) === 0 ? null : "bad voice prompt value";
    case "sidetone": return p.length === 2 && p[0] === 1 && p[1] <= 3 ? null : "bad self-voice value";
    case "autoOff": return p.length === 1 && AUTO_OFF.some((o) => o.value === p[0]) ? null : "bad auto-off time";
    case "notifications": return p.length === NOTIFICATIONS.length && p.every((b, i) => b === NOTIFICATIONS[i]) ? null : "not the notification set-up message";
    default: return "not a message this app sends";
  }
}

/* ------------------------------------------------------------------ decoders */

/** cnc step -> the dock's three modes. */
export const noiseFromStep = (step) => (step <= 2 ? "anc" : step >= 8 ? "off" : "low");

/** One STATUS packet -> { name, patch } (name is the feature) or null for an address the app does not use. */
export function decode(m) {
  const name = GET_KEYS.get(addrKey(m.fblock, m.func)) || PUT_KEYS.get(addrKey(m.fblock, m.func));
  const p = m.payload;
  switch (name) {
    case "init": return { name, patch: {} };
    case "firmware": return { name, patch: { firmware: String.fromCharCode(...p).replace(/\0.*$/, "").trim() } };
    case "name": return { name, patch: { deviceName: p.length > 1 ? new TextDecoder().decode(p.slice(1)) : null } };
    case "battery": return p.length && p[0] <= 100 ? { name, patch: { battery: p[0] } } : { name, patch: {} };
    case "anr": return p.length ? { name, patch: { anrRaw: p[0], noise: ANR_NAMES[p[0]] || "off" } } : { name, patch: {} };
    case "cnc": {
      if (p.length < 3) return { name, patch: {} };
      const cncMax = Math.max(1, p[0] - 1);
      return { name, patch: { cnc: p[1], cncMax, noise: noiseFromStep(p[1]) } };
    }
    case "prompts": return p.length ? { name, patch: { promptsOn: !!((p[0] >> 5) & 1), promptLang: p[0] & 0x1f } } : { name, patch: {} };
    case "sidetone": return p.length >= 2 ? { name, patch: { sidetone: p[1] } } : { name, patch: {} };
    case "autoOff": return p.length ? { name, patch: { autoOff: p[0] } } : { name, patch: {} };
    case "mode": return p.length ? { name, patch: { modeIndex: p[0], noise: p[0] === 0 ? "anc" : p[0] === 1 ? "ambient" : "custom" } } : { name, patch: {} };
    case "notifications": return { name, patch: {} };
    default: return null;
  }
}
