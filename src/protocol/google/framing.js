// Google Pixel Buds "Maestro" framing: Pigweed RPC packets (protobuf) inside HDLC frames over RFCOMM.
//
// Layout learned from pbpctrl / libmaestro (https://github.com/qzed/pbpctrl, MIT or Apache-2.0) and from Pigweed's
// pw_hdlc and pw_rpc documentation (Apache-2.0). This file is written from scratch for this app.
//
//   HDLC frame   7E | address (varint, 7 bits per byte, low bit of every byte but the last is 0) | control (03) | data | crc32 LE | 7E
//                7D and 7E inside the frame are sent as 7D, byte ^ 20. The CRC is the usual CRC-32 (zlib) of the address,
//                control and data bytes before escaping.
//   RpcPacket    protobuf: type (1), channel_id (2), service_id (3, fixed32), method_id (4, fixed32), payload (5),
//                status (6), call_id (7). Default values are not written, as in any proto3 message.
//   Method ids   a 32-bit hash of the name: len + sum(65599^(i+1) * char[i]), wrapping.
//
// The protobuf helpers below only cover what the Maestro service needs: varints, length-delimited fields and floats.

export const hex = (a) => Array.from(a, (b) => b.toString(16).padStart(2, "0")).join(" ");

/* ------------------------------------------------------------------ CRC-32 */

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xedb88320 : c >>> 1;
    t[i] = c >>> 0;
  }
  return t;
})();

/** CRC-32 (the zlib one) of a byte list. */
export function crc32(bytes) {
  let c = 0xffffffff;
  for (const b of bytes) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (~c) >>> 0;
}

/* ------------------------------------------------------------------ HDLC address varint */

/** 7 bits per byte, low bits first, every byte shifted left by one; the last byte has bit 0 set. */
export function encodeAddress(n) {
  const out = [];
  let v = n >>> 0;
  while (v >>> 7) { out.push((v & 0x7f) << 1); v >>>= 7; }
  out.push(((v & 0x7f) << 1) | 1);
  return out;
}

/** Returns [value, bytesUsed] or null if the bytes end before the address does. */
export function decodeAddress(bytes) {
  let v = 0;
  for (let i = 0; i < bytes.length && i < 5; i++) {
    v += (bytes[i] >> 1) * 2 ** (7 * i);
    if (bytes[i] & 1) return [v, i + 1];
  }
  return null;
}

/* ------------------------------------------------------------------ HDLC frames */

export const FLAG = 0x7e;
export const ESC = 0x7d;

/** One unnumbered-information frame (control 0x03) around `data`. */
export function encodeFrame(address, data, control = 0x03) {
  const body = [...encodeAddress(address), control, ...data];
  const crc = crc32(body);
  body.push(crc & 0xff, (crc >>> 8) & 0xff, (crc >>> 16) & 0xff, crc >>> 24);
  const out = [FLAG];
  for (const b of body) { if (b === FLAG || b === ESC) out.push(ESC, b ^ 0x20); else out.push(b); }
  out.push(FLAG);
  return Uint8Array.from(out);
}

/**
 * Incremental HDLC decoder. push(bytes) returns the frames completed by those bytes as { address, control, data }
 * or { error, raw } for a frame that was damaged (bad checksum, bad escape, too short). Bytes between frames are dropped.
 */
export class HdlcParser {
  constructor() { this.buf = []; this.inFrame = false; this.escape = false; }

  push(bytes) {
    const out = [];
    for (const b of bytes) {
      if (!this.inFrame) {
        if (b === FLAG) { this.inFrame = true; this.buf = []; this.escape = false; }
        continue;
      }
      if (b === FLAG) {
        if (this.escape) { out.push({ error: "flag inside an escape", raw: this.buf.slice() }); this.buf = []; this.escape = false; continue; }
        if (this.buf.length === 0) continue; // two flags in a row: the second starts the frame
        out.push(this._finish());
        this.buf = [];
        continue;
      }
      if (this.escape) { this.buf.push(b ^ 0x20); this.escape = false; }
      else if (b === ESC) this.escape = true;
      else this.buf.push(b);
    }
    return out;
  }

