// Procedural JBL budget true-wireless earbuds and cases (Tune / Vibe / Wave "3" series), shaped from product photos:
//   jbl-tune-beam   Tune Beam 3 (also Vibe Beam 3 / Wave Beam 3): a rounded head with a sealed silicone tip on a flat-faced
//                   stadium stem, a vent slot on the head, a pill-shaped touch recess and a mic hole in the stem's foot.
//   jbl-tune-buds   Tune Buds 3 (also Vibe Buds 3 / Wave Buds 3): stemless oval pebble, a matte face plate in a raised glossy
//                   rim, glossy sides, short nozzle with a silicone tip.
//   jbl-tune-flex   Tune Flex 3 (also Vibe Flex 3 / Wave Flex 3): open-fit stem bud; a soft bean-shaped head and oval nozzle
//                   (no deep seal), a longer, slimmer stem with the same pill touch recess.
// Cases: the 3-series Tune cases are plain soft-touch pebbles with a three-slash status light under a scooped lid lip.
// (The small touchscreen smart case belongs to the Live 3 series, not to Tune / Vibe / Wave.)
// No logos or text. Same API as createSonyBuds (sony-buds.js), so the stage, effects, hotspots and UI drive these
// unchanged. One unit is about 50 mm.
import * as THREE from "three";
import { grainTexture } from "./textures.js";
import { ovalDisc, touchPanelMaterial } from "./headphones.js";
import { cached } from "./geo-cache.js";
import { sdfGeometry, surfacePoint, ellipsoid, sphere, capsule, roundBox, roundCylX, roundSlab, smin, smax } from "./sdf.js";

const GRAIN = grainTexture(512, 0.7);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (t) => Math.max(0, Math.min(1, t));

/* ------------------------------------------------------------------ finishes and variants */

/** Real colours of each model; the first (black) is the default. */
export const FINISHES = {
  "jbl-tune-beam": { black: { label: "Black", body: 0x131416, rim: 0x1b1c1f, inner: 0x08090a }, white: { label: "White", body: 0xdcdcda, rim: 0xe8e8e6, inner: 0x6c6d70 }, blue: { label: "Blue", body: 0x41507d, rim: 0x4d5d8c, inner: 0x0f1424 } },
  "jbl-tune-buds": { black: { label: "Black", body: 0x131416, rim: 0x17181b, inner: 0x08090a }, white: { label: "White", body: 0xdcdcda, rim: 0xeeeeee, inner: 0x6c6d70 }, blue: { label: "Blue", body: 0x41507d, rim: 0x55659a, inner: 0x0f1424 } },
  "jbl-tune-flex": { black: { label: "Black", body: 0x131416, rim: 0x1b1c1f, inner: 0x08090a }, white: { label: "White", body: 0xdcdcda, rim: 0xe8e8e6, inner: 0x6c6d70 }, blue: { label: "Blue", body: 0x41507d, rim: 0x4d5d8c, inner: 0x0f1424 } },
};
const KEY = { "jbl-tune-beam": "beam", "jbl-tune-buds": "buds", "jbl-tune-flex": "flex" };
const ID = { beam: "jbl-tune-beam", buds: "jbl-tune-buds", flex: "jbl-tune-flex" };

function mat(o) {
  return new THREE.MeshPhysicalMaterial({
    color: o.color, roughness: o.roughness, clearcoat: o.clearcoat || 0, clearcoatRoughness: o.clearcoatRoughness ?? 0.5,
    bumpMap: o.bump ? GRAIN : null, bumpScale: o.bump || 0, sheen: o.sheen ?? 0.12, sheenColor: new THREE.Color(0x5a5e68), sheenRoughness: 0.7,
  });
}

/** One material with two finishes (glossy shell and matte plate), blended per vertex by the geometry's aMix. */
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
  m.customProgramCacheKey = () => "twoTone-jbl";
  return m;
}

