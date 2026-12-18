// Procedural Sony true-wireless earbuds and cases (second batch), shaped from product photos and spec sheets
// (no logos or lettering anywhere):
//   sony-wfxm3          WF-1000XM3 (2019): long oval pill bud, big flat glossy touch disc ringed by a copper rim,
//                       a copper-ringed mic, angled nozzle with a silicone tip; a big rounded-box case.
//   sony-linkbuds-ring  LinkBuds WF-L900 (2022): a figure-eight of an open ring driver (a doughnut with a real
//                       hole) and a bulb for the electronics, a rubber fitting-support loop round the ring;
//                       small round pebble case.
//   sony-linkbuds-open  LinkBuds Open WF-L910 (2024): a smaller open ring on a short body wrapped in a silicone
//                       sleeve, with an air-filled hook that loops over the ear; smaller pebble case.
//   sony-linkbuds-fit   LinkBuds Fit WF-LS910N (2024): an in-ear matte bean with a nozzle, mesh grille and
//                       silicone tip, plus a soft supporter wing; pebble case, matte base and glossy lid.
//   sony-wfc700n        WF-C700N (2023): a stemless oval bud with a big round physical button, one mic slot
//                       and a silicone tip; slim textured pill-shaped case.
// Real sizes: one unit here is about 55 mm. Buds 4 to 8.5 g; cases 31 to 79 g.
// Same API as createSonyBuds (sony-buds.js), so the stage, effects, hotspots and UI drive these unchanged.
// The case wells are cut from the bud shapes themselves, so every bud sits snugly in its own pocket.
import * as THREE from "three";
import { grainTexture } from "./textures.js";
import { ovalDisc, touchPanelMaterial } from "./headphones.js";
import { cached } from "./geo-cache.js";
import { sdfGeometry, surfacePoint, ellipsoid, sphere, capsule, roundCylX, roundBox, roundSlab, smin, smax } from "./sdf.js";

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
const grilleTex = (base, hole, step = 9) => canvasTex(128, (x, s) => {
  x.fillStyle = base; x.fillRect(0, 0, s, s);
  x.fillStyle = hole;
  for (let row = 0, y = step / 2; y < s; y += step * 0.87, row++) {
    for (let cx = (row % 2 ? step / 2 : 0) + step / 2; cx < s; cx += step) {
      x.beginPath(); x.arc(cx, y, step * 0.28, 0, Math.PI * 2); x.fill();
    }
  }
});
// A button face: fine concentric ridges so the big C700N button reads as a pressable part.
const buttonTex = () => canvasTex(128, (x, s) => {
  x.fillStyle = "#26272b"; x.fillRect(0, 0, s, s);
  x.strokeStyle = "#1b1c1f"; x.lineWidth = 1.4;
  for (let r = 6; r < s / 2; r += 7) { x.beginPath(); x.arc(s / 2, s / 2, r, 0, Math.PI * 2); x.stroke(); }
});

/* ------------------------------------------------------------------ variants */

const COPPER = { color: 0xc58b62, metalness: 0.9, roughness: 0.3 };

