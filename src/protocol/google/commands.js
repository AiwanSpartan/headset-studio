// Google Pixel Buds messages: the "Maestro" service (settings, battery, versions) carried as Pigweed RPC.
//
// Protocol source (reference only, this code is written from scratch): pbpctrl / libmaestro by Maximilian Luz
// (https://github.com/qzed/pbpctrl, MIT or Apache-2.0): the service and message definitions (maestro_pw.proto), the
// setting ids, the RPC channel layout and the RFCOMM service. Tested there on Pixel Buds Pro. The Pixel Buds Pro 2 are
// recognised by pbpctrl's device-class check, but nobody has published a test of them, so they are "experimental" too.
//
// What this app may send is a short allow-list (see `guard`): reading the two version / battery calls, subscribing to
// battery and setting changes, reading a handful of settings and writing the same handful. It never sends: the
// auto-update switch (OTA), the hardware-info call (serial numbers), diagnostics, setup-wizard and wall-clock calls,
// the multipoint "force switch", the ear-tip fit test, the jitter-buffer and dosimeter services, or any setting id that
// is not listed below, even through sendRaw.

import { idHash, pbVarint, pbBool, pbBytes, pbFloat, pbDecode, pbGet, pbFloatOf, asString, PT, PROBE_CHANNELS } from "./framing.js";

/** The RFCOMM service the Maestro protocol is advertised under (pbpctrl: libmaestro `UUID`). */
export const UUID = { maestro: "25e97ff7-24ce-4c4c-8951-f764a708f7b5" };

const NativeSet = globalThis.Set;

/* ------------------------------------------------------------------ service and method ids */

export const SERVICE = "maestro_pw.Maestro";
export const METHOD_NAMES = {
  getSoftwareInfo: "GetSoftwareInfo",
  getHardwareInfo: "GetHardwareInfo",
  subscribeRuntimeInfo: "SubscribeRuntimeInfo",
  setWallClock: "SetWallClock",
  writeSetting: "WriteSetting",
  readSetting: "ReadSetting",
  subscribeSettings: "SubscribeToSettingsChanges",
  subscribeOobe: "SubscribeToOobeActions",
};
export const SERVICE_ID = idHash(SERVICE);
export const METHOD = Object.fromEntries(Object.entries(METHOD_NAMES).map(([k, n]) => [k, idHash(n)]));
export const METHOD_BY_ID = new Map(Object.entries(METHOD).map(([k, id]) => [id, k]));

/** Calls the app may make at all. getHardwareInfo (serial numbers), setWallClock and the OOBE stream are not on the list. */
const ALLOWED_CALLS = new NativeSet(["getSoftwareInfo", "subscribeRuntimeInfo", "subscribeSettings", "readSetting", "writeSetting"]);

/* ------------------------------------------------------------------ settings */

// Setting ids and value field numbers are the same numbers (maestro_pw.proto, SettingValue).
export const SETTING = {
  ohd: 2, gestures: 4, holdGesture: 7, multipoint: 11, ancLoop: 12, noise: 13, volumeEq: 15, eq: 16, balance: 17, mono: 19, speech: 22,
};
/** Setting ids the app reads and writes. Everything else (auto update 1, setup 3 and 6, diagnostics 5, OTTS 14, exposure 21, ...) is refused. */
export const READABLE = new NativeSet(Object.values(SETTING));
export const WRITABLE = new NativeSet(Object.values(SETTING));
export const REFUSED_SETTINGS = new Map([
  [1, "automatic firmware updates"], [3, "the setup-finished flag"], [5, "diagnostics sharing"], [6, "the setup-wizard mode"],
  [14, "an unknown setting"], [21, "volume exposure notifications"],
]);

