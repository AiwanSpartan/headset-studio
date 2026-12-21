// Payload builders and decoders for Sony "protocol v2" headphones (WH-1000XM5 / WH-1000XM6 generation).
// Byte layouts follow Gadgetbridge's SonyProtocolImplV2 (AGPL, used here as a protocol reference only).
// Gadgetbridge marks XM6 support as experimental: items flagged `verified: false` below are best guesses
// that the in-app log helps confirm.

import { MT } from "./framing.js";
import { decodeV1 } from "./commands-v1.js";

const C1 = MT.CMD1;
const C2 = MT.CMD2;
const req = (type, payload, label, key) => ({ type, payload, label, key: key || label });

/* ------------------------------------------------------------------ enums */

export const EQ_PRESETS = [
  { code: 0x00, name: "Off" },
  { code: 0x10, name: "Bright" },
  { code: 0x11, name: "Excited" },
  { code: 0x12, name: "Mellow" },
  { code: 0x13, name: "Relaxed" },
  { code: 0x14, name: "Vocal" },
  { code: 0x15, name: "Treble Boost" },
  { code: 0x16, name: "Bass Boost" },
  { code: 0x17, name: "Speech" },
  // WH-1000XM6 presets (it reports its own list through the EQ capability query).
  { code: 0x30, name: "Heavy" },
  { code: 0x31, name: "Clear" },
  { code: 0x32, name: "Hard" },
  { code: 0x33, name: "Soft" },
  { code: 0x20, name: "Gaming" },
  { code: 0xa0, name: "Manual" },
  { code: 0xa1, name: "Custom 1" },
  { code: 0xa2, name: "Custom 2" },
  { code: 0xa3, name: "Custom 3" },
];
export const EQ_MANUAL = 0xa0;
/** What a WH-1000XM6 reports; used for the preview before a headset is connected. */
export const XM6_EQ_PRESETS = [0x00, 0x30, 0x31, 0x32, 0x33, 0x20, 0xa0, 0xa1, 0xa2];
export const XM6_AUTO_OFF = [0x10, 0x11];
/** Older sets have no preset list query; these are the ones they share. */
export const LEGACY_EQ_PRESETS = [0x00, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x16, 0x17, 0xa0, 0xa1, 0xa2, 0xa3];
/** The presets to show: the headset's own list when it reported one. */
export function eqPresetsFor(ids) {
  return (ids && ids.length ? ids : LEGACY_EQ_PRESETS).map((code) => EQ_PRESETS.find((p) => p.code === code) || { code, name: `Preset ${code.toString(16)}` });
}
/** Band value offset for a step count (XM6: 13 steps = -6..+6, older sets: 21 steps = -10..+10). */
export const eqRangeOf = (step) => Math.max(1, ((step || 21) - 1) >> 1);

export const AUTO_OFF = [
  { key: "off", label: "Never", code: [0x11, 0x00] },
  { key: "takenOff", label: "When taken off", code: [0x10, 0x00] },
  { key: "5m", label: "After 5 min", code: [0x00, 0x00] },
  { key: "15m", label: "After 15 min", code: [0x04, 0x04] },
  { key: "30m", label: "After 30 min", code: [0x01, 0x01] },
  { key: "1h", label: "After 1 hour", code: [0x02, 0x02] },
  { key: "3h", label: "After 3 hours", code: [0x03, 0x03] },
];

/**
 * "General setting" slots D1-D4 mean different things per model; the headset names them through a
 * capability query. XM5-era sets: D1 multipoint, D2 touch panel, D3 capture voice. The XM6 reports
 * D1 SIDETONE_SETTING, D2 MULTIPOINT_SETTING, D3 TOUCH_PANEL_SETTING.
 */
export const GS_SLOTS = [0xd1, 0xd2, 0xd3];
export const LEGACY_GS = { 0xd1: "multipoint", 0xd2: "touchPanel", 0xd3: "captureVoice" };
const GS_NAMES = { MULTIPOINT_SETTING: "multipoint", TOUCH_PANEL_SETTING: "touchPanel", SIDETONE_SETTING: "captureVoice", CAPTURE_VOICE_SETTING: "captureVoice" };
const gsMapOf = (gsMap) => (gsMap && Object.keys(gsMap).length ? gsMap : LEGACY_GS);
/** The slot that holds a setting ("multipoint" | "touchPanel" | "captureVoice"), or null if the headset has none. */
export function gsSlotFor(key, gsMap) {
  const e = Object.entries(gsMapOf(gsMap)).find(([, k]) => k === key);
  return e ? +e[0] : null;
}

