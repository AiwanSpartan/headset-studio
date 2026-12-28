// Signed-distance modelling: describe a product as a smooth blend of simple shapes (fillets, cut faces,
// grooves, recesses), then mesh it with surface nets. Gives the soft, continuous forms of injection-moulded
// electronics that primitive meshes can't.
import * as THREE from "three";

/* ------------------------------------------------------------------ primitives (all take x, y, z) */
export const sphere = (cx, cy, cz, r) => (x, y, z) => Math.hypot(x - cx, y - cy, z - cz) - r;
/** Ellipsoid (a good approximation of the true distance near the surface). */
export const ellipsoid = (cx, cy, cz, rx, ry, rz) => (x, y, z) => {
  const px = (x - cx) / rx, py = (y - cy) / ry, pz = (z - cz) / rz;
  const k0 = Math.hypot(px, py, pz);
  const k1 = Math.hypot(px / rx, py / ry, pz / rz);
  return k1 < 1e-9 ? -Math.min(rx, ry, rz) : (k0 * (k0 - 1)) / k1;
};
export const capsule = (ax, ay, az, bx, by, bz, r) => (x, y, z) => {
  const pax = x - ax, pay = y - ay, paz = z - az, bax = bx - ax, bay = by - ay, baz = bz - az;
  const h = Math.max(0, Math.min(1, (pax * bax + pay * bay + paz * baz) / (bax * bax + bay * bay + baz * baz)));
  return Math.hypot(pax - bax * h, pay - bay * h, paz - baz * h) - r;
};
/** Cylinder along X centred at (cx,cy,cz): radius r, half-length h, edges rounded by rr. */
export const roundCylX = (cx, cy, cz, r, h, rr) => (x, y, z) => {
  const dx = Math.hypot(y - cy, z - cz) - r + rr, dy = Math.abs(x - cx) - h + rr;
  return Math.min(Math.max(dx, dy), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) - rr;
};
export const roundBox = (cx, cy, cz, hx, hy, hz, r) => (x, y, z) => {
  const qx = Math.abs(x - cx) - hx + r, qy = Math.abs(y - cy) - hy + r, qz = Math.abs(z - cz) - hz + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - r;
};
/** 2D rounded rectangle in XZ. */
export function roundRect2(x, z, hw, hd, r) {
  const qx = Math.abs(x) - hw + r, qz = Math.abs(z) - hd + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0) - r;
}
/** A rounded-rectangle outline extruded between y0 and y1, every edge rounded by rr. */
export const roundSlab = (hw, hd, r, y0, y1, rr) => (x, y, z) => {
  const d2 = roundRect2(x, z, hw, hd, r);
  const cy = (y0 + y1) / 2, hh = (y1 - y0) / 2;
  const wx = d2 + rr, wy = Math.abs(y - cy) - hh + rr;
  return Math.min(Math.max(wx, wy), 0) + Math.hypot(Math.max(wx, 0), Math.max(wy, 0)) - rr;
};
/** Half-space: positive outside, along unit normal n, at distance d from the origin. */
export const plane = (nx, ny, nz, d) => (x, y, z) => x * nx + y * ny + z * nz - d;

/* ------------------------------------------------------------------ blends */
export const smin = (a, b, k) => {
  if (k <= 0) return Math.min(a, b);
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
};
export const smax = (a, b, k) => -smin(-a, -b, k);
/** Union of shapes with a fillet of size k. */
export const union = (k, ...fs) => (x, y, z) => fs.reduce((d, f, i) => (i === 0 ? f(x, y, z) : smin(d, f(x, y, z), k)), 0);
/** Cut b out of a with a rounded edge of size k. */
export const subtract = (a, b, k = 0) => (x, y, z) => smax(a(x, y, z), -b(x, y, z), k);
export const intersect = (a, b, k = 0) => (x, y, z) => smax(a(x, y, z), b(x, y, z), k);

/* ------------------------------------------------------------------ moulded floors */
/**
 * Height offsets for the floor of a tray, so it is never a dead-flat sheet: it rises to `crown` in the middle and dips by
 * `moat` along the walls. hw/hd: half-width and half-depth of the floor.
 */
