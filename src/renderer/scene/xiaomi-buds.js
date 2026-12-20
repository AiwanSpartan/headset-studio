// Procedural Xiaomi / Redmi true-wireless earbuds and cases, shaped from product photos and spec sheets
// (no logos or lettering anywhere). Also holds the shared stem-bud engine that realme-buds.js builds on.
//   xiaomi-redmi-buds-pro   Redmi Buds 5 Pro (also 3 Pro, 6, 6 Pro): a rounded head with a silicone tip on a marble-coated
//                           rounded-rectangle stem with a pinch recess; a soft rounded-rectangle flip case, lower half in
//                           vegan leather (61 x 47 x 25 mm).
//   xiaomi-redmi-buds-lite  Redmi Buds 6 Active / 6 Lite: a semi-in-ear bud, a small bean head with a hard grille nozzle
//                           (no silicone tip) on a short, thick, angled stem; a near-square soft-cornered flip case
//                           (49 x 49 x 23 mm) with a single pairing button.
//   xiaomi-buds-pro         Xiaomi Buds 5 Pro / 4 Pro: a glossy head over a slim mirror-polished metal-look stem with a
//                           pinch pad at its foot; a wide, slim two-tone clamshell case.
// One unit here is about 50 mm. Same API as createSonyBuds (sony-buds.js), so the stage, effects, hotspots and UI drive
// these unchanged. The case wells are cut from the buds' own shape, so every bud sits snugly in its own pocket.
import * as THREE from "three";
import { grainTexture } from "./textures.js";
import { ovalDisc, touchPanelMaterial } from "./headphones.js";
import { cached } from "./geo-cache.js";
import { sdfGeometry, surfacePoint, sphere, capsule, roundBox, roundSlab, smin, smax } from "./sdf.js";

const GRAIN = grainTexture(512, 0.7);
export const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp01 = (t) => Math.max(0, Math.min(1, t));
export const sstep = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/* ------------------------------------------------------------------ materials */

function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}
/** Marble: a dark ground with soft, drifting pale veins (the Redmi Buds 5 Pro stem coating). */
export function marbleTex(base = "#17181c", vein = "#8d909a") {
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    g.filter = "blur(1.4px)";
    for (let i = 0; i < 16; i++) {
      let x = rnd() * w, y = rnd() * h, a = rnd() * Math.PI * 2;
      g.strokeStyle = vein; g.globalAlpha = 0.25 + rnd() * 0.5; g.lineWidth = 1.2 + rnd() * 3;
      g.beginPath(); g.moveTo(x, y);
      for (let s = 0; s < 14; s++) { a += (rnd() - 0.5) * 1.1; x += Math.cos(a) * 14; y += Math.sin(a) * 14; g.lineTo(x, y); }
      g.stroke();
    }
    g.globalAlpha = 1; g.filter = "none";
  });
}
/** A fine mesh grille (the semi-in-ear nozzle and the mic holes). */
export const meshTex = (base = "#0b0b0d", hole = "#3b3d43") => canvasTex(64, 64, (g, w) => {
  g.fillStyle = base; g.fillRect(0, 0, w, w);
  g.fillStyle = hole;
  for (let y = 4; y < w; y += 8) for (let x = (y / 8) % 2 ? 8 : 4; x < w; x += 8) { g.beginPath(); g.arc(x, y, 1.9, 0, Math.PI * 2); g.fill(); }
});

export function mat(o) {
  const m = new THREE.MeshPhysicalMaterial({
    color: o.color, roughness: o.roughness ?? 0.6, metalness: o.metalness || 0, clearcoat: o.clearcoat || 0, clearcoatRoughness: o.clearcoatRoughness ?? 0.4,
    bumpMap: o.bump ? GRAIN : null, bumpScale: o.bump || 0, sheen: o.sheen ?? 0.1, sheenColor: new THREE.Color(0x5a5e68), sheenRoughness: 0.7,
    envMapIntensity: o.env ?? 1,
  });
  if (o.map) m.map = typeof o.map === "function" ? o.map() : o.map;
  if (o.opacity != null) { m.transparent = true; m.opacity = o.opacity; m.depthWrite = o.opacity > 0.9; }
  return m;
}

/* ------------------------------------------------------------------ helpers */

/** Conservative scaled-sphere ellipsoid: never overestimates the distance, so blends stay lump-free. */
export const ell = (c, rx, ry, rz) => {
  const m = Math.min(rx, ry, rz);
  return (x, y, z) => (Math.hypot((x - c.x) / rx, (y - c.y) / ry, (z - c.z) / rz) - 1) * m;
};
export const faceY = (o, n) => { o.quaternion.setFromUnitVectors(V3(0, 1, 0), n); return o; };
const pinhole = (p, n, r, depth) => { const c = p.clone().addScaledVector(n, r - depth); return sphere(c.x, c.y, c.z, r); };
const slotCut = (a, b, n, r, depth) => {
  const s = r - depth, A = a.clone().addScaledVector(n, s), B = b.clone().addScaledVector(n, s);
  return capsule(A.x, A.y, A.z, B.x, B.y, B.z, r);
};
const gradient = (f, p) => {
  const e = 0.004;
  return V3(f(p.x + e, p.y, p.z) - f(p.x - e, p.y, p.z), f(p.x, p.y + e, p.z) - f(p.x, p.y - e, p.z), f(p.x, p.y, p.z + e) - f(p.x, p.y, p.z - e)).normalize();
};

