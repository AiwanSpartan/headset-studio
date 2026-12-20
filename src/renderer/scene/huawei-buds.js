// Procedural Huawei FreeBuds / FreeClip earbuds and cases, shaped from Huawei's published dimensions and product photos
// (no logos or lettering anywhere):
//   huawei-freebuds-pro  FreeBuds Pro 2 / 3 / 4: glossy rounded head with a short squared stem carrying a long touch dimple,
//                        a silicone-tipped nozzle; a wide glossy pebble case with a soft lid.
//   huawei-freebuds5     FreeBuds 5 / 6 / 7: open-fit "Prince Rupert's drop" buds, a round head tapering into a curved tail,
//                        no ear tip; a taller, rounder egg-shaped glossy case.
//   huawei-freebuds-i    FreeBuds 4i / 5i / 6i / SE 2: glossy round-stem buds with silicone tips; a matte, squarer oval case.
//   huawei-freeclip      FreeClip: a ball (speaker) and a bean (battery) joined by a C-shaped bridge that clips round the
//                        earlobe; a matte rounded-square case.
// Real sizes: one unit here is about 55 mm. Buds 5.1 to 5.8 g; cases 34 to 46 g.
// Same API as createSonyBuds (sony-buds.js), so the stage, effects, hotspots and UI drive these unchanged.
// The case wells are cut from the bud shapes themselves, so every bud sits snugly in its own pocket.
import * as THREE from "three";
import { grainTexture } from "./textures.js";
import { ovalDisc, touchPanelMaterial } from "./headphones.js";
import { cached } from "./geo-cache.js";
import { sdfGeometry, surfacePoint, ellipsoid, sphere, capsule, roundBox, roundSlab, smin, smax } from "./sdf.js";

const GRAIN = grainTexture(512, 0.7);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