export const NOISE_STATES = { off: 1, anc: 2, ambient: 3, adaptive: 4 };
const NOISE_BY_VALUE = { 1: "off", 2: "anc", 3: "ambient", 4: "adaptive" };
export const HOLD_ACTIONS = [
  { value: "anc", code: 5, label: "Noise control", hint: "Switches between the noise modes" },
  { value: "assistant", code: 6, label: "Google Assistant", hint: "Asks the assistant" },
];
const HOLD_BY_CODE = { 5: "anc", 6: "assistant", 4: "playPause", 3: "next", 2: "previous", 1: "notifications" };
export const EQ_BANDS = [
  { key: "lowBass", label: "Low bass", hz: "~60 Hz" },
  { key: "bass", label: "Bass", hz: "~250 Hz" },
  { key: "mid", label: "Mid", hz: "~1 kHz" },
  { key: "treble", label: "Treble", hz: "~4 kHz" },
  { key: "upperTreble", label: "Upper treble", hz: "~12 kHz" },
];
export const EQ_RANGE = 6; // dB either way
export const BALANCE_RANGE = 100;

/* ------------------------------------------------------------------ models */

// Every model that has evidence gets the same feature list. A feature the earbuds don't report just stays hidden.
const MAESTRO_FEATURES = ["noise", "ohd", "gestures", "holdGesture", "multipoint", "ancLoop", "eq", "volumeEq", "balance", "mono", "speech"];

/** Per model: what it is, whether the app may change settings, and the noise modes it has. */
export const SPECS = {
  "pixel-buds-pro": {
    id: "pixel-buds-pro", name: "Pixel Buds Pro", generic: false, writes: true, features: MAESTRO_FEATURES,
    modes: ["anc", "ambient", "off"],
    source: "pbpctrl (tested on Pixel Buds Pro)",
  },
  "pixel-buds-pro2": {
    id: "pixel-buds-pro2", name: "Pixel Buds Pro 2", generic: false, writes: true, features: MAESTRO_FEATURES,
    modes: ["anc", "ambient", "adaptive", "off"],
    source: "pbpctrl (recognised there, not tested on Pixel Buds Pro 2)",
  },
  // Anything else called Pixel Buds: battery and versions only (the protocol is only documented for the Pro earbuds).
  "google-generic": {
    id: "google-generic", name: "Pixel Buds", generic: true, writes: false, features: [],
    modes: [],
    source: null,
  },
};
// The catalogue ids (pixelbudspro, pixelbudspro2) and the spec ids both work.
const SPEC_ALIAS = { pixelbudspro: "pixel-buds-pro", pixelbudspro2: "pixel-buds-pro2" };
export const specOf = (id) => SPECS[SPEC_ALIAS[id] || id] || SPECS["google-generic"];
export const supports = (spec, feature) => spec.features.includes(feature);

/* ------------------------------------------------------------------ builders */

/** An RPC request to the Maestro service; `key` lets a newer request replace an older queued one. */
const call = (method, payload = [], key = method) => ({ type: PT.REQUEST, service: SERVICE_ID, method: METHOD[method], payload: Uint8Array.from(payload), key, label: METHOD_NAMES[method] });
export const cancel = (method) => ({ type: PT.CLIENT_ERROR, service: SERVICE_ID, method: METHOD[method], status: 1, payload: new Uint8Array(0), key: "cancel" + method, label: "cancel " + METHOD_NAMES[method] });

// A write is WriteSettingMsg { setting = 4: SettingValue { <setting id>: value } }; a read is ReadSettingMsg { settings_id = 4 }.
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const target = (code) => pbBytes(4, pbVarint(1, code)); // DeviceGestureControl { type = 4: GestureControlType { value = 1 } }