const VARIANTS = {
  "sony-wfxm3": {
    body: { color: 0x1a1b1e, roughness: 0.6, bump: 0.12 },
    face: { color: 0x0d0e10, roughness: 0.22, clearcoat: 0.9, clearcoatRoughness: 0.1 },
    case: { color: 0x1b1c1f, roughness: 0.66, bump: 0.2 },
    caseLid: { color: 0x6b4a36, roughness: 0.4, metalness: 0.75 }, // the copper-toned lid
    tip: "silicone", sleeve: 0x2b2c30, tipColor: 0x1d1e21,
  },
  "sony-linkbuds-ring": {
    body: { color: 0x2c2d31, roughness: 0.78, bump: 0.22 },
    face: { color: 0x2c2d31, roughness: 0.78, bump: 0.22 },
    case: { color: 0x303135, roughness: 0.78, bump: 0.24 },
    tip: "support", tipColor: 0x232427,
  },
  "sony-linkbuds-open": {
    body: { color: 0x25262a, roughness: 0.72, bump: 0.18 },
    face: { color: 0x25262a, roughness: 0.72, bump: 0.18 },
    case: { color: 0x2a2b2f, roughness: 0.74, bump: 0.22 },
    tip: "support", tipColor: 0x1f2023,
  },
  "sony-linkbuds-fit": {
    body: { color: 0x1d1e21, roughness: 0.74, bump: 0.16 },
    face: { color: 0x1d1e21, roughness: 0.74, bump: 0.16 },
    case: { color: 0x202124, roughness: 0.8, bump: 0.2 },
    caseLid: { color: 0x131417, roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.22 },
    tip: "silicone", sleeve: 0x2b2c30, tipColor: 0x232428,
  },
  "sony-wfc700n": {
    body: { color: 0x1c1d20, roughness: 0.7, bump: 0.18 },
    face: { color: 0x1c1d20, roughness: 0.7, bump: 0.18 },
    case: { color: 0x1d1e21, roughness: 0.82, bump: 0.34 },
    tip: "silicone", sleeve: 0x2b2c30, tipColor: 0x222327,
  },
};

function mat(o) {
  return new THREE.MeshPhysicalMaterial({
    color: o.color, roughness: o.roughness, metalness: o.metalness || 0, clearcoat: o.clearcoat || 0, clearcoatRoughness: o.clearcoatRoughness ?? 0.5,
    bumpMap: o.bump ? GRAIN : null, bumpScale: o.bump || 0, sheen: 0.1, sheenColor: new THREE.Color(0x5a5e68), sheenRoughness: 0.7,
  });
}
/** One material with two finishes, blended per vertex by the geometry's aMix attribute (see sony-buds.js). */
function twoTone(base, alt) {
  const m = base.clone();
  const c2 = new THREE.Color(alt.color);
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uColor2 = { value: c2 };
    sh.uniforms.uRough2 = { value: alt.roughness };
    sh.uniforms.uCoat2 = { value: alt.clearcoat ?? 0 };
    sh.vertexShader = "attribute float aMix;\nvarying float vMix;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvMix = aMix;");
    sh.fragmentShader = "uniform vec3 uColor2;\nuniform float uRough2;\nuniform float uCoat2;\nvarying float vMix;\n" + sh.fragmentShader
      .replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, uColor2, vMix);")
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, uRough2, vMix);")
      .replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat = mix(material.clearcoat, uCoat2, vMix);\n#endif");
  };
  m.customProgramCacheKey = () => "twoTone";
  return m;
}

function materials(v) {
  const V = VARIANTS[v];
  return {
    body: mat(V.body),
    face: mat(V.face),
    shell: twoTone(mat(V.body), V.face),
    case: mat(V.case),
    caseLid: V.caseLid ? mat(V.caseLid) : mat(V.case),
    inner: new THREE.MeshStandardMaterial({ color: 0x08080a, roughness: 0.85 }),
    silicone: new THREE.MeshPhysicalMaterial({ color: V.tipColor, roughness: 0.52, sheen: 0.25, sheenColor: new THREE.Color(0x4a4e58) }),
    support: new THREE.MeshStandardMaterial({ color: V.tipColor, roughness: 0.78 }),
    sleeve: new THREE.MeshStandardMaterial({ color: V.sleeve || 0x2b2c30, roughness: 0.5 }),
    copper: new THREE.MeshPhysicalMaterial({ ...COPPER }),
    darkGrille: new THREE.MeshStandardMaterial({ map: grilleTex("#2c2e32", "#060607", 7), roughness: 0.7 }),
    button: new THREE.MeshStandardMaterial({ map: buttonTex(), roughness: 0.62, bumpMap: GRAIN, bumpScale: 0.1 }),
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
function touchHolder(touch, at, n, sink = 0) {
  const holder = new THREE.Group();
  holder.quaternion.setFromUnitVectors(V3(1, 0, 0), n);
  holder.position.copy(at).addScaledVector(n, 0.0015 - sink);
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
/** A ring (torus) about the X axis through c: radius R, with an elliptical section radial `a` and axial `b`. */
const ringX = (cx, cy, cz, R, a, b) => (x, y, z) => {
  const q = Math.hypot(y - cy, z - cz) - R;
  return (Math.hypot(q / a, (x - cx) / b) - 1) * Math.min(a, b);
};
/** A tube along a smooth curve through the given points (the fitting supports, hooks and wings). */
function tubeAlong(points, radius, material, closed = false, seg = 64) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => V3(...p)), closed, "centripetal");
  return new THREE.Mesh(new THREE.TubeGeometry(curve, seg, radius, 14, closed), material);
}
/** Distance to a capsule along a segment, taking points rather than numbers. */
const cap = (a, b, r) => capsule(a.x, a.y, a.z, b.x, b.y, b.z, r);