export const relief = (hw, hd, { crown = 0.026, moat = 0.02, reach = 0.11 } = {}) => {
  const m = Math.min(hw, hd);
  return (x, z) => {
    const n = Math.min(1, Math.cbrt(Math.abs(x / hw) ** 3 + Math.abs(z / hd) ** 3)); // 0 in the middle, 1 at the walls
    return crown * (1 - n * n) - moat * Math.exp(-((((1 - n) * m) / reach) ** 2));
  };
};
/** A shape whose floor (or ceiling) follows a relief. */
export const moulded = (f, h) => (x, y, z) => f(x, y - h(x, z), z);
/** The inside of a lid with a softly domed ceiling: `drop` lower at the walls than in the middle. */
export const domedCeiling = (cavity, hw, hd, drop = 0.03) => (x, y, z) => cavity(x, y + drop * Math.min(1.2, (x / hw) ** 2 + (z / hd) ** 2), z);

/* ------------------------------------------------------------------ meshing */
/**
 * Sort triangles into material groups, cutting the ones that straddle a border along it, so the line between two
 * finishes is smooth rather than a saw edge of whole triangles. pos and nrm are plain arrays; the cuts add vertices to them.
 */
export function splitByClass(pos, nrm, tris, classify) {
  const at = (i) => classify(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2], nrm[i * 3], nrm[i * 3 + 1], nrm[i * 3 + 2]) || 0;
  const count = pos.length / 3;
  const cls = new Uint8Array(count);
  for (let i = 0; i < count; i++) cls[i] = at(i);
  const buckets = [], cuts = new Map();
  const put = (m, a, b, c) => (buckets[m] ||= []).push(a, b, c);
  const p = [0, 0, 0, 0, 0, 0];
  const lerpTo = (a, b, t) => {
    for (let k = 0; k < 3; k++) { p[k] = pos[a * 3 + k] + (pos[b * 3 + k] - pos[a * 3 + k]) * t; p[k + 3] = nrm[a * 3 + k] + (nrm[b * 3 + k] - nrm[a * 3 + k]) * t; }
  };
  // The vertex where the edge a-b crosses the border (shared by the two triangles on that edge).
  const cut = (a, b) => {
    if (a > b) [a, b] = [b, a];
    const key = a * count + b;
    let v = cuts.get(key);
    if (v != null) return v;
    let lo = 0, hi = 1;
    for (let i = 0; i < 9; i++) {
      const t = (lo + hi) / 2;
      lerpTo(a, b, t);
      if ((classify(p[0], p[1], p[2], p[3], p[4], p[5]) || 0) === cls[a]) lo = t; else hi = t;
    }
    lerpTo(a, b, (lo + hi) / 2);
    const l = Math.hypot(p[3], p[4], p[5]) || 1;
    v = pos.length / 3;
    pos.push(p[0], p[1], p[2]);
    nrm.push(p[3] / l, p[4] / l, p[5] / l);
    cuts.set(key, v);
    return v;
  };
  for (let t = 0; t < tris.length; t += 3) {
    let a = tris[t], b = tris[t + 1], c = tris[t + 2];
    if (cls[a] === cls[b] && cls[b] === cls[c]) { put(cls[a], a, b, c); continue; }
    if (cls[a] !== cls[b] && cls[b] !== cls[c] && cls[a] !== cls[c]) { put(cls[a], a, b, c); continue; } // three finishes meet: leave it whole
    // Turn the triangle so that a is the odd one out.
    if (cls[a] === cls[c]) [a, b, c] = [b, c, a]; else if (cls[a] === cls[b]) [a, b, c] = [c, a, b];
    const ab = cut(a, b), ac = cut(a, c);
    put(cls[a], a, ab, ac);
    put(cls[b], ab, b, c);
    put(cls[b], ab, c, ac);
  }
  return buckets;
}
const EDGES = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];

/**
 * Mesh the surface f = 0 inside [min, max] with cells of size `step` (surface nets), snap the vertices onto
 * the surface and give them smooth normals from the field's gradient.
 * classify(x, y, z, nx, ny, nz) → material index at a point (makes geometry groups, cut cleanly along their borders).
 */
