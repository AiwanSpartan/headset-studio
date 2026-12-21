// Procedural Samsung Galaxy Buds3 and Buds3 Pro (2024) with their cases, shaped from product photos:
//   buds3     Galaxy Buds3 (open fit, no tip): a plump glossy-silver egg of a head on a flat "blade" stem, an oval
//             speaker vent on the ear side, a round mic hole on the front, a chamfered stem foot with a coloured
//             L/R tab.
//   buds3pro  Galaxy Buds3 Pro (in-ear): a conical silver head that flares out of the stem's outer face, an oval
//             nozzle with a dark silicone tip, a dark rectangular vent where cone meets stem, a blade stem with a
//             glossy-black panel and the glowing "Blade Light" strip down its front edge, a chamfered foot.
// Both: a silver pebble case with a black tray holding the buds upright by their stems and a CLEAR lid on a back
// hinge.
//   buds4pro / buds4 (2026): the same two heads (in-ear cone, open-fit egg) on a FLAT blade stem, about half as
//             thick as it is wide, with a round end, a brushed-metal outer face and a shallow pinch divot, and no
//             light strip. The case is a low square (about 51 x 51 x 28 mm) with a clear lid, buds lying flat.
//             Proportions from published hands-on descriptions, not checked against photos.
// Local frame of the right bud: +X = towards the ear tip, -X = the flat outer face, +Y up, +Z = front
// (the stem's light strip and touch area face +Z). No logos. Same API as sony-buds.js.
import * as THREE from "three";
import { grainTexture } from "./textures.js";
import { ovalDisc, touchPanelMaterial } from "./headphones.js";
import { cached } from "./geo-cache.js";
import { sdfGeometry, surfacePoint, capsule, roundBox, roundSlab, roundRect2, smin, smax } from "./sdf.js";

const GRAIN = grainTexture(512, 0.7);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

function canvasTex(size, draw) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  draw(c.getContext("2d"), size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
// Perforated grille: holes in a hex pattern on a base colour.
const grilleTex = (base, hole, step = 9) => canvasTex(128, (x, s) => {
  x.fillStyle = base; x.fillRect(0, 0, s, s);
  x.fillStyle = hole;
  for (let row = 0, y = step / 2; y < s; y += step * 0.87, row++) {
    for (let cx = (row % 2 ? step / 2 : 0) + step / 2; cx < s; cx += step) {
      x.beginPath(); x.arc(cx, y, step * 0.28, 0, Math.PI * 2); x.fill();
    }
  }
});

const VARIANTS = {
  buds3pro: { pro: true, hasTip: true, glass: { roughness: 0.03, transmission: 1, tint: 0xe4e9ee, attDist: 0.55 }, tab: [0x2c5cff, 0xff7a2e] },
  buds3: { pro: false, hasTip: false, glass: { roughness: 0.16, transmission: 1, tint: 0xd5dae0, attDist: 0.4 }, tab: [0x2c5cff, 0xff7a2e] },
  buds4pro: { pro: true, hasTip: true, blade: true },
  buds4: { pro: false, hasTip: false, blade: true },
};

/** One material with two finishes blended per vertex by the geometry's aMix attribute (silver to glossy black). */
function twoTone(base, alt) {
  const m = base.clone();
  const c2 = new THREE.Color(alt.color);
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uColor2 = { value: c2 };
    sh.uniforms.uRough2 = { value: alt.roughness };
    sh.uniforms.uMetal2 = { value: alt.metalness ?? 0 };
    sh.uniforms.uCoat2 = { value: alt.clearcoat ?? 0 };
    sh.vertexShader = "attribute float aMix;\nvarying float vMix;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvMix = aMix;");
    sh.fragmentShader = "uniform vec3 uColor2;\nuniform float uRough2;\nuniform float uMetal2;\nuniform float uCoat2;\nvarying float vMix;\n" + sh.fragmentShader
      .replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, uColor2, vMix);")
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, uRough2, vMix);")
      .replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\nmetalnessFactor = mix(metalnessFactor, uMetal2, vMix);")
      .replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat = mix(material.clearcoat, uCoat2, vMix);\n#endif");
  };
  m.customProgramCacheKey = () => "twoTone-gb3";
  return m;
}

