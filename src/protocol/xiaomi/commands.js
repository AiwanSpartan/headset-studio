// Xiaomi and Redmi earbuds. Values come from two open-source clients that talk to these earbuds and agree where they overlap:
//   - Gadgetbridge (AGPL-3.0), service/devices/redmibuds and devices/redmibuds: message layout, device info, noise control,
//     strengths, gestures, equalizer presets and the ten-band custom equalizer, and which Redmi Buds model has which setting.
//   - BudsLink (GPL-3.0), devices/redmiBuds: the same messages, the configuration ids and the equalizer frequencies.
// This file is written from those descriptions; nothing is copied.
//
// The earbuds only answer a client that first passes a challenge-response handshake (opcodes 0x50 and 0x51). That handshake
// is NOT implemented in this app yet, so REAL_LINK is false: the models below are shown in the demo and preview only, and
// the app opens no Bluetooth link to a Xiaomi or Redmi device. Everything else is ready so the link can be switched on once
// the handshake exists (the session takes it as an `auth` object).
//
// Deliberately NOT here: "find my earbuds" (a loud tone, configuration 0x09), the authentication messages (they are only
// sent through the session's `auth` hook), firmware, factory reset and every configuration id that is not listed below.
// The session refuses anything outside ALLOWED / the per-model checks in `refusal`.

export const REAL_LINK = false;

export const UUID = { service: "0000fd2d-0000-1000-8000-00805f9b34fb" };

export const OP = {
  DEVICE_INFO: 0x02,
  NOISE: 0x08,
  RUN_INFO: 0x09,
  REPORT_STATUS: 0x0e,
  AUTH_CHALLENGE: 0x50,
  AUTH_CONFIRM: 0x51,
  SET_CONFIG: 0xf2,
  GET_CONFIG: 0xf3,
  NOTIFY_CONFIG: 0xf4,
};
/** Configuration ids (inside SET_CONFIG / GET_CONFIG / NOTIFY_CONFIG). */
export const CFG = {
  gestures: 0x02,
  autoAnswer: 0x03,
  dualConnection: 0x04,
  eqPreset: 0x07,
  find: 0x09, // refused: plays a loud tone
  longGestures: 0x0a,
  strength: 0x0b,
  adaptiveAnc: 0x25,
  adaptiveSound: 0x29,
  eqCurve: 0x37,
};
export const REFUSED_CONFIG = new Map([[CFG.find, "Find my earbuds plays a loud tone"]]);

const t = (code, key, label) => ({ code, key, label });
export const MODES = [t(0, "off", "Off"), t(1, "anc", "Noise cancelling"), t(2, "ambient", "Transparency")];
export const ANC_STRENGTHS = [t(0, "balanced", "Balanced"), t(1, "light", "Light"), t(2, "deep", "Deep"), t(3, "adaptive", "Adaptive")];
export const TRANSPARENCY = [t(0, "regular", "Natural"), t(1, "voice", "Voice boost"), t(2, "ambient", "Ambient")];
export const EQ_PRESETS = [t(0, "standard", "Standard"), t(0x15, "balanced", "Balanced"), t(6, "treble", "Treble boost"), t(5, "bass", "Bass boost"), t(1, "voice", "Voice"), t(7, "volume", "Volume boost"), t(0x0a, "custom", "Custom")];
export const ACTIONS = [t(8, "none", "Nothing"), t(1, "playPause", "Play / pause"), t(2, "prev", "Previous track"), t(3, "next", "Next track"), t(4, "volUp", "Volume up"), t(5, "volDown", "Volume down")];
export const LONG_ACTIONS = [t(8, "none", "Nothing"), t(0, "voice", "Voice assistant"), t(6, "noise", "Switch noise control")];
export const CYCLES = [t(3, "ancOff", "Noise cancelling and off"), t(5, "ambientOff", "Transparency and off"), t(6, "ancAmbient", "Noise cancelling and transparency"), t(7, "all", "All three")];
export const GESTURE_TYPES = [t(4, "single", "Tap"), t(1, "double", "Double tap"), t(2, "triple", "Triple tap"), t(3, "long", "Touch and hold")];
/** The ten custom equalizer bands (Hz). */
export const EQ_HZ = [62, 125, 250, 500, 1000, 2000, 4000, 8000, 12000, 16000];
export const EQ_RANGE = 6; // dB either way

