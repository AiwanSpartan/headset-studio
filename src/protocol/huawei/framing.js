// Huawei FreeBuds RFCOMM framing ("Huawei SPP" / MBB). Layout learned from OpenFreebuds (GPL-3.0) and cross-checked against
// Gadgetbridge's Huawei earphone packets (AGPL-3.0); this file is an independent implementation.
//
//   5A | length u16 BE | 00 | service id | command id | TLV ... | crc16 u16 BE
//     length = 1 + 2 + (bytes of all TLVs)        i.e. everything between the length field and the checksum, minus one
//     TLV    = tag (1 byte) | value length (1 byte) | value
//     crc16  = CRC-16/XMODEM (poly 0x1021, init 0) over every byte before it, sent high byte first
//
// A request and its reply carry the same two-byte command. Whole frame = length + 5 bytes.

export const SOM = 0x5a;

export const hex = (a) => Array.from(a, (b) => b.toString(16).padStart(2, "0")).join(" ");

const TABLE = (() => {
  const t = [];
  for (let i = 0; i < 256; i++) {
    let c = i << 8;
    for (let j = 0; j < 8; j++) c = c & 0x8000 ? (c << 1) ^ 0x1021 : c << 1;
    t.push(c & 0xffff);
  }
  return t;
})();

/** CRC-16/XMODEM of a byte list. */
export function crc16(bytes) {
  let crc = 0;
  for (const b of bytes) crc = (TABLE[((crc >> 8) ^ b) & 0xff] ^ (crc << 8)) & 0xffff;
  return crc;
}

const asBytes = (v) => (typeof v === "number" ? [v & 0xff] : Array.from(v || []));

/** Build one frame. cmd: [service, command]. params: list of [tag, value] where value is a byte, a byte list or a string. */
export function encode(cmd, params = []) {
  if (cmd.length !== 2) throw new Error("a command is two bytes");
  const body = [cmd[0], cmd[1]];
  for (const [tag, v] of params) {
    const bytes = typeof v === "string" ? Array.from(new TextEncoder().encode(v)) : asBytes(v);
    if (bytes.length > 255) throw new Error("value too long");
    body.push(tag & 0xff, bytes.length, ...bytes);
  }
  const head = [SOM, (body.length + 1) >> 8, (body.length + 1) & 0xff, 0x00, ...body];
  const crc = crc16(head);
  return Uint8Array.from([...head, crc >> 8, crc & 0xff]);
}

/**
 * Incremental parser: push raw bytes, get back complete messages
 *   { cmd: [service, command], params: Map<tag, number[]>, raw }  or  { error, raw }.
 * Bytes before a start marker and frames with a bad checksum are reported and skipped.
 */
export class Parser {
  constructor() { this.buf = []; }

  push(bytes) {
    for (const b of bytes) this.buf.push(b);
    const out = [];
    for (;;) {
      const at = this.buf.indexOf(SOM);
      if (at < 0) {
        if (this.buf.length) out.push({ error: "skipped bytes", raw: this.buf.splice(0) });
        break;
      }
      if (at > 0) out.push({ error: "skipped bytes", raw: this.buf.splice(0, at) });
      if (this.buf.length < 4) break;
      const len = (this.buf[1] << 8) | this.buf[2];
      if (len < 3 || this.buf[3] !== 0x00 || len > 1024) { out.push({ error: "bad header", raw: this.buf.splice(0, 1) }); continue; }
      const total = len + 5;
      if (this.buf.length < total) break;
      const pkt = this.buf.splice(0, total);
      const crc = (pkt[total - 2] << 8) | pkt[total - 1];
      if (crc16(pkt.slice(0, total - 2)) !== crc) { out.push({ error: "bad checksum", raw: pkt }); continue; }
      const params = new Map();
      let at2 = 6;
      const end = total - 2;
      let bad = false;
      while (at2 < end) {
        const tag = pkt[at2], n = pkt[at2 + 1];
        if (at2 + 2 + n > end) { bad = true; break; }
        params.set(tag, pkt.slice(at2 + 2, at2 + 2 + n));
        at2 += 2 + n;
      }
      if (bad) { out.push({ error: "bad parameter length", raw: pkt }); continue; }
      out.push({ cmd: [pkt[4], pkt[5]], params, raw: pkt });
    }
    return out;
  }
}

/** Decode a frame that the app itself built (used by the simulated device and the tests). */
export function decodeFrame(bytes) {
  const [m] = new Parser().push(bytes);
  return m && !m.error ? m : null;
}
