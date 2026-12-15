// Device catalogue.
//
// A *driver* is a protocol family: how the app talks to the headset, which settings panels it shows and
// how its state maps onto the shared UI (device card, noise dock, 3D effects).
// A *model* is one product: its name, how to recognise it from the Bluetooth name, which driver and 3D
// scene it uses, and whether its support is "verified" on real hardware or still "experimental".
//
// Adding a headset that speaks an existing protocol is one entry in MODELS. A new protocol needs a driver
// here plus its session (src/protocol/...), demo device and panels (see the DRIVER_* maps in store.js,
// transports.js and main.js).

export const DRIVERS = {
  sony: {
    id: "sony",
    label: "Sony",
    uuids: ["956c7b26-d49a-4ba8-b03f-b17d393cb6e2", "96cc203e-5068-46ad-b32d-e316f5e069ba"],
    family: /^(LE_)?(WH|WF|WI)-|LinkBuds|^ULT (WEAR|FIELD)|^INZONE/i,
    noise: [
      { value: "anc", label: "Noise cancelling", icon: "anc", hint: "Blocking outside sound" },
      { value: "ambient", label: "Ambient", icon: "ambient", hint: "Letting the world in" },
      { value: "off", label: "Off", icon: "off", hint: "Pass-through off" },
    ],
  },
  soundcore: {
    id: "soundcore",
    label: "soundcore",
    uuids: ["0cf12d31-fac3-4553-bd80-d6832e7b3947", "00001101-0000-1000-8000-00805f9b34fb"],
    family: /soundcore|Liberty|^Space|^Life|^Sport X/i,
    noise: [
      { value: "anc", label: "Noise cancelling", icon: "anc", hint: "Blocking outside sound" },
      { value: "ambient", label: "Transparency", icon: "ambient", hint: "Hearing your surroundings" },
      { value: "off", label: "Normal", icon: "off", hint: "No processing" },
    ],
  },
};

const model = (m) => ({ ...DRIVERS[m.driver], ...m, driverLabel: DRIVERS[m.driver].label });

export const MODELS = {
  xm6: model({
    id: "xm6", name: "WH-1000XM6", brand: "Sony", kind: "headphones", driver: "sony", scene: "overear",
    match: /WH-1000XM6/i, status: "verified", preview: true,
  }),
  liberty: model({
    id: "liberty", name: "Liberty 4 NC", brand: "soundcore", kind: "earbuds", driver: "soundcore", scene: "earbuds",
    match: /Liberty 4 NC/i, status: "verified", preview: true,
  }),
  // Same Sony protocol family (v2: XM5 generation and later). The driver reads each headset's EQ layout,
  // auto-off options and setting slots, and both noise-control variants (0x15/0x17 and the XM6's 0x19).
  // Experimental until someone confirms them on real hardware via "Report my device".
  xm5: model({ id: "xm5", name: "WH-1000XM5", brand: "Sony", kind: "headphones", driver: "sony", scene: "overear", match: /WH-1000XM5/i, status: "experimental" }),
  xm4: model({ id: "xm4", name: "WH-1000XM4", brand: "Sony", kind: "headphones", driver: "sony", scene: "overear-xm4", match: /WH-1000XM4/i, status: "experimental", preview: true }),
  wfxm5: model({ id: "wfxm5", name: "WF-1000XM5", brand: "Sony", kind: "earbuds", driver: "sony", scene: "sony-wfxm5", match: /WF-1000XM5/i, status: "experimental" }),
  wfxm4: model({ id: "wfxm4", name: "WF-1000XM4", brand: "Sony", kind: "earbuds", driver: "sony", scene: "sony-wfxm4", match: /WF-1000XM4/i, status: "experimental" }),
  linkbudss: model({ id: "linkbudss", name: "LinkBuds S", brand: "Sony", kind: "earbuds", driver: "sony", scene: "sony-linkbuds", match: /LinkBuds S\b/i, status: "experimental" }),
  // Any other Sony headset: settings it doesn't report stay hidden or inert.
  "sony-generic": model({
    id: "sony-generic", name: "Sony headphones", brand: "Sony", kind: "headphones", driver: "sony", scene: "overear",
    match: null, status: "experimental", generic: true,
  }),
  "sony-generic-buds": model({
    id: "sony-generic-buds", name: "Sony earbuds", brand: "Sony", kind: "earbuds", driver: "sony", scene: "sony-wfxm5",
    match: null, status: "experimental", generic: true,
  }),
};