function canvasTex(size, draw) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  draw(c.getContext("2d"), size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
const grilleTex = (base, hole, step = 9) => canvasTex(128, (x, s) => {
  x.fillStyle = base; x.fillRect(0, 0, s, s);
  x.fillStyle = hole;
  for (let row = 0, y = step / 2; y < s; y += step * 0.87, row++) {
    for (let cx = (row % 2 ? step / 2 : 0) + step / 2; cx < s; cx += step) {
      x.beginPath(); x.arc(cx, y, step * 0.28, 0, Math.PI * 2); x.fill();
    }
  }
});

/* ------------------------------------------------------------------ variants */

const GLOSS = { roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.07 };

const VARIANTS = {
  "huawei-freebuds-pro": {
    body: { color: 0x16171a, ...GLOSS },
    face: { color: 0x0e0f11, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.05 },
    case: { color: 0x181a1d, roughness: 0.24, clearcoat: 0.9, clearcoatRoughness: 0.1 },
    caseLid: { color: 0x181a1d, roughness: 0.24, clearcoat: 0.9, clearcoatRoughness: 0.1 },
    metal: 0x8d9097, tipColor: 0x1f2024, sleeve: 0x2b2c30,
  },
  "huawei-freebuds5": {
    body: { color: 0x1b1c1f, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.05, metalness: 0.12 },
    face: { color: 0x131417, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.04 },
    case: { color: 0x1b1c1f, roughness: 0.2, clearcoat: 0.9, clearcoatRoughness: 0.08, metalness: 0.1 },
    caseLid: { color: 0x1b1c1f, roughness: 0.2, clearcoat: 0.9, clearcoatRoughness: 0.08, metalness: 0.1 },
    metal: 0x9a9da4, tipColor: 0x14151a, sleeve: 0x2b2c30,
  },
  "huawei-freebuds-i": {
    body: { color: 0x17181b, ...GLOSS },
    face: { color: 0x0f1012, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.06 },
    case: { color: 0x1a1c1f, roughness: 0.74, bump: 0.2 },
    caseLid: { color: 0x1a1c1f, roughness: 0.74, bump: 0.2 },
    metal: 0x7d8087, tipColor: 0x212227, sleeve: 0x2b2c30,
  },
  "huawei-freeclip": {
    body: { color: 0x17181b, roughness: 0.2, clearcoat: 0.9, clearcoatRoughness: 0.08 },
    face: { color: 0x0f1012, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.06 },
    bridge: { color: 0x1d1e22, roughness: 0.62, bump: 0.16 },
    case: { color: 0x1c1e21, roughness: 0.7, bump: 0.2 },
    caseLid: { color: 0x1c1e21, roughness: 0.7, bump: 0.2 },
    metal: 0x8a8d93, tipColor: 0x1f2024, sleeve: 0x2b2c30,
  },
};

function mat(o) {
  return new THREE.MeshPhysicalMaterial({
    color: o.color, roughness: o.roughness, metalness: o.metalness || 0, clearcoat: o.clearcoat || 0, clearcoatRoughness: o.clearcoatRoughness ?? 0.5,
    bumpMap: o.bump ? GRAIN : null, bumpScale: o.bump || 0, sheen: o.clearcoat ? 0 : 0.1, sheenColor: new THREE.Color(0x5a5e68), sheenRoughness: 0.7,
  });
}

function materials(v) {
  const V = VARIANTS[v];
  return {
    body: mat(V.body),
    face: mat(V.face),
    bridge: mat(V.bridge || V.body),
    case: mat(V.case),
    caseLid: mat(V.caseLid),
    inner: new THREE.MeshStandardMaterial({ color: 0x08080a, roughness: 0.85 }),
    silicone: new THREE.MeshPhysicalMaterial({ color: V.tipColor, roughness: 0.52, sheen: 0.25, sheenColor: new THREE.Color(0x4a4e58) }),
    sleeve: new THREE.MeshStandardMaterial({ color: V.sleeve, roughness: 0.5 }),
    metal: new THREE.MeshPhysicalMaterial({ color: V.metal, metalness: 0.9, roughness: 0.28, clearcoat: 0.4 }),
    darkGrille: new THREE.MeshStandardMaterial({ map: grilleTex("#2c2e32", "#060607", 7), roughness: 0.7 }),
    driver: new THREE.MeshPhysicalMaterial({ color: 0x9aa0ab, roughness: 0.35, metalness: 0.6, clearcoat: 0.6, iridescence: 0.3 }),
    magnet: new THREE.MeshStandardMaterial({ color: 0x55585f, roughness: 0.3, metalness: 1 }),
  };
}

/* ------------------------------------------------------------------ shared pieces */

/** Silicone ear tip pointing down -X (same construction as sony-buds.js). */
function earTip(M, reg) {
  const g = new THREE.Group();
  const nozzle = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.12, 32).rotateZ(Math.PI / 2), M.inner), "tips");
  nozzle.position.x = -0.04;
  g.add(nozzle);
  const prof = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    prof.push(new THREE.Vector2(0.05 + 0.055 * Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.62), t * 0.14));
  }
  const tip = reg(new THREE.Mesh(new THREE.LatheGeometry(prof, 48).rotateZ(Math.PI / 2), M.silicone), "tips");
  tip.position.x = -0.06;
  g.add(tip);
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.05, 28, 1, true).rotateZ(Math.PI / 2), M.sleeve);
  sleeve.position.x = -0.185;
  const hole = new THREE.Mesh(new THREE.CircleGeometry(0.03, 24).rotateY(-Math.PI / 2), M.inner);
  hole.position.x = sleeve.position.x - 0.02;
  g.add(sleeve, hole);
  return g;
}
function placeTip(tipGroup, from, to) {
  const d = new THREE.Vector3().subVectors(to, from).normalize();
  tipGroup.position.copy(to);
  tipGroup.quaternion.setFromUnitVectors(V3(-1, 0, 0), d);
}
/** A domed touch overlay (see sony-buds.js). */
function touchFace(a, b, dome, side) {
  const t = new THREE.Mesh(ovalDisc(a, b, 2.2, (u, v) => dome * (1 - Math.min(1, u * u + v * v)), { rings: 12, seg: 72 }), touchPanelMaterial([12, 12]));
  t.rotation.y = Math.PI / 2;
  t.userData.part = "touch";
  t.userData.side = side === "R" ? 1 : 0;
  t.renderOrder = 2;
  return t;
}
/** Hold a touch overlay on the surface at `at`, facing n, sunk by `sink` so its rim meets a curved surface. */
function touchHolder(touch, at, n, sink = 0, spin = 0) {
  const holder = new THREE.Group();
  holder.quaternion.setFromUnitVectors(V3(1, 0, 0), n);
  holder.position.copy(at).addScaledVector(n, 0.0015 - sink);
  if (spin) touch.rotation.x = spin;
  holder.add(touch);
  return holder;
}
function driverGroup(M, reg) {
  const g = new THREE.Group();
  const cone = [];
  for (let i = 0; i <= 16; i++) cone.push(new THREE.Vector2(0.012 + (i / 16) * 0.1, -0.018 * Math.pow(1 - i / 16, 1.5)));
  g.add(reg(new THREE.Mesh(new THREE.LatheGeometry(cone, 48).rotateZ(Math.PI / 2), M.driver), "driver"));
  const mag = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.035, 32).rotateZ(Math.PI / 2), M.magnet), "driver");
  mag.position.x = 0.03;
  g.add(mag);
  g.visible = false;
  return g;
}
const faceY = (o, n) => { o.quaternion.setFromUnitVectors(V3(0, 1, 0), n); return o; };
/** A thin disc of radius r and thickness t along axis g, centred at c (for recesses). */
const discAlong = (c, g, r, t, round = 0.004) => (x, y, z) => {
  const vx = x - c.x, vy = y - c.y, vz = z - c.z;
  const a = vx * g.x + vy * g.y + vz * g.z;
  const rad = Math.hypot(vx - g.x * a, vy - g.y * a, vz - g.z * a);
  const dx = rad - r + round, dy = Math.abs(a) - t + round;
  return Math.min(Math.max(dx, dy), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) - round;
};
const cap = (a, b, r) => capsule(a.x, a.y, a.z, b.x, b.y, b.z, r);
/** A smooth taper: chain of spheres along a curve, radius ra to rb (a drop's tail). */
function taperChain(pts, ra, rb, k = 0.04) {
  const n = pts.length;
  const sp = pts.map((p, i) => sphere(p.x, p.y, p.z, ra + (rb - ra) * (i / (n - 1))));
  return (x, y, z) => { let d = sp[0](x, y, z); for (let i = 1; i < n; i++) d = smin(d, sp[i](x, y, z), k); return d; };
}
/** A flat ribbon bent along a polyline in XY (the FreeClip's C-bridge): thickness t, width w along Z, rounded by r. */
function ribbonXY(pts, t, w, r) {
  return (x, y, z) => {
    let d = 1e9;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      const bx = b.x - a.x, by = b.y - a.y, px = x - a.x, py = y - a.y;
      const h = Math.max(0, Math.min(1, (px * bx + py * by) / (bx * bx + by * by)));
      d = Math.min(d, Math.hypot(px - bx * h, py - by * h));
    }
    const dx = d - (t - r), dz = Math.abs(z) - (w - r);
    return Math.min(Math.max(dx, dz), 0) + Math.hypot(Math.max(dx, 0), Math.max(dz, 0)) - r;
  };
}
const arcPts = (cx, cy, R, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * (i / n); return V3(cx + R * Math.cos(a), cy + R * Math.sin(a), 0); });