function materials(v, finish) {
  const F = FINISHES[ID[v]][finish];
  const light = finish === "white";
  const matte = { color: F.body, roughness: light ? 0.6 : 0.66, bump: light ? 0.1 : 0.16 };
  return {
    body: mat({ ...matte, clearcoat: 0.08, clearcoatRoughness: 0.5 }),
    // Buds: glossy sides with a matte face plate. Stem buds are satin all over.
    shell: twoTone(mat({ color: F.rim, roughness: 0.4, clearcoat: 0.3, clearcoatRoughness: 0.3, sheen: 0.04 }), { color: F.body, roughness: 0.68, clearcoat: 0.04 }),
    case: mat({ color: F.body, roughness: light ? 0.62 : 0.7, bump: light ? 0.12 : 0.2, clearcoat: 0.04 }),
    inner: new THREE.MeshPhysicalMaterial({ color: F.inner, roughness: 0.8, clearcoat: 0.05, clearcoatRoughness: 0.6, envMapIntensity: 0.2, bumpMap: GRAIN, bumpScale: 0.08 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.9 }),
    silicone: new THREE.MeshPhysicalMaterial({ color: light ? 0xb9b9b7 : F.body, roughness: 0.58, sheen: 0.2, sheenColor: new THREE.Color(0x4a4e58), side: THREE.DoubleSide }),
    mesh: new THREE.MeshStandardMaterial({ color: 0x0a0a0c, roughness: 0.9, bumpMap: GRAIN, bumpScale: 0.5 }),
    gold: new THREE.MeshPhysicalMaterial({ color: 0xd2ab62, metalness: 1, roughness: 0.28 }),
    driver: new THREE.MeshPhysicalMaterial({ color: 0x9aa0ab, roughness: 0.35, metalness: 0.6, clearcoat: 0.6, iridescence: 0.3 }),
    magnet: new THREE.MeshStandardMaterial({ color: 0x55585f, roughness: 0.3, metalness: 1 }),
  };
}

/* ------------------------------------------------------------------ helpers */

/** Conservative scaled-sphere ellipsoid: never overestimates the distance, so blends stay lump-free. */
const ell = (c, rx, ry, rz) => {
  const m = Math.min(rx, ry, rz);
  return (x, y, z) => (Math.hypot((x - c.x) / rx, (y - c.y) / ry, (z - c.z) / rz) - 1) * m;
};
const faceY = (o, n) => { o.quaternion.setFromUnitVectors(V3(0, 1, 0), n); return o; };
/** Round dead-end hole of radius r, `depth` deep, into f's surface at p (n = outward normal). */
const pinhole = (p, n, r, depth) => { const c = p.clone().addScaledVector(n, r - depth); return sphere(c.x, c.y, c.z, r); };
/** A short slot lying in the surface: capsule between surface points a and b (outward normal n). */
const slotCut = (a, b, n, r, depth) => {
  const s = r - depth, A = a.clone().addScaledVector(n, s), B = b.clone().addScaledVector(n, s);
  return capsule(A.x, A.y, A.z, B.x, B.y, B.z, r);
};
const gradient = (f, p) => {
  const e = 0.004;
  return V3(f(p.x + e, p.y, p.z) - f(p.x - e, p.y, p.z), f(p.x, p.y + e, p.z) - f(p.x, p.y - e, p.z), f(p.x, p.y, p.z + e) - f(p.x, p.y, p.z - e)).normalize();
};

