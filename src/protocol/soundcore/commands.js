// Commands and the state packet for the soundcore Liberty 4 NC (A3947).
// Offsets, command ids and the EQ "DRC" step are ported from OpenSCQ30's a3947 module and its
// known-good packet tests. Everything here is plain data in / bytes out so it can be unit-tested.

export const CMD = {
  state: [0x01, 0x01],
  batteryLevel: [0x01, 0x03],
  batteryCharging: [0x01, 0x04],
  ldac: [0x01, 0x7f],
  setLdac: [0x01, 0xff],
  soundModesUpdate: [0x06, 0x01],
  setSoundModes: [0x06, 0x81],
  setCycle: [0x06, 0x82],
  setEq: [0x03, 0x87],
  setButton: [0x04, 0x81],
  setAutoOff: [0x01, 0x86],
  setVolumeLimit: [0x20, 0x82],
  setVolumeRefresh: [0x20, 0x81],
  touchTone: [0x01, 0x83],
  autoPlayPause: [0x01, 0x81],
  wearingTone: [0x01, 0x8c],
  touchLock: [0x04, 0x86],
  surround: [0x02, 0x86],
  gamingMode: [0x10, 0x85],
  soundLeak: [0x10, 0x86],
  lowBatteryPrompt: [0x10, 0x82],
};

/* ------------------------------------------------------------------ enums */

export const AMBIENT = ["nc", "transparency", "normal"]; // byte 0, 1, 2
export const NC_MODES = [
  { code: 0, key: "manual", label: "Manual" },
  { code: 1, key: "adaptive", label: "Adaptive" },
  { code: 2, key: "transport", label: "Transport" },
];
export const TRANSPORT = [
  { code: 0, label: "Plane" }, { code: 1, label: "Train" }, { code: 2, label: "Bus" }, { code: 3, label: "Car" },
];
export const TRANSPARENCY = [
  { code: 0, label: "Fully transparent" },
  { code: 1, label: "Vocal mode" },
];

export const BAND_HZ = [100, 200, 400, 800, 1600, 3200, 6400, 12800];
export const EQ_CUSTOM = 0xfefe;
// Values in tenths of a dB for the 8 visible bands (OpenSCQ30 "type 2" table).
export const EQ_PRESETS = [
  { id: 0, name: "Soundcore Signature", v: [0, 0, 0, 0, 0, 0, 0, 0] },
  { id: 1, name: "Acoustic", v: [40, 10, 20, 20, 40, 40, 40, 20] },
  { id: 2, name: "Bass Booster", v: [40, 30, 10, 0, 0, 0, 0, 0] },
  { id: 3, name: "Bass Reducer", v: [-40, -30, -10, 0, 0, 0, 0, 0] },
  { id: 4, name: "Classical", v: [30, 30, -20, -20, 0, 20, 30, 40] },
  { id: 5, name: "Podcast", v: [-30, 20, 40, 40, 30, 20, 0, -20] },
  { id: 6, name: "Dance", v: [20, -30, -10, 10, 20, 20, 10, -30] },
  { id: 7, name: "Deep", v: [20, 10, 30, 30, 20, -20, -40, -50] },
  { id: 8, name: "Electronic", v: [30, 20, -20, 20, 10, 20, 30, 30] },
  { id: 9, name: "Flat", v: [-20, -20, -10, 0, 0, 0, -20, -20] },
  { id: 10, name: "Hip-Hop", v: [20, 30, -10, -10, 20, -10, 20, 30] },
  { id: 11, name: "Jazz", v: [20, 20, -20, -20, 0, 20, 30, 40] },
  { id: 12, name: "Latin", v: [0, 0, -20, -20, -20, 0, 30, 50] },
  { id: 13, name: "Lounge", v: [-10, 20, 40, 30, 0, -20, 20, 10] },
  { id: 14, name: "Piano", v: [0, 30, 30, 20, 40, 50, 30, 40] },
  { id: 15, name: "Pop", v: [-10, 10, 30, 30, 10, -10, -20, -30] },
  { id: 16, name: "R&B", v: [60, 20, -20, -20, 20, 30, 30, 40] },
  { id: 17, name: "Rock", v: [30, 20, -10, -10, 10, 30, 40, 50] },
  { id: 18, name: "Small Speakers", v: [40, 30, 10, 0, -20, -30, -40, -40] },
  { id: 19, name: "Spoken Word", v: [-30, -20, 10, 20, 20, 10, 0, -30] },
  { id: 20, name: "Treble Booster", v: [-20, -20, -20, -10, 10, 20, 20, 40] },
  { id: 21, name: "Treble Reducer", v: [0, 0, 0, -20, -30, -40, -40, -60] },
];