/* ------------------------------------------------------------------ buds: shapes */

const STEP_BUD = 0.0056;

// FreeBuds Pro: a rounded head with a flat outer face, a short squared stem hanging from it, a nozzle at the front.
function proShape() {
  // A slimmer head (the published width includes the ear tip), a flat outer face flush with a squared stem.
  const head = (x, y, z) => smax(ellipsoid(-0.02, 0.06, 0.0, 0.155, 0.165, 0.17)(x, y, z), x - 0.115, 0.06);
  const stemC = V3(0.04, -0.15, 0.03);
  const stem = roundBox(stemC.x, stemC.y, stemC.z, 0.075, 0.15, 0.075, 0.04);
  const sA = V3(-0.1, 0.03, 0.04), sB = V3(-0.2, 0.0, 0.05);
  const nozzle = cap(sA, sB, 0.05);
  const base = (x, y, z) => smin(smin(head(x, y, z), stem(x, y, z), 0.06), nozzle(x, y, z), 0.045);
  // The long touch dimple on the outer face of the stem.
  const dimC = V3(stemC.x + 0.075 + 0.02, 0, stemC.z);
  const dimple = cap(V3(dimC.x, -0.25, dimC.z), V3(dimC.x, -0.08, dimC.z), 0.034);
  const f = (x, y, z) => smax(base(x, y, z), -dimple(x, y, z), 0.012);
  const dir = sB.clone().sub(sA).normalize();
  const tipCut = cap(sB, sB.clone().addScaledVector(dir, 0.12), 0.085);
  const cut = (x, y, z) => Math.min(f(x, y, z), tipCut(x, y, z));
  return { f, cut, sA, sB, dimAt: V3(stemC.x + 0.075 - 0.003, -0.165, stemC.z), micAt: V3(0.04, -0.3, 0.03), dimLen: 0.085, ventAt: V3(0.113, 0.12, 0.0), min: [-0.34, -0.42, -0.3], max: [0.2, 0.3, 0.3] };
}

// FreeBuds 5: a droplet. A round head (flat-ish outer face) running into a thin curved tail, no tip.
function fb5Shape() {
  const bulb = ellipsoid(0.0, 0.1, 0.0, 0.16, 0.19, 0.2);
  const tail = taperChain([V3(0, 0.05, 0.02), V3(0.005, -0.04, 0.045), V3(0.012, -0.13, 0.07), V3(0.02, -0.21, 0.085), V3(0.025, -0.28, 0.09)], 0.12, 0.034, 0.05);
  const base = (x, y, z) => {
    let d = smin(bulb(x, y, z), tail(x, y, z), 0.09);
    d = smax(d, x - 0.125, 0.07); // the gentle outer face
    d = smax(d, -x - 0.1, 0.05); // the inner face that rests in the ear
    return d;
  };
  // A shallow round pocket on the inner face for the speaker mesh.
  const G = V3(-0.1, 0.1, 0.03), gDir = V3(-1, 0, 0);
  const pocket = discAlong(G, gDir, 0.075, 0.01);
  const f = (x, y, z) => smax(base(x, y, z), -pocket(x, y, z), 0.005);
  return { f, cut: f, G, gDir, micAt: V3(0.03, -0.27, 0.095), min: [-0.26, -0.4, -0.3], max: [0.2, 0.34, 0.32] };
}