/** Ear tip pointing down -X: a collar and a silicone dome (oval when oval != 1; `open` makes a shorter, softer bean). */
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
function placeTip(tipGroup, to, dir) {
  tipGroup.position.copy(to);
  tipGroup.quaternion.setFromUnitVectors(V3(-1, 0, 0), dir);
}
function touchFace(a, b, side, zFn = () => 0) {
  const t = new THREE.Mesh(ovalDisc(a, b, 2.4, zFn, { rings: 12, seg: 72 }), touchPanelMaterial([8, 14]));
  t.rotation.y = Math.PI / 2;
  t.userData.part = "touch";
  t.userData.side = side === "R" ? 1 : 0;
  t.renderOrder = 2;
  return t;
}
function driverGroup(M, reg) {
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

/* ------------------------------------------------------------------ stem buds (Beam, Flex) */

const STEP_BUD = 0.0058;

// Local frame of the right bud: +X outer face, -X towards the ear, +Y up, +Z forward. The stem hangs down.
const STEMS = {
  beam: { cx: 0.03, top: 0.02, bottom: -0.5, hx0: 0.066, hx1: 0.084, hz0: 0.096, hz1: 0.122, rr: 0.056 },
  flex: { cx: 0.02, top: 0.0, bottom: -0.62, hx0: 0.05, hx1: 0.066, hz0: 0.066, hz1: 0.09, rr: 0.043 },
};

function stemBudShape(kind) {
  const S = STEMS[kind];
  const flex = kind === "flex";
  const cy = (S.top + S.bottom) / 2, hy = (S.top - S.bottom) / 2;
  // A rounded-rectangle stem, a little thinner at the foot, with a flat outer face.
  const stem = (x, y, z) => {
    const k = clamp01((y - S.bottom) / (S.top - S.bottom));
    const hx = lerp(S.hx0, S.hx1, k), hz = lerp(S.hz0, S.hz1, k);
    const qx = Math.abs(x - S.cx) - hx + S.rr, qy = Math.abs(y - cy) - hy + S.rr, qz = Math.abs(z) - hz + S.rr;
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - S.rr;
  };
  // Beam: a full round head (it carries a sealing tip). Flex: a smaller teardrop that tapers smoothly into a longer, slimmer stem.
  const head = flex ? ell(V3(-0.005, 0.035, 0.0), 0.135, 0.16, 0.165) : ell(V3(0.0, 0.06, 0.0), 0.158, 0.172, 0.18);
  const headLow = flex ? ell(V3(0.008, -0.07, 0.0), 0.088, 0.18, 0.115) : ell(V3(0.02, -0.02, 0.0), 0.11, 0.15, 0.14);
  // Nozzle: round for the Beam, a flat bean for the Flex.
  const nA = flex ? V3(-0.09, 0.02, 0.0) : V3(-0.095, 0.035, 0.028), nB = flex ? V3(-0.2, 0.0, 0.012) : V3(-0.2, 0.01, 0.045);
  const noz = flex
    ? (() => {
      // A hard, smooth bean-shaped nozzle (open fit: no silicone tip), its end cut flat for the mesh.
      const c1 = capsule(nA.x, nA.y, nA.z + 0.036, nB.x, nB.y, nB.z + 0.036, 0.06), c2 = capsule(nA.x, nA.y, nA.z - 0.036, nB.x, nB.y, nB.z - 0.036, 0.06);
      return (x, y, z) => smax(smin(c1(x, y, z), c2(x, y, z), 0.045), (nB.x - 0.025) - x, 0.012);
    })()
    : capsule(nA.x, nA.y, nA.z, nB.x, nB.y, nB.z, 0.072);
  const base = (x, y, z) => {
    let d = smin(head(x, y, z), headLow(x, y, z), 0.07);
    d = smin(d, stem(x, y, z), 0.05);
    d = smin(d, noz(x, y, z), 0.05);
    // The stem's flat outer face carries on up the head as one long slab.
    return smax(d, x - (S.cx + S.hx1 + 0.004), 0.03);
  };
  // Vent slot high on the back of the head, a pill recess in the stem's outer face, a mic hole in the foot.
  const hn = V3(0.45, 0.78, -0.42).normalize();
  const hP = surfacePoint(base, V3(0, 0.05, 0), hn, 0.5);
  const tangent = V3(0, 0.5, 0.85).normalize();
  const slot = slotCut(hP.clone().addScaledVector(tangent, -0.034), hP.clone().addScaledVector(tangent, 0.034), hn, 0.0115, 0.02);
  const fx = S.cx + lerp(S.hx0, S.hx1, 0.6);
  const pillA = V3(fx, flex ? -0.2 : -0.15, 0), pillB = V3(fx, flex ? -0.42 : -0.31, 0);
  const pill = slotCut(pillA, pillB, V3(1, 0, 0), flex ? 0.03 : 0.034, 0.0065);
  const footN = V3(0.35, -1, 0.0).normalize();
  const footP = surfacePoint(base, V3(S.cx, S.bottom + 0.15, 0), V3(0.35, -1, 0).normalize(), 0.5);
  const foot = pinhole(footP, footN, 0.0105, 0.018);
  const f = (x, y, z) => smax(smax(smax(base(x, y, z), -slot(x, y, z), 0.003), -pill(x, y, z), 0.004), -foot(x, y, z), 0.002);
  return { f, S, nA, nB, hP, hn, tangent, fx, pillA, pillB, footP, footN, base };
}

const SHAPE_MEMO = {};
const stemShape = (k) => (SHAPE_MEMO[k] ||= stemBudShape(k));
const budsShapeMemo = () => (SHAPE_MEMO.buds ||= budsShape());
/** The generated mesh of a bud (shared by both sides, and by the case's pose calculation). */
function budGeo(v) {
  if (v === "buds") {
    const SH = budsShapeMemo();
    return cached("jblt-jbl-tune-buds-bud", () => sdfGeometry(SH.f, [-0.3, -0.22, -0.28], [0.17, 0.22, 0.28], STEP_BUD * 0.95, { mix: (x, y, z) => SH.mix(x, y, z) }));
  }
  const SH = stemShape(v);
  return cached(`jblt-${ID[v]}-bud`, () => sdfGeometry(SH.f, [-0.3, SH.S.bottom - 0.03, -0.26], [0.2, 0.3, 0.26], STEP_BUD));
}
/** Flex's hard nozzle end: a dark mesh in a thin rim, no silicone. */
function hardNozzle(M, reg) {
  const g = new THREE.Group();
  const cap = reg(new THREE.Mesh(new THREE.CircleGeometry(0.052, 32).rotateY(-Math.PI / 2), M.mesh), "tips");
  cap.scale.z = 1.75;
  cap.position.x = -0.0015;
  const rim = reg(new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.0055, 8, 48).rotateY(Math.PI / 2), M.body), "tips");
  rim.scale.z = 1.75;
  g.add(cap, rim);
  return g;
}

