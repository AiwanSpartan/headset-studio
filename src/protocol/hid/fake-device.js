// Simulated USB headsets for demo mode and tests: they take the same bytes as the real ones and answer in the same layout.
import { HID_SPECS } from "./specs.js";
import { inzoneParse } from "./families.js";
import allow from "../../../app/hid-allow.cjs";

const at = (size, values) => { const r = new Array(size).fill(0); for (const [i, v] of Object.entries(values)) r[i] = v; return r; };

/** Replies to one written report, per family. `sim` holds the pretend headset's values. */
const REPLIES = {
  nova7: (b, sim) => (b[1] === 0xb0 ? [at(64, { 0: 0xb0, 2: sim.pid === 0x2202 ? 3 : sim.battery, 3: 3, 4: 100, 5: 100 })] : b[1] === 0x20 ? [at(64, { 0: 0x20, 2: 1 })] : []),
  nova5: (b, sim) => (b[1] === 0xb0 ? [at(64, { 0: 0xb0, 1: 3, 3: sim.battery, 5: 100, 6: 100 })] : b[1] === 0x20 ? [at(64, { 0: 0x20, 62: 4 })] : []),
  nova3: () => [],
  arctis7: (b, sim) => (b[1] === 0x18 ? [at(8, { 0: 6, 1: 0x18, 2: sim.battery })] : b[1] === 0x24 ? [at(8, { 0: 6, 1: 0x24 })] : []),
  arctis7plus: (b) => (b[1] === 0xb0 ? [at(64, { 0: 0xb0, 1: 3, 2: 3, 4: 100, 5: 100 })] : []),
  g733: (b) => (b[2] === 0x08 ? [at(20, { 0: 0x11, 1: 0xff, 2: 0x08, 3: 0x0a, 4: 0x0f, 5: 0x3c, 6: 1 })] : []),
  g535: (b) => (b[2] === 0x05 && b[3] === 0x0d ? [at(20, { 0: 0x11, 1: 0xff, 2: 0x05, 3: 0x0d, 4: 0x0f, 5: 0x3c, 6: 1 })] : [at(20, { 0: 0x11, 1: 0xff, 2: b[2], 3: b[3], 4: b[4] })]),
  centurion: (b, sim) => {
    const reply = (payload) => at(64, Object.assign({ 0: 0x51, 1: payload.length + 1 }, Object.fromEntries(payload.map((v, i) => [i + 3, v]))));
    if (b[4] === 0x1a) return []; // the older battery request: this pretend headset uses the newer one
    if (b[3] === 0x00) return [reply([0x00, 0x01, 0x02])]; // the bridge is feature 2
    const [sub, fn] = [b[8], b[9]];
    const feature = { 0x0104: 5, 0x0108: 6, 0x0604: 7 };
    const data = sub === 0 ? [feature[(b[10] << 8) | b[11]] || 0, 0, 0] : sub === 5 ? [sim.battery, 0, 0] : sub === 7 && fn === 0x01 ? [0x01, 0xff, 40, 0] : [];
    return [reply([0x02, 0x11]), reply([0x02, 0x10, 0x00, 0x00, 0x00, sub, fn, ...data])];
  },
  a50gen4: (b, sim) => {
    const value = { 0x54: [0x02], 0x7c: [sim.battery], 0x72: [128], 0x68: [0x68, b[3], 40], 0x6c: [sim.preset], 0x62: [0x62, b[3]], 0x63: [0x63, b[3]], 0x67: [0x67, b[3]], 0x6f: [0x6f] }[b[1]] || [];
    if (b[1] === 0x67) sim.preset = b[3];
    return [at(64, Object.assign({ 0: 0x02, 1: 0x02 }, Object.fromEntries(value.map((v, i) => [i + 3, v]))))];
  },
  a50gen5: (b, sim) => (b[5] === 0x0c ? [at(64, { 0: 0x02, 1: 0x0c, 2: 6, 4: b[4], 6: b[4] === 0x06 ? sim.battery : 6 })] : []),
  cloud2: (b, sim) => [at(20, { 0: 6, 1: 0xff, 2: 0xbb, 3: b[3], 4: b[3] === 0x22 ? b[4] : 0, 7: b[3] === 0x02 ? sim.battery : 0 })],
  cloud3s: (b, sim) => (b[3] === 0x01 ? [at(64, { 0: 0x0c, 1: 0x02, 2: 0x03, 3: 0x01, 5: b[5], 6: b[5] === 0x02 ? 0x02 : b[5] === 0x06 ? sim.battery : 0 })] : []),
  void: (b, sim) => (b[0] === 0xc9 && b[1] === 0x64 ? [[0x64, 0, sim.battery, 0, 1]] : b[0] === 0xc9 ? [at(8, { 0: 0x65 })] : []),
  virtuoso: (b, sim) => {
    if (b[1] !== 0x09) return []; // behind a receiver only the headset answers
    const v = b[2] === 0x02 ? ({ 0x0f: sim.battery * 10, 0x10: 2 }[b[3]] ?? 0) : 0;
    return [at(64, { 0: 0x01, 1: 0x01, 2: b[2], 4: v & 0xff, 5: (v >> 8) & 0xff })];
  },
  inzone: (b, sim) => {
    const [event, type, tid] = [b[9], b[10], b[11] | (b[12] << 8)];
    if (type === 0x02 && event === 0x41) sim.ambient = b[13];
    const payload = type === 0x02 ? [] : { 0x04: [0, sim.battery], 0x22: [45], 0x41: [sim.ambient, 0, 10, 0] }[event] || [];
    const n = payload.length;
    const r = at(64, { 0: 0x02, 1: 12 + n, 2: 0x04, 3: 0xff, 6: 0x96, 7: 0xc3, 8: 0x14, 9: event, 10: type === 0x02 ? 0x20 : 0x10, 11: tid & 0xff, 12: tid >> 8 });
    payload.forEach((v, i) => (r[13 + i] = v));
    let sum = 0;
    for (let i = 5; i <= 12 + n; i++) sum += r[i];
    r[13 + n] = sum & 0xff;
    return inzoneParse(r) ? [r] : [];
  },
};

export function createHidDemoTransport(model, { productId } = {}) {
  const spec = HID_SPECS[model];
  const sim = { pid: productId ?? allow.ALLOW[model]?.productIds[0], battery: 76, preset: 1, ambient: 1 };
  const sent = [];
  let dataCb = () => {};
  const answer = (kind) => (bytes) => {
    sent.push({ kind, bytes: [...bytes] });
    for (const reply of (kind === "output" && REPLIES[spec.family]?.(bytes, sim)) || []) setTimeout(() => dataCb(reply), 0);
    return Promise.resolve();
  };
  return {
    kind: "demo",
    productId: sim.pid,
    sent,
    write: answer("output"),
    feature: answer("feature"),
    onData: (cb) => (dataCb = cb),
    onClose: () => {},
    close: () => {},
  };
}
