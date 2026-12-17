// Bowers & Wilkins messages: which models the app may change, the allow-list of messages it will ever send,
// builders for each setting and decoders for the replies.
//
// Sources (protocol reference only, all code here is written from scratch):
//   - Gadgetbridge, "Bowers & Wilkins P series" (AGPL-3.0), service/BandWPSeries*.java: the characteristics, the
//     message layout, firmware, name, battery, noise cancelling on/off, pass-through ("VPT") and wear sensor.
//     Tested there on a Pi5 S2.
//   - HeadBridge (MIT), docs/BowersWilkinsRPC.md: the same transport on the Px7 S3 and the original Px8, their
//     noise-control values, bass and treble.
//   - The Px7 S2e USB write-up on imkarthikk.com: the same message bytes over USB HID.
//
// Deliberately NOT here, and refused by the session even through sendRaw: firmware update / DFU, factory reset,
// the boot-mode command (namespace 02, command 0C, which can put the headphones into a factory radio-test mode),
// renaming the headphones, pairing-list changes, and anything else that is not in the two lists below.

/**
 * What the app needs from a Bluetooth LE (GATT) transport, so it can be wired to the shared BLE transport:
 *   - open the `service`, write one whole message to `request` for every send (write with response),
 *   - subscribe (notifications) to `response` (required) and `notification` (optional) and hand every value
 *     to onData unchanged. One GATT value is one whole message, in both directions.
 * The advertised name of the original Px8 is generic ("LE_BWHP"); other models advertise their product name.
 * The service UUID is the one Gadgetbridge declares; HeadBridge instead enumerates every service and picks the
 * characteristics by UUID, which also works if a model uses another service.
 */
export const BLE = {
  service: "85ba93a5-09ac-439a-8cc4-1c3f0cb4f29f",
  request: "ada50ce9-67b8-4a97-9d8e-37e1d083156c",
  response: "cb909093-3559-4b0c-9a7f-3f1773122fdc",
  notification: "df55d475-9a32-457a-9e20-38cf14e853fb",
  names: ["LE_BWHP"],
};

const NativeSet = globalThis.Set; // this module exports its own `Set` (the builders), like the other drivers

export const idKey = (ns, cmd) => `${ns.toString(16).padStart(2, "0")}:${cmd.toString(16).padStart(2, "0")}`;

// Reads (no payload): name -> [namespace, command].
export const GET = {
  firmware: [0x02, 0x01],
  name: [0x05, 0x01],
  battery: [0x08, 0x17],
  anc: [0x03, 0x01],
  vptLevel: [0x03, 0x03],
  vptEnabled: [0x03, 0x05],
  wear: [0x0a, 0x01],
  bass: [0x04, 0x18],
  treble: [0x04, 0x1a],
};
// Writes (one MessagePack value): name -> [namespace, command].
export const PUT = {
  anc: [0x03, 0x02],
  vptLevel: [0x03, 0x04],
  vptEnabled: [0x03, 0x06],
  wear: [0x0a, 0x02],
  bass: [0x04, 0x17],
  treble: [0x04, 0x19],
};
export const GET_KEYS = new Map(Object.entries(GET).map(([name, [ns, cmd]]) => [idKey(ns, cmd), name]));
export const PUT_KEYS = new Map(Object.entries(PUT).map(([name, [ns, cmd]]) => [idKey(ns, cmd), name]));
/** Messages that exist but must never be sent. Listed so the refusal can say why. */
export const REFUSED = new Map([
  [idKey(0x02, 0x0b), "boot mode"],
  [idKey(0x02, 0x0c), "boot mode (can leave the headphones in a factory test mode)"],
]);

export const TONE_RANGE = 60; // bass and treble, as the headphones count them
export const VPT_LEVELS = 3; // pass-through levels 0..2

/* ------------------------------------------------------------------ models */