/* ------------------------------------------------------------------ buds: shapes */

const STEP_BUD = 0.0058;

// WF-1000XM3: a long, smooth oval pill (clearly longer than wide) with a flat-ish outer face carrying a round
// touch pad, a small copper-ringed mic near the back end, and a nozzle lobe at the front.
const roundOvalX = (h, a, b, rr, cz = 0) => (x, y, z) => {
  const r2 = (Math.hypot(y / a, (z - cz) / b) - 1) * Math.min(a, b);
  const dx = r2 + rr, dy = Math.abs(x) - h + rr;
  return Math.min(Math.max(dx, dy), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) - rr;
};
function xm3Shape() {
  const D = 0.1, CZ = -0.02;
  const main = roundOvalX(D, 0.165, 0.25, 0.05, CZ);
  const back = ellipsoid(-0.11, -0.02, -0.04, 0.15, 0.15, 0.23);
  const nose = ellipsoid(-0.1, -0.07, 0.17, 0.11, 0.1, 0.11);
  const sA = V3(-0.13, -0.075, 0.17), sB = V3(-0.245, -0.095, 0.2);
  const stem = cap(sA, sB, 0.052);
  const f = (x, y, z) => smin(smin(smin(main(x, y, z), back(x, y, z), 0.07), nose(x, y, z), 0.05), stem(x, y, z), 0.05);
  const dir = sB.clone().sub(sA).normalize();
  const tipCut = cap(sB, sB.clone().addScaledVector(dir, 0.15), 0.1);
  const cut = (x, y, z) => Math.min(f(x, y, z), tipCut(x, y, z));
  return { f, cut, D, CZ, padR: 0.15, sA, sB, micAt: V3(D, 0.03, -0.2), min: [-0.34, -0.3, -0.36], max: [0.16, 0.26, 0.38] };
}