const by = (list, key) => list.find((x) => x.key === key);
const byCode = (list, code) => list.find((x) => x.code === code);

const A_BASIC = ["playPause", "prev", "next", "volUp", "volDown"];
const A_SINGLE = ["none", ...A_BASIC];
const BASE = {
  modes: [], ancStrengths: [], transStrengths: [], adaptiveAnc: false, adaptiveSound: false, eq: [], customEq: false,
  wear: false, autoAnswer: false, dualConnection: false, cycle: false,
  touch: [], // [{ type, actions: [keys] }]
  long: [], // keys of LONG_ACTIONS
  demoOnly: false,
};
const spec = (o) => ({ ...BASE, brand: "Xiaomi", ...o });
const tapsAll = (single = A_SINGLE, dbl = A_BASIC) => [{ type: "single", actions: single }, { type: "double", actions: dbl }, { type: "triple", actions: dbl }];

const FULL = {
  modes: ["off", "anc", "ambient"], ancStrengths: ["balanced", "light", "deep"], transStrengths: ["regular", "voice", "ambient"], adaptiveAnc: true, adaptiveSound: true,
  eq: ["standard", "treble", "bass", "voice", "custom"], customEq: true, wear: true, autoAnswer: true, dualConnection: true, cycle: true,
  touch: [...tapsAll(), { type: "long", actions: ["voice", "noise"] }], long: ["voice", "noise"],
};

export const SPECS = {
  "redmi-buds-3-pro": spec({
    id: "redmi-buds-3-pro", name: "Redmi Buds 3 Pro", brand: "Redmi",
    modes: ["off", "anc", "ambient"], ancStrengths: ["balanced", "light", "deep", "adaptive"], transStrengths: ["regular", "voice"],
    eq: ["standard", "treble", "bass", "voice"], wear: true, autoAnswer: true, dualConnection: true, cycle: true,
    touch: [{ type: "double", actions: A_BASIC }, { type: "triple", actions: A_BASIC }, { type: "long", actions: ["voice", "noise"] }], long: ["voice", "noise"],
  }),
  "redmi-buds-5-pro": spec({ ...FULL, id: "redmi-buds-5-pro", name: "Redmi Buds 5 Pro", brand: "Redmi" }),
  "redmi-buds-6": spec({ ...FULL, id: "redmi-buds-6", name: "Redmi Buds 6", brand: "Redmi" }),
  "redmi-buds-6-pro": spec({ ...FULL, id: "redmi-buds-6-pro", name: "Redmi Buds 6 Pro", brand: "Redmi" }),
  "redmi-buds-6-lite": spec({
    id: "redmi-buds-6-lite", name: "Redmi Buds 6 Lite", brand: "Redmi", modes: ["off", "anc", "ambient"], eq: ["custom"], customEq: true, autoAnswer: true, cycle: true,
    touch: [...tapsAll(A_SINGLE, ["none", ...A_BASIC]), { type: "long", actions: ["voice", "noise"] }], long: ["voice", "noise"],
  }),
  "redmi-buds-6-active": spec({
    id: "redmi-buds-6-active", name: "Redmi Buds 6 Active", brand: "Redmi", eq: ["standard", "treble", "bass", "voice", "volume"],
    touch: [...tapsAll(), { type: "long", actions: ["none", "voice"] }], long: ["none", "voice"],
  }),
  "redmi-buds-8-active": spec({
    id: "redmi-buds-8-active", name: "Redmi Buds 8 Active", brand: "Redmi", adaptiveSound: true, eq: ["balanced", "treble", "bass", "voice", "volume", "custom"], customEq: true, wear: true, autoAnswer: true, dualConnection: true,
    touch: [...tapsAll(), { type: "long", actions: ["none", "voice"] }], long: ["none", "voice"],
  }),
  "redmi-buds-8-lite": spec({
    id: "redmi-buds-8-lite", name: "Redmi Buds 8 Lite", brand: "Redmi", eq: ["standard", "treble", "bass", "voice", "volume"], wear: true, autoAnswer: true,
    touch: [...tapsAll(), { type: "long", actions: ["none", "voice"] }], long: ["none", "voice"],
  }),
  // Battery and firmware only.
  "redmi-buds-4-active": spec({ id: "redmi-buds-4-active", name: "Redmi Buds 4 Active", brand: "Redmi" }),
  // Xiaomi's own Buds line: BudsLink lists them with every setting still marked unverified, so they are demo only.
  "xiaomi-buds-3t-pro": spec({ ...FULL, id: "xiaomi-buds-3t-pro", name: "Xiaomi Buds 3T Pro", demoOnly: true }),
  "xiaomi-buds-4-pro": spec({ ...FULL, id: "xiaomi-buds-4-pro", name: "Xiaomi Buds 4 Pro", demoOnly: true }),
  "xiaomi-buds-5-pro": spec({ ...FULL, id: "xiaomi-buds-5-pro", name: "Xiaomi Buds 5 Pro", demoOnly: true }),
  // Any other Xiaomi or Redmi earbuds: battery and firmware only.
  "xiaomi-generic": spec({ id: "xiaomi-generic", name: "Xiaomi / Redmi earbuds", generic: true }),
};
export const specOf = (id) => SPECS[id] || SPECS["xiaomi-generic"];
/** The settings a model has. */
export const supports = (spec, f) => (f === "touch" ? spec.touch.length > 0 : Array.isArray(spec[f]) ? spec[f].length > 0 : !!spec[f]);
export const readOnly = (spec) => !!spec.generic || (!spec.modes.length && !spec.eq.length && !spec.touch.length && !spec.wear && !spec.autoAnswer && !spec.dualConnection && !spec.adaptiveSound);