/** Ear tip pointing down -X: a collar and a silicone dome. */
function earTip(M, reg, { r0 = 0.06, dome = 0.09, len = 0.12, oval = 1, mouth = 0.72 } = {}) {
  const g = new THREE.Group();
  const nozzle = reg(new THREE.Mesh(new THREE.CylinderGeometry(r0 * 0.95, r0, 0.1, 32).rotateZ(Math.PI / 2), M.silicone), "tips");
  nozzle.position.x = -0.03;
  nozzle.scale.z = oval;
  g.add(nozzle);
  const prof = [];
  const rEnd = r0 * mouth;
  for (let i = 0; i <= 32; i++) {
    const t = i / 32;
    const r = t < 0.6 ? r0 * 0.95 + (dome - r0 * 0.95) * Math.sin((t / 0.6) * Math.PI * 0.5)
      : rEnd + (dome - rEnd) * Math.sqrt(Math.max(0, 1 - ((t - 0.6) / 0.4) ** 2));
    prof.push(new THREE.Vector2(r, t * len));
  }
  const tip = reg(new THREE.Mesh(new THREE.LatheGeometry(prof, 48).rotateZ(Math.PI / 2), M.silicone), "tips");
  tip.position.x = -0.05;
  tip.scale.z = oval;
  g.add(tip);
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(r0 * 0.7, r0 * 0.7, 0.05, 28, 1, true).rotateZ(Math.PI / 2), M.mesh);
  sleeve.position.x = -0.05 - len + 0.012;
  sleeve.scale.z = oval;
  const hole = new THREE.Mesh(new THREE.CircleGeometry(r0 * 0.58, 24).rotateY(-Math.PI / 2), M.mesh);
  hole.position.x = sleeve.position.x - 0.014;
  hole.scale.z = oval;
  g.add(sleeve, hole);
  return g;
}
/** A hard, grille-covered nozzle end (semi-in-ear buds have no silicone tip). */
function hardNozzle(M, reg, r = 0.05, oval = 1.5) {
  const g = new THREE.Group();
  const cap = reg(new THREE.Mesh(new THREE.CircleGeometry(r, 32).rotateY(-Math.PI / 2), M.mesh), "tips");
  cap.scale.z = oval;
  cap.position.x = -0.0015;
  const rim = reg(new THREE.Mesh(new THREE.TorusGeometry(r, 0.0055, 8, 48).rotateY(Math.PI / 2), M.body), "tips");
  rim.scale.z = oval;
  g.add(cap, rim);
  return g;
}
function touchFace(a, b, side) {
  const t = new THREE.Mesh(ovalDisc(a, b, 2.4, () => 0, { rings: 12, seg: 72 }), touchPanelMaterial([8, 14]));
  t.rotation.y = Math.PI / 2;
  t.userData.part = "touch";
  t.userData.side = side === "R" ? 1 : 0;
  t.renderOrder = 2;
  return t;
}
export function driverGroup(M, reg) {
  const g = new THREE.Group();
  const cone = [];
  for (let i = 0; i <= 16; i++) cone.push(new THREE.Vector2(0.012 + (i / 16) * 0.09, -0.016 * Math.pow(1 - i / 16, 1.5)));
  g.add(reg(new THREE.Mesh(new THREE.LatheGeometry(cone, 48).rotateZ(Math.PI / 2), M.driver), "driver"));
  const mag = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.032, 32).rotateZ(Math.PI / 2), M.magnet), "driver");
  mag.position.x = 0.028;
  g.add(mag);
  g.visible = false;
  return g;
}

/** The materials every stem-bud scene uses, built from a finish's descriptors. */
export function stemMaterials(F) {
  return {
    body: mat(F.body),
    alt: mat(F.alt || F.body),
    case: mat(F.case),
    caseLid: mat(F.lid || F.case),
    inner: new THREE.MeshPhysicalMaterial({ color: F.inner ?? 0x08090a, roughness: 0.8, clearcoat: 0.05, clearcoatRoughness: 0.6, envMapIntensity: 0.2, bumpMap: GRAIN, bumpScale: 0.08 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.9 }),
    silicone: new THREE.MeshPhysicalMaterial({ color: F.tip ?? 0x16171a, roughness: 0.58, sheen: 0.2, sheenColor: new THREE.Color(0x4a4e58), side: THREE.DoubleSide }),
    mesh: new THREE.MeshStandardMaterial({ color: 0xffffff, map: meshTex(), roughness: 0.85, bumpMap: GRAIN, bumpScale: 0.4 }),
    gold: new THREE.MeshPhysicalMaterial({ color: 0xd2ab62, metalness: 1, roughness: 0.28 }),
    driver: new THREE.MeshPhysicalMaterial({ color: 0x9aa0ab, roughness: 0.35, metalness: 0.6, clearcoat: 0.6, iridescence: 0.3 }),
    magnet: new THREE.MeshStandardMaterial({ color: 0x55585f, roughness: 0.3, metalness: 1 }),
  };
}

/* ------------------------------------------------------------------ the stem bud shape */