function materials(v) {
  const V = VARIANTS[v];
  const silver = new THREE.MeshPhysicalMaterial({ color: 0xb4b9c1, metalness: 1, roughness: 0.3, clearcoat: 0.35, clearcoatRoughness: 0.18, envMapIntensity: 1.0 });
  const M = {
    // The bud shell: polished silver, with a glossy-black panel on the stem's front.
    bud: V.pro ? twoTone(silver, { color: 0x0b0c0f, roughness: 0.1, metalness: 0.2, clearcoat: 1 }) : silver,
    // The case: silver metal, blending per vertex into the black tray plastic inside.
    case: twoTone(new THREE.MeshPhysicalMaterial({ color: 0xaeb3bb, metalness: 1, roughness: 0.34, clearcoat: 0.3, clearcoatRoughness: 0.24, envMapIntensity: 1.0 }), { color: 0x070708, roughness: 0.7, metalness: 0, clearcoat: 0.0 }),
    metal: new THREE.MeshPhysicalMaterial({ color: 0xaeb3bb, metalness: 1, roughness: 0.34, clearcoat: 0.3, clearcoatRoughness: 0.24, envMapIntensity: 1.0 }),
    // The case's one-piece, injection-moulded inner carrier is a warm silver-grey rather than black.
    insert: new THREE.MeshPhysicalMaterial({ color: 0x8d939b, metalness: 0.28, roughness: 0.48, clearcoat: 0.18, clearcoatRoughness: 0.32 }),
    // The lid: clear plastic. Transmission shows the buds through it; low specular keeps it from blooming.
    glass: new THREE.MeshPhysicalMaterial({
      // Smoked transparent polycarbonate: enough transmission to read the tray and buds, but deliberately
      // restrained specular/environment response so the large lid does not turn into a bloom-white card.
      color: 0x9ca8b6, metalness: 0, roughness: 0.28, transparent: true, opacity: 0.26,
      transmission: 0.46, ior: 1.45, thickness: 0.035, attenuationColor: new THREE.Color(0x667386), attenuationDistance: 1.2,
      specularIntensity: 0.16, envMapIntensity: 0.1, clearcoat: 0, depthWrite: false, side: THREE.FrontSide,
    }),
    dark: new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.9 }),
    silicone: new THREE.MeshPhysicalMaterial({ side: THREE.DoubleSide, color: 0x25262a, roughness: 0.5, sheen: 0.5, sheenColor: new THREE.Color(0x6b7080), sheenRoughness: 0.5 }),
    grille: new THREE.MeshStandardMaterial({ map: grilleTex("#2a2c30", "#050506", 7), roughness: 0.75, metalness: 0.2 }),
    copper: new THREE.MeshPhysicalMaterial({ color: 0xc89478, metalness: 0.9, roughness: 0.32 }),
    driver: new THREE.MeshPhysicalMaterial({ color: 0x9aa0ab, roughness: 0.35, metalness: 0.6, clearcoat: 0.6, iridescence: 0.3 }),
    magnet: new THREE.MeshStandardMaterial({ color: 0x55585f, roughness: 0.3, metalness: 1 }),
  };
  if (V.blade) {
    // The white colourway: glossy plastic shells and case, with the metal only on the stem's face.
    const white = new THREE.MeshPhysicalMaterial({ color: 0xaeb0b6, metalness: 0.08, roughness: 0.42, clearcoat: 0.25, clearcoatRoughness: 0.35, envMapIntensity: 0.6 });
    Object.assign(M, {
      bud: white, metal: white.clone(),
      insert: new THREE.MeshPhysicalMaterial({ color: 0x8f9299, metalness: 0.1, roughness: 0.6, envMapIntensity: 0.6 }),
      blade: new THREE.MeshPhysicalMaterial({ color: 0x9ba1aa, metalness: 1, roughness: 0.42, envMapIntensity: 0.9 }),
      divot: new THREE.MeshPhysicalMaterial({ color: 0x686d75, metalness: 1, roughness: 0.55 }),
    });
  }
  return M;
}

/* ------------------------------------------------------------------ meshing (sparse copy of sdf.js sdfGeometry) */

const EDGES = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];

/**
 * Mesh the surface f = 0 inside [min, max] with cells of size `step` (surface nets), snap the vertices onto
 * the surface and give them smooth normals from the field's gradient.
 * classify(cx, cy, cz, nx, ny, nz) → material index per triangle (makes geometry groups).
 */
