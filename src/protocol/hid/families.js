// One entry per protocol family, ported from HeadsetControl (https://github.com/Sapd/HeadsetControl, GPL-3.0,
// lib/devices/*.hpp). Byte 0 of every write is the HID report id, exactly as HeadsetControl lays its buffers out.
//   read(ctx)             ask the headset for what it can report; returns a state patch
//   set(ctx, key, value)  write one setting (sidetone, inactive, lights, micLed, voicePrompts, eqPreset, eqBands, noise)
//   allow                 the only writes the session lets through (null = any byte); nothing else can be sent
// ctx = { io, pid, spec, memo }; io = { write, feature, read(ms, match), drain, pause }.
// Nothing here sends a firmware-update command.

const TIMEOUT = 1500;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
/** HeadsetControl's integer range map. */
export const map = (v, a, b, c, d) => c + Math.trunc(((clamp(v, a, b) - a) * (d - c)) / (b - a));
export const pad = (bytes, size) => { const out = new Array(size).fill(0); bytes.forEach((b, i) => (out[i] = b & 0xff)); return out; };
const presetBands = (ctx, i) => ctx.spec.eq.presets[i].bands;
const need = (reply, what = "reply") => { if (!reply) throw new Error(`No ${what} from the headset`); return reply; };
/** Drop anything stale, write, and take the next report that fits. */
async function ask(ctx, bytes, match, ms = TIMEOUT) {
  ctx.io.drain();
  await ctx.io.write(bytes);
  return ctx.io.read(ms, match);
}
const offline = { online: false, battery: null, charging: false };
const level = (battery, charging) => ({ online: true, battery: clamp(battery, 0, 100), charging: !!charging });
/** ChatMix as 0..128 (64 = even) from separate game and chat volumes. */
const mix = (game, chat, max = 100) => 64 - (map(chat, 0, max, 0, -64) + map(game, 0, max, 0, 64));

/* ------------------------------------------------------------------ SteelSeries */

const NOVA7_DISCRETE = [0x2202, 0x2206, 0x220a, 0x223a, 0x227a, 0x22a4];
export const NOVA7P = [0x220a, 0x22a7, 0x2298];

const nova7 = {
  allow: [[0, 0xb0], [0, 0x20], [0, 0x39], [0, 0x09], [0, 0xa3], [0, 0x33], [0, 0xae]],
  async read(ctx) {
    const d = need(await ask(ctx, [0, 0xb0], (r) => r[0] === 0xb0), "status");
    const patch = d[3] === 0 ? { ...offline } : level(NOVA7_DISCRETE.includes(ctx.pid) ? map(d[2], 0, 4, 0, 100) : d[2], d[3] === 1 || d[3] === 2);
    if (!NOVA7P.includes(ctx.pid)) patch.chatmix = mix(d[4], d[5]);
    // Reading sidetone back is only verified on the Nova 7 Gen 2.
    if (ctx.pid === 0x227e) {
      const s = await ask(ctx, pad([0, 0x20], 64), (r) => r[0] === 0x20);
      if (s && s[2] <= 3) patch.sidetone = s[2];
    }
    return patch;
  },
  async set(ctx, key, value) {
    const send = (b) => ctx.io.write(pad(b, 64));
    if (key === "sidetone") { await send([0, 0x39, value]); if (ctx.pid === 0x227e) await send([0, 0x09]); }
    else if (key === "inactive") await send([0, 0xa3, value]);
    else if (key === "micLed") await send([0, 0xae, value]);
    else if (key === "eqPreset" || key === "eqBands") {
      const bands = key === "eqPreset" ? presetBands(ctx, value) : value;
      await send([0, 0x33, ...bands.map((g) => Math.trunc(0x14 + g))]);
    }
  },
};