// Local frame of the right bud: +X outer face, -X towards the ear, +Y up, +Z forward. The stem hangs down.
// P: head {c, r:[rx,ry,rz]}, low {c, r} (the taper from head into stem), stem {cx, top, bottom, hxT, hxB, hzT, hzB, rr, lean, sweep},
// noz {a, b, r, bean}, faceD (a flat outer cut through head and stem), pill {u0, u1, r, depth}, vent {n, t, at}, foot {r}, box.
export function stemBudShape(P) {
  const S = P.stem, lean = S.lean || 0, sweep = S.sweep || 0;
  const n = V3(Math.cos(lean), -Math.sin(lean), 0);          // the outer face's normal
  const ax = V3(-Math.sin(lean), -Math.cos(lean), 0);        // along the stem, downwards
  const T0 = V3(S.cx, S.top, 0);
  const len = S.top - S.bottom;
  // The stem in its own frame (a: along it, x: across it, z: depth), a tapered rounded box.
  const stem = (x, y, z) => {
    const px = x - T0.x, py = y - T0.y;
    const a = px * ax.x + py * ax.y;
    const xs = px * n.x + py * n.y;
    const zs = z - Math.sin(sweep) * a;
    const k = clamp01(a / len);
    const hx = lerp(S.hxT, S.hxB, k), hz = lerp(S.hzT, S.hzB, k);
    const qx = Math.abs(xs) - hx + S.rr, qa = Math.abs(a - len / 2) - len / 2 + S.rr, qz = Math.abs(zs) - hz + S.rr;
    return Math.hypot(Math.max(qx, 0), Math.max(qa, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qa, qz), 0) - S.rr;
  };
  const head = ell(V3(...P.head.c), ...P.head.r);
  const low = P.low ? ell(V3(...P.low.c), ...P.low.r) : null;
  const nA = V3(...P.noz.a), nB = V3(...P.noz.b);
  const dir = nB.clone().sub(nA).normalize();
  let noz;
  if (P.noz.bean) {
    // A flat bean (two joined capsules, side by side), its end cut flat for the mesh.
    const dz = P.noz.bean;
    const c1 = capsule(nA.x, nA.y, nA.z + dz, nB.x, nB.y, nB.z + dz, P.noz.r), c2 = capsule(nA.x, nA.y, nA.z - dz, nB.x, nB.y, nB.z - dz, P.noz.r);
    noz = (x, y, z) => smax(smin(c1(x, y, z), c2(x, y, z), 0.045), (nB.x - 0.025) - x, 0.012);
  } else noz = capsule(nA.x, nA.y, nA.z, nB.x, nB.y, nB.z, P.noz.r);
  const faceD = n.x * T0.x + n.y * T0.y + P.faceD;      // the flat face stands this far out from the stem's top centre line
  const base = (x, y, z) => {
    let d = head(x, y, z);
    if (low) d = smin(d, low(x, y, z), P.blendLow ?? 0.07);
    d = smin(d, stem(x, y, z), P.blendStem ?? 0.05);
    d = smin(d, noz(x, y, z), 0.05);
    return smax(d, x * n.x + y * n.y - faceD, P.faceSoft ?? 0.03);
  };
  // The pinch recess in the stem's outer face, a vent slot on the head, a mic pinhole in the foot.
  const at = (u) => T0.clone().addScaledVector(ax, u);
  const pA = surfacePoint(base, at(P.pill.u0), n.clone(), 0.6), pB = surfacePoint(base, at(P.pill.u1), n.clone(), 0.6);
  const pill = slotCut(pA, pB, n, P.pill.r, P.pill.depth);
  let f = (x, y, z) => smax(base(x, y, z), -pill(x, y, z), 0.004);
  let hP = null, hn = null, tangent = null;
  if (P.vent) {
    hn = V3(...P.vent.n).normalize();
    hP = surfacePoint(base, V3(...P.vent.from), hn, 0.6);
    tangent = V3(...P.vent.t).normalize();
    const slot = slotCut(hP.clone().addScaledVector(tangent, -P.vent.len), hP.clone().addScaledVector(tangent, P.vent.len), hn, 0.0115, 0.02);
    const g = f; f = (x, y, z) => smax(g(x, y, z), -slot(x, y, z), 0.003);
  }
  const footN = V3(0.3, -1, 0).normalize();
  const footStart = T0.clone().addScaledVector(ax, len - 0.1); footStart.z += Math.sin(sweep) * (len - 0.1); // a swept stem leaves the z = 0 plane
  const footP = surfacePoint(base, footStart, footN.clone(), 0.6);
  const foot = pinhole(footP, footN, P.foot ?? 0.0105, 0.018);
  const g2 = f; f = (x, y, z) => smax(g2(x, y, z), -foot(x, y, z), 0.002);
  const pillMid = pA.clone().add(pB).multiplyScalar(0.5);
  return { f, base, n, ax, T0, nA, nB, dir, pA, pB, pillMid, hP, hn, tangent, footP, footN, P };
}

/* ------------------------------------------------------------------ the bud */

const STEP_BUD = 0.0058;
const budGeo = (cfg, SH) => cached(`${cfg.cachePrefix}-bud`, () => sdfGeometry(SH.f, SH.P.box.min, SH.P.box.max, STEP_BUD, { classify: SH.P.classify ? (x, y, z, nx, ny, nz) => SH.P.classify(SH, x, y, z, nx, ny, nz) : null }));

function buildBud(cfg, SH, side, M, reg) {
  const P = SH.P;
  const geo = budGeo(cfg, SH);
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, [M.body, M.alt]), "touch");
  // Touch overlay lying in the pinch recess of the stem's outer face.
  const hold = new THREE.Group();
  hold.quaternion.setFromUnitVectors(V3(1, 0, 0), SH.n);
  hold.position.copy(SH.pillMid).addScaledVector(SH.n, 0.0012 - P.pill.depth);
  const touch = touchFace(P.pill.r * 1.7, SH.pA.distanceTo(SH.pB) / 2 + P.pill.r * 1.05, side);
  hold.add(touch);
  const micMat = M.dark.clone();
  micMat.emissive = new THREE.Color(0);
  const mics = [];
  if (SH.hP) {
    const slotIn = reg(new THREE.Mesh(new THREE.CapsuleGeometry(0.0075, P.vent.len * 1.7, 4, 12), micMat), "mics");
    slotIn.quaternion.setFromUnitVectors(V3(0, 1, 0), SH.tangent);
    slotIn.position.copy(SH.hP).addScaledVector(SH.hn, -0.012);
    mics.push(slotIn);
  }
  const footIn = reg(faceY(new THREE.Mesh(new THREE.CylinderGeometry(0.0075, 0.0075, 0.004, 18), micMat), SH.footN), "mics");
  footIn.position.copy(SH.footP).addScaledVector(SH.footN, -0.014);
  mics.push(footIn);
  // The pinch recess's floor: a soft dark capsule so it reads as a pressable area.
  const pillMesh = new THREE.Mesh(new THREE.CapsuleGeometry(P.pill.r * 0.8, SH.pA.distanceTo(SH.pB), 6, 16), M.inner);
  pillMesh.scale.x = 0.12;
  pillMesh.quaternion.setFromUnitVectors(V3(0, 1, 0), SH.ax.clone().negate());
  pillMesh.position.copy(SH.pillMid).addScaledVector(SH.n, -P.pill.depth + 0.0012 - 0.0005);
  // The ear tip (or hard nozzle) on the nozzle.
  let tipGroup;
  if (P.hardNozzle) { tipGroup = hardNozzle(M, reg, P.hardNozzle.r, P.hardNozzle.oval); tipGroup.position.set(SH.nB.x - 0.025, SH.nB.y, SH.nB.z); }
  else { tipGroup = earTip(M, reg, P.tip); tipGroup.position.copy(SH.nB).addScaledVector(SH.dir, 0.045); tipGroup.quaternion.setFromUnitVectors(V3(-1, 0, 0), SH.dir); }
  const drv = driverGroup(M, reg);
  drv.position.set(-0.08, P.head.c[1] - 0.02, P.head.c[2]);
  // Inner contacts: two gold pins where the stem meets the head on the ear side.
  const surf = (from, d) => { const p = surfacePoint(SH.base, from, d.clone().normalize(), 0.6); return { p, n: gradient(SH.base, p) }; };
  for (const dz of [-0.04, 0.04]) {
    const hit = surf(V3(0.0, P.pads, dz + Math.sin(P.stem.sweep || 0) * (P.stem.top - P.pads)), V3(-1, 0, 0));
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.004, 16), M.gold);
    pad.quaternion.setFromUnitVectors(V3(0, 1, 0), hit.n);
    pad.position.copy(hit.p).addScaledVector(hit.n, 0.0006);
    g.add(pad);
  }
  g.add(head, hold, pillMesh, ...mics, tipGroup, drv);
  return { group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMats: [micMat], micPos: (SH.hP || SH.footP).clone(), tipBase: tipGroup.position.x, drvBase: drv.position.x };
}

