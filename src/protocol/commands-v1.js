// The older Sony MDR dialect (init reply of 4 bytes: WH-1000XM2, WH-1000XM3, WF-1000XM3 and friends).
// Same framing as v2 (framing.js); different message layouts. Layouts are this project's own reading of
// Gadgetbridge's Sony protocol (AGPL-3.0, SonyProtocolImplV1; read for facts only, nothing copied) and of
// the open SonyHeadphonesClient (MIT) for the original WH-1000XM3 message names.
// Not confirmed on real hardware by this project.
//
// Deliberately absent: reboot, factory reset, firmware update and every other message that is not a
// plain setting. See SENDABLE_V1 for the full list of what the app may send on this dialect.

import { MT } from "./framing.js";

const C1 = MT.CMD1;
const C2 = MT.CMD2;
const req = (type, payload, label, key) => ({ type, payload, label, key: key || label });

export const V1_EQ_PRESETS = [0x00, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x16, 0x17, 0xa0, 0xa1, 0xa2];
export const V1_CODEC = { 0x00: "Unknown", 0x01: "SBC", 0x02: "AAC", 0x10: "LDAC", 0x20: "aptX", 0x21: "aptX HD" };

export const SURROUND_MODES = [
  { code: 0x00, label: "Off" }, { code: 0x02, label: "Arena" }, { code: 0x04, label: "Club" },
  { code: 0x01, label: "Outdoor stage" }, { code: 0x03, label: "Concert hall" },
];
export const SOUND_POSITIONS = [
  { code: 0x00, label: "Off" }, { code: 0x03, label: "Front" }, { code: 0x01, label: "Front left" },
  { code: 0x02, label: "Front right" }, { code: 0x11, label: "Rear left" }, { code: 0x12, label: "Rear right" },
];
/** What the NC/AMB button does on the WH-1000XM3. */
export const NC_BUTTON_FUNCTIONS = [
  { code: 0x00, label: "Switch ambient sound" }, { code: 0x01, label: "Google Assistant" }, { code: 0x02, label: "Amazon Alexa" },
];
/** Left/right earbud button modes on the v1 dialect. */
export const BUTTON_MODES_V1 = [
  { code: 0x00, label: "Noise control" }, { code: 0x20, label: "Playback" }, { code: 0x10, label: "Volume" }, { code: 0xff, label: "Off" },
];

export const GetV1 = {
  firmware: () => req(C1, [0x04, 0x02], "get firmware"),
  codec: () => req(C1, [0x18, 0x00], "get codec"),
  /** type 0 = one battery, 1 = both buds, 2 = case */
  battery: (type = 0) => req(C1, [0x10, type], `get battery ${type}`, `get battery ${type}`),
  noise: () => req(C1, [0x66, 0x02], "get noise control"),
  eq: () => req(C1, [0x56, 0x01], "get equalizer"),
  surround: () => req(C1, [0x46, 0x01], "get surround"),
  position: () => req(C1, [0x46, 0x02], "get sound position"),
  quality: () => req(C1, [0xe6, 0x01], "get LDAC"),
  dsee: () => req(C1, [0xe6, 0x02], "get DSEE"),
  ncButton: () => req(C1, [0xd6, 0xd1], "get NC/AMB button function"),
  touch: () => req(C1, [0xd6, 0xd2], "get touch sensor"),
  pauseOff: () => req(C1, [0xf6, 0x03], "get pause when taken off"),
  autoOff: () => req(C1, [0xf6, 0x04], "get auto power off"),
  buttons: () => req(C1, [0xf6, 0x06], "get earbud buttons"),
  voiceGuide: () => req(C2, [0x46, 0x01, 0x01], "get voice guidance"),
};

const clampEq = (v) => Math.max(-10, Math.min(10, Math.round(v)));

