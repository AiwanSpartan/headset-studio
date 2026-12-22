// Procedural soundcore true-wireless earbuds and cases (more of the Liberty range), shaped from product photos and
// spec sheets (no logos or lettering anywhere):
//   sc-liberty4      Liberty 4 (A3953): long tapered glossy stems with an inset glass plate, a round head and frosted tips;
//                    a squarish soft-touch pebble case whose lid lifts off a glossy tray, thin LED strip on the front.
//   sc-liberty4-pro  Liberty 4 Pro (A3954): rounder teardrop stems with squeeze grooves, matte head, black tips; a wide
//                    glossy case with a smoked translucent lid that slides back, a small display and a touch bar.
//   sc-liberty3-pro  Liberty 3 Pro (A3952): stemless, a flat oval face in a chrome rim on a soft body, a swept silicone ear
//                    wing round the nozzle, a chrome nozzle ring; an oval pebble case whose matte lid slides up and back.
//   sc-p20i          P20i / R50i (A3949): small buds with a rounded head on a short thick stem, glossy stem face; a flat
//                    matte, rounded-square case (about 53 x 53 x 23 mm) with a wrist lanyard. Proportions from
//                    published descriptions, not checked against photos.
// Real sizes: one unit here is about 55 mm. Buds 4.6 to 6 g; cases 51 to 59 g.
// Same API as createSonyBuds (sony-buds.js), so the stage, effects, hotspots and UI drive these unchanged. The case
// wells are cut from the bud shapes themselves, so every bud sits snugly in its own pocket.
import * as THREE from "three";
import { grainTexture } from "./textures.js";
import { ovalDisc, touchPanelMaterial } from "./headphones.js";
import { cached } from "./geo-cache.js";
import { sdfGeometry, surfacePoint, ellipsoid, sphere, capsule, roundBox, smin, smax } from "./sdf.js";

const GRAIN = grainTexture(512, 0.7);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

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

const VARIANTS = {
  "sc-liberty4": {
    // Glossy black plastic with an inset black glass plate on the stem; the case is a soft-touch matte shell on a glossy tray.
    body: { color: 0x17181b, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1 },
    glass: { color: 0x0b0c0e, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.03, metalness: 0.25 },
    caseBase: { color: 0x1d1e22, roughness: 0.62, bump: 0.12 },
    caseLid: { color: 0x1b1c20, roughness: 0.66, bump: 0.14 },
    trim: { color: 0x0a0b0e, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.06 },
    tray: { color: 0x090a0d, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.08 },
    tip: { color: 0x74797f, roughness: 0.55 }, tipSheen: 0x59606c,
  },
  "sc-liberty4-pro": {
    body: { color: 0x202227, roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.5 },
    glass: { color: 0x1d1f25, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.05, metalness: 0.5 },
    caseBase: { color: 0x0d0e11, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.06 },
    caseLid: { color: 0x15181d, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.04, opacity: 0.74 },
    trim: { color: 0x0a0b0e, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 },
    tray: { color: 0x07080a, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.1 },
    tip: { color: 0x15161a, roughness: 0.5 }, tipSheen: 0x4a4e58,
  },
  "sc-p20i": {
    body: { color: 0x1b1c1f, roughness: 0.46, clearcoat: 0.4, clearcoatRoughness: 0.4 },
    glass: { color: 0x101114, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05, metalness: 0.3 },
    caseBase: { color: 0x1c1d20, roughness: 0.78, bump: 0.16 },
    caseLid: { color: 0x1c1d20, roughness: 0.78, bump: 0.16 },
    trim: { color: 0x0a0b0e, roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.2 },
    tray: { color: 0x0a0b0e, roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.15 },
    tip: { color: 0x2a2c31, roughness: 0.55 }, tipSheen: 0x565b66,
  },
  "sc-liberty3-pro": {
    body: { color: 0x1a1b1f, roughness: 0.5, clearcoat: 0.3, clearcoatRoughness: 0.5, bump: 0.08 },
    glass: { color: 0xc9ccd3, roughness: 0.32, metalness: 0.9 },
    plate: { color: 0x15171c, roughness: 0.26, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.05 },
    caseBase: { color: 0x3a3c42, roughness: 0.36, metalness: 0.75 },
    caseLid: { color: 0x202227, roughness: 0.42, metalness: 0.55, bump: 0.06 },
    trim: { color: 0x9a9da6, roughness: 0.28, metalness: 0.9 },
    tray: { color: 0x101114, roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.15 },
    tip: { color: 0x666b73, roughness: 0.55 }, tipSheen: 0x5a606c,
  },
};

