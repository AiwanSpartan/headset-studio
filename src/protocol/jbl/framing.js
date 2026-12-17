// JBL framing for the two control protocols this app speaks.
//
// "Protocol4" (Bluetooth LE GATT; JBL's 2024-2026 models). Layout from NeoHBz/JBLProtocol4 (MIT), checked against
// SoundCtrl's notes (GPL-3.0) and JblTray (MIT). All numbers are little-endian:
//   00 DD | command u16 | packet count u8 | packet index u8 | payload length u16 | payload
// There is no checksum. Replies and notifications start their payload with a status u16 (0 = OK), then
// TLVs: tag u16 | length u16 | value. A SET carries TLVs; a GET carries a list of tags.
//
// Airoha "RACE" (Bluetooth Classic RFCOMM; JBL's 2023 Airoha models). Layout from Wayn-Git/JBL-Headphones-Linux (MIT):
//   05 | type u8 | length u16 (= 2 + payload) | race id u16 | payload
//   type 5A request, 5B response, 5C notification, 5D indication.

export const hex = (a) => Array.from(a, (b) => b.toString(16).padStart(2, "0")).join(" ");
export const fromHex = (s) => Uint8Array.from(s.replace(/\s+/g, "").match(/../g) || [], (h) => parseInt(h, 16));
const le16 = (v) => [v & 0xff, (v >> 8) & 0xff];
export const u16 = (b, i) => b[i] | (b[i + 1] << 8);

/* ------------------------------------------------------------------ Protocol4 */

export const P4 = { GET: 0x0001, SET: 0x0002, NOTIFY: 0x0003 };
const P4_MAX_PAYLOAD = 200; // this app only ever sends short frames: refuse to build a longer one

/** One Protocol4 frame. Everything this app sends fits in one packet. */
export function encodeP4(command, payload = []) {
  if (payload.length > P4_MAX_PAYLOAD) throw new Error("payload too long for one Protocol4 packet");
  return Uint8Array.from([0x00, 0xdd, ...le16(command), 1, 0, ...le16(payload.length), ...payload]);
}

/** GET payload: a list of tags. */
export const p4Get = (tags) => encodeP4(P4.GET, tags.flatMap(le16));
/** SET payload: one or more [tag, value bytes] entries. */
export const p4Set = (entries) => encodeP4(P4.SET, entries.flatMap(([tag, value]) => [...le16(tag), ...le16(value.length), ...value]));

/** Split a TLV list into [{ tag, value }]. Stops quietly at a truncated entry. */
export function parseTlvs(bytes) {
  const out = [];
  for (let i = 0; i + 4 <= bytes.length;) {
    const tag = u16(bytes, i), len = u16(bytes, i + 2);
    if (i + 4 + len > bytes.length) break;
    out.push({ tag, value: Array.from(bytes.slice(i + 4, i + 4 + len)) });
    i += 4 + len;
  }
  return out;
}

/**
 * Incremental Protocol4 parser. One GATT notification is normally one frame, but frames can arrive glued together or
 * split. Multi-packet messages are joined. Yields { command, status, tlvs, raw } or { error, raw }.
 */
export class P4Parser {
  constructor() { this.buf = []; this.parts = null; }

  push(bytes) {
    for (const b of bytes) this.buf.push(b);
    const out = [];
    for (;;) {
      // Resynchronise on the 00 DD marker.
      let at = -1;
      for (let i = 0; i + 1 < this.buf.length; i++) if (this.buf[i] === 0x00 && this.buf[i + 1] === 0xdd) { at = i; break; }
      if (at < 0) { if (this.buf.length > 1) out.push({ error: "skipped bytes", raw: this.buf.splice(0, this.buf.length - 1) }); break; }
      if (at > 0) out.push({ error: "skipped bytes", raw: this.buf.splice(0, at) });
      if (this.buf.length < 8) break;
      const len = u16(this.buf, 6);
      if (this.buf.length < 8 + len) break;
      const raw = this.buf.splice(0, 8 + len);
      const command = u16(raw, 2), count = raw[4], index = raw[5];
      const body = raw.slice(8);
      if (count > 1 || index > 0) {
        if (index === 0) this.parts = { command, count, bodies: [] };
        if (!this.parts || this.parts.command !== command) { out.push({ error: "orphan packet", raw }); continue; }
        this.parts.bodies[index] = body;
        if (this.parts.bodies.filter(Boolean).length < this.parts.count) continue;
        const all = this.parts.bodies.flat();
        this.parts = null;
        out.push(p4Message(command, all, raw));
      } else out.push(p4Message(command, body, raw));
    }
    return out;
  }
}

function p4Message(command, body, raw) {
  // Replies to GET and SET and notifications to the app start with a status u16.
  const status = body.length >= 2 ? u16(body, 0) : null;
  return { command, status, tlvs: body.length > 2 ? parseTlvs(body.slice(2)) : [], raw: Uint8Array.from(raw) };
}

/* ------------------------------------------------------------------ Airoha RACE */

export const RACE = { REQUEST: 0x5a, RESPONSE: 0x5b, NOTIFY: 0x5c, INDICATION: 0x5d };

/** One RACE frame (a request by default). */
export function encodeRace(id, payload = [], type = RACE.REQUEST) {
  return Uint8Array.from([0x05, type, ...le16(2 + payload.length), ...le16(id), ...payload]);
}

/** Incremental RACE parser: yields { type, id, payload, raw }. */
export class RaceParser {
  constructor() { this.buf = []; }

  push(bytes) {
    for (const b of bytes) this.buf.push(b);
    const out = [];
    for (;;) {
      const at = this.buf.indexOf(0x05);
      if (at < 0) { if (this.buf.length) out.push({ error: "skipped bytes", raw: this.buf.splice(0) }); break; }
      if (at > 0) out.push({ error: "skipped bytes", raw: this.buf.splice(0, at) });
      if (this.buf.length < 6) break;
      const type = this.buf[1], length = u16(this.buf, 2);
      if (type < 0x5a || type > 0x5d || length < 2 || length > 2000) { out.push({ error: "bad header", raw: this.buf.splice(0, 1) }); continue; }
      if (this.buf.length < 4 + length) break;
      const raw = this.buf.splice(0, 4 + length);
      out.push({ type, id: u16(raw, 4), payload: raw.slice(6), raw: Uint8Array.from(raw) });
    }
    return out;
  }
}