const NOVA5_FREQS = [32, 64, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
const nova5 = {
  allow: [[0, 0xb0], [0, 0x20], [0, 0x39], [0, 0x09], [0, 0x35, 0x01], [0, 0xa3], [0, 0xae], [0, 0x33]],
  async read(ctx) {
    const d = need(await ask(ctx, [0, 0xb0], (r) => r[0] === 0xb0), "status");
    const patch = d[1] === 0x02 ? { ...offline } : level(d[3], d[4] === 1);
    patch.chatmix = mix(d[5], d[6]);
    const s = await ask(ctx, pad([0, 0x20], 64), (r) => r[0] === 0x20);
    if (s && s.length > 62 && s[62] <= 10) patch.sidetone = s[62];
    return patch;
  },
  async set(ctx, key, value) {
    const send = (b) => ctx.io.write(pad(b, 64));
    const save = async () => { await send([0, 0x09]); await send([0, 0x35, 0x01]); };
    if (key === "sidetone") { await send([0, 0x39, value]); await save(); }
    else if (key === "inactive") await send([0, 0xa3, value]);
    else if (key === "micLed") { await send([0, 0xae, value === 2 ? 0x04 : value === 3 ? 0x0a : value]); await save(); }
    else if (key === "eqPreset" || key === "eqBands") {
      const bands = key === "eqPreset" ? presetBands(ctx, value) : value;
      await send([0, 0x33, ...bands.flatMap((g, i) => {
        const raw = Math.trunc(20 + g * 2);
        const flag = raw !== 20 && i === 0 ? 0x04 : raw !== 20 && i === 9 ? 0x05 : 0x01;
        return [NOVA5_FREQS[i] & 0xff, NOVA5_FREQS[i] >> 8, flag, raw, 0x86, 0x05];
      })]);
      await save();
    }
  },
};

const NOVA3_RAW = [[0x14, 0x14, 0x14, 0x14, 0x14, 0x14], [0x1c, 0x19, 0x11, 0x14, 0x14, 0x14], [0x1a, 0x17, 0x0f, 0x12, 0x17, 0x1a], [0x0c, 0x0d, 0x11, 0x18, 0x1c, 0x14]];
// Feature reports, and nothing to read back.
const nova3 = {
  allow: [[6, 0x39], [6, 0x09], [6, 0x37], [6, 0xae], [6, 0x33]],
  async read() { return {}; },
  async set(ctx, key, value) {
    const send = (b) => ctx.io.feature(pad(b, 64));
    const save = () => send([6, 0x09]);
    if (key === "sidetone") { await send([6, 0x39, value]); await save(); }
    else if (key === "micLed") { await send([6, 0xae, value]); await save(); }
    else if (key === "eqPreset") { await send([6, 0x33, ...NOVA3_RAW[value]]); await save(); }
    else if (key === "eqBands") await send([6, 0x33, ...value.map((g) => Math.trunc(0x14 + 2 * g))]);
  },
};

const arctis7 = {
  allow: [[6, 0x18], [6, 0x24], [6, 0x35], [6, 0x09], [6, 0x51], [6, 0x55, 0x01]],
  async read(ctx) {
    const b = need(await ask(ctx, [6, 0x18]), "battery reply");
    const patch = level(b[2], false);
    const c = await ask(ctx, [6, 0x24]);
    if (c) patch.chatmix = c[2] === 0 && c[3] === 0 ? 64 : c[2] === 0 ? 64 - (255 - c[3]) : 64 + (255 - c[2]);
    return patch;
  },
  async set(ctx, key, value) {
    const send = async (b) => { await ctx.io.write(pad(b, 31)); await ctx.io.write(pad([6, 0x09], 31)); };
    if (key === "sidetone") await send(value > 0 ? [6, 0x35, 0x01, 0x00, value] : [6, 0x35]);
    else if (key === "inactive") await send([6, 0x51, Math.min(value, 90)]);
    else if (key === "lights") await send([6, 0x55, 0x01, value ? 0x02 : 0x00]);
  },
};

const SS7P_ROWS = [
  [0x18, 0x18, 0x18, 0x18, 0x18, 0x18, 0x18, 0x18, 0x18, 0x18], [0x1f, 0x20, 0x1a, 0x15, 0x15, 0x16, 0x16, 0x16, 0x16, 0x23],
  [0x1e, 0x1b, 0x15, 0x10, 0x10, 0x13, 0x1b, 0x1e, 0x20, 0x1f], [0x0e, 0x16, 0x11, 0x13, 0x20, 0x24, 0x1f, 0x11, 0x18, 0x11],
];
const arctis7plus = {
  allow: [[0, 0xb0], [0, 0x39], [0, 0x09], [0, 0xa3], [0, 0x33]],
  async read(ctx) {
    const d = need(await ask(ctx, [0, 0xb0], (r) => r[0] === 0xb0), "status");
    const patch = d[1] === 0x01 ? { ...offline } : level(map(d[2], 0, 4, 0, 100), d[3] === 1);
    patch.chatmix = mix(d[4], d[5]);
    return patch;
  },
  async set(ctx, key, value) {
    const send = async (b) => { await ctx.io.write(pad(b, 64)); await ctx.io.write(pad([0, 0x09], 64)); };
    if (key === "sidetone") await send([0, 0x39, value]);
    else if (key === "inactive") await send([0, 0xa3, Math.min(value, 90)]);
    else if (key === "eqPreset") await send([0, 0x33, ...SS7P_ROWS[value]]);
    else if (key === "eqBands") await send([0, 0x33, ...value.map((g) => Math.trunc(0x18 + 2 * g))]);
  },
};

/* ------------------------------------------------------------------ Logitech HID++ (G733, G935, G535) */

const CAL_G633 = [[100, 80, 60, 40, 20, 10, 5, 0], [4100, 3950, 3850, 3750, 3650, 3500, 3300, 3150]];
const CAL_G535 = [[100, 50, 30, 20, 5, 0], [4175, 3817, 3766, 3730, 3664, 3310]];
export function splineLevel([percentages, voltages], v) {
  for (let i = 0; i < voltages.length; i++) {
    if (v >= voltages[i]) return percentages[i];
    if (i < voltages.length - 1 && v >= voltages[i + 1]) return percentages[i + 1] + Math.trunc(((v - voltages[i + 1]) / (voltages[i] - voltages[i + 1])) * (percentages[i] - percentages[i + 1]));
  }
  return 0;
}
const hidpp = (bytes) => pad([0x11, 0xff, ...bytes], 20);
async function hidppBattery(ctx, cmd, cal) {
  const r = await ask(ctx, hidpp(cmd));
  if (!r || r[2] === 0xff) return { ...offline };
  const volts = (r[4] << 8) | r[5];
  return volts < cal[1][cal[1].length - 1] ? { ...offline } : level(splineLevel(cal, volts), r[6] === 0x03);
}

const LIGHT = (zone, on) => [0x04, 0x3c, zone, on ? 0x02 : 0x00, 0x00, 0xb6, 0xff, 0x0f, 0xa0, 0x00, 0x64, 0x00, 0x00, 0x00];
const g733 = {
  allow: [[0x11, 0xff, 0x08, 0x0a], [0x11, 0xff, 0x07, 0x1a], [0x11, 0xff, 0x04, 0x3c]],
  read: (ctx) => hidppBattery(ctx, [0x08, 0x0a], CAL_G633),
  async set(ctx, key, value) {
    if (key === "sidetone") await ctx.io.write(hidpp([0x07, 0x1a, Math.min(value, 100)]));
    else if (key === "lights") {
      await ctx.io.write(hidpp(LIGHT(0x01, value)));
      await ctx.io.pause(1);
      await ctx.io.write(hidpp(LIGHT(0x00, value)));
    }
  },
};

const g535 = {
  allow: [[0x11, 0xff, 0x05, 0x0d], [0x11, 0xff, 0x04, 0x1d], [0x11, 0xff, 0x05, 0x2d]],
  read: (ctx) => hidppBattery(ctx, [0x05, 0x0d], CAL_G535),
  async set(ctx, key, value) {
    const checked = async (cmd) => {
      const r = need(await ask(ctx, hidpp(cmd)));
      if (r[4] !== cmd[2]) throw new Error("The headset didn't confirm the change");
    };
    if (key === "sidetone") await checked([0x04, 0x1d, value]);
    else if (key === "inactive") await checked([0x05, 0x2d, value]);
  },
};

/* ------------------------------------------------------------------ Logitech G PRO X 2 ("Centurion", report 0x51) */

const CENTURION = { battery: 0x0104, autoSleep: 0x0108, sidetone: 0x0604, bridge: 0x0003 };
const LEGACY_BATTERY = [0x51, 0x08, 0x00, 0x03, 0x1a, 0x00, 0x03, 0x00, 0x04, 0x0a];
const frame = (payload) => pad([0x51, payload.length + 1, 0x00, ...payload], 64);
function payloadOf(r) {
  if (!r || r[0] !== 0x51 || r.length < 4) return null;
  const len = r[1];
  return len <= 1 || len + 2 > r.length ? null : r.slice(3, 2 + len);
}
const gone = () => Object.assign(new Error("The headset is off or out of range"), { offline: true });
const isLinkEvent = (p, bridge) => p.length >= 4 && p[0] === bridge && p[1] === 0x00;

/** A request to the dongle's own feature table (only the Root feature is used, to find the bridge). */
async function direct(ctx, params) {
  ctx.io.drain();
  await ctx.io.write(frame([0x00, 0x01, ...params]));
  for (let i = 0; i < 8; i++) {
    const p = payloadOf(await ctx.io.read(TIMEOUT));
    if (p && p[0] === 0x00) return p.slice(2);
    if (!p) break;
  }
  throw new Error("No reply from the dongle");
}
/** A request relayed to the headset through the dongle's bridge. */
async function bridged(ctx, sub, fn, params = []) {
  const bridge = ctx.memo.bridge;
  const message = [0x00, sub, fn | 0x01, ...params];
  ctx.io.drain();
  await ctx.io.write(frame([bridge, 0x11, (message.length >> 8) & 0x0f, message.length & 0xff, ...message]));
  for (let i = 0; i < 8; i++) {
    const r = await ctx.io.read(TIMEOUT);
    if (!r) break;
    const p = payloadOf(r);
    if (!p || p[0] !== bridge) continue;
    if (isLinkEvent(p, bridge)) { if (p[3] === 0x00) throw gone(); continue; }
    if (p[1] >> 4 !== 0x1 || (p[1] & 0x0f) !== 0x00) continue; // our own acknowledgement, or another event
    if (p.length >= 7 && p[4] === 0x00 && (p[5] === sub || (p[5] === 0xff && p[6] === sub))) {
      if (p[5] === 0xff) throw new Error("The headset refused the request");
      return p.slice(7);
    }
  }
  throw new Error("No reply from the headset");
}
async function feature(ctx, id) {
  const m = ctx.memo;
  if (m.bridge == null) {
    const b = await direct(ctx, [0x00, CENTURION.bridge]);
    if (!b[0]) throw new Error("This dongle has no headset bridge");
    m.bridge = b[0];
    m.features = {};
  }
  if (m.features[id] == null) {
    const f = await bridged(ctx, 0x00, 0x00, [id >> 8, id & 0xff]);
    if (!f[0]) throw new Error("The headset doesn't have this feature");
    m.features[id] = f[0];
  }
  return m.features[id];
}
async function legacyBattery(ctx) {
  ctx.io.drain();
  await ctx.io.write(pad(LEGACY_BATTERY, 64));
  for (let i = 0; i < 4; i++) {
    const r = await ctx.io.read(TIMEOUT);
    if (!r || r[0] !== 0x51) continue;
    if (r[1] === 0x05 && r[6] === 0x00) return { ...offline };
    if (r[1] === 0x0b && r[8] === 0x04) return level(r[10], r[12] === 0x02);
  }
  throw new Error("No battery reply from the headset");
}
const centurion = {
  // Bridge frames may only look up, or talk to, the three features above.
  allow: (b, ctx) => {
    if (b[0] !== 0x51) return false;
    if (LEGACY_BATTERY.every((v, i) => b[i] === v)) return true;
    if (b[2] !== 0x00) return false;
    if (b[3] === 0x00) return b[4] === 0x01 && b[5] === 0x00 && b[6] === CENTURION.bridge; // Root: find the bridge
    if (b[3] !== ctx.memo.bridge || b[4] !== 0x11 || b[7] !== 0x00) return false;
    const [sub, fn] = [b[8], b[9]];
    if (sub === 0x00) return fn === 0x01 && [CENTURION.battery, CENTURION.autoSleep, CENTURION.sidetone].includes((b[10] << 8) | b[11]);
    return Object.values(ctx.memo.features || {}).includes(sub) && (fn === 0x01 || fn === 0x11);
  },
  async read(ctx) {
    try {
      const p = await bridged(ctx, await feature(ctx, CENTURION.battery), 0x00);
      return p[0] <= 100 ? level(p[0], p[2] === 1 || p[2] === 2) : { ...offline };
    } catch (e) {
      if (e.offline) return { ...offline };
      return legacyBattery(ctx); // older firmware
    }
  },
  async set(ctx, key, value) {
    if (key === "sidetone") {
      const f = await feature(ctx, CENTURION.sidetone);
      const state = await bridged(ctx, f, 0x00);
      await bridged(ctx, f, 0x10, state.length >= 4 ? [0x01, 0xff, value] : [0x01, value]);
    } else if (key === "inactive") await bridged(ctx, await feature(ctx, CENTURION.autoSleep), 0x10, [value]);
  },
};

/* ------------------------------------------------------------------ ASTRO A50 */

const a50Gen4Frame = (cmd, payload = []) => pad([0x02, cmd, payload.length, ...payload], 64);
async function a50Gen4(ctx, cmd, payload, wantPayload = false) {
  const r = need(await ask(ctx, a50Gen4Frame(cmd, payload), (x) => x[0] === 0x02));
  if (r[1] !== 0x02 && !(r[1] === 0x00 && !wantPayload)) throw new Error("The base station refused the request");
  return r;
}
const a50gen4 = {
  allow: [0x54, 0x62, 0x63, 0x67, 0x68, 0x6c, 0x72, 0x7c].map((cmd) => [0x02, cmd]),
  async read(ctx) {
    if (!((await a50Gen4(ctx, 0x54, [], true))[3] & 0x02)) return { ...offline };
    const b = (await a50Gen4(ctx, 0x7c, [], true))[3];
    const balance = (await a50Gen4(ctx, 0x72, [], true))[3];
    const patch = { ...level(b & 0x7f, b & 0x80), chatmix: balance >= 125 && balance <= 130 ? 64 : map(balance, 0, 255, 128, 0) };
    const s = await a50Gen4(ctx, 0x68, [0x05], true);
    if (s[3] === 0x68 && s[4] === 0x05) patch.sidetone = s[5];
    const preset = (await a50Gen4(ctx, 0x6c, [], true))[3];
    if (preset >= 1 && preset <= 3) patch.eqPreset = preset - 1;
    return patch;
  },
  async set(ctx, key, value) {
    if (key === "sidetone") await a50Gen4(ctx, 0x62, [0x05, value]);
    else if (key === "eqPreset") await a50Gen4(ctx, 0x67, [value + 1]);
    else if (key === "eqBands") {
      const preset = (await a50Gen4(ctx, 0x6c, [], true))[3];
      if (preset < 1 || preset > 3) throw new Error("The base station didn't say which preset is active");
      await a50Gen4(ctx, 0x63, [preset, ...value.map((g) => Math.round(g) + 12)]);
    }
  },
};

const A50_FREQS = [20, 50, 125, 250, 500, 1000, 2500, 5000, 10000, 20000];
const a50Gen5Frame = (cmd, handle, payload = []) => pad([0x02, 0x0c, 3 + payload.length, 0x00, cmd, handle, ...payload], 64);
async function a50Gen5(ctx, cmd) {
  ctx.io.drain();
  await ctx.io.write(a50Gen5Frame(cmd, 0x0c));
  return need(await ctx.io.read(TIMEOUT, (r) => r[0] === 0x02 && r[1] === 0x0c && r[4] === cmd && r[2] > 3));
}
const a50gen5 = {
  allow: [0x06, 0x09, 0x0a, 0x0d, 0x0f].map((cmd) => [0x02, 0x0c, null, 0x00, cmd]),
  async read(ctx) {
    const b = await a50Gen5(ctx, 0x06);
    const c = await a50Gen5(ctx, 0x0a);
    return { ...level(b[6], b[8] !== 0), chatmix: map(c[6], 0, 12, 128, 0) };
  },
  async set(ctx, key, value) {
    if (key === "sidetone") await ctx.io.write(a50Gen5Frame(0x09, 0x1c, [0x01, 0xff, value]));
    else if (key === "lights") await ctx.io.write(a50Gen5Frame(0x0f, 0x1c, [value ? 100 : 0]));
    else if (key === "eqBands") {
      // Parametric EQ used as a 10-band graphic one: fixed frequencies, HeadsetControl's default Q (0x16 / 32).
      const bands = value.flatMap((g, i) => [A50_FREQS[i] >> 8, A50_FREQS[i] & 0xff, 0x16, 0x00, clamp(Math.round(120 + g * 20), 0, 240)]);
      await ctx.io.write(a50Gen5Frame(0x0d, 0x2c, [0x01, 0x03, 0x00, ...bands]));
    }
  },
};

/* ------------------------------------------------------------------ HyperX */

async function cloud2Ask(ctx, cmd, value) {
  ctx.io.drain();
  await ctx.io.write(pad(value == null ? [0x06, 0xff, 0xbb, cmd] : [0x06, 0xff, 0xbb, cmd, value], 52));
  await ctx.io.pause(100);
  const r = await ctx.io.read(1000, (x) => x[0] === 0x06 && x[1] === 0xff && x[2] === 0xbb && x[3] === cmd);
  if (r && value != null && r[4] !== value) throw new Error("The headset didn't confirm the change");
  return r;
}
const cloud2 = {
  allow: [0x02, 0x03, 0x22].map((cmd) => [0x06, 0xff, 0xbb, cmd]),
  async read(ctx) {
    const l = await cloud2Ask(ctx, 0x02);
    if (!l) return { ...offline };
    const c = await cloud2Ask(ctx, 0x03);
    return level(l[7], c && c[4] === 1);
  },
  async set(ctx, key, value) { if (key === "inactive") need(await cloud2Ask(ctx, 0x22, value)); },
};

const c3s = (access, op, params = []) => pad([0x0c, 0x02, 0x03, access, 0x00, op, ...params], 64);
async function c3sQuery(ctx, op, size = 1) {
  return need(await ask(ctx, c3s(0x01, op), (r) => r.length >= 6 + size && r[0] === 0x0c && r[3] === 0x01 && r[5] === op, 1000));
}
const cloud3s = {
  allow: [[0x0c, 0x02, 0x03, 0x01, 0x00, 0x02], [0x0c, 0x02, 0x03, 0x01, 0x00, 0x06], [0x0c, 0x02, 0x03, 0x01, 0x00, 0x48], [0x0c, 0x02, 0x03, 0x00, 0x00, 0x0d], [0x0c, 0x02, 0x03, 0x00, 0x00, 0x4a], [0x0c, 0x02, 0x03, 0x00, 0x00, 0x5f]],
  async read(ctx) {
    if ((await c3sQuery(ctx, 0x02))[6] !== 0x02) return { ...offline };
    const b = await c3sQuery(ctx, 0x06, 3);
    const c = await c3sQuery(ctx, 0x48);
    return level(b[6], c[6] === 0x01);
  },
  async set(ctx, key, value) {
    if (key === "sidetone") await ctx.io.write(c3s(0x00, 0x0d, [value ? 1 : 0]));
    else if (key === "inactive") {
      const s = value === 0 ? 0x7ac0 : Math.min(value, 90) * 60;
      await ctx.io.write(c3s(0x00, 0x4a, [s >> 8, s & 0xff]));
    } else if (key === "eqBands") {
      for (let band = 0; band < 10; band++) {
        const raw = Math.round(value[band] * 100) & 0xffff;
        const report = c3s(0x00, 0x5f, [band, raw >> 8, raw & 0xff]);
        if (band === 9) report[9] = 0x01; // apply
        await ctx.io.write(report);
      }
    }
  },
};

/* ------------------------------------------------------------------ Corsair */

const HS70 = [0x0a38, 0x0a4f];
const corsairVoid = {
  allow: [[0xc9, 0x64], [0xc9, 0x65], [0xc8, null, 0x00], [0xcb, 0x01, 0x05], [0xff, 0x0b, 0x00, 0xff, 0x04, 0x0e, 0xff, 0x05, 0x01, 0x04, 0x00]],
  async read(ctx) {
    ctx.io.drain();
    await ctx.io.write([0xc9, 0x64]);
    for (let i = 0; i < 5; i++) {
      const r = await ctx.io.read(TIMEOUT);
      if (!r) break;
      if (r.length < 5 || r[0] !== 0x64) continue;
      return [1, 2, 4, 5].includes(r[4]) ? level(r[2] & 0x7f, r[4] >= 4) : { ...offline };
    }
    throw new Error("No battery reply from the headset");
  },
  async set(ctx, key, value) {
    if (key === "sidetone") await ctx.io.feature(pad([0xff, 0x0b, 0x00, 0xff, 0x04, 0x0e, 0xff, 0x05, 0x01, 0x04, 0x00, map(value, 0, 128, 200, 255)], 64));
    else if (key === "lights") {
      if (HS70.includes(ctx.pid)) return ctx.io.write([0xc8, value ? 0x00 : 0x01, 0x00]);
      // Lights only change in "hardware" mode.
      const m = await ask(ctx, [0xc9, 0x65], (r) => r[0] === 0x65, 200);
      if (!(m && m[1] === 0x00)) { await ctx.io.write([0xc8, 0x00, 0x00]); await ctx.io.pause(400); }
      await ctx.io.write(pad([0xcb, 0x01, 0x05, value ? 0xff : 0x30], 20));
    }
  },
};

export const VIRTUOSO_XT = [0x0a64, 0x0a62];
const PROP = { brightness: 0x02, mode: 0x03, sleepOn: 0x0d, sleepMs: 0x0e, battery: 0x0f, charging: 0x10, sidetoneOn: 0x46, sidetone: 0x47 };
async function bragi(ctx, target, command, prop, value, ms = TIMEOUT) {
  const source = target === 0x08 ? 0x00 : 0x01;
  const request = command === 0x02 ? [0x02, target, command, prop] : [0x02, target, command, prop, 0x00, value & 0xff, (value >> 8) & 0xff, (value >> 16) & 0xff, (value >>> 24) & 0xff];
  const r = await ask(ctx, pad(request, 64), (x) => x[0] === 0x01 && x[1] === source && x[2] === command, ms);
  if (!r) return null;
  if (r[3] !== 0x00) throw new Error("The headset refused that setting");
  return (r[4] | (r[5] << 8) | (r[6] << 16) | (r[7] << 24)) >>> 0;
}
/** The receiver or the headset itself answers: ask which, using the battery level. */
async function virtuosoTarget(ctx) {
  for (const target of ctx.pid === 0x0a62 ? [0x08, 0x09] : [0x09, 0x08]) {
    const battery = await bragi(ctx, target, 0x02, PROP.battery, 0, 300);
    if (battery != null) return { target, battery };
  }
  return null;
}
/** Writes only stick in software mode; hand the headset back afterwards. */
async function inSoftwareMode(ctx, writes) {
  const found = need(await virtuosoTarget(ctx));
  const put = async (prop, value) => { if ((await bragi(ctx, found.target, 0x01, prop, value)) == null) throw new Error("No reply from the headset"); }; // 0 is a valid reply
  await put(PROP.mode, 2);
  try { for (const [prop, value] of writes) await put(prop, value); }
  finally { await put(PROP.mode, 1).catch(() => {}); }
}
const virtuoso = {
  allow: (b) => b[0] === 0x02 && (b[1] === 0x08 || b[1] === 0x09) && (b[2] === 0x02 ? Object.values(PROP).includes(b[3]) : b[2] === 0x01 && [0x02, 0x03, 0x0d, 0x0e, 0x46, 0x47].includes(b[3]) && (b[3] !== 0x03 || b[5] === 1 || b[5] === 2)),
  async read(ctx) {
    const found = await virtuosoTarget(ctx);
    if (!found || found.battery > 1000) return { ...offline };
    const charge = await bragi(ctx, found.target, 0x02, PROP.charging).catch(() => null);
    return level(Math.trunc(found.battery / 10), charge === 1);
  },
  async set(ctx, key, value) {
    if (key === "sidetone") {
      const volume = Math.trunc((map(value, 0, 100, 0, 1000) + 5) / 10) * 10;
      await inSoftwareMode(ctx, [[PROP.sidetoneOn, value ? 1 : 0], ...(value ? [[PROP.sidetone, volume]] : [])]);
    } else if (key === "inactive") await inSoftwareMode(ctx, [[PROP.sleepOn, value ? 1 : 0], ...(value ? [[PROP.sleepMs, Math.min(value, 90) * 60000]] : [])]);
    else if (key === "lights") await inSoftwareMode(ctx, [[PROP.brightness, value ? 1000 : 0]]);
  },
};

/* ------------------------------------------------------------------ Sony INZONE (HCI-style events on report 0x02) */

const EV = { battery: 0x04, balance: 0x22, sidetone: 0x23, ambient: 0x41, autoOff: 0x81, guidance: 0x84 };
export function inzoneFrame(event, type, tid, payload = []) {
  const n = payload.length;
  const b = pad([0x02, 12 + n, 0x01, 0x00, 0xfc, 8 + n, 0x96, 0xc3, 0x41, event, type, tid & 0xff, (tid >> 8) & 0xff, ...payload], 64);
  let sum = 0;
  for (let i = 6; i <= 12 + n; i++) sum += b[i];
  b[13 + n] = sum & 0xff;
  return b;
}
export function inzoneParse(r) {
  if (!r || r[0] !== 0x02) return null;
  const len = r[1];
  if (len < 12 || len > 62 || r[2] !== 0x04 || r[3] !== 0xff || r[5] !== 0x00 || r[6] !== 0x96 || r[7] !== 0xc3 || r[8] >> 4 !== 0x1) return null;
  let sum = 0;
  for (let i = 5; i <= len; i++) sum += r[i];
  if ((sum & 0xff) !== r[len + 1]) return null;
  return { event: r[9], type: r[10], tid: r[11] | (r[12] << 8), payload: r.slice(13, len + 1) };
}
async function exchange(ctx, event, set, payload = []) {
  const tid = (ctx.memo.tid = ctx.memo.tid >= 2 && ctx.memo.tid < 0xffff ? ctx.memo.tid + 1 : 2);
  ctx.io.drain();
  await ctx.io.write(inzoneFrame(event, set ? 0x02 : 0x01, tid, payload));
  const want = set ? 0x20 : 0x10;
  const r = await ctx.io.read(TIMEOUT, (x) => { const e = inzoneParse(x); return !!e && e.event === event && e.tid === tid && (e.type === want || e.type === 0xa0); });
  return need(inzoneParse(r)).payload;
}
const inzone = {
  allow: Object.values(EV).map((id) => [0x02, null, 0x01, 0x00, 0xfc, null, 0x96, 0xc3, 0x41, id]),
  async read(ctx) {
    const [charger, percent] = await exchange(ctx, EV.battery, false);
    const patch = percent <= 100 ? level(percent, charger !== 0) : { ...offline };
    const [balance] = await exchange(ctx, EV.balance, false);
    if (balance <= 90) patch.chatmix = map(balance, 0, 90, 0, 128);
    if (ctx.spec.noise) {
      const amb = await exchange(ctx, EV.ambient, false);
      if (amb.length >= 4 && amb[0] <= 2) patch.noiseMode = ["off", "anc", "ambient"][amb[0]];
    }
    return patch;
  },
  async set(ctx, key, value) {
    if (key === "sidetone") await exchange(ctx, EV.sidetone, true, [value, 0xff]);
    else if (key === "inactive") await exchange(ctx, EV.autoOff, true, [value, value]);
    else if (key === "voicePrompts") await exchange(ctx, EV.guidance, true, [value ? 1 : 0]);
    else if (key === "noise") {
      const current = await exchange(ctx, EV.ambient, false);
      if (current.length < 4) throw new Error("The headset didn't report its noise settings");
      await exchange(ctx, EV.ambient, true, [["off", "anc", "ambient"].indexOf(value), ...current.slice(1, 4)]);
    }
  },
};

export const FAMILIES = { nova7, nova5, nova3, arctis7, arctis7plus, g733, g535, centurion, a50gen4, a50gen5, cloud2, cloud3s, void: corsairVoid, virtuoso, inzone };

export function allowed(family, bytes, ctx) {
  const rule = FAMILIES[family]?.allow;
  if (!rule) return false;
  if (typeof rule === "function") return rule(bytes, ctx);
  return rule.some((pattern) => pattern.every((v, i) => v == null || bytes[i] === v));
}