function mat(o) {
  return new THREE.MeshPhysicalMaterial({
    color: o.color, roughness: o.roughness, metalness: o.metalness || 0, clearcoat: o.clearcoat || 0, clearcoatRoughness: o.clearcoatRoughness ?? 0.5,
    bumpMap: o.bump ? GRAIN : null, bumpScale: o.bump || 0, sheen: 0.1, sheenColor: new THREE.Color(0x5a5e68), sheenRoughness: 0.7,
    transparent: o.opacity != null, opacity: o.opacity ?? 1, side: o.opacity != null ? THREE.DoubleSide : THREE.FrontSide,
  });
}
/** One material with two finishes, blended per vertex by the geometry's aMix attribute (see earbuds.js). */
function twoTone(base, alt, key) {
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
  m.customProgramCacheKey = () => "twoTone-sc-" + key;
  return m;
}

function materials(v) {
  const V = VARIANTS[v];
  return {
    shell: twoTone(mat(V.body), V.glass, v),
    body: mat(V.body),
    plate: V.plate ? mat(V.plate) : mat(V.glass),
    caseBase: mat(V.caseBase),
    caseLid: mat(V.caseLid),
    trim: mat(V.trim),
    tray: mat(V.tray),
    inner: new THREE.MeshStandardMaterial({ color: 0x050507, roughness: 0.9 }),
    tip: new THREE.MeshPhysicalMaterial({ side: THREE.DoubleSide, color: V.tip.color, roughness: V.tip.roughness, sheen: 0.2, sheenColor: new THREE.Color(V.tipSheen), sheenRoughness: 0.6 }),
    nozzleMesh: new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.9 }),
    chrome: new THREE.MeshPhysicalMaterial({ color: 0xcfd3da, metalness: 1, roughness: 0.22 }),
    gold: new THREE.MeshPhysicalMaterial({ color: 0xd9a95f, metalness: 1, roughness: 0.25 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x0d0e10, roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.88 }),
    screen: new THREE.MeshPhysicalMaterial({ color: 0x020203, roughness: 0.1, clearcoat: 1, clearcoatRoughness: 0.05 }),
    darkGrille: new THREE.MeshStandardMaterial({ map: grilleTex("#3a3d43", "#060607", 7), roughness: 0.4, metalness: 0.6 }),
    driver: new THREE.MeshPhysicalMaterial({ color: 0x9aa0ab, roughness: 0.35, metalness: 0.6, clearcoat: 0.6, iridescence: 0.3 }),
    magnet: new THREE.MeshStandardMaterial({ color: 0x55585f, roughness: 0.3, metalness: 1 }),
  };
}

/* ------------------------------------------------------------------ shared pieces */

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
/** A dome ear tip pointing down -X with a closed back (the Liberty tips), `w` the dome radius, `len` its length. */
function earTip(M, reg, { w = 0.062, len = 0.12, r0 = 0.044, oval = 1.12, mouth = 0.036 } = {}) {
  const g = new THREE.Group();
  const prof = [new THREE.Vector2(0.03, 0)];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    prof.push(new THREE.Vector2(r0 + w * Math.sin(Math.min(1, (1 - t) / 0.75) * Math.PI * 0.5) * (0.8 + 0.2 * Math.min(1, t * 5)), t * len));
  }
  const tip = reg(new THREE.Mesh(new THREE.LatheGeometry(prof, 48).rotateZ(Math.PI / 2), M.tip), "tips");
  tip.scale.set(1, 1, oval);
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(mouth, 28).rotateY(-Math.PI / 2), M.nozzleMesh);
  mesh.position.x = -len - 0.002;
  g.add(tip, mesh);
  return g;
}
function placeTip(tipGroup, from, to, push = 0.01) {
  const d = new THREE.Vector3().subVectors(to, from).normalize();
  tipGroup.position.copy(to).addScaledVector(d, push);
  tipGroup.quaternion.setFromUnitVectors(V3(-1, 0, 0), d);
}
function touchFace(a, b, grid, dome, side) {
  const t = new THREE.Mesh(ovalDisc(a, b, 2.6, (u, v) => dome * (1 - Math.min(1, u * u + v * v)), { rings: 12, seg: 72 }), touchPanelMaterial(grid));
  t.rotation.y = Math.PI / 2;
  t.userData.part = "touch";
  t.userData.side = side === "R" ? 1 : 0;
  t.renderOrder = 2;
  return t;
}
const faceY = (o, n) => { o.quaternion.setFromUnitVectors(V3(0, 1, 0), n); return o; };
const cap = (a, b, r) => capsule(a.x, a.y, a.z, b.x, b.y, b.z, r);

/* ------------------------------------------------------------------ buds: shapes */

const STEP_BUD = 0.0046;

