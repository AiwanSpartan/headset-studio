// Sennheiser MOMENTUM 4 and MOMENTUM True Wireless 4 settings over GAIA v3 (Sennheiser vendor id 0x0495).
// Command numbers and byte layouts are protocol facts taken from open-source projects (no code copied):
//   Gadgetbridge (AGPL-3.0), codeberg.org/Freeyourgadget/Gadgetbridge - MOMENTUM True Wireless 4
//   momentum (MIT), github.com/seg6/momentum, momentum-control (MIT), github.com/mislavperi/momentum-control and
//   hushd (MIT), github.com/glaucomaa/hushd - MOMENTUM 4
// Only the commands below are ever sent: no factory reset, no paired-device changes, no firmware update.

export const VENDOR = 0x0495;
export const UUIDS = ["a2129ff3-081b-4c45-8afe-469d9c4842ec", "00001101-0000-1000-8000-00805f9b34fb"];
export const EQ_LABELS = ["63", "250", "1k", "4k", "8k"];
export const EQ_LIMIT = 60; // tenths of a dB either way

export const CMD = {
  register: 0x0007,
  onHeadSet: 0x0400, onHeadGet: 0x0401,
  charging: 0x0602, battery: 0x0603,
  soundModeSet: 0x0803, soundModeGet: 0x0804,
  autoAnswerSet: 0x080a, autoAnswerGet: 0x080b,
  smartPauseSet: 0x080c, smartPauseGet: 0x080d,
  comfortCallSet: 0x0814, comfortCallGet: 0x0815,
  eqSet: 0x1001, eqGet: 0x1002,
  bassSet: 0x1008, bassGet: 0x1009,
  firmware: 0x1201, model: 0x1206,
  touchLockSet: 0x1606, touchLockGet: 0x1607,
  budsLevelSet: 0x1802, budsLevelGet: 0x1803,
  transparentSet: 0x1804, transparentGet: 0x1805,
  ancModeSet: 0x1a00, ancModeGet: 0x1a01,
  levelSet: 0x1a02, levelGet: 0x1a03,
  ancSet: 0x1a04, ancGet: 0x1a05,
};
export const WIND = 1, ADAPTIVE = 3;
const FEATURES = { battery: 3, eq: 8, touch: 11, transparent: 12, anc: 13 };

export const SPECS = {
  momentum4: {
    id: "momentum4", buds: false, levelSet: CMD.levelSet, levelGet: CMD.levelGet, levelStep: 1, eqApply: true,
    windModes: [{ value: 0, label: "Off" }, { value: 2, label: "Auto" }, { value: 1, label: "Maximum" }],
    extras: ["adaptive", "comfortCall", "onHead"],
  },
  momentumtw4: {
    id: "momentumtw4", buds: true, levelSet: CMD.budsLevelSet, levelGet: CMD.budsLevelGet, levelStep: 25, eqApply: false,
    windModes: [{ value: 0, label: "Off" }, { value: 1, label: "On" }],
    extras: [],
  },
  "sennheiser-generic": { id: "sennheiser-generic", buds: false, readOnly: true, windModes: [], extras: [] },
};
export const specOf = (modelId) => SPECS[modelId] || SPECS["sennheiser-generic"];

const req = (cmd, payload, label, extra) => ({ cmd, payload, label, ...extra });
const read = (cmd, label, cap, payload = []) => req(cmd, payload, label, { cap, key: `get${cmd}:${payload}` });

/** Everything that is read once after connecting. A refused read hides its control. */
export function reads(spec) {
  const list = [read(CMD.firmware, "firmware"), read(CMD.model, "model"), read(CMD.battery, "battery"), read(CMD.charging, "charging")];
  if (spec.readOnly) return list;
  for (const [name, id] of Object.entries(FEATURES)) list.push(req(CMD.register, [id], `notify ${name}`, { key: `reg${id}` }));
  list.push(
    read(CMD.ancGet, "noise cancelling", "anc"),
    read(CMD.transparentGet, "transparency", "transparent"),
    read(CMD.ancModeGet, "noise settings", "ancModes"),
    read(spec.levelGet, "transparency level", "level"),
    read(CMD.bassGet, "bass boost", "bass"),
    read(CMD.smartPauseGet, "smart pause", "smartPause"),
    read(CMD.autoAnswerGet, "auto answer", "autoAnswer"),
    read(CMD.touchLockGet, "touch lock", "touchLock"),
    ...EQ_LABELS.map((_, band) => read(CMD.eqGet, `equalizer band ${band + 1}`, "eq", [band])),
  );
  if (spec.extras.includes("comfortCall")) list.push(read(CMD.comfortCallGet, "comfort call", "comfortCall"));
  if (spec.extras.includes("onHead")) list.push(read(CMD.onHeadGet, "on-head detection", "onHead"));
  return list;
}

