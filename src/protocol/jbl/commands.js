// JBL headphones and earbuds: which models speak which protocol, builders for every setting this app changes,
// and decoders for what the headphones send.
//
// Two control protocols (framing.js describes both):
//   "p4"   Protocol4 over Bluetooth LE GATT. JBL's 2024-2026 models. Tags and values follow NeoHBz/JBLProtocol4
//          (MIT; verified on a Tune 780NC), with the 2025 noise-control form and the model-to-protocol table from
//          SoundCtrl's notes (GPL-3.0, from reading the JBL app) and the Tune 680NC checks in JblTray (MIT).
//   "race" Airoha RACE over Bluetooth Classic RFCOMM. JBL's 2023 Airoha models. Opcodes follow
//          Wayn-Git/JBL-Headphones-Linux (MIT; verified on a Tune 770NC) and, for the Tour Pro 3, SoundCtrl's notes.
//
// Deliberately NOT here, whatever calls send: firmware update (OTA / FOTA), factory reset, power off, anything that
// writes a non-volatile key (EQ curves, voice assistant), LE Audio, Auracast, pairing mode, Find my buds, serial
// number reads, identity or authentication tags. The sessions refuse everything that is not on a short allow-list.

import { P4, RACE, p4Get, p4Set, encodeRace, u16 } from "./framing.js";

export const UUID = {
  // Protocol4 GATT service ("excelpoint.com"), notifications from the headphones, writes to them.
  service: "65786365-6c70-6f69-6e74-2e636f6d0000",
  notify: "65786365-6c70-6f69-6e74-2e636f6d0001",
  write: "65786365-6c70-6f69-6e74-2e636f6d0002",
  // Airoha's RFCOMM serial service.
  airoha: "00000000-0000-0000-0099-aabbccddeeff",
};

/* ------------------------------------------------------------------ models */

const OVER = "headphones", BUDS = "earbuds";
const NC4 = ["anc", "ambient", "talk", "off"]; // noise control the JBL app calls ANC, Ambient Aware, TalkThru and off

/**
 * Every JBL model in the app. `protocol` null means the model only has a demo here: no open-source project documents
 * how its control protocol works, so the app will not send it anything.
 *   pid       product ids the headphones report (tag 0x0004 on Protocol4)
 *   asc       Protocol4 only: the 2025 noise-control form (one on/off switch plus a level per mode)
 *   modes     noise-control modes the model has (none = no noise control)
 *   buttons   Protocol4 only: the multi-function and ANC button settings of the Tune 680NC/780NC/785NC family
 *   variant   RACE only: "headset" (Tune 770NC family) or "earbuds" (AB158x earbuds, Tour Pro 3)
 */
const M = (id, name, kind, scene, match, protocol, o = {}) => ({ id, name, kind, scene, match, protocol, modes: [], pid: [], ...o });