function budStem(kind, side, M, reg) {
  const SH = stemShape(kind);
  const S = SH.S;
  const geo = budGeo(kind);
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.body), "touch");
  // Touch overlay lying on the pill recess area of the stem's outer face.
  const hold = new THREE.Group();
  hold.position.set(SH.fx + 0.0012, (SH.pillA.y + SH.pillB.y) / 2, 0);
  hold.add(touchFace(0.06, 0.11, side));
  const touch = hold.children[0];
  // Dark inserts in the slot and the foot hole glow with the mic highlight.
  const micMat = M.dark.clone();
  micMat.emissive = new THREE.Color(0);
  const slotIn = reg(new THREE.Mesh(new THREE.CapsuleGeometry(0.0075, 0.058, 4, 12), micMat), "mics");
  slotIn.quaternion.setFromUnitVectors(V3(0, 1, 0), SH.tangent);
  slotIn.position.copy(SH.hP).addScaledVector(SH.hn, -0.012);
  const footIn = reg(faceY(new THREE.Mesh(new THREE.CylinderGeometry(0.0075, 0.0075, 0.004, 18), micMat), SH.footN), "mics");
  footIn.position.copy(SH.footP).addScaledVector(SH.footN, -0.014);
  // Pill recess floor: a soft dark capsule so it reads as a pressable area.
  const pillLen = SH.pillA.distanceTo(SH.pillB);
  const pillMesh = new THREE.Mesh(new THREE.CapsuleGeometry(flexR(kind) * 0.8, pillLen, 6, 16), M.inner);
  pillMesh.scale.x = 0.12;
  pillMesh.position.set(SH.fx - 0.0058, (SH.pillA.y + SH.pillB.y) / 2, 0);
  // Silicone ear tip on the nozzle.
  const dir = SH.nB.clone().sub(SH.nA).normalize();
  let tipGroup;
  if (kind === "flex") { tipGroup = hardNozzle(M, reg); tipGroup.position.set(SH.nB.x - 0.025, SH.nB.y, SH.nB.z); }
  else { tipGroup = earTip(M, reg, { r0: 0.066, dome: 0.1, len: 0.11, oval: 1.1 }); placeTip(tipGroup, SH.nB.clone().addScaledVector(dir, 0.045), dir); }
  const drv = driverGroup(M, reg);
  drv.position.set(-0.08, 0.04, 0.0);
  // Inner contacts: two gold pogo pads where the stem meets the head on the ear side.
  const surf = (from, d) => { const p = surfacePoint(SH.base, from, d.clone().normalize(), 0.5); return { p, n: gradient(SH.base, p) }; };
  for (const dz of [-0.04, 0.04]) {
    const hit = surf(V3(0.0, -0.3, dz), V3(-1, 0, 0));
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.004, 16), M.gold);
    pad.quaternion.setFromUnitVectors(V3(0, 1, 0), hit.n);
    pad.position.copy(hit.p).addScaledVector(hit.n, 0.0006);
    g.add(pad);
  }
  g.add(head, hold, pillMesh, slotIn, footIn, tipGroup, drv);
  return { group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMats: [micMat], micPos: SH.hP.clone(), tipBase: tipGroup.position.x, drvBase: drv.position.x, bottom: S.bottom };
}
const flexR = (kind) => (kind === "flex" ? 0.03 : 0.034);

/* ------------------------------------------------------------------ stemless buds (Buds) */

