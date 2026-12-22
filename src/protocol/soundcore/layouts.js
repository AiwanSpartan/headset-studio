// State-packet layouts and set-packet bodies for soundcore models other than the Liberty 4 NC.
// Offsets, command ids and byte-exact examples are from OpenSCQ30 (GPL-3.0) a3953.rs, a3028.rs, a3027.rs and its
// common packet tests; this is an independent re-implementation. Plain data in, bytes out.
// The A3949 (P20i / R50i) and A3004 (Q20i) layouts follow OpenSCQ30's a3949.rs and a3004 state_update_packet.rs.

import { AMBIENT, AUTO_OFF, CMD, EQ_CUSTOM, EQ_PRESETS, Set as Set3947, eqBody, tenBands, applyDrc, decodeSoundModes, decode as decodeA3947 } from "./commands.js";

const ascii = (b) => String.fromCharCode(...b).replace(/\0/g, "");
const clamp = (v, a, b) => Math.max(a, Math.min(b, v | 0));

function reader(b) {
  let i = 0;
  const take = (n) => { if (i + n > b.length) throw new Error(`state packet too short (${b.length} bytes)`); const s = b.slice(i, i + n); i += n; return s; };
  return { take, u8: () => take(1)[0], left: () => b.length - i };
}

/* ------------------------------------------------------------------ A3953 (Liberty 4) */

// Byte offsets in the A3953 state body (matches decodeA3953's read order; the demo device edits bytes here).
export const A3953_OFF = {
  eqPreset: 32, eqL: 34, eqR: 44, hearStatus: 54, hearEnabled: 55, cycle: 120, modes: 121, wearing: 133,
  caseBat: 136, ldac: 138, dual: 139, autoOff: 140, wearTone: 143, lowBat: 144, ambPrompt: 145,
};

/** Sound modes of A3953: [ambient, manual<<4|auto, trans, automation, wind, sensitivity]. */
export function decodeModes6(b, o = 0) {
  return {
    ambient: AMBIENT[b[o]] || "normal",
    windNoise: !!(b[o + 4] & 1),
    modesRaw: Array.from(b.slice(o, o + 6)),
  };
}

export function decodeA3953(b) {
  const r = reader(b);
  const { take, u8 } = r;
  const host = u8(), twsConnected = u8() === 1;
  const [batL, batR, chgL, chgR] = take(4);
  const fwL = ascii(take(5)), fwR = ascii(take(5));
  const serial = ascii(take(16));
  const lo = u8(), hi = u8();
  const eqL = take(10), eqR = take(10);
  const hearStatus = u8();
  const hearId = {
    enabled: u8() === 1,
    volumeRaw: [take(10), take(10)],
    timeRaw: take(4),
    type: u8(),
    customRaw: [take(10), take(10)],
    musicType: u8(),
  };
  take(1); // the Hear ID block is 48 bytes
  const customLength = u8();
  take(16); // button configuration (read-only here: the app does not write it for this model)
  take(Math.max(0, customLength - 18));
  const cycleRaw = u8();
  const modes = decodeModes6(take(6));
  take(6);
  const wearingDetection = u8() === 1;
  take(2);
  const caseBattery = u8();
  take(1);
  const ldac = u8() === 1;
  const dualConnections = u8() === 1;
  const [aoOn, aoIdx] = take(2);
  take(1);
  const wearingTone = u8() === 1;
  const lowBatteryPrompt = u8() === 1;
  const ambientPrompt = u8() === 1;
  return {
    host, twsConnected, batteryL: batL, batteryR: batR, chargingL: chgL === 1, chargingR: chgR === 1, caseBattery,
    firmwareL: fwL, firmwareR: fwR, serial,
    eqPreset: lo | (hi << 8),
    eqBands: Array.from(eqL.slice(0, 8), (v) => v - 120),
    eqBandsR: eqR[0] === 0xff ? null : Array.from(eqR.slice(0, 8), (v) => v - 120),
    hearId, hearIdInit: hearStatus !== 255 && hearStatus !== 254,
    cycle: { nc: !!(cycleRaw & 1), transparency: !!(cycleRaw & 2), normal: !!(cycleRaw & 4) },
    ...modes, wearingDetection, ldac, dualConnections,
    autoOff: aoOn === 1, autoOffCode: aoIdx, wearingTone, lowBatteryPrompt, ambientPrompt,
  };
}

/** Set sound modes ([06 81], 6 bytes): keep the bytes the app does not expose, change mode and wind noise. */
export function modes6Body(s) {
  const raw = (s.modesRaw && s.modesRaw.length === 6 ? s.modesRaw : [0, 0x30, 0, 0, 0, 0]).slice();
  raw[0] = Math.max(0, AMBIENT.indexOf(s.ambient));
  raw[1] = (clamp(raw[1] >> 4, 1, 6) << 4) | (raw[1] & 0x0f);
  raw[2] = clamp(raw[2], 0, 2);
  raw[4] = s.windNoise ? 1 : 0;
  return raw;
}