export const Get = {
  software: () => call("getSoftwareInfo"),
  runtime: () => call("subscribeRuntimeInfo"),
  changes: () => call("subscribeSettings"),
  setting: (id) => call("readSetting", pbVarint(4, id), "read" + id),
};
export const Set = {
  noise: (mode) => {
    const v = NOISE_STATES[mode];
    if (!v) throw new Error("unknown noise mode " + mode);
    return call("writeSetting", pbBytes(4, pbVarint(SETTING.noise, v)), "write" + SETTING.noise);
  },
  bool: (name, on) => {
    const id = SETTING[name];
    if (![SETTING.ohd, SETTING.gestures, SETTING.multipoint, SETTING.volumeEq, SETTING.mono, SETTING.speech].includes(id)) throw new Error("not a switch: " + name);
    return call("writeSetting", pbBytes(4, pbBool(id, on)), "write" + id);
  },
  /** left / right: "anc" or "assistant" */
  holdGesture: (left, right) => {
    const code = (v) => (HOLD_ACTIONS.find((a) => a.value === v) || HOLD_ACTIONS[0]).code;
    return call("writeSetting", pbBytes(4, pbBytes(SETTING.holdGesture, [...pbBytes(1, target(code(left))), ...pbBytes(2, target(code(right)))])), "write" + SETTING.holdGesture);
  },
  /** The noise modes the hold gesture cycles through; at least two have to be on. */
  ancLoop: ({ active, off, aware, adaptive }) => {
    const bits = [active, off, aware, adaptive].map(Boolean);
    if (bits.filter(Boolean).length < 2) throw new Error("the noise-control loop needs at least two modes");
    const body = [];
    bits.forEach((b, i) => { if (b) body.push(...pbBool(i + 1, true)); });
    return call("writeSetting", pbBytes(4, pbBytes(SETTING.ancLoop, body)), "write" + SETTING.ancLoop);
  },
  /** bands: { lowBass, bass, mid, treble, upperTreble }, dB, -6 to +6 */
  eq: (b) => {
    const body = [];
    EQ_BANDS.forEach((band, i) => { const v = clamp(Number(b[band.key]) || 0, -EQ_RANGE, EQ_RANGE); if (v !== 0) body.push(...pbFloat(i + 1, v)); });
    return call("writeSetting", pbBytes(4, pbBytes(SETTING.eq, body)), "write" + SETTING.eq);
  },
  /** -100 (left only) .. +100 (right only); 0 is centred */
  balance: (v) => {
    const n = clamp(Math.round(v), -BALANCE_RANGE, BALANCE_RANGE);
    return call("writeSetting", pbBytes(4, pbVarint(SETTING.balance, balanceToRaw(n))), "write" + SETTING.balance);
  },
};

/** The earbuds count balance as 0..200 where the low bit says which side is quietened (pbpctrl, VolumeAsymmetry). */
export function balanceToRaw(v) { return v > 0 ? ((v - 1) << 1) | 1 : ((-v) << 1); }
export function rawToBalance(raw) { const dir = raw & 1, n = raw >> 1; return dir ? n + 1 : (n === 0 ? 0 : -n); }

/* ------------------------------------------------------------------ guard */

/** Why a packet may not be sent, or null if it may. `packet` is the decoded RpcPacket (not bytes). */
export function guard(packet, spec) {
  if (packet.service !== SERVICE_ID) return "not the Maestro service";
  const name = METHOD_BY_ID.get(packet.method);
  if (!name) return "unknown call";
  // Cancelling one of our own two subscriptions is the only other thing that may be sent.
  if (packet.type === PT.CLIENT_ERROR) return name === "subscribeRuntimeInfo" || name === "subscribeSettings" ? null : "only the two subscriptions can be cancelled";
  if (packet.type !== PT.REQUEST) return "not a request";
  if (!ALLOWED_CALLS.has(name)) return `${METHOD_NAMES[name]} is never sent`;
  if (name === "readSetting" || name === "writeSetting") {
    const f = pbDecode(packet.payload);
    const outer = pbGet(f, 4);
    if (!f || !outer) return "no setting in the call";
    let id;
    if (name === "readSetting") id = outer.value;
    else {
      const inner = outer.value instanceof Uint8Array ? pbDecode(outer.value) : null;
      if (!inner || inner.length !== 1) return "a write must change exactly one setting";
      id = inner[0].field;
    }
    if (REFUSED_SETTINGS.has(id)) return `${REFUSED_SETTINGS.get(id)} is never touched`;
    if (name === "readSetting" ? !READABLE.has(id) : !WRITABLE.has(id)) return `setting ${id} is not one this app uses`;
    if (name === "writeSetting" && !spec.writes) return "this model is read-only here";
  }
  return null;
}

