// Samsung Galaxy Buds RFCOMM framing. Layout from GalaxyBudsClient (GPL-3.0, used as a protocol reference):
//
//   Buds+ and later ("standard"):
//     FD | header u16 LE | id | payload | crc16 u16 LE | DD
//       header = size (10 bits: id + payload + crc, so payload + 3) | 0x1000 "response" | 0x2000 "fragment"
//   Galaxy Buds (2019, "legacy"):
//     FE | type | size | id | payload | crc16 u16 LE | EE        (type 0 = request, 1 = response)
//
// The CRC is CRC-16/XMODEM (poly 0x1021, init 0) over id + payload, sent low byte first.
// Fragmented messages (firmware transfers, core dumps) are never used by this app.

export const SOM = 0xfd;
export const EOM = 0xdd;
export const LEGACY_SOM = 0xfe;
export const LEGACY_EOM = 0xee;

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

/** Build one message. opts: { legacy, response }. */
export function encode(id, payload = [], { legacy = false, response = false } = {}) {
  const size = payload.length + 3; // id + payload + crc
  const crc = crc16([id, ...payload]);
  const out = [];
  if (legacy) {
    if (size > 0xff) throw new Error("payload too long for a legacy Galaxy Buds frame");
    out.push(LEGACY_SOM, response ? 1 : 0, size);
  } else {
    if (size > 0x3ff) throw new Error("payload too long");
    const header = size | (response ? 0x1000 : 0);
    out.push(SOM, header & 0xff, header >> 8);
  }
  out.push(id, ...payload, crc & 0xff, crc >> 8, legacy ? LEGACY_EOM : EOM);
  return Uint8Array.from(out);
}

/**
 * Incremental parser: push raw bytes, get back complete messages
 *   { id, payload, response, fragment, raw }  or  { error, raw }.
 * Bytes before a start marker, bad checksums and bad end markers are reported and skipped.
 */
export class Parser {
  constructor({ legacy = false } = {}) {
    this.legacy = legacy;
    this.som = legacy ? LEGACY_SOM : SOM;
    this.eom = legacy ? LEGACY_EOM : EOM;
    this.buf = [];
  }

  push(bytes) {
    for (const b of bytes) this.buf.push(b);
    const out = [];
    for (;;) {
      const at = this.buf.indexOf(this.som);
      if (at < 0) {
        if (this.buf.length) out.push({ error: "skipped bytes", raw: this.buf.splice(0) });
        break;
      }
      if (at > 0) out.push({ error: "skipped bytes", raw: this.buf.splice(0, at) });
      if (this.buf.length < 4) break; // marker, two header bytes and the id
      let size, response, fragment;
      if (this.legacy) {
        response = this.buf[1] === 1;
        fragment = false;
        size = this.buf[2];
      } else {
        const header = this.buf[1] | (this.buf[2] << 8);
        size = header & 0x3ff;
        response = (header & 0x1000) !== 0;
        fragment = (header & 0x2000) !== 0;
      }
      if (size < 3) { out.push({ error: "bad length", raw: this.buf.splice(0, 1) }); continue; }
      const total = 3 + size + 1; // marker + 2 header bytes, (id + payload + crc), end marker
      if (this.buf.length < total) break;
      const pkt = this.buf.splice(0, total);
      if (pkt[total - 1] !== this.eom) { out.push({ error: "bad end marker", raw: pkt }); continue; }
      const body = pkt.slice(3, total - 3); // id + payload
      const crc = pkt[total - 3] | (pkt[total - 2] << 8);
      if (crc16(body) !== crc) { out.push({ error: "bad checksum", raw: pkt }); continue; }
      out.push({ id: body[0], payload: body.slice(1), response, fragment, raw: pkt });
    }
    return out;
  }
}