export const SetV1 = {
  /** mode "anc" | "ambient" | "off" | "wind"; wind: the model has wind noise reduction. level 0..20. */
  noise: ({ mode, level, voice, wind = false }) => {
    const on = mode === "off" ? 0x00 : 0x11;
    const b3 = wind ? 0x02 : 0x00;
    const b4 = wind ? (mode === "anc" ? 2 : mode === "wind" ? 1 : 0) : mode === "anc" ? 1 : 0;
    const amb = mode === "off" || mode === "ambient" ? Math.max(0, Math.min(20, level | 0)) : 0;
    return req(C1, [0x68, 0x02, on, b3, b4, 0x01, voice ? 0x01 : 0x00, amb], `noise ${mode} lvl ${level}`, "noise");
  },
  eqPreset: (code) => req(C1, [0x58, 0x01, code, 0x00], `eq preset 0x${code.toString(16)}`, "eq"),
  /** Clear Bass plus five bands, each -10..+10 (sent +10). Preset byte 0xff as the open clients send it. */
  eqBands: (bass, bands) => req(C1, [0x58, 0x01, 0xff, 0x06, clampEq(bass ?? 0) + 10, ...bands.slice(0, 5).map((b) => clampEq(b) + 10)], `eq bands bass=${bass} [${bands.join(",")}]`, "eq"),
  surround: (code) => req(C1, [0x48, 0x01, code], `surround 0x${code.toString(16)}`, "surround"),
  position: (code) => req(C1, [0x48, 0x02, code], `sound position 0x${code.toString(16)}`, "position"),
  /** DSEE: audio upsampling. */
  dsee: (on) => req(C1, [0xe8, 0x02, 0x00, on ? 0x01 : 0x00], `DSEE ${on ? "on" : "off"}`, "dsee"),
  /** preferQuality: true = LDAC where the source supports it. */
  quality: (preferQuality) => req(C1, [0xe8, 0x01, 0x00, preferQuality ? 0x00 : 0x01], `connection ${preferQuality ? "sound quality" : "stable"}`, "quality"),
  ncButton: (code) => req(C1, [0xd8, 0xd1, 0x02, code], `NC/AMB button function 0x${code.toString(16)}`, "ncButton"),
  touch: (on) => req(C1, [0xd8, 0xd2, 0x01, on ? 0x01 : 0x00], `touch sensor ${on}`, "touchPanel"),
  pauseOff: (on) => req(C1, [0xf8, 0x03, 0x00, on ? 0x01 : 0x00], `pause when taken off ${on}`, "pauseOff"),
  autoOff: (code) => req(C1, [0xf8, 0x04, 0x01, code[0], code[1]], `auto power off ${code[0].toString(16)}`, "autoOff"),
  buttons: (left, right) => req(C1, [0xf8, 0x06, 0x02, left, right], `earbud buttons 0x${left.toString(16)}/0x${right.toString(16)}`, "buttons"),
  voiceGuide: (on) => req(C2, [0x48, 0x01, 0x01, on ? 0x01 : 0x00], `voice guidance ${on}`, "voiceGuide"),
  powerOff: () => req(C1, [0x22, 0x00, 0x01], "power off", "powerOff"),
};

/** The v1 requests for a model: only what its capability list has. */
export function queriesV1(spec) {
  const has = (c) => spec.caps.includes(c);
  const q = [GetV1.firmware, GetV1.codec];
  if (spec.battery === "single") q.push(() => GetV1.battery(0));
  else { q.push(() => GetV1.battery(1)); if (spec.case) q.push(() => GetV1.battery(2)); }
  if (has("noise")) q.push(GetV1.noise);
  if (has("eqFull") || has("eqSimple")) q.push(GetV1.eq);
  if (has("surround")) q.push(GetV1.surround);
  if (has("position")) q.push(GetV1.position);
  if (has("dsee")) q.push(GetV1.dsee);
  if (has("quality")) q.push(GetV1.quality);
  if (has("ncButton")) q.push(GetV1.ncButton);
  if (has("touch")) q.push(GetV1.touch);
  if (has("pauseOff")) q.push(GetV1.pauseOff);
  if (has("autoOff")) q.push(GetV1.autoOff);
  if (has("buttons")) q.push(GetV1.buttons);
  if (has("voiceGuide")) q.push(GetV1.voiceGuide);
  return q;
}

/** What the app may send on this dialect (checked by the test; the Session sends only requests built above). */
export const SENDABLE_V1 = [0x00, 0x04, 0x10, 0x18, 0x22, 0x46, 0x48, 0x56, 0x58, 0x66, 0x68, 0xd6, 0xd8, 0xe6, 0xe8, 0xf6, 0xf8];

const bool01 = (b) => (b === 0 ? false : b === 1 ? true : null);

const AUTO_OFF_V1 = [
  { key: "off", code: [0x11, 0x00] }, { key: "5m", code: [0x00, 0x00] }, { key: "30m", code: [0x01, 0x01] },
  { key: "1h", code: [0x02, 0x02] }, { key: "3h", code: [0x03, 0x03] }, { key: "takenOff", code: [0x10, 0x00] },
];
export const autoOffCodeV1 = (key) => (AUTO_OFF_V1.find((a) => a.key === key) || AUTO_OFF_V1[0]).code;

