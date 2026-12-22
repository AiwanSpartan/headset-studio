// Headband and arms of the procedural over-ear models, swept as ONE curve from cup to cup: the band's arc runs on into
// the arms and the arms into the cups, so there is no step, kink or joint block anywhere along it.
//
// The curve lies in the XY plane and is cut in three per side, at matching cross-sections, so the model can still move:
//   headband  the padded cover over the crown (lifts in the exploded view)
//   sideGroup the upper arm, from the cover down to the pivot
//   mount     the lower arm and the cup (slides to extend, turns to fold)
import * as THREE from "three";
import { oval } from "./headphones.js";

const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const ZH = new THREE.Vector3(0, 0, 1);

/** Sweep a superellipse section along part of the curve. thick is radial, width runs front to back (z). */
function sweepArc(curve, { u0, u1, steps = 120, around = 36, width, thick, n = 2.6, offset = () => 0 }) {
  const pos = [], uv = [], idx = [];
  const frame = (u) => {
    const P = curve.getPointAt(u), T = curve.getTangentAt(u).normalize();
    const U = new THREE.Vector3().crossVectors(T, ZH).normalize(); // toward the inside of the arc
    return { P: P.addScaledVector(U, offset(u)), U };
  };
  for (let i = 0; i <= steps; i++) {
    const u = lerp(u0, u1, i / steps);
    const { P, U } = frame(u);
    const h = thick(u) / 2, w = width(u) / 2;
    for (let j = 0; j < around; j++) {
      const q = oval(h, w, n, (j / around) * Math.PI * 2);
      pos.push(P.x + U.x * q.x, P.y + U.y * q.x, P.z + q.y);
      uv.push((i / steps) * 4 * (u1 - u0), j / around);
    }
  }
  for (let i = 0; i < steps; i++) {
    for (let j = 0; j < around; j++) {
      const a = i * around + j, b = i * around + ((j + 1) % around), c = a + around, d = b + around;
      idx.push(a, c, b, b, c, d);
    }
  }
  for (const [i, flip] of [[0, true], [steps, false]]) {
    const { P } = frame(lerp(u0, u1, i / steps));
    const c = pos.length / 3;
    pos.push(P.x, P.y, P.z); uv.push(0.5, 0.5);
    for (let j = 0; j < around; j++) {
      const a = i * around + j, b = i * around + ((j + 1) % around);
      if (flip) idx.push(c, a, b); else idx.push(c, b, a);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/**
 * frame: where things sit (right side, mirrored for the left):
 *   topY, CY       the crown, and the height where the band is widest
 *   cupX, cupY     the centre of the cup (the pad / shell join), tilt: its bottom tucks in toward the head
 *   attach         depth into the cup shell (fraction) where the arm arrives, tongue: how far it runs over the shoulder
 * cup: the cup's outline parameters. band: { width, thick, footWidth, footThick, cush, cushW }. arm: { width, thick }.
 * materials: { band, arm, bandPad }.
 */
export function buildHeadbandArc({ frame: F, cup: C, band: B, arm: W, materials: M, reg }) {
  const outerZ = C.depth + 2 * C.bevel;
  const ct = Math.cos(F.tilt), st = Math.sin(F.tilt);
  const toWorld = (y, z) => new THREE.Vector3(F.cupX + z * ct + y * st, F.cupY - z * st + y * ct, 0);
  // The cup's top profile (the same maths as its extruded, tapered shell).
  const taper = (z) => 1 - C.taper * Math.max(0, Math.min(1, z / outerZ)) ** 1.6;
  const wall = (z, lift) => {
    const over = Math.max(0, z - C.bevel - C.depth) / C.bevel;
    return toWorld((C.b + C.bevelSize * Math.sqrt(Math.max(0, 1 - over * over))) * taper(z) + lift, z);
  };

  const attachZ = outerZ * (F.attach ?? 0.55);
  const tongue = F.tongue ?? 0.35;
  const enter = wall(attachZ, W.thick * 0.3);
  const endZ = lerp(attachZ, outerZ * 0.93, tongue);
  // One ellipse from the crown to where it meets the cup: its width follows from that point, so nothing bends twice.
  const RY = F.topY - F.CY;
  const sinEnd = (enter.y - F.CY) / RY, end = Math.asin(sinEnd);
  const RX = enter.x / Math.cos(end);
  const right = [];
  for (let i = 1; i <= 18; i++) {
    const th = lerp(Math.PI / 2, end, i / 18);
    right.push(new THREE.Vector3(RX * Math.cos(th), F.CY + RY * Math.sin(th), 0));
  }
  // Then either over the cup's shoulder, or straight on into the cup.
  const on = new THREE.Vector3(RX * Math.sin(end), -RY * Math.cos(end), 0).normalize();
  const tip = tongue > 0 ? wall(endZ, W.thick * 0.2).add(new THREE.Vector3(0, -0.07 * tongue, 0))
    : enter.clone().addScaledVector(on, 0.11);
  right.push(tip);
  const points = [
    ...right.slice().reverse().map((p) => new THREE.Vector3(-p.x, p.y, 0)),
    new THREE.Vector3(0, F.topY, 0),
    ...right,
  ];
  const curve = new THREE.CatmullRomCurve3(points, false, "centripetal");
  curve.arcLengthDivisions = 1200;

  // Arc-length position (0..1) on the right half where the curve has come down to height y.
  const uAtY = (y) => {
    for (let u = 0.5; u <= 1; u += 0.002) if (curve.getPointAt(u).y <= y) return u;
    return 1;
  };
  const uFoot = uAtY(F.footY ?? F.CY + 0.06);
  const uPivot = Math.max(uFoot + 0.02, uAtY(enter.y + 0.13));
  const sOf = (u) => Math.abs(u - 0.5) * 2; // 0 at the crown, 1 at either tip
  const sFoot = sOf(uFoot);
  const round = 1 - Math.min(0.09, (1 - sFoot) * 0.3);
  const cap = (s) => (s <= round ? 1 : Math.sqrt(Math.max(0.04, 1 - ((s - round) / (1 - round)) ** 2)));
  // One cross-section function for the whole curve: the padded crown narrows into the cover's foot, then into the arm.
  const join = (s) => smooth(sFoot - 0.02, sFoot + (W.join ?? 0.07), s);
  const footW = B.footWidth ?? B.width * 0.82, footT = B.footThick ?? B.thick * 0.85;
  const widthAt = (u) => {
    const s = sOf(u);
    return lerp(lerp(B.width, footW, smooth(0.15, sFoot, s)), W.width, join(s)) * cap(s);
  };
  const thickAt = (u) => {
    const s = sOf(u);
    return lerp(lerp(B.thick, footT, smooth(0.15, sFoot, s)), W.thick, join(s)) * lerp(1, cap(s), 0.6);
  };

  const mesh = (geo, mat, parent) => {
    const m = reg(new THREE.Mesh(geo, mat), "headband");
    parent.add(m);
    return m;
  };
  const headband = new THREE.Group();
  headband.name = "headband";
  const padGroup = new THREE.Group();
  headband.add(padGroup);
  mesh(sweepArc(curve, { u0: 1 - uFoot, u1: uFoot, steps: 220, width: widthAt, thick: thickAt }), M.band, headband);
  if (B.cush) {
    // Soft cushion under the cover, thinning away to nothing before the cover ends.
    const u0 = 1 - uFoot + 0.012, u1 = uFoot - 0.012;
    const belly = (u) => Math.pow(Math.max(0, Math.sin(((u - u0) / (u1 - u0)) * Math.PI)), 0.45);
    const th = (u) => 0.012 + B.cush * belly(u);
    mesh(sweepArc(curve, {
      u0, u1, steps: 180, around: 28, n: 2.3,
      width: (u) => widthAt(u) * lerp(0.55, B.cushW ?? 0.86, belly(u)),
      thick: th,
      offset: (u) => thickAt(u) / 2 + th(u) / 2 - 0.022,
    }), M.bandPad, padGroup);
  }

  const arms = {};
  for (const side of ["L", "R"]) {
    const dir = side === "R" ? 1 : -1;
    const at = (u) => (dir > 0 ? u : 1 - u);
    const range = (a, b) => (dir > 0 ? [a, b] : [1 - b, 1 - a]);
    const [s0, s1] = range(uFoot - 0.004, uPivot + 0.035);
    // Tucked a hair inside its neighbours where they overlap, so the surfaces never fight.
    const upper = new THREE.Group();
    mesh(sweepArc(curve, { u0: s0, u1: s1, steps: 60, width: (u) => widthAt(u) * 0.97, thick: (u) => thickAt(u) * 0.95 }), M.arm, upper);
    const [m0, m1] = range(uPivot, 1);
    const apos = curve.getPointAt(at(uPivot));
    const lower = sweepArc(curve, { u0: m0, u1: m1, steps: 90, width: widthAt, thick: thickAt });
    lower.translate(-apos.x, -apos.y, -apos.z);
    const down = curve.getTangentAt(at(uPivot)).normalize().multiplyScalar(dir);
    arms[side] = { upper, lower: mesh(lower, M.arm, new THREE.Group()), apos, armBase: down };
  }
  return { headband, padGroup, arms };
}
