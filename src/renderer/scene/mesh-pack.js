// A compact file format for the generated meshes (the output of exportGeometry), so the app can ship them ready
// made instead of building them on every PC. Numbers are stored as steps between their smallest and largest value
// (14 bits for positions, about 0.0001 units on a headset, far below a pixel; 10 bits for normals, about a tenth of
// a degree), as differences with the two bytes split, which gzip then shrinks well. Layout: header length (u32), JSON header, the streams one after the other.

const encode16 = (values) => { // Uint16Array -> bytes
  const n = values.length, out = new Uint8Array(n * 2);
  let last = 0;
  for (let i = 0; i < n; i++) { const d = (values[i] - last) & 0xffff; last = values[i]; out[i] = d & 255; out[n + i] = d >> 8; }
  return out;
};
const decode16 = (bytes, at, n) => {
  const out = new Uint16Array(n);
  let last = 0;
  for (let i = 0; i < n; i++) out[i] = last = (last + bytes[at + i] + (bytes[at + n + i] << 8)) & 0xffff;
  return out;
};
const STEPS = { position: 16383, normal: 1023 };
const TYPES = { Float32Array, Uint8Array, Int8Array, Uint16Array, Int16Array, Uint32Array };

export function pack(data) {
  const header = {}, streams = [];
  const add = (bytes) => { streams.push(bytes); return bytes.length; };
  for (const [key, g] of Object.entries(data)) {
    const attrs = {};
    for (const [name, a] of Object.entries(g.attrs)) {
      const type = a.array.constructor.name, n = a.array.length, size = a.itemSize;
      if (type !== "Float32Array") { attrs[name] = { type, n, size, normalized: a.normalized, raw: add(new Uint8Array(a.array.buffer, a.array.byteOffset, a.array.byteLength).slice()) }; continue; }
      const parts = [];
      for (let c = 0; c < size; c++) {
        let min = Infinity, max = -Infinity;
        for (let i = c; i < n; i += size) { const v = a.array[i]; if (v < min) min = v; if (v > max) max = v; }
        if (!Number.isFinite(min) || !Number.isFinite(max)) throw new Error(`${key}.${name} holds a value that isn't a number`);
        const step = (max - min) / (STEPS[name] || 65535) || 1, q = new Uint16Array(n / size);
        for (let i = c, j = 0; i < n; i += size, j++) q[j] = Math.round((a.array[i] - min) / step);
        add(encode16(q)); parts.push([min, step]);
      }
      attrs[name] = { type, n, size, normalized: a.normalized, parts };
    }
    let index = null;
    if (g.index) {
      const lo = new Uint16Array(g.index.length), hi = new Uint16Array(g.index.length);
      let last = 0;
      for (let i = 0; i < g.index.length; i++) { const d = g.index[i] - last; last = g.index[i]; const z = d < 0 ? -d * 2 - 1 : d * 2; lo[i] = z & 0xffff; hi[i] = z >>> 16; }
      const wide = hi.some((v) => v);
      add(encode16(lo)); if (wide) add(encode16(hi));
      index = { type: g.index.constructor.name, n: g.index.length, wide };
    }
    header[key] = { attrs, index, groups: g.groups };
  }
  const head = new TextEncoder().encode(JSON.stringify(header));
  const out = new Uint8Array(4 + head.length + streams.reduce((n, s) => n + s.length, 0));
  new DataView(out.buffer).setUint32(0, head.length, true);
  out.set(head, 4);
  let at = 4 + head.length;
  for (const s of streams) { out.set(s, at); at += s.length; }
  return out;
}

export function unpack(bytes) {
  const size = new DataView(bytes.buffer, bytes.byteOffset).getUint32(0, true);
  const header = JSON.parse(new TextDecoder().decode(bytes.subarray(4, 4 + size)));
  let at = 4 + size;
  const take16 = (n) => { const v = decode16(bytes, at, n); at += n * 2; return v; };
  const data = {};
  for (const [key, g] of Object.entries(header)) {
    const attrs = {};
    for (const [name, a] of Object.entries(g.attrs)) {
      let array;
      if (a.parts) {
        array = new Float32Array(a.n);
        a.parts.forEach(([min, step], c) => { const q = take16(a.n / a.size); for (let j = 0, i = c; j < q.length; j++, i += a.size) array[i] = min + q[j] * step; });
      } else { array = new TYPES[a.type](bytes.slice(at, at + a.raw).buffer); at += a.raw; }
      attrs[name] = { array, itemSize: a.size, normalized: a.normalized };
    }
    let index = null;
    if (g.index) {
      const lo = take16(g.index.n), hi = g.index.wide ? take16(g.index.n) : null;
      index = new TYPES[g.index.type](g.index.n);
      let last = 0;
      for (let i = 0; i < index.length; i++) { const z = lo[i] + (hi ? hi[i] * 65536 : 0); last += z & 1 ? -(z + 1) / 2 : z / 2; index[i] = last; }
    }
    data[key] = { attrs, index, groups: g.groups };
  }
  return data;
}

export async function gunzip(bytes) {
  return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
}
