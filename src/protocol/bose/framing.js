// Bose BMAP framing (Bose Messaging and Protocol), the small request / reply protocol the Bose Connect and Music apps
// speak over a Bluetooth serial (RFCOMM) link. Layout from based-connect (GPL-3.0) and the bosectl project (MIT):
//
//   fblock | function | flags | payload length | payload
//   flags = (device id << 6) | (port << 4) | operator; both of the first two are 0 for a headset on its own.
//
// There is no checksum and no escaping. One notification or reply is one packet; several can arrive in one read.

export const hex = (a) => Array.from(a, (b) => b.toString(16).padStart(2, "0")).join(" ");

export const OP = { SET: 0, GET: 1, SETGET: 2, STATUS: 3, ERROR: 4, START: 5, RESULT: 6, PROCESSING: 7 };
export const OP_NAMES = ["SET", "GET", "SETGET", "STATUS", "ERROR", "START", "RESULT", "PROCESSING"];
export const ERRORS = { 0: "unknown", 1: "bad length", 2: "bad checksum", 3: "function block not supported", 4: "function not supported", 5: "operator not supported (needs authentication)", 6: "invalid data", 7: "data unavailable", 8: "runtime error", 9: "timeout", 10: "invalid state", 15: "invalid transition", 20: "insecure transport" };

export function encode(fblock, func, op, payload = []) {
  if (payload.length > 255) throw new Error("BMAP payload too long");
  return Uint8Array.from([fblock & 0xff, func & 0xff, op & 0x0f, payload.length, ...payload]);
}

/**
 * Incremental parser: push raw bytes, get back { fblock, func, op, payload } packets. A byte that cannot start a packet
 * (an operator above 7) is dropped to find the next one, and reported once as { error }.
 */
export class Parser {
  constructor() { this.buf = []; }

  push(bytes) {
    this.buf.push(...bytes);
    const out = [];
    for (;;) {
      if (this.buf.length < 4) break;
      const op = this.buf[2] & 0x0f;
      if (op > 7) { out.push({ error: "not a BMAP packet", raw: this.buf.splice(0, 1) }); continue; }
      const n = this.buf[3];
      if (this.buf.length < 4 + n) break;
      const [fblock, func] = this.buf;
      out.push({ fblock, func, op, payload: Uint8Array.from(this.buf.slice(4, 4 + n)) });
      this.buf.splice(0, 4 + n);
    }
    if (this.buf.length > 4096) this.buf = [];
    return out;
  }
}