// FreeBuds 5i / 6i: a rounder head with a short round stem, a nozzle with a tip.
function iShape() {
  const head = (x, y, z) => smax(ellipsoid(-0.02, 0.05, 0.0, 0.17, 0.17, 0.185)(x, y, z), x - 0.12, 0.08);
  const sA0 = V3(0.02, -0.03, 0.03), sB0 = V3(0.03, -0.17, 0.05);
  const stem = cap(sA0, sB0, 0.075);
  const sA = V3(-0.1, 0.03, 0.04), sB = V3(-0.2, 0.0, 0.05);
  const nozzle = cap(sA, sB, 0.052);
  const base = (x, y, z) => smin(smin(head(x, y, z), stem(x, y, z), 0.08), nozzle(x, y, z), 0.05);
  // A small oval touch area on the stem's outer side.
  const pk = V3(0.1, -0.09, 0.045);
  const pocket = cap(V3(pk.x, -0.13, pk.z), V3(pk.x, -0.05, pk.z), 0.026);
  const f = (x, y, z) => smax(base(x, y, z), -pocket(x, y, z), 0.01);
  const dir = sB.clone().sub(sA).normalize();
  const tipCut = cap(sB, sB.clone().addScaledVector(dir, 0.12), 0.085);
  const cut = (x, y, z) => Math.min(f(x, y, z), tipCut(x, y, z));
  return { f, cut, sA, sB, dimAt: V3(0.09, -0.09, 0.045), micAt: V3(0.03, -0.25, 0.05), ventAt: V3(0.117, 0.14, 0.03), min: [-0.32, -0.38, -0.3], max: [0.2, 0.3, 0.3] };
}

// FreeClip: the acoustic ball (outer side), the comfort bean (inner side), and the C-shaped bridge under them.
const CLIP = { ballC: V3(0.135, 0.0, 0.0), ballR: 0.11, beanC: V3(-0.135, 0.0, 0.0), beanRx: 0.13, beanRy: 0.14, beanRz: 0.138 };
function clipParts() {
  const { ballC, ballR, beanC, beanRx, beanRy, beanRz } = CLIP;
  const ballF = (x, y, z) => smax(ellipsoid(ballC.x, ballC.y, ballC.z, ballR, ballR, ballR)(x, y, z), ballC.x - 0.092 - x, 0.04); // a flatter inner face
  const beanF = ellipsoid(beanC.x, beanC.y, beanC.z, beanRx, beanRy, beanRz);
  // One smooth thin C: up out of the ball, over in a semicircle, down into the bean.
  const lx = ballC.x - 0.012, rx = beanC.x + 0.025;
  const cx = (lx + rx) / 2, R = (lx - rx) / 2, cy = 0.2;
  const bridgePts = [V3(lx, 0.04, 0), ...arcPts(cx, cy, R, 0, Math.PI, 32).map((p) => V3(p.x, p.y, 0)), V3(rx, 0.04, 0)];
  const bridge = ribbonXY(bridgePts, 0.027, 0.032, 0.025);
  return { ballF, beanF, bridge, bridgePts, top: cy + R + 0.027 };
}
function clipShape() {
  const { ballF, beanF, bridge, bridgePts, top } = clipParts();
  const f = (x, y, z) => smin(smin(ballF(x, y, z), beanF(x, y, z), 0.03), bridge(x, y, z), 0.02);
  return { f, cut: f, ballF, beanF, bridge, bridgePts, top, ...CLIP, micAt: V3(-0.135, -0.04, 0.136), min: [-0.3, -0.2, -0.18], max: [0.3, 0.4, 0.18] };
}

const SHAPES = { "huawei-freebuds-pro": proShape, "huawei-freebuds5": fb5Shape, "huawei-freebuds-i": iShape, "huawei-freeclip": clipShape };

/* ------------------------------------------------------------------ buds: parts */

function micDot(M, r = 0.011) {
  const m = M.inner.clone();
  m.emissive = new THREE.Color(0);
  return new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.004, 18), m);
}

function budPro(side, M, reg, S, v) {
  const geo = cached(`huawei-${v}-bud`, () => sdfGeometry(S.f, S.min, S.max, STEP_BUD));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.body), "touch");
  // The touch dimple: a smooth dark overlay set into the stem face.
  const touch = touchFace(0.03, S.dimLen, 0.0, side);
  const holder = touchHolder(touch, V3(S.dimAt.x - 0.003, S.dimAt.y, S.dimAt.z), V3(1, 0, 0), 0.0);
  // A thin metal ring round the nozzle root (the Pro's brushed collar).
  const collar = reg(new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.006, 10, 40).rotateY(Math.PI / 2), M.metal), "tips");
  const dir = S.sB.clone().sub(S.sA).normalize();
  collar.position.copy(S.sA).addScaledVector(dir, 0.07);
  collar.quaternion.setFromUnitVectors(V3(1, 0, 0), dir);
  // Microphone at the stem's foot, and a vent on the head's front.
  const mic = micDot(M, 0.012);
  mic.position.copy(S.micAt);
  mic.position.y += 0.002;
  reg(mic, "mics");
  const vent = micDot(M, 0.0075);
  vent.rotation.z = Math.PI / 2;
  vent.position.copy(S.ventAt);
  reg(vent, "mics");
  const tipGroup = earTip(M, reg);
  placeTip(tipGroup, S.sA, S.sB);
  tipGroup.scale.setScalar(0.75);
  const drv = driverGroup(M, reg);
  drv.position.set(-0.08, 0.04, 0);
  g.add(head, holder, collar, mic, vent, tipGroup, drv);
  return { group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMat: mic.material, micAt: S.micAt, tipBase: tipGroup.position.x, drvBase: drv.position.x };
}

