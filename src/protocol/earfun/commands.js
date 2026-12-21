// EarFun settings over GAIA over the serial port service. Command numbers and byte layouts are protocol facts taken from
// the open-source Gadgetbridge project (AGPL-3.0, codeberg.org/Freeyourgadget/Gadgetbridge); no code is copied.
// Only the commands below are ever sent: no factory reset, reboot, renaming, pairing or firmware update.

export const VENDOR = 0x000a;
export const VENDOR_EQ = 0x001d;
export const UUIDS = ["00001101-0000-1000-8000-00805f9b34fb", "00001107-d102-11e1-9b23-00025b00a5a5"];

export const CMD = {
  batteryL: 0x0306, batteryR: 0x0307, batteryCase: 0x0317, firmware: 0x0309,
  gameSet: 0x0312, gameGet: 0x0313, ambientSet: 0x0314, ambientGet: 0x0315,
  touchSet: 0x0334, touchGet: 0x0335, promptSet: 0x0338, promptGet: 0x0339,
  ancModeSet: 0x033a, ancModeGet: 0x033b, transModeSet: 0x033c, transModeGet: 0x033d,
  inEarSet: 0x0349, inEarGet: 0x034a,
  eqSet: 0x0e01,
};

export const AMBIENT = { off: 0, anc: 1, ambient: 2 };
export const ANC_MODES = [
  { value: 2, label: "Strong" }, { value: 3, label: "Balanced" }, { value: 4, label: "Adapts to surroundings" }, { value: 0, label: "Adapts to your ear" }, { value: 1, label: "Wind" },
];
export const TRANSPARENCY_MODES = [{ value: 0, label: "Default" }, { value: 1, label: "Natural" }];
export const PROMPT_VOLUMES = [{ value: 0, label: "Loudest" }, { value: 1, label: "Loud" }, { value: 2, label: "Medium" }, { value: 3, label: "Quiet" }, { value: 4, label: "Off" }];

