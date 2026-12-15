// Soundcore (Anker) RFCOMM framing, as used by the Liberty 4 NC (model A3947).
// Layout from OpenSCQ30 (GPL, used as a protocol reference only):
//   outbound: 08 ee 00 00 00 | cmd0 cmd1 | total length u16 LE | body | sum8
//   inbound : 09 ff 00 00 01 | cmd0 cmd1 | total length u16 LE | body | sum8
// "total length" counts every byte of the packet including the checksum.

export const OUT_HDR = [0x08, 0xee, 0x00, 0x00, 0x00];
export const IN_HDR = [0x09, 0xff, 0x00, 0x00, 0x01];

export const hex = (a) => Array.from(a, (b) => b.toString(16).padStart(2, "0")).join(" ");
export const cmdKey = (c) => ((c[0] << 8) | c[1]).toString(16).padStart(4, "0");

const sum8 = (bytes, n = bytes.length) => { let s = 0; for (let i = 0; i < n; i++) s = (s + bytes[i]) & 0xff; return s; };

function build(header, cmd, body) {
  const len = header.length + 2 + 2 + body.length + 1;
  const out = new Uint8Array(len);
  out.set(header, 0);
  out[5] = cmd[0]; out[6] = cmd[1];
  out[7] = len & 0xff; out[8] = len >> 8;
  out.set(body, 9);
  out[len - 1] = sum8(out, len - 1);
  return out;
}

export const encode = (cmd, body = []) => build(OUT_HDR, cmd, body);
/** Used by the demo simulator to answer like the earbuds do. */
export const encodeInbound = (cmd, body = []) => build(IN_HDR, cmd, body);

/** Incremental parser: push raw bytes, get back complete packets. Works for either direction header. */
export class Parser {
  constructor(header = IN_HDR) { this.header = header; this.buf = []; }
  push(bytes) {
    for (const b of bytes) this.buf.push(b);
    const out = [];
    while (this.buf.length) {
      const at = this._find();
      if (at < 0) { this.buf.splice(0, Math.max(0, this.buf.length - (this.header.length - 1))); break; }
      if (at > 0) { out.push({ error: "skipped bytes", raw: this.buf.slice(0, at) }); this.buf.splice(0, at); }
      if (this.buf.length < 10) break;
      const len = this.buf[7] | (this.buf[8] << 8);
      if (len < 10 || len > 4096) { out.push({ error: "bad length", raw: this.buf.slice(0, 9) }); this.buf.splice(0, 1); continue; }
      if (this.buf.length < len) break;
      const pkt = this.buf.splice(0, len);
      if (sum8(pkt, len - 1) !== pkt[len - 1]) { out.push({ error: "bad checksum", raw: pkt }); continue; }
      out.push({ cmd: [pkt[5], pkt[6]], body: pkt.slice(9, len - 1), raw: pkt });
    }
    return out;
  }
  _find() {
    const h = this.header;
    outer: for (let i = 0; i + h.length <= this.buf.length; i++) {
      for (let j = 0; j < h.length; j++) if (this.buf[i + j] !== h[j]) continue outer;
      return i;
    }
    return -1;
  }
}
