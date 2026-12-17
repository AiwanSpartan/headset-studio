// Byte-level JBL simulators for demo mode and tests: a Protocol4 device (Bluetooth LE) and an Airoha RACE device (RFCOMM).
// They speak the real framing and answer the way the real headphones do in the captures the open-source projects
// published: a GET returns the tags asked for (tags the model doesn't have are left out); a SET is answered with a
// notification carrying the resulting state, then an acknowledgement. Like the real device they normalise some values
// (spoken prompts read back as 0x80 / 0x00, auto power off "off" reads back as the default 30 minutes).

import { P4, RACE, P4Parser, RaceParser, encodeP4, encodeRace, parseTlvs, u16 } from "./framing.js";
import { TAG, OP, COMMON, MODULE, SPATIAL_MODES, specOf, demoSpec } from "./commands.js";

const lo = (v) => v & 0xff, hi = (v) => (v >> 8) & 0xff;
const tlv = (tag, value) => [lo(tag), hi(tag), lo(value.length), hi(value.length), ...value];

/** What each simulated model has; a real device reports this by which tags it answers. */
function featuresOf(spec) {
  const headphones = spec.kind === "headphones";
  return {
    noise: spec.modes.length > 0,
    spatial: spec.modes.length > 0 && !/^(vibe|wave)/.test(spec.id),
    balance: headphones,
    prompts: headphones,
    buttons: !!spec.buttons,
    case: !headphones,
  };
}

/* ------------------------------------------------------------------ Protocol4 */

export class FakeP4Headphones {
  constructor(send, modelId) {
    this.out = send;
    this.spec = demoSpec(specOf(modelId));
    this.f = featuresOf(this.spec);
    this.parser = new P4Parser();
    this.timers = new Set();
    this.s = {
      anc: 0x7f, amb: 0x7f, tt: 0x7f, asc: 0xff, // bit 7 = active
      battery: 0x30 | 0, batteryR: 87, case: 62,
      autoOff: 0x0708 | 0x8000, balance: 50, spatial: 0x02, voiceAware: 0x82, prompts: 0x80,
      single: 0x08, double: 0xc8, triple: 0xc2, hold: 0xa1, ancBtn: 0x0b,
    };
    this.s.anc = 0xff; // noise cancelling on, like a headset just taken out of its case
    this.s.battery = 84;
  }

  later(fn, ms = 12) { const t = setTimeout(() => { this.timers.delete(t); fn(); }, ms); this.timers.add(t); }
  notify(command, tlvs) { this.later(() => this.out(encodeP4(command, [0, 0, ...tlvs.flat()]))); }

  /** The bytes of one tag's current value, or null if this model has no such tag. */
  value(tag) {
    const s = this.s, f = this.f, spec = this.spec;
    switch (tag) {
      case TAG.PRODUCT_ID: return spec.pid.length ? [lo(spec.pid[0]), hi(spec.pid[0])] : [0, 0];
      case TAG.COLOR: return [0];
      case TAG.FIRMWARE: return [0x19, 0x2b, 0x0a];
      case TAG.BATTERY_L: return [s.battery];
      case TAG.BATTERY_R: return f.case ? [s.batteryR] : null;
      case TAG.CASE_BATTERY: return f.case ? [s.case] : null;
      case TAG.ANC: return f.noise ? [s.anc] : null;
      case TAG.AMBIENT: return f.noise ? [s.amb] : null;
      case TAG.TALKTHRU: return f.noise ? [s.tt] : null;
      case TAG.ASC: return f.noise && spec.asc ? [s.asc] : null;
      case TAG.AUTO_OFF: return [lo(s.autoOff), hi(s.autoOff)];
      case TAG.BALANCE: return f.balance ? [s.balance] : null;
      case TAG.SPATIAL: return f.spatial ? [s.spatial] : null;
      case TAG.VOICE_AWARE: return [s.voiceAware];
      case TAG.PROMPTS: return f.prompts ? [s.prompts] : null;
      case TAG.BTN_SINGLE: return f.buttons ? [s.single] : null;
      case TAG.BTN_DOUBLE: return f.buttons ? [s.double] : null;
      case TAG.BTN_TRIPLE: return f.buttons ? [s.triple] : null;
      case TAG.BTN_HOLD: return f.buttons ? [s.hold] : null;
      case TAG.BTN_ANC: return f.buttons ? [s.ancBtn] : null;
      default: return null;
    }
  }