/** A tapered stadium stem extruded through X (flat outer face, rounded edges). Returns the field and its 2D outline. */
function stemField(P) {
  const d2 = (y, z) => {
    const h = clamp(y, P.bottom, P.top);
    const k = (h - P.bottom) / (P.top - P.bottom);
    return Math.hypot(y - h, z) - (P.wBot + (P.wTop - P.wBot) * k);
  };
  const f = (x, y, z) => {
    const dd = d2(y, z);
    const wx = dd + P.rr, wy = Math.abs(x) - P.t + P.rr;
    return Math.min(Math.max(wx, wy), 0) + Math.hypot(Math.max(wx, 0), Math.max(wy, 0)) - P.rr;
  };
  return { f, d2 };
}

// Liberty 4 / 4 Pro: a long stem, a round head behind its top and an angled nozzle.
function stemBudShape(P) {
  const stem = stemField(P);
  const head = sphere(P.head.x, P.head.y, P.head.z, P.head.r);
  const nA = V3(...P.noz.a), nB = V3(...P.noz.b);
  const noz = cap(nA, nB, P.noz.r);
  // The inset glass plate on the stem's outer face (a shallow recess with a bezel round it).
  const inset = P.inset || 0.016;
  const plate = (x, y, z) => Math.max(stem.d2(y, z) + inset, P.t - P.depth - x);
  // Squeeze grooves along the stem sides (Liberty 4 Pro).
  const grooves = P.grooves ? [-1, 1].map((s) => capsule(P.t - 0.002, P.grooves.y0, s * P.grooves.z, P.t - 0.002, P.grooves.y1, s * P.grooves.z, 0.0045)) : [];
  const micFoot = roundBox(P.t, P.bottom + 0.07, 0, 0.012, 0.018, 0.008, 0.007);
  const micTop = P.micTop ? capsule(0, P.top + P.wTop - 0.01, -0.012, 0, P.top + P.wTop - 0.01, 0.012, 0.0045) : null;
  const f = (x, y, z) => {
    let d = smin(stem.f(x, y, z), head(x, y, z), 0.07);
    d = smin(d, noz(x, y, z), 0.05);
    if (P.plate) d = smax(d, -plate(x, y, z), 0.012);
    for (const g of grooves) d = smax(d, -g(x, y, z), 0.002);
    d = smax(d, -micFoot(x, y, z), 0.003);
    if (micTop) d = smax(d, -micTop(x, y, z), 0.002);
    return d;
  };
  const dir = nB.clone().sub(nA).normalize();
  const tipCut = cap(nB, nB.clone().addScaledVector(dir, 0.15), 0.1);
  const cut = (x, y, z) => Math.min(f(x, y, z), tipCut(x, y, z));
  const mix = (x, y, z) => (P.plate ? sstep(-inset + 0.003, -inset - 0.01, stem.d2(y, z)) * sstep(P.t - 0.016, P.t - P.depth - 0.002, x) : 0);
  return { f, cut, mix, ...P, nA, nB, dir, stem, R: 0.95, min: [-0.34, P.bottom - 0.08, -0.2], max: [0.1, P.top + 0.14, 0.2] };
}
const LIB4 = {
  top: 0.1, bottom: -0.52, wTop: 0.08, wBot: 0.046, t: 0.05, rr: 0.027, plate: true, depth: 0.008, inset: 0.017,
  head: { x: -0.1, y: 0.03, z: -0.01, r: 0.135 }, noz: { a: [-0.15, 0.01, 0.01], b: [-0.215, -0.02, 0.05], r: 0.055 },
};
const LIB4PRO = {
  top: 0.12, bottom: -0.58, wTop: 0.087, wBot: 0.05, t: 0.066, rr: 0.058, plate: false, depth: 0,
  head: { x: -0.115, y: 0.05, z: 0.0, r: 0.142 }, noz: { a: [-0.16, 0.03, 0.0], b: [-0.23, 0.0, 0.04], r: 0.058 },
  grooves: { y0: -0.04, y1: -0.4, z: 0.032 }, micTop: true,
};

const P20I = {
  top: 0.09, bottom: -0.29, wTop: 0.096, wBot: 0.07, t: 0.068, rr: 0.055, plate: true, depth: 0.006, inset: 0.02,
  head: { x: -0.11, y: 0.035, z: 0.0, r: 0.14 }, noz: { a: [-0.15, 0.015, 0.01], b: [-0.215, -0.015, 0.045], r: 0.056 },
};

