// Framing for Xiaomi / Redmi Buds over RFCOMM (service 0000fd2d-...). Layout as documented by Gadgetbridge (AGPL-3.0,
// service/devices/redmibuds/protocol) and BudsLink (GPL-3.0, devices/redmiBuds); this file is written from those
// descriptions, nothing is copied:
//
//   FE DC BA | type | opcode | length u16 big-endian | [00 if a response] | sequence | payload | EF
//
// `length` counts everything between itself and the trailing EF. A type with bit 0x40 set (a request or a notification)
// has just the sequence byte before the payload; a response (type 0x04) has a 00 byte first. A reply carries the sequence
// number of the message it answers.

export const HEADER = [0xfe, 0xdc, 0xba];
export const TRAILER = 0xef;

/** Message types. */
export const TYPE = { PHONE_REQUEST: 0xc4, RESPONSE: 0x04, EARBUDS_REQUEST: 0xc0, EARBUDS_NOTIFY: 0xc7 };

export const hex = (a) => Array.from(a, (b) => b.toString(16).padStart(2, "0")).join(" ");
const isRequestStyle = (type) => (type & 0x40) !== 0;

export function encode(type, opcode, seq, payload = []) {
  const extra = isRequestStyle(type) ? 1 : 2;
  const len = payload.length + extra;
  if (len > 0xffff) throw new Error("payload too long");
  return Uint8Array.from([...HEADER, type, opcode, (len >> 8) & 0xff, len & 0xff, ...(isRequestStyle(type) ? [] : [0x00]), seq & 0xff, ...payload, TRAILER]);
}

/** Incremental parser. push(bytes) returns { type, opcode, seq, payload, response, raw } or { error, raw } per complete message. */
export class Parser {
  constructor() { this.buf = []; }

  push(bytes) {
    for (const b of bytes) this.buf.push(b);
    const out = [];
    for (;;) {
      let at = -1;
      for (let i = 0; i + 2 < this.buf.length; i++) if (this.buf[i] === HEADER[0] && this.buf[i + 1] === HEADER[1] && this.buf[i + 2] === HEADER[2]) { at = i; break; }
      if (at < 0) {
        // keep a possible start of a header at the very end
        const keep = this.buf.length >= 2 && this.buf[this.buf.length - 2] === HEADER[0] && this.buf[this.buf.length - 1] === HEADER[1] ? 2 : this.buf.length >= 1 && this.buf[this.buf.length - 1] === HEADER[0] ? 1 : 0;
        if (this.buf.length > keep) out.push({ error: "skipped bytes", raw: this.buf.splice(0, this.buf.length - keep) });
        break;
      }
      if (at > 0) out.push({ error: "skipped bytes", raw: this.buf.splice(0, at) });
      if (this.buf.length < 8) break;
      const len = (this.buf[5] << 8) | this.buf[6];
      const total = 7 + len + 1;
      if (this.buf.length < total) break;
      const pkt = this.buf.splice(0, total);
      const type = pkt[3], opcode = pkt[4];
      const req = isRequestStyle(type);
      const need = req ? 1 : 2;
      if (pkt[total - 1] !== TRAILER || len < need) { out.push({ error: "bad message", raw: pkt }); continue; }
      out.push({ type, opcode, seq: pkt[7 + need - 1], payload: pkt.slice(7 + need, total - 1), response: !req, raw: pkt });
    }
    return out;
  }
}