function budFb5(side, M, reg, S, v) {
  const geo = cached(`huawei-${v}-bud`, () => sdfGeometry(S.f, S.min, S.max, STEP_BUD));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.body), "touch");
  const touch = touchFace(0.09, 0.12, 0.0, side);
  const outer = surfacePoint(S.f, V3(0.0, 0.1, 0.0), V3(1, 0, 0), 0.4);
  const holder = touchHolder(touch, outer, V3(1, 0, 0), 0.0);
  // The speaker mesh in its pocket on the inner face; it sits where an ear tip would be, so it slides out when exploded.
  const tipGroup = new THREE.Group();
  const grille = reg(faceY(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.006, 40), M.darkGrille), S.gDir), "tips");
  grille.position.set(0, 0, 0);
  const rim = reg(faceY(new THREE.Mesh(new THREE.TorusGeometry(0.073, 0.005, 10, 48).rotateX(Math.PI / 2), M.metal), S.gDir), "tips");
  tipGroup.add(grille, rim);
  tipGroup.position.copy(S.G).addScaledVector(S.gDir, -0.004);
  const mic = micDot(M, 0.01);
  mic.rotation.z = Math.PI / 2;
  mic.position.set(S.micAt.x + 0.0, S.micAt.y, S.micAt.z);
  mic.quaternion.setFromUnitVectors(V3(0, 1, 0), V3(0.2, -0.95, 0.2).normalize());
  mic.position.copy(S.micAt);
  reg(mic, "mics");
  const drv = driverGroup(M, reg);
  drv.position.set(-0.04, 0.1, 0.03);
  g.add(head, holder, tipGroup, mic, drv);
  return { group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMat: mic.material, micAt: S.micAt, tipBase: tipGroup.position.x, drvBase: drv.position.x };
}

function budI(side, M, reg, S, v) {
  const geo = cached(`huawei-${v}-bud`, () => sdfGeometry(S.f, S.min, S.max, STEP_BUD));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.body), "touch");
  const touch = touchFace(0.026, 0.075, 0.0, side);
  const holder = touchHolder(touch, V3(S.dimAt.x - 0.004, S.dimAt.y, S.dimAt.z), V3(1, 0, 0), 0.0);
  const mic = micDot(M, 0.011);
  mic.position.copy(S.micAt);
  mic.position.y += 0.003;
  reg(mic, "mics");
  const vent = micDot(M, 0.007);
  vent.rotation.z = Math.PI / 2;
  vent.position.copy(S.ventAt);
  reg(vent, "mics");
  const tipGroup = earTip(M, reg);
  placeTip(tipGroup, S.sA, S.sB);
  tipGroup.scale.setScalar(0.75);
  const drv = driverGroup(M, reg);
  drv.position.set(-0.08, 0.04, 0);
  g.add(head, holder, mic, vent, tipGroup, drv);
  return { group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMat: mic.material, micAt: S.micAt, tipBase: tipGroup.position.x, drvBase: drv.position.x };
}

function budClip(side, M, reg, S, v) {
  // Two finishes in one mesh: glossy ball and bean, a soft-touch bridge.
  const classify = (x, y, z) => (S.bridge(x, y, z) < Math.min(S.ballF(x, y, z), S.beanF(x, y, z)) - 0.004 ? 1 : 0);
  const geo = cached(`huawei-${v}-bud`, () => sdfGeometry(S.f, S.min, S.max, STEP_BUD, { classify }));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, [M.body, M.bridge]), "touch");
  // Touch pad on the ball's outer face.
  const touch = touchFace(0.07, 0.07, 0.0, side);
  const outer = surfacePoint(S.f, V3(S.ballC.x, S.ballC.y, S.ballC.z), V3(1, 0, 0), 0.4);
  const holder = touchHolder(touch, outer, V3(1, 0, 0), 0.004);
  // The sound outlet on the ball's inner face: a small mesh disc and a ring, tied to the "tips" part.
  const tipGroup = new THREE.Group();
  const inner = surfacePoint(S.f, V3(S.ballC.x, S.ballC.y, S.ballC.z), V3(-1, 0, 0), 0.4);
  const grille = reg(faceY(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.006, 36), M.darkGrille), V3(1, 0, 0)), "tips");
  const rim = reg(faceY(new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.005, 10, 40).rotateX(Math.PI / 2), M.metal), V3(1, 0, 0)), "tips");
  tipGroup.add(grille, rim);
  tipGroup.position.copy(inner);
  // Microphone on the bean's front, and two gold charging contacts at its foot (they sit in the well).
  const mic = micDot(M, 0.008);
  mic.position.copy(S.micAt);
  mic.quaternion.setFromUnitVectors(V3(0, 1, 0), V3(0, 0, 1));
  reg(mic, "mics");
  const contacts = [];
  for (const dx of [-0.03, 0.03]) {
    const c = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.006, 20), M.metal), "tips");
    const y = -S.beanRy * Math.sqrt(Math.max(0, 1 - (dx / S.beanRx) ** 2)) + 0.002;
    c.position.set(S.beanC.x + dx, y, 0);
    contacts.push(c);
  }
  const drv = driverGroup(M, reg);
  drv.position.set(S.ballC.x - 0.05, S.ballC.y, 0);
  g.add(head, holder, tipGroup, mic, drv, ...contacts);
  return { group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMat: mic.material, micAt: S.micAt, tipBase: tipGroup.position.x, drvBase: drv.position.x };
}