function sparseSdfGeometry(f, min, max, step, { classify = null, mix = null, uvScale = 3 } = {}) {
  const nx = Math.ceil((max[0] - min[0]) / step) + 1;
  const ny = Math.ceil((max[1] - min[1]) / step) + 1;
  const nz = Math.ceil((max[2] - min[2]) / step) + 1;
  const field = new Float32Array(nx * ny * nz);
  const at = (i, j, k) => i + nx * (j + ny * k);
  // Sparse sampling: evaluate coarse block corners first and fill blocks that lie well clear of the surface
  // with their sign, evaluating the field only in the thin shell around the surface (about 10x fewer calls).
  const B = 4, cnx = Math.ceil((nx - 1) / B) + 1, cny = Math.ceil((ny - 1) / B) + 1, cnz = Math.ceil((nz - 1) / B) + 1;
  const coarse = new Float32Array(cnx * cny * cnz);
  for (let k = 0; k < cnz; k++) for (let j = 0; j < cny; j++) for (let i = 0; i < cnx; i++) {
    coarse[i + cnx * (j + cny * k)] = f(min[0] + Math.min(i * B, nx - 1) * step, min[1] + Math.min(j * B, ny - 1) * step, min[2] + Math.min(k * B, nz - 1) * step);
  }
  const reach = B * step * 1.8; // farther than any point of a block from its corners (a margin over sqrt(3))
  const done = new Uint8Array(nx * ny * nz);
  for (let bk = 0; bk < cnz - 1; bk++) for (let bj = 0; bj < cny - 1; bj++) for (let bi = 0; bi < cnx - 1; bi++) {
    let lo = Infinity, hi = -Infinity;
    for (let c = 0; c < 8; c++) {
      const v = coarse[(bi + (c & 1)) + cnx * ((bj + ((c >> 1) & 1)) + cny * (bk + ((c >> 2) & 1)))];
      if (v < lo) lo = v; if (v > hi) hi = v;
    }
    const i1 = Math.min((bi + 1) * B, nx - 1), j1 = Math.min((bj + 1) * B, ny - 1), k1 = Math.min((bk + 1) * B, nz - 1);
    const far = (lo > reach) || (hi < -reach);
    for (let k = bk * B; k <= k1; k++) {
      const z = min[2] + k * step;
      for (let j = bj * B; j <= j1; j++) {
        const y = min[1] + j * step;
        for (let i = bi * B; i <= i1; i++) {
          const id = at(i, j, k);
          if (done[id]) continue;
          field[id] = far ? (lo > 0 ? reach : -reach) : f(min[0] + i * step, y, z);
          done[id] = 1;
        }
      }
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
  const nrm = new Float32Array(pos.length);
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

  if (!classify) { geo.setIndex(new THREE.BufferAttribute(Uint32Array.from(tris), 1)); return geo; }
  // Sort triangles into material groups.
  const buckets = [];
  for (let t = 0; t < tris.length; t += 3) {
    const a = tris[t] * 3, b = tris[t + 1] * 3, c = tris[t + 2] * 3;
    const m = classify(
      (pos[a] + pos[b] + pos[c]) / 3, (pos[a + 1] + pos[b + 1] + pos[c + 1]) / 3, (pos[a + 2] + pos[b + 2] + pos[c + 2]) / 3,
      (nrm[a] + nrm[b] + nrm[c]) / 3, (nrm[a + 1] + nrm[b + 1] + nrm[c + 1]) / 3, (nrm[a + 2] + nrm[b + 2] + nrm[c + 2]) / 3) || 0;
    (buckets[m] ||= []).push(tris[t], tris[t + 1], tris[t + 2]);
  }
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


/* ------------------------------------------------------------------ shape helpers */

/** Exact-ish distance to a cone with spherical ends (centre a radius r1, centre b radius r2). */
function roundCone(a, b, r1, r2) {
  const bax = b.x - a.x, bay = b.y - a.y, baz = b.z - a.z;
  const l2 = bax * bax + bay * bay + baz * baz, rr = r1 - r2, a2 = l2 - rr * rr, il2 = 1 / l2;
  return (x, y, z) => {
    const pax = x - a.x, pay = y - a.y, paz = z - a.z;
    const yy = pax * bax + pay * bay + paz * baz, zz = yy - l2;
    const qx = pax * l2 - bax * yy, qy = pay * l2 - bay * yy, qz = paz * l2 - baz * yy;
    const x2 = qx * qx + qy * qy + qz * qz, y2 = yy * yy * l2, z2 = zz * zz * l2;
    const k = Math.sign(rr) * rr * rr * x2;
    if (Math.sign(zz) * a2 * z2 > k) return Math.sqrt(x2 + z2) * il2 - r2;
    if (Math.sign(yy) * a2 * y2 < k) return Math.sqrt(x2 + y2) * il2 - r1;
    return (Math.sqrt(x2 * a2 * il2) + yy * rr) * il2 - r1;
  };
}
/** A rounded box in a local frame (c, axes u v n), for pockets lying on a curved surface. */
function frameBox(c, u, v, n, hu, hv, hn, r) {
  return (x, y, z) => {
    const dx = x - c.x, dy = y - c.y, dz = z - c.z;
    const qx = Math.abs(dx * u.x + dy * u.y + dz * u.z) - hu + r;
    const qy = Math.abs(dx * v.x + dy * v.y + dz * v.z) - hv + r;
    const qz = Math.abs(dx * n.x + dy * n.y + dz * n.z) - hn + r;
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - r;
  };
}
/** An oval pocket (radii ru, rv in the plane of u v) of half-depth hn along n. */
function frameOval(c, u, v, n, ru, rv, hn, r = 0.004) {
  return (x, y, z) => {
    const dx = x - c.x, dy = y - c.y, dz = z - c.z;
    const pu = (dx * u.x + dy * u.y + dz * u.z) / ru, pv = (dx * v.x + dy * v.y + dz * v.z) / rv;
    const pn = Math.abs(dx * n.x + dy * n.y + dz * n.z);
    const rad = (Math.hypot(pu, pv) - 1) * Math.min(ru, rv);
    const a = rad + r, b = pn - hn + r;
    return Math.min(Math.max(a, b), 0) + Math.hypot(Math.max(a, 0), Math.max(b, 0)) - r;
  };
}
function gradient(f, p, e = 0.002) {
  return V3(f(p.x + e, p.y, p.z) - f(p.x - e, p.y, p.z), f(p.x, p.y + e, p.z) - f(p.x, p.y - e, p.z), f(p.x, p.y, p.z + e) - f(p.x, p.y, p.z - e)).normalize();
}
/** A point on the surface of f along `dir` from `from`, with its outward normal and in-plane axes. */
function onSurface(f, from, dir, hint = V3(1, 0, 0)) {
  const p = surfacePoint(f, from, dir.clone().normalize(), 1);
  const n = gradient(f, p);
  const u = hint.clone().addScaledVector(n, -hint.dot(n)).normalize();
  const v = new THREE.Vector3().crossVectors(n, u).normalize();
  return { p, n, u, v };
}
const basisQuat = (u, v, n) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(u, v, n));

/* ------------------------------------------------------------------ the buds */

const STEP_BUD = 0.0052;

// Stem dimensions: half-thickness (x), half-depth (z), top and foot (y).
const STEM = {
  buds3pro: { tx: 0.095, tz: 0.1, top: 0.06, bot: -0.54 },
  buds3: { tx: 0.088, tz: 0.094, top: 0.06, bot: -0.5 },
  buds4pro: { tx: 0.056, tz: 0.11, top: 0.06, bot: -0.52 },
  buds4: { tx: 0.054, tz: 0.106, top: 0.06, bot: -0.5 },
};

function stemShape(v) {
  const { tx, tz, top, bot } = STEM[v];
  if (VARIANTS[v].blade) {
    const plate = roundBox(0, (top + bot) / 2, 0, tx, (top - bot) / 2, tz, 0.04);
    // A flat paddle whose foot is a half circle.
    return (x, y, z) => smax(plate(x, y, z), Math.hypot(z, Math.max(0, bot + tz - y)) - tz, 0.02);
  }
  const body = roundBox(0, (top + bot) / 2, 0, tx, (top - bot) / 2, tz, 0.022);
  const ch = 0.034, s2 = Math.SQRT1_2;
  const fx = Math.hypot(0.11, 0.065), fz = Math.hypot(0.07, 0.06);
  const nx = [0.11 / fx, -0.065 / fx], nzf = [0.07 / fz, -0.06 / fz];
  const oSide = nx[0] * tx + nx[1] * (bot + 0.11), oZ = nzf[0] * tz + nzf[1] * (bot + 0.07);
  return (x, y, z) => {
    let d = body(x, y, z);
    const ax = Math.abs(x), az = Math.abs(z);
    // The four long edges are chamfered.
    d = smax(d, (ax + az) * s2 - (tx + tz - ch) * s2, 0.01);
    // The foot: a pointed, faceted end (V in X, shallower in Z).
    d = smax(d, nx[0] * ax + nx[1] * y - oSide, 0.007);
    d = smax(d, nzf[0] * az + nzf[1] * y - oZ, 0.007);
    return d;
  };
}

function proShape(v = "buds3pro") {
  const { tx, tz, top, bot } = STEM[v];
  const stem = stemShape(v);
  const blade = VARIANTS[v].blade;
  // Head: a cone that flares out of the stem's outer face and narrows toward the ear.
  const A = V3(0, 0.05, 0), B = V3(0.2, 0.034, 0.01);
  const cone = roundCone(A, B, blade ? 0.175 : 0.2, blade ? 0.086 : 0.092);
  const noz = capsule(0.2, 0.034, 0.01, 0.28, 0.028, 0.013, 0.066);
  const head0 = (x, y, z) => smax(smin(cone(x, y, z), noz(x, y, z), 0.03), -x - tx, 0.012);
  const base = (x, y, z) => smin(stem(x, y, z), head0(x, y, z), 0.011);

  // The vent on the cone's upper front, where it meets the stem.
  const V0 = onSurface(base, V3(0.03, 0.05, 0.0), V3(0.2, 0.78, 0.6), V3(1, 0, 0));
  const vent = frameBox(V0.p, V0.u, V0.v, V0.n, 0.034, 0.024, 0.011, 0.008);
  // The light slot down the stem's front, a little left of centre.
  const sx = -0.023, sy0 = -0.46, sy1 = -0.01;
  const slot = capsule(sx, sy0, tz, sx, sy1, tz, 0.0125);
  // A small mic pocket on the foot's front facet.
  const f = (x, y, z) => {
    let d = smax(base(x, y, z), -vent(x, y, z), 0.004);
    if (!blade) d = smax(d, -slot(x, y, z), 0.003);
    return d;
  };
  const mix = (x, y, z, nx, ny, nz) => sstep(0.8, 0.95, nz) * sstep(-0.01, -0.003, x) * (1 - sstep(0.044, 0.056, x)) * (1 - sstep(0.0, 0.03, y)) * sstep(bot + 0.04, bot + 0.07, y);
  return { f, base, mix, V0, sx, sy0, sy1, tx, tz, top, bot, tipAt: V3(0.255, 0.03, 0.012) };
}

function budsShape(v = "buds3") {
  const { tx, tz, top, bot } = STEM[v];
  const stem = stemShape(v);
  // Head: a plump egg, wider at the stem and narrowing toward the ear.
  const egg = roundCone(V3(0.035, 0.07, 0), V3(0.15, 0.1, 0.004), 0.2, 0.158);
  const head0 = (x, y, z) => smax(egg(x, y, z), -x - tx, 0.014);
  const base = (x, y, z) => smin(stem(x, y, z), head0(x, y, z), 0.011);
  // Oval speaker vent on the ear side; round mic hole on the front.
  const Vt = onSurface(base, V3(0.07, 0.05, 0.0), V3(1, -0.12, 0.2), V3(0, 1, 0));
  const vent = frameOval(Vt.p, Vt.u, Vt.v, Vt.n, 0.115, 0.082, 0.014);
  const M0 = onSurface(base, V3(0.0, 0.1, 0.0), V3(-0.42, 0.5, 0.75), V3(0, 1, 0));
  const mic = frameOval(M0.p, M0.u, M0.v, M0.n, 0.022, 0.022, 0.012, 0.003);
  const f = (x, y, z) => smax(smax(base(x, y, z), -vent(x, y, z), 0.005), -mic(x, y, z), 0.003);
  return { f, base, Vt, M0, tx, tz, top, bot };
}

/** Ear tip pointing along +X: a mushroom dome of dark silicone with its mouth open toward the ear. */
function earTip(M, reg) {
  const g = new THREE.Group();
  const prof = [new THREE.Vector2(0.03, 0)];
  const L = 0.17;
  for (let i = 0; i <= 26; i++) {
    const t = i / 26;
    prof.push(new THREE.Vector2(0.056 + 0.068 * Math.sin(Math.min(1, t * 1.05) * Math.PI * 0.56) * (0.65 + 0.35 * Math.min(1, t * 4)), t * L));
  }
  // The lip curling inward to the mouth.
  for (let i = 1; i <= 8; i++) {
    const a = (i / 8) * Math.PI * 0.5;
    prof.push(new THREE.Vector2(0.118 - 0.032 * Math.sin(a) - 0.026 * (i / 8), L + 0.012 * Math.sin(a) - 0.004));
  }
  const tip = reg(new THREE.Mesh(new THREE.LatheGeometry(prof, 56).rotateZ(-Math.PI / 2), M.silicone), "tips");
  tip.scale.set(1, 1, 0.9); // slightly oval, like the real tips
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(0.056, 28).rotateY(Math.PI / 2), M.grille);
  mesh.position.x = L - 0.01;
  g.add(tip, mesh);
  return g;
}

function driverGroup(M, reg) {
  const g = new THREE.Group();
  const cone = [];
  for (let i = 0; i <= 16; i++) cone.push(new THREE.Vector2(0.012 + (i / 16) * 0.095, -0.018 * Math.pow(1 - i / 16, 1.5)));
  g.add(reg(new THREE.Mesh(new THREE.LatheGeometry(cone, 48).rotateZ(Math.PI / 2), M.driver), "driver"));
  const mag = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.034, 32).rotateZ(Math.PI / 2), M.magnet), "driver");
  mag.position.x = 0.03;
  g.add(mag);
  g.rotation.y = Math.PI; // the cone faces the ear (+X)
  g.visible = false;
  return g;
}

