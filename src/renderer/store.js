// Single source of truth for the UI and the 3D scene. Changes apply instantly (optimistic) and are
// sent to the headset when connected; the headset's own notifications then confirm or correct them.
import { DEFAULT_STATE, Session } from "../protocol/session.js";
import { Set as Cmd, Get, gsSlotFor } from "../protocol/commands.js";
import { MT } from "../protocol/framing.js";
import { SetV1, GetV1, autoOffCodeV1 } from "../protocol/commands-v1.js";
import { sonySpecOf } from "../protocol/sony-models.js";
import { DEFAULT_STATE as SC_DEFAULT, SoundcoreSession } from "../protocol/soundcore/session.js";
import { Set as ScCmd, Get as ScGet } from "../protocol/soundcore/commands.js";
import { setters as scSetters } from "../protocol/soundcore/layouts.js";
import { scSpecOf } from "../protocol/soundcore/models.js";
import { SamsungSession, DEFAULT_STATE as SM_DEFAULT } from "../protocol/samsung/session.js";
import { Set as SmCmd, specOf as samsungSpec } from "../protocol/samsung/commands.js";
import { JblSession, DEFAULT_STATE as JBL_DEFAULT } from "../protocol/jbl/session.js";
import { P4Set as JblP4, RaceSet as JblRace } from "../protocol/jbl/commands.js";
import { BwSession, DEFAULT_STATE as BW_DEFAULT } from "../protocol/bw/session.js";
import { Set as BwCmd, Get as BwGet, specOf as bwSpec, supports as bwSupports } from "../protocol/bw/commands.js";
import { HuaweiSession, DEFAULT_STATE as HW_DEFAULT } from "../protocol/huawei/session.js";
import { Set as HwCmd, Get as HwGet, specOf as huaweiSpec, refusal as huaweiRefusal, TAP_ACTIONS as HW_TAPS, HOLD_ACTIONS as HW_HOLDS, CYCLES as HW_CYCLES, SWIPE_ACTIONS as HW_SWIPES, CANCEL_LEVELS as HW_CANCEL, AWARE_LEVELS as HW_AWARE, codeOf as hwCode } from "../protocol/huawei/commands.js";
import { NothingSession, DEFAULT_STATE as NT_DEFAULT } from "../protocol/nothing/session.js";
import { Set as NtCmd, Get as NtGet, specOf as nothingSpec, customPreset as nothingCustomPreset } from "../protocol/nothing/commands.js";
import { GoogleSession, DEFAULT_STATE as GOOGLE_DEFAULT } from "../protocol/google/session.js";
import { Set as GoogleCmd, specOf as googleSpec, EQ_BANDS as GOOGLE_EQ_BANDS } from "../protocol/google/commands.js";
import { BoseSession, DEFAULT_STATE as BOSE_DEFAULT } from "../protocol/bose/session.js";
import { Set as BoseCmd, Get as BoseGet, specOf as boseSpec } from "../protocol/bose/commands.js";
import { OpoSession, DEFAULT_STATE as OPO_DEFAULT } from "../protocol/opo/session.js";
import { Set as OpoCmd, Get as OpoGet, specOf as opoSpec, supports as opoSupports } from "../protocol/opo/commands.js";
import { XiaomiSession, DEFAULT_STATE as XM_DEFAULT } from "../protocol/xiaomi/session.js";
import { Set as XmCmd, Get as XmGet, specOf as xiaomiSpec } from "../protocol/xiaomi/commands.js";
import { EXTRA_SESSION, EXTRA_STATE, extraActions, extraRaw, isExtraDriver } from "./brands-extra.js";
import { openNative, openBle, openWebSerial, openDemo, openHid, bridge } from "./transports.js";
import { HidSession, DEFAULT_STATE as HID_DEFAULT } from "../protocol/hid/session.js";
import { HID_SPECS } from "../protocol/hid/specs.js";
import { MODELS, DEFAULT_MODEL, modelForName, modelInfo, canConnect, unsupportedReason, isSoundcore, isSamsung, isJbl, isBw, isHuawei, isNothing, isGoogle, isBose, isOpo, isXiaomi, GENERIC_TO_SC } from "./models.js";
import { rememberDevice, rememberReadings, deviceId, knownDevices, forgetDevice } from "./devices.js";
import { connectionFailure } from "./compatibility.js";

let pending = null;
const MY_PRESETS = "xm6.myPresets";
const LAST_MODEL = "studio.model";
const LOW_BATTERY = "studio.lowBattery";
export const batteryThresholds = [0, 10, 20, 30];
function savedThreshold() {
  try {
    const saved = localStorage.getItem(LOW_BATTERY);
    if (saved != null && batteryThresholds.includes(Number(saved))) return Number(saved);
  } catch {}
  return 20;
}

// Per-driver pieces: the session that speaks the protocol and the state it starts from.
// Each session is built with the transport and the model id (the Samsung one needs it to pick the message layout).
const DRIVER_SESSION = { sony: Session, soundcore: SoundcoreSession, samsung: SamsungSession, jbl: JblSession, bw: BwSession, huawei: HuaweiSession, nothing: NothingSession, google: GoogleSession, bose: BoseSession, opo: OpoSession, xiaomi: XiaomiSession, hid: HidSession };
const DRIVER_STATE = { sony: DEFAULT_STATE, soundcore: SC_DEFAULT, samsung: SM_DEFAULT, jbl: JBL_DEFAULT, bw: BW_DEFAULT, huawei: HW_DEFAULT, nothing: NT_DEFAULT, google: GOOGLE_DEFAULT, bose: BOSE_DEFAULT, opo: OPO_DEFAULT, xiaomi: XM_DEFAULT, hid: HID_DEFAULT };
Object.assign(DRIVER_SESSION, EXTRA_SESSION);
Object.assign(DRIVER_STATE, EXTRA_STATE);
const freshState = (model) => structuredClone({ ...DRIVER_STATE[modelInfo(model).driver] });
const savedModel = (() => { try { const m = localStorage.getItem(LAST_MODEL); return MODELS[m] && canConnect(m) ? m : DEFAULT_MODEL; } catch { return DEFAULT_MODEL; } })();

const listeners = new Set();
const logListeners = new Set();

export const store = {
  model: savedModel,
  state: freshState(savedModel),
  conn: { status: "idle", kind: null, name: null, address: null, error: null, info: "", service: null },
  ui: { tab: "sound", explode: false, autoRotate: true, hoverPart: null, lowBattery: savedThreshold() },
  known: new Set(),
  logs: [],
  session: null,
  transport: null,
};