/* ------------------------------------------------------------------ cases */

const STEP_CASE = 0.0088;
const CASE_Y0 = -0.85;

const POSE_MEMO = {};
/** Rotation R and translation T (in case coordinates) of the right bud, plus its bounds. ORIENT: tip, up, yaw, wx, show, dz. */
function poseOf(cfg, SH) {
  if (POSE_MEMO[cfg.id]) return POSE_MEMO[cfg.id];
  const O = cfg.orient, C = cfg.case, HB = C.H - C.LH;
  // `face` is where the bud's outer face points, `up` where its head points (so the stem points the other way); both in
  // case coordinates for the right bud. Yaw then turns the pair about the vertical axis.
  const ex = O.face.clone().normalize().applyAxisAngle(V3(0, 1, 0), O.yaw || 0);
  const ey = O.up.clone().applyAxisAngle(V3(0, 1, 0), O.yaw || 0);
  ey.addScaledVector(ex, -ey.dot(ex)).normalize();
  const ez = new THREE.Vector3().crossVectors(ex, ey);
  const R = new THREE.Matrix4().makeBasis(ex, ey, ez);
  const pos = budGeo(cfg, SH).attributes.position.array;
  const lo = V3(1e9, 1e9, 1e9), hi = V3(-1e9, -1e9, -1e9), q = V3(0, 0, 0);
  for (let i = 0; i < pos.length; i += 9) { q.set(pos[i], pos[i + 1], pos[i + 2]).applyMatrix4(R); lo.min(q); hi.max(q); }
  // The ear tip pokes out of the nozzle: include its far end.
  const tipEnd = SH.nB.clone().addScaledVector(SH.dir, SH.P.hardNozzle ? 0.03 : 0.16);
  const extra = SH.P.hardNozzle ? [tipEnd] : [tipEnd, tipEnd.clone().add(V3(0, 0.08, 0)), tipEnd.clone().add(V3(0, -0.08, 0)), tipEnd.clone().add(V3(0, 0, 0.1))];
  const tlo = lo.clone(), thi = hi.clone();
  for (const e of extra) { q.copy(e).applyMatrix4(R); tlo.min(q); thi.max(q); }
  // Sideways: as far out as the case allows (the tip end clear of the wall), but never closer to the middle than a small gap.
  let tx = C.hw - (O.margin ?? 0.11) - thi.x;
  tx = Math.max(tx, (O.gap ?? 0.014) - tlo.x);
  const T = V3(O.wx ?? tx, HB + O.show - thi.y, -(lo.z + hi.z) / 2 + (O.dz ?? -0.03));
  const out = { R, T, bodyLo: lo.clone().add(T), bodyHi: hi.clone().add(T) };
  POSE_MEMO[cfg.id] = out;
  return out;
}

/** Distance to the wells that hold the buds: each bud's own shape (and its tip) grown by a small clearance. */
function wellFor(cfg, SH) {
  const P = poseOf(cfg, SH);
  const e = P.R.clone().transpose().elements;
  const tipCap = capsule(SH.nB.x, SH.nB.y, SH.nB.z, SH.nB.x + SH.dir.x * 0.2, SH.nB.y + SH.dir.y * 0.2, SH.nB.z + SH.dir.z * 0.2, SH.P.hardNozzle ? 0.09 : 0.11);
  const c = P.bodyLo.clone().add(P.bodyHi).multiplyScalar(0.5);
  const rho = P.bodyLo.distanceTo(P.bodyHi) / 2 + 0.3;
  const clear = cfg.case.clear ?? 0.014;
  const one = (x, y, z) => {
    const d0 = Math.hypot(x - c.x, y - c.y, z - c.z) - rho;
    if (d0 > 0.04) return d0;
    const px = x - P.T.x, py = y - P.T.y, pz = z - P.T.z;
    const lx = e[0] * px + e[4] * py + e[8] * pz, ly = e[1] * px + e[5] * py + e[9] * pz, lz = e[2] * px + e[6] * py + e[10] * pz;
    return Math.min(SH.base(lx, ly, lz), tipCap(lx, ly, lz)) - clear;
  };
  return (x, y, z) => Math.min(one(x, y, z), one(-x, y, z));
}