// A round-oval pebble with a flat, slightly recessed matte plate inside a raised glossy rim, glossy sides,
// a short nozzle with a silicone tip, a pin-hole mic at the top and bottom edge.
function budsShape() {
  const D = 0.1; // face plane
  const ky = 0.8;
  const R = 0.215;
  const rc = roundCylX(0, 0, 0, R, D, 0.062);
  const body = (x, y, z) => rc(x, y / ky, z) * ky;
  const back = ell(V3(-0.1, -0.015, 0.0), 0.14, 0.15, 0.185);
  const nA = V3(-0.14, -0.025, 0.0), nB = V3(-0.21, -0.035, 0.0);
  const noz = capsule(nA.x, nA.y, nA.z, nB.x, nB.y, nB.z, 0.08);
  // Matte plate: an oval recess a hair deep, leaving a raised rim.
  const plate = { a: 0.158, b: 0.118, depth: 0.007 };
  const prism = (x, y, z) => (Math.hypot(z / plate.a, y / plate.b) - 1) * plate.b;
  const cd = (x, y, z) => Math.max(prism(x, y, z), -(x - (D - plate.depth)));
  const base0 = (x, y, z) => smin(smin(body(x, y, z), back(x, y, z), 0.07), noz(x, y, z), 0.05);
  const base = (x, y, z) => smax(base0(x, y, z), -cd(x, y, z), 0.007);
  const top = V3(0.02, 0.17, 0.06), low = V3(0.0, -0.17, -0.05);
  const tN = V3(0.12, 1, 0.1).normalize(), lN = V3(0.12, -1, -0.1).normalize();
  const tP = surfacePoint(base0, V3(0.0, 0.0, 0.06), tN, 0.5);
  const lP = surfacePoint(base0, V3(0.0, 0.0, -0.05), lN, 0.5);
  const h1 = pinhole(tP, tN, 0.0075, 0.016), h2 = pinhole(lP, lN, 0.0075, 0.016);
  const f = (x, y, z) => smax(smax(base(x, y, z), -h1(x, y, z), 0.002), -h2(x, y, z), 0.002);
  // 1 on the matte plate, 0 on the glossy rim and sides.
  const mix = (x, y, z) => (1 - sstep(-0.012, -0.002, prism(x, y, z))) * sstep(D - plate.depth - 0.004, D - plate.depth + 0.0015, x);
  return { f, D, plate, nA, nB, tP, tN, lP, lN, mix, base0, top, low };
}
function budBuds(side, M, reg) {
  const SH = budsShapeMemo();
  const geo = budGeo("buds");
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.shell), "touch");
  const hold = new THREE.Group();
  hold.position.set(SH.D - SH.plate.depth + 0.0012, 0, 0);
  const touch = touchFace(SH.plate.a * 0.92, SH.plate.b * 0.92, side);
  hold.add(touch);
  const micMat = M.dark.clone();
  micMat.emissive = new THREE.Color(0);
  const dot = (p, n) => {
    const m = reg(faceY(new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.004, 18), micMat), n), "mics");
    m.position.copy(p).addScaledVector(n, -0.012);
    return m;
  };
  const dir = SH.nB.clone().sub(SH.nA).normalize();
  const tipGroup = earTip(M, reg, { r0: 0.068, dome: 0.105, len: 0.115, oval: 1.12 });
  placeTip(tipGroup, SH.nB.clone().addScaledVector(dir, 0.04), dir);
  const drv = driverGroup(M, reg);
  drv.position.set(-0.07, 0.0, 0.0);
  // Two gold pogo pads and a round sensor window on the inner side.
  const surf = (from, d) => { const p = surfacePoint(SH.base0, from, d.clone().normalize(), 0.5); return { p, n: gradient(SH.base0, p) }; };
  const place = (geom, material, hit, lift = 0.0006) => {
    const m = new THREE.Mesh(geom, material);
    m.quaternion.setFromUnitVectors(V3(0, 1, 0), hit.n);
    m.position.copy(hit.p).addScaledVector(hit.n, lift);
    g.add(m);
  };
  for (const dz of [-0.055, 0.055]) place(new THREE.CylinderGeometry(0.0085, 0.0085, 0.004, 16), M.gold, surf(V3(-0.05, -0.075, dz), V3(-0.4, -1, 0)));
  place(new THREE.CylinderGeometry(0.0135, 0.0135, 0.003, 24), M.dark, surf(V3(-0.05, 0.07, 0.0), V3(-0.5, 1, 0)));
  g.add(head, hold, dot(SH.tP, SH.tN), dot(SH.lP, SH.lN), tipGroup, drv);
  return { group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMats: [micMat], micPos: SH.tP.clone(), tipBase: tipGroup.position.x, drvBase: drv.position.x, bottom: -0.17 };
}

/* ------------------------------------------------------------------ cases */

// Real case sizes (spec sheets, W x D x H): Tune Beam about 64 x 50 x 30 mm, Tune Flex 3 about 51 x 47 x 29 mm, Tune Buds about
// 65 x 50 x 30 mm. The cases are low, soft pebbles. Outline half-width/depth, plan corner radius, edge rounding, height, lid height,
// lid dome; the buds' pose and spacing is in ORIENT.
const CASES = {
  beam: { hw: 0.62, hd: 0.5, r: 0.4, rr: 0.26, H: 0.66, LH: 0.25, dome: 0.03, stem: true },
  flex: { hw: 0.52, hd: 0.5, r: 0.36, rr: 0.26, H: 0.64, LH: 0.25, dome: 0.045, stem: true },
  buds: { hw: 0.62, hd: 0.5, r: 0.36, rr: 0.25, H: 0.68, LH: 0.25, dome: 0.03, stem: false },
};
const STEP_CASE = 0.0088;
const CASE_Y = -0.85;