export const JBL_MODELS = [
  // Over-ear and on-ear headphones, Protocol4
  M("tourone-m3", "Tour One M3", OVER, "jbl-tour-one", /Tour\s*One\s*M3/i, "p4", { pid: [0x2101], modes: NC4 }),
  M("tune-780nc", "Tune 780NC", OVER, "jbl-tune-over", /Tune\s*780\s*NC/i, "p4", { pid: [0x215f], modes: NC4, buttons: true, verifiedOn: "NeoHBz/JBLProtocol4" }),
  M("tune-785nc", "Tune 785NC", OVER, "jbl-tune-over", /Tune\s*785\s*NC/i, "p4", { pid: [0x21a4], modes: NC4, buttons: true }),
  M("tune-730bt", "Tune 730BT", OVER, "jbl-tune-over", /Tune\s*730\s*BT/i, "p4", { pid: [0x2163] }),
  M("tune-735bt", "Tune 735BT", OVER, "jbl-tune-over", /Tune\s*735\s*BT/i, "p4", { pid: [0x2195] }),
  M("live-780nc", "Live 780NC", OVER, "jbl-live-over", /Live\s*780\s*NC/i, "p4", { pid: [0x2161], modes: NC4, asc: true }),
  M("tune-680nc", "Tune 680NC", OVER, "jbl-tune-on", /Tune\s*680\s*NC/i, "p4", { pid: [0x215e], modes: NC4, buttons: true }),
  M("live-680nc", "Live 680NC", OVER, "jbl-tune-on", /Live\s*680\s*NC/i, "p4", { pid: [0x2160], modes: NC4, asc: true }),
  M("tune-530bt", "Tune 530BT", OVER, "jbl-tune-on", /Tune\s*530\s*BT/i, "p4", { pid: [0x2162, 0x2189] }),
  M("tune-535bt", "Tune 535BT", OVER, "jbl-tune-on", /Tune\s*535\s*BT/i, "p4", { pid: [0x2194] }),
  M("tune-520bt2", "Tune 520BT2", OVER, "jbl-tune-on", /Tune\s*520\s*BT\s*2/i, "p4", { pid: [0x2188] }),
  // Over-ear and on-ear headphones, Airoha RACE
  M("tune-770nc", "Tune 770NC", OVER, "jbl-tune-over", /Tune\s*770\s*NC/i, "race", { pid: [0x20b7, 0x20b8], modes: NC4, variant: "headset", verifiedOn: "Wayn-Git/JBL-Headphones-Linux" }),
  M("tune-670nc", "Tune 670NC", OVER, "jbl-tune-on", /Tune\s*670\s*NC/i, "race", { pid: [0x20b5, 0x20b6], modes: NC4, variant: "headset" }),
  // Over-ear and on-ear headphones with no documented control protocol: demo only
  M("tourone-m2", "Tour One M2", OVER, "jbl-tour-one", /Tour\s*One\s*M2/i, null),
  M("live-770nc", "Live 770NC", OVER, "jbl-live-over", /Live\s*770\s*NC/i, null),
  M("tune-760nc", "Tune 760NC", OVER, "jbl-tune-over", /Tune\s*760\s*NC/i, null),
  M("tune-720bt", "Tune 720BT", OVER, "jbl-tune-over", /Tune\s*720\s*BT/i, null),
  M("live-670nc", "Live 670NC", OVER, "jbl-tune-on", /Live\s*670\s*NC/i, null),
  M("tune-520bt", "Tune 520BT", OVER, "jbl-tune-on", /Tune\s*520\s*BT(?!\s*2)/i, null),
  M("tune-510bt", "Tune 510BT", OVER, "jbl-tune-on", /Tune\s*510\s*BT/i, null),
  // Earbuds, Protocol4 (all use the 2025 noise-control form)
  M("live-beam-4", "Live Beam 4", BUDS, "jbl-live-beam", /Live\s*Beam\s*4/i, "p4", { pid: [0x2179], modes: NC4, asc: true }),
  M("live-buds-4", "Live Buds 4", BUDS, "jbl-live-buds", /Live\s*Buds\s*4/i, "p4", { pid: [0x217b], modes: NC4, asc: true }),
  M("live-flex-4", "Live Flex 4", BUDS, "jbl-live-flex", /Live\s*Flex\s*4/i, "p4", { pid: [0x217d], modes: NC4, asc: true }),
  M("tune-beam-3", "Tune Beam 3", BUDS, "jbl-tune-beam", /Tune\s*Beam\s*3/i, "p4", { pid: [0x21b8, 0x21b9], modes: NC4, asc: true }),
  M("vibe-beam-3", "Vibe Beam 3", BUDS, "jbl-tune-beam", /Vibe\s*Beam\s*3/i, "p4", { pid: [0x21b4], modes: NC4, asc: true }),
  M("wave-beam-3", "Wave Beam 3", BUDS, "jbl-tune-beam", /Wave\s*Beam\s*3/i, "p4", { pid: [0x21ac], modes: NC4, asc: true }),
  M("tune-buds-3", "Tune Buds 3", BUDS, "jbl-tune-buds", /Tune\s*Buds\s*3/i, "p4", { pid: [0x21b7], modes: NC4, asc: true }),
  M("vibe-buds-3", "Vibe Buds 3", BUDS, "jbl-tune-buds", /Vibe\s*Buds\s*3/i, "p4", { pid: [0x21b3], modes: NC4, asc: true }),
  M("wave-buds-3", "Wave Buds 3", BUDS, "jbl-tune-buds", /Wave\s*Buds\s*3/i, "p4", { pid: [0x21ab], modes: NC4, asc: true }),
  M("tune-flex-3", "Tune Flex 3", BUDS, "jbl-tune-flex", /Tune\s*Flex\s*3/i, "p4", { pid: [0x21b6], modes: NC4, asc: true }),
  M("vibe-flex-3", "Vibe Flex 3", BUDS, "jbl-tune-flex", /Vibe\s*Flex\s*3/i, "p4", { pid: [0x21b2], modes: NC4, asc: true }),
  M("wave-flex-3", "Wave Flex 3", BUDS, "jbl-tune-flex", /Wave\s*Flex\s*3/i, "p4", { pid: [0x21ad], modes: NC4, asc: true }),
  // Earbuds, Airoha RACE
  M("tour-pro-3", "Tour Pro 3", BUDS, "jbl-tour-pro", /Tour\s*Pro\s*3/i, "race", { pid: [0x20f2], modes: NC4, variant: "earbuds", verifiedOn: "SoundCtrl (noise control, auto power off)" }),
  // Earbuds with no documented control protocol: demo only
  M("live-buds-3", "Live Buds 3", BUDS, "jbl-live-buds", /Live\s*Buds\s*3/i, null),
  M("live-beam-3", "Live Beam 3", BUDS, "jbl-live-beam", /Live\s*Beam\s*3/i, null),
  M("live-flex-3", "Live Flex 3", BUDS, "jbl-live-flex", /Live\s*Flex\s*3/i, null),
  // Very common previous-generation earbuds. Gadgetbridge speaks an older JBL protocol to them that this app doesn't, so demo only.
  M("tune-buds-2", "Tune Buds 2", BUDS, "jbl-tune-buds", /Tune\s*Buds\s*2/i, null),
  M("tune-flex-2", "Tune Flex 2", BUDS, "jbl-tune-flex", /Tune\s*Flex\s*2/i, null),
  // Any other JBL headphones or earbuds: nothing is sent
  M("jbl-generic", "JBL headphones", OVER, "jbl-tune-over", null, null, { generic: true }),
  M("jbl-generic-buds", "JBL earbuds", BUDS, "jbl-tune-buds", null, null, { generic: true }),
];