// Liberty 3 Pro: a flat oval face cap in a chrome rim on a soft, wide body, a chrome nozzle ring and a swept silicone wing.
const roundOvalX = (h, a, b, rr, cz = 0) => (x, y, z) => {
  const r2 = (Math.hypot(y / a, (z - cz) / b) - 1) * Math.min(a, b);
  const dx = r2 + rr, dy = Math.abs(x) - h + rr;
  return Math.min(Math.max(dx, dy), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) - rr;
};
function lib3Shape() {
  const H = 0.04, A = 0.215, B = 0.178; // face cap: half thickness, half height (Y), half width (Z)
  const BACK = -0.13; // the back of the soft body
  // The body: the oval of the face cap, tapering softly toward the back like a bean, with a rounded back.
  const body = (x, y, z) => {
    const t = clamp((H - x) / (H - BACK), 0, 1);
    const sc = 1 - 0.34 * Math.pow(t, 1.25);
    const a = A * sc, b = B * sc;
    const r2 = (Math.hypot(y / a, (z) / b) - 1) * Math.min(a, b);
    const rr = 0.035 + 0.06 * t;
    const dx = r2 + rr, dy = Math.max(x - H, BACK - x) + rr;
    return Math.min(Math.max(dx, dy), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) - rr;
  };
  const nA = V3(-0.1, -0.07, 0.02), nB = V3(-0.225, -0.1, 0.035);
  const noz = cap(nA, nB, 0.066);
  const dir = nB.clone().sub(nA).normalize();
  // The ear wing: a soft fin swept round the nozzle's base on one side, flaring outward, longest at its tongue.
  const o = nA.clone().addScaledVector(dir, 0.0);
  const up = V3(0, 1, 0).sub(dir.clone().multiplyScalar(dir.y)).normalize();
  const side = new THREE.Vector3().crossVectors(dir, up).normalize();
  const wing = (x, y, z) => {
    const px = x - o.x, py = y - o.y, pz = z - o.z;
    const u = px * dir.x + py * dir.y + pz * dir.z;
    const ry = px * up.x + py * up.y + pz * up.z, rz = px * side.x + py * side.y + pz * side.z;
    const r = Math.hypot(ry, rz);
    const phi = Math.atan2(rz, ry); // 0 = up
    const tongue = 0.5 + 0.5 * Math.cos(phi + 0.9); // longest toward the lower back
    const umax = 0.04 + 0.12 * Math.pow(tongue, 1.4);
    const R = 0.1 + 0.95 * Math.max(0, u);
    const shell = Math.abs(r - R) * 0.8 - 0.02;
    const gate = Math.max(-u - 0.02, u - umax);
    const sector = (-Math.cos(phi - 0.2)) * 0.2 - 0.03; // keep the lower-back half
    return smax(smax(shell, gate, 0.02), sector, 0.03);
  };
  const f = (x, y, z) => {
    let d = smin(body(x, y, z), noz(x, y, z), 0.04);
    d = smin(d, wing(x, y, z), 0.02);
    return d;
  };
  const tipCut = cap(nB, nB.clone().addScaledVector(dir, 0.12), 0.09);
  const cut = (x, y, z) => Math.min(f(x, y, z), tipCut(x, y, z));
  // 1 on the chrome rim round the face cap
  const mix = (x, y, z) => sstep(H - 0.022, H - 0.006, x) * sstep(0.7, 0.88, Math.hypot(y / A, z / B));
  return { f, cut, mix, H, A, B, nA, nB, dir, R: 0.95, min: [-0.36, -0.3, -0.26], max: [0.09, 0.28, 0.26] };
}

const SHAPES = {
  "sc-liberty4": () => stemBudShape(LIB4),
  "sc-liberty4-pro": () => stemBudShape(LIB4PRO),
  "sc-liberty3-pro": lib3Shape,
  "sc-p20i": () => stemBudShape(P20I),
};

/* ------------------------------------------------------------------ buds: parts */

function budStem(side, M, reg, S, v) {
  const geo = cached(`scmore-${v}-bud`, () => sdfGeometry(S.f, S.min, S.max, STEP_BUD, { mix: S.mix }));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.shell), "mics");
  const tipGroup = new THREE.Group();
  const pro = v === "sc-liberty4-pro";
  tipGroup.add(earTip(M, reg, pro ? { w: 0.058, len: 0.11, oval: 1.08 } : { w: 0.064, len: 0.125, oval: 1.12 }));
  placeTip(tipGroup, S.nA, S.nB);
  const tipBase = tipGroup.position.x;
  const drv = driverGroup(M, reg);
  drv.position.set(S.head.x - 0.02, S.head.y, S.head.z);
  const drvBase = drv.position.x;
  // Touch area: the stem's flat outer face.
  const midY = (S.top + S.bottom) / 2 + 0.05, halfL = (S.top - S.bottom) * 0.36;
  const touch = touchFace(S.wBot * 0.9, halfL, pro ? [7, 22] : [7, 24], 0.0, side);
  touch.position.set(S.t + 0.0015, midY, 0);
  const micMat = new THREE.MeshStandardMaterial({ color: 0x020202, roughness: 1, emissive: new THREE.Color(0) });
  const foot = reg(new THREE.Mesh(new THREE.CapsuleGeometry(0.006, 0.02, 4, 10), micMat), "mics");
  foot.position.set(S.t - 0.004, S.bottom + 0.07, 0);
  g.add(head, tipGroup, drv, touch, foot);
  if (S.micTop) {
    const top = reg(new THREE.Mesh(new THREE.CapsuleGeometry(0.0042, 0.022, 4, 10).rotateX(Math.PI / 2), micMat), "mics");
    top.position.set(0, S.top + S.wTop - 0.01, 0);
    g.add(top);
  }
  return { group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMat, micAt: V3(S.t, S.bottom + 0.07, 0), tipBase, drvBase };
}