  _finish() {
    const raw = this.buf;
    if (raw.length < 6) return { error: "frame too short", raw };
    const body = raw.slice(0, -4);
    const want = (raw[raw.length - 4] | (raw[raw.length - 3] << 8) | (raw[raw.length - 2] << 16) | (raw[raw.length - 1] << 24)) >>> 0;
    if (crc32(body) !== want) return { error: "bad checksum", raw };
    const addr = decodeAddress(body);
    if (!addr || addr[1] >= body.length) return { error: "bad address", raw };
    return { address: addr[0], control: body[addr[1]], data: Uint8Array.from(body.slice(addr[1] + 1)) };
  }
}

/* ------------------------------------------------------------------ protobuf pieces */

export function varint(n) {
  const out = [];
  let v = n;
  if (v < 0) { // negative int32/int64 are ten bytes in protobuf; the Maestro messages never need them
    throw new Error("negative varint");
  }
  while (v >= 0x80) { out.push((v % 0x80) | 0x80); v = Math.floor(v / 0x80); }
  out.push(v);
  return out;
}
const tag = (field, wire) => varint(field * 8 + wire);
export const pbVarint = (field, n) => [...tag(field, 0), ...varint(n)];
export const pbBool = (field, b) => pbVarint(field, b ? 1 : 0);
export const pbBytes = (field, bytes) => [...tag(field, 2), ...varint(bytes.length), ...bytes];
export const pbFixed32 = (field, n) => [...tag(field, 5), n & 0xff, (n >>> 8) & 0xff, (n >>> 16) & 0xff, n >>> 24];
export const pbFloat = (field, f) => {
  const dv = new DataView(new ArrayBuffer(4));
  dv.setFloat32(0, f, true);
  return [...tag(field, 5), dv.getUint8(0), dv.getUint8(1), dv.getUint8(2), dv.getUint8(3)];
};

/**
 * Decode one protobuf message into [{ field, wire, value }]. Varints and fixed32 become numbers, length-delimited fields
 * Uint8Arrays. Returns null if the bytes are not a well-formed message.
 */
export function pbDecode(bytes) {
  const out = [];
  let i = 0;
  const readVarint = () => {
    let v = 0, shift = 0;
    for (;;) {
      if (i >= bytes.length || shift > 63) return null;
      const b = bytes[i++];
      v += (b & 0x7f) * 2 ** shift;
      if (!(b & 0x80)) return v;
      shift += 7;
    }
  };
  while (i < bytes.length) {
    const t = readVarint();
    if (t === null) return null;
    const field = Math.floor(t / 8), wire = t % 8;
    if (wire === 0) { const v = readVarint(); if (v === null) return null; out.push({ field, wire, value: v }); }
    else if (wire === 2) {
      const n = readVarint();
      if (n === null || i + n > bytes.length) return null;
      out.push({ field, wire, value: Uint8Array.from(bytes.slice(i, i + n)) });
      i += n;
    } else if (wire === 5) {
      if (i + 4 > bytes.length) return null;
      out.push({ field, wire, value: (bytes[i] | (bytes[i + 1] << 8) | (bytes[i + 2] << 16) | (bytes[i + 3] << 24)) >>> 0 });
      i += 4;
    } else if (wire === 1) {
      if (i + 8 > bytes.length) return null;
      out.push({ field, wire, value: Uint8Array.from(bytes.slice(i, i + 8)) });
      i += 8;
    } else return null;
  }
  return out;
}
export const pbGet = (fields, n) => (fields || []).find((f) => f.field === n);
export const pbFloatOf = (u32) => { const dv = new DataView(new ArrayBuffer(4)); dv.setUint32(0, u32, true); return dv.getFloat32(0, true); };
export const asString = (u8) => new TextDecoder().decode(u8);

/* ------------------------------------------------------------------ Pigweed RPC */

