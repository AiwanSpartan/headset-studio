// JBL session: Protocol4 (Bluetooth LE) or Airoha RACE (RFCOMM), depending on the model. Same surface as the other
// sessions (on / state / known / send / sendRaw / start / close).
//
// Requests are plain objects:  { p4: [[tag, [bytes]], ...] }   a Protocol4 SET
//                              { p4get: [tag, ...] }            a Protocol4 GET
//                              { race: [id, [bytes]] }          a RACE request
// each with an optional label and key (a newer request replaces an older queued one with the same key).
// Every frame goes through guard(): only the allow-listed messages in commands.js can ever be written.

import { P4, RACE, P4Parser, RaceParser, encodeP4, encodeRace, p4Get, p4Set, parseTlvs, hex, u16 } from "./framing.js";
import {
  specOf, demoSpec, decodeP4, decodeRace, P4_WRITABLE, P4_REFUSED, P4_COMMANDS_REFUSED, P4_READ_TAGS, P4_BUTTON_TAGS, TAG,
  BUTTON_ACTIONS, ANC_BUTTON_ACTIONS, RACE_ALLOWED, raceIsDangerous, raceReads, OP, COMMON, MODULE,
} from "./commands.js";

export const DEFAULT_STATE = Object.freeze({
  connected: false,
  ready: false,
  noReply: false,
  caps: {},
  productId: null,
  colorId: null,
  firmware: null,
  batteryL: null,
  batteryR: null,
  batteryCase: null,
  chargingL: false,
  chargingR: false,
  chargingCase: false,
  noise: "off", // "anc" | "ambient" | "talk" | "off"
  levels: { anc: 0x7f, ambient: 0x7f, talk: 0x7f },
  ambientLevel: 0,
  autoOff: false,
  autoOffMinutes: 30,
  voiceAware: false,
  voiceAwareLevel: 2,
  spatial: false,
  spatialMode: "music",
  balanceOn: false,
  balance: 0,
  prompts: "voice", // "voice" | "tone" | "off"
  volumeLimit: false,
  inEar: false,
  btnAnc: 0x0b,
  btnSingle: 0x08,
  btnDouble: 0xc8,
  btnTriple: 0xc2,
  btnHold: 0xa1,
});

const SEND_GAP = 90; // ms between writes
const RETRY_AFTER = 3500; // no answer yet: ask for the settings one at a time
const BUSY_AFTER = 9000; // still nothing: another app probably holds the control channel

const PROMPT_READS = [[OP.GET_COMMON, [COMMON.PROMPT_LANG, 0]], [OP.GET_CONFIG, [MODULE.PROMPTS_ON, 0]]];
/** What to read back after each RACE write, so the screen shows what the headphones kept. */
function raceFollowUp(id, payload) {
  switch (id) {
    case OP.SET_ANC: return [[OP.GET_CONFIG, [MODULE.NOISE, 0]], ...(payload[1] === 0x1e ? [[OP.GET_CONFIG, [MODULE.AMBIENT_LEVEL, 0]]] : [])];
    case OP.SET_COMMON: return [[OP.GET_COMMON, [payload[0], payload[1]]]];
    case OP.SET_BALANCE: return [[OP.GET_BALANCE, []]];
    case OP.SET_LIMIT: return [[OP.GET_LIMIT, []]];
    case OP.SET_CONFIG: return PROMPT_READS;
    default: return [];
  }
}

/**
 * Check one outgoing frame against the allow-list. Returns null when it may be sent, otherwise the reason.
 * Works on the bytes, so sendRaw and every builder are held to the same rules.
 */