export const SPECS = Object.fromEntries(JBL_MODELS.map((m) => [m.id, m]));
export const specOf = (id) => SPECS[id] || SPECS["jbl-generic"];

/** Which settings a model has before it has said so itself (the protocol table, for the preview and the demo). */
export function staticHas(spec, feature) {
  const race = spec.protocol === "race", earbuds = spec.kind === "earbuds", hasNoise = spec.modes.length > 0;
  switch (feature) {
    case "noise": return hasNoise;
    case "ambientLevel": return race && !earbuds && hasNoise;
    case "voiceAware": return race ? !earbuds : true;
    case "spatial": return !race && hasNoise && !/^(vibe|wave)/.test(spec.id);
    case "balance": return !earbuds;
    case "prompts": return !earbuds;
    case "autoOff": return true;
    case "volumeLimit": return race && !earbuds;
    case "inEar": return race && earbuds;
    case "buttons": return !!spec.buttons;
    case "ancButton": return !!spec.buttons;
    default: return false;
  }
}
/** A model with no documented protocol still has a demo: it behaves like Protocol4 there. Real links get nothing sent. */
export const demoSpec = (spec) => (spec.protocol ? spec : { ...spec, protocol: "p4", modes: NC4, asc: spec.kind === BUDS, buttons: spec.kind !== BUDS, demoOnly: true });
/** The transport a model's protocol needs: BLE GATT (Protocol4), RFCOMM (RACE), or none (demo only). */
export const linkOf = (spec) => (spec.protocol === "p4" ? "ble" : spec.protocol === "race" ? "rfcomm" : null);

/* ------------------------------------------------------------------ Protocol4 tags */