export const PT = {
  REQUEST: 0, RESPONSE: 1, CLIENT_STREAM: 2, SERVER_STREAM_END: 3, CLIENT_ERROR: 4, SERVER_ERROR: 5, CANCEL: 6, SERVER_STREAM: 7, CLIENT_STREAM_END: 8,
};
export const STATUS = { OK: 0, CANCELLED: 1, UNKNOWN: 2, INVALID_ARGUMENT: 3, NOT_FOUND: 5, FAILED_PRECONDITION: 9, UNIMPLEMENTED: 12, UNAVAILABLE: 14 };

/** Pigweed's name hash (65599). */
export function idHash(name) {
  let hash = name.length >>> 0;
  let coef = 65599;
  for (let i = 0; i < name.length; i++) {
    hash = (hash + Math.imul(coef, name.charCodeAt(i))) >>> 0;
    coef = Math.imul(coef, 65599) >>> 0;
  }
  return hash >>> 0;
}

/** Build the protobuf of an RpcPacket. Zero-valued fields are left out, as the real client does. */
export function encodePacket({ type = 0, channel = 0, service = 0, method = 0, payload = [], status = 0, call = 0 }) {
  const out = [];
  if (type) out.push(...pbVarint(1, type));
  if (channel) out.push(...pbVarint(2, channel));
  if (service) out.push(...pbFixed32(3, service));
  if (method) out.push(...pbFixed32(4, method));
  if (payload.length) out.push(...pbBytes(5, payload));
  if (status) out.push(...pbVarint(6, status));
  if (call) out.push(...pbVarint(7, call));
  return Uint8Array.from(out);
}

export function decodePacket(bytes) {
  const f = pbDecode(bytes);
  if (!f) return null;
  const num = (n) => { const x = pbGet(f, n); return x && typeof x.value === "number" ? x.value : 0; };
  const pay = pbGet(f, 5);
  return {
    type: num(1), channel: num(2), service: num(3), method: num(4), status: num(6), call: num(7),
    payload: pay && pay.value instanceof Uint8Array ? pay.value : new Uint8Array(0),
  };
}

/* ------------------------------------------------------------------ channels and peers */

// The earbuds' firmware has several RPC channels, named by the two peers talking over them. The host side is always
// "MaestroA" or "MaestroB"; which of the six channels below answers differs by model and firmware.
export const PEER = { Case: 2, LeftBtCore: 3, RightBtCore: 4, LeftSensorHub: 5, RightSensorHub: 6, MaestroA: 10, MaestroB: 13 };
export const CHANNELS = { 18: [10, 2], 19: [10, 3], 20: [10, 5], 21: [10, 4], 22: [10, 6], 23: [13, 2], 24: [13, 3], 25: [13, 5], 26: [13, 4], 27: [13, 6] };
/** The channels tried when looking for the earbuds' Maestro endpoint: both Maestro peers to the case and to each bud's Bluetooth core. */
export const PROBE_CHANNELS = [18, 19, 21, 23, 24, 26];
/** HDLC address of a channel: ((source & 15) << 6) | ((target & 15) << 10). */
export function addressFor(channel) {
  const p = CHANNELS[channel];
  if (!p) throw new Error("unknown channel " + channel);
  return ((p[0] & 0xf) << 6) | ((p[1] & 0xf) << 10);
}

/** An RPC packet ready for the wire: HDLC frame around the protobuf packet, addressed for its channel. */
export function encodeRpc(packet) {
  return encodeFrame(addressFor(packet.channel), encodePacket(packet));
}

/** Parser for the whole stack: bytes in, { packet } / { error } out. */
export class RpcParser {
  constructor() { this.hdlc = new HdlcParser(); }
  push(bytes) {
    const out = [];
    for (const f of this.hdlc.push(bytes)) {
      if (f.error) { out.push({ error: f.error, raw: f.raw }); continue; }
      if (f.control !== 0x03) { out.push({ error: `unexpected control byte ${f.control}`, raw: f.data }); continue; }
      const packet = decodePacket(f.data);
      out.push(packet ? { packet } : { error: "bad RPC packet", raw: f.data });
    }
    return out;
  }
}