export const DEFAULT_MODEL = "xm6";
export const modelInfo = (id) => MODELS[id] || MODELS[DEFAULT_MODEL];
export const driverOf = (id) => modelInfo(id).driver;
export const isSoundcore = (id) => driverOf(id) === "soundcore";
export const sceneOf = (id) => modelInfo(id).scene;
/** Every 3D scene some model uses. */
export const allScenes = () => [...new Set(Object.values(MODELS).map((m) => m.scene))];
/** Models people can preview or demo without a headset. */
export const previewModels = () => Object.values(MODELS).filter((m) => m.preview);

/** Best model for a Bluetooth device name: an exact product first, then the generic entry of its family. */
export function modelForName(name = "") {
  const exact = Object.values(MODELS).find((m) => m.match && m.match.test(name));
  if (exact) return exact.id;
  if (DRIVERS.soundcore.family.test(name)) return "liberty";
  if (DRIVERS.sony.family.test(name)) return looksLikeEarbuds(name) ? "sony-generic-buds" : "sony-generic";
  return DEFAULT_MODEL;
}
/** 3 = a known product, 2 = a known family, 0 = something else. Used to sort the device list. */
export function matchScore(name = "") {
  if (Object.values(MODELS).some((m) => m.match && m.match.test(name))) return 3;
  return Object.values(DRIVERS).some((d) => d.family.test(name)) ? 2 : 0;
}
/** For a paired device: is it likely earbuds? (icons only) */
export const looksLikeEarbuds = (name = "") => /^(LE_)?WF-|LinkBuds|Liberty|Buds|Space A|Sport X/i.test(name);

const SC_TO_GENERIC = { nc: "anc", transparency: "ambient", normal: "off" };
export const GENERIC_TO_SC = { anc: "nc", ambient: "transparency", off: "normal" };

/** "anc" | "ambient" | "off" (| "wind" on Sony) for any model. */
export function noiseOf(id, s) {
  return isSoundcore(id) ? SC_TO_GENERIC[s.ambient] || "anc" : s.noiseMode;
}

/** { pct, charging, parts } where parts lists per-bud levels for earbuds. */
export function batteryOf(id, s) {
  if (isSoundcore(id)) {
    const lv = (v) => (v == null ? null : Math.max(0, Math.min(5, v)) * 20);
    const L = lv(s.batteryL), R = lv(s.batteryR), C = lv(s.caseBattery);
    const buds = [L, R].filter((v) => v != null);
    return { pct: buds.length ? Math.min(...buds) : null, charging: !!(s.chargingL || s.chargingR), parts: { L, R, C } };
  }
  return { pct: s.battery, charging: !!s.charging, parts: null };
}

/** State in the shape the 3D effects understand (they were written for the Sony fields). */
export function sceneState(id, s) {
  if (!isSoundcore(id)) return s;
  return {
    ...s,
    noiseMode: noiseOf(id, s),
    ambientLevel: 14,
    focusVoice: s.ambient === "transparency" && s.transparency === 1,
    eqBands: (s.eqBands || []).map((v) => v / 6), // tenths of dB -> roughly the Sony -10..10 scale
    eqBass: null,
    dsee: !!s.surround,
    multipoint: !!s.dualConnections,
    touchPanel: !s.touchLock,
    s2c: false,
  };
}
