// Samsung Galaxy Buds messages: per-model feature table, builders for every setting this app changes, and
// decoders for what the earbuds send. Everything here follows GalaxyBudsClient (GPL-3.0,
// https://github.com/timschneeb/GalaxyBudsClient): Message/SppMessageEnums.cs (ids),
// Message/Encoder/*, Message/Decoder/ExtendedStatusUpdateDecoder.cs and Model/Specifications/*.
//
// Deliberately NOT here: firmware update (FOTA), factory reset, reboot / power off, "Find my earbuds"
// (it plays a loud beep), debug/hidden-mode, log and core-dump messages.

export const UUID = {
  legacy: "00001102-0000-1000-8000-00805f9b34fd", // Galaxy Buds (2019)
  standard: "00001101-0000-1000-8000-00805f9b34fb", // Buds+, Buds Live, Buds Pro (plain Serial Port Profile)
  modern: "2e73a4ad-332d-41fc-90e2-16bef06523f2", // Buds2 and later
};

// Message ids (decimal in GalaxyBudsClient's MsgIds enum).
export const MSG = {
  ACK: 66,
  RESP: 81,
  STATUS_UPDATED: 96,
  EXTENDED_STATUS_UPDATED: 97,
  SET_ANC_WITH_ONE_EARBUD: 111,
  NOISE_CONTROLS_UPDATE: 119,
  NOISE_CONTROLS: 120,
  SET_TOUCH_AND_HOLD_NOISE_CONTROLS: 121,
  SET_DETECT_CONVERSATIONS: 122,
  SET_DETECT_CONVERSATIONS_DURATION: 123,
  SET_AMBIENT_MODE: 128,
  AMBIENT_MODE_UPDATED: 129,
  CUSTOMIZE_AMBIENT_SOUND: 130,
  NOISE_REDUCTION_LEVEL: 131,
  AMBIENT_VOLUME: 132,
  ADJUST_SOUND_SYNC: 133, // on the original Galaxy Buds this id is "ambient voice focus"
  EQUALIZER: 134,
  MANAGER_INFO: 136,
  CUSTOM_EQUALIZE_SEND: 137,
  SET_SIDETONE: 139,
  SET_HEARING_ENHANCEMENTS: 143, // stereo balance
  LOCK_TOUCHPAD: 144,
  TOUCH_UPDATED: 145,
  SET_TOUCHPAD_OPTION: 146,
  OUTSIDE_DOUBLE_TAP: 149,
  EXTRA_HIGH_AMBIENT: 150,
  SET_NOISE_REDUCTION: 152, // Buds Live ANC on/off
  NOISE_REDUCTION_MODE_UPDATE: 155,
  SET_SEAMLESS_CONNECTION: 175,
  EXTRA_CLEAR_SOUND_CALL: 72,
};

/* ------------------------------------------------------------------ models */

// Generation numbers follow GalaxyBudsClient's Models enum; the decoder's field layout depends on them.
export const GEN = { buds: 1, plus: 2, live: 3, pro: 4, buds2: 5, buds2pro: 6, fe: 7, core: 8, buds3: 9, buds3pro: 10, buds3fe: 11, buds4: 12, buds4pro: 13 };
/** Buds FE, Buds Core and Buds3 FE: GalaxyBudsClient decodes all three with the Buds FE tail. */
export const isFeTail = (g) => g === GEN.fe || g === GEN.core || g === GEN.buds3fe;

const VOICE = { key: "voice", label: "Voice assistant" };
const VOLUME = { key: "volume", label: "Volume", sub: "Left turns it down, right turns it up" };
const TOUCH_ACTIONS = {
  // Galaxy Buds (2019) touch map: voice 0, quick ambient 1, volume 2, ambient 3
  buds: [{ ...VOICE, code: 0 }, { key: "quickAmbient", label: "Quick ambient sound", code: 1 }, { ...VOLUME, code: 2 }, { key: "ambient", label: "Ambient sound", code: 3 }],
  plus: [{ ...VOICE, code: 1 }, { key: "ambient", label: "Ambient sound", code: 2 }, { ...VOLUME, code: 3 }],
  live: [{ ...VOICE, code: 1 }, { key: "anc", label: "Noise cancelling on / off", code: 2 }, { ...VOLUME, code: 3 }],
  standard: [{ ...VOICE, code: 1 }, { key: "noise", label: "Switch noise control", code: 2 }, { ...VOLUME, code: 3 }],
};