function caseShapes(cfg, SH) {
  const C = cfg.case;
  const { hw, hd, r, rr, H, LH, dome } = C;
  const HB = H - LH, T = 0.028, g = 0.005;
  const slab = roundSlab(hw, hd, r, 0, H, rr);
  // Rounded corners in plan, rounded top and bottom edges, sides that belly out a little, an optionally domed lid.
  const outer = (x, y, z) => {
    const s = (1 + (C.belly ?? 0.04) * Math.sin(Math.PI * clamp01(y / H))) * (C.taper ? 1 - C.taper * Math.pow(1 - clamp01(y / (H * 0.75)), 2) : 1);
    const dm = dome ? dome * clamp01((y - HB) / LH) * Math.max(0, 1 - (x / hw) ** 2 - (z / hd) ** 2 * 0.4) : 0;
    return slab(x / s, y, z / s) * s - dm;
  };
  const cavity = roundSlab(hw - T, hd - T, r - T, HB - 0.2, H - T - 0.01, Math.max(0.02, rr - T));
  const deck = roundSlab(hw - T, hd - T, r - T, HB - 0.035, HB + 0.2, 0.012);
  const well = wellFor(cfg, SH);
  const scoop = C.thumb ? ell(V3(0, HB - 0.02, hd + 0.03), 0.27, 0.125, 0.17) : null;
  const tab = C.thumb ? ell(V3(0, HB - 0.01, hd - 0.04), 0.245, 0.1, 0.075) : null;
  const notch = C.notch ? roundBox(0, HB - g, hd, C.notch, 0.011, 0.03, 0.009) : null;
  const usb = roundBox(0, HB * 0.38, -hd, 0.05, 0.015, 0.03, 0.013);
  const base = (x, y, z) => {
    let d = smax(outer(x, y, z), y - (HB - g), 0.008);
    d = smax(d, -deck(x, y, z), 0.008);
    d = smax(d, -Math.max(well(x, y, z), outer(x, y, z) + (C.guard ?? 0.035)), 0.02); // never cut through the skin
    if (tab) d = smin(d, smax(smax(tab(x, y, z), outer(x, y, z), 0.01), (HB - 0.03) - y, 0.008), 0.012);
    if (notch) d = smax(d, -notch(x, y, z), 0.004);
    d = smax(d, -usb(x, y, z), 0.003);
    return d;
  };
  const lid = (x, y, z) => {
    let d = smax(smax(outer(x, y, z), HB + g - y, 0.008), -cavity(x, y, z), 0.01);
    if (scoop) d = smax(d, -scoop(x, y, z), 0.01);
    return d;
  };
  return { C, HB, outer, base, lid, deck, cavity, well };
}

function buildCase(cfg, SH, M, reg) {
  const S = caseShapes(cfg, SH);
  const { hw, hd, H } = S.C;
  const HB = S.HB;
  const classifyBase = (x, y, z) => ((S.deck(x, y, z) < 0.006 || S.well(x, y, z) < 0.012) && S.outer(x, y, z) < -0.022 ? 1 : 0);
  const classifyLid = (x, y, z) => (S.cavity(x, y, z) < 0.012 ? 1 : 0);
  const pad = 0.03 + (S.C.belly ?? 0.04) * Math.max(hw, hd); // the belly bulges past the plan outline
  const baseGeo = cached(`${cfg.cachePrefix}-case`, () => sdfGeometry(S.base, [-hw - pad, -pad, -hd - pad], [hw + pad, HB + 0.16, hd + pad], STEP_CASE, { classify: classifyBase }));
  const lidGeo = cached(`${cfg.cachePrefix}-lid`, () => sdfGeometry(S.lid, [-hw - pad, HB - 0.02, -hd - pad], [hw + pad, H + 0.08, hd + pad], STEP_CASE, { classify: classifyLid }).translate(0, -HB, hd));
  const caseGroup = new THREE.Group();
  caseGroup.position.y = cfg.caseY ?? CASE_Y0;
  const base = reg(new THREE.Mesh(baseGeo, [M.case, M.inner]), "case");
  const lid = reg(new THREE.Mesh(lidGeo, [M.caseLid, M.inner]), "case");
  caseGroup.add(base);
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, HB, -hd);
  lidPivot.add(lid);
  lidPivot.rotation.x = -1.9; // starts open, as the live model does
  caseGroup.add(lidPivot);
  if (cfg.case.transLid) lid.renderOrder = 3;
  // Hinge barrel and USB-C port at the back.
  const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, S.C.hinge ?? 0.26, 24).rotateZ(Math.PI / 2), M.inner);
  hinge.position.set(0, HB - 0.004, -hd + 0.012);
  caseGroup.add(hinge);
  const usbZ = surfacePoint(S.base, V3(0, HB * 0.38, 0), V3(0, 0, -1), 1).z;
  const port = new THREE.Mesh(new THREE.CapsuleGeometry(0.0105, 0.07, 4, 12).rotateZ(Math.PI / 2), M.dark);
  port.scale.z = 0.3;
  port.position.set(0, HB * 0.38, usbZ + 0.004);
  caseGroup.add(port);
  // The pairing / function button on the back wall of the bay (a tiny round key), where the case has one.
  if (S.C.button) {
    const key = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.012, 20).rotateX(Math.PI / 2), S.C.buttonMat === "alt" ? M.alt : M.case);
    key.position.set(0, HB + 0.02, -hd + 0.032);
    caseGroup.add(key);
  }
  // Status light(s).
  const leds = [];
  const ledMat = () => new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false });
  const mk = (geo, x, y, z, rotZ = 0) => {
    const m = new THREE.Mesh(geo, ledMat());
    m.rotation.z = rotZ;
    m.scale.z = 0.4;
    m.position.set(x, y, z);
    m.userData.part = "case";
    caseGroup.add(m);
    leds.push(m);
  };
  const lm = S.C.led || "dot";
  if (lm === "slashes") {
    const ledY = HB + 0.03;
    const bayZ = surfacePoint(S.base, V3(0, ledY, hd - 0.2), V3(0, 0, 1), 0.4).z + 0.001;
    for (const x of [-0.065, 0, 0.065]) mk(new THREE.CapsuleGeometry(0.0062, 0.036, 4, 10), x, ledY, bayZ, -0.42);
  } else {
    // On the base's front face, just under the seam: a round dot, or a short bar.
    const ly = HB - (S.C.ledDrop ?? 0.075);
    const lz = surfacePoint(S.base, V3(0, ly, hd - 0.2), V3(0, 0, 1), 0.5).z + 0.001;
    if (lm === "bar") mk(new THREE.CapsuleGeometry(0.0072, 0.07, 4, 10).rotateZ(Math.PI / 2), 0, ly, lz);
    else mk(new THREE.SphereGeometry(0.0115, 14, 10), 0, ly, lz);
  }
  return { caseGroup, lidPivot, leds, HB, D: hd * 2 };
}

/* ------------------------------------------------------------------ assembly + behaviour */

/**
 * cfg: id, cachePrefix (orient: face, up, yaw, wx, show, dz), finishes (name → { label, body, alt, case, lid, inner, tip }), shape (P for stemBudShape), case, orient,
 * view (camera radius), shield [x,y,z]. finish: the finish name.
 */
