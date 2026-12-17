// Bowers & Wilkins "RPC" framing, as spoken over Bluetooth LE GATT (see commands.js for the characteristics).
// Message layout learned from Gadgetbridge's B&W P-series support (AGPL-3.0, read as a reference, code written
// from scratch) and HeadBridge's protocol notes (MIT), and cross-checked against the USB HID commands of the
// Px7 S2e (imkarthikk.com), which use the same message bytes. Multi-byte numbers are little-endian.
//
//   request       size | 0B 12 | cmd | ns                                   no payload
//                 size | 0B 92 | cmd | ns | len u16 | MessagePack payload    with payload
//   reply                  0C 12 | cmd | ns | error u16
//                          0C 92 | cmd | ns | error u16 | len u16 | payload
//   notification           0D 12 | cmd | ns
//                          0D 92 | cmd | ns | len u16 | payload
//
// `size` counts the bytes after itself. The command byte comes BEFORE the namespace byte on the wire. There is
// no transaction id: a reply carries the command and namespace of the request, so replies are matched by that.
// An error of 0 means success.

export const hex = (a) => Array.from(a, (b) => b.toString(16).padStart(2, "0")).join(" ");

export const TYPE = {
  REQUEST: 0x120b,
  REQUEST_PAYLOAD: 0x920b,
  RESPONSE: 0x120c,
  RESPONSE_PAYLOAD: 0x920c,
  NOTIFICATION: 0x120d,
  NOTIFICATION_PAYLOAD: 0x920d,
};

/* ------------------------------------------------------------------ MessagePack (the subset the headphones use) */

const utf8 = new TextEncoder();
const unutf8 = new TextDecoder();

/** One value as MessagePack bytes: integers (smallest form), booleans, null, strings, arrays. */
export function pack(v) {
  if (v === null || v === undefined) return [0xc0];
  if (v === true) return [0xc3];
  if (v === false) return [0xc2];
  if (typeof v === "number") {
    if (!Number.isInteger(v)) throw new Error("only whole numbers are sent");
    if (v >= 0) {
      if (v < 0x80) return [v];
      if (v < 0x100) return [0xcc, v];
      if (v < 0x10000) return [0xcd, v >> 8, v & 0xff];
      if (v <= 0xffffffff) return [0xce, (v >>> 24) & 0xff, (v >>> 16) & 0xff, (v >>> 8) & 0xff, v & 0xff];
    } else {
      if (v >= -32) return [v & 0xff];
      if (v >= -128) return [0xd0, v & 0xff];
      if (v >= -32768) return [0xd1, (v >> 8) & 0xff, v & 0xff];
      if (v >= -2147483648) return [0xd2, (v >> 24) & 0xff, (v >> 16) & 0xff, (v >> 8) & 0xff, v & 0xff];
    }
    throw new Error("number out of range");
  }
  if (typeof v === "string") {
    const b = Array.from(utf8.encode(v));
    if (b.length < 32) return [0xa0 | b.length, ...b];
    if (b.length < 256) return [0xd9, b.length, ...b];
    return [0xda, b.length >> 8, b.length & 0xff, ...b];
  }
  if (Array.isArray(v)) {
    if (v.length < 16) return [0x90 | v.length, ...v.flatMap(pack)];
    return [0xdc, v.length >> 8, v.length & 0xff, ...v.flatMap(pack)];
  }
  throw new Error("cannot pack " + typeof v);
}

/** Read one MessagePack value at `at`. Returns [value, nextOffset]. Maps are read into plain objects. */
export function unpack(b, at = 0) {
  const x = b[at];
  if (x === undefined) throw new Error("payload ended early");
  const need = (n) => { if (at + 1 + n > b.length) throw new Error("payload ended early"); };
  const uint = (n) => { need(n); let v = 0; for (let i = 0; i < n; i++) v = v * 256 + b[at + 1 + i]; return v; };
  const sint = (n) => { const v = uint(n); const lim = 2 ** (8 * n - 1); return v >= lim ? v - 2 * lim : v; };
  const str = (len, head) => { if (at + head + len > b.length) throw new Error("payload ended early"); const s = unutf8.decode(Uint8Array.from(b.slice(at + head, at + head + len))); return [s, at + head + len]; };
  const arr = (len, head) => {
    const out = []; let p = at + head;
    for (let i = 0; i < len; i++) { const [v, n] = unpack(b, p); out.push(v); p = n; }
    return [out, p];
  };
  const map = (len, head) => {
    const out = {}; let p = at + head;
    for (let i = 0; i < len; i++) { const [k, n1] = unpack(b, p); const [v, n2] = unpack(b, n1); out[k] = v; p = n2; }
    return [out, p];
  };
  if (x < 0x80) return [x, at + 1];
  if (x >= 0xe0) return [x - 256, at + 1];
  if (x >= 0xa0 && x <= 0xbf) return str(x & 0x1f, 1);
  if (x >= 0x90 && x <= 0x9f) return arr(x & 0x0f, 1);
  if (x >= 0x80 && x <= 0x8f) return map(x & 0x0f, 1);
  switch (x) {
    case 0xc0: return [null, at + 1];
    case 0xc2: return [false, at + 1];
    case 0xc3: return [true, at + 1];
    case 0xcc: return [uint(1), at + 2];
    case 0xcd: return [uint(2), at + 3];
    case 0xce: return [uint(4), at + 5];
    case 0xd0: return [sint(1), at + 2];
    case 0xd1: return [sint(2), at + 3];
    case 0xd2: return [sint(4), at + 5];
    case 0xd9: return str(uint(1), 2);
    case 0xda: return str(uint(2), 3);
    case 0xdc: return arr(uint(2), 3);
    default: throw new Error("unsupported MessagePack type 0x" + x.toString(16));
  }
}