/* ------------------------------------------------------------------ builders: each returns { op, payload, label, key } */

const req = (op, payload, label, key = null) => ({ op, payload, label, key });

export const Get = {
  info: () => req(OP.DEVICE_INFO, [0xff, 0xff, 0xff, 0xff], "device info"),
  run: () => req(OP.RUN_INFO, [0xff, 0xff, 0xff, 0xff], "device state"),
  config: (id) => req(OP.GET_CONFIG, [0x00, id], "setting " + id.toString(16)),
};

/** The reads the app sends after connecting. */
export function startupReads(spec) {
  const out = [Get.info(), Get.run()];
  const want = [];
  if (spec.ancStrengths.length || spec.transStrengths.length) want.push(CFG.strength);
  if (spec.adaptiveAnc) want.push(CFG.adaptiveAnc);
  if (spec.touch.length) want.push(CFG.gestures);
  if (spec.cycle) want.push(CFG.longGestures);
  if (spec.dualConnection) want.push(CFG.dualConnection);
  if (spec.autoAnswer) want.push(CFG.autoAnswer);
  if (spec.adaptiveSound) want.push(CFG.adaptiveSound);
  if (spec.eq.length) want.push(CFG.eqPreset);
  if (spec.customEq) want.push(CFG.eqCurve);
  for (const id of want) out.push(Get.config(id));
  return out;
}