/** Decode one v1 payload into { name, patch } or null. */
export function decodeV1(type, p, ctx = {}) {
  const op = p[0];
  if (type === C2) {
    if ((op === 0x47 || op === 0x49) && p.length === 4 && (p[3] === 0 || p[3] === 1)) return { name: "voice guidance", patch: { voiceGuide: p[3] === 1 } };
    return null;
  }
  if (type !== C1) return null;
  switch (op) {
    case 0x11: case 0x13: { // battery: 11 type level charging [level charging]
      if (p.length < 4) return null;
      if (p[1] === 0x00) return { name: "battery", patch: { battery: p[2], charging: p[3] === 1 } };
      if (p[1] === 0x02) return { name: "battery (case)", patch: { batteryCase: p[2], chargingCase: p[3] === 1 } };
      if (p[1] === 0x01 && p.length >= 6) {
        const L = p[2] || null, R = p[4] || null;
        const lows = [L, R].filter((v) => v != null);
        return { name: "battery (earbuds)", patch: { batteryL: L, batteryR: R, chargingL: p[3] === 1, chargingR: p[5] === 1,
          ...(lows.length ? { battery: Math.min(...lows) } : {}), charging: p[3] === 1 || p[5] === 1 } };
      }
      return null;
    }
    case 0x19: case 0x1b:
      if (p.length === 3 && p[1] === 0x00) return { name: "codec", patch: { codec: V1_CODEC[p[2]] || `0x${p[2].toString(16)}` } };
      return null;
    case 0x47: case 0x49:
      if (p.length !== 3) return null;
      if (p[1] === 0x01) return { name: "surround", patch: { surround: p[2] } };
      if (p[1] === 0x02) return { name: "sound position", patch: { soundPosition: p[2] } };
      return null;
    case 0x57: case 0x59: { // equalizer: 57 01 preset ?? bass b1..b5 (10 bytes)
      if (p.length !== 10) return null;
      return { name: "equalizer", patch: { eqPreset: p[2], eqBass: p[4] - 10, eqBands: Array.from(p.slice(5, 10), (v) => v - 10) } };
    }
    case 0x67: case 0x69: { // noise control: 67 02 on|off | 00 NC-only, 02 wind | ambient/NC/wind | ? | voice | level
      if (p.length !== 8 || p[1] !== 0x02) return null;
      let mode = null;
      if (p[2] === 0x00) mode = "off";
      else if (p[2] === 0x01) {
        if (p[3] === 0x00) mode = p[4] === 0x00 ? "ambient" : p[4] === 0x01 ? "anc" : null;
        else if (p[3] === 0x02) mode = p[4] === 0x00 ? "ambient" : p[4] === 0x01 ? "wind" : p[4] === 0x02 ? "anc" : null;
      }
      const voice = bool01(p[6]);
      if (!mode || voice === null || p[7] > 20) return null;
      return { name: "noise control", patch: { noiseMode: mode, focusVoice: voice, ambientLevel: p[7], noiseWind: p[3] === 0x02 } };
    }
    case 0xd7: case 0xd9: {
      if (p.length !== 4) return null;
      if (p[1] === 0xd1) return { name: "NC/AMB button function", patch: { ncButtonFn: p[3] } };
      if (p[1] === 0xd2) { const v = bool01(p[3]); return v === null ? null : { name: "touch sensor", patch: { touchPanel: v } }; }
      return null;
    }
    case 0xe7: case 0xe9: { // e7 01 00 x = LDAC (0 = on), e7 02 00 x = DSEE
      if (p.length !== 4) return null;
      const v = bool01(p[3]);
      if (v === null) return null;
      if (p[1] === 0x01) return { name: "connection quality", patch: { preferQuality: !v } };
      if (p[1] === 0x02) return { name: "DSEE", patch: { dsee: v } };
      return null;
    }
    case 0xf7: case 0xf9: {
      if (p[1] === 0x03 && p.length === 4) { const v = bool01(p[3]); return v === null ? null : { name: "pause when taken off", patch: { pauseOff: v } }; }
      if (p[1] === 0x04 && p.length === 5) {
        const m = AUTO_OFF_V1.find((a) => a.code[0] === p[3] && a.code[1] === p[4]);
        return m ? { name: "auto power off", patch: { autoOff: m.key } } : null;
      }
      if (p[1] === 0x06 && p.length === 5) return { name: "earbud buttons", patch: { buttonL: p[3], buttonR: p[4] } };
      return null;
    }
  }
  return null;
}
