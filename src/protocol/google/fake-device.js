// Byte-level Pixel Buds simulator for demo mode and the tests. It speaks real HDLC + Pigweed RPC + protobuf: it announces its
// software info on one channel as soon as the link opens, answers only on that channel (like the real earbuds, which ignore
// the other candidates), streams battery and setting changes to the subscriptions, and refuses a write whose value it would
// not accept. Anything outside the calls the app may send is counted in `unexpected` so tests can prove it never happened.

import { RpcParser, encodeRpc, PT, pbVarint, pbBool, pbBytes, pbFloat, pbDecode, pbGet, pbFloatOf, STATUS } from "./framing.js";
import { SPECS, specOf, METHOD_BY_ID, SERVICE_ID, SETTING, NOISE_STATES, HOLD_ACTIONS, EQ_BANDS, balanceToRaw, rawToBalance } from "./commands.js";

const ID_NAMES = Object.fromEntries(Object.entries(SETTING).map(([k, v]) => [v, k]));

export function initialState(spec) {
  return {
    noise: "anc",
    ohd: true,
    gestures: true,
    holdLeft: "anc",
    holdRight: "anc",
    multipoint: true,
    loop: { active: true, off: true, aware: true, adaptive: spec.modes.includes("adaptive") },
    volumeEq: true,
    eq: { lowBass: 0, bass: 0, mid: 0, treble: 0, upperTreble: 0 },
    balance: 0,
    mono: false,
    speech: false,
    battery: { case: [72, false], left: [88, false], right: [85, true] },
    inCase: { left: false, right: false },
  };
}

const NOISE_BY_NAME = Object.fromEntries(Object.entries(NOISE_STATES).map(([k, v]) => [v, k]));

export class FakeMaestro {
  constructor(emit, modelId = "pixel-buds-pro", { channel = 19 } = {}) {
    const known = specOf(modelId);
    this.spec = known.generic ? SPECS["pixel-buds-pro"] : known;
    this.generic = known.generic;
    this.channel = channel;
    this.emit = emit;
    this.parser = new RpcParser();
    this.s = initialState(this.spec);
    this.streams = new (globalThis.Set)(); // method names with an open subscription
    this.pending = new (globalThis.Set)();
    this.received = []; // method name of every request
    this.unexpected = []; // requests outside the allow-list
    this.later(() => this.reply(PT.RESPONSE, "getSoftwareInfo", this.softwareInfo(), 0, 0xffffffff), 30); // the announcement
  }

  later(fn, ms) { const t = setTimeout(() => { this.pending.delete(t); fn(); }, ms); this.pending.add(t); }

  reply(type, method, payload = [], status = 0, call = 0) {
    const id = [...METHOD_BY_ID].find(([, name]) => name === method)[0];
    const bytes = encodeRpc({ type, channel: this.channel, service: SERVICE_ID, method: id, payload: Uint8Array.from(payload), status, call });
    this.later(() => this.emit(bytes), 10 + Math.random() * 20);
  }

  softwareInfo() {
    const v = (s) => pbBytes(2, [...s].map((c) => c.charCodeAt(0)));
    const ver = this.spec.id === "pixel-buds-pro2" ? "1.0.2.642841" : "3.5.7.531251";
    return pbBytes(4, [...pbBytes(1, v(ver)), ...pbBytes(2, v(ver)), ...pbBytes(3, v(ver))]);
  }

  runtimeInfo() {
    const part = (n, [lvl, chg]) => pbBytes(n, [...pbVarint(1, lvl), ...pbVarint(2, chg ? 2 : 1)]);
    const b = this.s.battery;
    return [...pbBytes(6, [...part(1, b.case), ...part(2, b.left), ...part(3, b.right)]), ...pbBytes(7, [...(this.s.inCase.right ? pbBool(1, true) : []), ...(this.s.inCase.left ? pbBool(2, true) : [])])];
  }

  settingValue(id) {
    const s = this.s;
    switch (id) {
      case SETTING.ohd: return pbBool(id, s.ohd);
      case SETTING.gestures: return pbBool(id, s.gestures);
      case SETTING.multipoint: return pbBool(id, s.multipoint);
      case SETTING.volumeEq: return pbBool(id, s.volumeEq);
      case SETTING.mono: return pbBool(id, s.mono);
      case SETTING.speech: return pbBool(id, s.speech);
      case SETTING.noise: return pbVarint(id, NOISE_STATES[s.noise]);
      case SETTING.balance: return pbVarint(id, balanceToRaw(s.balance));
      case SETTING.holdGesture: {
        const code = (v) => (HOLD_ACTIONS.find((a) => a.value === v) || HOLD_ACTIONS[0]).code;
        const side = (v) => pbBytes(4, pbVarint(1, code(v))); // DeviceGestureControl { type = 4 { value = 1 } }
        return pbBytes(id, [...pbBytes(1, side(s.holdLeft)), ...pbBytes(2, side(s.holdRight))]);
      }
      case SETTING.ancLoop: return pbBytes(id, [...(s.loop.active ? pbBool(1, true) : []), ...(s.loop.off ? pbBool(2, true) : []), ...(s.loop.aware ? pbBool(3, true) : []), ...(s.loop.adaptive ? pbBool(4, true) : [])]);
      case SETTING.eq: return pbBytes(id, EQ_BANDS.flatMap((b, i) => (s.eq[b.key] ? pbFloat(i + 1, s.eq[b.key]) : [])));
      default: return null;
    }
  }