export function sdfGeometry(f, min, max, step, { classify = null, mix = null, uvScale = 3 } = {}) {
  const nx = Math.ceil((max[0] - min[0]) / step) + 1;
  const ny = Math.ceil((max[1] - min[1]) / step) + 1;
  const nz = Math.ceil((max[2] - min[2]) / step) + 1;
  const field = new Float32Array(nx * ny * nz);
  const at = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) {
    const z = min[2] + k * step;
    for (let j = 0; j < ny; j++) {
      const y = min[1] + j * step;
      for (let i = 0; i < nx; i++) field[at(i, j, k)] = f(min[0] + i * step, y, z);
    }
  }

  // One vertex per cell that the surface crosses, at the mean of its edge crossings.
  const cell = new Int32Array((nx - 1) * (ny - 1) * (nz - 1)).fill(-1);
  const cat = (i, j, k) => i + (nx - 1) * (j + (ny - 1) * k);
  const pos = [];
  const v = new Float32Array(8);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let mask = 0;
    for (let c = 0; c < 8; c++) {
      v[c] = field[at(i + (c & 1), j + ((c >> 1) & 1), k + ((c >> 2) & 1))];
      if (v[c] < 0) mask |= 1 << c;
    }
    if (mask === 0 || mask === 255) continue;
    let sx = 0, sy = 0, sz = 0, n = 0;
    for (const [a, b] of EDGES) {
      if ((v[a] < 0) === (v[b] < 0)) continue;
      const t = v[a] / (v[a] - v[b]);
      sx += (a & 1) + ((b & 1) - (a & 1)) * t;
      sy += ((a >> 1) & 1) + (((b >> 1) & 1) - ((a >> 1) & 1)) * t;
      sz += ((a >> 2) & 1) + (((b >> 2) & 1) - ((a >> 2) & 1)) * t;
      n++;
    }
    cell[cat(i, j, k)] = pos.length / 3;
    pos.push(min[0] + (i + sx / n) * step, min[1] + (j + sy / n) * step, min[2] + (k + sz / n) * step);
  }

  // Snap onto the surface (two Newton steps) and take normals from the gradient.
  const e = step * 0.25;
  const grad = (x, y, z, out) => {
    out[0] = f(x + e, y, z) - f(x - e, y, z);
    out[1] = f(x, y + e, z) - f(x, y - e, z);
    out[2] = f(x, y, z + e) - f(x, y, z - e);
    const l = Math.hypot(out[0], out[1], out[2]) || 1;
    out[0] /= l; out[1] /= l; out[2] /= l;
  };
  const g = [0, 0, 0];
  const nrm = new Array(pos.length);
  for (let p = 0; p < pos.length; p += 3) {
    for (let it = 0; it < 2; it++) {
      const d = f(pos[p], pos[p + 1], pos[p + 2]);
      grad(pos[p], pos[p + 1], pos[p + 2], g);
      const s = Math.max(-step, Math.min(step, d));
      pos[p] -= g[0] * s; pos[p + 1] -= g[1] * s; pos[p + 2] -= g[2] * s;
    }
    grad(pos[p], pos[p + 1], pos[p + 2], g);
    nrm[p] = g[0]; nrm[p + 1] = g[1]; nrm[p + 2] = g[2];
  }

  // Quads across every grid edge the surface crosses, wound to face outward.
  const tris = [];
  const tri = (a, b, c) => {
    // Wind against the field gradient at the triangle's centre.
    const ax = pos[a * 3], ay = pos[a * 3 + 1], az = pos[a * 3 + 2];
    const ux = pos[b * 3] - ax, uy = pos[b * 3 + 1] - ay, uz = pos[b * 3 + 2] - az;
    const wx = pos[c * 3] - ax, wy = pos[c * 3 + 1] - ay, wz = pos[c * 3 + 2] - az;
    const cx = uy * wz - uz * wy, cy = uz * wx - ux * wz, cz = ux * wy - uy * wx;
    const mx = nrm[a * 3] + nrm[b * 3] + nrm[c * 3], my = nrm[a * 3 + 1] + nrm[b * 3 + 1] + nrm[c * 3 + 1], mz = nrm[a * 3 + 2] + nrm[b * 3 + 2] + nrm[c * 3 + 2];
    if (cx * mx + cy * my + cz * mz < 0) tris.push(a, c, b); else tris.push(a, b, c);
  };
  const quad = (c0, c1, c2, c3) => {
    if (c0 < 0 || c1 < 0 || c2 < 0 || c3 < 0) return;
    tri(c0, c1, c2);
    tri(c0, c2, c3);
  };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    if ((field[at(i, j, k)] < 0) === (field[at(i + 1, j, k)] < 0)) continue;
    quad(cell[cat(i, j - 1, k - 1)], cell[cat(i, j, k - 1)], cell[cat(i, j, k)], cell[cat(i, j - 1, k)]);
  }
  for (let k = 1; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    if ((field[at(i, j, k)] < 0) === (field[at(i, j + 1, k)] < 0)) continue;
    quad(cell[cat(i - 1, j, k - 1)], cell[cat(i, j, k - 1)], cell[cat(i, j, k)], cell[cat(i - 1, j, k)]);
  }
  for (let k = 0; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    if ((field[at(i, j, k)] < 0) === (field[at(i, j, k + 1)] < 0)) continue;
    quad(cell[cat(i - 1, j - 1, k)], cell[cat(i, j - 1, k)], cell[cat(i, j, k)], cell[cat(i - 1, j, k)]);
  }

  const buckets = classify ? splitByClass(pos, nrm, tris, classify) : null;

  // Box-projected UVs (for fine grain bump maps).
  const uv = new Float32Array((pos.length / 3) * 2);
  for (let p = 0, q = 0; p < pos.length; p += 3, q += 2) {
    const ax = Math.abs(nrm[p]), ay = Math.abs(nrm[p + 1]), az = Math.abs(nrm[p + 2]);
    if (ax >= ay && ax >= az) { uv[q] = pos[p + 2] * uvScale; uv[q + 1] = pos[p + 1] * uvScale; }
    else if (ay >= az) { uv[q] = pos[p] * uvScale; uv[q + 1] = pos[p + 2] * uvScale; }
    else { uv[q] = pos[p] * uvScale; uv[q + 1] = pos[p + 1] * uvScale; }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(nrm, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  // Optional per-vertex 0..1 blend between two finishes (smooth boundaries, unlike material groups).
  if (mix) {
    const m = new Float32Array(pos.length / 3);
    for (let p = 0; p < pos.length; p += 3) m[p / 3] = mix(pos[p], pos[p + 1], pos[p + 2], nrm[p], nrm[p + 1], nrm[p + 2]);
    geo.setAttribute("aMix", new THREE.Float32BufferAttribute(m, 1));
  }

  if (!buckets) { geo.setIndex(new THREE.BufferAttribute(Uint32Array.from(tris), 1)); return geo; }
  const total = buckets.reduce((n, l) => n + (l ? l.length : 0), 0);
  const index = new Uint32Array(total);
  let at0 = 0;
  buckets.forEach((list, m) => {
    if (!list || !list.length) return;
    geo.addGroup(at0, list.length, m);
    index.set(list, at0);
    at0 += list.length;
  });
  geo.setIndex(new THREE.BufferAttribute(index, 1));
  return geo;
}

/** March from `from` along unit `dir` to the surface of f (for placing parts flush on it). */
export function surfacePoint(f, from, dir, maxDist = 1) {
  const p = from.clone();
  let t = 0;
  for (let i = 0; i < 200 && t < maxDist; i++) {
    const d = f(p.x, p.y, p.z);
    if (d > -1e-4 && d < 1e-4) break;
    // Inside: step outward; outside: step back.
    const s = Math.max(Math.abs(d) * 0.7, 1e-4) * Math.sign(-d);
    p.addScaledVector(dir, s);
    t += Math.abs(s);
  }
  return p;
}