function buildBud(v, side, M, reg) {
  const V = VARIANTS[v];
  const S = V.pro ? proShape(v) : budsShape(v);
  const { tx, tz, bot } = S;
  const geo = cached(`gb3-${v}-bud`, () => sdfGeometry(S.f, [-0.17, bot - 0.04, -0.25], [0.34, 0.31, 0.25], STEP_BUD, V.pro && !V.blade ? { mix: S.mix } : {}));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.bud), "mics");
  g.add(head);

  const micMat = new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.9, emissive: new THREE.Color(0) });
  micMat.map = M.grille.map;
  const micMeshes = [];
  const addMic = (mesh) => { mesh.userData.part = "mics"; g.add(mesh); micMeshes.push(mesh); return mesh; };

  if (V.blade) {
    // The brushed-metal outer face with its pinch divot, and a mic pinhole at the foot.
    const { top } = STEM[v], hz = tz - 0.014, y0 = bot + 0.016 + hz, y1 = top - 0.05;
    const outline = new THREE.Shape();
    outline.moveTo(hz, y0);
    outline.lineTo(hz, y1 - 0.03);
    outline.quadraticCurveTo(hz, y1, hz - 0.03, y1);
    outline.lineTo(-hz + 0.03, y1);
    outline.quadraticCurveTo(-hz, y1, -hz, y1 - 0.03);
    outline.lineTo(-hz, y0);
    outline.absarc(0, y0, hz, Math.PI, Math.PI * 2, false);
    const plateGeo = new THREE.ExtrudeGeometry(outline, { depth: 0.002, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 3, curveSegments: 24 }).rotateY(-Math.PI / 2);
    const plate = reg(new THREE.Mesh(plateGeo, M.blade), "mics");
    plate.position.x = -tx;
    const divot = new THREE.Mesh(new THREE.CircleGeometry(1, 40).rotateY(-Math.PI / 2), M.divot);
    divot.scale.set(1, 0.082, 0.03);
    divot.position.set(-tx - 0.0056, -0.22, 0);
    g.add(plate, divot);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.01, 14).rotateX(Math.PI / 2), micMat);
    hole.position.set(0, surfacePoint(S.f, V3(0, bot + 0.1, 0), V3(0, -1, 0), 0.3).y - 0.001, 0);
    addMic(hole);
  }

  // The foot's faceted end: a coloured L/R tab and two mic pinholes on the front facet.
  if (!V.blade) {
  const facetN = V3(0, -0.65, 0.76).normalize();
  const facetC = V3(0, bot + 0.036, tz - 0.012);
  const facetF = surfacePoint(S.f, facetC.clone().addScaledVector(facetN, -0.04), facetN, 0.2);
  const facetQ = basisQuat(V3(1, 0, 0), new THREE.Vector3().crossVectors(facetN, V3(1, 0, 0)).normalize(), facetN);
  const tab = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.026, 0.006), new THREE.MeshStandardMaterial({ color: VARIANTS[v].tab[side === "R" ? 1 : 0], roughness: 0.45 }));
  tab.quaternion.copy(facetQ);
  tab.position.copy(facetF).addScaledVector(facetN, 0.0005);
  g.add(tab);
  for (const dx of [-0.052, 0.052]) {
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.0075, 12), micMat);
    hole.quaternion.copy(facetQ);
    hole.position.copy(facetF).add(V3(dx * 0.5, 0.012, 0.004)).addScaledVector(facetN, 0.0008);
    addMic(hole);
  }
  }

  let strip = null;
  let tipGroup;
  if (V.pro) {
    // Vent on the cone (dark grille in its pocket).
    const vent = new THREE.Mesh(new THREE.PlaneGeometry(0.056, 0.04), micMat);
    vent.quaternion.copy(basisQuat(S.V0.u, S.V0.v, S.V0.n));
    vent.position.copy(S.V0.p).addScaledVector(S.V0.n, -0.0075);
    addMic(vent);
    // The Blade Light: a glowing strip in the slot (Buds3 Pro only).
    if (!V.blade) {
      const len = S.sy1 - S.sy0;
      strip = new THREE.Mesh(new THREE.CapsuleGeometry(0.0085, len - 0.017, 4, 10), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }));
      strip.scale.z = 0.5;
      strip.position.set(S.sx, (S.sy0 + S.sy1) / 2, tz - 0.0065);
      g.add(strip);
    }
    tipGroup = new THREE.Group();
    const tipMesh = earTip(M, reg);
    tipGroup.add(tipMesh);
    tipGroup.position.copy(S.tipAt);
  } else {
    // The oval speaker mesh in its pocket, and the round mic hole.
    tipGroup = new THREE.Group();
    const grille = reg(new THREE.Mesh(new THREE.CircleGeometry(1, 40), M.grille.clone()), "tips");
    grille.scale.set(0.098, 0.067, 1);
    grille.quaternion.copy(basisQuat(S.Vt.u, S.Vt.v, S.Vt.n));
    grille.position.copy(S.Vt.p).addScaledVector(S.Vt.n, -0.0125);
    tipGroup.add(grille);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.02, 20), micMat);
    hole.quaternion.copy(basisQuat(S.M0.u, S.M0.v, S.M0.n));
    hole.position.copy(S.M0.p).addScaledVector(S.M0.n, -0.0105);
    addMic(hole);
  }
  g.add(tipGroup);

  // Touch area: the stem's front face, below the head.
  const touch = new THREE.Mesh(ovalDisc(tx * 0.62, 0.2, 4, () => 0, { rings: 10, seg: 64 }), touchPanelMaterial([4, 22]));
  touch.position.set(0, -0.22, tz + 0.0015);
  touch.userData.part = "touch";
  touch.userData.side = side === "R" ? 1 : 0;
  touch.renderOrder = 2;
  g.add(touch);

  const drv = driverGroup(M, reg);
  drv.position.set(0.12, 0.03, 0.01);
  g.add(drv);
  return { group: g, head, tipGroup, driverGroup: drv, touch, micMat, strip, tipBase: tipGroup.position.x, drvBase: drv.position.x };
}