// How each bud lies in the case (right bud; the left is its mirror image). Stem buds: the stem runs down and toward the
// front, the nozzle points up and toward the middle, so the head and the tip show above the deck and the stem sits in its well.
// Buds: lying face up and tilted back with the nozzle down and in.
const ORIENT = {
  beam: { tip: V3(-0.93, 0.3, 0.12), up: V3(0, 0.28, -0.96), yaw: -0.14, wx: 0.31, show: 0.13 },
  flex: { tip: V3(-0.92, 0.36, 0.12), up: V3(0, 0.34, -0.94), yaw: -0.2, wx: 0.25, show: 0.13, dz: 0.03 },
  buds: { out: V3(0.8, 0.52, -0.28), wx: 0.31, show: 0.14 },
};
const POSE_MEMO = {};
/** Rotation R and translation T (in case coordinates, y up from the case's bottom) of the right bud, plus the lowest/highest point. */
function poseOf(v) {
  if (POSE_MEMO[v]) return POSE_MEMO[v];
  const O = ORIENT[v], C = CASES[v], HB = C.H - C.LH;
  let ex, ey;
  if (v === "buds") { ex = O.out.clone().normalize(); ey = V3(0, 0.3, 1); ey.addScaledVector(ex, -ey.dot(ex)).normalize(); }
  else {
    // Yaw turns the stems' feet in toward the middle, where the case front is flat.
    ex = O.tip.clone().applyAxisAngle(V3(0, 1, 0), O.yaw).negate().normalize();
    ey = O.up.clone().applyAxisAngle(V3(0, 1, 0), O.yaw);
    ey.addScaledVector(ex, -ey.dot(ex)).normalize();
  }
  const ez = new THREE.Vector3().crossVectors(ex, ey);
  const R = new THREE.Matrix4().makeBasis(ex, ey, ez);
  const pos = budGeo(v).attributes.position.array;
  const lo = V3(1e9, 1e9, 1e9), hi = V3(-1e9, -1e9, -1e9), q = V3(0, 0, 0);
  for (let i = 0; i < pos.length; i += 9) { q.set(pos[i], pos[i + 1], pos[i + 2]).applyMatrix4(R); lo.min(q); hi.max(q); }
  // The ear tip pokes out of the nozzle: include its far end.
  const SH = v === "buds" ? budsShapeMemo() : stemShape(v);
  const dir = SH.nB.clone().sub(SH.nA).normalize();
  const tipEnd = SH.nB.clone().addScaledVector(dir, v === "flex" ? 0.03 : 0.16);
  const extra = v === "flex" ? [tipEnd] : [tipEnd, tipEnd.clone().add(V3(0, 0.08, 0)), tipEnd.clone().add(V3(0, -0.08, 0)), tipEnd.clone().add(V3(0, 0, 0.1))];
  const tlo = lo.clone(), thi = hi.clone();
  for (const e of extra) { q.copy(e).applyMatrix4(R); tlo.min(q); thi.max(q); }
  const T = V3(O.wx - (lo.x + hi.x) / 2, HB + O.show - thi.y, -(lo.z + hi.z) / 2 + (O.dz ?? -0.03));
  const out = { R, T, minY: T.y + tlo.y, maxY: T.y + thi.y, minX: T.x + tlo.x, maxX: T.x + thi.x, SH, dir, bodyLo: lo.clone().add(T), bodyHi: hi.clone().add(T) };
  POSE_MEMO[v] = out;
  return out;
}

/** Distance to the well that holds the right bud: the bud's own shape (and its tip) grown by a small clearance. */
function wellFor(v) {
  const P = poseOf(v), SH = P.SH;
  const e = P.R.clone().transpose().elements;
  const body = v === "buds" ? SH.base0 : SH.base;
  const tipCap = capsule(SH.nB.x, SH.nB.y, SH.nB.z, SH.nB.x + P.dir.x * 0.26, SH.nB.y + P.dir.y * 0.26, SH.nB.z + P.dir.z * 0.26, v === "flex" ? 0.09 : 0.11);
  const c = P.bodyLo.clone().add(P.bodyHi).multiplyScalar(0.5);
  const rho = P.bodyLo.distanceTo(P.bodyHi) / 2 + 0.3;
  const clear = 0.014;
  const one = (x, y, z) => {
    const d0 = Math.hypot(x - c.x, y - c.y, z - c.z) - rho;
    if (d0 > 0.04) return d0;
    const px = x - P.T.x, py = y - P.T.y, pz = z - P.T.z;
    const lx = e[0] * px + e[4] * py + e[8] * pz, ly = e[1] * px + e[5] * py + e[9] * pz, lz = e[2] * px + e[6] * py + e[10] * pz;
    return Math.min(body(lx, ly, lz), tipCap(lx, ly, lz)) - clear;
  };
  return (x, y, z) => Math.min(one(x, y, z), one(-x, y, z));
}