export const BUTTON_ACTIONS = [
  { code: 6, label: "Play / pause" },
  { code: 3, label: "Next track" },
  { code: 2, label: "Previous track" },
  { code: 0, label: "Volume up" },
  { code: 1, label: "Volume down" },
  { code: 4, label: "Noise control" },
  { code: 5, label: "Voice assistant" },
  { code: 0xf, label: "Nothing" },
];
// Order of the 8 button slots in the state packet, and the id each gesture uses in the set command.
export const BUTTONS = [
  { gesture: "single", side: 0 }, { gesture: "single", side: 1 },
  { gesture: "double", side: 0 }, { gesture: "double", side: 1 },
  { gesture: "long", side: 0 }, { gesture: "long", side: 1 },
  { gesture: "triple", side: 0 }, { gesture: "triple", side: 1 },
];
export const GESTURE_ID = { single: 2, double: 0, long: 1, triple: 5 };
export const GESTURE_LABEL = { single: "Single tap", double: "Double tap", triple: "Triple tap", long: "Press & hold" };

export const AUTO_OFF = [
  { code: 0, label: "10 min" }, { code: 1, label: "20 min" }, { code: 2, label: "30 min" }, { code: 3, label: "60 min" },
];
export const VOLUME_REFRESH = [
  { code: 0, label: "Real time" }, { code: 1, label: "Every 10 s" }, { code: 2, label: "Every minute" },
];

/** Simple on/off settings: state key -> set command. */
export const FLAGS = {
  touchTone: CMD.touchTone,
  autoPlayPause: CMD.autoPlayPause,
  wearingTone: CMD.wearingTone,
  touchLock: CMD.touchLock,
  surround: CMD.surround,
  gamingMode: CMD.gamingMode,
  soundLeak: CMD.soundLeak,
  lowBatteryPrompt: CMD.lowBatteryPrompt,
  ldac: CMD.setLdac,
};

/* ------------------------------------------------------------------ requests */

const req = (cmd, body, label, key) => ({ cmd, body, label, key: key || label });

export const Get = {
  state: () => req(CMD.state, [], "get state", "get state"),
  ldac: () => req(CMD.ldac, [], "get LDAC", "get ldac"),
};

export function soundModeBytes(s) {
  return [
    Math.max(0, AMBIENT.indexOf(s.ambient)),
    ((clamp(s.ncManual, 0, 5) << 4) | clamp(s.ncAdaptive, 0, 5)) & 0xff,
    s.transparency | 0,
    s.ncMode | 0,
    (s.windNoise ? 1 : 0) | (s.windDetected ? 2 : 0),
    s.envDetection ? 1 : 0,
    s.transport | 0,
  ];
}

const clamp = (v, a, b) => Math.max(a, Math.min(b, v | 0));
const tenthsToByte = (t) => clamp(Math.round(t), -120, 134) + 120;

export const Set = {
  soundModes: (s) => req(CMD.setSoundModes, soundModeBytes(s), `sound mode ${s.ambient}`, "soundModes"),
  flag: (key, on) => req(FLAGS[key], [on ? 1 : 0], `${key} ${on ? "on" : "off"}`, "flag." + key),
  cycle: (c) => req(CMD.setCycle, [(c.nc ? 1 : 0) | (c.transparency ? 2 : 0) | (c.normal ? 4 : 0)], "mode cycle", "cycle"),
  /** slot: index into BUTTONS; raw: the current action byte (high nibble = action when one bud is used alone). */
  button: (slot, action, raw) => {
    const b = BUTTONS[slot];
    const byte = (raw & 0xf0) | (action & 0x0f);
    return req(CMD.setButton, [b.side, GESTURE_ID[b.gesture], byte], `${b.side ? "right" : "left"} ${b.gesture} -> ${action}`, "button" + slot);
  },
  autoOff: (on, code) => req(CMD.setAutoOff, [on ? 1 : 0, code | 0], `auto power off ${on ? code : "off"}`, "autoOff"),
  volumeLimit: (on, db) => req(CMD.setVolumeLimit, [on ? 1 : 0, clamp(db, 75, 100)], `volume limit ${on ? db + " dB" : "off"}`, "volumeLimit"),
  volumeRefresh: (code) => req(CMD.setVolumeRefresh, [code | 0], `volume reading ${code}`, "volumeRefresh"),
  /** eq: { presetId, bands: 8 values in tenths of dB }, hearId: raw object from the state packet. */
  eq: (presetId, bands, hearId) => req(CMD.setEq, eqBody(presetId, bands, hearId), `eq ${presetId === EQ_CUSTOM ? "custom" : "preset " + presetId}`, "eq"),
};