export const NC_BUTTON_MODES = [
  { code: 0x02, label: "NC ↔ Ambient" },
  { code: 0x01, label: "NC → Ambient → Off" },
  { code: 0x03, label: "NC ↔ Off" },
  { code: 0x04, label: "Ambient ↔ Off" },
];

export const QUICK_ACCESS = [
  { code: 0x00, label: "Off" },
  { code: 0x01, label: "Spotify Tap" },
];

export const VOICE_ASSISTANT = [
  { code: 0x30, label: "Phone's assistant" },
  { code: 0x31, label: "Google Assistant" },
  { code: 0x32, label: "Amazon Alexa" },
  { code: 0xff, label: "Don't use" },
];

/** What a left or right earbud button can do. "Ambient sound control" is 0x00 on most models and 0x35 on some. */
export const BUTTON_MODES = [
  { code: 0x00, label: "Noise control" },
  { code: 0x20, label: "Playback" },
  { code: 0x10, label: "Volume" },
  { code: 0xff, label: "Off" },
];
const asBtn = (b) => (b === 0x35 ? 0x00 : b);

export const S2C_SENSITIVITY = [
  { code: 0x00, label: "Auto" },
  { code: 0x01, label: "High" },
  { code: 0x02, label: "Low" },
];
export const S2C_TIMEOUT = [
  { code: 0x00, label: "Short (5s)" },
  { code: 0x01, label: "Standard (15s)" },
  { code: 0x02, label: "Long (30s)" },
  { code: 0x03, label: "Don't end automatically" },
];

export const CODECS = { 0x00: "Unknown", 0x01: "SBC", 0x02: "AAC", 0x10: "LDAC", 0x20: "aptX", 0x21: "aptX HD" };

/* ------------------------------------------------------------------ requests */

export const Get = {
  init: () => req(C1, [0x00, 0x00], "init"),
  firmware: () => req(C1, [0x04, 0x02], "get firmware"),
  codec: () => req(C1, [0x12, 0x02], "get codec"),
  battery: () => req(C1, [0x22, 0x00], "get battery"),
  /** Earbuds: each bud ("dual" = type 0x09, "dual2" = type 0x01) and the case (type 0x0a). */
  batteryBuds: (kind) => req(C1, [0x22, kind === "dual2" ? 0x01 : 0x09], "get battery (earbuds)", "get battery buds"),
  batteryCase: () => req(C1, [0x22, 0x0a], "get battery (case)", "get battery case"),
  // The XM6 answers type 0x19 (NC/ASM with auto-ambient); XM5-era sets answer 0x15. Ask both.
  noise: () => req(C1, [0x66, 0x15], "get noise control"),
  noiseNa: () => req(C1, [0x66, 0x19], "get noise control (0x19)"),
  noise17: () => req(C1, [0x66, 0x17], "get noise control (0x17)"),
  noise22: () => req(C1, [0x66, 0x22], "get noise control (0x22)"),
  /** Left / right earbud button modes. */
  buttons: () => req(C1, [0xf6, 0x03], "get earbud buttons"),
  eq: () => req(C1, [0x56, 0x00], "get equalizer"),
  // Which presets, how many bands and how many steps per band the headset supports.
  eqCapability: () => req(C1, [0x50, 0x00], "get equalizer capability"),
  // Which auto power off choices exist (the XM6 only has "when taken off" and "never").
  autoOffCapability: () => req(C1, [0x20, 0x05], "get auto power off options"),
  dsee: () => req(C1, [0xe6, 0x01], "get DSEE"),
  quality: () => req(C1, [0xe6, 0x02], "get connection quality"),
  autoOff: () => req(C1, [0x26, 0x05], "get auto power off"),
  pauseOff: () => req(C1, [0xf6, 0x01], "get pause when taken off"),
  /** Name of a general-setting slot (D1-D3). */
  gsCapability: (slot) => req(C1, [0xd0, slot], `get setting slot ${slot.toString(16)} name`),
  /** Value of a general-setting slot; decoded through the slot names the headset reported. */
  gs: (slot) => req(C1, [0xd6, slot], `get setting slot ${slot.toString(16)}`),
  s2c: () => req(C1, [0xf6, 0x0c], "get speak-to-chat"),
  s2cConfig: () => req(C1, [0xfa, 0x0c], "get speak-to-chat config"),
  ncButton: () => req(C1, [0xfa, 0x03], "get NC/AMB button"),
  quickAccess: () => req(C1, [0xf6, 0x0d], "get quick access"),
  assistant: () => req(C1, [0xf6, 0x04], "get voice assistant"),
  voiceGuide: () => req(C2, [0x46, 0x01], "get voice guidance"),
  voiceGuideVolume: () => req(C2, [0x46, 0x20], "get voice guidance volume"),
};