function caseShapes(v) {
  const C = CASES[v];
  const { hw, hd, r, rr, H, LH, dome } = C;
  const HB = H - LH, T = 0.028, g = 0.005;
  const slab = roundSlab(hw, hd, r, 0, H, rr);
  // A soft pebble: rounded corners in plan, rounded top and bottom edges, sides that belly out a little at mid height, a domed lid.
  const outer = (x, y, z) => {
    const s = 1 + 0.04 * Math.sin(Math.PI * clamp01(y / H));
    const dm = dome ? dome * clamp01((y - HB) / LH) * Math.max(0, 1 - (x / hw) ** 2 - (z / hd) ** 2 * 0.4) : 0;
    return slab(x / s, y, z / s) * s - dm;
  };
  const cavity = roundSlab(hw - T, hd - T, r - T, HB - 0.2, H - T - 0.01, Math.max(0.02, rr - T));
  const deck = roundSlab(hw - T, hd - T, r - T, HB - 0.035, HB + 0.2, 0.012);
  // Wells are cut to the buds' own shape (see wellFor), so the buds sit down in them.
  const well = wellFor(v);
  // The front "smile": a scoop in the lid's lip with the base's tab rising into it; the status light sits on the tab.
  const scoop = ell(V3(0, HB - 0.02, hd + 0.03), 0.27, 0.125, 0.17);
  const tab = ell(V3(0, HB - 0.01, hd - 0.04), 0.245, 0.1, 0.075);
  const usb = roundBox(0, HB * 0.38, -hd, 0.05, 0.015, 0.03, 0.013);
  const base = (x, y, z) => {
    let d = smax(outer(x, y, z), y - (HB - g), 0.008);
    d = smax(d, -deck(x, y, z), 0.008);
    d = smax(d, -well(x, y, z), 0.02);
    d = smin(d, smax(smax(tab(x, y, z), outer(x, y, z), 0.01), (HB - 0.03) - y, 0.008), 0.012);
    d = smax(d, -usb(x, y, z), 0.003);
    return d;
  };
  const lid = (x, y, z) => smax(smax(smax(outer(x, y, z), HB + g - y, 0.008), -cavity(x, y, z), 0.01), -scoop(x, y, z), 0.01);
  return { C, HB, outer, base, lid, deck, cavity, well };
}

function buildCase(v, M, reg) {
  const S = caseShapes(v);
  const { hw, hd, H } = S.C;
  const HB = S.HB;
  // Inside surfaces (deck, well walls, lid interior) take the dark inner material; the boundary follows the deck/cavity outline.
  const classifyBase = (x, y, z) => (S.deck(x, y, z) < 0.006 || S.well(x, y, z) < 0.012 ? 1 : 0);
  const classifyLid = (x, y, z) => (S.cavity(x, y, z) < 0.012 ? 1 : 0);
  const pad = 0.03;
  const baseGeo = cached(`jblt-${ID[v]}-case`, () => sdfGeometry(S.base, [-hw - pad, -pad, -hd - pad], [hw + pad, HB + 0.16, hd + pad], STEP_CASE, { classify: classifyBase }));
  const lidGeo = cached(`jblt-${ID[v]}-lid`, () => sdfGeometry(S.lid, [-hw - pad, HB - 0.02, -hd - pad], [hw + pad, H + 0.08, hd + pad], STEP_CASE, { classify: classifyLid }).translate(0, -HB, hd));
  const caseGroup = new THREE.Group();
  caseGroup.position.y = CASE_Y;
  const base = reg(new THREE.Mesh(baseGeo, [M.case, M.inner]), "case");
  const lid = reg(new THREE.Mesh(lidGeo, [M.case, M.inner]), "case");
  caseGroup.add(base);
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, HB, -hd);
  lidPivot.add(lid);
  lidPivot.rotation.x = -1.9; // starts open, as the live model does
  caseGroup.add(lidPivot);
  // Hinge barrel and USB-C port at the back.
  const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.26, 24).rotateZ(Math.PI / 2), M.inner);
  hinge.position.set(0, HB - 0.004, -hd + 0.012);
  caseGroup.add(hinge);
  const usbZ = surfacePoint(S.base, V3(0, HB * 0.38, 0), V3(0, 0, -1), 1).z;
  const port = new THREE.Mesh(new THREE.CapsuleGeometry(0.0105, 0.07, 4, 12).rotateZ(Math.PI / 2), M.dark);
  port.scale.z = 0.3;
  port.position.set(0, HB * 0.38, usbZ + 0.004);
  caseGroup.add(port);
  // Three slanted status-light slashes on the bay's back wall.
  const leds = [];
  const ledY = HB + 0.03;
  const bayZ = surfacePoint(S.base, V3(0, ledY, hd - 0.2), V3(0, 0, 1), 0.4).z + 0.001;
  const ledMat = () => new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false });
  for (const x of [-0.065, 0, 0.065]) {
    const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.0062, 0.036, 4, 10), ledMat());
    m.rotation.z = -0.42;
    m.scale.z = 0.4;
    m.position.set(x, ledY, bayZ);
    m.userData.part = "case";
    caseGroup.add(m);
    leds.push(m);
  }
  return { caseGroup, lidPivot, leds, HB, D: hd * 2, hd };
}