export function guard(protocol, bytes) {
  if (protocol === "p4") {
    const [m] = new P4Parser().push(bytes);
    if (!m || m.error) return "not a Protocol4 frame";
    if (P4_COMMANDS_REFUSED.has(m.command)) return "firmware, reset or analytics command";
    const body = Array.from(m.raw.slice(8));
    if (m.command === P4.GET) {
      if (body.length % 2) return "malformed GET";
      for (let i = 0; i < body.length; i += 2) { const tag = u16(body, i); if (!P4_READ_TAGS.includes(tag) && !P4_BUTTON_TAGS.includes(tag)) return `reading ${P4_REFUSED[tag] || "tag 0x" + tag.toString(16)}`; }
      return null;
    }
    if (m.command === P4.SET) {
      const tlvs = parseTlvs(body);
      if (!tlvs.length) return "empty SET";
      for (const { tag, value } of tlvs) {
        if (!P4_WRITABLE.has(tag)) return `writing ${P4_REFUSED[tag] || "tag 0x" + tag.toString(16)}`;
        if (tag === TAG.BTN_ANC && !ANC_BUTTON_ACTIONS.some((a) => a.code === value[0])) return "unknown ANC button action";
        if ([TAG.BTN_SINGLE, TAG.BTN_DOUBLE, TAG.BTN_TRIPLE, TAG.BTN_HOLD].includes(tag) && !BUTTON_ACTIONS.some((a) => a.code === value[0])) return "unknown button action";
      }
      return null;
    }
    return "only GET and SET are sent";
  }
  const [m] = new RaceParser().push(bytes);
  if (!m || m.error) return "not a RACE frame";
  if (m.type !== RACE.REQUEST) return "only requests are sent";
  if (raceIsDangerous(m.id) || !(m.id in RACE_ALLOWED)) return `RACE command 0x${m.id.toString(16)}`;
  const allowed = RACE_ALLOWED[m.id];
  if (allowed) {
    // Config opcodes carry a module (or config type) in their first u16.
    const key = m.payload.length >= 2 ? u16(m.payload, 0) : -1;
    if (!allowed.includes(key)) return `RACE config 0x${key.toString(16)}`;
    if (m.id === OP.SET_CONFIG && (m.payload.length !== 3 || m.payload[2] !== 0)) return "unexpected config write";
  }
  return null;
}

export class JblSession {
  constructor(transport, modelId = "jbl-generic") {
    this.t = transport;
    this.modelId = modelId;
    this.spec = demoSpec(specOf(modelId));
    // Demo transports tell the session which protocol they simulate; a real link follows the model's own.
    if (transport.demoProtocol && !specOf(modelId).protocol) this.spec = { ...this.spec, protocol: transport.demoProtocol };
    this.protocol = this.spec.protocol;
    this.p4 = new P4Parser();
    this.race = new RaceParser();
    this.queue = [];
    this.timer = null;
    this.timers = [];
    this.gotReply = false;
    this.listeners = { state: [], log: [], frame: [], busy: [] };
    this.state = structuredClone({ ...DEFAULT_STATE });
    this.known = new Set();
    this.t.onData((bytes) => this._onBytes(bytes));
  }

  on(evt, fn) { this.listeners[evt].push(fn); return () => (this.listeners[evt] = this.listeners[evt].filter((f) => f !== fn)); }
  _emit(evt, arg) { for (const f of this.listeners[evt]) { try { f(arg); } catch (e) { console.error(e); } } }
  log(kind, text) { this._emit("log", { kind, text, time: new Date() }); }

  patch(p, fromDevice = true) {
    Object.assign(this.state, p);
    if (fromDevice) for (const k of Object.keys(p)) if (!k.startsWith("_")) this.known.add(k);
    this._emit("state", { patch: p, state: this.state, fromDevice });
  }

  start() {
    this.patch({ connected: true, ready: false, noReply: false }, false);
    this._readAll();
    this.timers.push(setTimeout(() => { if (!this.gotReply) { this.log("warn", "No answer yet, asking again one setting at a time"); this._readAll(true); } }, RETRY_AFTER));
    this.timers.push(setTimeout(() => {
      if (this.gotReply) return;
      this.patch({ noReply: true, ready: true }, false);
      this.log("err", "The headphones are not answering");
      this._emit("busy");
    }, BUSY_AFTER));
  }

  _readAll(single = false) {
    if (this.protocol === "p4") {
      const per = single ? 1 : this._tagsPerFrame();
      const tags = [...P4_READ_TAGS, ...(this.spec.buttons ? P4_BUTTON_TAGS : [])];
      for (let i = 0; i < tags.length; i += per) this.send({ p4get: tags.slice(i, i + per), label: "read", key: "read" + i + (single ? "s" : "") });
    } else {
      for (const [id, payload] of raceReads(this.spec)) this.send({ race: [id, payload], label: "read", key: `read${id}-${payload.join(",")}` });
    }
  }