// The equalizer is a set of fixed filters per model; only the gain of each is chosen. It cannot be read back.
const band = (id, hz, q) => ({ id, hz, q });
const TEN = [31.5, 63, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
const EQ10 = [0x005e, 0x00bd, 0x0177, 0x02ee, 0x05dc, 0x0bb8, 0x1770, 0x2ee0, 0x5dc0, 0xbb80].map((hz, i) => band(0xa1 + i, hz, 0x0b33));
const EQ6 = [0x00bd, 0x021c, 0x05dc, 0x0bb8, 0x5dc0, 0xafc8].map((hz, i) => band(0xa1 + i, hz, i === 0 ? 0x0b33 : 0x0999));
// The Air S also takes four fixed filters after its six, at these gains in dB.
const EQ6_FIXED = [[0xa7, 0x0063, 0x0800, 4.5], [0xa8, 0x0258, 0x0999, -4.5], [0xa9, 0x1770, 0x0e66, 1.5], [0xaa, 0xafc8, 0x0999, 3.5]];
export const EQ_LIMIT = 6; // dB either way

export const SPECS = {
  "earfun-airpro4": { id: "earfun-airpro4", bands: EQ10, labels: TEN, features: ["modes", "prompt", "touch", "inEar"] },
  "earfun-freepro3": { id: "earfun-freepro3", bands: EQ10, labels: TEN, features: ["modes", "prompt"] },
  "earfun-airs": { id: "earfun-airs", bands: EQ6, fixed: EQ6_FIXED, labels: [63, 180, 500, 1000, 8000, 15000], features: [] },
  "earfun-generic": { id: "earfun-generic", bands: [], labels: [], features: [], readOnly: true },
};
export const specOf = (modelId) => SPECS[modelId] || SPECS["earfun-generic"];

const write = (cmd, payload, label, key = `set${cmd}`) => ({ cmd, payload, label, key });
const read = (cmd, label, cap) => ({ cmd, payload: [], label, cap, key: `get${cmd}` });

export function reads(spec) {
  const list = [read(CMD.firmware, "firmware"), read(CMD.batteryL, "left battery"), read(CMD.batteryR, "right battery"), read(CMD.batteryCase, "case battery")];
  if (spec.readOnly) return list;
  list.push(read(CMD.ambientGet, "noise control", "ambient"), read(CMD.gameGet, "game mode", "game"));
  if (spec.features.includes("modes")) list.push(read(CMD.ancModeGet, "noise cancelling mode", "ancMode"), read(CMD.transModeGet, "transparency mode", "transMode"));
  if (spec.features.includes("prompt")) list.push(read(CMD.promptGet, "voice prompt volume", "prompt"));
  if (spec.features.includes("touch")) list.push(read(CMD.touchGet, "touch controls", "touch"));
  if (spec.features.includes("inEar")) list.push(read(CMD.inEarGet, "in-ear detection", "inEar"));
  return list;
}

const u16 = (v) => [(v >> 8) & 0xff, v & 0xff];
const filter = (id, hz, gain, q) => ({ cmd: CMD.eqSet, vendor: VENDOR_EQ, payload: [id, 0xff, 0x98, ...u16(hz), ...u16(Math.round(gain * 60) & 0xffff), ...u16(q)], label: `equalizer filter ${id.toString(16)}`, key: `eq${id}`, noReply: true });

export const Set = {
  noise: (mode) => [write(CMD.ambientSet, [AMBIENT[mode] ?? 0], `noise control ${mode}`), read(CMD.ambientGet, "noise control")],
  ancMode: (v) => [write(CMD.ancModeSet, [v], "noise cancelling mode"), read(CMD.ancModeGet, "noise cancelling mode")],
  transMode: (v) => [write(CMD.transModeSet, [v], "transparency mode"), read(CMD.transModeGet, "transparency mode")],
  game: (on) => [write(CMD.gameSet, [on ? 1 : 0], "game mode"), read(CMD.gameGet, "game mode")],
  // The earbuds use 0 for "on" here.
  touch: (on) => [write(CMD.touchSet, [on ? 0 : 1], "touch controls"), read(CMD.touchGet, "touch controls")],
  inEar: (on) => [write(CMD.inEarSet, [on ? 0 : 1], "in-ear detection"), read(CMD.inEarGet, "in-ear detection")],
  prompt: (v) => [write(CMD.promptSet, [v], "voice prompt volume"), read(CMD.promptGet, "voice prompt volume")],
  /** gains: one dB value per band. */
  eq: (spec, gains) => [
    ...spec.bands.map((b, i) => filter(b.id, b.hz, Math.max(-EQ_LIMIT, Math.min(EQ_LIMIT, gains[i] || 0)), b.q)),
    ...(spec.fixed || []).map(([id, hz, q, gain]) => filter(id, hz, gain, q)),
  ],
};

const READS = new globalThis.Set([CMD.firmware, CMD.batteryL, CMD.batteryR, CMD.batteryCase, CMD.gameGet, CMD.ambientGet, CMD.touchGet, CMD.promptGet, CMD.ancModeGet, CMD.transModeGet, CMD.inEarGet]);
const WRITES = new globalThis.Set([CMD.gameSet, CMD.ambientSet, CMD.touchSet, CMD.promptSet, CMD.ancModeSet, CMD.transModeSet, CMD.inEarSet, CMD.eqSet]);

/** The allow-list every outgoing request passes. */
export function guard(r, spec) {
  if ((r.vendor === VENDOR_EQ) !== (r.cmd === CMD.eqSet)) return "wrong vendor for the command";
  if (READS.has(r.cmd)) return null;
  if (!WRITES.has(r.cmd)) return "not an allowed command";
  return spec.readOnly ? "this model is read only" : null;
}

const percent = (v) => (v > 0 && v <= 100 ? v : null);

/** A reply's payload is a status byte and then the value. */
export function decode(cmd, p) {
  if (p.length < 2 || p[0] !== 0) return {};
  const v = p[1];
  switch (cmd) {
    case CMD.batteryL: return { batteryL: percent(v) };
    case CMD.batteryR: return { batteryR: percent(v) };
    case CMD.batteryCase: return { batteryCase: percent(v) };
    case CMD.firmware: {
      // "model_version" as text.
      const text = String.fromCharCode(...p.subarray(1)).replace(/\0+$/, "");
      const [name, ver] = text.split("_");
      return ver ? { firmware: ver, deviceName: name } : { firmware: text };
    }
    case CMD.ambientGet: {
      const mode = Object.keys(AMBIENT).find((k) => AMBIENT[k] === v);
      return mode ? { noiseMode: mode } : {};
    }
    case CMD.gameGet: return { gameMode: v === 1 };
    case CMD.ancModeGet: return { ancMode: v };
    case CMD.transModeGet: return { transMode: v };
    case CMD.touchGet: return { touchOn: v === 0, touchPanel: v === 0 };
    case CMD.inEarGet: return { inEar: v === 0 };
    case CMD.promptGet: return { promptVolume: v };
    default: return {};
  }
}
