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

import { SPECS, UUID as SAMSUNG_UUID } from "../protocol/samsung/commands.js";
import { JBL_MODELS, UUID as JBL_UUID } from "../protocol/jbl/commands.js";
import { BLE as BW_BLE } from "../protocol/bw/commands.js";
import { SPECS as HUAWEI_SPECS, UUID as HUAWEI_UUID } from "../protocol/huawei/commands.js";
import { SPECS as NOTHING_SPECS, UUID as NOTHING_UUID, hasNoise as nothingHasNoise } from "../protocol/nothing/commands.js";
import { UUID as GOOGLE_UUID } from "../protocol/google/commands.js";
import { UUID as BOSE_UUID } from "../protocol/bose/commands.js";
import { SPECS as XM_SPECS, UUID as XM_UUID, REAL_LINK as XM_REAL_LINK } from "../protocol/xiaomi/commands.js";
import { SPECS as OPO_SPECS, UUID as OPO_UUID } from "../protocol/opo/commands.js";
import { SONY_SPECS } from "../protocol/sony-models.js";
import { SC_SPECS } from "../protocol/soundcore/models.js";
import { EXTRA_DRIVERS, EXTRA_BRANDS, extraModels, extraFamily } from "./models-extra.js";
import { demoOnly, desktopSettings } from "../site/desktop-settings.js";
import { GAMING_DRIVER, GAMING_BRANDS, gamingModels } from "./models-gaming.js";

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
  // Samsung Galaxy Buds. The original Buds, Buds+/Live/Pro and Buds2 or later use three different RFCOMM services,
  // so each model below lists its own (in the order to try); this list is the fallback for an unrecognised Galaxy Buds.
  samsung: {
    id: "samsung",
    label: "Samsung",
    uuids: [SAMSUNG_UUID.modern, SAMSUNG_UUID.standard, SAMSUNG_UUID.legacy],
    family: /Galaxy Buds/i,
    noise: [
      { value: "anc", label: "Active noise canceling", icon: "anc", hint: "Blocking outside sound" },
      { value: "ambient", label: "Ambient sound", icon: "ambient", hint: "Hearing your surroundings" },
      { value: "off", label: "Off", icon: "off", hint: "No processing" },
    ],
  },
  // JBL headphones and earbuds. Two control protocols: Protocol4 over Bluetooth LE (2024 and later) and Airoha RACE over
  // RFCOMM (2023 Airoha models); each model below says which it uses, or that it only has a demo (nothing is sent).
  jbl: {
    id: "jbl",
    label: "JBL",
    uuids: [JBL_UUID.service],
    family: /^JBL\b|^(Tune|Live|Tour|Vibe|Wave|Endurance|Quantum|Club|Reflect|Soundgear)\s*(One|Pro|Beam|Buds|Flex|Peak|Run|Pulse|Sense|\d)/i,
    noise: [
      { value: "anc", label: "Noise cancelling", icon: "anc", hint: "Blocking outside sound" },
      { value: "ambient", label: "Ambient Aware", icon: "ambient", hint: "Hearing your surroundings" },
      { value: "talk", label: "TalkThru", icon: "voice", hint: "Lowering music to talk" },
      { value: "off", label: "Off", icon: "off", hint: "No processing" },
    ],
  },
  // Bowers & Wilkins. Not RFCOMM: these headphones speak a small request/reply protocol over Bluetooth LE (GATT).
  // `ble` lists the service and characteristics the shared BLE transport opens (see BLE in protocol/bw/commands.js);
  // `uuids` holds the service so every model still has one.
  bw: {
    id: "bw",
    label: "Bowers & Wilkins",
    uuids: [BW_BLE.service],
    transport: "ble",
    ble: BW_BLE,
    family: /Bowers|B&W|^LE_BWHP|^(?:Px|Pi)[5-8]\b/i,
    noise: [
      { value: "anc", label: "Noise cancelling", icon: "anc", hint: "Blocking outside sound" },
      { value: "ambient", label: "Pass-through", icon: "ambient", hint: "Letting the world in" },
      { value: "off", label: "Off", icon: "off", hint: "No processing" },
    ],
  },
  // Huawei FreeBuds. RFCOMM, Huawei's own service first and the generic serial port as the fallback. What each model may change
  // is listed per model in protocol/huawei/commands.js (OpenFreebuds and Gadgetbridge); models with no documented settings are preview only.
  huawei: {
    id: "huawei",
    label: "Huawei",
    uuids: [HUAWEI_UUID.huawei, HUAWEI_UUID.spp],
    family: /FreeBuds|FreeClip|FreeLace|FreeArc/i,
    noise: [
      { value: "anc", label: "Noise cancelling", icon: "anc", hint: "Blocking outside sound" },
      { value: "ambient", label: "Awareness", icon: "ambient", hint: "Hearing your surroundings" },
      { value: "off", label: "Off", icon: "off", hint: "Normal mode" },
    ],
  },
  // Nothing and CMF earbuds: RFCOMM over Nothing's vendor service. Each model lists the modes it has (see protocol/nothing/commands.js).
  nothing: {
    id: "nothing",
    label: "Nothing",
    uuids: [NOTHING_UUID],
    family: /^Nothing\s+Ear|^Ear\s*\(|^CMF\s+(?:Buds|Neckband)/i,
    noise: [
      { value: "anc", label: "Noise cancelling", icon: "anc", hint: "Blocking outside sound" },
      { value: "ambient", label: "Transparency", icon: "ambient", hint: "Hearing your surroundings" },
      { value: "off", label: "Off", icon: "off", hint: "No processing" },
    ],
  },
  // Google Pixel Buds. The "Maestro" protocol (Pigweed RPC) over its own RFCOMM service; Pixel Buds Pro and Pro 2 only.
  google: {
    id: "google",
    label: "Google",
    uuids: [GOOGLE_UUID.maestro],
    family: /Pixel Buds/i,
    noise: [
      { value: "anc", label: "Active noise cancelling", icon: "anc", hint: "Blocking outside sound" },
      { value: "ambient", label: "Transparency", icon: "ambient", hint: "Hearing your surroundings" },
      { value: "off", label: "Off", icon: "off", hint: "No processing" },
    ],
  },
  // Bose. BMAP (a small request / reply protocol) over RFCOMM: the serial-port record on the QC35 and the 700, the BMAP record on newer models.
  bose: {
    id: "bose",
    label: "Bose",
    uuids: [BOSE_UUID.spp, BOSE_UUID.bmap],
    family: /Bose|QuietComfort|\bQC\s*-?\d{2}\b|\bNC\s*700\b|Noise Cancelling Headphones 700/i,
    noise: [
      { value: "anc", label: "High", icon: "anc", hint: "Full noise cancelling" },
      { value: "low", label: "Low", icon: "volume", hint: "Some noise cancelling" },
      { value: "off", label: "Off", icon: "off", hint: "No noise cancelling" },
    ],
  },
  // Xiaomi and Redmi earbuds. RFCOMM, but the earbuds only answer after a challenge-response handshake that this app does not
  // implement yet (protocol/xiaomi/commands.js, REAL_LINK): until then every Xiaomi model is a demo / preview only.
  xiaomi: {
    id: "xiaomi",
    label: "Xiaomi / Redmi",
    uuids: [XM_UUID.service],
    family: /Redmi Buds|Xiaomi Buds/i,
    noise: [
      { value: "anc", label: "Noise cancelling", icon: "anc", hint: "Blocking outside sound" },
      { value: "ambient", label: "Transparency", icon: "ambient", hint: "Hearing your surroundings" },
      { value: "off", label: "Off", icon: "off", hint: "No processing" },
    ],
  },
  // Realme and OnePlus earbuds (the "OPO" protocol of Realme Link / HeyMelody). RFCOMM; each model below lists its own
  // service (a few use plain Serial Port), this list is the fallback for an unrecognised pair.
  opo: {
    id: "opo",
    label: "Realme / OnePlus",
    uuids: [OPO_UUID.vendor, OPO_UUID.spp],
    family: /realme Buds|OnePlus Buds/i,
    noise: [
      { value: "anc", label: "Noise cancelling", icon: "anc", hint: "Blocking outside sound" },
      { value: "ambient", label: "Transparency", icon: "ambient", hint: "Hearing your surroundings" },
      { value: "off", label: "Off", icon: "off", hint: "No processing" },
    ],
  },
  hid: GAMING_DRIVER, // USB gaming headsets (models-gaming.js)
};