// How each family names its noise-control values. Only models with evidence may be changed (`writes`).
const FAMILY = {
  // Gadgetbridge, tested on a Pi5 S2: noise cancelling is on (3) or off (1); pass-through is a separate switch plus a level 0-2.
  pi: {
    label: "Pi series earbuds", ancStyle: "toggle", anc: { off: 1, anc: 3 }, vpt: true, wear: "switch", tone: false,
    reads: ["firmware", "name", "battery", "anc", "vptEnabled", "vptLevel", "wear"],
    writes: ["anc", "vptEnabled", "vptLevel", "wear"],
    source: "Gadgetbridge (tested on a Pi5 S2)",
  },
  // HeadBridge, validated on a Px7 S3 (firmware 3.17.4.17): off 0, noise cancelling 1, pass-through 2; bass and treble -60..60.
  px7s3: {
    label: "Px7 S3", ancStyle: "modes", anc: { off: 0, anc: 1, ambient: 2 }, vpt: false, wear: null, tone: true,
    reads: ["firmware", "name", "battery", "anc", "bass", "treble"],
    writes: ["anc", "bass", "treble"],
    source: "HeadBridge (validated on a Px7 S3)",
  },
  // HeadBridge, validated on the original Px8: off 1, noise cancelling 2, pass-through 3 (0 is rejected); bass and treble.
  px8: {
    label: "Px8", ancStyle: "modes", anc: { off: 1, anc: 2, ambient: 3 }, vpt: false, wear: null, tone: true,
    reads: ["firmware", "name", "battery", "anc", "bass", "treble"],
    writes: ["anc", "bass", "treble"],
    source: "HeadBridge (validated on the original Px8)",
  },
  // No evidence for this model's values: the app only reads (name, firmware, battery) and changes nothing.
  readonly: {
    label: "read-only", ancStyle: null, anc: null, vpt: false, wear: null, tone: false,
    reads: ["firmware", "name", "battery"], writes: [],
    source: null,
  },
};

const spec = (id, name, kind, family) => ({ id, name, kind, family, ...FAMILY[family], reads: new NativeSet(FAMILY[family].reads), writes: new NativeSet(FAMILY[family].writes) });

export const SPECS = {
  px7s2: spec("px7s2", "Px7 S2", "headphones", "readonly"),
  px7s2e: spec("px7s2e", "Px7 S2e", "headphones", "readonly"),
  px7s3: spec("px7s3", "Px7 S3", "headphones", "px7s3"),
  px8: spec("px8", "Px8", "headphones", "px8"),
  px8s2: spec("px8s2", "Px8 S2", "headphones", "readonly"),
  pi5s2: spec("pi5s2", "Pi5 S2", "earbuds", "pi"),
  pi7s2: spec("pi7s2", "Pi7 S2", "earbuds", "readonly"),
  pi6: spec("pi6", "Pi6", "earbuds", "readonly"),
  pi8: spec("pi8", "Pi8", "earbuds", "readonly"),
  "bw-generic": { ...spec("bw-generic", "Bowers & Wilkins headphones", "headphones", "readonly"), generic: true },
};
export const specOf = (id) => SPECS[id] || SPECS["bw-generic"];
export const canWrite = (sp, name) => sp.writes.has(name);
/** Does this model have the feature? "noise" | "passthrough" | "tone" | "wear" */
export function supports(sp, feature) {
  switch (feature) {
    case "noise": return sp.writes.has("anc");
    case "passthrough": return sp.vpt && sp.writes.has("vptEnabled");
    case "tone": return sp.tone && sp.writes.has("bass");
    case "wear": return !!sp.wear && sp.writes.has("wear");
    default: return false;
  }
}

/* ------------------------------------------------------------------ builders */

const read = (name) => ({ ns: GET[name][0], cmd: GET[name][1], values: [], get: name, key: "get:" + name, label: "read " + name });
const write = (name, value) => ({ ns: PUT[name][0], cmd: PUT[name][1], values: [value], put: name, key: "put:" + name, label: `set ${name} ${value}` });

export const Get = {
  firmware: () => read("firmware"),
  name: () => read("name"),
  battery: () => read("battery"),
  anc: () => read("anc"),
  vptLevel: () => read("vptLevel"),
  vptEnabled: () => read("vptEnabled"),
  wear: () => read("wear"),
  bass: () => read("bass"),
  treble: () => read("treble"),
  /** Every read this model answers, in the order the app asks for them. */
  all: (sp) => sp.reads.size ? [...sp.reads].map(read) : [],
};

