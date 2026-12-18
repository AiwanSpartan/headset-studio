// Nothing / CMF earbuds RFCOMM framing. Layout learned from Gadgetbridge's Nothing support (AGPL-3.0), EarA (GPL-3.0-or-later)
// and the Ear (2) captures in bharadwaj-raju's write-up; this code is written from the layout, not copied.
//
//   55 | control u16 LE | command | direction | length u16 LE | sequence | payload | crc16 u16 LE
//
//   control   0x0120 or 0x0160 on requests (low byte 0x20 = "a checksum follows", 0x40 = "the sequence number counts up",
//             high byte 0x01 = earbuds); notifications from the earbuds use 0x0100 and carry no checksum.
//   direction 0xC0 read request, 0xF0 write request; the earbuds answer 0x40 (read), 0x70 (write acknowledgement) or push 0xE0 (news).
//   crc16     CRC-16/MODBUS (poly 0xA001 reflected, init 0xFFFF) over every byte before it, low byte first.

export const SOF = 0x55;
export const DIR = Object.freeze({ GET: 0xc0, SET: 0xf0, RESPONSE: 0x40, ACK: 0x70, NOTIFY: 0xe0 });
export const CTRL_COUNTER = 0x0160; // checksum, counting sequence
export const CTRL_FIXED = 0x0120; // checksum, sequence stays 0 (Ear (1), Ear (2), CMF Buds 2 and Pro 2 in Gadgetbridge)
const CRC_FLAG = 0x20;
const MAX_FRAME = 8192;

export const hex = (a) => Array.from(a, (b) => b.toString(16).padStart(2, "0")).join(" ");

/** CRC-16/MODBUS of a byte list. */
export function crc16(bytes) {
  let crc = 0xffff;
  for (const b of bytes) {
    crc ^= b;
    for (let i = 0; i < 8; i++) crc = crc & 1 ? (crc >> 1) ^ 0xa001 : crc >> 1;
  }
  return crc & 0xffff;
}

/** One request. opts: { control, seq }. */
export function encode(cmd, dir, payload = [], { control = CTRL_COUNTER, seq = 0 } = {}) {
  if (payload.length > 0xffff) throw new Error("payload too long");
  const out = [SOF, control & 0xff, control >> 8, cmd & 0xff, dir & 0xff, payload.length & 0xff, payload.length >> 8, seq & 0xff, ...payload];
  if (control & CRC_FLAG) { const c = crc16(out); out.push(c & 0xff, c >> 8); }
  return Uint8Array.from(out);
}

/**
 * Incremental parser: push raw bytes, get back complete frames
 *   { cmd, dir, seq, payload, control, raw }  or  { error, raw }.
 * A frame with a bad checksum is reported and only its start byte is dropped, so a stream that lost its place finds the next frame.
 * `payloadCrc` accepts a checksum over the payload alone for answers and acknowledgements (the CMF Buds Pro 2 sends those).
 */
export class Parser {
  constructor({ payloadCrc = false } = {}) {
    this.payloadCrc = payloadCrc;
    this.buf = [];
  }

  push(bytes) {
    for (const b of bytes) this.buf.push(b);
    if (this.buf.length > MAX_FRAME) this.buf.splice(0, this.buf.length - MAX_FRAME);
    const out = [];
    for (;;) {
      const at = this.buf.indexOf(SOF);
      if (at < 0) {
        if (this.buf.length) out.push({ error: "skipped bytes", raw: this.buf.splice(0) });
        break;
      }
      if (at > 0) out.push({ error: "skipped bytes", raw: this.buf.splice(0, at) });
      if (this.buf.length < 8) break;
      const control = this.buf[1] | (this.buf[2] << 8);
      const len = this.buf[5] | (this.buf[6] << 8);
      const crcBytes = control & CRC_FLAG ? 2 : 0;
      const total = 8 + len + crcBytes;
      if (total > MAX_FRAME) { out.push({ error: "bad length", raw: this.buf.splice(0, 1) }); continue; }
      if (this.buf.length < total) break;
      const raw = this.buf.slice(0, total);
      const payload = raw.slice(8, 8 + len);
      const dir = raw[4];
      if (crcBytes) {
        const got = raw[total - 2] | (raw[total - 1] << 8);
        const okAll = crc16(raw.slice(0, total - 2)) === got;
        const okPayload = this.payloadCrc && (dir === DIR.RESPONSE || dir === DIR.ACK) && crc16(payload) === got;
        if (!okAll && !okPayload) { out.push({ error: "bad checksum", raw: this.buf.splice(0, 1) }); continue; }
      }
      this.buf.splice(0, total);
      out.push({ cmd: raw[3], dir, seq: raw[7], payload, control, raw });
    }
    return out;
  }
}
