// What the GAIA drivers (Sennheiser, EarFun) share: one request on the line at a time, a reply or a timeout frees it,
// and every outgoing request passes the driver's `guard`. Exposes the same surface as the other sessions
// (on / state / known / send / sendRaw / start / close). A driver supplies:
//   guard(req)            a reason to refuse the request, or null
//   reads()               the requests that read everything once
//   frameOf(req)          the bytes
//   handle(frame, inflight) -> true when the frame answers the request on the line
import { Parser, hex } from "./gaia.js";

const SEND_GAP = 40; // ms between packets
const REPLY_WAIT = 2000; // ms to wait for one reply
const READY_WAIT = 9000;

export class GaiaSession {
  constructor(transport, defaults) {
    this.t = transport;
    this.parser = new Parser();
    this.queue = [];
    this.inflight = null;
    this.timer = null;
    this.readyTimer = null;
    this.listeners = { state: [], log: [], frame: [] };
    this.state = structuredClone(defaults);
    this.known = new Set();
    this.t.onData((bytes) => this._onBytes(bytes));
  }

  on(evt, fn) { this.listeners[evt].push(fn); return () => (this.listeners[evt] = this.listeners[evt].filter((f) => f !== fn)); }
  _emit(evt, arg) { for (const f of this.listeners[evt]) { try { f(arg); } catch (e) { console.error(e); } } }
  log(kind, text) { this._emit("log", { kind, text, time: new Date() }); }

  patch(p, fromDevice = true) {
    Object.assign(this.state, p);
    if (fromDevice) for (const k of Object.keys(p)) this.known.add(k);
    this._emit("state", { patch: p, state: this.state, fromDevice });
  }

  start() {
    this.patch({ connected: true, ready: false }, false);
    this.send(this.reads());
    this.readyTimer = setTimeout(() => {
      if (this.state.ready) return;
      this.log("warn", this.known.size ? "Not every question has been answered yet" : "No answer yet. Close the maker's app on your phone, then try again.");
      this.patch({ ready: true }, false);
    }, READY_WAIT);
  }

  refresh() { this.send(this.reads()); }

  /** Queue one request or a list. A newer request replaces an older queued one with the same key. */
  send(reqs) {
    for (const req of Array.isArray(reqs) ? reqs : [reqs]) {
      const why = this.guard(req);
      if (why) { this.log("err", `Refusing to send ${req.label || "that"}: ${why}`); continue; }
      if (req.key) this.queue = this.queue.filter((q) => q.key !== req.key);
      this.queue.push(req);
    }
    this._pump();
  }

  _pump() {
    if (this.timer || this.inflight || !this.queue.length) return this._maybeReady();
    const req = this.queue.shift();
    const bytes = this.frameOf(req);
    this.log("tx", `${req.label}  ·  ${hex(bytes)}`);
    this._emit("frame", { dir: "tx", bytes });
    if (!req.noReply) this.inflight = { ...req, wait: setTimeout(() => { this.log("warn", `No reply to ${req.label}`); this._done(false); }, REPLY_WAIT) };
    Promise.resolve(this.t.send(bytes)).catch((e) => this.log("err", "write failed: " + e.message));
    this.timer = setTimeout(() => { this.timer = null; this._pump(); }, SEND_GAP);
  }

  /** The request on the line is over (reply, refusal or timeout). A read that failed marks its control as missing. */
  _done(ok) {
    const req = this.inflight;
    if (!req) return;
    clearTimeout(req.wait);
    this.inflight = null;
    if (req.cap) this.patch({ caps: { ...this.state.caps, [req.cap]: ok } });
    this._pump();
  }

  _onBytes(bytes) {
    for (const frame of this.parser.push(bytes)) {
      this._emit("frame", { dir: "rx", bytes: frame.raw });
      this.log("rx", hex(frame.raw));
      this.handle(frame);
    }
  }

  _maybeReady() {
    if (!this.state.ready && this.state.connected && !this.queue.length && !this.inflight) this.patch({ ready: true }, false);
  }

  close() {
    clearTimeout(this.timer);
    clearTimeout(this.readyTimer);
    if (this.inflight) clearTimeout(this.inflight.wait);
    this.timer = this.inflight = null;
    this.queue = [];
    this.patch({ connected: false, ready: false }, false);
  }
}

/** A simulated headset for demo mode and the tests: same surface as a real serial link. */
export function demoLink(device) {
  let dataCb = () => {};
  const timers = new Set();
  device.reply = (bytes) => {
    const t = setTimeout(() => { timers.delete(t); dataCb(bytes); }, 12);
    timers.add(t);
  };
  const parser = new Parser();
  return {
    kind: "demo",
    service: "simulated",
    send: (bytes) => { for (const f of parser.push(bytes)) device.onFrame(f); },
    onData: (cb) => (dataCb = cb),
    close: () => { for (const t of timers) clearTimeout(t); timers.clear(); },
    device,
  };
}