export const TAG = {
  PRODUCT_ID: 0x0004, COLOR: 0x0005, FIRMWARE: 0x000c, BATTERY_L: 0x000d, BATTERY_R: 0x000e,
  AUTO_OFF: 0x0012, BALANCE: 0x0015, ANC: 0x0018, AMBIENT: 0x0019, TALKTHRU: 0x001a,
  SPATIAL: 0x0022, VOICE_AWARE: 0x0023, ASC: 0x0049, PROMPTS: 0x0c40, PROMPT_LANG: 0x0c41,
  BTN_SINGLE: 0x0f82, BTN_HOLD: 0x0f83, BTN_DOUBLE: 0x0f84, BTN_ANC: 0x0f85, BTN_TRIPLE: 0x0f88, CASE_BATTERY: 0x1f03,
};
/** Tags this app asks for after connecting. Anything a model doesn't have is simply missing from the reply. */
export const P4_READ_TAGS = [TAG.PRODUCT_ID, TAG.COLOR, TAG.FIRMWARE, TAG.BATTERY_L, TAG.BATTERY_R, TAG.CASE_BATTERY, TAG.ANC, TAG.AMBIENT, TAG.TALKTHRU, TAG.ASC,
  TAG.VOICE_AWARE, TAG.SPATIAL, TAG.BALANCE, TAG.AUTO_OFF, TAG.PROMPTS];
export const P4_BUTTON_TAGS = [TAG.BTN_SINGLE, TAG.BTN_DOUBLE, TAG.BTN_TRIPLE, TAG.BTN_HOLD, TAG.BTN_ANC];
/** Tags a SET may write. */
export const P4_WRITABLE = new Set([TAG.AUTO_OFF, TAG.BALANCE, TAG.ANC, TAG.AMBIENT, TAG.TALKTHRU, TAG.SPATIAL, TAG.VOICE_AWARE, TAG.ASC,
  TAG.PROMPTS, TAG.PROMPT_LANG, ...P4_BUTTON_TAGS]);
/** Named so tests and the README can list what is refused. Anything else not in P4_WRITABLE is refused too. */
export const P4_REFUSED = {
  0x000f: "factory reset", 0x1f00: "OTA mode", 0x0011: "power off", 0x0e01: "equalizer (not decoded)", 0x0e02: "equalizer (not decoded)",
  0x100f: "Smart Audio & Video (drops the connection)", 0x0ba0: "LE Audio (reboots)", 0x0ba5: "pairing mode", 0x0b81: "Auracast", 0x0b86: "Auracast",
  0x003e: "authentication", 0x004a: "authentication", 0x004b: "authentication", 0x0053: "authentication", 0x0054: "authentication",
  0x0004: "product id", 0x0005: "colour id", 0x0008: "serial number", 0x000a: "address", 0x0006: "device name",
};
/** Protocol4 command ids: only GET and SET. Reset 0x00ff, OTA 0x0101-0x0104 and analytics clean-up 0x02ff are never built. */
export const P4_COMMANDS_REFUSED = new Set([0x00ff, 0x0101, 0x0102, 0x0103, 0x0104, 0x02ff]);

const bit7 = (b) => (b & 0x80) !== 0;
const low7 = (b) => b & 0x7f;
export const SPATIAL_MODES = [{ key: "movie", code: 1, label: "Movie" }, { key: "music", code: 2, label: "Music" }, { key: "game", code: 3, label: "Game" }];
export const AUTO_OFF_MINUTES = [30, 60, 120];
export const BALANCE_P4 = 16; // -16..+16 around 50
/** The actions of the multi-function button and the ANC button, as documented (JBLProtocol4; SoundCtrl for the names). */
export const BUTTON_ACTIONS = [
  { code: 0x08, label: "Play / pause" }, { code: 0xc8, label: "Equalizer on / off" }, { code: 0xc2, label: "Spatial sound on / off" }, { code: 0xa1, label: "Voice assistant" },
];
export const ANC_BUTTON_ACTIONS = [
  { code: 0x09, label: "Noise cancelling, Ambient Aware, off" }, { code: 0x0b, label: "Noise cancelling, Ambient Aware" },
  { code: 0x0c, label: "Noise cancelling, off" }, { code: 0x0d, label: "Ambient Aware, off" },
];
export const BUTTONS = [
  { key: "btnSingle", tag: TAG.BTN_SINGLE, label: "Press once" }, { key: "btnDouble", tag: TAG.BTN_DOUBLE, label: "Press twice" },
  { key: "btnTriple", tag: TAG.BTN_TRIPLE, label: "Press three times" }, { key: "btnHold", tag: TAG.BTN_HOLD, label: "Press and hold" },
];