function budLib3(side, M, reg, S, v) {
  const geo = cached(`scmore-${v}-bud`, () => sdfGeometry(S.f, S.min, S.max, STEP_BUD, { mix: S.mix }));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.shell), "mics");
  // The brushed-glass face plate set in the cap, with a mesh microphone slot near its upper edge.
  const plate = reg(new THREE.Mesh(ovalDisc(S.A - 0.022, S.B - 0.022, 2.2, (u, w) => 0.003 + 0.007 * (1 - Math.min(1, u * u + w * w)), { rings: 12, seg: 72 }), M.plate), "touch");
  plate.rotation.y = Math.PI / 2;
  plate.position.x = S.H + 0.0005;
  const touch = touchFace(S.A - 0.03, S.B - 0.03, [16, 14], 0.011, side);
  touch.position.x = S.H + 0.0015;
  const micMat = M.darkGrille.clone();
  micMat.emissive = new THREE.Color(0);
  const mic = reg(new THREE.Mesh(new THREE.CapsuleGeometry(0.014, 0.036, 4, 12).rotateZ(Math.PI / 2).rotateX(0), micMat), "mics");
  mic.scale.x = 0.3;
  mic.position.set(S.H + 0.012, 0.115, -0.075);
  mic.rotation.set(0, 0, 0);
  const micHolder = new THREE.Group();
  micHolder.add(mic);
  mic.rotation.x = Math.PI / 2;
  mic.rotation.z = 0.3;
  // The chrome ring round the nozzle's base, and the tip.
  const ring = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.0715, 0.0715, 0.04, 48, 1, true).rotateZ(Math.PI / 2), M.chrome), "tips");
  const ringPos = S.nA.clone().addScaledVector(S.dir, 0.075);
  ring.position.copy(ringPos);
  ring.quaternion.setFromUnitVectors(V3(1, 0, 0), S.dir.clone().multiplyScalar(-1).negate());
  ring.quaternion.setFromUnitVectors(V3(1, 0, 0), S.dir);
  ring.material.side = THREE.DoubleSide;
  const tipGroup = new THREE.Group();
  tipGroup.add(earTip(M, reg, { w: 0.032, len: 0.085, r0: 0.046, oval: 1.05, mouth: 0.034 }));
  placeTip(tipGroup, S.nA, S.nB, 0.015);
  const tipBase = tipGroup.position.x;
  const drv = driverGroup(M, reg);
  drv.position.set(-0.09, -0.01, 0);
  const drvBase = drv.position.x;
  // The pressure vent on the inner shell.
  const vent = reg(new THREE.Mesh(new THREE.CapsuleGeometry(0.012, 0.03, 4, 10).rotateY(Math.PI / 2), M.inner), "mics");
  vent.position.set(-0.19, -0.14, 0.05);
  vent.visible = false;
  g.add(head, plate, touch, mic, ring, tipGroup, drv);
  return { group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMat, micAt: V3(S.H + 0.012, 0.115, -0.075), tipBase, drvBase, ring };
}

const BUDS = { "sc-liberty4": budStem, "sc-liberty4-pro": budStem, "sc-liberty3-pro": budLib3, "sc-p20i": budStem };

/* ------------------------------------------------------------------ cases */

// A bud pose: which way its outer face points (up, rolled toward the case's outside by `roll`), where its stem or nozzle runs,
// and a yaw so the pair converge toward the front. Built as a basis, then turned into the right bud's Euler rotation.
function poseBasis({ roll = 0, pitch = 0, yaw = 0, lie }) {
  // lie "stem": the bud's +Y runs back (-Z), so the stem foot (-Y) points to the front.
  // lie "axis": the nozzle (-X) runs forward and down by `pitch`.
  let X, Y, Z;
  if (lie === "stem") {
    X = V3(Math.sin(roll), Math.cos(roll), 0);
    Y = V3(0, 0, -1);
    Z = new THREE.Vector3().crossVectors(X, Y);
  } else {
    X = V3(0, Math.cos(pitch), -Math.sin(pitch));
    Y = V3(1, 0, 0);
    Z = new THREE.Vector3().crossVectors(X, Y);
    // roll about the nozzle axis
    const ax = X.clone().multiplyScalar(-1);
    for (const w of [X, Y, Z]) w.applyAxisAngle(ax, roll);
  }
  for (const w of [X, Y, Z]) w.applyAxisAngle(V3(0, 1, 0), yaw);
  return new THREE.Euler().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z), "XYZ");
}
const eul = (o) => { const e = poseBasis(o); return [e.x, e.y, e.z]; };