// LinkBuds: an open ring driver (a doughnut with a hole) plus a bulb for the electronics, a figure-eight.
function ringBudShape(P) {
  const ring = ringX(P.rc.x, P.rc.y, P.rc.z, P.R, P.a, P.b);
  const bulb = ellipsoid(P.bulb[0], P.bulb[1], P.bulb[2], P.bulb[3], P.bulb[4], P.bulb[5]);
  const f = (x, y, z) => smin(ring(x, y, z), bulb(x, y, z), P.blend);
  // Pocket volume: the bud plus its fitting support loop, which sits round the ring.
  const loop = ringX(P.rc.x + P.loopDx, P.rc.y, P.rc.z, P.R + P.a - 0.005, 0.04, 0.045);
  const cut = (x, y, z) => Math.min(f(x, y, z), loop(x, y, z));
  return { f, cut, ...P };
}
const LB_RING = { rc: V3(-0.03, -0.06, 0.075), R: 0.118, a: 0.062, b: 0.072, bulb: [0.03, 0.125, -0.095, 0.135, 0.15, 0.125], blend: 0.05, loopDx: -0.045 };
function linkRingShape() {
  return { ...ringBudShape(LB_RING), micAt: V3(0.15, 0.2, -0.1), min: [-0.2, -0.3, -0.32], max: [0.22, 0.34, 0.3] };
}
const LB_OPEN = { rc: V3(-0.05, -0.1, 0.1), R: 0.098, a: 0.05, b: 0.062, bulb: [0.03, 0.06, -0.05, 0.115, 0.2, 0.115], blend: 0.05, loopDx: -0.04 };
const hookPts = (bu) => [
  [bu[0] - 0.02, bu[1] + 0.1, bu[2] - 0.07], [bu[0] - 0.05, bu[1] + 0.2, bu[2] - 0.12], [bu[0] - 0.09, bu[1] + 0.3, bu[2] - 0.05],
  [bu[0] - 0.1, bu[1] + 0.33, bu[2] + 0.07], [bu[0] - 0.07, bu[1] + 0.27, bu[2] + 0.17],
];
function linkOpenShape() {
  const S = ringBudShape(LB_OPEN);
  const hp = hookPts(LB_OPEN.bulb).map((p) => V3(...p));
  const hooks = hp.slice(1).map((p, i) => cap(hp[i], p, 0.034));
  const baseCut = S.cut;
  S.cut = (x, y, z) => { let d = baseCut(x, y, z); for (const h of hooks) d = Math.min(d, h(x, y, z)); return d; };
  const body = ellipsoid(...LB_OPEN.bulb);
  // The silicone sleeve: a thin skin over the lower half of the body.
  const sl = LB_OPEN.bulb;
  const outer = ellipsoid(sl[0], sl[1], sl[2], sl[3] + 0.016, sl[4] + 0.016, sl[5] + 0.016);
  const sleeve = (x, y, z) => smax(smax(outer(x, y, z), y - (sl[1] - 0.02), 0.012), -body(x, y, z), 0.002);
  return { ...S, sleeve, micAt: V3(0.13, 0.2, -0.05), min: [-0.2, -0.3, -0.26], max: [0.2, 0.36, 0.26] };
}

// LinkBuds Fit: a matte bean body, a nozzle housing with a mesh grille, flat outer face.
function linkFitShape() {
  const D = 0.135;
  const n = V3(1, 0.04, 0).normalize();
  const shell = ellipsoid(0, 0.02, -0.01, 0.2, 0.2, 0.21);
  const back = ellipsoid(-0.09, 0.03, -0.04, 0.15, 0.16, 0.16);
  const HC = V3(-0.08, -0.08, 0.1);
  const housing = ellipsoid(HC.x, HC.y, HC.z, 0.13, 0.12, 0.14);
  const sA = V3(-0.13, -0.085, 0.11), sB = V3(-0.238, -0.09, 0.132);
  const stem = cap(sA, sB, 0.05);
  const base = (x, y, z) => {
    let d = smin(shell(x, y, z), back(x, y, z), 0.06);
    d = smin(d, housing(x, y, z), 0.04);
    d = smin(d, stem(x, y, z), 0.045);
    return smax(d, x * n.x + y * n.y + z * n.z - D, 0.03); // the flat outer face
  };
  const gDir = V3(0.35, 0.0, 0.94).normalize();
  const G = surfacePoint(base, HC.clone(), gDir, 0.3);
  const pocket = discAlong(G, gDir, 0.042, 0.009);
  const f = (x, y, z) => smax(base(x, y, z), -pocket(x, y, z), 0.005);
  const dir = sB.clone().sub(sA).normalize();
  const tipCut = cap(sB, sB.clone().addScaledVector(dir, 0.14), 0.1);
  // The supporter wing: a soft thin loop that hugs the back and top of the body and lifts slightly off it
  // in the middle, in the plane across the body just inside its widest part.
  const wingPts = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12, phi = -0.45 + t * 2.75, r = 0.2 + 0.06 * Math.sin(Math.PI * t) ** 1.2;
    wingPts.push([-0.075, 0.02 + r * Math.cos(phi), -0.015 - r * Math.sin(phi)]);
  }
  const wingCaps = [];
  for (let i = 1; i < wingPts.length; i++) wingCaps.push(cap(V3(...wingPts[i - 1]), V3(...wingPts[i]), 0.036));
  const cut = (x, y, z) => { let d = Math.min(f(x, y, z), tipCut(x, y, z)); for (const c of wingCaps) d = Math.min(d, c(x, y, z)); return d; };
  return { f, cut, D, n, G, gDir, sA, sB, wingPts, micAt: V3(D - 0.01, 0.12, -0.08), min: [-0.3, -0.26, -0.28], max: [0.2, 0.28, 0.28] };
}