/** Everything asked for right after the init handshake, in order. */
export const INITIAL_QUERIES = [
  Get.firmware, Get.codec, Get.battery, Get.eqCapability, Get.autoOffCapability, Get.noiseNa, Get.noise, Get.eq, Get.dsee, Get.quality,
  ...GS_SLOTS.map((slot) => () => Get.gsCapability(slot)), Get.autoOff, Get.pauseOff,
  ...GS_SLOTS.map((slot) => () => Get.gs(slot)),
  Get.s2c, Get.s2cConfig, Get.ncButton, Get.quickAccess, Get.assistant,
  Get.voiceGuide, Get.voiceGuideVolume,
];

/**
 * The v2 requests for a model with a capability spec (src/protocol/sony-models.js): only what the model has.
 * The caller handles models without a spec through INITIAL_QUERIES.
 */
export function queriesV2(spec) {
  const has = (c) => spec.caps.includes(c);
  const q = [Get.firmware, Get.codec];
  if (spec.battery === "single") q.push(Get.battery);
  else { q.push(() => Get.batteryBuds(spec.battery)); if (spec.case) q.push(Get.batteryCase); }
  if (has("eqFull") || has("eqSimple")) q.push(Get.eqCapability, Get.eq);
  if (has("autoOff")) q.push(Get.autoOffCapability, Get.autoOff);
  if (has("noise")) {
    const v = spec.ncVariant;
    q.push(v === 0x17 ? Get.noise17 : v === 0x19 ? Get.noiseNa : Get.noise);
    if (has("nonc")) q.push(Get.noise22);
  }
  if (has("dsee")) q.push(Get.dsee);
  if (has("quality")) q.push(Get.quality);
  if (has("touch") || has("multipoint") || has("captureVoice")) q.push(...GS_SLOTS.map((slot) => () => Get.gsCapability(slot)), ...GS_SLOTS.map((slot) => () => Get.gs(slot)));
  if (has("pauseOff")) q.push(Get.pauseOff);
  if (has("s2c")) q.push(Get.s2c, Get.s2cConfig);
  if (has("ncButton")) q.push(Get.ncButton);
  if (has("buttons")) q.push(Get.buttons);
  if (has("quick")) q.push(Get.quickAccess);
  if (has("assistant")) q.push(Get.assistant);
  if (has("voiceGuide")) q.push(Get.voiceGuide, Get.voiceGuideVolume);
  return q;
}

const onOff = (on) => (on ? 0x00 : 0x01); // most v2 toggles are inverted: 0 = enabled

