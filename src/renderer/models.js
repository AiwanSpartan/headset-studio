// The two supported headsets and the small amount of glue that lets shared UI (device card, noise
// dock, 3D effects, shortcuts) talk about either one in the same terms.

export const MODELS = {
  xm6: {
    id: "xm6",
    name: "WH-1000XM6",
    brand: "Sony",
    kind: "headphones",
    uuids: ["956c7b26-d49a-4ba8-b03f-b17d393cb6e2", "96cc203e-5068-46ad-b32d-e316f5e069ba"],
    match: /WH-1000XM6/i,
    family: /^(LE_)?(WH|WF|WI)-|LinkBuds|^ULT (WEAR|FIELD)/i,
    noise: [
      { value: "anc", label: "Noise cancelling", icon: "anc", hint: "Blocking outside sound" },
      { value: "ambient", label: "Ambient", icon: "ambient", hint: "Letting the world in" },
      { value: "off", label: "Off", icon: "off", hint: "Pass-through off" },
    ],
  },
  liberty: {
    id: "liberty",
    name: "Liberty 4 NC",
    brand: "soundcore",
    kind: "earbuds",
    uuids: ["0cf12d31-fac3-4553-bd80-d6832e7b3947", "00001101-0000-1000-8000-00805f9b34fb"],
    match: /Liberty 4 NC/i,
    family: /soundcore|Liberty|^Space|^Life|^Sport X/i,
    noise: [
      { value: "anc", label: "Noise cancelling", icon: "anc", hint: "Blocking outside sound" },
      { value: "ambient", label: "Transparency", icon: "ambient", hint: "Hearing your surroundings" },
      { value: "off", label: "Normal", icon: "off", hint: "No processing" },
    ],
  },
};

export function modelForName(name = "") {
  if (MODELS.liberty.match.test(name) || MODELS.liberty.family.test(name)) return "liberty";
  return "xm6";
}

const SC_TO_GENERIC = { nc: "anc", transparency: "ambient", normal: "off" };
export const GENERIC_TO_SC = { anc: "nc", ambient: "transparency", off: "normal" };

/** "anc" | "ambient" | "off" (| "wind" on Sony) for either model. */
export function noiseOf(model, s) {
  return model === "liberty" ? SC_TO_GENERIC[s.ambient] || "anc" : s.noiseMode;
}

/** { pct, charging, parts } where parts lists per-bud levels for earbuds. */
export function batteryOf(model, s) {
  if (model === "liberty") {
    const lv = (v) => (v == null ? null : Math.max(0, Math.min(5, v)) * 20);
    const L = lv(s.batteryL), R = lv(s.batteryR), C = lv(s.caseBattery);
    const buds = [L, R].filter((v) => v != null);
    return { pct: buds.length ? Math.min(...buds) : null, charging: !!(s.chargingL || s.chargingR), parts: { L, R, C } };
  }
  return { pct: s.battery, charging: !!s.charging, parts: null };
}

/** State in the shape the 3D effects understand (they were written for the Sony fields). */
export function sceneState(model, s) {
  if (model !== "liberty") return s;
  return {
    ...s,
    noiseMode: noiseOf(model, s),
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