/** Builders return frames' worth of entries: [[tag, [bytes]], ...] for p4Set. */
export const P4Set = {
  noise(spec, state, mode) {
    const tagOf = { anc: TAG.ANC, ambient: TAG.AMBIENT, talk: TAG.TALKTHRU, off: TAG.ANC }[mode];
    if (tagOf == null) throw new Error("unknown noise mode " + mode);
    if (!spec.asc) return [[tagOf, [mode === "off" ? 0x7f : 0xff]]];
    // 2025 products: the on/off switch plus the mode's tag with 0x80 | its level (the level it reported, else 0x7f).
    const level = state.levels?.[mode === "off" ? "anc" : mode] ?? 0x7f;
    return [[TAG.ASC, [mode === "off" ? 0x7f : 0xff]], [tagOf, [0x80 | (level & 0x7f)]]];
  },
  /** Auto power off: u16 with bit 15 = on and the low 15 bits the seconds. */
  autoOff: (on, minutes) => { const v = (on ? 0x8000 : 0) | ((minutes * 60) & 0x7fff); return [[TAG.AUTO_OFF, [v & 0xff, v >> 8]]]; },
  voiceAware: (on, level) => [[TAG.VOICE_AWARE, [(on ? 0x80 : 0) | (level & 0x7f)]]],
  spatial: (on, mode) => [[TAG.SPATIAL, [(on ? 0x80 : 0) | (SPATIAL_MODES.find((m) => m.key === mode)?.code ?? 2)]]],
  balance: (on, b) => [[TAG.BALANCE, [(on ? 0x80 : 0) | (50 + Math.max(-BALANCE_P4, Math.min(BALANCE_P4, b)))]]],
  /** Spoken prompts on or off; the app writes the language tag in the same SET. */
  prompts: (on) => [[TAG.PROMPTS, [on ? 0xff : 0x7f]], [TAG.PROMPT_LANG, [1]]],
  button: (tag, code) => [[tag, [code]]],
};

/** Decode one Protocol4 message (a GET reply or notification) into a state patch. `state` supplies what a tag alone can't tell. */
export function decodeP4(spec, msg, state) {
  const patch = {}, caps = { ...(state.caps || {}) }, levels = { ...(state.levels || {}) };
  const raw = { anc: state._anc ?? null, ambient: state._amb ?? null, talk: state._tt ?? null, asc: state._asc ?? null };
  let noiseSeen = false;
  const has = (k) => { caps[k] = true; };
  for (const { tag, value: v } of msg.tlvs) {
    if (!v.length) continue;
    switch (tag) {
      case TAG.PRODUCT_ID: if (v.length >= 2) patch.productId = v[0] | (v[1] << 8); break;
      case TAG.COLOR: patch.colorId = v[0]; break;
      case TAG.FIRMWARE: if (v.length >= 3) patch.firmware = v.slice(0, 3).map((b) => b.toString(16)).join("."); break;
      case TAG.BATTERY_L: patch.batteryL = Math.min(100, low7(v[0])); patch.chargingL = bit7(v[0]); has("battery"); break;
      case TAG.BATTERY_R: patch.batteryR = Math.min(100, low7(v[0])); patch.chargingR = bit7(v[0]); has("battery"); break;
      case TAG.CASE_BATTERY: patch.batteryCase = Math.min(100, low7(v[0])); patch.chargingCase = bit7(v[0]); break;
      case TAG.ANC: raw.anc = v[0]; levels.anc = low7(v[0]); noiseSeen = true; break;
      case TAG.AMBIENT: raw.ambient = v[0]; levels.ambient = low7(v[0]); noiseSeen = true; break;
      case TAG.TALKTHRU: raw.talk = v[0]; levels.talk = low7(v[0]); noiseSeen = true; break;
      case TAG.ASC: raw.asc = v[0]; noiseSeen = true; break;
      case TAG.AUTO_OFF:
        if (v.length >= 2) {
          const r = v[0] | (v[1] << 8), secs = r & 0x7fff;
          patch.autoOff = (r & 0x8000) !== 0;
          patch.autoOffMinutes = secs === 0x7fff || secs < 60 ? 30 : Math.round(secs / 60);
          has("autoOff");
        }
        break;
      case TAG.BALANCE: patch.balanceOn = bit7(v[0]); patch.balance = Math.max(-BALANCE_P4, Math.min(BALANCE_P4, low7(v[0]) - 50)); has("balance"); break;
      case TAG.SPATIAL: {
        patch.spatial = bit7(v[0]);
        const m = SPATIAL_MODES.find((x) => x.code === low7(v[0]));
        if (m) patch.spatialMode = m.key;
        has("spatial");
        break;
      }
      case TAG.VOICE_AWARE: patch.voiceAware = bit7(v[0]); if (low7(v[0]) >= 1 && low7(v[0]) <= 3) patch.voiceAwareLevel = low7(v[0]); has("voiceAware"); break;
      case TAG.PROMPTS: patch.prompts = bit7(v[0]) ? "voice" : "tone"; has("prompts"); break;
      case TAG.BTN_SINGLE: patch.btnSingle = v[0]; has("buttons"); break;
      case TAG.BTN_DOUBLE: patch.btnDouble = v[0]; has("buttons"); break;
      case TAG.BTN_TRIPLE: patch.btnTriple = v[0]; has("buttons"); break;
      case TAG.BTN_HOLD: patch.btnHold = v[0]; has("buttons"); break;
      case TAG.BTN_ANC: patch.btnAnc = v[0]; has("ancButton"); break;
      default: break;
    }
  }
  if (noiseSeen) {
    patch._anc = raw.anc; patch._amb = raw.ambient; patch._tt = raw.talk; patch._asc = raw.asc;
    patch.levels = levels;
    has("noise");
    if (raw.asc != null && !bit7(raw.asc)) patch.noise = "off";
    else if (raw.anc != null && bit7(raw.anc)) patch.noise = "anc";
    else if (raw.ambient != null && bit7(raw.ambient)) patch.noise = "ambient";
    else if (raw.talk != null && bit7(raw.talk)) patch.noise = "talk";
    else patch.noise = "off";
  }
  patch.caps = caps;
  return patch;
}