// WF-C700N: a stemless oval, a flat face carrying a big round button, a short nozzle at the front.
function c700Shape() {
  const D = 0.108;
  const shell = ellipsoid(0, 0, 0, 0.19, 0.2, 0.22);
  const back = ellipsoid(-0.09, 0.015, -0.03, 0.15, 0.16, 0.17);
  const sA = V3(-0.1, -0.05, 0.08), sB = V3(-0.212, -0.07, 0.118);
  const stem = cap(sA, sB, 0.05);
  const BR = 0.124, BH = 0.014;
  const slotAt = V3(0.07, 0.19, -0.04);
  const slot = capsule(slotAt.x - 0.02, slotAt.y, slotAt.z, slotAt.x + 0.02, slotAt.y, slotAt.z, 0.0065);
  const body = (x, y, z) => {
    let d = smin(smin(shell(x, y, z), back(x, y, z), 0.07), stem(x, y, z), 0.05);
    d = smax(d, x - D, 0.03); // the flat face
    return d;
  };
  // A ring groove round the button, then the raised button itself.
  const grooveR = BR + 0.016;
  const groove = (x, y, z) => {
    const rad = Math.hypot(y, z), dr = Math.abs(rad - grooveR) - 0.005, dx = Math.abs(x - D) - 0.012;
    return Math.max(dr, dx);
  };
  const button = (x, y, z) => {
    const rad = Math.hypot(y, z);
    const dx = rad - BR + 0.012, dy = Math.abs(x - (D + BH / 2 - 0.004)) - (BH / 2 + 0.004) + 0.012;
    return Math.min(Math.max(dx, dy), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) - 0.012;
  };
  const f = (x, y, z) => {
    let d = smax(body(x, y, z), -groove(x, y, z), 0.004);
    d = smax(d, -slot(x, y, z), 0.004);
    return smin(d, button(x, y, z), 0.004);
  };
  const dir = sB.clone().sub(sA).normalize();
  const tipCut = cap(sB, sB.clone().addScaledVector(dir, 0.14), 0.1);
  const cut = (x, y, z) => Math.min(f(x, y, z), tipCut(x, y, z));
  return { f, cut, D, BR, BH, sA, sB, slotAt, micAt: slotAt.clone(), min: [-0.3, -0.26, -0.28], max: [0.16, 0.26, 0.28] };
}

const SHAPES = {
  "sony-wfxm3": xm3Shape, "sony-linkbuds-ring": linkRingShape, "sony-linkbuds-open": linkOpenShape,
  "sony-linkbuds-fit": linkFitShape, "sony-wfc700n": c700Shape,
};

/* ------------------------------------------------------------------ buds: parts */

function budXM3(side, M, reg, S, v) {
  const geo = cached(`sonymore-${v}-bud`, () => sdfGeometry(S.f, S.min, S.max, STEP_BUD, {
    // The round touch pad takes the glossy finish; the rest of the pill is soft-touch.
    mix: (x, y, z, nx) => sstep(0.9, 0.97, nx) * sstep(S.D - 0.012, S.D - 0.004, x) * sstep(S.padR + 0.004, S.padR - 0.008, Math.hypot(y, z - S.CZ)),
  }));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.shell), "mics");
  // The small copper-ringed mic: a thin ring and a dark pinhole.
  const micMat = M.copper.clone();
  micMat.emissive = new THREE.Color(0);
  const mic = reg(new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.0075, 12, 48).rotateY(Math.PI / 2), micMat), "mics");
  mic.position.set(S.D, S.micAt.y, S.micAt.z);
  const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.004, 28).rotateZ(Math.PI / 2), M.inner);
  pin.position.set(S.D, S.micAt.y, S.micAt.z);
  const touch = touchFace(S.padR, S.padR, 0.0, side);
  touch.position.set(S.D + 0.0015, 0, S.CZ);
  const tipGroup = earTip(M, reg);
  placeTip(tipGroup, S.sA, S.sB);
  const drv = driverGroup(M, reg);
  drv.position.set(-0.08, 0, 0);
  g.add(head, mic, pin, touch, tipGroup, drv);
  return { group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMat: mic.material, micAt: S.micAt, tipBase: tipGroup.position.x, drvBase: drv.position.x };
}