const BUDS = { "huawei-freebuds-pro": budPro, "huawei-freebuds5": budFb5, "huawei-freebuds-i": budI, "huawei-freeclip": budClip };

/* ------------------------------------------------------------------ cases */

// Plan half-width/depth, plan corner radius, edge rounding, height, lid height, lid dome. `pose` seats each bud:
// position (x out from the centre, y above the deck, z), `face` is where the bud's outer face points and `down`
// where its stem points, both for the right bud (the left mirrors it). The wells are cut from the bud's own shape.
const CASES = {
  "huawei-freebuds-pro": {
    // 65.9 x 46.9 x 24.5 mm: a smooth glossy pebble, the lid roughly the top 40%.
    hw: 0.599, hd: 0.223, r: 0.223, rr: 0.17, H: 0.853, LH: 0.34, dome: 0.03, notch: true, led: "dot", margin: 0.016, button: true,
    pose: { x: 0.18, y: -0.03, z: 0.0, face: [-0.93, -0.25, 0.12], down: [0, -1, 0.1] }, view: 7.2,
  },
  "huawei-freebuds5": {
    hw: 0.62, hd: 0.33, r: 0.33, rr: 0.3, H: 1.0, LH: 0.36, dome: 0.09, notch: true, led: "dot", margin: 0.016, button: false,
    pose: { x: 0.27, y: 0.14, z: 0.0, face: [0.45, 0.3, 0.84], down: [0.0, -0.9, 0.3] }, view: 7.4,
  },
  "huawei-freebuds-i": {
    // 61.8 x 48.2 x 27.0 mm: a deep rounded bowl with a shallow domed lid, matte.
    hw: 0.562, hd: 0.245, r: 0.245, rr: 0.225, H: 0.876, LH: 0.3, dome: 0.05, notch: true, led: "dot", margin: 0.016, button: true,
    pose: { x: 0.15, y: 0.02, z: 0.0, face: [-0.93, -0.15, 0.12], down: [0, -1, 0.1] }, view: 7.0,
  },
  "huawei-freeclip": {
    // 59.7 x 51.95 x 27.35 mm (read as wide x tall x deep): a hemispherical bowl under a shallow lid.
    hw: 0.543, hd: 0.249, r: 0.249, rr: 0.235, H: 0.945, LH: 0.4, dome: 0.03, notch: true, led: "dot", margin: 0.014, button: false,
    pose: { x: 0.255, y: 0.02, z: 0.0, face: [1, 0, 0], down: [0, -1, 0] }, view: 7.2,
  },
};
const STEP_CASE = 0.0078;
const CASE_Y = -1.0;
const DECK_DROP = 0.03; // the deck sits this far below the rim of the base

/** Rotation taking the bud's local axes (x out, y up) to the pose: local +x -> face, local -y -> down (right bud). */
function poseRotation(C, dir) {
  const fx = V3(...C.pose.face).normalize();
  const dn = V3(...C.pose.down);
  const up = dn.clone().negate();
  up.addScaledVector(fx, -up.dot(fx)).normalize();
  const bz = new THREE.Vector3().crossVectors(fx, up);
  const m = new THREE.Matrix4().makeBasis(fx, up, bz);
  if (dir < 0) {
    // Mirror through the x = 0 plane: E_L = Mirror * E_R * Mirror.
    const mir = new THREE.Matrix4().makeScale(-1, 1, 1);
    m.premultiply(mir).multiply(mir);
  }
  return new THREE.Quaternion().setFromRotationMatrix(m);
}
/** The pose of one bud in case coordinates, and the matrix mapping the bud's own space into the case's. */
function budPlacement(C, HB, side) {
  const dir = side === "R" ? 1 : -1;
  const pos = V3(dir * C.pose.x, HB - DECK_DROP + C.pose.y, C.pose.z);
  const quat = poseRotation(C, dir);
  return { dir, pos, quat, matrix: new THREE.Matrix4().compose(pos, quat, V3(dir, 1, 1)) };
}
function wellFields(v, S, C, HB) {
  const mk = (side) => {
    const e = budPlacement(C, HB, side).matrix.clone().invert().elements;
    const [b0, b1, b2, , b4, b5, b6, , b8, b9, b10, , b12, b13, b14] = e;
    return (x, y, z) => {
      const lx = b0 * x + b4 * y + b8 * z + b12, ly = b1 * x + b5 * y + b9 * z + b13, lz = b2 * x + b6 * y + b10 * z + b14;
      const rr = Math.hypot(lx, ly, lz);
      return rr > 0.7 ? rr - 0.66 : S.cut(lx, ly, lz);
    };
  };
  const L = mk("L"), R = mk("R");
  return (x, y, z) => Math.min(L(x, y, z), R(x, y, z)) - C.margin;
}

