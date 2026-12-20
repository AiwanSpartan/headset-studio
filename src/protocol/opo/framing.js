// Framing for the Realme / OnePlus / OPPO earbuds protocol (the one Realme Link, HeyMelody and Gadgetbridge's OPPO
// driver speak), over an RFCOMM serial link. Layout, as documented by Gadgetbridge (AGPL-3.0, service/devices/oppo)
// and BudsLink (GPL-3.0, devices/opoBuds), and matching the packets in the "Cracking OPOv1" write-up:
//
//   AA | length (LEB128) | 00 00 | command u16 LE | sequence | payload length u16 LE | payload
//
// `length` counts everything after itself: 2 + 2 + 1 + 2 + payload. A reply carries the request's command with the high
// bit set (0x8000) and the request's sequence number; notifications use the 0x02xx and 0x05xx commands. There is no
// checksum. This file is written from those descriptions; nothing is copied.

export const MAGIC = 0xaa;
export const HEADER_BODY = 7; // bytes between the length and the payload

export const hex = (a) => Array.from(a, (b) => b.toString(16).padStart(2, "0")).join(" ");

const leb128 = (n) => { const out = []; do { let b = n & 0x7f; n >>>= 7; if (n) b |= 0x80; out.push(b); } while (n); return out; };

/** One request. Sequence numbers wrap at 256 (the caller keeps count). */
export function encode(cmd, seq, payload = []) {
  if (payload.length > 0x3fff - HEADER_BODY) throw new Error("payload too long");
  return Uint8Array.from([MAGIC, ...leb128(HEADER_BODY + payload.length), 0x00, 0x00, cmd & 0xff, (cmd >> 8) & 0xff, seq & 0xff, payload.length & 0xff, (payload.length >> 8) & 0xff, ...payload]);
}

/** Incremental parser. push(bytes) returns { cmd, seq, payload, response, raw } or { error, raw } for each complete packet. */
export class Parser {
  constructor() { this.buf = []; }

  push(bytes) {
    for (const b of bytes) this.buf.push(b);
    const out = [];
    for (;;) {
      const at = this.buf.indexOf(MAGIC);
      if (at < 0) { if (this.buf.length) out.push({ error: "skipped bytes", raw: this.buf.splice(0) }); break; }
      if (at > 0) out.push({ error: "skipped bytes", raw: this.buf.splice(0, at) });
      // the length is 1 to 3 LEB128 bytes
      let len = 0, shift = 0, i = 1, complete = false;
      for (; i < this.buf.length && i <= 3; i++) {
        len |= (this.buf[i] & 0x7f) << shift; shift += 7;
        if (!(this.buf[i] & 0x80)) { complete = true; i++; break; }
      }
      if (!complete) { if (this.buf.length > 3) { out.push({ error: "bad length", raw: this.buf.splice(0, 1) }); continue; } break; }
      if (len < HEADER_BODY) { out.push({ error: "bad length", raw: this.buf.splice(0, 1) }); continue; }
      if (this.buf.length < i + len) break;
      const pkt = this.buf.splice(0, i + len);
      const body = pkt.slice(i);
      const cmd = body[2] | (body[3] << 8);
      const seq = body[4];
      const plen = body[5] | (body[6] << 8);
      if (plen !== len - HEADER_BODY) { out.push({ error: `payload length ${plen} does not match packet length ${len}`, raw: pkt }); continue; }
      out.push({ cmd, seq, payload: body.slice(7), response: (cmd & 0x8000) !== 0, raw: pkt });
    }
    return out;
  }
}