/* ------------------------------------------------------------------ Airoha RACE */

export const OP = {
  PUSH_STATUS: 0x0006, GET_CONFIG: 0x0901, SET_CONFIG: 0x0900, SET_ANC: 0x0e06, BATTERY: 0x0cd6, AGENT_SIDE: 0x0cd4, CASE_BATTERY: 0x000b,
  SET_COMMON: 0x2c82, GET_COMMON: 0x2c83, SET_BALANCE: 0x0036, GET_BALANCE: 0x0037, GET_LIMIT: 0x0014, SET_LIMIT: 0x0015,
};
export const COMMON = { AUTO_OFF: 1, IN_EAR: 2, VOICE_AWARE_LEVEL: 6, VOICE_AWARE_ON: 7, PROMPT_LANG: 9 };
export const MODULE = { PROMPTS_ON: 1, NOISE: 5, AMBIENT_LEVEL: 7 };
export const BALANCE_RACE = 10; // -10..+10 around 100
export const AMBIENT_LEVEL_RANGE = 10;

/** Request ids and, for the config opcodes, the module or config type each may carry. Everything else is refused. */
export const RACE_ALLOWED = {
  [OP.PUSH_STATUS]: null, [OP.GET_CONFIG]: [MODULE.NOISE, MODULE.AMBIENT_LEVEL, MODULE.PROMPTS_ON], [OP.SET_CONFIG]: [MODULE.PROMPTS_ON],
  [OP.SET_ANC]: null, [OP.BATTERY]: null, [OP.AGENT_SIDE]: null, [OP.CASE_BATTERY]: null,
  [OP.GET_COMMON]: Object.values(COMMON), [OP.SET_COMMON]: Object.values(COMMON),
  [OP.SET_BALANCE]: null, [OP.GET_BALANCE]: null, [OP.GET_LIMIT]: null, [OP.SET_LIMIT]: null,
};
export const RACE_REFUSED = {
  0x0a01: "non-volatile key write (EQ, voice assistant)", 0x0a00: "non-volatile key read", 0x0e03: "live equalizer", 0x09fd: "equalizer save", 0x0093: "Harman wrapper (LE Audio)",
  0x1101: "key event (power off) and Smart Audio & Video", 0x2c01: "Find my buds", 0x2c00: "Find my buds", 0x0a0c: "serial number", 0x0d01: "relay",
};
/** Airoha firmware update and flash access live in these opcode ranges. */
export const raceIsDangerous = (id) => (id >= 0x1c00 && id < 0x1d00) || (id >= 0x0300 && id < 0x0600) || id === 0x0a01;