export function subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); }
export function onLog(fn) { logListeners.add(fn); return () => logListeners.delete(fn); }

function emit(keys, source = "local") {
  for (const fn of listeners) { try { fn(store, keys, source); } catch (e) { console.error(e); } }
}

export function log(kind, text) {
  const entry = { kind, text, time: new Date() };
  store.logs.push(entry);
  if (store.logs.length > 1500) store.logs.splice(0, store.logs.length - 1500);
  for (const fn of logListeners) fn(entry);
}

function patchState(p, source) {
  Object.assign(store.state, p);
  emit(Object.keys(p), source);
}

export function setUI(p) {
  Object.assign(store.ui, p);
  emit(Object.keys(p).map((k) => "ui." + k), "ui");
}

function setConn(p) {
  Object.assign(store.conn, p);
  emit(["conn"], "conn");
}

/** Is the connected Sony headset speaking the older message set? */
const v1 = () => store.state.protocol === "v1";
const connected = () => store.conn.status === "connected" && store.session;
function send(req) { if (connected()) store.session.send(req); }

/* ------------------------------------------------------------------ actions */

export const actions = {
  setLowBattery(value) {
    if (!batteryThresholds.includes(value)) return;
    try { localStorage.setItem(LOW_BATTERY, String(value)); } catch {}
    setUI({ lowBattery: value });
  },
  /** Switch which headset the app shows (only while disconnected, or as part of connect). */
  setModel(model, force = false) {
    if (!MODELS[model] || (model === store.model && !force)) return;
    store.model = model;
    store.state = freshState(model);
    store.known = new Set();
    try { localStorage.setItem(LAST_MODEL, model); } catch {}
    emit(["model"], "model");
  },
  /** Generic noise mode ("anc" | "ambient" | "off") for the dock and shortcuts, on either model. */
  setNoiseMode(mode) {
    if (isSoundcore(store.model)) actions.sc.soundModes({ ambient: GENERIC_TO_SC[mode] || "nc" });
    else if (isSamsung(store.model)) actions.sm.noise(mode);
    else if (isJbl(store.model)) actions.jbl.noise(mode);
    else if (isBw(store.model)) actions.bw.noise(mode);
    else if (isHuawei(store.model)) actions.hw.noise(mode);
    else if (isNothing(store.model)) actions.nt.noise(mode);
    else if (isGoogle(store.model)) actions.google.noise(mode);
    else if (isBose(store.model)) actions.bose.noise(mode);
    else if (isOpo(store.model)) actions.opo.noise(mode);
    else if (isXiaomi(store.model)) actions.xm.noise(mode);
    else if (modelInfo(store.model).driver === "apple") actions.apple.noise(mode);
    else if (modelInfo(store.model).driver === "sennheiser") actions.senn.noise(mode);
    else if (modelInfo(store.model).driver === "earfun") actions.earfun.noise(mode);
    else if (modelInfo(store.model).driver === "hid") actions.hid.noise(mode);
    else actions.setNoise({ noiseMode: mode });
  },
  /** USB gaming headsets (protocol/hid). The session sends only what the model has. */
  hid: {
    set(key, value) {
      const bands = key === "eqPreset" && HID_SPECS[store.model]?.eq?.presets[value]?.bands;
      patchState({ [key]: value, ...(bands ? { eqBands: [...bands] } : {}), ...(key === "eqBands" ? { eqPreset: null } : {}) });
      store.session?.set(key, value);
    },
    noise(mode) { patchState({ noiseMode: mode }); store.session?.set("noise", mode); },
  },
  setNoise(p) {
    patchState(p);
    const s = store.state;
    if (v1()) { send(SetV1.noise({ mode: s.noiseMode === "wind" && !s.noiseWind ? "anc" : s.noiseMode, level: s.ambientLevel, voice: s.focusVoice, wind: s.noiseWind })); return; }
    send(Cmd.noise({ mode: s.noiseMode === "wind" && !s.noiseWind ? "anc" : s.noiseMode, level: s.ambientLevel, voice: s.focusVoice, variant: s.noiseVariant, wind: s.noiseWind, autoAmbient: s.autoAmbient, sensitivity: s.ambientSensitivity }));
  },
  setEqPreset(code) {
    patchState({ eqPreset: code });
    if (v1()) { send(SetV1.eqPreset(code)); send(GetV1.eq()); return; }
    send(Cmd.eqPreset(code));
    send(Get.eq()); // read back the preset's curve
  },
  setEqBands(bass, bands, { preset: force } = {}) {
    // Keep a user slot (Custom 1-3) selected if one is active, otherwise switch to Manual.
    const preset = force ?? (store.state.eqPreset >= 0xa0 ? store.state.eqPreset : 0xa0);
    patchState({ eqBass: bass, eqBands: [...bands], eqPreset: preset });
    if (v1()) { send(SetV1.eqBands(bass, bands)); return; }
    send(Cmd.eqBands(bass, bands, preset, store.state.eqStep));
  },
  toggle(key, value) {
    patchState({ [key]: value });
    if (key === "preferQuality" && connected()) log("info", "Switching codec: the headphones reconnect in a few seconds");
    if (v1()) {
      const m1 = { dsee: SetV1.dsee, preferQuality: SetV1.quality, pauseOff: SetV1.pauseOff, touchPanel: SetV1.touch, voiceGuide: SetV1.voiceGuide };
      if (m1[key]) send(m1[key](value)); else log("warn", `This headset has no ${key} setting`);
      return;
    }
    const map = {
      dsee: Cmd.dsee, preferQuality: Cmd.quality, pauseOff: Cmd.pauseOff, touchPanel: Cmd.touchPanel,
      captureVoice: Cmd.captureVoice, multipoint: Cmd.multipoint, s2c: Cmd.s2c, voiceGuide: Cmd.voiceGuide,
    };
    if (["touchPanel", "captureVoice", "multipoint"].includes(key)) {
      // These live in numbered slots that differ per model: use the slot the headset named.
      const slot = gsSlotFor(key, store.state.gsMap);
      if (slot == null) { log("warn", `This headset has no ${key} setting`); return; }
      send(map[key](value, slot));
      return;
    }
    if (map[key]) send(map[key](value));
  },
  setAutoOff(key) { patchState({ autoOff: key }); send(v1() ? SetV1.autoOff(autoOffCodeV1(key)) : Cmd.autoOff(key)); },
  /** Earbud buttons: left and right mode codes (BUTTON_MODES). "Noise control" is 0x35 on models with wind reduction or no NC. */
  setButtons(left, right) {
    patchState({ buttonL: left, buttonR: right });
    if (v1()) { send(SetV1.buttons(left, right)); return; }
    const spec = sonySpecOf(store.model);
    const nc = spec && (spec.caps.includes("wind") || spec.caps.includes("nonc")) ? 0x35 : 0x00;
    const enc = (b) => (b === 0x00 ? nc : b);
    send(Cmd.buttons(enc(left), enc(right)));
  },
  setSurround(code) { patchState({ surround: code }); send(SetV1.surround(code)); },
  setPosition(code) { patchState({ soundPosition: code }); send(SetV1.position(code)); },
  setNcButtonFn(code) { patchState({ ncButtonFn: code }); send(SetV1.ncButton(code)); },
  setS2CConfig(sens, timeout) { patchState({ s2cSensitivity: sens, s2cTimeout: timeout }); send(Cmd.s2cConfig(sens, timeout)); },
  setNcButton(code) { patchState({ ncButton: code }); send(Cmd.ncButton(code, store.state.ncButtonByte)); },
  setQuickAccess(dbl, tri) { patchState({ quickDouble: dbl, quickTriple: tri }); send(Cmd.quickAccess(dbl, tri)); },
  setAssistant(code) { patchState({ assistant: code }); send(Cmd.assistant(code)); },
  setVoiceGuideVolume(v) { patchState({ voiceGuideVolume: v }); send(Cmd.voiceGuideVolume(v)); },
  powerOff() { send(v1() ? SetV1.powerOff() : Cmd.powerOff()); log("info", "Power off sent"); },
  refreshAll() {
    if (!connected() || isSamsung(store.model) || isOpo(store.model) || isXiaomi(store.model)) return; // Galaxy Buds, Realme / OnePlus and Xiaomi earbuds push their status themselves
    if (modelInfo(store.model).driver === "hid") { store.session.refresh(); return; }
    if (isExtraDriver(modelInfo(store.model).driver)) { store.session.refresh(); return; }
    if (isGoogle(store.model) || isBose(store.model)) { store.session.refresh(); return; }
    if (isJbl(store.model)) { store.session._readAll(); return; }
    if (isHuawei(store.model)) { store.session.refresh(); return; }
    if (isNothing(store.model)) { store.session.refresh(); return; }
    if (isSoundcore(store.model)) { store.session.send(ScGet.state()); store.session.send(ScGet.ldac()); return; }
    store.session.send(Get.init());
    store.session.state.ready = false;
    setTimeout(() => store.session && store.session._afterInit(), 600);
  },
  refreshBattery() {
    if (!connected() || isSamsung(store.model)) return;
    if (modelInfo(store.model).driver === "hid") { store.session.refresh(); return; }
    if (isExtraDriver(modelInfo(store.model).driver)) { store.session.refresh(); return; }
    if (isGoogle(store.model)) { store.session.refresh(); return; } // the battery also arrives by itself
    if (isBose(store.model)) { store.session.send(BoseGet.battery()); return; }
    if (isOpo(store.model)) { store.session.send(OpoGet.battery()); return; }
    if (isXiaomi(store.model)) { store.session.send(XmGet.info()); return; }
    if (isJbl(store.model)) { store.session._readAll(); return; }
    if (isBw(store.model)) { store.session.send(BwGet.battery()); return; }
    if (isHuawei(store.model)) { store.session.send(HwGet.battery()); return; }
    if (isNothing(store.model)) { store.session.send(NtGet.battery()); return; }
    if (isSoundcore(store.model)) { store.session.send(ScGet.state()); return; }
    const spec = sonySpecOf(store.model);
    if (v1() && spec) { store.session.send(spec.battery === "single" ? [GetV1.battery(0)] : [GetV1.battery(1), ...(spec.case ? [GetV1.battery(2)] : [])]); return; }
    if (spec && spec.battery !== "single") { store.session.send([Get.batteryBuds(spec.battery), ...(spec.case ? [Get.batteryCase()] : [])]); return; }
    store.session.send(Get.battery());
  },
  sendRaw(type, bytes) {
    if (!connected()) { log("err", "Not connected"); return; }
    if (isExtraDriver(modelInfo(store.model).driver)) extraRaw(store.session, bytes);
    else if (isJbl(store.model)) store.session.sendRaw(bytes); // checked against the allow-list like everything else
    else if (isSamsung(store.model)) store.session.sendRaw(bytes[0], bytes.slice(1));
    else if (isOpo(store.model)) store.session.sendRaw((bytes[0] << 8) | bytes[1], bytes.slice(2)); // command id (2 bytes), then the payload
    else if (isXiaomi(store.model)) store.session.sendRaw(bytes[0], bytes.slice(1)); // opcode, then the payload
    else if (isBw(store.model)) store.session.sendRaw(bytes[0], bytes[1], bytes.slice(2)); // namespace, command, then MessagePack values
    else if (isHuawei(store.model)) {
      // service, command, then tag / length / value entries
      const params = [];
      for (let i = 2; i + 1 < bytes.length; i += 2 + bytes[i + 1]) params.push([bytes[i], bytes.slice(i + 2, i + 2 + bytes[i + 1])]);
      store.session.sendRaw(bytes[0], bytes[1], params);
    }
    else if (isNothing(store.model)) store.session.sendRaw(bytes[0], bytes[1], bytes.slice(2)); // command, direction (0xC0 read / 0xF0 write), then the payload
    else if (isBose(store.model)) store.session.sendRaw(bytes[0], bytes[1], bytes[2], bytes.slice(3)); // function block, function, operator, payload
    else if (isGoogle(store.model)) store.session.sendRaw(bytes[0], bytes.slice(1)); // method name key, protobuf bytes
    else if (isSoundcore(store.model)) store.session.sendRaw([bytes[0], bytes[1]], bytes.slice(2));
    else store.session.sendRaw(type === 0x0e ? MT.CMD2 : MT.CMD1, bytes);
  },

  /* ---------- soundcore Liberty 4 NC ---------- */
  sc: {
    layout: () => scSpecOf(store.model).layout,
    soundModes(p) { patchState(p); send(scSetters(actions.sc.layout()).soundModes(store.state)); },
    /** bands: 8 values in tenths of a dB. presetId EQ_CUSTOM for a hand-drawn curve. */
    eq(presetId, bands) {
      const s = store.state;
      // Picking a preset or drawing a curve replaces HearID, as in the soundcore app.
      const hearId = s.hearId ? { ...s.hearId, enabled: false } : null;
      patchState({ eqPreset: presetId, eqBands: [...bands], hearId });
      send(scSetters(actions.sc.layout()).eq(presetId, bands, hearId, store.state));
    },
    flag(key, v) {
      patchState({ [key]: v });
      send((scSetters(actions.sc.layout()).flag || ScCmd.flag)(key, v));
    },
    button(slot, action) {
      const buttons = [...store.state.buttons];
      const raw = [...store.state.buttonsRaw];
      const msg = ScCmd.button(slot, action, raw[slot]);
      buttons[slot] = action;
      raw[slot] = msg.body[2];
      patchState({ buttons, buttonsRaw: raw });
      send(msg);
    },
    cycle(c) { patchState({ cycle: { ...store.state.cycle, ...c } }); send(ScCmd.cycle(store.state.cycle)); },
    autoOff(on, code) { patchState({ autoOff: on, autoOffCode: code }); send(ScCmd.autoOff(on, code)); },
    volumeLimit(on, db) { patchState({ volumeLimit: on, volumeLimitDb: db }); send(ScCmd.volumeLimit(on, db)); },
    volumeRefresh(code) { patchState({ volumeRefresh: code }); send(ScCmd.volumeRefresh(code)); },
  },

  /* ---------- Samsung Galaxy Buds ---------- */
  sm: {
    spec: () => samsungSpec(store.model),
    /** "anc" | "ambient" | "off". A mode the model doesn't have falls back to the first one it does. */
    noise(mode) {
      const M = modelInfo(store.model);
      if (!M.noise.some((n) => n.value === mode)) mode = M.noise[0].value;
      patchState({ noise: mode, ambientOn: mode === "ambient", ancOn: mode === "anc" });
      send(SmCmd.noise(actions.sm.spec(), mode));
    },
    ambientVolume(v) { patchState({ ambientVolume: v }); send(SmCmd.ambientVolume(v)); },
    voiceFocus(v) { patchState({ voiceFocus: v }); send(SmCmd.voiceFocus(v)); },
    extraLoud(v) {
      patchState({ extraLoud: v });
      send(SmCmd.extraLoud(v));
      // The extra step only exists with this on: keep the level inside what the earbuds accept.
      const max = actions.sm.spec().maxAmbient + (v ? 1 : 0);
      if (store.state.ambientVolume > max) actions.sm.ambientVolume(max);
    },
    /** p: any of { ambientCustom, ambientL, ambientR, ambientTone } */
    ambientCustom(p) { patchState(p); send(SmCmd.ambientCustom(store.state)); },
    ancLevel(high) { patchState({ ancLevel: high ? 1 : 0 }); send(SmCmd.ancLevel(high)); },
    ancOneBud(v) { patchState({ ancOneBud: v }); send(SmCmd.ancOneBud(v)); },
    detectConv(v) { patchState({ detectConv: v }); send(SmCmd.detectConv(v)); },
    detectSecs(i) { patchState({ detectSecs: i }); send(SmCmd.detectSecs(i)); },
    /** on/off and one of the five presets (0-4) */
    eq(on, preset = store.state.eqPreset) {
      const p = preset > 4 ? 2 : preset;
      patchState({ eqOn: on, eqPreset: on ? p : store.state.eqPreset });
      send(SmCmd.eq(actions.sm.spec(), on, p));
    },
    /** Nine bands, -10..+10 (Buds3 generation) */
    customEq(bands) {
      patchState({ customEq: [...bands], eqOn: true, eqPreset: 5 });
      send(SmCmd.customEq(bands));
    },
    /** p: any of { touchLock, gestureSingle, gestureDouble, gestureTriple, gestureHold, gestureDoubleCall, gestureHoldCall } */
    touch(p) { patchState(p); send(SmCmd.touch(actions.sm.spec(), store.state)); },
    touchAction(side, key) {
      patchState({ [side === "L" ? "touchL" : "touchR"]: key });
      send(SmCmd.touchAction(actions.sm.spec(), store.state.touchL, store.state.touchR));
    },
    cycle(side, id) {
      const dual = actions.sm.spec().features.cycleDual !== undefined && (store.state.revision ?? 99) >= actions.sm.spec().features.cycleDual;
      patchState({ [side === "L" ? "cycleL" : "cycleR"]: id, ...(dual ? {} : { cycleL: id }) });
      send(SmCmd.cycle(actions.sm.spec(), store.state.cycleL, store.state.cycleR, dual));
    },
    /** seamless | gameMode | sidetone | doubleTapVolume | extraClearCall */
    flag(key, v) {
      patchState({ [key]: v });
      send(SmCmd[key](v));
    },
    balance(v) { patchState({ balance: v }); send(SmCmd.balance(v)); },
  },

  /* ---------- JBL ---------- */
  // Every request is built from the allow-listed builders and checked again by the session before it is sent.
  jbl: {
    spec: () => (store.session && store.session.spec) || null,
    isRace: () => actions.jbl.spec()?.protocol === "race",
    /** "anc" | "ambient" | "talk" | "off". A mode the model doesn't have falls back to the first one it does. */
    noise(mode) {
      const M = modelInfo(store.model), spec = actions.jbl.spec();
      if (M.noise.length && !M.noise.some((n) => n.value === mode)) mode = M.noise[0].value;
      patchState({ noise: mode });
      if (!spec) return;
      send(actions.jbl.isRace() ? { race: JblRace.noise(spec, mode), label: "noise control", key: "noise" } : { p4: JblP4.noise(spec, store.state, mode), label: "noise control", key: "noise" });
    },
    /** RACE headsets: -10..10 */
    ambientLevel(v) { patchState({ ambientLevel: v }); send({ race: JblRace.ambientLevel(v), label: "ambient level", key: "ambientLevel" }); },
    autoOff(on, minutes = store.state.autoOffMinutes) {
      patchState({ autoOff: on, autoOffMinutes: minutes });
      send(actions.jbl.isRace() ? { race: JblRace.autoOff(on, minutes), label: "auto power off", key: "autoOff" } : { p4: JblP4.autoOff(on, minutes), label: "auto power off", key: "autoOff" });
    },
    voiceAware(on, level = store.state.voiceAwareLevel) {
      patchState({ voiceAware: on, voiceAwareLevel: level });
      if (actions.jbl.isRace()) send([{ race: JblRace.voiceAwareLevel(level), label: "VoiceAware level", key: "vaLevel" }, { race: JblRace.voiceAwareOn(on), label: "VoiceAware", key: "vaOn" }]);
      else send({ p4: JblP4.voiceAware(on, level), label: "VoiceAware", key: "voiceAware" });
    },
    spatial(on, mode = store.state.spatialMode) { patchState({ spatial: on, spatialMode: mode }); send({ p4: JblP4.spatial(on, mode), label: "spatial sound", key: "spatial" }); },
    balance(on, b = store.state.balance) {
      patchState({ balanceOn: on, balance: b });
      send(actions.jbl.isRace() ? { race: JblRace.balance(on, b), label: "balance", key: "balance" } : { p4: JblP4.balance(on, b), label: "balance", key: "balance" });
    },
    /** "voice" | "tone" | "off" (Protocol4 models only have on or off: "tone" is off there) */
    prompts(mode) {
      patchState({ prompts: mode });
      send(actions.jbl.isRace() ? { race: JblRace.prompts(mode), label: "voice prompts", key: "prompts" } : { p4: JblP4.prompts(mode === "voice"), label: "voice prompts", key: "prompts" });
    },
    volumeLimit(on) { patchState({ volumeLimit: on }); send({ race: JblRace.volumeLimit(on), label: "volume limiter", key: "volumeLimit" }); },
    inEar(on) { patchState({ inEar: on }); send({ race: JblRace.inEar(on), label: "wear detection", key: "inEar" }); },
    /** key: one of the BUTTONS keys or "btnAnc"; tag: the Protocol4 tag of that button */
    button(key, tag, code) { patchState({ [key]: code }); send({ p4: JblP4.button(tag, code), label: "button", key: "btn" + tag }); },
  },

  /* ---------- Bowers & Wilkins ---------- */
  bw: {
    spec: () => bwSpec(store.model),
    /** "anc" | "ambient" | "off". Changes the preview always, the headphones only for models whose values are known. */
    noise(mode) {
      const M = modelInfo(store.model);
      if (!M.noise.some((n) => n.value === mode)) mode = M.noise[0].value;
      patchState({ noise: mode, ...(actions.bw.spec().ancStyle === "toggle" ? { vptEnabled: mode === "ambient" } : {}) });
      send(BwCmd.noise(actions.bw.spec(), mode));
    },
    vptLevel(level) { patchState({ vptLevel: level }); if (bwSupports(actions.bw.spec(), "passthrough")) send(BwCmd.vptLevel(level)); },
    wear(on) { patchState({ wearSensor: on }); if (bwSupports(actions.bw.spec(), "wear")) send(BwCmd.wear(on)); },
    bass(v) { patchState({ bass: v }); if (bwSupports(actions.bw.spec(), "tone")) send(BwCmd.bass(v)); },
    treble(v) { patchState({ treble: v }); if (bwSupports(actions.bw.spec(), "tone")) send(BwCmd.treble(v)); },
  },

  /* ---------- Huawei FreeBuds ---------- */
  // A request the model may not send (a preview-only model, or a setting it does not have) only moves the preview.
  hw: {
    spec: () => huaweiSpec(store.model),
    tx(req) { if (!huaweiRefusal(actions.hw.spec(), req)) send(req); },
    /** "anc" | "ambient" | "off". A mode the model doesn't have is ignored. */
    noise(mode) {
      const M = modelInfo(store.model);
      if (!M.noise.some((n) => n.value === mode)) return;
      patchState({ noise: mode });
      actions.hw.tx(HwCmd.noise(mode));
    },
    ancLevel(k) { patchState({ ancLevel: k }); if (store.state.noise === "anc") actions.hw.tx(HwCmd.noiseLevel("anc", hwCode(HW_CANCEL, k))); },
    awareLevel(k) { patchState({ awareLevel: k }); if (store.state.noise === "ambient") actions.hw.tx(HwCmd.noiseLevel("ambient", hwCode(HW_AWARE, k))); },
    eq(k) {
      const hit = (actions.hw.spec().presets || []).find(([, key]) => key === k);
      patchState({ eqPreset: k });
      if (hit) actions.hw.tx(HwCmd.eq(hit[0]));
    },
    autoPause(on) { patchState({ autoPause: on }); actions.hw.tx(HwCmd.autoPause(on)); },
    tap(kind, side, k) { patchState({ [kind + side]: k }); actions.hw.tx(HwCmd.tap(kind, side, hwCode(HW_TAPS, k))); },
    hold(side, k) { patchState({ ["hold" + side]: k }); actions.hw.tx(HwCmd.hold(side, hwCode(HW_HOLDS, k))); },
    cycle(side, k) { patchState({ ["cycle" + side]: k }); actions.hw.tx(HwCmd.cycle(side, hwCode(HW_CYCLES, k))); },
    swipe(k) { patchState({ swipe: k }); actions.hw.tx(HwCmd.swipe(hwCode(HW_SWIPES, k))); },
    latency(on) { patchState({ latency: on }); actions.hw.tx(HwCmd.latency(on)); },
    quality(on) { patchState({ preferQuality: on }); actions.hw.tx(HwCmd.quality(on)); },
  },

  /* ---------- Nothing / CMF ---------- */
  // The preview (state and 3D scene) always follows what you pick; the earbuds only receive it on models whose values are documented
  // (the session refuses every other write).
  nt: {
    spec: () => nothingSpec(store.model),
    /** "anc" | "ambient" | "off". A mode the model doesn't have falls back to the first one it does. */
    noise(mode) {
      const M = modelInfo(store.model);
      if (!M.noise.length) return;
      if (!M.noise.some((n) => n.value === mode)) mode = M.noise[0].value;
      patchState({ noise: mode });
      send(NtCmd.noise(actions.nt.spec(), mode, store.state.ancLevel));
    },
    ancLevel(level) {
      patchState({ ancLevel: level, noise: "anc" });
      send(NtCmd.noise(actions.nt.spec(), "anc", level));
    },
    inEar(on) { patchState({ inEar: on }); send(NtCmd.inEar(actions.nt.spec(), on)); },
    latency(on) { patchState({ latency: on }); send(NtCmd.latency(actions.nt.spec(), on)); },
    eqPreset(code) { patchState({ eqPreset: code }); send(NtCmd.eqPreset(actions.nt.spec(), code)); },
    /** bands: [bass, mid, treble] in dB. Selects the Custom preset too. */
    customEq(bands) {
      const sp = actions.nt.spec();
      patchState({ customEq: [...bands], eqPreset: nothingCustomPreset(sp) ?? store.state.eqPreset });
      send(NtCmd.customEq(sp, bands));
    },
    bass(on, level = store.state.bassLevel) { patchState({ bassOn: on, bassLevel: level }); send(NtCmd.bass(actions.nt.spec(), on, level)); },
    spatial(on) { patchState({ spatial: on }); send(NtCmd.spatial(actions.nt.spec(), on)); },
    gesture(side, type, action) { patchState({ [`g${side}${type}`]: action }); send(NtCmd.gesture(actions.nt.spec(), side, type, action)); },
  },

  /* ---------- Google Pixel Buds ---------- */
  // Every request is built from the allow-listed builders and checked again by the session before it is sent.
  google: {
    spec: () => googleSpec(store.model),
    /** "anc" | "ambient" | "adaptive" | "off". A mode the model doesn't have falls back to the first one it does. */
    noise(mode) {
      const M = modelInfo(store.model);
      if (M.noise.length && !M.noise.some((n) => n.value === mode)) mode = M.noise[0].value;
      patchState({ noise: mode });
      if (actions.google.spec().writes) send(GoogleCmd.noise(mode));
    },
    /** ohd | gestures | multipoint | volumeEq | mono | speech */
    flag(key, on) { patchState({ [key]: on }); if (actions.google.spec().writes) send(GoogleCmd.bool(key, on)); },
    hold(left, right) { patchState({ holdLeft: left, holdRight: right }); if (actions.google.spec().writes) send(GoogleCmd.holdGesture(left, right)); },
    /** p: any of { loopActive, loopOff, loopAware, loopAdaptive }. At least two modes must stay on. */
    loop(p) {
      const s = { ...store.state, ...p };
      if ([s.loopActive, s.loopOff, s.loopAware, s.loopAdaptive].filter(Boolean).length < 2) { log("warn", "The hold gesture needs at least two noise modes to switch between"); emit(["loopActive"], "local"); return; }
      patchState(p);
      if (actions.google.spec().writes) send(GoogleCmd.ancLoop({ active: s.loopActive, off: s.loopOff, aware: s.loopAware, adaptive: s.loopAdaptive }));
    },
    /** One band, -6..+6 dB */
    eqBand(key, db) {
      const eq = { ...store.state.eq, [key]: Math.max(-6, Math.min(6, Math.round(db * 2) / 2)) };
      patchState({ eq });
      if (actions.google.spec().writes) send(GoogleCmd.eq(eq));
    },
    eqReset() { const eq = Object.fromEntries(GOOGLE_EQ_BANDS.map((b) => [b.key, 0])); patchState({ eq }); if (actions.google.spec().writes) send(GoogleCmd.eq(eq)); },
    /** -100 (left only) .. 100 (right only) */
    balance(v) { patchState({ balance: v }); if (actions.google.spec().writes) send(GoogleCmd.balance(v)); },
  },

  /* ---------- Bose ---------- */
  bose: {
    spec: () => boseSpec(store.model),
    /** "anc" (High) | "low" | "off". Changes the preview always, the headphones only for models whose values are known. */
    noise(mode) {
      const M = modelInfo(store.model);
      if (M.noise.length && !M.noise.some((n) => n.value === mode)) mode = M.noise[0].value;
      const patch = { noise: mode };
      if (actions.bose.spec().writes.has("cnc")) patch.cnc = { anc: 0, low: 5, off: 10 }[mode];
      patchState(patch);
      send(BoseCmd.noise(actions.bose.spec(), mode));
    },
    /** 700: 0 (strongest) to 10 */
    cnc(step) {
      patchState({ cnc: step, noise: step <= 2 ? "anc" : step >= 8 ? "off" : "low" });
      if (actions.bose.spec().writes.has("cnc")) send(BoseCmd.cnc(step));
    },
    prompts(on) { patchState({ promptsOn: on }); if (actions.bose.spec().writes.has("prompts")) send(BoseCmd.prompts(on, store.state.promptLang)); },
    sidetone(level) { patchState({ sidetone: level }); if (actions.bose.spec().writes.has("sidetone")) send(BoseCmd.sidetone(level)); },
    autoOff(minutes) { patchState({ autoOff: minutes }); if (actions.bose.spec().writes.has("autoOff")) send(BoseCmd.autoOff(minutes)); },
  },

  /* ---------- Realme / OnePlus earbuds ---------- */
  // Every request is built from the allow-listed builders and checked again by the session before it is sent.
  opo: {
    spec: () => opoSpec(store.model),
    /** "anc" | "ambient" | "off". A mode the model doesn't have falls back to the first one it does. */
    noise(mode) {
      const M = modelInfo(store.model), spec = actions.opo.spec();
      if (!M.noise.some((n) => n.value === mode)) mode = M.noise[0]?.value || "off";
      patchState({ noise: mode });
      if (spec.anc) send(OpoCmd.noise(spec, mode, store.state.ancLevel));
    },
    /** "auto" | "low" | "mid" | "high" for models with noise cancelling strengths; also turns noise cancelling on */
    ancLevel(level) {
      const spec = actions.opo.spec();
      patchState({ ancLevel: level, noise: "anc" });
      if (spec.anc) send(OpoCmd.noise(spec, "anc", level));
    },
    /** The modes the touch-and-hold gesture steps through (at least two). */
    cycle(modes) {
      const spec = actions.opo.spec();
      if (modes.length < 2) return;
      patchState({ cycle: [...modes] });
      if (spec.cycle) send(OpoCmd.cycle(spec, modes));
    },
    eq(id) { patchState({ eqPreset: id }); const spec = actions.opo.spec(); if (spec.eq) send(OpoCmd.eq(spec, id)); },
    feature(name, on) {
      const spec = actions.opo.spec();
      patchState({ [name]: on });
      if (opoSupports(spec, name)) send(OpoCmd.feature(spec, name, on));
    },
    gesture(side, type, action) {
      const spec = actions.opo.spec();
      patchState({ gestures: { ...store.state.gestures, [`${side}.${type}`]: action } });
      if (spec.touch.length) send(OpoCmd.gesture(spec, side, type, action));
    },
  },

  /* ---------- Xiaomi / Redmi earbuds ---------- */
  // Every request is built from the allow-listed builders and checked again by the session before it is sent.
  xm: {
    spec: () => xiaomiSpec(store.model),
    /** "anc" | "ambient" | "off". A mode the model doesn't have falls back to the first one it does. */
    noise(mode) {
      const M = modelInfo(store.model), spec = actions.xm.spec();
      if (!M.noise.some((n) => n.value === mode)) mode = M.noise[0]?.value || "off";
      patchState({ noise: mode });
      if (spec.modes.length) send(XmCmd.noise(spec, mode));
    },
    /** target "anc" | "ambient"; key: a key of ANC_STRENGTHS or TRANSPARENCY */
    strength(target, key) {
      patchState(target === "anc" ? { ancStrength: key } : { transStrength: key });
      send(XmCmd.strength(actions.xm.spec(), target, key));
    },
    /** adaptiveAnc | adaptiveSound | autoAnswer | dualConnection */
    flag(name, on) { patchState({ [name]: on }); send(XmCmd.flag(name, on)); },
    wear(on) { patchState({ wear: on }); send(XmCmd.wear(on)); },
    eqPreset(key) { patchState({ eqPreset: key }); send(XmCmd.eqPreset(key)); },
    customEq(bands) { patchState({ customEq: [...bands], eqPreset: "custom" }); send([XmCmd.customEq(bands), XmCmd.eqPreset("custom")]); },
    gesture(type, side, action) {
      patchState({ gestures: { ...store.state.gestures, [`${type}.${side}`]: action } });
      send(XmCmd.gesture(actions.xm.spec(), type, side, action));
    },
    cycle(side, cycle) { patchState(side === "L" ? { cycleL: cycle } : { cycleR: cycle }); send(XmCmd.cycle(side, cycle)); },
  },

  /* ---------- custom EQ presets (stored on this PC) ---------- */
  myPresets() {
    try { return JSON.parse(localStorage.getItem(MY_PRESETS) || "[]").filter((p) => (p.model || "xm6") === store.model); } catch { return []; }
  },
  savePreset(name) {
    const all = (() => { try { return JSON.parse(localStorage.getItem(MY_PRESETS) || "[]"); } catch { return []; } })();
    const list = all.filter((p) => !(p.name === name && (p.model || "xm6") === store.model));
    list.push({ name, model: store.model, bass: store.state.eqBass ?? null, bands: [...store.state.eqBands] });
    localStorage.setItem(MY_PRESETS, JSON.stringify(list));
    emit(["myPresets"]);
  },
  deletePreset(name) {
    const all = (() => { try { return JSON.parse(localStorage.getItem(MY_PRESETS) || "[]"); } catch { return []; } })();
    localStorage.setItem(MY_PRESETS, JSON.stringify(all.filter((p) => !(p.name === name && (p.model || "xm6") === store.model))));
    emit(["myPresets"]);
  },

  /* ---------- connection ---------- */
  listDevices: () => bridge.list(),
  lastDevice: () => knownDevices()[0] || null,
  forget(id) {
    if (store.conn.deviceId === id || pending?.id === id || store.reconnectToken?.id === id) actions.disconnect();
    forgetDevice(id);
  },

  async connect(target, retry = null) {
    if (pending || (retry && retry !== store.reconnectToken)) return false;
    if (!retry) store.reconnectToken = null;
    const id = target.kind === "demo" ? null : deviceId(target);
    const attempt = pending = { id, cancelled: false };
    try {
      return await openConnection(target, attempt);
    } finally { pending = null; }
  },

  async disconnect(silent = false, reason = null, dropped = !!reason) {
    if (!silent) {
      store.reconnectToken = null;
      if (pending) pending.cancelled = true;
    }
    const t = store.transport;
    const s = store.session;
    store.transport = null;
    store.session = null;
    if (s) s.close();
    if (s || !silent || reason) {
      store.logs.length = 0;
      setConn({ status: "idle", kind: null, deviceId: null, name: null, address: null, info: "", error: reason, service: null, failure: null, dropped });
      if (!silent) log("info", "Disconnected");
    }
    if (t) { try { await t.close(); } catch {} }
  },
};