export const Set = {
  /** mode: "anc" | "ambient" | "off". Earbuds switch noise cancelling and pass-through separately. */
  noise(sp, mode) {
    if (!sp.anc) return [];
    if (sp.ancStyle === "toggle") return [write("anc", mode === "anc" ? sp.anc.anc : sp.anc.off), write("vptEnabled", mode === "ambient")];
    return sp.anc[mode] == null ? [] : [write("anc", sp.anc[mode])];
  },
  /** level 0..2 */
  vptLevel: (level) => write("vptLevel", Math.max(0, Math.min(VPT_LEVELS - 1, Math.round(level)))),
  wear: (on) => write("wear", !!on),
  bass: (v) => write("bass", Math.max(-TONE_RANGE, Math.min(TONE_RANGE, Math.round(v)))),
  treble: (v) => write("treble", Math.max(-TONE_RANGE, Math.min(TONE_RANGE, Math.round(v)))),
};

/* ------------------------------------------------------------------ decoding */

const level = (v) => (typeof v === "number" && v >= 0 && v <= 100 ? v : null); // 255 and anything else odd means "unknown"
const int = (v) => (typeof v === "number" ? v : null);

/** The generic mode ("anc" | "ambient" | "off") the raw noise values mean for this model, or null if unknown. */
export function noiseFrom(sp, s) {
  if (!sp.anc) return null;
  if (sp.ancStyle === "toggle") return s.ancRaw === sp.anc.anc ? "anc" : s.vptEnabled ? "ambient" : "off";
  for (const [mode, v] of Object.entries(sp.anc)) if (v === s.ancRaw) return mode;
  return null;
}

/**
 * Decode one message into { name, patch }. `patch` is state to merge; `ack` names a setting whose write was
 * confirmed (the session then reads it back, since some models apply a setting a moment after confirming it).
 */
export function decode(sp, m) {
  const k = idKey(m.ns, m.cmd);
  const v = m.values[0];
  const get = GET_KEYS.get(k);
  if (m.kind === "response" && PUT_KEYS.has(k)) return { name: "confirmed " + PUT_KEYS.get(k), patch: {}, ack: PUT_KEYS.get(k), error: m.error };
  if (!get) return null;
  if (m.error) return { name: get, patch: {}, error: m.error };
  switch (get) {
    case "firmware": {
      if (typeof v !== "string") return { name: get, patch: {} };
      const sub = /\(([^)]*)\)/.exec(v);
      return { name: "firmware", patch: { firmware: v, firmwareSub: sub ? sub[1] : null } };
    }
    case "name": return { name: "name", patch: typeof v === "string" ? { deviceName: v } : {} };
    case "battery": {
      if (Array.isArray(v)) {
        const [l, r, c] = v.map(level);
        const buds = [l, r].filter((x) => x != null);
        return { name: "battery", patch: { batteryL: l ?? null, batteryR: r ?? null, batteryCase: c ?? null, battery: buds.length ? Math.min(...buds) : null } };
      }
      return { name: "battery", patch: { battery: level(v) } };
    }
    case "anc": return typeof v === "number" ? { name: "noise mode", patch: { ancRaw: v } } : { name: get, patch: {} };
    case "vptEnabled": return typeof v === "boolean" ? { name: "pass-through", patch: { vptEnabled: v } } : { name: get, patch: {} };
    case "vptLevel": return typeof v === "number" ? { name: "pass-through level", patch: { vptLevel: Math.max(0, Math.min(VPT_LEVELS - 1, v)) } } : { name: get, patch: {} };
    case "wear": return { name: "wear sensor", patch: typeof v === "boolean" ? { wearSensor: v } : typeof v === "number" ? { wearSensor: v !== 0 } : {} };
    case "bass": return { name: "bass", patch: int(v) == null ? {} : { bass: v } };
    case "treble": return { name: "treble", patch: int(v) == null ? {} : { treble: v } };
    default: return null;
  }
}
