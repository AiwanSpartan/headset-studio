// GAIA v3 framing, used by the Sennheiser and EarFun drivers over a serial port (RFCOMM):
//   FF | version | flags | payload length | vendor (2) | command (2) | payload | [XOR checksum, when flags bit 0 is set]
// The headsets answer with version 3 or 4. Frame format as documented by the Gadgetbridge project's tests.

export const hex = (b) => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join(" ");

export function encode(command, payload = [], { vendor, version = 3 }) {
  if (payload.length > 255) throw new Error("payload too long");
  return Uint8Array.from([0xff, version, 0x00, payload.length, vendor >> 8, vendor & 0xff, command >> 8, command & 0xff, ...payload]);
}

/** A serial link does not keep frame boundaries: feed it bytes, get whole frames. Anything else is skipped. */
export class Parser {
  constructor() { this.buf = []; }
  push(bytes) {
    this.buf.push(...bytes);
    const out = [];
    for (;;) {
      const start = this.buf.indexOf(0xff);
      if (start < 0) { this.buf = []; break; }
      this.buf.splice(0, start);
      if (this.buf.length < 4) break;
      const [, version, flags, len] = this.buf;
      // Not a frame header after all: step past this byte and look again.
      if ((version !== 3 && version !== 4) || (flags & ~1) !== 0) { this.buf.shift(); continue; }
      const total = 8 + len + (flags & 1);
      if (this.buf.length < total) break;
      const raw = Uint8Array.from(this.buf.slice(0, total));
      if (flags & 1 && raw.subarray(0, total - 1).reduce((a, b) => a ^ b, 0) !== raw[total - 1]) { this.buf.shift(); continue; }
      this.buf.splice(0, total);
      out.push({ version, vendor: (raw[4] << 8) | raw[5], command: (raw[6] << 8) | raw[7], payload: raw.slice(8, 8 + len), raw });
    }
    return out;
  }
}