const bool = (v) => (v ? 1 : 0);
const write = (cmd, payload, label, key = `set${cmd}`) => req(cmd, payload, label, { key });
/** A write is followed by a read, so the screen shows what the headset really holds. */
export const Set = {
  noise: (mode) => [
    ...(mode === "ambient"
      ? [write(CMD.transparentSet, [1], "transparency on")]
      : [write(CMD.transparentSet, [0], "transparency off"), write(CMD.ancSet, [bool(mode === "anc")], `noise cancelling ${mode === "anc" ? "on" : "off"}`)]),
    read(CMD.transparentGet, "transparency"), read(CMD.ancGet, "noise cancelling"),
  ],
  level: (spec, v) => {
    const step = spec.levelStep;
    return [write(spec.levelSet, [Math.max(0, Math.min(100, Math.round(v / step) * step))], "transparency level"), read(spec.levelGet, "transparency level")];
  },
  wind: (v) => [write(CMD.ancModeSet, [WIND, v], "wind noise reduction", "wind"), read(CMD.ancModeGet, "noise settings")],
  adaptive: (on) => [write(CMD.ancModeSet, [ADAPTIVE, bool(on)], "adaptive noise cancelling", "adaptive"), read(CMD.ancModeGet, "noise settings")],
  /** bands: five gains in tenths of a dB. The MOMENTUM 4 also needs its sound mode written before they apply. */
  eq: (spec, bands) => {
    const gains = bands.map((g) => Math.max(-EQ_LIMIT, Math.min(EQ_LIMIT, Math.round(g))));
    const list = gains.map((g, band) => write(CMD.eqSet, [band, g & 0xff], `equalizer band ${band + 1}`, `eq${band}`));
    if (spec.eqApply) list.push(write(CMD.soundModeSet, [0x00, 0x01], "apply equalizer", "eqApply"));
    return list;
  },
  bass: (on) => [write(CMD.bassSet, [bool(on)], "bass boost")],
  smartPause: (on) => [write(CMD.smartPauseSet, [bool(on)], "smart pause")],
  autoAnswer: (on) => [write(CMD.autoAnswerSet, [bool(on)], "auto answer")],
  comfortCall: (on) => [write(CMD.comfortCallSet, [bool(on)], "comfort call")],
  touchLock: (on) => [write(CMD.touchLockSet, [bool(on)], "touch lock")],
  onHead: (on) => [write(CMD.onHeadSet, [bool(on)], "on-head detection")],
};

const READS = new globalThis.Set([CMD.register, CMD.firmware, CMD.model, CMD.battery, CMD.charging, CMD.ancGet, CMD.ancModeGet, CMD.transparentGet, CMD.levelGet, CMD.budsLevelGet,
  CMD.soundModeGet, CMD.eqGet, CMD.bassGet, CMD.smartPauseGet, CMD.autoAnswerGet, CMD.comfortCallGet, CMD.touchLockGet, CMD.onHeadGet]);
const WRITES = new globalThis.Set([CMD.ancSet, CMD.ancModeSet, CMD.transparentSet, CMD.levelSet, CMD.budsLevelSet, CMD.soundModeSet, CMD.eqSet, CMD.bassSet,
  CMD.smartPauseSet, CMD.autoAnswerSet, CMD.comfortCallSet, CMD.touchLockSet, CMD.onHeadSet]);

/** The allow-list every outgoing request passes. */
export function guard(r, spec) {
  if (READS.has(r.cmd)) return null;
  if (!WRITES.has(r.cmd)) return "not an allowed command";
  return spec.readOnly ? "this model is read only" : null;
}

const version = (p) => (p.length >= 6 ? [0, 2, 4].map((i) => (p[i] << 8) | p[i + 1]).join(".") : null);
const percent = (v, bud) => (v == null || v > 100 || (bud && v === 0) ? null : v);
const signed = (b) => (b << 24) >> 24;
const flag = (key) => (p) => ({ [key]: p[0] !== 0 });

/** The state change a reply or notification of `cmd` carries. `asked` is the request's payload (null for a notification). */
export function decode(cmd, p, spec, state, asked) {
  if (!p.length) return {};
  switch (cmd) {
    case CMD.firmware: { const v = version(p); return v ? { firmware: v } : {}; }
    case CMD.model: return { deviceName: String.fromCharCode(...p).replace(/\0+$/, "") };
    case CMD.battery:
      return p.length >= 3
        ? { batteryL: percent(p[0], true), batteryR: percent(p[1], true), batteryCase: percent(p[2]) }
        : { battery: percent(p[0]) };
    case CMD.charging: return p.length >= 2 ? { chargingL: p[0] === 1, chargingR: p[1] === 1 } : { charging: p[0] === 1 };
    case CMD.ancGet: return noise({ ancOn: p[0] !== 0 }, state);
    case CMD.transparentGet: return noise({ transparencyOn: p[0] !== 0 }, state);
    case CMD.ancModeGet: {
      const out = {};
      for (let i = 0; i + 1 < p.length; i += 2) {
        if (p[i] === WIND) out.windMode = p[i + 1];
        if (p[i] === ADAPTIVE) out.adaptive = p[i + 1] !== 0;
      }
      return out;
    }
    case CMD.levelGet:
    case CMD.budsLevelGet: return { transparencyLevel: p[0], ambientLevel: Math.round(p[0] / 5) };
    case CMD.eqGet: {
      // A notification lists all five bands; a reply carries the one that was asked for.
      if (!asked) return p.length === EQ_LABELS.length ? { eq: Array.from(p, signed) } : {};
      const eq = [...state.eq];
      eq[asked[0]] = signed(p[0]);
      return { eq };
    }
    case CMD.bassGet: return flag("bassBoost")(p);
    case CMD.smartPauseGet: return flag("smartPause")(p);
    case CMD.autoAnswerGet: return flag("autoAnswer")(p);
    case CMD.comfortCallGet: return flag("comfortCall")(p);
    case CMD.touchLockGet: return { touchLock: p[0] !== 0, touchPanel: p[0] === 0 };
    case CMD.onHeadGet: return flag("onHead")(p);
    default: return {};
  }
}

/** Transparency wins over noise cancelling when both are on. */
function noise(p, state) {
  const s = { ...state, ...p };
  return { ...p, noiseMode: s.transparencyOn ? "ambient" : s.ancOn ? "anc" : "off" };
}