export function createStemBuds(cfg, finish = "black") {
  if (!cfg.finishes[finish]) finish = Object.keys(cfg.finishes)[0];
  const M = stemMaterials(cfg.finishes[finish]);
  const SH = (cfg.memo ||= stemBudShape(cfg.shape));
  const partMats = {};
  const root = new THREE.Group();
  root.name = cfg.id;
  const reg = (mesh, part) => {
    mesh.userData.part = part;
    mesh.castShadow = true;
    // Per-mesh copies so hover highlights stay on their part (some meshes carry several materials).
    const copy = (m) => { const c = m.clone(); if (m.customProgramCacheKey !== THREE.Material.prototype.customProgramCacheKey) { c.onBeforeCompile = m.onBeforeCompile; c.customProgramCacheKey = m.customProgramCacheKey; } return c; };
    mesh.material = Array.isArray(mesh.material) ? mesh.material.map(copy) : copy(mesh.material);
    for (const m of [mesh.material].flat()) (partMats[part] ||= new Set()).add(m);
    return mesh;
  };

  const { caseGroup, lidPivot, leds, HB, D } = buildCase(cfg, SH, M, reg);
  root.add(caseGroup);

  const sides = {};
  // The buds lie in their wells at the pose in cfg.orient; the left one is the right one mirrored in X.
  const P = poseOf(cfg, SH);
  const MX = new THREE.Matrix4().makeScale(-1, 1, 1);
  const qR = new THREE.Quaternion().setFromRotationMatrix(P.R);
  const qL = new THREE.Quaternion().setFromRotationMatrix(MX.clone().multiply(P.R).multiply(MX));
  for (const side of ["L", "R"]) {
    const dir = side === "R" ? 1 : -1;
    const sideGroup = new THREE.Group();
    const mount = new THREE.Group();
    const bud = buildBud(cfg, SH, side, M, reg);
    bud.group.scale.x = dir; // mirror the left bud
    mount.add(bud.group);
    sideGroup.add(mount);
    sideGroup.quaternion.copy(dir > 0 ? qR : qL);
    sideGroup.userData.y0 = P.T.y + (cfg.caseY ?? CASE_Y0);
    sideGroup.position.set(dir * P.T.x, sideGroup.userData.y0, P.T.z);
    root.add(sideGroup);
    sides[side] = { ...bud, sideGroup, mount };
  }
  root.position.y = 0.0;
  root.scale.setScalar(cfg.scale ?? 1.2);
  return finishScene(cfg, finish, { root, sides, partMats, caseGroup, lidPivot, leds, HB, D, P });
}

/**
 * The shared behaviour (explode, lid, LEDs, hover glow, touch overlays) and the app-facing API. `parts` carries what the
 * scene built; `explodePose(side, e, t)` may override how the buds move when exploded (the neckband does).
 */
export function finishScene(cfg, finish, parts) {
  const { root, sides, partMats, caseGroup, lidPivot, leds, HB, D, P } = parts;
  const tmpColor = new THREE.Color();
  const hl = {};
  let explode = 0, explodeTarget = 0;
  let lidOpen = parts.lidStart ?? 1, lidTarget = parts.lidStart ?? 1;
  let ledMode = "off";
  const ledColor = new THREE.Color(0xffffff);
  let micGlow = 0, micTarget = 0;
  let thump = 0;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const touchPanels = [sides.L.touch, sides.R.touch];
  const micMats = new Set([...sides.L.micMats, ...sides.R.micMats]);
  const sc0 = cfg.shield || [0.36, 0.52, 0.34];

  const api = {
    root, sides, parts: partMats,
    touchPanel: sides.R.touch, touchPanels,
    gestureMode: "tap",
    pickables: [],
    accent: new THREE.Color(0x5aa9ff),
    hover: null,
    baseY: 0.0,
    shieldScale: sc0,
    ringScale: cfg.ring ?? 0.66,
    views: {
      home: { az: 0.45, polar: 1.28, r: cfg.view },
      sound: { az: 0.45, polar: 1.28, r: cfg.view },
      controls: { az: 1.2, polar: 1.32, r: cfg.view - 1.6 },
      device: { az: -0.25, polar: 1.12, r: cfg.view - 0.4 },
      explode: { az: 0.6, polar: 1.15, r: cfg.view + 1.0 },
      minR: 3.2, maxR: 12,
    },
    anchors: {
      touch: () => sides.R.touch.localToWorld(V(0, 0.06, 0)),
      mics: () => sides.L.head.localToWorld(sides.L.micPos.clone()),
      tips: () => sides.R.tipGroup.localToWorld(V(-0.2, 0, 0)),
      case: () => caseGroup.localToWorld(V(0.3, HB * 0.9, D / 2)),
      driver: () => sides.R.driverGroup.localToWorld(V(0, 0.09, 0)),
    },
    finishes: cfg.finishes, finish,
    setExplode(on) { explodeTarget = on ? 1 : 0; },
    toggleSwivel() { lidTarget = lidTarget ? 0 : 1; },
    setExtend() {},
    setLed(mode, color) { ledMode = mode; if (color) ledColor.set(color); },
    setMicGlow(on) { micTarget = on ? 1 : 0; },
    thump(val = 1) { thump = Math.max(thump, val); },
    ripple(uv, time, panel) { (panel || api.touchPanel).material.uniforms.uRipple.value.set(uv.x, uv.y, time); },
    swipe(dx, dy, time) { api.touchPanel.material.uniforms.uSwipe.value.set(dx, dy, 0, time); },
    get exploded() { return explode; },

    update(dt, t, s) {
      const k = 1 - Math.pow(0.0015, dt);
      explode += (explodeTarget - explode) * k * 0.9;
      const e = easeInOut(explode);
      lidOpen += (Math.max(lidTarget, e) - lidOpen) * k * 0.7;
      const le = easeInOut(lidOpen);
      if (parts.onLid) parts.onLid(le, e, t); else lidPivot.rotation.x = -1.9 * le;
      for (const side of ["L", "R"]) {
        const sd = sides[side];
        const dir = side === "R" ? 1 : -1;
        const bob = Math.sin(t * 1.1 + (dir > 0 ? 0 : 1.7)) * 0.03;
        if (parts.explodePose) parts.explodePose(side, sd, e, bob);
        else sd.sideGroup.position.set(dir * (P.T.x + 0.4 * e), sd.sideGroup.userData.y0 + 0.65 * e + bob * e, P.T.z);
        sd.tipGroup.position.x = sd.tipBase - 0.3 * e;
        sd.driverGroup.visible = e > 0.02;
        sd.driverGroup.position.x = sd.drvBase - 0.16 * e;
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
      for (const m of micMats) m.emissive.copy(api.accent).multiplyScalar(mg * 1.2 + 0.13 * (hl.mics || 0));
      leds.forEach((m, i) => {
        let on = 0;
        if (ledMode === "connected") on = 0.9;
        else if (ledMode === "pairing") on = Math.sin(t * 12) > 0 ? 1 : 0;
        else if (ledMode === "charging") on = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2 - i * 0.6));
        m.material.color.copy(ledColor).multiplyScalar(on * 3);
      });
    },
  };
  root.traverse((o) => { if (o.isMesh && o.userData.part) api.pickables.push(o); });
  api.pickables.push(...touchPanels.filter((p) => !api.pickables.includes(p)));
  return api;
}