function caseShapes(v, S) {
  const C = CASES[v];
  const { hw, hd, r, rr, H, LH, dome } = C;
  const HB = H - LH, T = 0.036, g = 0.005;
  const slab = roundSlab(hw, hd, r, 0, H, rr);
  const outer = (x, y, z) => slab(x, y, z) - (dome ? dome * Math.max(0, Math.min(1, (y - HB) / LH)) * Math.max(0, 1 - (x / hw) ** 2) : 0);
  const cavity = roundSlab(hw - T, hd - T, Math.max(0.03, r - T), HB - 0.2, H - T - 0.01, Math.max(0.02, rr - T));
  const deck = roundSlab(hw - T, hd - T, Math.max(0.03, r - T), HB - DECK_DROP, HB + 0.2, 0.01);
  const wells = wellFields(v, S, C, HB);
  const notch = roundBox(0, HB - g, hd, 0.075, 0.011, 0.03, 0.009);
  const base = (x, y, z) => {
    let d = smax(outer(x, y, z), y - (HB - g), 0.022);
    d = smax(d, -deck(x, y, z), 0.022);
    d = smax(d, -Math.max(wells(x, y, z), outer(x, y, z) + 0.045), 0.012); // never cut through the skin
    if (C.notch) d = smax(d, -notch(x, y, z), 0.004);
    return d;
  };
  const lid = (x, y, z) => smax(smax(outer(x, y, z), HB + g - y, 0.024), -cavity(x, y, z), 0.026);
  return { C, HB, outer, base, lid };
}

function buildCase(v, S, M, reg) {
  const SH = caseShapes(v, S);
  const { hw, hd, H } = SH.C;
  const HB = SH.HB;
  const classify = (x, y, z) => (SH.outer(x, y, z) < -0.027 ? 1 : 0);
  const pad = 0.03;
  const baseGeo = cached(`huawei-${v}-case`, () => sdfGeometry(SH.base, [-hw - pad, -pad, -hd - pad], [hw + pad, HB + 0.02, hd + pad], STEP_CASE, { classify }));
  const lidGeo = cached(`huawei-${v}-lid`, () => sdfGeometry(SH.lid, [-hw - pad, HB - 0.02, -hd - pad], [hw + pad, H + SH.C.dome + 0.05, hd + pad], STEP_CASE, { classify }).translate(0, -HB, hd));
  const caseGroup = new THREE.Group();
  caseGroup.position.y = CASE_Y;
  const base = reg(new THREE.Mesh(baseGeo, [M.case, M.inner]), "case");
  const lid = reg(new THREE.Mesh(lidGeo, [M.caseLid, M.inner]), "case");
  caseGroup.add(base);
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, HB, -hd);
  lidPivot.add(lid);
  lidPivot.rotation.x = -1.9; // starts open, as the live model does
  caseGroup.add(lidPivot);
  // The single front LED dot, on the base just under the seam.
  const ledMat = new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false });
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.011, 14, 10), ledMat);
  dot.scale.z = 0.4;
  dot.position.set(0, HB * 0.62, hd + 0.001);
  dot.userData.part = "case";
  caseGroup.add(dot);
  // The small pairing button in the case's right wall.
  if (SH.C.button) {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.01, 20).rotateZ(Math.PI / 2), M.metal.clone());
    b.position.set(hw - 0.002, HB * 0.4, 0);
    b.userData.part = "case";
    caseGroup.add(b);
  }
  return { caseGroup, lidPivot, leds: [dot], HB, D: hd * 2, C: SH.C };
}

/* ------------------------------------------------------------------ assembly + behaviour */

/**
 * Huawei earbuds. `variant`: "huawei-freebuds-pro" | "huawei-freebuds5" | "huawei-freebuds-i" | "huawei-freeclip"
 * (the scene ids).
 */