export const Set = {
  /** mode: "anc" | "ambient" | "off"; level 0..20; variant/wind mirror what the headset reported. */
  noise: ({ mode, level, voice, variant = 0x15, wind = false, autoAmbient = false, sensitivity = 0 }) => {
    if (variant === 0x19) {
      // 68 19 | status | effect on/off | 0 NC / 1 ambient | voice | level | auto ambient | sensitivity
      const p = [0x68, 0x19, 0x01, mode === "off" ? 0x00 : 0x01, mode === "ambient" ? 0x01 : 0x00, voice ? 0x01 : 0x00,
        Math.max(0, Math.min(20, level | 0)), autoAmbient ? 0x01 : 0x00, sensitivity & 0xff];
      return req(C1, p, `noise ${mode} lvl ${level}${voice ? " voice" : ""}${autoAmbient ? " auto" : ""}`, "noise");
    }
    const p = [0x68, variant, 0x01, mode === "off" ? 0x00 : 0x01, mode === "ambient" ? 0x01 : 0x00];
    // 0x17 with a wind byte: 0x02 = normal, 0x03 = wind noise reduction (decoded the same way below).
    if (wind) p.push(mode === "wind" ? 0x03 : 0x02);
    p.push(voice ? 0x01 : 0x00, Math.max(0, Math.min(20, level | 0)));
    return req(C1, p, `noise ${mode} lvl ${level}${voice ? " voice" : ""}`, "noise");
  },
  eqPreset: (code) => req(C1, [0x58, 0x00, code, 0x00], `eq preset 0x${code.toString(16)}`, "eq"),
  /**
   * Values in -range..range, where range comes from the step count (XM6: 13 steps, so -6..+6).
   * XM5-style sets send Clear Bass first (count 6); the XM6 sends 10 plain bands.
   */
  eqBands: (bass, bands, preset = EQ_MANUAL, step = 21) => {
    const r = eqRangeOf(step);
    const vals = bass === null || bass === undefined ? bands : [bass, ...bands];
    return req(C1, [0x58, 0x00, preset, vals.length, ...vals.map((b) => clampEq(b, r) + r)],
      `eq bands${bass === null || bass === undefined ? "" : " bass=" + bass} [${bands.join(",")}]`, "eq");
  },
  dsee: (on) => req(C1, [0xe8, 0x01, on ? 0x01 : 0x00], `DSEE ${on ? "on" : "off"}`, "dsee"),
  /** preferQuality: true = "Prioritize sound quality" (LDAC), false = "Prioritize stable connection". */
  quality: (preferQuality) => req(C1, [0xe8, 0x02, preferQuality ? 0x00 : 0x01], `priority ${preferQuality ? "sound quality" : "stable connection"}`, "quality"),
  autoOff: (key) => {
    const m = AUTO_OFF.find((a) => a.key === key) || AUTO_OFF[0];
    return req(C1, [0x28, 0x05, ...m.code], `auto power off ${m.label}`, "autoOff");
  },
  pauseOff: (on) => req(C1, [0xf8, 0x01, onOff(on)], `pause when taken off ${on}`, "pauseOff"),
  /** slot: from gsSlotFor(key, state.gsMap); the defaults are the XM5-era slots. */
  touchPanel: (on, slot = 0xd2) => req(C1, [0xd8, slot, 0x00, onOff(on)], `touch panel ${on}`, "touchPanel"),
  captureVoice: (on, slot = 0xd3) => req(C1, [0xd8, slot, 0x00, onOff(on)], `hear own voice in calls ${on}`, "captureVoice"),
  /** Multipoint is a two-step write on v2: set the flag, then the "apply" system-control command. */
  multipoint: (on, slot = 0xd1) => [
    req(C1, [0xd8, slot, 0x00, onOff(on)], `multipoint ${on}`, "multipoint"),
    req(C1, [0x98, 0x00, 0x06, 0x01], "multipoint apply", "multipointApply"),
  ],
  s2c: (on) => req(C1, [0xf8, 0x0c, onOff(on), 0x01], `speak-to-chat ${on}`, "s2c"),
  s2cConfig: (sens, timeout) => req(C1, [0xfc, 0x0c, sens, timeout], `speak-to-chat cfg ${sens}/${timeout}`, "s2cConfig"),
  ncButton: (mode, b3 = 0x35) => req(C1, [0xfc, 0x03, 0x01, b3, 0x01, 0x00, mode], `NC/AMB button 0x${mode.toString(16)}`, "ncButton"),
  quickAccess: (dbl, tri) => req(C1, [0xf8, 0x0d, 0x02, dbl, tri], `quick access ${dbl}/${tri}`, "quickAccess"),
  assistant: (code) => req(C1, [0xf8, 0x04, code], `voice assistant 0x${code.toString(16)}`, "assistant"),
  voiceGuide: (on) => req(C2, [0x48, 0x01, onOff(on)], `voice guidance ${on}`, "voiceGuide"),
  voiceGuideVolume: (v) => req(C2, [0x48, 0x20, (Math.max(-2, Math.min(2, v)) & 0xff), 0x00], `voice guidance volume ${v}`, "voiceGuideVolume"),
  /** Earbud button modes (left, right): see BUTTON_MODES. The "ambient sound control" code differs on some models (0x35). */
  buttons: (left, right) => req(C1, [0xf8, 0x03, 0x02, left, right], `earbud buttons 0x${left.toString(16)}/0x${right.toString(16)}`, "buttons"),
  powerOff: () => req(C1, [0x24, 0x03, 0x01], "power off", "powerOff"),
};

function clampEq(v, r = 10) { return Math.max(-r, Math.min(r, Math.round(v))); }

/* ------------------------------------------------------------------ decoders */