  settingsRsp(id) { const v = this.settingValue(id); return v ? pbBytes(4, v) : null; }
  push(id) { if (this.streams.has("subscribeSettings")) this.reply(PT.SERVER_STREAM, "subscribeSettings", this.settingsRsp(id)); }
  pushRuntime() { if (this.streams.has("subscribeRuntimeInfo")) this.reply(PT.SERVER_STREAM, "subscribeRuntimeInfo", this.runtimeInfo()); }

  receive(bytes) {
    for (const m of this.parser.push(bytes)) if (m.packet) this.onPacket(m.packet);
  }

  onPacket(p) {
    if (p.channel !== this.channel) return; // the other candidate channels do not exist on the real earbuds
    const name = p.service === SERVICE_ID ? METHOD_BY_ID.get(p.method) : null;
    if (p.type === PT.CLIENT_ERROR) { if (name) this.streams.delete(name); this.received.push("cancel:" + name); return; }
    if (p.type !== PT.REQUEST || !name) { this.unexpected.push(String(name || "unknown")); return; }
    this.received.push(name);
    switch (name) {
      case "getSoftwareInfo": return this.reply(PT.RESPONSE, name, this.softwareInfo());
      case "subscribeRuntimeInfo": this.streams.add(name); return this.pushRuntime();
      case "subscribeSettings": this.streams.add(name); return;
      case "readSetting": {
        const f = pbDecode(p.payload), id = pbGet(f, 4)?.value;
        const rsp = this.generic ? null : this.settingsRsp(id);
        return rsp ? this.reply(PT.RESPONSE, name, rsp) : this.reply(PT.RESPONSE, name, [], STATUS.UNKNOWN);
      }
      case "writeSetting": return this.write(p);
      default: this.unexpected.push(name); return this.reply(PT.SERVER_ERROR, name, [], STATUS.NOT_FOUND);
    }
  }

  write(p) {
    const name = "writeSetting";
    const outer = pbGet(pbDecode(p.payload), 4);
    const inner = outer && pbDecode(outer.value);
    if (!inner || inner.length !== 1 || this.generic) { this.unexpected.push(name); return this.reply(PT.RESPONSE, name, [], STATUS.INVALID_ARGUMENT); }
    const { field: id, value: v } = inner[0], s = this.s;
    const bad = () => this.reply(PT.RESPONSE, name, [], STATUS.INVALID_ARGUMENT);
    const ok = () => { this.reply(PT.RESPONSE, name); this.later(() => this.push(id), 25); };
    switch (id) {
      case SETTING.ohd: case SETTING.gestures: case SETTING.multipoint: case SETTING.volumeEq: case SETTING.mono: case SETTING.speech:
        if (v !== 0 && v !== 1) return bad();
        s[ID_NAMES[id]] = v === 1; return ok();
      case SETTING.noise: {
        const mode = NOISE_BY_NAME[v];
        if (!mode || !this.spec.modes.includes(mode)) return bad();
        s.noise = mode; return ok();
      }
      case SETTING.balance: {
        if (!Number.isInteger(v) || v < 0 || v > 200) return bad();
        s.balance = rawToBalance(v); return ok();
      }
      case SETTING.holdGesture: {
        const g = pbDecode(v);
        const side = (n) => { const d = pbDecode(pbGet(g, n)?.value || []), t = pbDecode(pbGet(d, 4)?.value || []), c = pbGet(t, 1)?.value; return (HOLD_ACTIONS.find((a) => a.code === c) || {}).value; };
        const l = side(1), r = side(2);
        if (!l || !r) return bad();
        s.holdLeft = l; s.holdRight = r; return ok();
      }
      case SETTING.ancLoop: {
        const g = pbDecode(v) || [];
        const on = (n) => pbGet(g, n)?.value === 1;
        const loop = { active: on(1), off: on(2), aware: on(3), adaptive: on(4) };
        if (Object.values(loop).filter(Boolean).length < 2) return bad();
        s.loop = loop; return ok();
      }
      case SETTING.eq: {
        const g = pbDecode(v) || [];
        const eq = {};
        for (let i = 0; i < EQ_BANDS.length; i++) { const x = pbGet(g, i + 1); const val = x ? pbFloatOf(x.value) : 0; if (Math.abs(val) > 6.0001) return bad(); eq[EQ_BANDS[i].key] = Math.round(val * 10) / 10; }
        s.eq = eq; return ok();
      }
      default: this.unexpected.push("write:" + id); return bad();
    }
  }

  /** Test hook: change the battery as the earbuds would. */
  setBattery(part, level, charging = false) { this.s.battery[part] = [level, charging]; this.pushRuntime(); }

  close() { for (const t of this.pending) clearTimeout(t); this.pending.clear(); }
}

export function createGoogleDemoTransport(modelId = "pixel-buds-pro", opts) {
  let dataCb = () => {};
  const dev = new FakeMaestro((bytes) => dataCb(bytes), modelId, opts);
  return {
    kind: "demo",
    service: "simulated",
    send: (bytes) => dev.receive(bytes),
    onData: (cb) => (dataCb = cb),
    close: () => dev.close(),
    device: dev,
  };
}