export function createHuaweiBuds(variant = "huawei-freebuds-pro") {
  if (!VARIANTS[variant]) variant = "huawei-freebuds-pro";
  const M = materials(variant);
  const S = SHAPES[variant]();
  const partMats = {};
  const root = new THREE.Group();
  root.name = variant;
  const reg = (mesh, part) => {
    mesh.userData.part = part;
    mesh.castShadow = true;
    // Per-mesh copies so hover highlights stay on their part (some meshes carry several materials).
    const copy = (m) => { const c = m.clone(); if (m.customProgramCacheKey !== THREE.Material.prototype.customProgramCacheKey) { c.onBeforeCompile = m.onBeforeCompile; c.customProgramCacheKey = m.customProgramCacheKey; } return c; };
    mesh.material = Array.isArray(mesh.material) ? mesh.material.map(copy) : copy(mesh.material);
    for (const m of [mesh.material].flat()) (partMats[part] ||= new Set()).add(m);
    return mesh;
  };

  const { caseGroup, lidPivot, leds, HB, D, C } = buildCase(variant, S, M, reg);
  root.add(caseGroup);

  const sides = {};
  const rest = {};
  for (const side of ["L", "R"]) {
    const P = budPlacement(C, HB, side);
    const sideGroup = new THREE.Group();
    const mount = new THREE.Group();
    const bud = BUDS[variant](side, M, reg, S, variant);
    bud.group.scale.x = P.dir; // mirror the left bud
    mount.add(bud.group);
    mount.quaternion.copy(P.quat);
    sideGroup.add(mount);
    sideGroup.position.set(P.pos.x, CASE_Y + P.pos.y, P.pos.z);
    rest[side] = sideGroup.position.clone();
    root.add(sideGroup);
    sides[side] = { ...bud, sideGroup, mount };
  }
  root.position.y = 0.1;
  root.scale.setScalar(1.15);

  const tipSlide = variant === "huawei-freeclip" || variant === "huawei-freebuds5" ? 0.3 : 0.12; // ear tips slide off just a little
  const tmpColor = new THREE.Color();
  const hl = {};
  let explode = 0, explodeTarget = 0;
  let lidOpen = 1, lidTarget = 1;
  let ledMode = "off";
  const ledColor = new THREE.Color(0xffffff);
  let micGlow = 0, micTarget = 0;
  let thump = 0;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const touchPanels = [sides.L.touch, sides.R.touch];
  const micMats = new Set([sides.L.micMat, sides.R.micMat]);

  const api = {
    root, sides, parts: partMats,
    touchPanel: sides.R.touch, touchPanels,
    gestureMode: "tap",
    pickables: [],
    accent: new THREE.Color(0x5aa9ff),
    hover: null,
    baseY: 0.1,
    shieldScale: [0.34, 0.36, 0.38],
    ringScale: 0.62,
    views: {
      home: { az: 0.45, polar: 1.28, r: C.view },
      sound: { az: 0.45, polar: 1.28, r: C.view },
      controls: { az: 1.2, polar: 1.32, r: C.view - 1.4 },
      device: { az: -0.25, polar: 1.12, r: C.view - 0.4 },
      explode: { az: 0.6, polar: 1.15, r: C.view + 1.4 },
      minR: 3.2, maxR: 12,
    },
    anchors: {
      touch: () => sides.R.touch.localToWorld(V(0, 0.06, 0)),
      mics: () => sides.L.head.localToWorld(sides.L.micAt.clone()),
      tips: () => sides.R.tipGroup.localToWorld(V(-0.22, 0, 0)),
      case: () => caseGroup.localToWorld(V(0.42, HB * 0.6, D / 2)),
      driver: () => sides.R.driverGroup.localToWorld(V(0, 0.09, 0)),
    },
    setExplode(on) { explodeTarget = on ? 1 : 0; },
    toggleSwivel() { lidTarget = lidTarget ? 0 : 1; },
    setExtend() {},
    setLed(mode, color) { ledMode = mode; if (color) ledColor.set(color); },
    setMicGlow(on) { micTarget = on ? 1 : 0; },
    thump(v = 1) { thump = Math.max(thump, v); },
    ripple(uv, time, panel) { (panel || api.touchPanel).material.uniforms.uRipple.value.set(uv.x, uv.y, time); },
    swipe(dx, dy, time) { api.touchPanel.material.uniforms.uSwipe.value.set(dx, dy, 0, time); },
    get exploded() { return explode; },

    update(dt, t, s) {
      const k = 1 - Math.pow(0.0015, dt);
      explode += (explodeTarget - explode) * k * 0.9;
      const e = easeInOut(explode);
      lidOpen += (Math.max(lidTarget, e) - lidOpen) * k * 0.7;
      lidPivot.rotation.x = -1.9 * easeInOut(lidOpen);
      for (const side of ["L", "R"]) {
        const sd = sides[side];
        const dir = side === "R" ? 1 : -1;
        const bob = Math.sin(t * 1.1 + (dir > 0 ? 0 : 1.7)) * 0.03 * e;
        const p = rest[side];
        sd.sideGroup.position.set(p.x + dir * 0.3 * e, p.y + 0.45 * e + bob, p.z);
        sd.tipGroup.position.x = sd.tipBase - tipSlide * e;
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
      leds.forEach((m) => {
        let on = 0;
        if (ledMode === "connected") on = 0.9;
        else if (ledMode === "pairing") on = Math.sin(t * 12) > 0 ? 1 : 0;
        else if (ledMode === "charging") on = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2));
        m.material.color.copy(ledColor).multiplyScalar(on * 3);
      });
    },
  };
  root.traverse((o) => { if (o.isMesh && o.userData.part) api.pickables.push(o); });
  api.pickables.push(...touchPanels.filter((p) => !api.pickables.includes(p)));
  return api;
}

const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