const noiseModeBytes = (variant, mode) => {
  if (mode === "off") return [0x00, 0x0b];
  if (variant === "earbuds") return { anc: [0x00, 0x0a, 0x01, 0x00], ambient: [0x00, 0x0a, 0x0a, 0x04], talk: [0x00, 0x0a, 0x09, 0x04] }[mode];
  return { anc: [0x00, 0x0a, 0x01], ambient: [0x00, 0x0a, 0x0a], talk: [0x00, 0x0a, 0x0b] }[mode];
};
const common = (type, ...value) => [type & 0xff, type >> 8, ...value];

/** Builders return [raceId, payload]. */
export const RaceSet = {
  noise: (spec, mode) => [OP.SET_ANC, noiseModeBytes(spec.variant, mode)],
  ambientLevel: (level) => [OP.SET_ANC, [0x00, 0x1e, level & 0xff, (level >> 8) & 0xff]],
  autoOff: (on, minutes) => [OP.SET_COMMON, common(COMMON.AUTO_OFF, on ? 1 : 0, 0, (minutes * 60) & 0xff, (minutes * 60) >> 8)],
  inEar: (on) => [OP.SET_COMMON, common(COMMON.IN_EAR, on ? 1 : 0)],
  voiceAwareOn: (on) => [OP.SET_COMMON, common(COMMON.VOICE_AWARE_ON, on ? 1 : 0)],
  voiceAwareLevel: (level) => [OP.SET_COMMON, common(COMMON.VOICE_AWARE_LEVEL, level & 0xff, 0)],
  balance: (on, b) => [OP.SET_BALANCE, [on ? 1 : 0, 100 + Math.max(-BALANCE_RACE, Math.min(BALANCE_RACE, b))]],
  prompts: (mode) => (mode === "off" ? [OP.SET_CONFIG, [MODULE.PROMPTS_ON, 0, 0]] : [OP.SET_COMMON, common(COMMON.PROMPT_LANG, mode === "tone" ? 0xff : 0x00)]),
  volumeLimit: (on) => [OP.SET_LIMIT, [on ? 1 : 0]],
};

/** Requests sent after connecting, in order. [id, payload]. */
export function raceReads(spec) {
  const earbuds = spec.variant === "earbuds";
  const out = [];
  if (earbuds) out.push([OP.PUSH_STATUS, [1]]);
  out.push([OP.GET_CONFIG, [MODULE.NOISE, 0]]);
  if (!earbuds) out.push([OP.GET_CONFIG, [MODULE.AMBIENT_LEVEL, 0]]);
  if (earbuds) out.push([OP.AGENT_SIDE, []], [OP.BATTERY, [0]], [OP.BATTERY, [1]], [OP.CASE_BATTERY, []]);
  else out.push([OP.BATTERY, [0]]);
  out.push([OP.GET_COMMON, common(COMMON.AUTO_OFF)]);
  if (earbuds) out.push([OP.GET_COMMON, common(COMMON.IN_EAR)]);
  else out.push([OP.GET_COMMON, common(COMMON.VOICE_AWARE_ON)], [OP.GET_COMMON, common(COMMON.VOICE_AWARE_LEVEL)],
    [OP.GET_BALANCE, []], [OP.GET_COMMON, common(COMMON.PROMPT_LANG)], [OP.GET_CONFIG, [MODULE.PROMPTS_ON, 0]], [OP.GET_LIMIT, []]);
  return out;
}

/** Airoha filter numbers for noise control: 0 off, 1-4 noise cancelling, 9 and 11 TalkThru, 10 Ambient Aware (Tour Pro 3 and Tune 770NC agree). */
export const raceNoiseFrom = (code) => (code === 0 ? "off" : code >= 1 && code <= 4 ? "anc" : code === 0x0a ? "ambient" : code === 0x09 || code === 0x0b ? "talk" : null);