// Plan half-width/depth, plan shape (n: how square), edge rounding, total height, lid height, lid dome. `pose` seats each
// bud: position (x out from the centre, y above the deck, z) and the right bud's Euler rotation (the left bud mirrors it).
const CASES = {
  "sc-liberty4": {
    hw: 0.54, hd: 0.5, n: 4.2, rr: 0.2, H: 0.64, LH: 0.24, dome: 0.05, lid: { type: "flip", ang: 1.3, slide: 0.0 }, led: "strip", margin: 0.016, band: true,
    pose: { x: 0.25, y: 0.03, z: -0.14, rot: eul({ lie: "stem", roll: -0.6, yaw: -0.2 }) }, view: 7.0,
  },
  "sc-liberty4-pro": {
    hw: 0.6, hd: 0.54, n: 3.6, rr: 0.21, H: 0.78, LH: 0.3, dome: 0.05, lid: { type: "slide", dz: 0.7, dy: 0.04, tilt: 0.0 }, led: "display", margin: 0.016,
    pose: { x: 0.25, y: 0.0, z: -0.14, rot: eul({ lie: "stem", roll: -0.75, yaw: -0.14 }) }, view: 7.2,
  },
  "sc-p20i": {
    hw: 0.52, hd: 0.5, n: 3.4, rr: 0.19, H: 0.52, LH: 0.19, dome: 0.035, lid: { type: "flip", ang: 1.7, slide: 0.0 }, led: "dots", margin: 0.016,
    pose: { x: 0.23, y: 0.03, z: -0.1, rot: eul({ lie: "stem", roll: -0.45, yaw: -0.18 }) }, view: 6.6, lanyard: true,
  },
  "sc-liberty3-pro": {
    hw: 0.66, hd: 0.5, n: 2.5, rr: 0.18, H: 0.74, LH: 0.3, dome: 0.1, lid: { type: "slide", dz: 0.5, dy: 0.006, tilt: 0.05 }, led: "dots", margin: 0.016, band: true,
    pose: { x: 0.27, y: 0.1, z: -0.0, rot: eul({ lie: "axis", pitch: 0.7, roll: 0.0, yaw: 0.0 }) }, view: 7.2,
  },
};
const STEP_CASE = 0.0072;
const CASE_Y = -1.0;
const DECK_DROP = 0.03;

function budPlacement(C, HB, side) {
  const dir = side === "R" ? 1 : -1;
  const [rx, ry, rz] = C.pose.rot;
  const pos = V3(dir * C.pose.x, HB - DECK_DROP + C.pose.y, C.pose.z);
  const euler = new THREE.Euler(rx, dir * ry, dir * rz, "XYZ");
  return { dir, pos, euler, matrix: new THREE.Matrix4().compose(pos, new THREE.Quaternion().setFromEuler(euler), V3(dir, 1, 1)) };
}
function wellFields(S, C, HB) {
  const mk = (side) => {
    const e = budPlacement(C, HB, side).matrix.clone().invert().elements;
    const [b0, b1, b2, , b4, b5, b6, , b8, b9, b10, , b12, b13, b14] = e;
    return (x, y, z) => {
      const lx = b0 * x + b4 * y + b8 * z + b12, ly = b1 * x + b5 * y + b9 * z + b13, lz = b2 * x + b6 * y + b10 * z + b14;
      const rr = Math.hypot(lx, ly, lz);
      return rr > S.R ? rr - S.R + 0.04 : S.cut(lx, ly, lz);
    };
  };
  const L = mk("L"), R = mk("R");
  return (x, y, z) => Math.min(L(x, y, z), R(x, y, z)) - C.margin;
}
/** Plan-view distance of a squircle outline (n: 2 is an ellipse, big n is a rectangle). */
const planOf = (hw, hd, n) => (x, z) => (Math.pow(Math.pow(Math.abs(x) / hw, n) + Math.pow(Math.abs(z) / hd, n), 1 / n) - 1) * Math.min(hw, hd) * 0.82;
const slabOf = (plan, y0, y1, rr) => (x, y, z) => {
  const d2 = plan(x, z);
  const cy = (y0 + y1) / 2, hh = (y1 - y0) / 2;
  const wx = d2 + rr, wy = Math.abs(y - cy) - hh + rr;
  return Math.min(Math.max(wx, wy), 0) + Math.hypot(Math.max(wx, 0), Math.max(wy, 0)) - rr;
};