// features: name -> minimum extended-status revision (0 = every revision). Missing = not supported.
// Copied from each model's IDeviceSpec rules, merged with where the matching setting appears in the app.
const SPEC = (o) => ({ legacy: false, touchActions: TOUCH_ACTIONS.standard, ...o });
export const SPECS = {
  galaxybuds: SPEC({
    id: "galaxybuds", name: "Galaxy Buds", gen: GEN.buds, legacy: true, uuids: [UUID.legacy, UUID.standard], touchActions: TOUCH_ACTIONS.buds,
    maxAmbient: 4,
    features: { touchLock: 0, ambient: 0, voiceFocus: 0, ambientVolume: 0, seamless: 3, eq: 0 },
  }),
  galaxybudsplus: SPEC({
    id: "galaxybudsplus", name: "Galaxy Buds+", gen: GEN.plus, uuids: [UUID.standard, UUID.modern], touchActions: TOUCH_ACTIONS.plus,
    maxAmbient: 2,
    features: { touchLock: 0, ambient: 0, ambientVolume: 0, sidetone: 8, extraLoud: 9, seamless: 11, gameMode: 0, doubleTapVolume: 0, eq: 0 },
  }),
  galaxybudslive: SPEC({
    id: "galaxybudslive", name: "Galaxy Buds Live", gen: GEN.live, uuids: [UUID.standard, UUID.modern], touchActions: TOUCH_ACTIONS.live,
    maxAmbient: 0,
    features: { touchLock: 0, anc: 0, seamless: 3, stereoBalance: 7, gameMode: 0, eq: 0 },
  }),
  galaxybudspro: SPEC({
    id: "galaxybudspro", name: "Galaxy Buds Pro", gen: GEN.pro, uuids: [UUID.standard, UUID.modern],
    maxAmbient: 3,
    features: { touchLock: 0, noiseControl: 0, ancLevels: 0, detectConv: 0, seamless: 0, stereoBalance: 5, doubleTapVolume: 7, ambientVolume: 0,
      ambientCustom: 8, sidetone: 8, ancOneBud: 8, cycle: 0, cycleDual: 8, eq: 0 },
  }),
  galaxybuds2: SPEC({
    id: "galaxybuds2", name: "Galaxy Buds2", gen: GEN.buds2, uuids: [UUID.modern, UUID.standard],
    maxAmbient: 2,
    features: { touchLock: 0, noiseControl: 0, seamless: 0, stereoBalance: 0, gameMode: 0, doubleTapVolume: 5, ambientVolume: 0, advTouch: 4, advTouchCalls: 7,
      ancOneBud: 3, ambientCustom: 5, sidetone: 6, cycle: 0, cycleDual: 5, eq: 0 },
  }),
  galaxybuds2pro: SPEC({
    id: "galaxybuds2pro", name: "Galaxy Buds2 Pro", gen: GEN.buds2pro, uuids: [UUID.modern, UUID.standard],
    maxAmbient: 2,
    features: { touchLock: 0, noiseControl: 0, detectConv: 0, seamless: 0, stereoBalance: 0, gameMode: 0, doubleTapVolume: 0, advTouch: 0, advTouchCalls: 1,
      ancOneBud: 0, ambientCustom: 0, sidetone: 1, extraLoud: 13, extraClearCall: 13, cycle: 0, cycleDual: 0, eq: 0 },
  }),
  galaxybudsfe: SPEC({
    id: "galaxybudsfe", name: "Galaxy Buds FE", gen: GEN.fe, uuids: [UUID.modern, UUID.standard],
    maxAmbient: 2,
    features: { touchLock: 0, noiseControl: 0, ancLevels: 0, seamless: 0, stereoBalance: 0, doubleTapVolume: 0, advTouch: 0, advTouchCalls: 0, ancOneBud: 0,
      ambientCustom: 0, sidetone: 0, cycle: 0, cycleDual: 0, eq: 0 },
  }),
  // Buds3 and Buds3 Pro: the touch-and-hold noise-cycle format is not confirmed (GalaxyBudsClient's encoder and decoder disagree), so
  // it is left out. Adaptive noise control is only exposed for the Buds4 generation upstream, so it is not offered here either.
  galaxybuds3: SPEC({
    id: "galaxybuds3", name: "Galaxy Buds3", gen: GEN.buds3, uuids: [UUID.modern, UUID.standard],
    maxAmbient: 2,
    features: { touchLock: 0, noiseControl: 0, seamless: 0, stereoBalance: 0, gameMode: 0, doubleTapVolume: 0, ambientVolume: 0, advTouch: 0, advTouchCalls: 0,
      ancOneBud: 0, ambientCustom: 0, sidetone: 0, customEq: 0, eq: 0 },
  }),
  galaxybuds3pro: SPEC({
    id: "galaxybuds3pro", name: "Galaxy Buds3 Pro", gen: GEN.buds3pro, uuids: [UUID.modern, UUID.standard],
    maxAmbient: 2,
    features: { touchLock: 0, noiseControl: 0, detectConv: 0, seamless: 0, stereoBalance: 0, gameMode: 0, doubleTapVolume: 0, advTouch: 0, advTouchCalls: 0,
      ancOneBud: 0, ambientCustom: 0, sidetone: 0, extraLoud: 0, customEq: 0, eq: 0 },
  }),
  // Buds Core, Buds3 FE, Buds4 and Buds4 Pro follow GalaxyBudsClient's BudsCore / Buds3Fe / Buds4 / Buds4Pro DeviceSpec and its
  // ExtendedStatusUpdateDecoder (it marks the Core and Buds3 FE tails as borrowed from the Buds FE). Left out on purpose: the
  // touch-and-hold noise cycle (format not confirmed for these) and, on the Buds4 pair, every touch setting (their message
  // uses a different bit layout), adaptive noise control and the noise-cancelling level slider.
  galaxybudscore: SPEC({
    id: "galaxybudscore", name: "Galaxy Buds Core", gen: GEN.core, uuids: [UUID.modern, UUID.standard],
    maxAmbient: 2,
    features: { touchLock: 0, noiseControl: 0, ancLevels: 0, seamless: 0, stereoBalance: 0, gameMode: 0, doubleTapVolume: 0, advTouch: 0, advTouchCalls: 0,
      ancOneBud: 0, ambientCustom: 0, sidetone: 0, eq: 0 },
  }),
  galaxybuds3fe: SPEC({
    id: "galaxybuds3fe", name: "Galaxy Buds3 FE", gen: GEN.buds3fe, uuids: [UUID.modern, UUID.standard],
    maxAmbient: 2,
    features: { touchLock: 0, noiseControl: 0, ancLevels: 0, seamless: 0, stereoBalance: 0, gameMode: 0, doubleTapVolume: 0, advTouch: 0, advTouchCalls: 0,
      ancOneBud: 0, ambientCustom: 0, sidetone: 0, customEq: 0, eq: 0 },
  }),
  galaxybuds4: SPEC({
    id: "galaxybuds4", name: "Galaxy Buds4", gen: GEN.buds4, uuids: [UUID.modern, UUID.standard],
    maxAmbient: 2,
    features: { noiseControl: 0, seamless: 0, stereoBalance: 0, gameMode: 0, ancOneBud: 0, sidetone: 0, ambientVolume: 0, customEq: 0, eq: 0 },
  }),
  galaxybuds4pro: SPEC({
    id: "galaxybuds4pro", name: "Galaxy Buds4 Pro", gen: GEN.buds4pro, uuids: [UUID.modern, UUID.standard],
    maxAmbient: 4,
    features: { noiseControl: 0, detectConv: 0, stereoBalance: 0, gameMode: 0, ancOneBud: 0, ambientCustom: 0, ambientVolume: 0, sidetone: 0, customEq: 0, eq: 0 },
  }),
  // Any other Galaxy Buds: only the first, model-independent part of the status message is read and nothing is changed.
  "samsung-generic": SPEC({
    id: "samsung-generic", name: "Galaxy Buds", gen: 0, uuids: [UUID.modern, UUID.standard, UUID.legacy], maxAmbient: 0, features: {}, generic: true,
  }),
};
export const specOf = (modelId) => SPECS[modelId] || SPECS["samsung-generic"];