/**
 * Decode one RACE frame ({ type, id, payload }) into a state patch. `state` carries what the earbuds' two roles need.
 * Config-style replies put a status byte first (common config) or after the module (config get); see commands above.
 */
export function decodeRace(spec, msg, state) {
  const p = msg.payload, patch = {}, caps = { ...(state.caps || {}) };
  const has = (k) => { caps[k] = true; };
  const ok = (i) => p.length > i && p[i] === 0;
  const earbuds = spec.variant === "earbuds";
  switch (msg.id) {
    case OP.GET_CONFIG: {
      if (p.length < 4) break;
      const mod = u16(p, 0);
      if (mod === MODULE.NOISE && ok(2)) { const n = raceNoiseFrom(p[3]); if (n) { patch.noise = n; has("noise"); } }
      else if (mod === MODULE.AMBIENT_LEVEL && ok(2) && p.length >= 5) { patch.ambientLevel = (p[3] | (p[4] << 8)) << 16 >> 16; has("ambientLevel"); }
      else if (mod === MODULE.PROMPTS_ON && ok(2)) { patch._promptsOn = p[3] !== 0; if (!patch._promptsOn) { patch.prompts = "off"; has("prompts"); } else if (state.prompts === "off") patch.prompts = "voice"; }
      else if (mod === 101 && p[3] <= 100 && msg.type !== RACE.RESPONSE) { patch.batteryL = p[3]; has("battery"); } // agent battery push
      break;
    }
    case OP.GET_COMMON:
    case OP.SET_COMMON: {
      // Reply: [status][type lo][type hi][value...]. Pushes (5C): [type lo][type hi][value...].
      const off = msg.type === RACE.NOTIFY ? 0 : 1;
      if (off && !ok(0)) break;
      if (p.length < off + 3) break;
      const type = u16(p, off), v = p.slice(off + 2);
      if (type === COMMON.AUTO_OFF && v.length >= 4) { patch.autoOff = (v[0] | (v[1] << 8)) !== 0; const m = Math.round((v[2] | (v[3] << 8)) / 60); patch.autoOffMinutes = m > 0 ? m : 30; has("autoOff"); }
      else if (type === COMMON.IN_EAR && v.length >= 1) { patch.inEar = v[0] !== 0; has("inEar"); }
      else if (type === COMMON.VOICE_AWARE_ON && v.length >= 1) { patch.voiceAware = v[0] !== 0; has("voiceAware"); }
      else if (type === COMMON.VOICE_AWARE_LEVEL && v.length >= 1) { const l = v[0] | ((v[1] ?? 0) << 8); if (l >= 1 && l <= 3) patch.voiceAwareLevel = l; has("voiceAware"); }
      else if (type === COMMON.PROMPT_LANG && v.length >= 1) { if (state.prompts !== "off") patch.prompts = v[0] === 0xff ? "tone" : "voice"; has("prompts"); }
      break;
    }
    case OP.BATTERY:
      if (p.length >= 3 && p[0] === 0 && p[2] <= 100) {
        if (!earbuds) { patch.batteryL = p[2]; patch.batteryR = null; }
        else {
          // role 0 is the earbud the phone talks to ("agent"), role 1 the other one. The agent's side comes from 0CD4.
          const right = (state._agentRight ?? false) === (p[1] === 0);
          patch[right ? "batteryR" : "batteryL"] = p[2];
        }
        has("battery");
      }
      break;
    case OP.AGENT_SIDE: if (ok(0) && p.length >= 2) patch._agentRight = p[1] === 1; break;
    case OP.CASE_BATTERY: if (p.length >= 2 && p[0] === 0 && p[1] <= 100) patch.batteryCase = p[1]; break;
    case OP.GET_BALANCE:
      if (p.length >= 3 && p[0] === 0) { patch.balanceOn = p[1] !== 0; patch.balance = Math.max(-BALANCE_RACE, Math.min(BALANCE_RACE, p[2] - 100)); has("balance"); }
      break;
    case OP.GET_LIMIT: if (p.length >= 2 && p[0] === 0) { patch.volumeLimit = p[1] !== 0; has("volumeLimit"); } break;
    default: break;
  }
  patch.caps = caps;
  return patch;
}