/** Every value in a payload. */
export function unpackAll(b) {
  const out = []; let at = 0;
  while (at < b.length) { const [v, n] = unpack(b, at); out.push(v); at = n; }
  return out;
}

/* ------------------------------------------------------------------ messages */

const payloadOf = (values) => values.flatMap(pack);
const lo = (n) => n & 0xff;
const hi = (n) => (n >> 8) & 0xff;

/** A request to write to the request characteristic. values: JS values, each packed as MessagePack. */
export function encodeRequest(ns, cmd, values = []) {
  const body = payloadOf(values);
  const size = values.length ? 6 + body.length : 4;
  if (size > 255) throw new Error("payload too long");
  const type = values.length ? TYPE.REQUEST_PAYLOAD : TYPE.REQUEST;
  const out = [size, lo(type), hi(type), cmd, ns];
  if (values.length) out.push(lo(body.length), hi(body.length), ...body);
  return Uint8Array.from(out);
}

/** A reply, as the headphones send it (used by the simulated headphones and the tests). */
export function encodeResponse(ns, cmd, error = 0, values = []) {
  const body = error === 0 ? payloadOf(values) : [];
  const type = body.length ? TYPE.RESPONSE_PAYLOAD : TYPE.RESPONSE;
  const out = [lo(type), hi(type), cmd, ns, lo(error), hi(error)];
  if (body.length) out.push(lo(body.length), hi(body.length), ...body);
  return Uint8Array.from(out);
}

/** An unsolicited notification (for example the noise mode changed with the buttons on the headphones). */
export function encodeNotification(ns, cmd, values = []) {
  const body = payloadOf(values);
  const type = body.length ? TYPE.NOTIFICATION_PAYLOAD : TYPE.NOTIFICATION;
  const out = [lo(type), hi(type), cmd, ns];
  if (body.length) out.push(lo(body.length), hi(body.length), ...body);
  return Uint8Array.from(out);
}

/** Read a request frame (for the simulated headphones). { ns, cmd, values } or { error, raw }. */
export function decodeRequest(bytes) {
  const b = Array.from(bytes);
  if (b.length < 5 || b[0] !== b.length - 1) return { error: "bad request size", raw: b };
  const type = b[1] | (b[2] << 8);
  if (type === TYPE.REQUEST && b.length === 5) return { cmd: b[3], ns: b[4], values: [] };
  if (type === TYPE.REQUEST_PAYLOAD && b.length >= 7) {
    const len = b[5] | (b[6] << 8);
    if (b.length !== 7 + len) return { error: "bad payload length", raw: b };
    try { return { cmd: b[3], ns: b[4], values: unpackAll(b.slice(7)) }; } catch (e) { return { error: e.message, raw: b }; }
  }
  return { error: "not a request", raw: b };
}

/**
 * Read what arrives from the response and notification characteristics. Every GATT value holds whole messages
 * (a reply is self-delimiting through its payload length), so nothing is carried over between calls.
 * Returns { kind: "response" | "notification", ns, cmd, error, values } or { error, raw }.
 */
export class Parser {
  push(bytes) {
    const b = Array.from(bytes);
    const out = [];
    let at = 0;
    while (at < b.length) {
      if (b.length - at < 4) { out.push({ error: "short message", raw: b.slice(at) }); break; }
      const type = b[at] | (b[at + 1] << 8);
      const cmd = b[at + 2], ns = b[at + 3];
      let kind, error = 0, head, withPayload;
      if (type === TYPE.RESPONSE || type === TYPE.RESPONSE_PAYLOAD) {
        kind = "response"; withPayload = type === TYPE.RESPONSE_PAYLOAD; head = 6;
        if (b.length - at < 6) { out.push({ error: "short reply", raw: b.slice(at) }); break; }
        error = b[at + 4] | (b[at + 5] << 8);
      } else if (type === TYPE.NOTIFICATION || type === TYPE.NOTIFICATION_PAYLOAD) {
        kind = "notification"; withPayload = type === TYPE.NOTIFICATION_PAYLOAD; head = 4;
      } else { out.push({ error: "unknown message type " + type.toString(16), raw: b.slice(at) }); break; }
      let values = [], end = at + head;
      // A failed reply carries no usable payload, whatever its type says: skip whatever follows it.
      if (withPayload && error !== 0) end = b.length;
      else if (withPayload) {
        if (b.length - end < 2) { out.push({ error: "short payload header", raw: b.slice(at) }); break; }
        const len = b[end] | (b[end + 1] << 8);
        if (b.length - end - 2 < len) { out.push({ error: "payload ended early", raw: b.slice(at) }); break; }
        try { values = unpackAll(b.slice(end + 2, end + 2 + len)); } catch (e) { out.push({ error: e.message, raw: b.slice(at, end + 2 + len) }); at = end + 2 + len; continue; }
        end += 2 + len;
      }
      out.push({ kind, ns, cmd, error, values, raw: b.slice(at, end) });
      at = end;
    }
    return out;
  }
}