/** Shared by the two ring buds: the doughnut + bulb, a touch spot on the bulb, two mic pinholes. */
function budRing(side, M, reg, S, v, extra) {
  const geo = cached(`sonymore-${v}-bud`, () => sdfGeometry(S.f, S.min, S.max, STEP_BUD));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.body), "touch");
  const bu = S.bulb;
  const top = surfacePoint(S.f, V3(bu[0], bu[1], bu[2]), V3(1, 0.12, 0).normalize(), 0.4);
  const touch = touchFace(0.075, 0.095, 0.0, side);
  const holder = touchHolder(touch, top, V3(1, 0.12, 0).normalize(), 0.012);
  const micMat = M.darkGrille.clone();
  micMat.emissive = new THREE.Color(0);
  const mics = [];
  for (const dz of [-0.06, 0.05]) {
    const m = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.004, 20).rotateZ(Math.PI / 2), micMat), "mics");
    const p = surfacePoint(S.f, V3(bu[0], bu[1] + 0.09, bu[2] + dz), V3(0.4, 0.9, 0).normalize(), 0.4);
    m.position.copy(p);
    m.quaternion.setFromUnitVectors(V3(1, 0, 0), V3(0.4, 0.9, 0).normalize());
    mics.push(m);
  }
  const drv = driverGroup(M, reg);
  drv.position.set(S.rc.x - 0.03, S.rc.y, S.rc.z);
  const support = extra.support(M, reg);
  g.add(head, holder, ...mics, support, drv);
  return { group: g, head, tipGroup: support, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMat: mics[0].material, micAt: S.micAt, tipBase: support.position.x, drvBase: drv.position.x };
}

function budLinkRing(side, M, reg, S, v) {
  return budRing(side, M, reg, S, v, {
    // The rubber fitting-support loop round the ring (soft, slightly proud of it).
    support(M, reg) {
      const g = new THREE.Group();
      const loop = reg(new THREE.Mesh(new THREE.TorusGeometry(S.R + S.a - 0.012, 0.03, 18, 96).rotateY(Math.PI / 2), M.support), "tips");
      loop.position.set(S.rc.x + S.loopDx, S.rc.y, S.rc.z);
      g.add(loop);
      return g;
    },
  });
}

function budLinkOpen(side, M, reg, S, v) {
  const b = budRing(side, M, reg, S, v, {
    support(M, reg) {
      const g = new THREE.Group();
      // The silicone sleeve over the lower body, and the air hook that loops up over the ear.
      const sleeveGeo = cached(`sonymore-${v}-sleeve`, () => sdfGeometry(S.sleeve, [-0.2, -0.26, -0.24], [0.2, 0.14, 0.2], STEP_BUD));
      g.add(reg(new THREE.Mesh(sleeveGeo, M.support), "tips"));
      const bu = S.bulb;
      const hook = reg(tubeAlong(hookPts(bu), 0.026, M.support, false, 48), "tips");
      g.add(hook);
      return g;
    },
  });
  return b;
}

