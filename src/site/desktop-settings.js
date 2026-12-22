// Build-time projection of the actual controls in src/renderer/ui/*-panels.js.
// Keep a single key per adjustable feature, regardless of the number of values.
// Capabilities are an upper bound: some appear only after a firmware reply.
import { sonyHas, sonySpecOf } from "../protocol/sony-models.js";
import { scHas, scSpecOf } from "../protocol/soundcore/models.js";
import { eqPresetsFor } from "../protocol/soundcore/layouts.js";
import * as samsung from "../protocol/samsung/commands.js";
import * as jbl from "../protocol/jbl/commands.js";
import * as bw from "../protocol/bw/commands.js";
import * as nothing from "../protocol/nothing/commands.js";
import * as huawei from "../protocol/huawei/commands.js";
import * as google from "../protocol/google/commands.js";
import * as bose from "../protocol/bose/commands.js";
import * as opo from "../protocol/opo/commands.js";
import * as sennheiser from "../protocol/sennheiser/commands.js";
import * as earfun from "../protocol/earfun/commands.js";
import { HID_SPECS } from "../protocol/hid/specs.js";

export const demoOnly = (m) => !!m.demoOnly || m.link === null;

export const labels = {
  noise: "Noise cancelling and transparency", strength: "Noise cancelling strength", ambient: "Ambient sound level",
  wind: "Wind noise reduction", voice: "Voice focus", autoAmbient: "Automatic ambient sound",
  eq: "EQ presets", custom: "Custom EQ", tone: "Bass and treble", bass: "Bass enhancement",
  dsee: "DSEE upscaling", quality: "Sound or connection priority", hd: "High-resolution audio",
  spatial: "Spatial audio", surround: "Virtual surround", position: "Sound position", volumeEq: "Volume EQ",
  balance: "Left/right balance", mono: "Mono audio", latency: "Low latency mode", volume: "Volume boost",
  conversation: "Conversation detection", side: "Hear your voice during calls",
  wear: "Wear detection and auto pause", timer: "Auto power off", power: "Remote power off",
  limit: "Volume limit", dual: "Multipoint connection", switch: "Seamless switching",
  gestures: "Button or gesture assignments", lock: "Touch controls on/off", cycle: "Noise mode cycle",
  sensitivity: "Touch sensitivity", style: "Voice prompt style",
  lights: "Headset lights", micLed: "Mic mute light brightness",
  quick: "Quick Access", assistant: "Voice assistant", prompts: "Voice prompts", promptVolume: "Guidance volume",
  answer: "Auto-answer calls", firmware: "Firmware updates", language: "Voice prompt language", find: "Find earbuds",
  fit: "Ear tip fit test", tracking: "Head tracking", head: "Head gestures", le: "LE Audio",
  safe: "Listening exposure alerts", name: "Device name", adaptive: "Adaptive Sound Control by activity",
  optimizer: "Noise cancelling calibration", audio360: "360 Reality Audio setup", services: "Service Link",
  autoPlay: "Auto Play routines", bgm: "Background music effects", wide: "Wide area tap",
  adaptiveVolume: "Adaptive volume", cinema: "360 Upmix for Cinema", hearid: "HearID hearing profile",
  sounds: "Relaxation sounds", health: "Heart rate tracking", leak: "Sound leak compensation",
  touchTone: "Touch tone", wearTone: "Wearing tone", lowBattery: "Low battery prompt",
  notifications: "Read notifications aloud", one: "Noise control with one bud", edge: "Double-tap edge for volume",
  loud: "Extra ambient volume", clear: "Extra clear calls", siren: "Siren detection", commands: "Voice commands",
  case: "Charging case settings", sharing: "Audio sharing", wake: "Assistant wake word",
  bedtime: "Bedtime mode with Pixel Watch",
  video: "Smart Audio & Video", personifi: "Personi-Fi hearing profile", connections: "Manage paired devices",
  action: "Shortcut button", favorites: "Noise cancelling favourites", personal: "Personal sound profile",
  dial: "Charging case dial", golden: "Golden Sound profile", advanced: "Advanced EQ",
  profiles: "Headset Studio’s 14 EQ profiles for music, TV, films, videos and games",
};

// A falsey value omits the setting. A string specifies exactly what the panel offers.
const settings = (items) => Object.fromEntries(Object.entries(items)
  .filter(([, value]) => value)
  .map(([key, value]) => [key, typeof value === "string" ? value : labels[key]]));
const modes = (m) => m.noise.map((item) => item.label).join(" / ");
const countEQ = (n) => `${n} EQ presets`;