export const Set = {
  /** mode: "off" | "anc" | "ambient" */
  noise: (spec, mode) => req(OP.NOISE, [0x02, 0x04, by(MODES, mode).code], "noise control", "noise"),
  /** Wear detection is stored inverted: 0 means on. */
  wear: (on) => req(OP.NOISE, [0x02, 0x06, on ? 0x00 : 0x01], "wear detection", "wear"),
  /** target: "anc" | "ambient" */
  strength(spec, target, key) {
    const code = by(target === "anc" ? ANC_STRENGTHS : TRANSPARENCY, key).code;
    return req(OP.SET_CONFIG, [0x04, 0x00, CFG.strength, target === "anc" ? 1 : 2, code], target === "anc" ? "noise cancelling strength" : "transparency type", "strength-" + target);
  },
  /** name: adaptiveAnc | adaptiveSound | autoAnswer | dualConnection */
  flag: (name, on) => req(OP.SET_CONFIG, [0x03, 0x00, CFG[name], on ? 1 : 0], name, "flag-" + name),
  eqPreset: (key) => req(OP.SET_CONFIG, [0x03, 0x00, CFG.eqPreset, by(EQ_PRESETS, key).code], "equalizer", "eq"),
  /** bands: ten values, -EQ_RANGE..EQ_RANGE dB, whole numbers */
  customEq(bands) {
    const body = [];
    EQ_HZ.forEach((hz, i) => { const v = Math.max(-EQ_RANGE, Math.min(EQ_RANGE, Math.round(bands[i] || 0))); body.push((hz >> 8) & 0xff, hz & 0xff, v < 0 ? 0x80 | -v : v); });
    return req(OP.SET_CONFIG, [0x24, 0x00, CFG.eqCurve, 0x05, 0x01, 0x01, EQ_HZ.length, ...body], "custom equalizer", "eq-curve");
  },
  /** type: "single" | "double" | "triple" | "long"; side: "L" | "R"; action: key of ACTIONS (LONG_ACTIONS for "long"). The other earbud stays as it is. */
  gesture(spec, type, side, action) {
    const list = type === "long" ? LONG_ACTIONS : ACTIONS;
    const bytes = [0xff, 0xff];
    bytes[side === "L" ? 0 : 1] = by(list, action).code;
    return req(OP.SET_CONFIG, [0x05, 0x00, CFG.gestures, by(GESTURE_TYPES, type).code, ...bytes], "touch control", `gesture-${type}-${side}`);
  },
  /** side: "L" | "R"; cycle: key of CYCLES */
  cycle(side, cycle) {
    const bytes = [0xff, 0xff];
    bytes[side === "L" ? 0 : 1] = by(CYCLES, cycle).code;
    return req(OP.SET_CONFIG, [0x04, 0x00, CFG.longGestures, ...bytes], "noise control switching", "cycle-" + side);
  },
};