Object.assign(DRIVERS, EXTRA_DRIVERS);
const model = (m) => ({ ...DRIVERS[m.driver], ...m, driverLabel: DRIVERS[m.driver].label });

const SAMSUNG_NOISE = DRIVERS.samsung.noise;
// One Galaxy Buds model: its protocol spec supplies the RFCOMM services; models without ANC or ambient sound list fewer modes.
const samsung = (id, scene, match, noise = SAMSUNG_NOISE) => model({
  id, name: SPECS[id].name, brand: "Samsung", kind: "earbuds", driver: "samsung", scene, match, status: "experimental", preview: true,
  uuids: SPECS[id].uuids, noise,
});

// One Xiaomi or Redmi model: its table says which noise modes it has; `link` is null (demo only) until the handshake exists.
const xiaomi = (id, scene, match) => model({
  id, name: XM_SPECS[id].name, brand: XM_SPECS[id].brand, kind: "earbuds", driver: "xiaomi", scene, match, status: "experimental", preview: true,
  uuids: [XM_UUID.service], noise: XM_SPECS[id].modes.length ? DRIVERS.xiaomi.noise.filter((n) => XM_SPECS[id].modes.includes(n.value)) : [],
  generic: XM_SPECS[id].generic || undefined, link: XM_REAL_LINK && !XM_SPECS[id].demoOnly ? "rfcomm" : null,
});

// One Realme or OnePlus model from the protocol table (protocol/opo/commands.js): its table says which noise modes it has.
const opo = (id, scene, match) => model({
  id, name: OPO_SPECS[id].name, brand: OPO_SPECS[id].brand, kind: "earbuds", driver: "opo", scene, match, status: "experimental", preview: true,
  uuids: OPO_SPECS[id].uuids, noise: OPO_SPECS[id].anc ? DRIVERS.opo.noise : [], generic: OPO_SPECS[id].generic || undefined,
});

const GOOGLE_NOISE = DRIVERS.google.noise;
// One Pixel Buds model. Only the Pro and Pro 2 have a documented protocol; the generic entry reads battery and versions and changes nothing.
const google = (id, name, scene, match, noise = GOOGLE_NOISE) => model({
  id, name, brand: "Google", kind: "earbuds", driver: "google", scene, match, status: "experimental", preview: true, noise,
});
// One Bose model. The QC35 and the 700 have evidence for their noise control (protocol/bose/commands.js); others only read.
const bose = (id, name, scene, match, uuids = [BOSE_UUID.spp, BOSE_UUID.bmap], noise = DRIVERS.bose.noise) => model({
  id, name, brand: "Bose", kind: "headphones", driver: "bose", scene, match, status: "experimental", preview: true, uuids, noise,
});
const BOSE_MODES = [
  { value: "anc", label: "Quiet", icon: "anc", hint: "Full noise cancelling" },
  { value: "ambient", label: "Aware", icon: "ambient", hint: "Hearing your surroundings" },
];
const JBL_NOISE = DRIVERS.jbl.noise;
// One JBL model from the protocol table: the modes it has become its noise options (none for models without noise control),
// and a Protocol4 model lists the GATT service/characteristics (opened over Bluetooth LE) where a RACE model lists its RFCOMM service.
// One Bowers & Wilkins model. Its protocol spec (protocol/bw/commands.js) says whether the app may change its settings.
const bw = (id, name, kind, scene, match) => model({
  id, name, brand: "Bowers & Wilkins", kind, driver: "bw", scene, match, status: "experimental", preview: true,
});
const jbl = (spec) => model({
  id: spec.id, name: spec.name, brand: "JBL", kind: spec.kind, driver: "jbl", scene: spec.scene, match: spec.match,
  status: "experimental", preview: true, generic: !!spec.generic || undefined,
  noise: spec.protocol === null ? JBL_NOISE : JBL_NOISE.filter((n) => spec.modes.includes(n.value)),
  uuids: spec.protocol === "race" ? [JBL_UUID.airoha] : [JBL_UUID.service],
  ble: spec.protocol === "p4" ? { service: JBL_UUID.service, notify: JBL_UUID.notify, write: JBL_UUID.write } : undefined,
  link: spec.protocol === "p4" ? "ble" : spec.protocol === "race" ? "rfcomm" : null,
});

// One Huawei FreeBuds model: its protocol spec says what it may change. Models with no ANC list no noise modes beyond the preview.
const huawei = (id, scene, match, preview = true) => model({
  id, name: HUAWEI_SPECS[id].name, brand: "Huawei", kind: HUAWEI_SPECS[id].kind, driver: "huawei", scene, match, status: "experimental", preview,
  generic: HUAWEI_SPECS[id].generic || undefined,
  noise: HUAWEI_SPECS[id].features.has("anc") || !HUAWEI_SPECS[id].control ? DRIVERS.huawei.noise : [],
});
// One Nothing or CMF model from the protocol specs: the modes it has become its noise options (none for models without noise control).
const nothing = (id, brand, scene, match, extra = {}) => {
  const sp = NOTHING_SPECS[id];
  return model({
    id, name: sp.name, brand, kind: "earbuds", driver: "nothing", scene, match, status: "experimental", preview: true,
    noise: DRIVERS.nothing.noise.filter((n) => (n.value === "anc" ? sp.levels.length > 0 : n.value === "ambient" ? sp.transparency : nothingHasNoise(sp))),
    readOnly: sp.readOnly || undefined, ...extra,
  });
};

