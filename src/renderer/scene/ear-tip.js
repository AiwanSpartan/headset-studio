// The soft ear tip every earbud shares: one closed, solid shape. A stem, a hollow skirt with a thick rounded rim, a
// domed outside, a rolled lip and a mouth with a mesh at the bottom. No part of it is a bare one-sided skin.
import * as THREE from "three";

/**
 * Points of the outline, from the back of the stem round the skirt, over the dome and down into the mouth.
 * radius, length: overall size. core: stem radius. mouth: sound hole radius. wall: thickness of the rim and the lip.
 * skirt: how deep the skirt is hollowed (0..1 of the length). full: 1 = a round dome, lower = squarer (foam).
 */
export function tipOutline({ radius, length, core, mouth, wall = Math.min(0.018, length * 0.16), skirt = 0.42, full = 0.86, depth = length * 0.3 }) {
  const p = [];
  const add = (r, y) => p.push(new THREE.Vector2(Math.max(0, r), y));
  const w = wall, in0 = radius - 2 * w, top = Math.max(w * 1.5, length * skirt), lip = mouth + w, y0 = w + length * 0.1;
  core = Math.min(core, in0 - 0.004);
  add(0, -0.01); add(core * 0.94, -0.01); add(core, -0.006); add(core, top - 0.004);
  for (let i = 1; i <= 10; i++) { const a = (i / 10) * Math.PI / 2; add(core + (in0 - core) * Math.sin(a), w + (top - w) * Math.cos(a)); }
  for (let i = 1; i <= 12; i++) { const a = Math.PI + (i / 12) * Math.PI; add(radius - w + w * Math.cos(a), w + w * Math.sin(a)); }
  for (let i = 0; i <= 26; i++) { const a = (i / 26) * Math.PI / 2; add(lip + (radius - lip) * Math.cos(a) ** full, y0 + (length - y0) * Math.sin(a) ** full); }
  for (let i = 1; i <= 8; i++) { const a = (i / 8) * Math.PI / 2; add(lip - w * Math.sin(a), length - w + w * Math.cos(a)); }
  add(mouth, length - Math.max(depth, w * 1.2)); add(0, length - Math.max(depth, w * 1.2));
  return p;
}

/**
 * The tip, its mesh and (Sony) the coloured ring in its mouth, along -X, or +X with `dir: 1`. `at` is where its back edge
 * sits on that axis and `scale` its [height, depth] stretch: many real tips are slightly oval.
 */
export function solidEarTip(reg, { material, mesh, ring = null, at = 0, dir = -1, scale = [1, 1], ...size }) {
  const g = new THREE.Group(), turn = -dir * Math.PI / 2;
  const depth = size.depth ?? size.length * 0.3, floor = size.length - Math.max(depth, 0.02);
  const place = (m) => { m.position.x = dir * at; m.scale.set(1, scale[0], scale[1]); g.add(m); return m; };
  place(reg(new THREE.Mesh(new THREE.LatheGeometry(tipOutline({ ...size, depth }), 64).rotateZ(turn), material), "tips"));
  const m = size.mouth * 0.985;
  const dome = [[m, 0.001], [m * 0.8, 0.0035], [m * 0.5, 0.006], [m * 0.22, 0.0072], [0, 0.0075]].map(([r, y]) => new THREE.Vector2(r, floor + y));
  const meshGeo = new THREE.LatheGeometry(dome, 32).rotateZ(turn), p = meshGeo.attributes.position, uv = meshGeo.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, 0.5 + p.getZ(i) / m / 2, 0.5 + p.getY(i) / m / 2); // so a perforated texture lies flat on it
  place(new THREE.Mesh(meshGeo, mesh));
  if (ring) place(new THREE.Mesh(new THREE.TorusGeometry(size.mouth * 0.9, size.mouth * 0.17, 12, 40).rotateX(Math.PI / 2).translate(0, size.length - depth * 0.45, 0).rotateZ(turn), ring));
  return g;
}