/* ------------------------------------------------------------------ the case */

const CASES = {
  buds3pro: { hw: 0.72, hd: 0.6, r: 0.34, rr: 0.26, H: 1.14, LH: 0.58, bx: 0.165 },
  buds3: { hw: 0.72, hd: 0.58, r: 0.32, rr: 0.26, H: 1.1, LH: 0.54, bx: 0.17 },
  buds4pro: { hw: 0.63, hd: 0.62, r: 0.25, rr: 0.16, H: 0.7, LH: 0.26 },
  buds4: { hw: 0.63, hd: 0.62, r: 0.25, rr: 0.16, H: 0.7, LH: 0.26 },
};
const STEP_CASE = 0.0085;
const T = 0.036;

function caseShapes(v) {
  const C = CASES[v];
  const { hw, hd, r, rr, H, LH } = C;
  const HB = H - LH, g = 0.005;
  const slab = roundSlab(hw, hd, r, 0, H, rr);
  // The pebble: a touch narrower toward the bottom.
  const outer = (x, y, z) => { const s = 1 - 0.03 * Math.max(0, Math.min(1, (HB - y) / HB)); return slab(x / s, y, z / s) * s; };
  const cavity = roundSlab(hw - T, hd - T, r - T, HB - 0.2, H - T - 0.01, Math.max(0.03, rr - T));
  const base = (x, y, z) => {
    let d = smax(outer(x, y, z), y - (HB - g), 0.008);
    return d;
  };
  // Lid is a genuinely hollow clear shell. The thin lower silver material group becomes its frame;
  // do not union an opaque top plate here, as that reads as a white solid panel under bloom.
  const lid = (x, y, z) => smax(smax(outer(x, y, z), HB + g - y, 0.008), -cavity(x, y, z), 0.01);
  return { C, HB, outer, base, lid };
}

