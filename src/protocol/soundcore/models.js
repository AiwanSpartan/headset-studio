// Which soundcore models the app knows, and what each one can do.
//
// soundcore models do not share one state packet: every model has its own byte layout. This table maps each
// catalogue id (src/renderer/models.js) to the layout the app can parse for it. Facts (offsets, command ids,
// test vectors) come from the OpenSCQ30 project (GPL-3.0, https://github.com/Oppzippy/OpenSCQ30) and were
// re-implemented here; no code was copied.
//
//   layout "a3947": Liberty 4 NC             (verified on hardware by the project owner)
//   layout "a3953": Liberty 4                (OpenSCQ30 a3953, real captures in its tests)
//   layout "a3028": Life Q30, Life Q35       (OpenSCQ30 a3028 / a3027, byte-exact tests for sound modes and EQ)
//   layout "a3949": P20i, R50i               (OpenSCQ30 a3949, real captures in its tests)
//   layout "a3004": Q20i                     (OpenSCQ30 a3004 packet definition; no capture, the demo packet is made up from it)
//
// `demoOnly` models have no usable protocol evidence: the catalogue shows them with a simulated device
// (using the layout named here for the demo) and refuses to open a real connection, so nothing is ever sent.

const ALL = [
  "noise", "ncStrength", "wind", "transVocal", "eq", "presets", "hearId", "ldac", "surround", "soundLeak", "gaming",
  "buttons", "touchTone", "touchLock", "cycle", "wearing", "wearingTone", "lowBattery", "autoOff", "volumeLimit",
  "buds", "case", "dual",
];

export const SC_SPECS = {
  liberty: { code: "A3947", layout: "a3947", caps: ALL },
  liberty4: {
    code: "A3953", layout: "a3953",
    caps: ["noise", "wind", "eq", "presets", "hearId", "ldac", "cycle", "autoOff", "buds", "case", "dual"],
  },
  lifeq30: { code: "A3028", layout: "a3028", headphones: true, caps: ["noise", "ncLegacy", "eq", "presets", "autoOff"] },
  lifeq35: { code: "A3027", layout: "a3028", headphones: true, caps: ["noise", "ncLegacy", "eq", "presets"] },

  p20i: { code: "A3949", layout: "a3949", caps: ["presets", "gaming", "touchTone", "buds"] },
  q20i: { code: "A3004", layout: "a3004", headphones: true, caps: ["noise", "eq", "presets"] },

  // No per-model source the app can parse yet: demo only.
  liberty4pro: { code: "A3954", layout: "a3953", demoOnly: true, caps: ["noise", "wind", "eq", "presets", "ldac", "cycle", "buds", "case"] },
  liberty3pro: { code: "A3952", layout: "a3953", demoOnly: true, caps: ["noise", "wind", "eq", "presets", "ldac", "cycle", "buds", "case"] },
  spaceone: { code: "A3035", layout: "a3028", headphones: true, demoOnly: true, caps: ["noise", "ncLegacy", "eq", "presets", "autoOff"] },
  spaceonepro: { code: "A3062", layout: "a3028", headphones: true, demoOnly: true, caps: ["noise", "ncLegacy", "eq", "presets", "autoOff"] },
  spaceq45: { code: "A3040", layout: "a3028", headphones: true, demoOnly: true, caps: ["noise", "ncLegacy", "eq", "presets", "autoOff"] },
  "soundcore-generic": { code: null, layout: "a3947", demoOnly: true, caps: ALL },
};

/** Noise-cancelling sub-modes of the older headphone layout (Life Q30/Q35, Space range). */
export const NC_MODES_LEGACY = [
  { code: 0, label: "Transport" }, { code: 1, label: "Outdoor" }, { code: 2, label: "Indoor" },
];

export const scSpecOf = (id) => SC_SPECS[id] || SC_SPECS.liberty;
export const scHas = (id, cap) => scSpecOf(id).caps.includes(cap);
export const scDemoOnly = (id) => !!scSpecOf(id).demoOnly;