/** Does this model have the feature (at this status revision)? Unknown revision counts as "yes" for revision-gated features. */
export function supports(spec, feature, revision = null) {
  const min = spec.features[feature];
  if (min === undefined) return false;
  return revision == null || revision >= min;
}

/** Highest ambient level: the Buds+ and Buds2 Pro get one more step with "extra loud" on. */
export const ambientMax = (spec, state) => spec.maxAmbient + (supports(spec, "extraLoud") && state.extraLoud ? 1 : 0);
/** Highest value for each side of the left/right ambient sliders. */
export const ambientSideMax = (spec, state) => (spec.id === "galaxybudspro" || state.extraLoud ? 4 : 2);

export const EQ_PRESETS = [
  { id: 0, name: "Bass boost" },
  { id: 1, name: "Soft" },
  { id: 2, name: "Dynamic" },
  { id: 3, name: "Clear" },
  { id: 4, name: "Treble boost" },
];
/** Preset id used for the Buds3-generation 9-band custom curve (sent as 7: index 6 + 1). */
export const EQ_CUSTOM = 5;
export const CUSTOM_BAND_HZ = [63, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
export const DETECT_SECS = [5, 10, 15];
export const AMBIENT_TONES = ["Softer", "Soft", "Balanced", "Clear", "Clearer"];

/** Touch-and-hold noise control cycles: which two modes the gesture switches between. */
export const CYCLES = [
  { id: "ancOff", label: "Noise cancelling and off", bytes: [1, 0, 1] },
  { id: "ambOff", label: "Ambient sound and off", bytes: [0, 1, 1] },
  { id: "ancAmb", label: "Noise cancelling and ambient sound", bytes: [1, 1, 0] },
];

export const NOISE_CODE = { off: 0, anc: 1, ambient: 2 };
const NOISE_FROM_CODE = ["off", "anc", "ambient", "adaptive"];
const PLACEMENT = ["disconnected", "wearing", "out", "case", "closedCase"];

/* ------------------------------------------------------------------ builders */

const req = (id, payload, label, key = label) => ({ id, payload: Array.from(payload, (v) => v & 0xff), label, key });
const b = (v) => (v ? 1 : 0);

const touchGestureBytes = (spec, s) => [
  b(!s.touchLock), b(s.gestureSingle), b(s.gestureDouble), b(s.gestureTriple), b(s.gestureHold),
  ...(supports(spec, "advTouchCalls") ? [b(s.gestureDoubleCall), b(s.gestureHoldCall)] : []),
];

export const Set = {
  /** Sent after every status message, like the Galaxy Wearable app: client type 1, "Samsung phone", Android SDK 34. */
  managerInfo: () => req(MSG.MANAGER_INFO, [1, 1, 34], "manager info"),
  noise(spec, mode) {
    if (supports(spec, "noiseControl")) return req(MSG.NOISE_CONTROLS, [NOISE_CODE[mode] ?? 0], "noise control", "noise");
    if (supports(spec, "anc")) return req(MSG.SET_NOISE_REDUCTION, [b(mode === "anc")], "noise cancelling", "noise");
    return req(MSG.SET_AMBIENT_MODE, [b(mode === "ambient")], "ambient sound", "noise");
  },
  ambientVolume: (v) => req(MSG.AMBIENT_VOLUME, [v], "ambient level"),
  voiceFocus: (on) => req(MSG.ADJUST_SOUND_SYNC, [b(on)], "voice focus"), // legacy Galaxy Buds only
  extraLoud: (on) => req(MSG.EXTRA_HIGH_AMBIENT, [b(on)], "extra loud ambient"),
  ambientCustom: (s) => req(MSG.CUSTOMIZE_AMBIENT_SOUND, [b(s.ambientCustom), s.ambientL, s.ambientR, s.ambientTone], "custom ambient"),
  ancLevel: (high) => req(MSG.NOISE_REDUCTION_LEVEL, [b(high)], "noise cancelling level"),
  ancOneBud: (on) => req(MSG.SET_ANC_WITH_ONE_EARBUD, [b(on)], "one earbud noise control"),
  detectConv: (on) => req(MSG.SET_DETECT_CONVERSATIONS, [b(on)], "voice detect"),
  detectSecs: (i) => req(MSG.SET_DETECT_CONVERSATIONS_DURATION, [i], "voice detect time"),
  /** Equalizer on/off + preset (0..4). The original Galaxy Buds take [enabled, preset + 5]; later models one byte: 0 = off, preset + 1. */
  eq(spec, on, preset) {
    if (spec.legacy) return req(MSG.EQUALIZER, [b(on), preset + 5], "equalizer");
    return req(MSG.EQUALIZER, [on ? preset + 1 : 0], "equalizer");
  },
  /** Custom 9-band curve (-10..+10), then select it. Returns two requests. */
  customEq: (bands) => [
    req(MSG.CUSTOM_EQUALIZE_SEND, [bands.length, ...bands.map((v) => Math.max(-10, Math.min(10, Math.round(v))))], "custom equalizer"),
    req(MSG.EQUALIZER, [EQ_CUSTOM + 2], "equalizer"),
  ],
  /** Touch lock and (on Buds2 and later) which gestures are on. */
  touch(spec, s) {
    if (supports(spec, "advTouch")) return req(MSG.LOCK_TOUCHPAD, touchGestureBytes(spec, s), "touch", "touch");
    return req(MSG.LOCK_TOUCHPAD, [b(s.touchLock)], "touch lock", "touch");
  },
  touchAction(spec, left, right) {
    const code = (key) => (spec.touchActions.find((a) => a.key === key) || spec.touchActions[0]).code;
    return req(MSG.SET_TOUCHPAD_OPTION, [code(left), code(right)], "touch and hold");
  },
  /** Touch-and-hold noise cycle. Left bytes first on models with a separate left setting. */
  cycle(spec, left, right, dual) {
    const bytes = (id) => (CYCLES.find((c) => c.id === id) || CYCLES[0]).bytes;
    return req(MSG.SET_TOUCH_AND_HOLD_NOISE_CONTROLS, dual ? [...bytes(left), ...bytes(right)] : bytes(right), "noise cycle");
  },
  seamless: (on) => req(MSG.SET_SEAMLESS_CONNECTION, [b(!on)], "seamless connection"), // inverted on the wire
  gameMode: (on) => req(MSG.ADJUST_SOUND_SYNC, [b(on)], "game mode"),
  sidetone: (on) => req(MSG.SET_SIDETONE, [b(on)], "hear my voice"),
  doubleTapVolume: (on) => req(MSG.OUTSIDE_DOUBLE_TAP, [b(on)], "double tap volume"),
  extraClearCall: (on) => req(MSG.EXTRA_CLEAR_SOUND_CALL, [b(on)], "clear call sound"),
  balance: (v) => req(MSG.SET_HEARING_ENHANCEMENTS, [v], "balance"),
};

/* ------------------------------------------------------------------ decoders */

const bit = (v, n) => (v & (1 << n)) !== 0;
const hi = (v) => (v >> 4) & 0x0f;
const lo = (v) => v & 0x0f;

function touchKey(spec, nibble) {
  const a = spec.touchActions.find((x) => x.code === nibble);
  return a ? a.key : "other"; // 5 / 6 are custom actions handled by the phone app
}

function cyclesFrom(spec, byte, dual) {
  // Pre-Buds3 layout: bit0 off, bit1 ambient, bit2 noise cancelling (this side); bits 4-6 the same for the left earbud.
  const pick = (off, amb, anc) => (anc && off ? "ancOff" : amb && off ? "ambOff" : anc && amb ? "ancAmb" : null);
  const right = pick(bit(byte, 0), bit(byte, 1), bit(byte, 2));
  return { cycleR: right, cycleL: dual ? pick(bit(byte, 4), bit(byte, 5), bit(byte, 6)) : right };
}

function charging(byte) {
  return { chargingL: bit(byte, 4), chargingR: bit(byte, 2), chargingCase: bit(byte, 0) };
}

/** Wearing / case state of one earbud, with "charging" winning when the earbuds report it. */
function placementPatch(l, r, ch) {
  const state = (p, c) => (c ? "charging" : PLACEMENT[p] || "disconnected");
  return { wearL: state(l, ch && ch.chargingL), wearR: state(r, ch && ch.chargingR) };
}

/** The original Galaxy Buds wear byte: 0 none, 1 right, 16 left, 17 both. */
const legacyWear = (v) => ({ wearL: v & 16 ? "wearing" : "out", wearR: v & 1 ? "wearing" : "out" });

/** Decode MSG.EXTENDED_STATUS_UPDATED for a model into a state patch. Throws if the payload is too short. */
export function decodeExtended(spec, p) {
  if (p.length < 6) throw new Error("extended status too short");
  const rev = p[0];
  const out = { revision: rev, batteryL: p[2], batteryR: p[3], twsConnected: !!p[4], mainSide: p[5] === 1 ? "L" : "R", batteryCase: null, chargingL: false, chargingR: false, chargingCase: false };
  const on = (i) => p[i] === 1;
  const has = (feature) => supports(spec, feature, rev);
  const g = spec.gen;

  if (g === GEN.buds) {
    Object.assign(out, legacyWear(p[6]));
    out.ambientOn = !!p[7];
    out.voiceFocus = p[8] === 1;
    out.ambientVolume = p[9];
    out.eqOn = !!p[10];
    out.eqPreset = p[11] > 4 ? p[11] - 5 : p[11]; // 5-9 are the same presets tuned for Dolby Atmos
    // two touch bytes when the message is long enough, otherwise the lock and one option share a byte
    if (p.length > 13) {
      out.touchLock = !!p[12];
      out.touchL = touchKey(spec, hi(p[13]));
      out.touchR = touchKey(spec, lo(p[13]));
      if (rev >= 3 && p.length > 14) out.seamless = p[14] === 0;
    } else {
      out.touchLock = !!hi(p[12]);
      out.touchL = out.touchR = touchKey(spec, lo(p[12]));
      if (rev >= 3 && p.length > 13) out.seamless = p[13] === 0;
    }
    out.noise = out.ambientOn ? "ambient" : "off";
    return out;
  }

  Object.assign(out, placementPatch(hi(p[6]), lo(p[6])));
  out.batteryCase = p[7];
  if (spec.generic) return out; // unknown model: nothing past the shared start of the message is trusted

  if (g === GEN.plus) {
    out.ambientOn = !!p[8];
    out.ambientVolume = p[9];
    out.gameMode = on(10);
    out.eqOn = p[11] !== 0;
    out.eqPreset = p[11] > 0 ? p[11] - 1 : 2;
    out.touchLock = !!p[12];
    out.touchL = touchKey(spec, hi(p[13]));
    out.touchR = touchKey(spec, lo(p[13]));
    out.doubleTapVolume = on(14);
    if (rev >= 8 && p.length > 19) out.sidetone = on(19);
    if (rev >= 9 && p.length > 20) out.extraLoud = on(20);
    if (rev >= 11 && p.length > 21) out.seamless = p[21] === 0;
    out.noise = out.ambientOn ? "ambient" : "off";
    return out;
  }

  // Buds Live and everything after it share the layout below.
  out.gameMode = on(8);
  out.eqOn = p[9] !== 0;
  out.eqPreset = p[9] > 0 ? p[9] - 1 : 2; // 1..5 = presets, 7 = custom (Buds3 and later)
  if (g >= GEN.buds3 && p[9] === EQ_CUSTOM + 2) out.eqPreset = EQ_CUSTOM;
  if (has("advTouch")) {
    // bit0 hold, bit1 triple, bit2 double, bit3 single, bit4 double (calls), bit5 hold (calls), bit7 set = touch not locked
    out.gestureHold = bit(p[10], 0);
    out.gestureTriple = bit(p[10], 1);
    out.gestureDouble = bit(p[10], 2);
    out.gestureSingle = bit(p[10], 3);
    out.touchLock = !bit(p[10], 7);
    if (has("advTouchCalls")) { out.gestureHoldCall = bit(p[10], 5); out.gestureDoubleCall = bit(p[10], 4); }
  } else {
    out.touchLock = p[10] === 1;
  }
  out.touchL = touchKey(spec, hi(p[11]));
  out.touchR = touchKey(spec, lo(p[11]));
  if (g === GEN.live) out.ancOn = p[12] === 1;
  else out.noiseMode = p[12];
  if (p.length > 19 && has("seamless")) out.seamless = p[19] === 0;

  if (g === GEN.live) {
    out.noise = out.ancOn ? "anc" : "off";
    if (rev >= 7 && p.length > 22) out.balance = p[22];
    return out;
  }

  // Buds Pro and later: touch-and-hold noise cycle, ambient and noise cancelling settings.
  Object.assign(out, cyclesFrom(spec, p[21], has("cycleDual")));
  out.ambientVolume = p[23];
  out.ancLevel = p[24];
  out.noise = NOISE_FROM_CODE[p[12]] || "off";

  if (g === GEN.pro) {
    out.detectConv = on(26);
    out.detectSecs = p[27] > 2 ? 1 : p[27];
    if (rev >= 5) out.balance = p[29];
    if (rev >= 7) out.doubleTapVolume = on(31);
    if (rev >= 8) {
      out.ancOneBud = on(32);
      out.ambientCustom = on(33);
      out.ambientL = hi(p[34]); out.ambientR = lo(p[34]);
      out.ambientTone = p[35];
    }
    if (rev >= 9) out.sidetone = on(36);
    return out;
  }

  out.balance = p[25];
  if (g === GEN.buds2) {
    out.extraLoud = on(26);
    if (rev >= 3) out.ancOneBud = on(28);
    if (rev >= 5) {
      out.ambientCustom = on(29);
      out.ambientL = hi(p[30]); out.ambientR = lo(p[30]);
      out.ambientTone = p[31];
      out.doubleTapVolume = on(32);
    }
    if (rev >= 6) out.sidetone = on(33);
    if (rev >= 10) Object.assign(out, charging(p[36]));
    Object.assign(out, placementPatch(hi(p[6]), lo(p[6]), out));
    return out;
  }

  // Buds2 Pro, Buds FE, Buds3, Buds3 Pro
  out.detectConv = on(26);
  out.detectSecs = p[27] > 2 ? 1 : p[27];
  out.ancOneBud = on(28);
  out.ambientCustom = on(29);
  out.ambientL = hi(p[30]); out.ambientR = lo(p[30]);
  out.ambientTone = p[31];
  out.doubleTapVolume = on(32);
  out.sidetone = on(33);
  // From byte 34 on the fields are read one after another: call path, spatial audio, conversation boost, NR level, neck
  // stretch, Bixby keyword, hearing test value; the model-specific tail follows.
  let i = 34;
  const next = () => (i < p.length ? p[i++] : null);
  if (g === GEN.buds2pro) {
    if (rev >= 1) { i = 41; }
    if (rev >= 3) next(); // auto adjust sound
    if (rev >= 8) next(); // head tracking
    if (rev >= 11) { const c = next(); if (c != null) Object.assign(out, charging(c)); }
    if (rev >= 13) {
      const clear = next();
      if (clear != null) out.extraClearCall = clear === 1;
      const loud = next();
      if (loud != null) out.extraLoud = loud === 1;
    }
  } else {
    i = 41;
    if (isFeTail(g)) {
      next(); // unused amplify ambient value
      next(); // head tracking
      const c = next(); if (c != null) Object.assign(out, charging(c));
    } else {
      if (g >= GEN.buds4) next(); // the Buds4 pair has an extra "auto adjust sound" byte here
      next(); // head tracking
      const c = next(); if (c != null) Object.assign(out, charging(c));
      next(); // extra clear call sound (only exposed on the Buds2 Pro)
      const loud = next();
      if (loud != null && g === GEN.buds3pro) out.extraLoud = loud === 1;
    }
  }
  Object.assign(out, placementPatch(hi(p[6]), lo(p[6]), out));
  return out;
}

/** MSG.STATUS_UPDATED: the short version sent when batteries or wearing change. */
export function decodeStatus(spec, p) {
  if (spec.gen === GEN.buds) {
    if (p.length < 6) throw new Error("status too short");
    return { batteryL: p[1], batteryR: p[2], twsConnected: !!p[3], mainSide: p[4] === 1 ? "L" : "R", ...legacyWear(p[5]) };
  }
  if (p.length < 7) throw new Error("status too short");
  const out = { revision: p[0], batteryL: p[1], batteryR: p[2], twsConnected: !!p[3], mainSide: p[4] === 1 ? "L" : "R", batteryCase: p[6] };
  const ch = p.length > 7 && spec.gen >= GEN.buds2 ? charging(p[7]) : { chargingL: false, chargingR: false, chargingCase: false };
  return { ...out, ...ch, ...placementPatch(hi(p[5]), lo(p[5]), ch) };
}

/** MSG.ACK: [id, ...echoed parameters]. Only plain boolean / byte settings are read back from it. */
function decodeAck(spec, p) {
  const [id, v] = p;
  const t = (key) => ({ [key]: v === 1 });
  switch (id) {
    case MSG.NOISE_CONTROLS: return { noise: NOISE_FROM_CODE[v] || "off", noiseMode: v };
    case MSG.AMBIENT_VOLUME: return { ambientVolume: v };
    case MSG.NOISE_REDUCTION_LEVEL: return { ancLevel: v };
    case MSG.SET_SIDETONE: return t("sidetone");
    case MSG.OUTSIDE_DOUBLE_TAP: return t("doubleTapVolume");
    case MSG.EXTRA_HIGH_AMBIENT: return t("extraLoud");
    case MSG.EXTRA_CLEAR_SOUND_CALL: return t("extraClearCall");
    case MSG.SET_ANC_WITH_ONE_EARBUD: return t("ancOneBud");
    case MSG.SET_DETECT_CONVERSATIONS: return t("detectConv");
    case MSG.SET_DETECT_CONVERSATIONS_DURATION: return { detectSecs: v > 2 ? 1 : v };
    case MSG.SET_SEAMLESS_CONNECTION: return { seamless: v === 0 };
    case MSG.ADJUST_SOUND_SYNC: return spec.legacy ? t("voiceFocus") : t("gameMode");
    default: return null;
  }
}

/**
 * Decode one message from the earbuds. Returns { name, patch } or null for ids the app doesn't use.
 * Throws on a payload that is too short.
 */
export function decode(spec, id, p) {
  switch (id) {
    case MSG.EXTENDED_STATUS_UPDATED: return { name: "status", patch: decodeExtended(spec, p) };
    case MSG.STATUS_UPDATED: return { name: "battery", patch: decodeStatus(spec, p) };
    case MSG.ACK: { const patch = p.length ? decodeAck(spec, p) : null; return { name: "ack", patch: patch || {}, id: p[0] }; }
    case MSG.NOISE_CONTROLS_UPDATE: return { name: "noise", patch: { noise: NOISE_FROM_CODE[p[0]] || "off", noiseMode: p[0] } };
    case MSG.AMBIENT_MODE_UPDATED: return { name: "ambient", patch: { ambientOn: p[0] === 1, ...(supports(spec, "noiseControl") ? {} : { noise: p[0] === 1 ? "ambient" : "off" }) } };
    case MSG.NOISE_REDUCTION_MODE_UPDATE: return { name: "anc", patch: { ancOn: p[0] === 1, noise: p[0] === 1 ? "anc" : "off" } };
    case MSG.TOUCH_UPDATED: return { name: "touch", patch: { touchLock: p[0] !== 0 } };
    case MSG.RESP: return { name: "response", patch: {} };
    default: return null;
  }
}