function budLinkFit(side, M, reg, S, v) {
  const geo = cached(`sonymore-${v}-bud`, () => sdfGeometry(S.f, S.min, S.max, STEP_BUD));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.body), "touch");
  const touch = touchFace(0.13, 0.13, 0.0, side);
  const holder = touchHolder(touch, V3(S.D, 0.0, -0.01), S.n);
  holder.position.x -= 0.0012;
  const micMat = M.darkGrille.clone();
  micMat.emissive = new THREE.Color(0);
  const grille = reg(faceY(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.004, 48), micMat), S.gDir), "mics");
  grille.position.copy(S.G).addScaledVector(S.gDir, -0.008);
  // The little outer mic hole on the face.
  const hole = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.004, 16).rotateZ(Math.PI / 2), M.inner), "mics");
  hole.position.set(S.D - 0.003, 0.12, -0.08);
  const tipGroup = earTip(M, reg);
  placeTip(tipGroup, S.sA, S.sB);
  // The soft supporter wing: a thin, smooth silicone loop following the bud.
  const wing = reg(tubeAlong(S.wingPts, 0.024, M.support, false, 120), "tips");
  const drv = driverGroup(M, reg);
  drv.position.set(-0.08, 0.0, 0.0);
  g.add(head, holder, grille, hole, wing, tipGroup, drv);
  return { group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMat: grille.material, micAt: S.micAt, tipBase: tipGroup.position.x, drvBase: drv.position.x };
}

function budC700(side, M, reg, S, v) {
  const geo = cached(`sonymore-${v}-bud`, () => sdfGeometry(S.f, S.min, S.max, STEP_BUD));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.body), "touch");
  // The button's textured face, sitting on its top.
  const btnTop = S.D + S.BH - 0.002;
  const face = reg(new THREE.Mesh(new THREE.CylinderGeometry(S.BR - 0.012, S.BR - 0.012, 0.003, 64).rotateZ(-Math.PI / 2), M.button), "touch");
  face.position.x = btnTop;
  const touch = touchFace(S.BR - 0.012, S.BR - 0.012, 0.0, side);
  touch.position.x = btnTop + 0.002;
  const micMat = M.inner.clone();
  micMat.emissive = new THREE.Color(0);
  const mic = reg(new THREE.Mesh(new THREE.CapsuleGeometry(0.0055, 0.034, 4, 10).rotateZ(Math.PI / 2), micMat), "mics");
  mic.position.copy(S.slotAt).add(V3(0, 0.004, 0));
  const tipGroup = earTip(M, reg);
  placeTip(tipGroup, S.sA, S.sB);
  const drv = driverGroup(M, reg);
  drv.position.set(-0.08, 0, 0);
  g.add(head, face, touch, mic, tipGroup, drv);
  return { group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMat: mic.material, micAt: S.micAt, tipBase: tipGroup.position.x, drvBase: drv.position.x };
}

const BUDS = {
  "sony-wfxm3": budXM3, "sony-linkbuds-ring": budLinkRing, "sony-linkbuds-open": budLinkOpen,
  "sony-linkbuds-fit": budLinkFit, "sony-wfc700n": budC700,
};

/* ------------------------------------------------------------------ cases */

// Plan half-width/depth, plan corner radius, edge rounding, height, lid height, lid dome. `pose` seats each
// bud: position (x out from the centre, y above the deck, z) and the right bud's Euler rotation (the left bud
// mirrors it). The wells are cut from the bud's own shape, grown by `margin`.
const CASES = {
  "sony-wfxm3": {
    hw: 0.84, hd: 0.52, r: 0.46, rr: 0.3, H: 0.86, LH: 0.3, dome: 0.03, notch: false, usb: true, led: "dot", margin: 0.016,
    pose: { x: 0.36, y: 0.07, z: 0.0, rot: [0, 0, Math.PI / 2 + 0.3] }, view: 7.4,
  },
  "sony-linkbuds-ring": {
    hw: 0.64, hd: 0.44, r: 0.42, rr: 0.16, H: 0.64, LH: 0.24, dome: 0.03, notch: false, usb: true, led: "dot", margin: 0.014,
    pose: { x: 0.29, y: 0.08, z: -0.02, rot: [0, 0, Math.PI / 2] }, view: 6.4,
  },
  "sony-linkbuds-open": {
    hw: 0.58, hd: 0.4, r: 0.38, rr: 0.15, H: 0.6, LH: 0.22, dome: 0.03, notch: false, usb: true, led: "dot", margin: 0.014,
    pose: { x: 0.26, y: 0.07, z: -0.02, rot: [0, 0, Math.PI / 2] }, view: 6.0,
  },
  "sony-linkbuds-fit": {
    hw: 0.58, hd: 0.46, r: 0.42, rr: 0.17, H: 0.68, LH: 0.26, dome: 0.03, notch: true, usb: true, led: "dot", margin: 0.014,
    pose: { x: 0.28, y: 0.14, z: -0.03, rot: [0, 0, Math.PI / 2] }, view: 6.4,
  },
  "sony-wfc700n": {
    hw: 0.6, hd: 0.36, r: 0.36, rr: 0.2, H: 0.84, LH: 0.28, dome: 0.0, notch: true, usb: true, led: "dot", margin: 0.014,
    pose: { x: 0.3, y: 0.02, z: -0.06, rot: [0, 0, Math.PI / 2 - 0.3] }, view: 6.6,
  },
};
const STEP_CASE = 0.0078;
const CASE_Y = -1.0;
const DECK_DROP = 0.03; // the deck sits this far below the rim of the base