  /** How many tags fit in one write: 8 header bytes plus 2 per tag, within the link's MTU (3 bytes of ATT overhead). */
  _tagsPerFrame() { const room = (this.t.mtu || 23) - 3 - 8; return Math.max(4, Math.min(20, Math.floor(room / 2))); }

  /** Queue one request or a list of them. */
  send(r) {
    for (const item of Array.isArray(r) ? r : [r]) {
      let frame;
      try {
        if (item.p4) frame = p4Set(item.p4);
        else if (item.p4get) frame = p4Get(item.p4get);
        else if (item.race) frame = encodeRace(item.race[0], item.race[1]);
        else if (item.bytes) frame = Uint8Array.from(item.bytes);
        else continue;
      } catch (e) { this.log("err", e.message); continue; }
      const why = guard(this.protocol, frame);
      if (why) { this.log("err", `Refusing to send: ${why}`); continue; }
      if (item.key) this.queue = this.queue.filter((q) => q.key !== item.key);
      this.queue.push({ frame, label: item.label || "request", key: item.key });
      if (item.race && item.race[0] in RACE_ALLOWED) for (const [id, payload] of raceFollowUp(item.race[0], item.race[1])) this.send({ race: [id, payload], label: "read back", key: `rb${id}-${payload.join(",")}` });
    }
    this._pump();
  }

  /** Raw bytes, held to the same allow-list as everything else. */
  sendRaw(bytes) { this.send({ bytes, label: "raw", key: "raw" + Math.random() }); }

  _pump() {
    if (this.timer || !this.queue.length) return;
    const r = this.queue.shift();
    this.log("tx", `${r.label}  ·  ${hex(r.frame)}`);
    this._emit("frame", { dir: "tx", bytes: r.frame });
    Promise.resolve(this.t.send(r.frame)).catch((e) => this.log("err", "write failed: " + e.message));
    this.timer = setTimeout(() => { this.timer = null; this._pump(); }, SEND_GAP);
  }

  _onBytes(bytes) {
    const msgs = this.protocol === "p4" ? this.p4.push(bytes) : this.race.push(bytes);
    for (const m of msgs) {
      if (m.error) { if (m.raw.some((b) => b !== 0)) this.log("err", `${m.error}: ${hex(m.raw.slice(0, 24))}`); continue; }
      this._emit("frame", { dir: "rx", frame: m });
      this.gotReply = true;
      let patch = {};
      try { patch = this.protocol === "p4" ? this._p4(m) : decodeRace(this.spec, m, this.state); } catch (e) { this.log("err", `decode: ${e.message}`); continue; }
      this.log("rx", `${this.protocol === "p4" ? "command " + m.command : "0x" + m.id.toString(16)}  ·  ${hex(m.raw.slice(0, 24))}${m.raw.length > 24 ? " …" : ""}`);
      const real = Object.keys(patch).filter((k) => k !== "caps");
      if (real.length || patch.caps) this.patch(patch);
      if (!this.state.ready && real.length) this.patch({ ready: true, noReply: false }, false);
    }
  }

  _p4(m) {
    if (m.command === P4.SET && m.status) { this.log("err", `The headphones rejected a change (status ${m.status})`); return {}; }
    if (m.command !== P4.GET && m.command !== P4.NOTIFY) return {};
    if (m.status) { this.log("warn", `Reply with status ${m.status}`); return {}; }
    const patch = decodeP4(this.spec, m, this.state);
    if (patch.productId != null && this.spec.pid.length && !this.spec.pid.includes(patch.productId)) {
      this.log("warn", `Product id 0x${patch.productId.toString(16)} is not one of the ids known for ${this.spec.name}`);
    }
    return patch;
  }

  close() {
    clearTimeout(this.timer);
    this.timer = null;
    for (const t of this.timers) clearTimeout(t);
    this.timers = [];
    this.queue = [];
    this.patch({ connected: false, ready: false }, false);
  }
}