const bool01 = (b) => (b === 0 ? false : b === 1 ? true : null);
const s8 = (b) => (b > 127 ? b - 256 : b);

/**
 * Decode one payload into a partial state patch. Returns { name, patch } or null if unknown.
 */
export function decode(type, p, ctx = {}) {
  if (!p || !p.length) return null;
  const op = p[0];
  // The older MDR dialect (4-byte init reply) has its own message layouts; init and firmware are shared.
  if (ctx.protocol === "v1" && !(type === C1 && (op === 0x01 || op === 0x05))) return decodeV1(type, p, ctx);

  if (type === C2) {
    if ((op === 0x47 || op === 0x49) && p.length >= 3) {
      if (p[1] === 0x01) { const v = bool01(p[2]); if (v !== null) return { name: "voice guidance", patch: { voiceGuide: !v } }; }
      if (p[1] === 0x20) return { name: "voice guidance volume", patch: { voiceGuideVolume: s8(p[2]) } };
    }
    return null;
  }
  if (type !== C1) return null;

  switch (op) {
    case 0x01: // init reply
      return { name: "init", patch: { protocol: p.length === 8 ? "v2" : p.length === 4 ? "v1" : `unknown(${p.length})`, initInfo: Array.from(p) } };

    case 0x05: { // firmware: 05 02 len ascii...
      if (p[1] !== 0x02 || p.length < 4) return null;
      const s = String.fromCharCode(...p.slice(3, 3 + p[2]));
      return { name: "firmware", patch: { firmware: s } };
    }

    case 0x13: case 0x15: // codec: 13 02 code
      if (p.length === 3 && p[1] === 0x02) return { name: "codec", patch: { codec: CODECS[p[2]] || `0x${p[2].toString(16)}` } };
      return null;

    case 0x23: case 0x25: { // battery: 23 00 level charging | 23 01 or 09 L c R c (each bud) | 23 0a level charging (case)
      if (p.length >= 4 && p[1] === 0x00) return { name: "battery", patch: { battery: p[2], charging: p[3] === 1 } };
      if (p.length >= 6 && (p[1] === 0x01 || p[1] === 0x09)) {
        const L = p[2] || null, R = p[4] || null;
        const lows = [L, R].filter((v) => v != null);
        return { name: "battery (earbuds)", patch: { batteryL: L, batteryR: R, chargingL: p[3] === 1, chargingR: p[5] === 1,
          ...(lows.length ? { battery: Math.min(...lows) } : {}), charging: p[3] === 1 || p[5] === 1 } };
      }
      if (p.length >= 4 && p[1] === 0x0a) return { name: "battery (case)", patch: { batteryCase: p[2], chargingCase: p[3] === 1 } };
      return null;
    }

    case 0x51: { // EQ capability: 51 type bands steps count [id nameLen name...]...
      if (p.length < 5) return null;
      const ids = [];
      for (let i = 5, k = 0; k < p[4] && i < p.length; k++) { ids.push(p[i]); i += 2 + (p[i + 1] || 0); }
      return { name: "equalizer capability", patch: { eqStep: p[3], eqPresetIds: ids } };
    }

    case 0x21: // auto power off options: 21 05 count element...
      if (p[1] === 0x05 && p.length >= 3) return { name: "auto power off options", patch: { autoOffOptions: Array.from(p.slice(3, 3 + p[2])) } };
      return null;

    case 0x27: case 0x29: // auto power off: 27 05 a b
      if (p.length === 4 && p[1] === 0x05) {
        const m = AUTO_OFF.find((a) => a.code[0] === p[2] && a.code[1] === p[3]);
        if (m) return { name: "auto power off", patch: { autoOff: m.key } };
      }
      if (p.length === 3 && p[1] === 0x01) { const v = bool01(p[2]); if (v !== null) return { name: "pause when taken off", patch: { pauseOff: !v } }; }
      return null;

    case 0x57: case 0x59: { // equalizer: 57 00 preset count values...
      if (p.length < 5) return null;
      const n = p[3];
      // No capability reply + the XM5-era 6-value layout means the old 21-step scale.
      const r = n === 6 && !ctx.eqPresetIds ? 10 : eqRangeOf(ctx.eqStep);
      const vals = Array.from(p.slice(4, 4 + n), (v) => v - r);
      if (vals.length < 2) return { name: "equalizer", patch: { eqPreset: p[2] } };
      // 6 values = Clear Bass + 5 bands (XM5 era); otherwise every value is a band (XM6: 10 bands).
      if (vals.length === 6) return { name: "equalizer", patch: { eqPreset: p[2], eqBass: vals[0], eqBands: vals.slice(1) } };
      return { name: "equalizer", patch: { eqPreset: p[2], eqBass: null, eqBands: vals } };
    }

    case 0x67: case 0x69: // ambient sound control
      return decodeNoise(p);

    case 0xd1: { // general setting slot name: d1 slot type format len NAME len SUMMARY
      if (p.length < 5) return null;
      const name = String.fromCharCode(...p.slice(5, 5 + p[4]));
      const key = GS_NAMES[name] || null;
      const gsMap = { ...(ctx.gsMap || {}), [p[1]]: key };
      return { name: `setting slot ${p[1].toString(16)} = ${name}`, patch: { gsMap } };
    }

    case 0xd7: case 0xd9: { // general setting value: d7 slot 00 val (0 = on)
      if (p.length !== 4) return null;
      const key = gsMapOf(ctx.gsMap)[p[1]];
      if (!key) return { name: `setting slot ${p[1].toString(16)}`, patch: {} };
      return { name: key, patch: { [key]: p[3] === 0x00 } };
    }

    case 0xe7: case 0xe9: { // e7 01 x = DSEE, e7 02 x = connection quality
      if (p.length !== 3) return null;
      const v = bool01(p[2]);
      if (v === null) return null;
      if (p[1] === 0x01) return { name: "DSEE", patch: { dsee: v } };
      if (p[1] === 0x02) return { name: "connection quality", patch: { preferQuality: !v } };
      return null;
    }

    case 0xf7: case 0xf9: { // general settings
      if (p[1] === 0x01 && p.length === 3) { const v = bool01(p[2]); if (v !== null) return { name: "pause when taken off", patch: { pauseOff: !v } }; }
      if (p[1] === 0x04 && p.length === 3) return { name: "voice assistant", patch: { assistant: p[2] } };
      if (p[1] === 0x0c && p.length === 4) { const v = bool01(p[2]); if (v !== null) return { name: "speak-to-chat", patch: { s2c: !v } }; }
      if (p[1] === 0x0d && p.length === 5) return { name: "quick access", patch: { quickDouble: p[3], quickTriple: p[4] } };
      if (p[1] === 0x03 && p.length === 5) return { name: "earbud buttons", patch: { buttonL: asBtn(p[3]), buttonR: asBtn(p[4]) } };
      return null;
    }

    case 0xfb: case 0xfd: // speak-to-chat config or NC/AMB button mode
      if (p.length === 4 && p[1] === 0x0c) return { name: "speak-to-chat config", patch: { s2cSensitivity: p[2], s2cTimeout: p[3] } };
      if (p.length === 7 && p[1] === 0x03) return { name: "NC/AMB button", patch: { ncButton: p[6], ncButtonByte: p[3] } };
      return null;
  }
  return null;
}