/** One-piece tray insert: two rounded head wells flowing into diagonal blade channels. */
function trayShape(S) {
  const { hw, hd, r } = S.C;
  const y0 = S.HB - 0.04, y1 = S.HB + 0.075;
  const shell = roundSlab(hw - T - 0.024, hd - T - 0.024, r - T - 0.024, y0, y1, 0.075);
  const cavities = [-1, 1].map((side) => {
    const hx = side * 0.245;
    // broad oval head seat at the rear, then a slimmer blade channel which angles toward the front/outside.
    const head = roundBox(hx, y1 + 0.002, 0.15, 0.19, 0.075, 0.19, 0.075);
    const stem = capsule(hx, y1 + 0.003, 0.04, side * 0.46, y1 + 0.003, -0.28, 0.088);
    return (x, y, z) => smin(head(x, y, z), stem(x, y, z), 0.045);
  });
  const f = (x, y, z) => smax(shell(x, y, z), -Math.min(cavities[0](x, y, z), cavities[1](x, y, z)), 0.018);
  return { f, y1 };
}

/** Buds4 tray: two shallow sockets the buds lie flat in, head at the back and stem running forward. */
function flatTrayShape(S) {
  const { hw, hd, r } = S.C;
  const y0 = S.HB - 0.04, y1 = S.HB + 0.03;
  const shell = roundSlab(hw - T - 0.024, hd - T - 0.024, r - T - 0.024, y0, y1, 0.03);
  const cavities = [-1, 1].map((side) => {
    const head = roundBox(side * 0.27, y1 + 0.004, -0.25, 0.2, 0.06, 0.21, 0.058);
    const stem = capsule(side * 0.26, y1 + 0.004, -0.14, side * 0.26, y1 + 0.004, 0.3, 0.115);
    return (x, y, z) => smin(head(x, y, z), smax(stem(x, y, z), y1 - 0.055 - y, 0.02), 0.04);
  });
  const f = (x, y, z) => smax(shell(x, y, z), -Math.min(cavities[0](x, y, z), cavities[1](x, y, z)), 0.016);
  return { f, y1 };
}