/* ------------------------------------------------------------------ assembly + behaviour */

const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

export function createJblBudsTune(variant = "jbl-tune-beam", finish = "black") {
  const v = KEY[variant] || (ID[variant] ? variant : "beam");
  const scene = ID[v];
  if (!FINISHES[scene][finish]) finish = "black";
  const M = materials(v, finish);
  const partMats = {};
  const root = new THREE.Group();
  root.name = scene;
  const reg = (mesh, part) => {
    mesh.userData.part = part;
    mesh.castShadow = true;
    // Per-mesh copies so hover highlights stay on their part (some meshes carry several materials).
    const copy = (m) => { const c = m.clone(); if (m.customProgramCacheKey !== THREE.Material.prototype.customProgramCacheKey) { c.onBeforeCompile = m.onBeforeCompile; c.customProgramCacheKey = m.customProgramCacheKey; } return c; };
    mesh.material = Array.isArray(mesh.material) ? mesh.material.map(copy) : copy(mesh.material);
    for (const m of [mesh.material].flat()) (partMats[part] ||= new Set()).add(m);
    return mesh;
  };

  const { caseGroup, lidPivot, leds, HB, D } = buildCase(v, M, reg);
  root.add(caseGroup);

  const C = CASES[v];
  const stem = C.stem;
  const sides = {};
  // The buds lie in their wells at the pose in ORIENT; the left one is the right one mirrored in X.
  const P = poseOf(v);
  const MX = new THREE.Matrix4().makeScale(-1, 1, 1);
  const qR = new THREE.Quaternion().setFromRotationMatrix(P.R);
  const qL = new THREE.Quaternion().setFromRotationMatrix(MX.clone().multiply(P.R).multiply(MX));
  for (const side of ["L", "R"]) {
    const dir = side === "R" ? 1 : -1;
    const sideGroup = new THREE.Group();
    const mount = new THREE.Group();
    const bud = stem ? budStem(v, side, M, reg) : budBuds(side, M, reg);
    bud.group.scale.x = dir; // mirror the left bud
    mount.add(bud.group);
    sideGroup.add(mount);
    sideGroup.quaternion.copy(dir > 0 ? qR : qL);
    sideGroup.userData.y0 = P.T.y + CASE_Y;
    sideGroup.position.set(dir * P.T.x, sideGroup.userData.y0, P.T.z);
    root.add(sideGroup);
    sides[side] = { ...bud, sideGroup, mount };
  }
  root.position.y = 0.0;
  root.scale.setScalar(1.2);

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
  const micMats = new Set([...sides.L.micMats, ...sides.R.micMats]);
  
  const api = {
    root, sides, parts: partMats,
    touchPanel: sides.R.touch, touchPanels,
    gestureMode: "tap",
    pickables: [],
    accent: new THREE.Color(0x5aa9ff),
    hover: null,
    baseY: 0.0,
    shieldScale: stem ? [0.36, 0.52, 0.34] : [0.34, 0.36, 0.38],
    ringScale: stem ? 0.66 : 0.62,
    views: {
      home: { az: 0.45, polar: 1.28, r: 6.6 },
      sound: { az: 0.45, polar: 1.28, r: 6.6 },
      controls: { az: 1.2, polar: 1.32, r: 5.0 },
      device: { az: -0.25, polar: 1.12, r: 6.2 },
      explode: { az: 0.6, polar: 1.15, r: 7.6 },
      minR: 3.2, maxR: 12,
    },
    anchors: {
      touch: () => sides.R.touch.localToWorld(V(0, 0.06, 0)),
      mics: () => sides.L.head.localToWorld(sides.L.micPos.clone()),
      tips: () => sides.R.tipGroup.localToWorld(V(-0.2, 0, 0)),
      case: () => caseGroup.localToWorld(V(0.3, HB * 0.9, D / 2)),
      driver: () => sides.R.driverGroup.localToWorld(V(0, 0.09, 0)),
    },
    finishes: FINISHES[scene], finish,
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
      lidPivot.rotation.x = -1.9 * le;
      for (const side of ["L", "R"]) {
        const sd = sides[side];
        const dir = side === "R" ? 1 : -1;
        const bob = Math.sin(t * 1.1 + (dir > 0 ? 0 : 1.7)) * 0.03;
        sd.sideGroup.position.set(dir * (P.T.x + 0.4 * e), sd.sideGroup.userData.y0 + 0.65 * e + bob * e, P.T.z);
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