function decodeNoise(p) {
  if (p[1] === 0x19 && p.length >= 9) {
    // 67 19 | status | effect | 0 NC / 1 ambient | voice | level | auto ambient | sensitivity
    const mode = p[3] === 0x00 ? "off" : p[4] === 0x01 ? "ambient" : "anc";
    return { name: "noise control", patch: { noiseMode: mode, focusVoice: p[5] === 0x01, ambientLevel: Math.min(20, p[6]),
      autoAmbient: p[7] === 0x01, ambientSensitivity: p[8], noiseVariant: 0x19, noiseWind: false } };
  }
  if (p.length < 6 || p.length > 8) return null;
  const variant = p[1];
  if (variant !== 0x15 && variant !== 0x17 && variant !== 0x22) return null;
  const wind = variant === 0x17 && p.length > 7;
  let mode = null;
  if (p[3] === 0x00) mode = "off";
  else if (p[3] === 0x01) {
    if (variant === 0x22) mode = "ambient";
    else if (wind && (p[5] === 0x03 || p[5] === 0x05)) mode = "wind";
    else mode = p[4] === 0x01 ? "ambient" : "anc";
  }
  if (!mode) return null;
  const voice = bool01(p[p.length - 2]);
  const level = p[p.length - 1];
  if (voice === null || level > 20) return null;
  return { name: "noise control", patch: { noiseMode: mode, ambientLevel: level, focusVoice: voice, noiseVariant: variant, noiseWind: wind } };
}