function buildCase(v, M, reg) {
  const S = caseShapes(v);
  const { hw, hd, H, r } = S.C;
  const HB = S.HB;
  const pad = 0.03;
  const baseGeo = cached(`gb3-${v}-case`, () => sdfGeometry(S.base, [-hw - pad, -pad, -hd - pad], [hw + pad, HB + 0.12, hd + pad], STEP_CASE));
  const flat = VARIANTS[v].blade;
  const tray = flat ? flatTrayShape(S) : trayShape(S);
  const trayGeo = cached(`gb3-${v}-tray`, () => sdfGeometry(tray.f, [-hw, HB - 0.04, -hd], [hw, tray.y1 + 0.03, hd], STEP_CASE));
  const band = HB + (flat ? 0.045 : 0.07);
  const lidGeo = cached(`gb3-${v}-lid`, () => sdfGeometry(S.lid, [-hw - pad, HB - 0.02, -hd - pad], [hw + pad, H + 0.08, hd + pad], STEP_CASE, {
    // Only the narrow lower band is metal. The clear lid's interior must remain transparent too.
    classify: (x, y, z) => (y < band ? 1 : 0),
  }).translate(0, -HB, hd));
  const caseGroup = new THREE.Group();
  caseGroup.position.y = -1.0;
  const base = reg(new THREE.Mesh(baseGeo, M.metal), "case");
  const insert = reg(new THREE.Mesh(trayGeo, M.insert), "case");
  const lid = reg(new THREE.Mesh(lidGeo, [M.glass, M.metal]), "case");
  caseGroup.add(base, insert);
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, HB, -hd);
  lidPivot.add(lid);
  lidPivot.rotation.x = -1.9; // starts open, as the live model does
  caseGroup.add(lidPivot);

  // Charging pins at the foot of each stem pocket.
  for (const s of [-1, 1]) for (const dz of [-0.02, 0.02]) {
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.01, 12), M.copper);
    pin.position.set(flat ? s * 0.26 : s * 0.43, flat ? tray.y1 - 0.05 : tray.y1 + 0.008, (flat ? 0.22 : -0.24) + dz);
    caseGroup.add(pin);
  }

  // Case LED: a small dot low on the front.
  const ledMat = new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false });
  const ledY = HB * 0.46;
  const fz = surfacePoint(S.base, V3(0, ledY, 0), V3(0, 0, 1), 1).z;
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.0105, 16, 10), ledMat);
  dot.scale.z = 0.35;
  dot.position.set(0, ledY, fz + 0.0005);
  dot.userData.part = "case";
  caseGroup.add(dot);
  return { caseGroup, lidPivot, leds: [dot], HB, D: hd * 2 };
}

/* ------------------------------------------------------------------ assembly + behaviour */