async function openConnection(target, attempt) {
  await actions.disconnect(true);
  if (attempt.cancelled) return false;
  store.logs.length = 0;
  const matched = modelForName(target.name);
  const model = target.kind === "native" ? matched || (target.manualModel && target.model) : target.model;
  if (!Object.hasOwn(MODELS, model) || !["demo", "native", "hid", "webserial"].includes(target.kind) ||
      (target.kind !== "demo" && (target.kind === "hid") !== (MODELS[model].driver === "hid")) ||
      (target.kind === "native" && !matched && MODELS[model].generic)) {
    setConn({ status: "idle", kind: null, name: null, address: null, deviceId: null, failure: null, info: "",
      error: "Choose your exact headset model in the connection window first." });
    return false;
  }
  actions.setModel(model, true);
  const M = modelInfo(model);
  setConn({ status: "connecting", kind: target.kind, name: target.name || null, address: target.address || null, error: null, failure: null, dropped: false, info: target.kind === "hid" ? "Opening the USB dongle…" : "Opening Bluetooth link…" });
  log("info", `Connecting via ${target.kind}`);
  const onInfo = (info) => { if (!attempt.cancelled) { setConn({ info }); log("info", info); } };
  let t;
  try {
    // Models without a working connection: stop before anything is opened or sent.
    if (target.kind !== "demo" && !canConnect(model)) throw new Error("UNSUPPORTED:" + model);
    if (M.driver === "jbl" && target.kind === "native" && M.link === "ble") t = await openBle(target.address, onInfo, { ...M.ble, name: target.name });
    else if (M.driver === "jbl" && target.kind === "webserial" && M.link === "ble") throw new Error("JBL-NEEDS-NATIVE");
    // Bowers & Wilkins: replies come on `response`, requests go to `request` (the optional second "notification"
    // characteristic isn't opened: the shared transport subscribes to one, and settings are read back after each write).
    else if (M.driver === "bw" && target.kind === "native") t = await openBle(target.address, onInfo, { service: M.ble.service, notify: M.ble.response, write: M.ble.request, name: target.name });
    else if (M.driver === "bw" && target.kind === "webserial") throw new Error("BW-NEEDS-NATIVE");
    else if (target.kind === "native") t = await openNative(target.address, onInfo, M.uuids);
    else if (target.kind === "webserial") t = await openWebSerial(M.uuids);
    else if (target.kind === "hid") t = await openHid(model);
    else t = openDemo(model);
  } catch (e) {
    if (attempt.cancelled) return false;
    setConn({ status: "idle", error: friendlyError(e), failure: connectionFailure(e.message), info: "" });
    log("err", "Connect failed: " + e.message);
    return false;
  }
  if (attempt.cancelled) { await t.close(); return false; }
  store.transport = t;
  const s = new DRIVER_SESSION[M.driver](t, model);
  store.session = s;
  store.known = s.known;
  s.on("log", (l) => { if (store.session === s) log(l.kind, l.text); });
  s.on("state", ({ patch, fromDevice }) => {
    if (store.session !== s || !fromDevice) return;
    if (attempt.id) {
      try { rememberReadings(attempt.id, model, s, patch); } catch { /* local storage unavailable */ }
    }
    patchState(patch, "device");
  });
  // JBL: a headset only talks to one controller at a time. No answer at all usually means the phone app has it.
  if (M.driver === "jbl" && target.kind !== "demo") s.on("busy", () => { if (store.session === s) actions.disconnect(true, JBL_BUSY); });
  t.onClose && t.onClose((why) => {
    if (store.session !== s) return;
    log("warn", "Link closed: " + why);
    // Some changes (like connection priority) make the headset drop and rejoin: follow it back.
    if (target.kind === "native") { actions.disconnect(true, null, true); autoReconnect(target); }
    else actions.disconnect(true, "The headphones disconnected");
  });
  try { rememberDevice(target, model); } catch { /* connection still works without history */ }
  store.reconnectToken = null;
  setConn({ status: "connected", deviceId: attempt.id, service: t.service || null, info: "", name: target.name || (target.kind === "demo" ? `${M.name} (demo)` : M.name) });
  s.start();
  return true;
}