function caseShapes(v, S) {
  const C = CASES[v];
  const { hw, hd, n, rr, H, LH, dome } = C;
  const HB = H - LH, T = 0.036, g = 0.005;
  const plan = planOf(hw, hd, n);
  const slab = slabOf(plan, 0, H, rr);
  const outer = (x, y, z) => slab(x, y, z) - (dome ? dome * Math.max(0, Math.min(1, (y - HB) / LH)) * Math.max(0, 1 - (x / hw) ** 2 - (z / hd) ** 2 * 0.4) : 0);
  const planIn = planOf(hw - T, hd - T, n);
  const cavity = slabOf(planIn, HB - 0.2, H - T - 0.01, Math.max(0.02, rr - T));
  const deck = slabOf(planIn, HB - DECK_DROP, HB + 0.2, 0.01);
  const wells = wellFields(S, C, HB);
  const usb = roundBox(0, HB * 0.42, -hd, 0.048, 0.015, 0.03, 0.013);
  const bar = C.led === "display" ? roundBox(0, HB - 0.1, hd, 0.19, 0.018, 0.04, 0.016) : null;
  const screen = C.led === "display" ? roundBox(0, HB - DECK_DROP, hd - 0.2, 0.15, 0.03, 0.07, 0.012) : null;
  const base = (x, y, z) => {
    let d = smax(outer(x, y, z), y - (HB - g), 0.02);
    d = smax(d, -deck(x, y, z), 0.02);
    d = smax(d, -Math.max(wells(x, y, z), outer(x, y, z) + 0.045), 0.012);
    d = smax(d, -usb(x, y, z), 0.003);
    if (bar) d = smax(d, -bar(x, y, z), 0.004);
    if (screen) d = smax(d, -screen(x, y, z), 0.003);
    return d;
  };
  const lid = (x, y, z) => smax(smax(outer(x, y, z), HB + g - y, 0.022), -cavity(x, y, z), 0.024);
  return { C, HB, outer, base, lid, cavity, deck, wells };
}

function buildCase(v, S, M, reg) {
  const SH = caseShapes(v, S);
  const { hw, hd, H } = SH.C;
  const HB = SH.HB, C = SH.C, dome = C.dome || 0;
  // Inner surfaces (cavity, tray, wells) are told from the outside by the shapes that cut them, which keeps the seam line smooth.
  const classify = (x, y, z) => (SH.cavity(x, y, z) < 0.007 ? 1 : 0);
  // The base's classification: 2 marks a trim band under the lid seam.
  const classifyBase = (x, y, z, nx, ny, nz) => (SH.deck(x, y, z) < 0.007 || SH.wells(x, y, z) < 0.012 ? 1 : (C.band && y > HB - 0.075 ? 2 : 0));
  const pad = 0.03;
  const baseGeo = cached(`scmore-${v}-case`, () => sdfGeometry(SH.base, [-hw - pad, -pad, -hd - pad], [hw + pad, HB + 0.02, hd + pad], STEP_CASE, { classify: classifyBase }));
  const lidGeo = cached(`scmore-${v}-lid`, () => sdfGeometry(SH.lid, [-hw - pad, HB - 0.02, -hd - pad], [hw + pad, H + dome + 0.05, hd + pad], STEP_CASE, { classify }).translate(0, -HB, hd));
  const caseGroup = new THREE.Group();
  caseGroup.position.y = CASE_Y;
  const baseMesh = reg(new THREE.Mesh(baseGeo, [M.caseBase, M.tray, M.trim]), "case");
  const lidMat = v === "sc-liberty4-pro" ? [M.caseLid, M.caseLid] : [M.caseLid, M.tray];
  const lid = reg(new THREE.Mesh(lidGeo, lidMat), "case");
  caseGroup.add(baseMesh);
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, HB, -hd);
  lidPivot.add(lid);
  caseGroup.add(lidPivot);
  const leds = [];
  const ledMat = () => new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false });
  if (C.led === "strip") {
    // A thin LED strip on the front, just under the seam (three segments for the case battery).
    for (const x of [-0.07, 0, 0.07]) {
      const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.007, 0.052, 4, 10).rotateZ(Math.PI / 2), ledMat());
      m.scale.z = 0.4;
      m.position.set(x, HB - 0.045, surfacePoint(SH.base, V3(0, HB - 0.045, 0), V3(0, 0, 1), 2).z + 0.001);
      m.userData.part = "case";
      caseGroup.add(m);
      leds.push(m);
    }
  } else if (C.led === "display") {
    // A tiny display set into the deck at the front and a touch bar on the front lip.
    const sz = surfacePoint(SH.base, V3(0, HB - 0.2, 0), V3(0, 0, 1), 2).z;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.14).rotateX(-Math.PI / 2), M.screen);
    scr.position.set(0, HB - DECK_DROP - 0.012, hd - 0.2);
    scr.userData.part = "case";
    caseGroup.add(scr);
    for (const x of [-0.07, 0, 0.07]) {
      const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.008, 0.05, 4, 10).rotateZ(Math.PI / 2), ledMat());
      m.rotation.x = -Math.PI / 2;
      m.scale.set(1, 1, 0.4);
      m.position.set(x, HB - DECK_DROP - 0.01, hd - 0.2);
      m.userData.part = "case";
      caseGroup.add(m);
      leds.push(m);
    }
    const barMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.014, 0.34, 6, 16).rotateZ(Math.PI / 2), M.glass);
    barMesh.scale.z = 0.4;
    barMesh.position.set(0, HB - 0.1, sz + 0.003);
    barMesh.userData.part = "case";
    caseGroup.add(barMesh);
  } else {
    // Two small indicator lights in the tray, beside the front of each well.
    for (const x of [-0.19, 0.19]) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.012, 14, 10), ledMat());
      m.position.set(x, HB - DECK_DROP + 0.002, hd - 0.17);
      m.scale.y = 0.4;
      m.userData.part = "case";
      caseGroup.add(m);
      leds.push(m);
    }
  }
  const usbZ = surfacePoint(SH.base, V3(0, HB * 0.42, 0), V3(0, 0, -1), 2).z;
  const port = new THREE.Mesh(new THREE.CapsuleGeometry(0.011, 0.07, 4, 12).rotateZ(Math.PI / 2), M.inner);
  port.scale.z = 0.3;
  port.position.set(0, HB * 0.42, usbZ + 0.004);
  caseGroup.add(port);
  if (C.lanyard) {
    // A wrist cord looped through the right side of the case, lying out on the surface beside it.
    const at = (x, y, z) => V3(hw + x, y, z);
    const curve = new THREE.CatmullRomCurve3([at(-0.02, HB * 0.55, -0.05), at(0.12, HB * 0.3, -0.09), at(0.34, 0.03, -0.1), at(0.52, 0.02, 0.05), at(0.4, 0.02, 0.19), at(0.18, 0.05, 0.12), at(0.09, HB * 0.3, 0.06), at(-0.02, HB * 0.55, 0.05)]);
    const cord = reg(new THREE.Mesh(new THREE.TubeGeometry(curve, 96, 0.016, 10), new THREE.MeshStandardMaterial({ color: 0x23252a, roughness: 0.85 })), "case");
    caseGroup.add(cord);
  }
  return { caseGroup, lidPivot, leds, HB, D: hd * 2, C };
}