/** Why a message may not be sent for this model, or null. Checked by the session for every outgoing request. */
export function refusal(spec, op, payload) {
  if (op === OP.AUTH_CHALLENGE || op === OP.AUTH_CONFIRM) return "authentication is only sent by the session's own handshake";
  if (op === OP.DEVICE_INFO || op === OP.RUN_INFO) return null;
  if (op === OP.GET_CONFIG) return payload.length === 2 && payload[0] === 0 && Object.values(CFG).includes(payload[1]) && payload[1] !== CFG.find ? null : "not a setting the app reads";
  if (spec.generic || readOnly(spec)) return "this model is read-only";
  if (op === OP.NOISE) {
    if (payload.length !== 3 || payload[0] !== 0x02) return "not a message this app sends";
    if (payload[1] === 0x04) return spec.modes.includes(["off", "anc", "ambient"][payload[2]]) ? null : "not a noise mode this model has";
    if (payload[1] === 0x06) return spec.wear && payload[2] <= 1 ? null : "this model has no wear detection switch";
    return "not a message this app sends";
  }
  if (op !== OP.SET_CONFIG) return "not a message this app sends";
  const [len, zero, id, ...v] = payload;
  if (zero !== 0x00 || len !== payload.length - 1) return "not a message this app sends";
  if (REFUSED_CONFIG.has(id)) return REFUSED_CONFIG.get(id);
  switch (id) {
    case CFG.strength: {
      if (v.length !== 2) return "malformed";
      const [target, code] = v;
      if (target === 1) { const k = byCode(ANC_STRENGTHS, code); return k && spec.ancStrengths.includes(k.key) ? null : "not a strength this model has"; }
      if (target === 2) { const k = byCode(TRANSPARENCY, code); return k && spec.transStrengths.includes(k.key) ? null : "not a transparency type this model has"; }
      return "not a message this app sends";
    }
    case CFG.adaptiveAnc: return spec.adaptiveAnc && v.length === 1 && v[0] <= 1 ? null : "not a switch this model has";
    case CFG.adaptiveSound: return spec.adaptiveSound && v.length === 1 && v[0] <= 1 ? null : "not a switch this model has";
    case CFG.autoAnswer: return spec.autoAnswer && v.length === 1 && v[0] <= 1 ? null : "not a switch this model has";
    case CFG.dualConnection: return spec.dualConnection && v.length === 1 && v[0] <= 1 ? null : "not a switch this model has";
    case CFG.eqPreset: { const k = byCode(EQ_PRESETS, v[0]); return v.length === 1 && k && spec.eq.includes(k.key) ? null : "not a preset this model has"; }
    case CFG.eqCurve: {
      if (!spec.customEq || v.length !== 4 + EQ_HZ.length * 3 || v[0] !== 0x05 || v[1] !== 0x01 || v[2] !== 0x01 || v[3] !== EQ_HZ.length) return "not a message this app sends";
      for (let i = 0; i < EQ_HZ.length; i++) { const hz = (v[4 + i * 3] << 8) | v[5 + i * 3], lv = v[6 + i * 3]; if (hz !== EQ_HZ[i] || (lv & 0x7f) > EQ_RANGE) return "not a band this app sets"; }
      return null;
    }
    case CFG.gestures: {
      if (!spec.touch.length || v.length !== 3) return "not a message this app sends";
      const g = byCode(GESTURE_TYPES, v[0]);
      const def = g && spec.touch.find((x) => x.type === g.key);
      if (!def) return "not a gesture this model has";
      const list = g.key === "long" ? LONG_ACTIONS : ACTIONS;
      return [v[1], v[2]].every((c) => c === 0xff || (byCode(list, c) && def.actions.includes(byCode(list, c).key))) && !(v[1] === 0xff && v[2] === 0xff) ? null : "not an action this gesture has";
    }
    case CFG.longGestures: return spec.cycle && v.length === 2 && [v[0], v[1]].every((c) => c === 0xff || byCode(CYCLES, c)) && !(v[0] === 0xff && v[1] === 0xff) ? null : "not a message this app sends";
  }
  return "not a setting this app changes";
}

/* ------------------------------------------------------------------ decoders */

const level = (b) => (b === 0xff ? null : b & 0x7f);
const charging = (b) => b !== 0xff && (b & 0x80) !== 0;
const fw = (b) => `${b[0] >> 4}.${b[0] & 15}.${b[1] >> 4}.${b[1] & 15}`;
const tlvs = (payload, offset = 0) => {
  const out = [];
  for (let i = offset; i + 1 < payload.length;) { const len = payload[i]; out.push({ idx: payload[i + 1], data: payload.slice(i + 2, i + 1 + len) }); i += len + 1; if (!len) break; }
  return out;
};
const batteryPatch = (d) => ({
  batteryL: level(d[0]), chargingL: charging(d[0]), batteryR: level(d[1]), chargingR: charging(d[1]), batteryCase: d.length > 2 ? level(d[2]) : null, chargingCase: d.length > 2 && charging(d[2]),
});
const modeKey = (code) => (byCode(MODES, code) || {}).key;
const eqLevel = (v) => ((v & 0x80) ? -(v & 0x7f) : v);