export const MODELS = {
  ...gamingModels(model),
  xm6: model({
    id: "xm6", name: "WH-1000XM6", brand: "Sony", kind: "headphones", driver: "sony", scene: "overear",
    match: /WH-1000XM6/i, status: "verified", preview: true,
  }),
  liberty: model({
    id: "liberty", name: "Liberty 4 NC", brand: "soundcore", kind: "earbuds", driver: "soundcore", scene: "earbuds",
    match: /Liberty 4 NC/i, status: "verified", preview: true,
  }),
  // More soundcore models. Each has its own state-packet layout (protocol/soundcore/models.js): Liberty 4 and the Life Q30/Q35 are parsed
  // from OpenSCQ30's captures, the others are demo only (the app refuses to open a real connection to them). None is checked on hardware.
  ...Object.fromEntries([
    ["liberty4", "Liberty 4", "earbuds", "sc-liberty4", /Liberty 4(?!\s*(?:NC|Pro))/i],
    ["liberty4pro", "Liberty 4 Pro", "earbuds", "sc-liberty4-pro", /Liberty 4 Pro/i],
    ["liberty3pro", "Liberty 3 Pro", "earbuds", "sc-liberty3-pro", /Liberty 3 Pro/i],
    ["spaceone", "Space One", "headphones", "sc-space-one", /Space One(?!\s*Pro)/i],
    ["spaceonepro", "Space One Pro", "headphones", "sc-space-one", /Space One Pro/i],
    ["spaceq45", "Space Q45", "headphones", "sc-space-q45", /Space Q45/i],
    ["lifeq30", "Life Q30", "headphones", "sc-life-q30", /Life Q30/i],
    ["lifeq35", "Life Q35", "headphones", "sc-life-q30", /Life Q35/i],
  ].map(([id, name, kind, scene, match]) => [id, model({
    id, name, brand: "soundcore", kind, driver: "soundcore", scene, match, status: "experimental", preview: true,
    demoOnly: SC_SPECS[id].demoOnly || undefined,
  })])),
  // The budget sellers (OpenSCQ30 a3949 and a3004). The P20i has no noise control; P25i and R50i report the same hardware code.
  p20i: model({
    id: "p20i", name: "P20i / R50i", brand: "soundcore", kind: "earbuds", driver: "soundcore", scene: "sc-p20i",
    match: /\b(?:P20i|P25i|R50i)(?!\s*NC)\b/i, status: "experimental", preview: true, noise: [],
  }),
  q20i: model({
    id: "q20i", name: "Q20i", brand: "soundcore", kind: "headphones", driver: "soundcore", scene: "sc-life-q30",
    match: /\bQ20i\b/i, status: "experimental", preview: true,
  }),
  // Any other soundcore model: demo only, nothing is sent to a real one.
  "soundcore-generic": model({
    id: "soundcore-generic", name: "soundcore earbuds", brand: "soundcore", kind: "earbuds", driver: "soundcore", scene: "earbuds",
    match: null, status: "experimental", generic: true, demoOnly: true,
  }),
  // Same Sony protocol family (v2: XM5 generation and later). The driver reads each headset's EQ layout,
  // auto-off options and setting slots, and both noise-control variants (0x15/0x17 and the XM6's 0x19).
  // Experimental until someone confirms them on real hardware via "Report my device".
  xm5: model({ id: "xm5", name: "WH-1000XM5", brand: "Sony", kind: "headphones", driver: "sony", scene: "overear", match: /WH-1000XM5/i, status: "experimental" }),
  xm4: model({ id: "xm4", name: "WH-1000XM4", brand: "Sony", kind: "headphones", driver: "sony", scene: "overear-xm4", match: /WH-1000XM4/i, status: "experimental", preview: true }),
  wfxm5: model({ id: "wfxm5", name: "WF-1000XM5", brand: "Sony", kind: "earbuds", driver: "sony", scene: "sony-wfxm5", match: /WF-1000XM5/i, status: "experimental" }),
  wfxm4: model({ id: "wfxm4", name: "WF-1000XM4", brand: "Sony", kind: "earbuds", driver: "sony", scene: "sony-wfxm4", match: /WF-1000XM4/i, status: "experimental" }),
  // Capabilities from BudsLink (protocol/sony-models.js); not checked on hardware.
  wfxm6: model({
    id: "wfxm6", name: "WF-1000XM6", brand: "Sony", kind: "earbuds", driver: "sony", scene: "sony-wfxm6", match: /WF-1000XM6/i,
    status: "experimental", preview: true,
  }),
  linkbudss: model({ id: "linkbudss", name: "LinkBuds S", brand: "Sony", kind: "earbuds", driver: "sony", scene: "sony-linkbuds", match: /LinkBuds S\b/i, status: "experimental" }),
  // More Sony models. Which settings each one has comes from src/protocol/sony-models.js (Gadgetbridge's per-model lists);
  // the older ones (WH-1000XM2 / XM3, WF-1000XM3) speak Sony's older message set (commands-v1.js). Models with no per-model
  // source (WH-XB910N, LinkBuds Open, LinkBuds Fit) are read-only: battery and firmware. All experimental, none checked on hardware.
  ...Object.fromEntries([
    ["xm3", "WH-1000XM3", "headphones", "sony-xm3", /WH-1000XM3/i],
    ["xm2", "WH-1000XM2", "headphones", "sony-xm3", /WH-1000XM2/i],
    ["ultwear", "ULT WEAR (WH-ULT900N)", "headphones", "sony-ult-wear", /ULT WEAR|WH-ULT900N/i],
    ["ch720n", "WH-CH720N", "headphones", "sony-ch720n", /WH-CH720N/i],
    ["xb910n", "WH-XB910N", "headphones", "sony-xb910n", /WH-XB910N/i],
    ["wfxm3", "WF-1000XM3", "earbuds", "sony-wfxm3", /WF-1000XM3/i],
    ["linkbuds", "LinkBuds (WF-L900)", "earbuds", "sony-linkbuds-ring", /^(?:LE_)?(?:LinkBuds|WF-L900)$/i],
    ["linkbudsopen", "LinkBuds Open (WF-L910)", "earbuds", "sony-linkbuds-open", /LinkBuds Open|WF-L910/i],
    ["linkbudsfit", "LinkBuds Fit (WF-LS910N)", "earbuds", "sony-linkbuds-fit", /LinkBuds Fit|WF-LS910N/i],
    ["wfc700n", "WF-C700N", "earbuds", "sony-wfc700n", /WF-C700N/i],
    ["wfc710n", "WF-C710N", "earbuds", "sony-wfc700n", /WF-C710N/i],
    ["wfc510", "WF-C510", "earbuds", "sony-wfc700n", /WF-C510/i],
    ["wfc500", "WF-C500", "earbuds", "sony-wfc700n", /WF-C500/i],
  ].map(([id, name, kind, scene, match]) => {
    const caps = SONY_SPECS[id].caps;
    const noise = !caps.includes("noise") ? [] : DRIVERS.sony.noise.filter((n) => caps.includes("nonc") ? n.value !== "anc" : true);
    return [id, model({ id, name, brand: "Sony", kind, driver: "sony", scene, match, status: "experimental", preview: true, noise, readOnly: SONY_SPECS[id].readOnly || undefined })];
  })),
  // Any other Sony headset: settings it doesn't report stay hidden or inert.
  "sony-generic": model({
    id: "sony-generic", name: "Sony headphones", brand: "Sony", kind: "headphones", driver: "sony", scene: "overear",
    match: null, status: "experimental", generic: true,
  }),
  "sony-generic-buds": model({
    id: "sony-generic-buds", name: "Sony earbuds", brand: "Sony", kind: "earbuds", driver: "sony", scene: "sony-wfxm5",
    match: null, status: "experimental", generic: true,
  }),
  // Samsung Galaxy Buds, every generation. Experimental until someone with the earbuds confirms them.
  // The name patterns exclude the longer names so "Galaxy Buds2 Pro" never lands on Buds2, and so on. The
  // scenes are the 3D models (src/renderer/scene); while one has no builder the app shows SCENE_FALLBACK (sceneFor in main.js).
  galaxybuds3pro: samsung("galaxybuds3pro", "galaxy-buds3-pro", /Galaxy Buds3\s*Pro/i),
  galaxybuds3: samsung("galaxybuds3", "galaxy-buds3", /Galaxy Buds3(?!\s*(?:Pro|FE))/i),
  galaxybuds2pro: samsung("galaxybuds2pro", "galaxy-buds2-pro", /Galaxy Buds2\s*Pro/i),
  galaxybuds2: samsung("galaxybuds2", "galaxy-buds2", /Galaxy Buds2(?!\s*Pro)/i),
  galaxybudsfe: samsung("galaxybudsfe", "galaxy-buds-fe", /Galaxy Buds\s*FE/i),
  galaxybudspro: samsung("galaxybudspro", "galaxy-buds-pro", /Galaxy Buds\s*Pro/i),
  galaxybudslive: samsung("galaxybudslive", "galaxy-buds-live", /Galaxy Buds\s*Live/i, SAMSUNG_NOISE.filter((n) => n.value !== "ambient")),
  galaxybudsplus: samsung("galaxybudsplus", "galaxy-budsplus", /Galaxy Buds\s*\+/i, SAMSUNG_NOISE.filter((n) => n.value !== "anc")),
  galaxybuds: samsung("galaxybuds", "galaxy-buds", /Galaxy Buds(?!\s*[+\d]|\s+(?:Live|Pro|FE|Core))/i, SAMSUNG_NOISE.filter((n) => n.value !== "anc")),
  galaxybuds4pro: samsung("galaxybuds4pro", "galaxy-buds4-pro", /Galaxy Buds4\s*Pro/i),
  galaxybuds4: samsung("galaxybuds4", "galaxy-buds4", /Galaxy Buds4(?!\s*(?:Pro|FE))/i),
  galaxybuds3fe: samsung("galaxybuds3fe", "galaxy-buds3-pro", /Galaxy Buds3\s*FE/i),
  galaxybudscore: samsung("galaxybudscore", "galaxy-buds-fe", /Galaxy Buds\s*Core/i),
  // Any other Galaxy Buds (a newer or renamed pair): shows the battery, changes nothing.
  "samsung-generic": model({
    id: "samsung-generic", name: "Samsung earbuds", brand: "Samsung", kind: "earbuds", driver: "samsung", scene: "galaxy-buds2",
    match: null, status: "experimental", generic: true, uuids: SPECS["samsung-generic"].uuids,
  }),
  // JBL: every model of the protocol table (src/protocol/jbl/commands.js), plus a generic headphone and earbud entry.
  ...Object.fromEntries(JBL_MODELS.map((m) => [m.id, jbl(m)])),
  // Bowers & Wilkins: the Px headphones and Pi earbuds. Only the Px7 S3, the original Px8 and the Pi5 S2 have evidence
  // for their control values (protocol/bw/commands.js); the rest connect read-only.
  px7s2: bw("px7s2", "Px7 S2", "headphones", "bw-px7-s2", /Px7\s*S2(?!e)/i),
  px7s2e: bw("px7s2e", "Px7 S2e", "headphones", "bw-px7-s2", /Px7\s*S2e/i),
  px7s3: bw("px7s3", "Px7 S3", "headphones", "bw-px7-s3", /Px7\s*S3/i),
  px8s2: bw("px8s2", "Px8 S2", "headphones", "bw-px8", /Px8\s*S2/i),
  px8: bw("px8", "Px8", "headphones", "bw-px8", /Px8(?!\s*S2)|^LE_BWHP/i),
  pi5s2: bw("pi5s2", "Pi5 S2", "earbuds", "bw-pi5-s2", /Pi5\s*S2/i),
  pi7s2: bw("pi7s2", "Pi7 S2", "earbuds", "bw-pi7-s2", /Pi7\s*S2/i),
  pi6: bw("pi6", "Pi6", "earbuds", "bw-pi6", /\bPi6\b/i),
  pi8: bw("pi8", "Pi8", "earbuds", "bw-pi8", /\bPi8\b/i),
  // Nothing and CMF earbuds. Real control where Gadgetbridge or EarA documents the model's values; Ear (2024), CMF Buds and CMF Buds Pro
  // are read-only (battery, firmware, mode), and any other Nothing earbuds the same. The scenes are the 3D models.
  nothingear3a: nothing("nothingear3a", "Nothing", "nothing-ear-a", /Ear\s*\(3a\)/i),
  nothingear3: nothing("nothingear3", "Nothing", "nothing-ear", /Ear\s*\(3\)/i),
  nothingear1: nothing("nothingear1", "Nothing", "nothing-ear1", /Ear\s*\(1\)/i),
  nothingear2: nothing("nothingear2", "Nothing", "nothing-ear", /Ear\s*\(2\)/i),
  nothingeara: nothing("nothingeara", "Nothing", "nothing-ear-a", /Ear\s*\(a\)/i),
  nothingstick: nothing("nothingstick", "Nothing", "nothing-ear-stick", /Ear\s*\(stick\)/i),
  nothingopen: nothing("nothingopen", "Nothing", "nothing-ear-open", /Ear\s*\(open\)/i),
  nothingear2024: nothing("nothingear2024", "Nothing", "nothing-ear", /\bNothing\s+Ear\b(?!\s*\()|Ear\s*\(2024\)/i),
  cmfbudspro2: nothing("cmfbudspro2", "CMF", "cmf-buds-pro", /CMF\s*Buds\s*Pro\s*2/i),
  cmfbudspro: nothing("cmfbudspro", "CMF", "cmf-buds-pro", /CMF\s*Buds\s*Pro(?!\s*2)/i),
  cmfbuds2plus: nothing("cmfbuds2plus", "CMF", "cmf-buds", /CMF\s*Buds\s*2\s*Plus/i),
  cmfbuds2a: nothing("cmfbuds2a", "CMF", "cmf-buds", /CMF\s*Buds\s*2a\b/i),
  cmfbuds2: nothing("cmfbuds2", "CMF", "cmf-buds", /CMF\s*Buds\s*2(?!\s*(?:Plus|a\b))/i),
  cmfbuds: nothing("cmfbuds", "CMF", "cmf-buds", /CMF\s*Buds(?!\s*(?:Pro|2))/i),
  "nothing-generic": model({
    id: "nothing-generic", name: "Nothing earbuds", brand: "Nothing", kind: "earbuds", driver: "nothing", scene: "nothing-ear",
    match: null, status: "experimental", generic: true, preview: true, noise: DRIVERS.nothing.noise, readOnly: true,
  }),
  // Any other Bowers & Wilkins headphones: reads name, firmware and battery, changes nothing.
  "bw-generic": model({
    id: "bw-generic", name: "Bowers & Wilkins headphones", brand: "Bowers & Wilkins", kind: "headphones", driver: "bw", scene: "bw-px7-s3",
    match: null, status: "experimental", generic: true,
  }),
  // Huawei FreeBuds. Pro 2, 3 and 4, 5i, 6i, 4i, SE 2, Pro, 7, FreeClip, FreeClip 2 and Studio have documented settings (OpenFreebuds),
  // the FreeBuds 6 has noise control (Gadgetbridge), the FreeBuds 5 and any other FreeBuds are preview only. Scenes the stage does
  // not have yet fall back to an earbud or over-ear scene (sceneFor in main.js).
  "huawei-pro4": huawei("huawei-pro4", "huawei-freebuds-pro", /FreeBuds\s*Pro\s*4/i),
  "huawei-pro3": huawei("huawei-pro3", "huawei-freebuds-pro", /FreeBuds\s*Pro\s*3/i),
  "huawei-pro2": huawei("huawei-pro2", "huawei-freebuds-pro", /FreeBuds\s*Pro\s*2/i),
  "huawei-pro": huawei("huawei-pro", "huawei-freebuds-pro", /FreeBuds\s*Pro(?!\s*\d)/i),
  "huawei-freebuds7": huawei("huawei-freebuds7", "huawei-freebuds5", /FreeBuds\s*7(?![a-z0-9])/i),
  "huawei-freebuds6i": huawei("huawei-freebuds6i", "huawei-freebuds-i", /FreeBuds\s*6i/i),
  "huawei-freebuds6": huawei("huawei-freebuds6", "huawei-freebuds5", /FreeBuds\s*6(?![a-z0-9])/i),
  "huawei-freebuds5i": huawei("huawei-freebuds5i", "huawei-freebuds-i", /FreeBuds\s*5i/i),
  "huawei-freebuds5": huawei("huawei-freebuds5", "huawei-freebuds5", /FreeBuds\s*5(?![a-z0-9])/i),
  "huawei-freebuds4i": huawei("huawei-freebuds4i", "huawei-freebuds-i", /FreeBuds\s*4i/i),
  "huawei-freebudsse2": huawei("huawei-freebudsse2", "huawei-freebuds-i", /FreeBuds\s*SE\s*2/i),
  "huawei-freeclip2": huawei("huawei-freeclip2", "huawei-freeclip", /FreeClip\s*2/i, false),
  "huawei-freeclip": huawei("huawei-freeclip", "huawei-freeclip", /FreeClip(?!\s*2)/i, false),
  "huawei-freebudsstudio": huawei("huawei-freebudsstudio", "huawei-studio", /FreeBuds\s*Studio/i, false),
  // Any other FreeBuds: reads the battery and name, changes nothing.
  "huawei-generic": huawei("huawei-generic", "huawei-freebuds-pro", null),
  // Google Pixel Buds: Pro and Pro 2 get real control (pbpctrl documents the protocol); other Pixel Buds read battery and versions.
  pixelbudspro2: google("pixelbudspro2", "Pixel Buds Pro 2", "google-pixel-buds-pro2", /Pixel Buds Pro\s*2/i, [...GOOGLE_NOISE.slice(0, 2), { value: "adaptive", label: "Adaptive", icon: "sparkle", hint: "Adjusting to your surroundings" }, GOOGLE_NOISE[2]]),
  pixelbudspro: google("pixelbudspro", "Pixel Buds Pro", "google-pixel-buds-pro", /Pixel Buds Pro(?!\s*2)/i),
  "google-generic": model({
    id: "google-generic", name: "Pixel Buds", brand: "Google", kind: "earbuds", driver: "google", scene: "google-pixel-buds-pro",
    match: null, status: "experimental", generic: true, noise: [],
  }),
  // Bose: the QC35 and QC35 II and the Noise Cancelling Headphones 700 change noise cancelling (bosectl, based-connect); the rest read only.
  qc35ii: bose("qc35ii", "QuietComfort 35 II", "bose-qc35", /QuietComfort\s*35\s*(?:II|2)\b|\bQC\s*-?35\s*(?:II|2)\b/i),
  qc35: bose("qc35", "QuietComfort 35", "bose-qc35", /QuietComfort\s*35|\bQC\s*-?35\b/i),
  nc700: bose("nc700", "Noise Cancelling Headphones 700", "bose-nc700", /\bNC\s*700\b|Noise Cancelling Headphones 700|Headphones 700\b/i),
  // QuietComfort 45, the 2023 QuietComfort Headphones and the first QC Ultra switch between Quiet and Aware (bosectl, BudsLink).
  qc45: bose("qc45", "QuietComfort 45", "bose-qc35", /QuietComfort\s*45|\bQC\s*-?45\b/i, undefined, BOSE_MODES),
  qcheadphones: bose("qcheadphones", "QuietComfort Headphones", "bose-qc35", /Bose\s+QC\s+Headphones|QuietComfort\s+Headphones/i, undefined, BOSE_MODES),
  qcultra: bose("qcultra", "QuietComfort Ultra Headphones", "bose-qc-ultra", /(?:QC|QuietComfort)\s*Ultra\s*(?:HP|Headphones)(?!\s*(?:\(?2|II))/i, undefined, BOSE_MODES),
  // Any other Bose headset: name, firmware and battery, nothing changed.
  "bose-generic": model({
    id: "bose-generic", name: "Bose headphones", brand: "Bose", kind: "headphones", driver: "bose", scene: "bose-qc35",
    match: null, status: "experimental", generic: true, noise: [], uuids: [BOSE_UUID.bmap, BOSE_UUID.spp],
  }),
  // Xiaomi and Redmi earbuds. Scenes: xiaomi-redmi-buds-pro (Redmi Buds 3/5/6 Pro and 6), xiaomi-redmi-buds-lite (the Active and
  // Lite models), xiaomi-buds-pro (Xiaomi's own Buds Pro). "Redmi Buds 6" must not take the 6 Pro / Lite / Active.
  "redmi-buds-3-pro": xiaomi("redmi-buds-3-pro", "xiaomi-redmi-buds-pro", /Redmi Buds\s*3\s*Pro/i),
  "redmi-buds-5-pro": xiaomi("redmi-buds-5-pro", "xiaomi-redmi-buds-pro", /Redmi Buds\s*5\s*Pro/i),
  "redmi-buds-6-pro": xiaomi("redmi-buds-6-pro", "xiaomi-redmi-buds-pro", /Redmi Buds\s*6\s*Pro/i),
  "redmi-buds-6": xiaomi("redmi-buds-6", "xiaomi-redmi-buds-pro", /Redmi Buds\s*6(?!\s*(?:Pro|Lite|Active))/i),
  "redmi-buds-6-lite": xiaomi("redmi-buds-6-lite", "xiaomi-redmi-buds-lite", /Redmi Buds\s*6\s*Lite/i),
  "redmi-buds-6-active": xiaomi("redmi-buds-6-active", "xiaomi-redmi-buds-lite", /Redmi Buds\s*6\s*Active/i),
  "redmi-buds-8-active": xiaomi("redmi-buds-8-active", "xiaomi-redmi-buds-lite", /Redmi Buds\s*8\s*Active/i),
  "redmi-buds-8-lite": xiaomi("redmi-buds-8-lite", "xiaomi-redmi-buds-lite", /Redmi Buds\s*8\s*Lite/i),
  "redmi-buds-4-active": xiaomi("redmi-buds-4-active", "xiaomi-redmi-buds-lite", /Redmi Buds\s*4\s*Active/i),
  "xiaomi-buds-3t-pro": xiaomi("xiaomi-buds-3t-pro", "xiaomi-buds-pro", /Xiaomi Buds\s*3T\s*Pro/i),
  "xiaomi-buds-4-pro": xiaomi("xiaomi-buds-4-pro", "xiaomi-buds-pro", /Xiaomi Buds\s*4\s*Pro/i),
  "xiaomi-buds-5-pro": xiaomi("xiaomi-buds-5-pro", "xiaomi-buds-pro", /Xiaomi Buds\s*5\s*Pro/i),
  // Any other Xiaomi or Redmi earbuds: shows the battery and firmware, changes nothing.
  "xiaomi-generic": xiaomi("xiaomi-generic", "xiaomi-redmi-buds-lite", null),
  // Realme and OnePlus earbuds. Experimental: nobody has confirmed them on real earbuds yet. The longer names come first
  // in the patterns ("Air 7 Pro" before "Air 7"). Scenes: realme-air (Air series), realme-t-series (budget T series),
  // realme-neckband (Wireless 3 / 5 ANC), oneplus-buds4.
  "realme-air8": opo("realme-air8", "realme-air", /Buds\s*Air\s*8/i),
  "realme-air7-pro": opo("realme-air7-pro", "realme-air", /Buds\s*Air\s*7\s*Pro/i),
  "realme-air7": opo("realme-air7", "realme-air", /Buds\s*Air\s*7(?!\s*Pro)/i),
  "realme-air6-pro": opo("realme-air6-pro", "realme-air", /Buds\s*Air\s*6\s*Pro/i),
  "realme-air6": opo("realme-air6", "realme-air", /Buds\s*Air\s*6(?!\s*Pro)/i),
  "realme-air5-pro": opo("realme-air5-pro", "realme-air", /Buds\s*Air\s*5\s*Pro/i),
  "realme-t500-pro": opo("realme-t500-pro", "realme-air", /Buds\s*T\s*500/i),
  "realme-t300": opo("realme-t300", "realme-t-series", /Buds\s*T\s*300/i),
  "realme-t200": opo("realme-t200", "realme-t-series", /Buds\s*T\s*200/i),
  "realme-t100": opo("realme-t100", "realme-t-series", /Buds\s*T\s*1[01]0/i),
  "realme-wireless5": opo("realme-wireless5", "realme-neckband", /Buds\s*Wireless\s*5/i),
  "realme-wireless3": opo("realme-wireless3", "realme-neckband", /Buds\s*Wireless\s*3/i),
  "oneplus-buds4": opo("oneplus-buds4", "oneplus-buds4", /OnePlus Buds\s*4/i),
  // Any other Realme or OnePlus earbuds: shows the battery and firmware, changes nothing.
  "opo-generic": opo("opo-generic", "realme-air", null),

  ...extraModels(model),
};

export const DEFAULT_MODEL = "xm6";
export const modelInfo = (id) => MODELS[id] || MODELS[DEFAULT_MODEL];
export const driverOf = (id) => modelInfo(id).driver;

/** How far to trust the app with a model. The website shows the same four levels (src/site/comparison.js; a test compares them). */
export const SUPPORT = {
  verified: { level: "verified", label: "Verified", hint: "Tested on a real one." },
  experimental: { level: "experimental", label: "Experimental", hint: "Not tested on a real one yet. Some settings may not work." },
  readonly: { level: "readonly", label: "Read-only", hint: "Shows the battery and device information. Settings can't be changed." },
  unsupported: { level: "unsupported", label: "Not supported", hint: "The app can't connect to this one yet." },
};
const supportCache = {};
export function supportOf(id) {
  if (!Object.hasOwn(MODELS, id)) return SUPPORT.unsupported;
  return (supportCache[id] ??= (() => {
    const m = modelInfo(id);
    if (demoOnly(m)) return SUPPORT.unsupported;
    if (m.readOnly || !Object.keys(desktopSettings(m)).length) return SUPPORT.readonly;
    return m.status === "verified" ? SUPPORT.verified : SUPPORT.experimental;
  })());
}
export const isSoundcore = (id) => driverOf(id) === "soundcore";
export const isSamsung = (id) => driverOf(id) === "samsung";
export const isJbl = (id) => driverOf(id) === "jbl";
export const isBw = (id) => driverOf(id) === "bw";
export const isHuawei = (id) => driverOf(id) === "huawei";
export const isNothing = (id) => driverOf(id) === "nothing";
export const isGoogle = (id) => driverOf(id) === "google";
export const isBose = (id) => driverOf(id) === "bose";
export const isOpo = (id) => driverOf(id) === "opo";
export const isXiaomi = (id) => driverOf(id) === "xiaomi";
/** Used when a model's 3D scene has no builder yet (the stage can't show it): an existing scene of the same kind instead of nothing. */
export const SCENE_FALLBACK = "sony-wfxm5";
export const SCENE_FALLBACK_OVEREAR = "overear";
export const fallbackSceneFor = (id) => (modelInfo(id).kind === "headphones" ? SCENE_FALLBACK_OVEREAR : SCENE_FALLBACK);
export const fallbackScene = fallbackSceneFor;
export const sceneOf = (id) => modelInfo(id).scene;
/** Every 3D scene some model uses. */
export const allScenes = () => [...new Set(Object.values(MODELS).map((m) => m.scene))];
// Brands as people pick them: sister brands share one group.
const GROUP = { Nothing: "Nothing & CMF", CMF: "Nothing & CMF", Xiaomi: "Xiaomi & Redmi", Redmi: "Xiaomi & Redmi", realme: "realme & OnePlus", OnePlus: "realme & OnePlus" };
export const BRAND_GROUPS = ["Sony", "soundcore", "Samsung", "JBL", "Bowers & Wilkins", "Bose", "Google", "Nothing & CMF", "Huawei", "Xiaomi & Redmi", "realme & OnePlus", ...EXTRA_BRANDS, ...GAMING_BRANDS];
export const brandGroup = (id) => { const b = modelInfo(id).brand; return GROUP[b] || b; };
/** The models (from `list`) that match every word typed, whatever the spacing or dashes; best matches first. */
export function searchModels(text, list) {
  const norm = (t) => t.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "");
  const words = text.trim().split(/\s+/).map(norm).filter(Boolean);
  if (!words.length) return [];
  const all = norm(text), starts = (m) => norm(m.name).startsWith(all);
  const same = (m) => m.name.toLowerCase() === text.trim().toLowerCase(); // "Arctis 7+" is not "Arctis 7"
  return list
    .filter((m) => { const hay = `${norm(m.brand + m.name + m.id)} ${m.kind === "earbuds" ? "earbuds buds inear earphones" : "headphones headset overear"} ${m.tags || ""}`; return words.every((w) => hay.includes(w)); })
    .sort((a, b) => (same(b) - same(a)) || (starts(b) - starts(a)) || ((b.status === "verified") - (a.status === "verified")) || a.name.localeCompare(b.name));
}
/** Can the app open a real connection to this model? If not, its driver, simulator and tests stay here for later work, but nobody is offered it. */
export const canConnect = (id) => supportOf(id) !== SUPPORT.unsupported;
/** Models people can browse, preview or demo without a headset: only ones the app can also connect to, tested ones first. */
export const previewModels = () => Object.values(MODELS).filter((m) => (m.preview || !m.generic) && canConnect(m.id))
  .sort((a, b) => (b.status === "verified") - (a.status === "verified"));
/** Named models the app recognises but can't connect to. */
export const unsupportedModels = () => Object.values(MODELS).filter((m) => !m.generic && !canConnect(m.id));
/** Why the app can't connect to it, in plain words. */
export function unsupportedReason(id) {
  const M = modelInfo(id);
  if (M.driver === "apple") return "AirPods settings travel over a channel that Windows apps can't open.";
  if (M.driver === "xiaomi") return "Xiaomi and Redmi earbuds need a security handshake the app doesn't have yet.";
  if (M.driver === "hid") return "Its USB commands need something the app can't do yet.";
  return `How ${M.generic ? `this ${M.brand} device` : "this model"} is controlled isn't documented yet.`;
}
/** Paired Bluetooth devices for the connect window: ones to try, ones the app knows it can't connect to, and unknown ones. */
export function pairedGroups(devices) {
  const groups = { ready: [], unsupported: [], other: [] };
  for (const d of devices) groups[!matchScore(d.name) ? "other" : canConnect(modelForName(d.name)) ? "ready" : "unsupported"].push(d);
  for (const list of Object.values(groups)) list.sort((a, b) => matchScore(b.name) - matchScore(a.name) || a.name.localeCompare(b.name));
  return groups;
}

/** Best model for a Bluetooth device name: an exact product first, then the generic entry of its family. */
export function modelForName(name = "") {
  const exact = Object.values(MODELS).find((m) => m.match && m.match.test(name));
  if (exact) return exact.id;
  const extra = extraFamily(name);
  if (extra) return extra;
  if (DRIVERS.soundcore.family.test(name)) return "soundcore-generic";
  if (DRIVERS.samsung.family.test(name)) return "samsung-generic";
  if (DRIVERS.bw.family.test(name)) return "bw-generic";
  if (DRIVERS.huawei.family.test(name)) return "huawei-generic";
  if (DRIVERS.nothing.family.test(name)) return "nothing-generic";
  if (DRIVERS.google.family.test(name)) return "google-generic";
  if (DRIVERS.bose.family.test(name)) return "bose-generic";
  if (DRIVERS.opo.family.test(name)) return "opo-generic";
  if (DRIVERS.xiaomi.family.test(name)) return "xiaomi-generic";
  if (DRIVERS.jbl.family.test(name)) return looksLikeEarbuds(name) ? "jbl-generic-buds" : "jbl-generic";
  if (DRIVERS.sony.family.test(name)) return looksLikeEarbuds(name) ? "sony-generic-buds" : "sony-generic";
  return null;
}
/** 3 = a known product, 2 = a known family, 0 = something else. Used to sort the device list. */
export function matchScore(name = "") {
  if (Object.values(MODELS).some((m) => m.match && m.match.test(name))) return 3;
  return Object.values(DRIVERS).some((d) => d.family.test(name)) ? 2 : 0;
}
/** supportOf for a connected or saved headset. An unknown name (renamed, or not in the catalogue) is only a guess at the model, so never "Verified". */
export function supportOfDevice(model, { kind, name } = {}) {
  const s = supportOf(model);
  if (s !== SUPPORT.verified || kind === "demo" || kind === "hid" || !name || matchScore(name)) return s;
  return { ...SUPPORT.experimental, hint: `The app doesn't recognise this headset's name, so it treats it as a ${modelInfo(model).name}. Some settings may not work.` };
}
/** For a paired device: is it likely earbuds? (icons only) */
export const looksLikeEarbuds = (name = "") => /^(LE_)?WF-|LinkBuds|Liberty|Buds|FreeClip|Space A|Sport X|\b(Beam|Flex|Tour Pro|Endurance|Soundgear)\b|^(?:B&W |Bowers (?:&|and) Wilkins )?Pi[5-8]\b|^Nothing\s+Ear|^Ear\s*\(|^CMF\s+Buds|AirPods(?! Max)|MOMENTUM\s*(TW|True)|EarFun/i.test(name);

const SC_TO_GENERIC = { nc: "anc", transparency: "ambient", normal: "off" };
export const GENERIC_TO_SC = { anc: "nc", ambient: "transparency", off: "normal" };

/** "anc" | "ambient" | "off" (| "wind" on Sony) for any model. */
export function noiseOf(id, s) {
  if (isSamsung(id)) return s.noise === "adaptive" ? "anc" : s.noise || "off";
  if (isJbl(id) || isBw(id) || isHuawei(id) || isNothing(id) || isGoogle(id) || isBose(id) || isOpo(id) || isXiaomi(id)) return s.noise || "off";
  return isSoundcore(id) ? SC_TO_GENERIC[s.ambient] || "anc" : s.noiseMode;
}

/** Is touch control on? (soundcore and Samsung have a lock; Sony has a touch panel switch.) */
export const touchOn = (id, s) => (isSoundcore(id) || isSamsung(id) ? !s.touchLock : isJbl(id) || isBw(id) || isHuawei(id) || isNothing(id) || isBose(id) || isOpo(id) || isXiaomi(id) ? true : isGoogle(id) ? !!s.gestures : !!s.touchPanel);

/** { pct, charging, parts } where parts lists per-bud levels for earbuds. */
export function batteryOf(id, s) {
  if (isNothing(id)) {
    const pct = (v) => (v == null ? null : Math.max(0, Math.min(100, v)));
    const L = pct(s.batteryL), R = pct(s.batteryR), C = pct(s.batteryCase);
    const buds = [L, R].filter((v) => v != null);
    return { pct: buds.length ? Math.min(...buds) : null, charging: !!(s.chargingL || s.chargingR), parts: { L, R, C } };
  }
  if (isBose(id)) return { pct: s.battery == null ? null : Math.max(0, Math.min(100, s.battery)), charging: false, parts: null };
  if (isGoogle(id)) {
    const pct = (v) => (v == null ? null : Math.max(0, Math.min(100, v)));
    const L = pct(s.batteryL), R = pct(s.batteryR), C = pct(s.batteryCase);
    const buds = [L, R].filter((v) => v != null);
    return { pct: buds.length ? Math.min(...buds) : null, charging: !!(s.chargingL || s.chargingR), parts: { L, R, C } };
  }
  if (isXiaomi(id)) {
    const pct = (v) => (v == null ? null : Math.max(0, Math.min(100, v)));
    const L = pct(s.batteryL), R = pct(s.batteryR), C = pct(s.batteryCase);
    const buds = [L, R].filter((v) => v != null);
    return { pct: buds.length ? Math.min(...buds) : null, charging: !!(s.chargingL || s.chargingR), parts: { L, R, C } };
  }
  if (isOpo(id)) {
    const pct = (v) => (v == null ? null : Math.max(0, Math.min(100, v)));
    if (s.battery != null && s.batteryL == null) return { pct: pct(s.battery), charging: !!s.charging, parts: null }; // neckbands: one level
    const L = pct(s.batteryL), R = pct(s.batteryR), C = pct(s.batteryCase);
    const buds = [L, R].filter((v) => v != null);
    return { pct: buds.length ? Math.min(...buds) : null, charging: !!(s.chargingL || s.chargingR), parts: { L, R, C } };
  }
  if (isBw(id)) {
    const pct = (v) => (v == null ? null : Math.max(0, Math.min(100, v)));
    if (modelInfo(id).kind === "earbuds") {
      const L = pct(s.batteryL), R = pct(s.batteryR), C = pct(s.batteryCase);
      const buds = [L, R].filter((v) => v != null);
      return { pct: buds.length ? Math.min(...buds) : pct(s.battery), charging: false, parts: { L, R, C } };
    }
    return { pct: pct(s.battery), charging: false, parts: null };
  }
  if (isHuawei(id)) {
    const pct = (v) => (v == null ? null : Math.max(0, Math.min(100, v)));
    const L = pct(s.batteryL), R = pct(s.batteryR), C = pct(s.batteryCase);
    const buds = [L, R].filter((v) => v != null);
    // Earbuds report each bud and the case; the Studio headphones report one level.
    if (buds.length && modelInfo(id).kind === "earbuds") return { pct: Math.min(...buds), charging: !!(s.chargingL || s.chargingR), parts: { L, R, C } };
    return { pct: pct(s.battery), charging: !!(s.chargingL || s.chargingR), parts: null };
  }
  if (isSamsung(id)) {
    const pct = (v) => (v == null ? null : Math.max(0, Math.min(100, v)));
    const L = pct(s.batteryL), R = pct(s.batteryR), C = pct(s.batteryCase);
    const buds = [L, R].filter((v) => v != null);
    return { pct: buds.length ? Math.min(...buds) : null, charging: !!(s.chargingL || s.chargingR), parts: { L, R, C } };
  }
  if (isJbl(id)) {
    const pct = (v) => (v == null ? null : Math.max(0, Math.min(100, v)));
    const L = pct(s.batteryL), R = pct(s.batteryR), C = pct(s.batteryCase);
    // Earbuds report each bud (and the case); headphones report one level in batteryL.
    if (modelInfo(id).kind === "earbuds") {
      const buds = [L, R].filter((v) => v != null);
      return { pct: buds.length ? Math.min(...buds) : null, charging: !!(s.chargingL || s.chargingR), parts: { L, R, C } };
    }
    return { pct: L, charging: !!s.chargingL, parts: null };
  }
  if (isSoundcore(id)) {
    const lv = (v) => (v == null ? null : Math.max(0, Math.min(5, v)) * 20);
    if (modelInfo(id).kind === "headphones") return { pct: lv(s.batteryL), charging: !!s.chargingL, parts: null };
    const L = lv(s.batteryL), R = lv(s.batteryR), C = lv(s.caseBattery);
    const buds = [L, R].filter((v) => v != null);
    return { pct: buds.length ? Math.min(...buds) : null, charging: !!(s.chargingL || s.chargingR), parts: { L, R, C } };
  }
  // Sony earbuds that report each bud (and the case); everything else reports one level.
  if (modelInfo(id).kind === "earbuds" && (s.batteryL != null || s.batteryR != null || s.batteryCase != null)) {
    const pct = (v) => (v == null ? null : Math.max(0, Math.min(100, v)));
    const L = pct(s.batteryL), R = pct(s.batteryR), C = pct(s.batteryCase);
    const buds = [L, R].filter((v) => v != null);
    return { pct: buds.length ? Math.min(...buds) : pct(s.battery), charging: !!(s.chargingL || s.chargingR || s.charging), parts: { L, R, C } };
  }
  return { pct: s.battery, charging: !!s.charging, parts: null };
}

/** State in the shape the 3D effects understand (they were written for the Sony fields). */
export function sceneState(id, s) {
  if (isNothing(id)) {
    return {
      ...s,
      noiseMode: noiseOf(id, s),
      ambientLevel: 14,
      focusVoice: false,
      eqBands: new Array(9).fill(0),
      eqBass: null,
      dsee: false,
      multipoint: false,
      touchPanel: true,
      s2c: false,
    };
  }
  if (isGoogle(id) || isBose(id)) {
    const mode = noiseOf(id, s);
    return {
      ...s,
      noiseMode: mode === "adaptive" || mode === "low" ? "anc" : mode, // adaptive and low still cancel noise: the 3D effect shows the bubble
      ambientLevel: 14,
      focusVoice: !!s.speech,
      eqBands: [],
      eqBass: null,
      dsee: false,
      multipoint: !!s.multipoint,
      touchPanel: true,
      s2c: false,
    };
  }
  if (isOpo(id) || isXiaomi(id)) {
    return {
      ...s,
      noiseMode: noiseOf(id, s),
      ambientLevel: 14,
      focusVoice: false,
      eqBands: new Array(9).fill(0),
      eqBass: null,
      dsee: false,
      multipoint: !!s.dualConnection,
      touchPanel: true,
      s2c: false,
    };
  }
  if (isBw(id)) {
    return {
      ...s,
      noiseMode: noiseOf(id, s),
      ambientLevel: s.vptEnabled ? 6 + 4 * (s.vptLevel ?? 0) : 14,
      focusVoice: false,
      eqBands: [],
      eqBass: null,
      dsee: false,
      multipoint: false,
      touchPanel: true,
      s2c: false,
    };
  }
  if (isHuawei(id)) {
    return {
      ...s,
      noiseMode: noiseOf(id, s),
      ambientLevel: s.awareLevel === "voice" ? 20 : 14,
      focusVoice: s.awareLevel === "voice",
      eqBands: new Array(9).fill(0),
      eqBass: null,
      dsee: false,
      multipoint: false,
      touchPanel: true,
      s2c: false,
    };
  }
  if (isSamsung(id)) {
    const custom = s.eqOn && s.eqPreset === 5;
    return {
      ...s,
      noiseMode: noiseOf(id, s),
      ambientLevel: 14,
      focusVoice: !!s.voiceFocus,
      eqBands: custom ? [...s.customEq] : new Array(9).fill(0),
      eqBass: null,
      dsee: false,
      multipoint: false,
      touchPanel: !s.touchLock,
      s2c: false,
    };
  }
  if (isJbl(id)) {
    return {
      ...s,
      noiseMode: noiseOf(id, s) === "talk" ? "ambient" : noiseOf(id, s),
      ambientLevel: s.noise === "talk" ? 20 : s.ambientLevel != null ? Math.max(0, Math.min(20, (s.ambientLevel || 0) + 10)) : 14,
      focusVoice: s.noise === "talk",
      eqBands: new Array(9).fill(0),
      eqBass: null,
      dsee: false,
      multipoint: false,
      touchPanel: true,
      s2c: false,
    };
  }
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
