// Sony headphones MDR framing, as used by Gadgetbridge (Message.java):
//   0x3E | type | seq | len (u32 BE) | payload | checksum | 0x3C
// Everything between start and end (checksum included) is escaped: 0x3C/0x3D/0x3E -> 0x3D, b & 0xEF.
// Checksum = sum of type..payload bytes, mod 256.

export const START = 0x3e;
export const END = 0x3c;
export const ESC = 0x3d;

export const MT = { ACK: 0x01, CMD1: 0x0c, CMD2: 0x0e };

export const hex = (a) => Array.from(a, (b) => b.toString(16).padStart(2, "0")).join(" ");

export function parseHex(str) {
  const parts = String(str).trim().split(/[\s:,]+/).filter(Boolean);
  const out = parts.map((h) => parseInt(h, 16));
  if (!out.length || out.some((b) => Number.isNaN(b) || b < 0 || b > 255)) return null;
  return out;
}

function escapeBytes(bytes) {
  const out = [];
  for (const b of bytes) {
    if (b === START || b === END || b === ESC) out.push(ESC, b & 0xef);
    else out.push(b);
  }
  return out;
}

export function encodeFrame(type, seq, payload = []) {
  const n = payload.length;
  const body = [type & 255, seq & 255, (n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255, ...payload];
  const sum = body.reduce((s, b) => (s + b) & 255, 0);
  return Uint8Array.from([START, ...escapeBytes([...body, sum]), END]);
}

/** Incremental parser: feed raw bytes, get decoded frames back. */
export class FrameParser {
  constructor() {
    this.inFrame = false;
    this.escaped = false;
    this.buf = [];
  }

  push(chunk) {
    const frames = [];
    for (const raw of chunk) {
      if (raw === START) {
        this.inFrame = true;
        this.escaped = false;
        this.buf = [];
        continue;
      }
      if (!this.inFrame) continue;
      if (raw === END) {
        this.inFrame = false;
        frames.push(decodeBody(this.buf));
        continue;
      }
      if (this.escaped) {
        this.buf.push(raw | 0x10);
        this.escaped = false;
      } else if (raw === ESC) {
        this.escaped = true;
      } else {
        this.buf.push(raw);
      }
    }
    return frames;
  }
}

function decodeBody(bytes) {
  if (bytes.length < 7) return { error: "short frame", raw: bytes };
  const sum = bytes.slice(0, -1).reduce((s, b) => (s + b) & 255, 0);
  if (sum !== bytes[bytes.length - 1]) return { error: "bad checksum", raw: bytes };
  const len = ((bytes[2] << 24) | (bytes[3] << 16) | (bytes[4] << 8) | bytes[5]) >>> 0;
  const payload = bytes.slice(6, -1);
  if (len !== payload.length) return { error: `length ${len} != ${payload.length}`, raw: bytes };
  return { type: bytes[0], seq: bytes[1], payload };
}