function decodeConfig(spec, p) {
  if (p.length < 3) return null;
  const id = p[2], v = p.slice(3);
  switch (id) {
    case CFG.gestures: {
      const g = {};
      for (let i = 0; i + 2 < v.length; i += 3) {
        const type = byCode(GESTURE_TYPES, v[i]);
        if (!type) continue;
        const list = type.key === "long" ? LONG_ACTIONS : ACTIONS;
        const l = byCode(list, v[i + 1]), r = byCode(list, v[i + 2]);
        if (l) g[`${type.key}.L`] = l.key;
        if (r) g[`${type.key}.R`] = r.key;
      }
      return { name: "touch controls", patch: { gestures: g }, merge: "gestures" };
    }
    case CFG.autoAnswer: return { name: "auto answer", patch: { autoAnswer: v[0] === 1 } };
    case CFG.dualConnection: return { name: "two devices", patch: { dualConnection: v[0] === 1 } };
    case CFG.adaptiveAnc: return { name: "adaptive noise cancelling", patch: { adaptiveAnc: v[0] === 1 } };
    case CFG.adaptiveSound: return { name: "adaptive sound", patch: { adaptiveSound: v[0] === 1 } };
    case CFG.eqPreset: { const k = byCode(EQ_PRESETS, v[0]); return k ? { name: "equalizer", patch: { eqPreset: k.key } } : null; }
    case CFG.longGestures: { const l = byCode(CYCLES, v[0]), r = byCode(CYCLES, v[1]); return { name: "noise control switching", patch: { ...(l ? { cycleL: l.key } : {}), ...(r ? { cycleR: r.key } : {}) } }; }
    case CFG.strength: {
      if (v[0] === 1) { const k = byCode(ANC_STRENGTHS, v[1]); return k ? { name: "strength", patch: { ancStrength: k.key } } : null; }
      if (v[0] === 2) { const k = byCode(TRANSPARENCY, v[1]); return k ? { name: "transparency type", patch: { transStrength: k.key } } : null; }
      return null;
    }
    case CFG.eqCurve: {
      if (!spec.customEq) return null;
      const bands = EQ_HZ.map((_, i) => (12 + i * 3 < p.length ? eqLevel(p[12 + i * 3]) : 0));
      return { name: "custom equalizer", patch: { customEq: bands } };
    }
  }
  return null;
}

/** A message from the earbuds (a reply to a request, a status report or a notification). Returns { name, patch, merge?, reply? } or null. */
export function decode(spec, msg) {
  const p = msg.payload;
  switch (msg.opcode) {
    case OP.DEVICE_INFO: {
      const patch = {};
      for (const { idx, data } of tlvs(p)) {
        if (idx === 0x01 && data.length >= 4) patch.firmware = fw(data);
        if (idx === 0x03 && data.length >= 4) patch.hardware = `VID 0x${data[0].toString(16).padStart(2, "0")}${data[1].toString(16).padStart(2, "0")}, PID 0x${data[2].toString(16).padStart(2, "0")}${data[3].toString(16).padStart(2, "0")}`;
        if (idx === 0x07 && data.length >= 3) Object.assign(patch, batteryPatch(data));
      }
      return { name: "device info", patch, info: true };
    }
    case OP.RUN_INFO: {
      const patch = {};
      for (const { idx, data } of tlvs(p)) {
        if (idx === 0x09 && data.length) { const k = modeKey(data[0]); if (k) patch.noise = k; }
        if (idx === 0x0a && data.length) patch.wear = data[0] === 0;
      }
      return { name: "device state", patch };
    }
    case OP.REPORT_STATUS: {
      const patch = {};
      for (const { idx, data } of tlvs(p)) {
        if (idx === 0x00 && data.length >= 3) Object.assign(patch, batteryPatch(data));
        if (idx === 0x04 && data.length) { const k = modeKey(data[0]); if (k) patch.noise = k; }
      }
      return { name: "status", patch, reply: msg.response ? null : { opcode: OP.REPORT_STATUS } };
    }
    case OP.GET_CONFIG: return decodeConfig(spec, p);
    case OP.NOTIFY_CONFIG: {
      const patch = {};
      for (let i = 0; i + 2 < p.length;) {
        const len = p[i], idx = p[i + 2];
        if (idx === 0x0b && i + 4 < p.length + 0) {
          const k = modeKey(p[i + 3]);
          if (k) patch.noise = k;
          if (k === "anc") { const s = byCode(ANC_STRENGTHS, p[i + 4]); if (s) patch.ancStrength = s.key; }
          if (k === "ambient") { const s = byCode(TRANSPARENCY, p[i + 4]); if (s) patch.transStrength = s.key; }
        }
        i += len + 1;
        if (!len) break;
      }
      return { name: "notification", patch, reply: msg.response ? null : { opcode: OP.NOTIFY_CONFIG } };
    }
    case OP.SET_CONFIG: case OP.NOISE:
      return { name: "acknowledged", patch: {}, ack: true };
  }
  return null;
}