/** [03 87] EQ for A3953: the same body as the Liberty 4 NC with the "Hear ID not set up" marker (255, 255) when applicable. */
export function eqBodyA3953(presetId, bands, hearId, hearIdInit) {
  const body = eqBody(presetId, bands, hearId);
  const at = 2 + 2 + 20; // preset, music type, two 10-band curves
  const marker = hearIdInit ? [0, 0] : [255, 255];
  body[at] = marker[0]; body[at + 1] = marker[1];
  return body;
}

/* ------------------------------------------------------------------ A3028 / A3027 (Life Q30, Q35) */

export const A3028_OFF = { battery: 0, eqPreset: 2, eqBands: 4, modes: 35, firmware: 39, serial: 44, extras: 60 };

export function decodeA3028(b, { wearing = false } = {}) {
  const r = reader(b);
  const { take, u8 } = r;
  const level = u8(), charging = u8() === 1;
  const lo = u8(), hi = u8();
  const bands = take(8);
  take(2); // gender, age range
  take(21); // basic Hear ID block
  const [amb, ncMode, trans, custom] = take(4);
  const fw = ascii(take(5));
  const serial = ascii(take(16));
  const out = {
    batteryL: level, chargingL: charging, firmwareL: fw, serial,
    eqPreset: lo | (hi << 8), eqBands: Array.from(bands, (v) => v - 120),
    ambient: AMBIENT[amb] || "normal", ncMode, transparency: trans, ncCustom: custom,
  };
  if (wearing) {
    if (r.left() >= 1) out.wearingDetection = u8() === 1;
    if (r.left() >= 1) out.touchLock = u8() !== 1;
  } else if (r.left() >= 7) {
    take(1);
    out.touchLock = u8() !== 1;
    out.dualConnections = u8() === 1;
    const [on, idx] = take(2);
    out.autoOff = on === 1; out.autoOffCode = idx;
    out.ambientPrompt = u8() === 1;
    out.lowBatteryPrompt = u8() === 1;
  }
  return out;
}

/** Set sound modes ([06 81], 4 bytes): ambient, noise-cancelling mode, transparency mode, custom level. */
export const modes4Body = (s) => [Math.max(0, AMBIENT.indexOf(s.ambient)), clamp(s.ncMode, 0, 3), clamp(s.transparency, 0, 1), clamp(s.ncCustom || 0, 0, 10)];

/** [02 81] EQ: preset id (u16 LE) and 8 bands in tenths of a dB, stored as value + 120. */
export const eqBody8 = (presetId, bands) => [presetId & 0xff, presetId >> 8, ...Array.from({ length: 8 }, (_, i) => clamp(Math.round(bands[i] || 0), -120, 134) + 120)];

/** Preset list for a layout. The older headphone layout ships a slightly different Rock curve. */
export const eqPresetsFor = (layout) => (layout === "a3028"
  ? EQ_PRESETS.map((p) => (p.name === "Rock" ? { ...p, v: [30, 20, -10, -10, 10, 30, 30, 30] } : p))
  : EQ_PRESETS);

/** Auto power off choices: the older headphone layout counts in half hours, the earbuds in 10/20/30/60 minutes. */
export const autoOffFor = (layout) => (layout === "a3028"
  ? [{ code: 0, label: "30 min" }, { code: 1, label: "60 min" }, { code: 2, label: "90 min" }, { code: 3, label: "120 min" }]
  : AUTO_OFF);

/* ------------------------------------------------------------------ A3949 (P20i, R50i): no noise control */

export const A3949_OFF = { battery: 2, eqPreset: 32, eqBands: 34, gaming: 71, touchTone: 72 };

export function decodeA3949(b) {
  const { take, u8 } = reader(b);
  const host = u8(), twsConnected = u8() === 1;
  const [batL, batR, chgL, chgR] = take(4);
  const fwL = ascii(take(5)), fwR = ascii(take(5));
  const serial = ascii(take(16));
  const lo = u8(), hi = u8();
  const bands = take(10);
  take(11);
  take(12); // button configuration (not written for this model)
  take(4);
  const gamingMode = u8() === 1;
  const touchTone = u8() === 1;
  return {
    host, twsConnected, batteryL: batL, batteryR: batR, chargingL: chgL === 1, chargingR: chgR === 1,
    firmwareL: fwL, firmwareR: fwR, serial,
    eqPreset: lo | (hi << 8), eqBands: Array.from(bands.slice(0, 8), (v) => v - 120),
    ambient: "normal", gamingMode, touchTone,
  };
}

/* ------------------------------------------------------------------ A3004 (Q20i) */

export const A3004_OFF = { battery: 0, firmware: 2, serial: 7, eqPreset: 23, eqBands: 25, modes: 35 };