/** Full 10-band list in tenths: 8 visible bands, a fixed 0 and the "unused" -12 dB slot presets carry. */
export function tenBands(presetId, bands8) {
  const ten = [...bands8.slice(0, 8)];
  while (ten.length < 8) ten.push(0);
  return presetId === EQ_CUSTOM ? [...ten, 0, 0] : [...ten, 0, -120];
}

export function eqBody(presetId, bands8, hearId) {
  const h = hearId || DEFAULT_HEAR_ID;
  const ten = tenBands(presetId, bands8);
  const vol = ten.map(tenthsToByte);
  const active = h.enabled ? (h.type === 1 ? h.customRaw : h.volumeRaw) : [vol, vol];
  const drcBytes = (rawBytes) => {
    const tenths = Array.from(rawBytes, (b) => b - 120);
    const out = applyDrc(tenths).map(tenthsToByte);
    out[9] = 0;
    return out;
  };
  return [
    presetId & 0xff, presetId >> 8,
    h.musicType, 0,
    ...vol, ...vol,
    0, 0,
    h.enabled ? 1 : 0,
    ...h.volumeRaw[0], ...h.volumeRaw[1],
    ...h.timeRaw,
    h.type,
    ...h.customRaw[0], ...h.customRaw[1],
    ...drcBytes(active[0]), ...drcBytes(active[1][0] === 0xff ? active[0] : active[1]),
    0,
  ];
}

const S = 0.85, L = 0.95;
const DRC = [
  [1.26, -0.71 * S, 0.177, -0.0494, 0.0345, -0.0197, 0.0075, -0.00217],
  [-0.71 * S, 1.73 * L, 0, 0.204, -0.068, 0.045, -0.0235, 0.0075],
  [0.177, -0.81 * S, 1.73 * L, -0.81 * S, 0.208, -0.07, 0.045, -0.0197],
  [-0.0494, 0.204, 0, 1.73 * L, -0.82 * S, 0.208, -0.068, 0.0345],
  [0.0345, -0.068, 0.208, -0.82 * S, 1.73 * L, 0, 0.204, -0.0494],
  [-0.0197, 0.045, -0.07, 0.208, -0.81 * S, 1.73 * L, -0.81 * S, 0.177],
  [0.0075, -0.0235, 0.045, -0.068, 0.204, 0, 1.83 * L, -0.71 * S],
  [-0.00217, 0.0075, -0.0197, 0.0345, -0.0494, 0.177, -0.71 * S, 1.5],
];
const roundAway = (x) => Math.sign(x) * Math.round(Math.abs(x));

/** The earbuds expect a pre-compensated copy of the curve; this mirrors OpenSCQ30's apply_drc. */
export function applyDrc(tenths) {
  const a = tenths.map((v) => v / 10);
  const lows = a[2] * 0.81 * S;
  const highs = a[5] * 0.81 * S;
  const out = DRC.map((co, bi) => {
    let acc = 0;
    for (let i = 0; i < 8; i++) {
      if ((bi === 1 || bi === 3) && i === 2) acc -= lows;
      else if ((bi === 4 || bi === 6) && i === 5) acc -= highs;
      else acc += a[i] * co[i];
    }
    return roundAway((acc / 10) * 10);
  });
  return [...out, 0, -120].slice(0, 10).map((v) => clamp(v, -120, 134));
}

/* ------------------------------------------------------------------ decoding */

const ascii = (b) => String.fromCharCode(...b).replace(/\0/g, "");
const DEFAULT_HEAR_ID = {
  enabled: false, musicType: 0, type: 0,
  volumeRaw: [Array(10).fill(120), Array(10).fill(120)],
  customRaw: [Array(10).fill(120), Array(10).fill(120)],
  timeRaw: [0, 0, 0, 0],
};