  apply(tag, v) {
    const s = this.s;
    switch (tag) {
      case TAG.ANC: case TAG.AMBIENT: case TAG.TALKTHRU:
        if (!this.spec.asc) {
          // The three behave as one exclusive group; ff turns that one on, 7f on the ANC tag turns everything off.
          s.anc = s.amb = s.tt = 0x7f;
          if (v[0] & 0x80) { if (tag === TAG.ANC) s.anc = 0xff; else if (tag === TAG.AMBIENT) s.amb = 0xff; else s.tt = 0xff; }
        } else if (v[0] & 0x80) {
          s.anc = tag === TAG.ANC ? v[0] : s.anc & 0x7f; s.amb = tag === TAG.AMBIENT ? v[0] : s.amb & 0x7f; s.tt = tag === TAG.TALKTHRU ? v[0] : s.tt & 0x7f;
        }
        break;
      case TAG.ASC: s.asc = v[0]; if (!(v[0] & 0x80)) { s.anc &= 0x7f; s.amb &= 0x7f; s.tt &= 0x7f; } break;
      case TAG.AUTO_OFF: { const r = v[0] | (v[1] << 8); s.autoOff = r & 0x8000 ? r : 0x0708; break; }
      case TAG.BALANCE: s.balance = v[0]; break;
      case TAG.SPATIAL: s.spatial = v[0]; break;
      case TAG.VOICE_AWARE: s.voiceAware = v[0]; break;
      case TAG.PROMPTS: s.prompts = v[0] & 0x80 ? 0x80 : 0x00; break;
      case TAG.BTN_SINGLE: s.single = v[0]; break;
      case TAG.BTN_DOUBLE: s.double = v[0]; break;
      case TAG.BTN_TRIPLE: s.triple = v[0]; break;
      case TAG.BTN_HOLD: s.hold = v[0]; break;
      case TAG.BTN_ANC: s.ancBtn = v[0]; break;
      default: break;
    }
  }

  receive(bytes) {
    for (const m of this.parser.push(bytes)) {
      if (m.error) continue;
      const body = Array.from(m.raw.slice(8));
      if (m.command === P4.GET) {
        const tags = []; for (let i = 0; i + 1 < body.length; i += 2) tags.push(u16(body, i));
        const have = tags.map((t) => [t, this.value(t)]).filter(([, v]) => v);
        if (have.length) this.notify(P4.GET, have.map(([t, v]) => tlv(t, v)));
        else this.later(() => this.out(encodeP4(P4.GET, [0, 0])));
      } else if (m.command === P4.SET) {
        const tlvs = parseTlvs(body);
        const touched = new Set();
        for (const { tag, value } of tlvs) {
          this.apply(tag, value);
          touched.add(tag);
          if ([TAG.ANC, TAG.AMBIENT, TAG.TALKTHRU, TAG.ASC].includes(tag)) [TAG.ANC, TAG.AMBIENT, TAG.TALKTHRU, ...(this.spec.asc ? [TAG.ASC] : [])].forEach((t) => touched.add(t));
        }
        this.notify(P4.NOTIFY, [...touched].map((t) => [t, this.value(t)]).filter(([, v]) => v).map(([t, v]) => tlv(t, v)));
        this.later(() => this.out(encodeP4(P4.SET, [0, 0])), 14);
      }
    }
  }

  close() { for (const t of this.timers) clearTimeout(t); this.timers.clear(); }
}

/* ------------------------------------------------------------------ Airoha RACE */

export class FakeRaceHeadphones {
  constructor(send, modelId) {
    this.out = send;
    this.spec = demoSpec(specOf(modelId));
    this.earbuds = this.spec.variant === "earbuds";
    this.parser = new RaceParser();
    this.timers = new Set();
    this.s = { filter: 1, level: 0, batteryAgent: 82, batteryPartner: 79, case: 64, agentRight: false, autoOn: 1, autoSecs: 1800, inEar: 1,
      vaOn: 0, vaLevel: 2, balOn: 0, balLevel: 100, promptIdx: 0xff, promptsOn: 1, limit: 0 };
  }

  later(fn, ms = 10) { const t = setTimeout(() => { this.timers.delete(t); fn(); }, ms); this.timers.add(t); }
  reply(id, payload, type = RACE.RESPONSE) { this.later(() => this.out(encodeRace(id, payload, type))); }

  receive(bytes) {
    for (const m of this.parser.push(bytes)) {
      if (m.error || m.type !== RACE.REQUEST) continue;
      this.handle(m.id, Array.from(m.payload));
    }
  }