function setLid(C, HB, hd, lidPivot, k) {
  const L = C.lid;
  if (L.type === "flip") {
    lidPivot.rotation.x = -L.ang * k;
    lidPivot.position.set(0, HB + 0.02 * k, -hd - L.slide * k);
  } else {
    lidPivot.rotation.x = -L.tilt * k;
    lidPivot.position.set(0, HB + L.dy * k, -hd - L.dz * k);
  }
}

/* ------------------------------------------------------------------ assembly + behaviour */

/** soundcore earbuds. `variant`: "sc-liberty4" | "sc-liberty4-pro" | "sc-liberty3-pro" (the scene ids). */
export function createSoundcoreBudsMore(variant = "sc-liberty4") {
  if (!VARIANTS[variant]) variant = "sc-liberty4";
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
    bud.group.scale.x = P.dir;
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
  setLid(C, HB, D / 2, lidPivot, 1);

  const api = {
    root, sides, parts: partMats,
    touchPanel: sides.R.touch, touchPanels,
    gestureMode: "tap",
    pickables: [],
    accent: new THREE.Color(0x5aa9ff),
    hover: null,
    baseY: 0.1,
    shieldScale: [0.34, 0.4, 0.38],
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
      setLid(C, HB, D / 2, lidPivot, easeInOut(lidOpen));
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
      const caseLevel = s.caseBattery;
      const lit = caseLevel == null ? leds.length : caseLevel >= 4 ? leds.length : caseLevel >= 2 ? Math.min(leds.length, 2) : 1;
      leds.forEach((m, i) => {
        let on = 0;
        if (ledMode === "connected") on = i < lit ? 0.9 : 0;
        else if (ledMode === "pairing") on = Math.sin(t * 12) > 0 ? 1 : 0;
        else if (ledMode === "charging") on = i < lit ? 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2 - i * 0.6)) : 0;
        m.material.color.copy(ledColor).multiplyScalar(on * 3);
      });
    },
  };
  root.traverse((o) => { if (o.isMesh && o.userData.part) api.pickables.push(o); });
  api.pickables.push(...touchPanels.filter((p) => !api.pickables.includes(p)));
  return api;
}

const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