/** The pose of one bud in case coordinates, and the inverse map from case space into the bud's own space. */
function budPlacement(C, HB, side) {
  const dir = side === "R" ? 1 : -1;
  const [rx, ry, rz] = C.pose.rot;
  const pos = V3(dir * C.pose.x, HB - DECK_DROP + C.pose.y, C.pose.z);
  const euler = new THREE.Euler(rx, dir * ry, dir * rz, "XYZ");
  return { dir, pos, euler, matrix: new THREE.Matrix4().compose(pos, new THREE.Quaternion().setFromEuler(euler), V3(dir, 1, 1)) };
}
function wellFields(v, S, C, HB) {
  const mk = (side) => {
    const e = budPlacement(C, HB, side).matrix.clone().invert().elements;
    const [b0, b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14] = e;
    const cx = b12, cy = b13, cz = b14;
    return (x, y, z) => {
      const lx = b0 * x + b4 * y + b8 * z + cx, ly = b1 * x + b5 * y + b9 * z + cy, lz = b2 * x + b6 * y + b10 * z + cz;
      const rr = Math.hypot(lx, ly, lz);
      return rr > 0.62 ? rr - 0.58 : S.cut(lx, ly, lz);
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
  const usb = roundBox(0, HB * 0.42, -hd, 0.048, 0.015, 0.03, 0.013);
  const notch = roundBox(0, HB - g, hd, 0.075, 0.011, 0.03, 0.009);
  const base = (x, y, z) => {
    let d = smax(outer(x, y, z), y - (HB - g), 0.022);
    d = smax(d, -deck(x, y, z), 0.022);
    d = smax(d, -Math.max(wells(x, y, z), outer(x, y, z) + 0.045), 0.012); // never cut through the skin
    if (C.usb) d = smax(d, -usb(x, y, z), 0.003);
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
  const baseGeo = cached(`sonymore-${v}-case`, () => sdfGeometry(SH.base, [-hw - pad, -pad, -hd - pad], [hw + pad, HB + 0.02, hd + pad], STEP_CASE, { classify }));
  const lidGeo = cached(`sonymore-${v}-lid`, () => sdfGeometry(SH.lid, [-hw - pad, HB - 0.02, -hd - pad], [hw + pad, H + 0.08, hd + pad], STEP_CASE, { classify }).translate(0, -HB, hd));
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
  return { caseGroup, lidPivot, leds: [dot], HB, D: hd * 2, C: SH.C };
}

/* ------------------------------------------------------------------ assembly + behaviour */

/**
 * More Sony earbuds. `variant`: "sony-wfxm3" | "sony-linkbuds-ring" | "sony-linkbuds-open" |
 * "sony-linkbuds-fit" | "sony-wfc700n" (the scene ids).
 */
export function createSonyBudsMore(variant = "sony-wfxm3") {
  if (!VARIANTS[variant]) variant = "sony-wfxm3";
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
    mount.rotation.copy(P.euler);
    sideGroup.add(mount);
    sideGroup.position.set(P.pos.x, CASE_Y + P.pos.y, P.pos.z);
    rest[side] = sideGroup.position.clone();
    root.add(sideGroup);
    sides[side] = { ...bud, sideGroup, mount };
  }
  root.position.y = 0.1;
  root.scale.setScalar(1.15);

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