export function createGalaxyBuds3(variant = "buds3pro") {
  if (!VARIANTS[variant]) variant = "buds3pro";
  const V = VARIANTS[variant];
  const M = materials(variant);
  const partMats = {};
  const root = new THREE.Group();
  root.name = "galaxy-" + variant;
  const reg = (mesh, part) => {
    mesh.userData.part = part;
    mesh.castShadow = true;
    // Per-mesh copies so hover highlights stay on their part (some meshes carry several materials).
    const copy = (m) => { const c = m.clone(); if (m.customProgramCacheKey !== THREE.Material.prototype.customProgramCacheKey) { c.onBeforeCompile = m.onBeforeCompile; c.customProgramCacheKey = m.customProgramCacheKey; } return c; };
    mesh.material = Array.isArray(mesh.material) ? mesh.material.map(copy) : copy(mesh.material);
    for (const m of [mesh.material].flat()) (partMats[part] ||= new Set()).add(m);
    return mesh;
  };

  const { caseGroup, lidPivot, leds, HB, D } = buildCase(variant, M, reg);
  root.add(caseGroup);
  const restY = -1.0 + HB + (V.blade ? 0.12 : 0.13); // local origin sits on the head end of the channel

  const sides = {};
  for (const side of ["L", "R"]) {
    const dir = side === "R" ? 1 : -1;
    const sideGroup = new THREE.Group();
    sideGroup.position.set(dir * (V.blade ? 0.26 : 0.245), restY, V.blade ? -0.2 : 0.15);
    const mount = new THREE.Group();
    if (V.blade) mount.rotation.order = "ZYX"; // lay back first, then roll the outer face upward
    const bud = buildBud(variant, side, M, reg);
    bud.group.scale.x = dir; // mirror the left bud
    mount.add(bud.group);
    // The noise field wraps the whole bud, not just its origin.
    const shieldAnchor = new THREE.Object3D();
    shieldAnchor.position.set(dir * 0.15, -0.13, 0);
    mount.add(shieldAnchor);
    sideGroup.add(mount);
    root.add(sideGroup);
    sides[side] = { ...bud, sideGroup, mount, shieldAnchor, shieldSize: [0.5, 0.56, 0.4] };
  }
  root.position.y = 0.1;
  root.scale.setScalar(1.0);

  const tmpColor = new THREE.Color();
  const hl = {};
  let explode = 0, explodeTarget = 0, showcase = 0, showcaseTarget = 0;
  let lidOpen = 1, lidTarget = 1;
  let ledMode = "off";
  const ledColor = new THREE.Color(0xffffff);
  let micGlow = 0, micTarget = 0;
  let thump = 0;
  const touchPanels = [sides.L.touch, sides.R.touch];
  const micMats = new Set([sides.L.micMat, sides.R.micMat]);
  const stripBase = new THREE.Color(0xeaf1ff), stripCol = new THREE.Color();
  const warm = new THREE.Color(0xfff0d8), cool = new THREE.Color(0xdbe8ff);

  const api = {
    root, sides, parts: partMats,
    touchPanel: sides.R.touch, touchPanels,
    gestureMode: "tap",
    pickables: [],
    accent: new THREE.Color(0x5aa9ff),
    hover: null,
    baseY: 0.1,
    shieldScale: [0.5, 0.56, 0.4],
    ringScale: 0.8,
    views: {
      home: { az: 0.45, polar: V.blade ? 1.02 : 1.28, r: V.blade ? 7 : 7.4 },
      sound: { az: 0.45, polar: V.blade ? 1.02 : 1.28, r: V.blade ? 7 : 7.4 },
      controls: { az: 0.3, polar: 1.3, r: 5.2 },
      device: { az: -0.35, polar: 1.12, r: 6.8 },
      explode: { az: 0.6, polar: 1.15, r: 8.4 },
      minR: 3.4, maxR: 13,
    },
    anchors: {
      touch: () => sides.R.touch.localToWorld(V3(0, 0.05, 0.01)),
      mics: () => sides.L.head.localToWorld(V3(0, -0.46, 0.1)),
      tips: () => sides.R.tipGroup.localToWorld(V3(0.12, 0, 0)),
      case: () => caseGroup.localToWorld(V3(0.42, HB * 0.46, D / 2)),
      driver: () => sides.R.driverGroup.localToWorld(V3(0, 0.09, 0)),
    },
    setExplode(on) { explodeTarget = on ? 1 : 0; },
    toggleSwivel() { lidTarget = lidTarget ? 0 : 1; },
    setExtend() {},
    /** Website pose: the buds float beside the open case, tips attached. */
    setShowcase(on) { showcaseTarget = on ? 1 : 0; },
    setLed(mode, color) { ledMode = mode; if (color) ledColor.set(color); },
    setMicGlow(on) { micTarget = on ? 1 : 0; },
    thump(v = 1) { thump = Math.max(thump, v); },
    ripple(uv, time, panel) { (panel || api.touchPanel).material.uniforms.uRipple.value.set(uv.x, uv.y, time); },
    swipe(dx, dy, time) { for (const p of touchPanels) p.material.uniforms.uSwipe.value.set(dx, dy, 0, time); },
    get exploded() { return explode; },

    update(dt, t, s) {
      const k = 1 - Math.pow(0.0015, dt);
      explode += (explodeTarget - explode) * k * 0.9;
      showcase += (showcaseTarget - showcase) * k * 0.9;
      const e = easeInOut(explode);
      const ep = Math.max(e, easeInOut(showcase) * 0.8);
      lidOpen += (Math.max(lidTarget, ep) - lidOpen) * k * 0.7;
      lidPivot.rotation.x = -1.9 * easeInOut(lidOpen);
      for (const side of ["L", "R"]) {
        const sd = sides[side];
        const dir = side === "R" ? 1 : -1;
        const bob = ep * Math.sin(t * 1.1 + (dir > 0 ? 0 : 1.7)) * 0.03;
        // Docked buds lie diagonally: head in the deep rear oval and blade running forward through its channel.
        if (V.blade) {
          const flat = 1 - Math.min(1, ep / 0.8);
          sd.sideGroup.position.set(dir * (0.26 + 0.4 * ep), restY + 0.82 * ep + bob, -0.2 + 0.4 * ep);
          sd.mount.rotation.set(-Math.PI / 2 * flat, -dir * 0.95 * ep, -dir * Math.PI / 2 * flat);
        } else {
          sd.sideGroup.position.set(dir * (0.245 + 0.42 * ep), restY + 0.62 * ep + bob, 0.15 + 0.1 * ep);
          sd.mount.rotation.set(1.08 * (1 - e), -dir * 0.95 * ep, 0);
        }
        sd.tipGroup.position.x = sd.tipBase + (V.pro ? 0.3 : 0.1) * e;
        sd.driverGroup.visible = e > 0.02;
        sd.driverGroup.position.x = sd.drvBase + 0.2 * e;
        const sc = 1 + thump * 0.02;
        sd.group.scale.set(dir * sc, sc, sc);
      }
      thump *= Math.pow(0.02, dt);
      for (const [part, mats] of Object.entries(partMats)) {
        hl[part] = (hl[part] || 0) + ((api.hover === part ? 1 : 0) - (hl[part] || 0)) * k;
        tmpColor.copy(api.accent).multiplyScalar(0.13 * hl[part]);
        for (const m of mats) if (m.emissive && !micMats.has(m)) m.emissive.copy(tmpColor);
      }
      for (const p of touchPanels) {
        const u = p.material.uniforms;
        u.uTime.value = t;
        u.uColor.value.copy(api.accent);
        u.uHoverAmt.value += ((api.hover === "touch" ? 1 : 0) - u.uHoverAmt.value) * k;
        u.uEnabled.value += ((s.touchPanel ? 1 : 0.15) - u.uEnabled.value) * k;
      }
      micGlow += (micTarget - micGlow) * k;
      const mg = micGlow * (0.55 + 0.45 * Math.sin(t * 5));
      for (const m of micMats) m.emissive.copy(api.accent).multiplyScalar(mg * 1.4 + 0.13 * (hl.mics || 0));

      // Case LED.
      leds.forEach((m) => {
        let on = 0;
        if (ledMode === "connected") on = 0.9;
        else if (ledMode === "pairing") on = Math.sin(t * 12) > 0 ? 1 : 0;
        else if (ledMode === "charging") on = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2));
        m.material.color.copy(ledColor).multiplyScalar(on * 3);
      });
      // Blade Lights (Pro): a steady cool-white glow that follows the noise mode and the LED state.
      if (V.pro && !V.blade) {
        const mode = s.noiseMode;
        stripCol.copy(stripBase).lerp(mode === "ambient" ? warm : cool, mode === "off" ? 0 : 0.5);
        let on = mode === "off" ? 1.1 : 1.8 + 0.2 * Math.sin(t * 1.4);
        if (ledMode === "pairing") on = Math.sin(t * 12) > 0 ? 3 : 0.3;
        else if (ledMode === "charging") on = 1 + 1.4 * (0.5 + 0.5 * Math.sin(t * 2));
        else if (ledMode === "connected") stripCol.lerp(ledColor, 0.25);
        for (const side of ["L", "R"]) sides[side].strip.material.color.copy(stripCol).multiplyScalar(on);
      }
    },
  };
  root.traverse((o) => { if (o.isMesh && o.userData.part) api.pickables.push(o); });
  api.pickables.push(...touchPanels.filter((p) => !api.pickables.includes(p)));
  return api;
}

const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