const controls = {
  hid(m) {
    const spec = HID_SPECS[m.id];
    const eq = spec.eq;
    return settings({
      noise: spec.noise && modes(m), eq: eq && eq.presets.length > 0 && countEQ(eq.presets.length),
      custom: eq && eq.bands.length > 0 && `${eq.bands.length}-band EQ (${eq.min} to +${eq.max} dB)`,
      side: spec.sidetone && "Sidetone", timer: spec.inactive && "Turn off when idle", lights: spec.lights, micLed: spec.micLed, prompts: spec.voicePrompts,
    });
  },
  sennheiser(m) {
    const spec = sennheiser.specOf(m.id);
    if (spec.readOnly) return {};
    const has = (key) => spec.extras.includes(key);
    return settings({
      noise: modes(m), ambient: spec.levelStep > 1 ? "Transparency level in quarter steps" : "Transparency level 0–100%",
      strength: has("adaptive") && "Adaptive noise cancelling on or off", wind: true, custom: "Five-band EQ (±6 dB)", bass: "Bass boost on or off",
      wear: has("onHead") ? "Smart pause and on-head detection" : "Smart pause", lock: true, answer: true,
    });
  },
  earfun(m) {
    const spec = earfun.specOf(m.id);
    if (spec.readOnly) return {};
    const has = (key) => spec.features.includes(key);
    return settings({
      noise: modes(m), strength: has("modes") && "Five noise cancelling types and two transparency types",
      custom: `${spec.bands.length}-band EQ (±6 dB), write only`, latency: "Game mode",
      lock: has("touch"), wear: has("inEar") && "In-ear detection", promptVolume: has("prompt"),
    });
  },
  sony(m) {
    const has = (key) => sonyHas(m.id, key);
    const v1 = sonySpecOf(m.id)?.dialect === "v1";
    return settings({
      noise: has("noise") && modes(m), ambient: has("noise") && "Ambient level 0–20 and voice focus",
      autoAmbient: m.id === "xm6" && "Auto Ambient Sound with three sensitivity levels", wind: has("wind"),
      eq: has("eqFull") || has("eqSimple"),
      custom: has("eqFull") && (m.id === "xm6" || m.id === "wfxm6" ? "10-band EQ, −6 to +6" : "Custom bands and Clear Bass when reported"),
      dsee: has("dsee"), quality: has("quality"), surround: has("surround"), position: has("position"),
      conversation: has("s2c") && "Speak-to-Chat sensitivity and timeout", lock: has("touch"),
      gestures: (has("buttons") && "Left and right earbud assignments") || (v1 && has("ncButton") && "NC button function"),
      cycle: !v1 && has("ncButton"), quick: has("quick") && "Quick Access on double and triple tap",
      assistant: has("assistant"), side: has("captureVoice"), dual: has("multipoint"),
      wear: has("pauseOff"), timer: has("autoOff"), power: has("powerOff"), prompts: has("voiceGuide"),
      promptVolume: has("voiceGuide") && !v1 && "Guidance volume, −2 to +2", profiles: has("eqFull"),
    });
  },
  soundcore(m) {
    const has = (key) => scHas(m.id, key);
    // HearID and dual connection have status indicators only.
    return settings({
      noise: has("noise") && modes(m),
      strength: (has("ncStrength") && "Adaptive ANC, five manual levels and transport modes") || (has("ncLegacy") && "Transport, outdoor and indoor ANC"),
      voice: has("transVocal") && "Vocal transparency", wind: has("wind"),
      eq: has("presets") && countEQ(eqPresetsFor(scSpecOf(m.id).layout).length),
      custom: has("eq") && "8-band EQ, ±6 dB in 0.1 dB steps", hd: has("ldac") && "LDAC",
      spatial: has("surround") && "3D surround", leak: has("soundLeak"), latency: has("gaming"),
      gestures: has("buttons") && "Single, double, triple and long press per bud", cycle: has("cycle"),
      lock: has("touchLock"), touchTone: has("touchTone"), wear: has("wearing"), wearTone: has("wearingTone"),
      lowBattery: has("lowBattery"), timer: has("autoOff"), limit: has("volumeLimit") && "75–100 dB cap and reading interval",
      profiles: has("eq"),
    });
  },
  samsung(m) {
    const spec = samsung.specOf(m.id);
    const has = (key) => samsung.supports(spec, key);
    return settings({
      noise: modes(m), strength: has("ancLevels") && "Low or high ANC", one: has("ancOneBud"),
      ambient: has("ambientCustom") ? "Ambient level per ear and tone" : has("ambientVolume"),
      voice: has("voiceFocus"), loud: has("extraLoud"),
      conversation: has("detectConv") && "Voice detect with 5, 10 or 15 second delay",
      eq: has("eq") && countEQ(samsung.EQ_PRESETS.length), custom: has("customEq") && "9-band EQ, ±10 dB",
      balance: has("stereoBalance") && "Left/right balance, 0–32", side: has("sidetone"), clear: has("extraClearCall"), latency: has("gameMode"),
      lock: has("touchLock"), gestures: has("advTouch") ? "Tap, hold and call controls with per-ear hold actions" : "Left and right hold actions",
      edge: has("doubleTapVolume"), cycle: has("cycle"), switch: has("seamless"),
    });
  },
  jbl(m) {
    const spec = jbl.specOf(m.id);
    const has = (key) => jbl.staticHas(spec, key);
    return settings({
      noise: has("noise") && modes(m), ambient: has("ambientLevel") && "Ambient Aware level, −10 to +10",
      side: has("voiceAware") && "VoiceAware with three levels", spatial: has("spatial") && "Movie, music or game spatial sound",
      balance: has("balance"), gestures: has("buttons") && "Button assignments", cycle: has("ancButton"),
      timer: has("autoOff") && "Auto-off after 30, 60 or 120 minutes", prompts: has("prompts") && (spec.protocol === "race" ? "Voice, tone or silent prompts" : "Voice prompts on/off"),
      limit: has("volumeLimit"), wear: has("inEar"),
    });
  },
  bw(m) {
    const spec = bw.specOf(m.id);
    return settings({
      noise: spec.anc && (spec.vpt ? "ANC on/off and three pass-through levels" : modes(m)),
      tone: spec.tone && "Bass and treble, −60 to +60 in steps of 5", wear: !!spec.wear,
    });
  },
  nothing(m) {
    const spec = nothing.specOf(m.id);
    const has = (key) => nothing.canWrite(spec, key);
    return settings({
      noise: has("noise") && modes(m), strength: has("noise") && spec.levels.length > 1 && `ANC levels · ${spec.levels.join(", ")}`,
      eq: has("eq") && countEQ(spec.presets.filter((p) => !p.custom).length),
      custom: has("customEq") && "3-band EQ, ±6 dB", bass: has("bass") && "Five bass levels",
      spatial: has("spatial"), latency: has("latency"), wear: has("inEar"),
      gestures: has("gestures") && (m.id === "nothingear1" ? "Triple taps and left hold" : "Double and triple taps, hold and double hold per ear"),
    });
  },
  huawei(m) {
    const spec = huawei.specOf(m.id);
    const has = (key) => huawei.supports(spec, key);
    const gestures = ["double", "triple", "hold", "swipe"].filter(has);
    return settings({
      noise: has("anc") && modes(m), strength: has("ancLevels") && (has("ancDynamic") ? "Three ANC levels and dynamic mode" : "Three ANC levels"),
      voice: has("voiceBoost"), eq: has("eq") && countEQ(spec.presets.length), quality: has("quality"),
      latency: has("latency"), wear: has("autoPause"), cycle: has("cycle"),
      gestures: gestures.length && `Assignments for ${gestures.map((g) => ({ double: "double tap", triple: "triple tap" })[g] || g).join(", ")}`,
    });
  },
  google(m) {
    const has = (key) => google.supports(google.specOf(m.id), key);
    return settings({
      noise: has("noise") && modes(m), conversation: has("speech"), custom: has("eq") && "5-band EQ, ±6 dB in 0.5 dB steps",
      volumeEq: has("volumeEq"), balance: has("balance"), mono: has("mono"), lock: has("gestures"),
      gestures: has("holdGesture") && "Noise control or assistant per ear", cycle: has("ancLoop"),
      wear: has("ohd"), dual: has("multipoint"),
    });
  },
  bose(m) {
    const has = (key) => bose.supports(bose.specOf(m.id), key);
    return settings({
      noise: has("noise") && (has("cnc") ? "Noise cancelling level 0–10" : "High, low or no noise cancelling"),
      side: has("sidetone") && "Self Voice with three levels or off", prompts: has("prompts"),
      timer: has("autoOff") && "Auto-off after 5, 20, 40, 60 or 180 minutes, or never",
    });
  },
  opo(m) {
    const spec = opo.specOf(m.id);
    const has = (key) => opo.supports(spec, key);
    return settings({
      noise: has("anc") && modes(m), strength: spec.anc?.levels && "Automatic, low, medium or high ANC",
      eq: has("eq") && countEQ(spec.eq.length), spatial: has("spatial"), bass: has("dynamicBass"),
      volume: has("volumeEnhancer"), wind: has("windNoise"), hd: has("hiRes"), latency: has("gameMode"),
      gestures: has("touch") && `Assignments for ${spec.touch.map(({ type }) => ["hold", "swipe"].includes(type) ? type : type + " tap").join(", ")}`,
      cycle: has("cycle"), wear: has("inEar"), answer: has("autoAnswer"), dual: has("dualConnection"),
    });
  },
};

export function desktopSettings(m) {
  return demoOnly(m) ? {} : controls[m.driver](m);
}