export function decodeA3004(b) {
  const { take, u8 } = reader(b);
  const level = u8(), charging = u8() === 1;
  const fw = ascii(take(5));
  const serial = ascii(take(16));
  const lo = u8(), hi = u8();
  const bands = take(10);
  const [amb, ncMode, trans, custom] = take(4);
  return {
    batteryL: level, chargingL: charging, firmwareL: fw, serial,
    eqPreset: lo | (hi << 8), eqBands: Array.from(bands.slice(0, 8), (v) => v - 120),
    ambient: AMBIENT[amb] || "normal", ncMode, transparency: trans, ncCustom: custom,
  };
}

/** [02 83] EQ of A3949 and A3004: preset id, the 10-band curve, then its DRC pre-compensated copy. */
export function eqBodyDrc(presetId, bands8) {
  const ten = tenBands(presetId, bands8);
  const byte = (t) => clamp(Math.round(t), -120, 134) + 120;
  const drc = applyDrc(ten).map(byte);
  drc[9] = 0;
  return [presetId & 0xff, presetId >> 8, ...ten.map(byte), ...drc];
}

/* ------------------------------------------------------------------ requests per layout */

const req = (cmd, body, label, key) => ({ cmd, body, label, key: key || label });

/** Set requests whose bytes depend on the layout. Everything else (cycle, LDAC, auto power off) is shared. */
export function setters(layout) {
  if (layout === "a3953") {
    return {
      soundModes: (s) => req(CMD.setSoundModes, modes6Body(s), `sound mode ${s.ambient}`, "soundModes"),
      eq: (id, bands, hearId, s) => req(CMD.setEq, eqBodyA3953(id, bands, hearId, s && s.hearIdInit), `eq ${id === EQ_CUSTOM ? "custom" : "preset " + id}`, "eq"),
    };
  }
  if (layout === "a3028") {
    return {
      soundModes: (s) => req(CMD.setSoundModes, modes4Body(s), `sound mode ${s.ambient}`, "soundModes"),
      eq: (id, bands) => req([0x02, 0x81], eqBody8(id, bands), `eq ${id === EQ_CUSTOM ? "custom" : "preset " + id}`, "eq"),
    };
  }
  if (layout === "a3949" || layout === "a3004") {
    return {
      // A3949 has no noise control at all, so nothing is built for it.
      soundModes: (s) => (layout === "a3004" ? req(CMD.setSoundModes, modes4Body(s), `sound mode ${s.ambient}`, "soundModes") : []),
      eq: (id, bands) => req([0x02, 0x83], eqBodyDrc(id, bands), `eq ${id === EQ_CUSTOM ? "custom" : "preset " + id}`, "eq"),
      // Game mode has its own command id on A3949 (01 87, not the Liberty 4 NC's 10 85).
      ...(layout === "a3949" ? { flag: (key, on) => (key === "gamingMode" ? req([0x01, 0x87], [on ? 1 : 0], `${key} ${on ? "on" : "off"}`, "flag." + key) : Set3947.flag(key, on)) } : {}),
    };
  }
  return { soundModes: Set3947.soundModes, eq: (id, bands, hearId) => Set3947.eq(id, bands, hearId) };
}

/* ------------------------------------------------------------------ dispatch */

export function decodeLayout(layout, cmd, body, spec) {
  const k = (cmd[0] << 8) | cmd[1];
  if (layout === "a3947") return decodeA3947(cmd, body);
  if (layout === "a3953") {
    switch (k) {
      case 0x0101: return { name: "state", patch: decodeA3953(body) };
      case 0x017f: if (body.length >= 1) return { name: "LDAC", patch: { ldac: body[0] === 1 } }; break;
      case 0x0601: if (body.length >= 6) return { name: "sound mode", patch: decodeModes6(body) }; break;
    }
    return null;
  }
  if (layout === "a3028") {
    switch (k) {
      case 0x0101: return { name: "state", patch: decodeA3028(body, { wearing: spec && spec.code === "A3027" }) };
      case 0x0601: if (body.length >= 4) return { name: "sound mode", patch: { ambient: AMBIENT[body[0]] || "normal", ncMode: body[1], transparency: body[2], ncCustom: body[3] } }; break;
    }
    return null;
  }
  if (layout === "a3949") return k === 0x0101 ? { name: "state", patch: decodeA3949(body) } : null;
  if (layout === "a3004") {
    switch (k) {
      case 0x0101: return { name: "state", patch: decodeA3004(body) };
      case 0x0601: if (body.length >= 4) return { name: "sound mode", patch: { ambient: AMBIENT[body[0]] || "normal", ncMode: body[1], transparency: body[2], ncCustom: body[3] } }; break;
    }
    return null;
  }
  return null;
}

export { EQ_CUSTOM, EQ_PRESETS, decodeSoundModes };