export function decodeSoundModes(b, o = 0) {
  return {
    ambient: AMBIENT[b[o]] || "normal",
    ncManual: b[o + 1] >> 4,
    ncAdaptive: b[o + 1] & 0x0f,
    transparency: b[o + 2],
    ncMode: b[o + 3],
    windNoise: !!(b[o + 4] & 1),
    windDetected: !!(b[o + 4] & 2),
    envDetection: b[o + 5] === 1,
    transport: b[o + 6],
  };
}

/** Parse the 01 01 state packet body. Returns a flat state patch. Throws if the packet is too short. */
export function decodeState(b) {
  let i = 0;
  const take = (n) => { if (i + n > b.length) throw new Error(`state packet too short (${b.length} bytes)`); const s = b.slice(i, i + n); i += n; return s; };
  const u8 = () => take(1)[0];

  const host = u8(), twsConnected = u8() === 1;
  const [batL, batR, chgL, chgR] = take(4);
  const fwL = ascii(take(5)), fwR = ascii(take(5));
  const serial = ascii(take(16));
  take(5);
  const presetLo = u8(), presetHi = u8();
  const eqPreset = presetLo | (presetHi << 8);
  const eqL = take(10), eqR = take(10);
  take(1);
  const hearId = {
    enabled: u8() === 1,
    volumeRaw: [take(10), take(10)],
    timeRaw: take(4),
    type: u8(),
    customRaw: [take(10), take(10)],
    musicType: u8(),
  };
  take(1);
  take(1);
  const buttonsRaw = [];
  for (let k = 0; k < 8; k++) { const en = u8(); const act = u8(); buttonsRaw.push({ en, act }); }
  const cycleRaw = u8();
  const modes = decodeSoundModes(take(7));
  take(6);
  const caseBattery = u8();
  take(1);
  const soundLeak = u8() === 1;
  take(1);
  const gamingMode = u8() === 1;
  const touchTone = u8() === 1;
  take(2);
  const dualConnections = u8() === 1;
  const surround = u8() === 1;
  const [vlOn, vlDb, vlRate] = take(3);
  const autoPlayPause = u8() === 1;
  const wearingTone = u8() === 1;
  const [aoOn, aoIdx] = take(2);
  const touchLock = u8() === 1;
  const lowBatteryPrompt = u8() === 1;

  return {
    host, twsConnected,
    batteryL: batL, batteryR: batR, chargingL: chgL === 1, chargingR: chgR === 1, caseBattery,
    firmwareL: fwL, firmwareR: fwR, serial,
    eqPreset,
    eqBands: Array.from(eqL.slice(0, 8), (v) => v - 120),
    eqBandsR: eqR[0] === 0xff ? null : Array.from(eqR.slice(0, 8), (v) => v - 120),
    hearId,
    buttons: buttonsRaw.map((x) => x.act & 0x0f),
    buttonsRaw: buttonsRaw.map((x) => x.act),
    cycle: { nc: !!(cycleRaw & 1), transparency: !!(cycleRaw & 2), normal: !!(cycleRaw & 4) },
    ...modes,
    soundLeak, gamingMode, touchTone, dualConnections, surround,
    volumeLimit: vlOn === 1, volumeLimitDb: vlDb, volumeRefresh: vlRate,
    autoPlayPause, wearingTone,
    autoOff: aoOn === 1, autoOffCode: aoIdx,
    touchLock, lowBatteryPrompt,
  };
}

/** Decode any inbound packet into { name, patch } (patch may be empty for plain acknowledgements). */
export function decode(cmd, body) {
  const k = (cmd[0] << 8) | cmd[1];
  switch (k) {
    case 0x0101: return { name: "state", patch: decodeState(body) };
    case 0x0103: if (body.length >= 2) return { name: "battery", patch: { batteryL: body[0], batteryR: body[1] } }; break;
    case 0x0104: if (body.length >= 2) return { name: "charging", patch: { chargingL: body[0] === 1, chargingR: body[1] === 1 } }; break;
    case 0x017f: if (body.length >= 1) return { name: "LDAC", patch: { ldac: body[0] === 1 } }; break;
    case 0x0601: if (body.length >= 7) return { name: "sound mode", patch: decodeSoundModes(body) }; break;
  }
  return null;
}