/* ------------------------------------------------------------------ decoders */

const msg = (field) => (field && field.value instanceof Uint8Array ? pbDecode(field.value) : null);

/** SoftwareInfo -> { firmware, firmwareCase, firmwareLeft, firmwareRight } */
export function decodeSoftware(payload) {
  const f = pbDecode(payload);
  const fw = msg(pbGet(f, 4));
  if (!fw) return {};
  const ver = (n) => { const m = msg(pbGet(fw, n)); const s = m && pbGet(m, 2); return s && s.value instanceof Uint8Array ? asString(s.value) : null; };
  const out = { firmwareCase: ver(1), firmwareRight: ver(2), firmwareLeft: ver(3) };
  out.firmware = out.firmwareRight || out.firmwareLeft || out.firmwareCase;
  return Object.fromEntries(Object.entries(out).filter(([, v]) => v));
}

/** RuntimeInfo -> battery levels, charging flags and whether each bud is in the case */
export function decodeRuntime(payload) {
  const f = pbDecode(payload);
  if (!f) return {};
  const out = {};
  const bat = msg(pbGet(f, 6));
  if (bat) {
    const part = (n, key, charge) => {
      const m = msg(pbGet(bat, n));
      if (!m) return;
      const lvl = pbGet(m, 1), st = pbGet(m, 2);
      out[key] = lvl ? clamp(lvl.value, 0, 100) : 0;
      out[charge] = !!st && st.value === 2;
    };
    part(1, "batteryCase", "chargingCase");
    part(2, "batteryL", "chargingL");
    part(3, "batteryR", "chargingR");
  }
  const place = msg(pbGet(f, 7));
  if (place) {
    const r = pbGet(place, 1), l = pbGet(place, 2);
    out.inCaseR = !!r && r.value === 1;
    out.inCaseL = !!l && l.value === 1;
  }
  return out;
}

/** A SettingsRsp (or the stream item) -> { id, patch } or null. */
export function decodeSetting(payload) {
  const f = pbDecode(payload);
  const val = msg(pbGet(f, 4));
  if (!val || !val.length) return null;
  const v = val[0];
  const bool = (k) => ({ id: v.field, patch: { [k]: v.value === 1 } });
  switch (v.field) {
    case SETTING.ohd: return bool("ohd");
    case SETTING.gestures: return bool("gestures");
    case SETTING.multipoint: return bool("multipoint");
    case SETTING.volumeEq: return bool("volumeEq");
    case SETTING.mono: return bool("mono");
    case SETTING.speech: return bool("speech");
    case SETTING.noise: return NOISE_BY_VALUE[v.value] ? { id: v.field, patch: { noise: NOISE_BY_VALUE[v.value] } } : null;
    case SETTING.balance: return { id: v.field, patch: { balance: rawToBalance(v.value) } };
    case SETTING.holdGesture: {
      const g = msg(v);
      if (!g) return null;
      const side = (n) => {
        const dev = msg(pbGet(g, n)), type = dev && msg(pbGet(dev, 4)), code = type && pbGet(type, 1);
        return code ? HOLD_BY_CODE[code.value] || "other" : null;
      };
      return { id: v.field, patch: { holdLeft: side(1), holdRight: side(2) } };
    }
    case SETTING.ancLoop: {
      const g = msg(v) || [];
      const on = (n) => { const x = pbGet(g, n); return !!x && x.value === 1; };
      return { id: v.field, patch: { loopActive: on(1), loopOff: on(2), loopAware: on(3), loopAdaptive: on(4) } };
    }
    case SETTING.eq: {
      const g = msg(v) || [];
      const eq = {};
      EQ_BANDS.forEach((b, i) => { const x = pbGet(g, i + 1); eq[b.key] = x ? Math.round(pbFloatOf(x.value) * 10) / 10 : 0; });
      return { id: v.field, patch: { eq } };
    }
    default: return null;
  }
}

export const STATE_KEY_FOR_SETTING = Object.fromEntries(Object.entries(SETTING).map(([k, id]) => [id, k]));
export { PROBE_CHANNELS };