/* ------------------------------------------------------------------ the three Xiaomi / Redmi variants */

const grey = (c) => ({ color: c, roughness: 0.55, bump: 0.12 });

const CFG = {
  // Redmi Buds 5 Pro: a rounded head on a thick rounded-rectangle stem coated in marble.
  "xiaomi-redmi-buds-pro": {
    id: "xiaomi-redmi-buds-pro", cachePrefix: "xiaomi-redmi-buds-pro",
    finishes: {
      black: {
        label: "Midnight Black",
        body: { color: 0x131417, roughness: 0.52, bump: 0.1, clearcoat: 0.2, clearcoatRoughness: 0.4 },
        alt: { color: 0xffffff, roughness: 0.34, clearcoat: 0.55, clearcoatRoughness: 0.25, map: () => marbleTex("#16171b", "#9a9ea8") },
        case: { color: 0x17181b, roughness: 0.88, bump: 0.5, sheen: 0.05 },       // vegan leather lower half
        lid: { color: 0x141518, roughness: 0.42, bump: 0.05, clearcoat: 0.3, clearcoatRoughness: 0.35 },
        inner: 0x0a0b0d, tip: 0x17181b,
      },
      white: {
        label: "Moon White",
        body: { color: 0xe3e3e1, roughness: 0.5, bump: 0.08, clearcoat: 0.2, clearcoatRoughness: 0.4 },
        alt: { color: 0xffffff, roughness: 0.34, clearcoat: 0.55, clearcoatRoughness: 0.25, map: () => marbleTex("#e6e6e4", "#8b8f98") },
        case: { color: 0xe7e7e5, roughness: 0.55, bump: 0.2 },
        lid: { color: 0xe9e9e7, roughness: 0.4, clearcoat: 0.3, clearcoatRoughness: 0.35 },
        inner: 0x6c6d70, tip: 0xdededc,
      },
    },
    shape: {
      head: { c: [0.0, 0.06, 0.0], r: [0.158, 0.172, 0.18] },
      low: { c: [0.02, -0.02, 0.0], r: [0.11, 0.15, 0.14] },
      stem: { cx: 0.03, top: 0.02, bottom: -0.52, hxT: 0.078, hxB: 0.064, hzT: 0.118, hzB: 0.094, rr: 0.052, lean: 0, sweep: 0 },
      noz: { a: [-0.095, 0.035, 0.03], b: [-0.17, 0.01, 0.105], r: 0.072 },
      faceD: 0.084, faceSoft: 0.03,
      pill: { u0: 0.2, u1: 0.4, r: 0.034, depth: 0.0065 },
      vent: { from: [0, 0.05, 0], n: [0.45, 0.78, -0.42], t: [0, 0.5, 0.85], len: 0.034 },
      tip: { r0: 0.066, dome: 0.1, len: 0.11, oval: 1.1 },
      pads: -0.3,
      box: { min: [-0.3, -0.58, -0.26], max: [0.2, 0.3, 0.26] },
      // The marble coating covers the stem's outside and back; the head and the inside stay plain.
      classify: (SH, x, y, z, nx) => (y < -0.1 && nx > -0.35 ? 1 : 0),
    },
    case: { hw: 0.61, hd: 0.36, r: 0.3, rr: 0.22, H: 0.9, LH: 0.3, dome: 0.03, belly: 0.03, thumb: true, led: "bar", ledDrop: 0.1, hinge: 0.3 },
    caseY: -0.5,
    orient: { face: V3(0.1, 0.1, -1), up: V3(0, 1, 0.25), yaw: 0, show: 0.2, dz: 0 },
    view: 6.6, shield: [0.36, 0.52, 0.34], ring: 0.66,
  },
  // Redmi Buds 6 Active / 6 Lite: a semi-in-ear bud (hard grille nozzle, no silicone tip) on a tall, boxy, slightly angled stem; a
  // near-square soft-cornered flip case with a fabric-textured base, a flat lid and a pairing key.
  "xiaomi-redmi-buds-lite": {
    id: "xiaomi-redmi-buds-lite", cachePrefix: "xiaomi-redmi-buds-lite",
    finishes: {
      black: {
        label: "Midnight Black",
        body: { color: 0x17181b, roughness: 0.42, clearcoat: 0.45, clearcoatRoughness: 0.2 },
        alt: { color: 0x0d0e10, roughness: 0.2, clearcoat: 0.8, clearcoatRoughness: 0.1 },
        case: { color: 0x1c1d20, roughness: 0.9, bump: 0.7, sheen: 0.12 },
        lid: { color: 0x191a1d, roughness: 0.6, bump: 0.12 },
        inner: 0x0a0b0d, tip: 0x17181b,
      },
      white: {
        label: "Ivory White",
        body: { color: 0xe6e6e3, roughness: 0.42, clearcoat: 0.45, clearcoatRoughness: 0.2 },
        alt: { color: 0x1a1b1e, roughness: 0.2, clearcoat: 0.8, clearcoatRoughness: 0.1 },
        case: { color: 0xe4e4e1, roughness: 0.85, bump: 0.5 },
        lid: { color: 0xe9e9e6, roughness: 0.55, bump: 0.1 },
        inner: 0x777a80, tip: 0xdededc,
      },
      pink: {
        label: "Rose Pink",
        body: { color: 0xe7c6cf, roughness: 0.42, clearcoat: 0.45, clearcoatRoughness: 0.2 },
        alt: { color: 0x1a1b1e, roughness: 0.2, clearcoat: 0.8, clearcoatRoughness: 0.1 },
        case: { color: 0xe3c1cb, roughness: 0.85, bump: 0.5 },
        lid: { color: 0xeccdd5, roughness: 0.5, bump: 0.1, clearcoat: 0.2 },
        inner: 0x8a6b74, tip: 0xdab8c1,
      },
    },
    shape: {
      head: { c: [0.0, 0.05, 0.0], r: [0.13, 0.145, 0.15] },
      stem: { cx: 0.02, top: 0.0, bottom: -0.5, hxT: 0.056, hxB: 0.05, hzT: 0.085, hzB: 0.075, rr: 0.032, lean: 0.1, sweep: 0 },
      noz: { a: [-0.07, 0.03, 0.03], b: [-0.145, 0.02, 0.07], r: 0.06, bean: 0.025 },
      hardNozzle: { r: 0.05, oval: 1.55 },
      faceD: 0.066, faceSoft: 0.02, blendLow: 0.05, blendStem: 0.07,
      pill: { u0: 0.14, u1: 0.3, r: 0.03, depth: 0.006 },
      vent: { from: [0, 0.04, 0], n: [0.3, 0.9, -0.3], t: [0, 0.3, 1], len: 0.03 },
      pads: -0.3,
      box: { min: [-0.3, -0.58, -0.26], max: [0.2, 0.26, 0.26] },
      // The stem's flat outer plate is a glossy, glass-like strip; the rest is satin.
      classify: (SH, x, y, z, nx) => (nx > 0.7 && y < -0.05 && Math.abs(z) < 0.07 ? 1 : 0),
    },
    case: { hw: 0.5, hd: 0.485, r: 0.3, rr: 0.2, H: 0.72, LH: 0.25, dome: 0, belly: 0.015, notch: 0.07, led: "bar", ledDrop: 0.07, button: true, hinge: 0.24 },
    caseY: -0.5,
    orient: { face: V3(0, 0.4, -0.92), up: V3(0, 0.92, 0.4), yaw: 0, show: 0.26, dz: 0, margin: 0.17 },
    view: 6.0, shield: [0.34, 0.5, 0.34], ring: 0.64,
  },

  // Xiaomi Buds 5 Pro: a dome head over a slim mirror-polished metal stem (flat plate in a bright rim) with a pinch pad at its foot. The
  // buds lie in the case stems up, heads down in the side pockets; a wide, squat two-tone clamshell with a dome lid.
  "xiaomi-buds-pro": {
    id: "xiaomi-buds-pro", cachePrefix: "xiaomi-buds-pro",
    finishes: {
      gray: {
        label: "Titanium Gray",
        body: { color: 0x2b2d31, roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.15, metalness: 0.25 },
        alt: { color: 0x9a9ea6, roughness: 0.24, metalness: 0.95, env: 1.1 },
        case: { color: 0x2d2f33, roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.18, metalness: 0.3 },
        lid: { color: 0x202225, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.06, metalness: 0.3 },
        inner: 0x0b0c0e, tip: 0x1b1c20,
      },
      white: {
        label: "Ceramic White",
        body: { color: 0xe9e7e1, roughness: 0.28, clearcoat: 0.7, clearcoatRoughness: 0.15 },
        alt: { color: 0xd8cfb8, roughness: 0.16, metalness: 1, env: 1.6 },
        case: { color: 0xe6e3dc, roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.18 },
        lid: { color: 0xeeebe4, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.06 },
        inner: 0x8a877f, tip: 0xe4e1da,
      },
    },
    shape: {
      head: { c: [0.0, 0.05, 0.0], r: [0.14, 0.15, 0.158] },
      low: { c: [0.015, -0.03, 0.0], r: [0.085, 0.13, 0.11] },
      stem: { cx: 0.02, top: 0.0, bottom: -0.5, hxT: 0.046, hxB: 0.038, hzT: 0.085, hzB: 0.07, rr: 0.03, lean: 0, sweep: -0.3 },
      noz: { a: [-0.09, 0.035, 0.03], b: [-0.16, 0.01, 0.105], r: 0.066 },
      faceD: 0.056, faceSoft: 0.02, blendLow: 0.05, blendStem: 0.045,
      pill: { u0: 0.32, u1: 0.42, r: 0.03, depth: 0.0055 },
      vent: { from: [0, 0.05, 0], n: [0.45, 0.8, -0.4], t: [0, 0.5, 0.85], len: 0.03 },
      tip: { r0: 0.064, dome: 0.095, len: 0.11, oval: 1.08 },
      pads: -0.32,
      box: { min: [-0.3, -0.58, -0.26], max: [0.2, 0.28, 0.26] },
      // The polished metal plate on the stem's outer face, and its thin bright rim.
      classify: (SH, x, y, z, nx) => (nx > 0.78 && y < -0.1 ? 1 : 0),
    },
    case: { hw: 0.6, hd: 0.4, r: 0.34, rr: 0.26, H: 0.82, LH: 0.34, dome: 0.05, belly: 0.05, thumb: false, notch: 0.09, led: "dot", ledDrop: 0.09, hinge: 0.3 },
    caseY: -0.5,
    orient: { face: V3(0, 0.1, 1), up: V3(0.05, -1, 0), yaw: 0, show: 0.34, dz: 0 },
    view: 6.4, shield: [0.36, 0.5, 0.34], ring: 0.66,
  },
};

export const FINISHES_XIAOMI = Object.fromEntries(Object.entries(CFG).map(([k, v]) => [k, v.finishes]));

/** Xiaomi / Redmi earbuds. `variant` is the scene id: "xiaomi-redmi-buds-pro" | "xiaomi-redmi-buds-lite" | "xiaomi-buds-pro". */
export function createXiaomiBuds(variant = "xiaomi-redmi-buds-pro", finish) {
  const cfg = CFG[variant] || CFG["xiaomi-redmi-buds-pro"];
  return createStemBuds(cfg, finish);
}