  handle(id, p) {
    const s = this.s;
    switch (id) {
      case OP.PUSH_STATUS: return this.reply(id, [0]);
      case OP.GET_CONFIG: {
        const mod = u16(p, 0);
        if (mod === MODULE.NOISE) return this.reply(id, [5, 0, 0, s.filter, 0, 0]);
        if (mod === MODULE.AMBIENT_LEVEL) return this.reply(id, [7, 0, 0, lo(s.level), hi(s.level)]);
        if (mod === MODULE.PROMPTS_ON) return this.reply(id, [1, 0, 0, s.promptsOn]);
        return this.reply(id, [p[0], p[1], 0xff]);
      }
      case OP.SET_CONFIG: s.promptsOn = 0; return this.reply(id, [1, 0, 0]);
      case OP.SET_ANC: {
        if (p[1] === 0x0b) s.filter = 0;
        else if (p[1] === 0x1e) s.level = (p[2] | (p[3] << 8)) << 16 >> 16;
        else if (p[1] === 0x0a) {
          const mode = p[2];
          // The headset family takes the mode (1, 0x0a, 0x0b); the earbuds take a filter (and keep TalkThru on 9, Ambient Aware on 10).
          s.filter = mode;
        }
        this.reply(id, [0, p[1]]);
        // The device also pushes its noise state.
        return this.reply(OP.GET_CONFIG, [5, 0, 0, s.filter, 0, 0], RACE.INDICATION);
      }
      case OP.AGENT_SIDE: return this.reply(id, [0, s.agentRight ? 1 : 0]);
      case OP.BATTERY: return this.reply(id, [0, p[0] ?? 0, p[0] === 1 ? s.batteryPartner : s.batteryAgent], RACE.INDICATION);
      case OP.CASE_BATTERY: return this.reply(id, [0, s.case], RACE.INDICATION);
      case OP.GET_COMMON: {
        const t = u16(p, 0), head = [0, p[0], p[1]];
        if (t === COMMON.AUTO_OFF) return this.reply(id, [...head, s.autoOn, 0, lo(s.autoSecs), hi(s.autoSecs)]);
        if (t === COMMON.IN_EAR) return this.reply(id, [...head, s.inEar]);
        if (t === COMMON.VOICE_AWARE_ON) return this.reply(id, [...head, s.vaOn]);
        if (t === COMMON.VOICE_AWARE_LEVEL) return this.reply(id, [...head, s.vaLevel, 0]);
        if (t === COMMON.PROMPT_LANG) return this.reply(id, [...head, s.promptIdx]);
        return this.reply(id, [0xff]);
      }
      case OP.SET_COMMON: {
        const t = u16(p, 0);
        if (t === COMMON.AUTO_OFF) { s.autoOn = p[2]; s.autoSecs = p[4] | (p[5] << 8); }
        else if (t === COMMON.IN_EAR) s.inEar = p[2];
        else if (t === COMMON.VOICE_AWARE_ON) s.vaOn = p[2];
        else if (t === COMMON.VOICE_AWARE_LEVEL) s.vaLevel = p[2];
        else if (t === COMMON.PROMPT_LANG) { s.promptIdx = p[2]; s.promptsOn = 1; }
        return this.reply(id, [0, p[0], p[1]]);
      }
      case OP.GET_BALANCE: return this.reply(id, [0, s.balOn, s.balLevel]);
      case OP.SET_BALANCE: s.balOn = p[0]; s.balLevel = p[1]; return this.reply(id, [0]);
      case OP.GET_LIMIT: return this.reply(id, [0, s.limit]);
      case OP.SET_LIMIT: s.limit = p[0]; return this.reply(id, [0, p[0]]);
      default: return this.reply(id, [0xff]);
    }
  }

  close() { for (const t of this.timers) clearTimeout(t); this.timers.clear(); }
}

/** A demo link for any JBL model: Protocol4 or RACE according to the model (a demo-only model behaves like Protocol4). */
export function createJblDemoTransport(modelId = "tune-780nc") {
  let dataCb = () => {};
  const spec = demoSpec(specOf(modelId));
  const dev = spec.protocol === "race" ? new FakeRaceHeadphones((b) => dataCb(b), modelId) : new FakeP4Headphones((b) => dataCb(b), modelId);
  return {
    kind: "demo",
    service: "simulated",
    demoProtocol: spec.protocol,
    mtu: 247,
    send: (bytes) => dev.receive(bytes),
    onData: (cb) => (dataCb = cb),
    close: () => dev.close(),
    device: dev,
  };
}