Object.assign(actions, extraActions({ store, patchState, send }));

/** Try to rejoin a headset that dropped the link, a few times with growing gaps. */
async function autoReconnect(target) {
  const token = (store.reconnectToken = { id: deviceId(target) });
  for (const wait of [2500, 5000, 9000, 15000]) {
    setConn({ status: "idle", error: null, info: "Reconnecting…" });
    await new Promise((r) => setTimeout(r, wait));
    if (store.reconnectToken !== token || store.conn.status === "connected") return;
    log("info", "Reconnecting"); // names and addresses stay out of the log: it can go into a public report
    if (await actions.connect(target, token) || store.reconnectToken !== token) return;
  }
  if (store.reconnectToken === token) {
    store.reconnectToken = null;
    setConn({ status: "idle", info: "", error: "The headphones disconnected. Press Connect when they're back." });
  }
}

const JBL_BUSY = "Close the JBL Headphones app on your phone, then try again.";
/** Bluetooth addresses are not logged in full. */

function friendlyError(e) {
  const m = String(e && e.message || e);
  if (m.startsWith("UNSUPPORTED:")) return `Not supported yet. ${unsupportedReason(m.slice(12))} Nothing was sent to it.`;
  if (m === "JBL-NEEDS-NATIVE") return "JBL headphones need the desktop app's Bluetooth LE bridge (Windows).";
  if (store.model && isJbl(store.model) && /UNREACHABLE|BUSY|GATT|access|denied|refused|timed out|failed to respond/i.test(m)) return JBL_BUSY + " If that doesn't help, check that they are on, nearby and paired with this PC.";
  if (store.model && isNothing(store.model) && /UNREACHABLE|BUSY|refused|denied|timed out|failed to respond|10060|10061/i.test(m)) return "The earbuds didn't answer. Take them out of the case (or open the lid), and close the Nothing X app on your phone, which holds the control channel. Then check they are paired with this PC.";
  if (m === "BW-NEEDS-NATIVE") return "Bowers & Wilkins headphones need the desktop app's Bluetooth LE bridge (Windows).";
  if (/failed to respond|timed out|10060|UNREACHABLE/i.test(m) && modelInfo(store.model).driver === "bw") return "The headphones didn't answer. Make sure they're on, nearby, paired with this PC, and not connected to the Bowers & Wilkins Music app on your phone.";
  if (/failed to respond|timed out|10060|UNREACHABLE/i.test(m) && modelInfo(store.model).driver === "huawei") return "The earbuds didn't answer. Take them out of the case, make sure they are paired with this PC, and close Huawei AI Life on your phone if it is connected.";
  if (/failed to respond|timed out|10060|UNREACHABLE|refused|10061/i.test(m) && modelInfo(store.model).driver === "google") return "The earbuds didn't answer. Take them out of the case, make sure they are paired with this PC, and close the Pixel Buds app on your phone.";
  if (/failed to respond|timed out|10060|UNREACHABLE|refused|10061/i.test(m) && modelInfo(store.model).driver === "bose") return "The headphones didn't answer. Make sure they are on, paired with this PC, and not connected to the Bose Music app on your phone (a Bose headset only talks to one app at a time).";
  if (store.model && isOpo(store.model) && /failed to respond|timed out|10060|UNREACHABLE|refused|10061/i.test(m)) return "The earbuds didn't answer. Take them out of the case (or open the lid), pair them with this PC, and close the Realme Link or HeyMelody app on your phone, which keeps its own connection to them.";
  if (/^BUSY/.test(m)) return "Another app on this PC already has the headphones' control channel open. Close it (or the other copy of this app) and try again.";
  if (/failed to respond|timed out|10060/i.test(m)) return modelInfo(store.model).kind === "earbuds"
    ? `The earbuds didn't answer. Take them out of the case (or open the lid) and make sure the ${modelInfo(store.model).brand === "Samsung" ? "Galaxy Wearable" : "soundcore"} app on your phone isn't connected.`
    : "The headphones didn't answer. Make sure they're on, nearby, and not busy with the Sony app on your phone.";
  if (/refused|10061/i.test(m)) return "The headphones refused the connection. Try turning Bluetooth off and on, or re-pair them.";
  if (/No port selected|NotFoundError/i.test(m)) return "No Bluetooth serial port was chosen.";
  return m;
}
