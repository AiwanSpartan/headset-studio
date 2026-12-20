// Procedural Google Pixel Buds and their charging cases (no logos or lettering anywhere), shaped from product
// photos, Google's spec sheets and reviews:
//   google-pixel-buds-pro   Pixel Buds Pro (2022): a plump rounded bean with a smooth, slightly glossy circular
//                           touch cap ringed by a fine seam, an angled nozzle with an oval silicone tip, a tiny mic
//                           pinhole and a pressure-vent slot. The case is a soft-touch egg/pebble (63 x 50 x 25 mm)
//                           with a domed lid that hinges up along its long back edge.
//   google-pixel-buds-pro2  Pixel Buds Pro 2 (2024): a smaller, lighter bud (4.7 g) with a flatter, wider touch
//                           face, a short nozzle and the curved silicone stabiliser fin that hooks into the ear.
//                           The case is a squarer, flatter pebble with a shallow lid and a clear lip.
// Default finish: Charcoal. Real sizes: one unit here is about 55 mm.
// Same API as createSonyBuds (sony-buds.js), so the stage, effects, hotspots and UI drive these unchanged. The
// case wells are cut from the bud shapes themselves, so every bud sits snugly in its own pocket.
import * as THREE from "three";
import { grainTexture } from "./textures.js";
import { ovalDisc, touchPanelMaterial } from "./headphones.js";
import { cached } from "./geo-cache.js";
import { sdfGeometry, surfacePoint, ellipsoid, capsule, roundBox, roundRect2, smin, smax } from "./sdf.js";

const GRAIN = grainTexture(512, 0.7);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/* ------------------------------------------------------------------ finishes + variants */

// Finishes per variant: body, case, face (touch cap), silicone. The first is the default (Charcoal).
const FINISHES = {
  "google-pixel-buds-pro": {
    // Charcoal buds in a matte off-white case with a black collar, tray and lid lining.
    charcoal: { label: "Charcoal", body: 0x2d2f33, face: 0x34363b, case: 0xc2bfb8, lid: 0xc7c4bd, tip: 0x232427, inner: 0x141517 },
    carbon: { label: "Carbon", body: 0x2d2f33, face: 0x34363b, case: 0x2a2b2f, lid: 0x303236, tip: 0x232427 },
    fog: { label: "Fog", body: 0xb9bcc0, face: 0xc4c7cb, case: 0xb3b6ba, lid: 0xbcbfc3, tip: 0x9a9da1 },
    lemongrass: { label: "Lemongrass", body: 0xc9cf6c, face: 0xd2d878, case: 0xc2c866, lid: 0xcbd070, tip: 0xa5ab52 },
    coral: { label: "Coral", body: 0xe9806d, face: 0xee8c79, case: 0xe27a68, lid: 0xea8471, tip: 0xc4614f },
  },
  "google-pixel-buds-pro2": {
    hazel: { label: "Hazel", body: 0x6d6a5f, face: 0x75726a, case: 0x67645a, lid: 0x6e6b61, tip: 0x4d4b43 },
    porcelain: { label: "Porcelain", body: 0xe6e3dc, face: 0xeeebe4, case: 0xe0ddd6, lid: 0xe8e5de, tip: 0xc9c6bf },
    wintergreen: { label: "Wintergreen", body: 0x94b09f, face: 0x9fbba9, case: 0x8dab98, lid: 0x97b3a2, tip: 0x768f82 },
    peony: { label: "Peony", body: 0xe3b0b8, face: 0xeab9c1, case: 0xdca7b0, lid: 0xe4b1b9, tip: 0xbf8a93 },
  },
};
// Pro 2 is sold in Hazel; Charcoal is kept as the default for both so the models read as one family.
FINISHES["google-pixel-buds-pro2"] = {
  charcoal: { label: "Charcoal", body: 0x2a2c30, face: 0x303236, case: 0xc2bfb8, lid: 0xc7c4bd, tip: 0x202124, inner: 0x141517 },
  carbon: { label: "Carbon", body: 0x2a2c30, face: 0x303236, case: 0x27282c, lid: 0x2d2e32, tip: 0x202124 },
  ...FINISHES["google-pixel-buds-pro2"],
};

const VARIANTS = {
  "google-pixel-buds-pro": {
    body: { roughness: 0.62, bump: 0.12 },
    face: { roughness: 0.34, clearcoat: 0.45, clearcoatRoughness: 0.3 },
    case: { roughness: 0.74, bump: 0.2 },
    lid: { roughness: 0.74, bump: 0.2 },
    fin: false,
  },
  "google-pixel-buds-pro2": {
    body: { roughness: 0.6, bump: 0.1 },
    face: { roughness: 0.38, clearcoat: 0.3, clearcoatRoughness: 0.35 },
    case: { roughness: 0.7, bump: 0.18 },
    lid: { roughness: 0.58, bump: 0.12, clearcoat: 0.12, clearcoatRoughness: 0.5 },
    fin: true,
  },
};

function mat(o, color) {
  return new THREE.MeshPhysicalMaterial({
    color, roughness: o.roughness, metalness: 0, clearcoat: o.clearcoat || 0, clearcoatRoughness: o.clearcoatRoughness ?? 0.5,
    bumpMap: o.bump ? GRAIN : null, bumpScale: o.bump || 0, sheen: 0.1, sheenColor: new THREE.Color(0x5a5e68), sheenRoughness: 0.7,
  });
}
/** One material with two finishes, blended per vertex by the geometry's aMix attribute (see sony-buds.js). */
function twoTone(base, alt) {
  const m = base.clone();
  const c2 = new THREE.Color(alt.color);
  m.userData.alt = c2;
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
  m.customProgramCacheKey = () => "pixelTwoTone";
  return m;
}

const wellColor = (f) => f.inner ?? new THREE.Color(f.case).multiplyScalar(0.72).getHex();

function materials(v, F) {
  const V = VARIANTS[v];
  return {
    body: mat(V.body, F.body),
    shell: twoTone(mat(V.body, F.body), { color: F.face, roughness: V.face.roughness, clearcoat: V.face.clearcoat }),
    case: mat(V.case, F.case),
    caseLid: mat(V.lid, F.lid),
    inner: new THREE.MeshStandardMaterial({ color: 0x08080a, roughness: 0.85 }),
    well: new THREE.MeshStandardMaterial({ color: wellColor(F), roughness: 0.85 }),
    collar: new THREE.MeshStandardMaterial({ color: F.inner ?? new THREE.Color(F.case).multiplyScalar(0.55).getHex(), roughness: 0.7 }),
    silicone: new THREE.MeshPhysicalMaterial({ color: F.tip, roughness: 0.5, sheen: 0.25, sheenColor: new THREE.Color(0x4a4e58) }),
    fin: new THREE.MeshPhysicalMaterial({ color: F.tip, roughness: 0.55, sheen: 0.3, sheenColor: new THREE.Color(0x4a4e58), side: THREE.DoubleSide }),
    sleeve: new THREE.MeshStandardMaterial({ color: 0x2b2c30, roughness: 0.5 }),
    mesh: new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.8 }),
    pin: new THREE.MeshStandardMaterial({ color: 0xb9a15e, roughness: 0.32, metalness: 0.95 }),
    driver: new THREE.MeshPhysicalMaterial({ color: 0x9aa0ab, roughness: 0.35, metalness: 0.6, clearcoat: 0.6, iridescence: 0.3 }),
    magnet: new THREE.MeshStandardMaterial({ color: 0x55585f, roughness: 0.3, metalness: 1 }),
  };
}

/* ------------------------------------------------------------------ shared pieces */

/** Silicone ear tip pointing down -X (same construction as sony-buds.js), slightly oval like Google's. */
function earTip(M, reg, S) {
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
  tip.scale.set(1, 1, S.tipOval);
  g.add(tip);
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.05, 28, 1, true).rotateZ(Math.PI / 2), M.sleeve);
  sleeve.position.x = -0.185;
  sleeve.scale.set(1, 1, S.tipOval);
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
  const prof = typeof dome === "function" ? dome : (u, v) => dome * (1 - Math.min(1, u * u + v * v));
  const t = new THREE.Mesh(ovalDisc(a, b, 2.2, prof, { rings: 12, seg: 72 }), touchPanelMaterial([12, 12]));
  t.rotation.y = Math.PI / 2;
  t.userData.part = "touch";
  t.userData.side = side === "R" ? 1 : 0;
  t.renderOrder = 2;
  return t;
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
/** Distance to a capsule along a segment, taking points rather than numbers. */
const cap = (a, b, r) => capsule(a.x, a.y, a.z, b.x, b.y, b.z, r);
/** An oval ring groove round the X axis through (D, 0, cz): centre-line radius gr (stretched in z by kz). */
const faceGroove = (D, cz, gr, kz, w, depth) => (x, y, z) => {
  const rad = Math.hypot(y, (z - cz) / kz);
  const dr = Math.abs(rad - gr) - w, dx = Math.abs(x - D) - depth;
  return Math.max(dr, dx);
};

/** A tube along points that tapers from radius r0 to r1 and ends in a rounded tip (the stabiliser fin). */
function taperTube(points, r0, r1, seg = 40, around = 16) {
  const curve = new THREE.CatmullRomCurve3(points, false, "centripetal");
  const frames = curve.computeFrenetFrames(seg, false);
  const pos = [], idx = [];
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, P = curve.getPointAt(t), N = frames.normals[i], B = frames.binormals[i];
    const r = r0 + (r1 - r0) * t;
    for (let j = 0; j < around; j++) {
      const a = (j / around) * Math.PI * 2;
      pos.push(P.x + (N.x * Math.cos(a) + B.x * Math.sin(a)) * r, P.y + (N.y * Math.cos(a) + B.y * Math.sin(a)) * r, P.z + (N.z * Math.cos(a) + B.z * Math.sin(a)) * r);
    }
  }
  for (let i = 0; i < seg; i++) for (let j = 0; j < around; j++) {
    const a = i * around + j, b = i * around + ((j + 1) % around), c = (i + 1) * around + j, d = (i + 1) * around + ((j + 1) % around);
    idx.push(a, b, c, b, d, c);
  }
  // Rounded end: a quarter-sphere of rings closing to a point.
  const tipC = curve.getPointAt(1), tipT = curve.getTangentAt(1), Nn = frames.normals[seg], Bb = frames.binormals[seg];
  let prev = seg * around;
  for (const ang of [0.5, 1.0, 1.35]) {
    const rr = r1 * Math.cos(ang), off = r1 * Math.sin(ang), start = pos.length / 3;
    for (let j = 0; j < around; j++) {
      const a = (j / around) * Math.PI * 2;
      pos.push(tipC.x + tipT.x * off + (Nn.x * Math.cos(a) + Bb.x * Math.sin(a)) * rr, tipC.y + tipT.y * off + (Nn.y * Math.cos(a) + Bb.y * Math.sin(a)) * rr, tipC.z + tipT.z * off + (Nn.z * Math.cos(a) + Bb.z * Math.sin(a)) * rr);
    }
    for (let j = 0; j < around; j++) { const k = (j + 1) % around; idx.push(prev + j, prev + k, start + j, prev + k, start + k, start + j); }
    prev = start;
  }
  const apex = pos.length / 3;
  pos.push(tipC.x + tipT.x * r1, tipC.y + tipT.y * r1, tipC.z + tipT.z * r1);
  for (let j = 0; j < around; j++) idx.push(prev + j, prev + ((j + 1) % around), apex);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/* ------------------------------------------------------------------ buds: shapes */

const STEP_BUD = 0.0058;

/** Height of a dome of radius Rd (centre on the X axis, apex at x = D) at the radial distance r. */
const domeX = (D, Rd, r) => D - Rd + Math.sqrt(Math.max(0, Rd * Rd - r * r));
const domeCut = (D, Rd, CZ) => (x, y, z) => Math.hypot(x - (D - Rd), y, z - CZ) - Rd;

// Pixel Buds Pro: a plump barrel with a smoothly domed, matte face, an angled nozzle low at the front with a big oval
// silicone tip, and a long rounded slot (mic and vent) near the edge of the face.
function proShape() {
  const D = 0.13, CZ = -0.012, Rd = 0.42;
  const shell = ellipsoid(0, 0.012, -0.01, 0.2, 0.2, 0.21);
  const back = ellipsoid(-0.085, 0.02, -0.045, 0.15, 0.165, 0.165);
  const HC = V3(-0.09, -0.06, 0.1);
  const housing = ellipsoid(HC.x, HC.y, HC.z, 0.12, 0.11, 0.125);
  const sA = V3(-0.13, -0.075, 0.11), sB = V3(-0.235, -0.088, 0.14);
  const stem = cap(sA, sB, 0.052);
  const dome = domeCut(D, Rd, CZ);
  const body = (x, y, z) => {
    let d = smin(smin(shell(x, y, z), back(x, y, z), 0.07), housing(x, y, z), 0.045);
    d = smin(d, stem(x, y, z), 0.045);
    return smax(d, dome(x, y, z), 0.05);
  };
  // The slot: a rounded groove following the rim of the face.
  const sp1 = V3(0, 0.05, -0.1), sp2 = V3(0, 0.1, -0.03);
  const slotP = (p) => V3(domeX(D, Rd, Math.hypot(p.y, p.z - CZ)) + 0.002, p.y, p.z);
  const a1 = slotP(sp1), a2 = slotP(sp2);
  const slot = capsule(a1.x, a1.y, a1.z, a2.x, a2.y, a2.z, 0.0085);
  const f = (x, y, z) => smax(body(x, y, z), -slot(x, y, z), 0.003);
  const dir = sB.clone().sub(sA).normalize();
  const tipCut = cap(sB, sB.clone().addScaledVector(dir, 0.26), 0.1);
  const cut = (x, y, z) => Math.min(f(x, y, z), tipCut(x, y, z));
  return {
    f, cut, D, CZ, Rd, padR: 0.128, sA, sB, micAt: a2.clone(), tipOval: 0.84, fin: null, grille: null,
    ventAt: V3(-0.07, -0.168, 0.08),
    min: [-0.34, -0.3, -0.34], max: [0.18, 0.28, 0.34],
  };
}

// Pixel Buds Pro 2: a smaller, rounder pebble with a wide domed face, an oval mesh vent on the face, a short nozzle with a
// big round tip and the stabiliser fin: a short, tapered silicone horn standing up off the back of the body.
function pro2Shape() {
  const D = 0.108, CZ = -0.01, Rd = 0.36;
  const shell = ellipsoid(0, 0.0, -0.01, 0.17, 0.185, 0.2);
  const back = ellipsoid(-0.07, 0.015, -0.05, 0.13, 0.15, 0.15);
  const HC = V3(-0.075, -0.055, 0.1);
  const housing = ellipsoid(HC.x, HC.y, HC.z, 0.105, 0.1, 0.115);
  const sA = V3(-0.11, -0.07, 0.11), sB = V3(-0.205, -0.082, 0.135);
  const stem = cap(sA, sB, 0.048);
  const dome = domeCut(D, Rd, CZ);
  const body = (x, y, z) => {
    let d = smin(smin(shell(x, y, z), back(x, y, z), 0.06), housing(x, y, z), 0.04);
    d = smin(d, stem(x, y, z), 0.04);
    return smax(d, dome(x, y, z), 0.05);
  };
  // The oval mesh vent is a separate dark oval laid on the dome (see budPixel), so its edge is a clean ellipse.
  const gAt = V3(0, -0.07, -0.07);
  const gx = domeX(D, Rd, Math.hypot(gAt.y, gAt.z - CZ));
  const f = body;
  // The stabiliser: a small, soft, blunt nub that curves along the upper rear edge of the bud, barely proud of the body.
  const finPts = [[-0.1, 0.12, -0.15], [-0.09, 0.17, -0.1], [-0.08, 0.19, -0.04], [-0.07, 0.185, 0.03], [-0.065, 0.165, 0.09]].map((p) => V3(...p));
  const finCaps = [];
  for (let i = 1; i < finPts.length; i++) finCaps.push(cap(finPts[i - 1], finPts[i], 0.04));
  const dir = sB.clone().sub(sA).normalize();
  const tipCut = cap(sB, sB.clone().addScaledVector(dir, 0.26), 0.095);
  const cut = (x, y, z) => { let d = Math.min(f(x, y, z), tipCut(x, y, z)); for (const c of finCaps) d = Math.min(d, c(x, y, z) - 0.006); return d; };
  return {
    f, cut, D, CZ, Rd, padR: 0.115, sA, sB, micAt: V3(gx, gAt.y, gAt.z), tipOval: 0.9, fin: { pts: finPts },
    grille: { at: V3(gx, gAt.y, gAt.z), ry: 0.034, rz: 0.052, n: V3(1, 0, 0) },
    ventAt: V3(-0.06, -0.15, 0.085),
    min: [-0.3, -0.26, -0.34], max: [0.16, 0.42, 0.3],
  };
}

const SHAPES = { "google-pixel-buds-pro": proShape, "google-pixel-buds-pro2": pro2Shape };

/* ------------------------------------------------------------------ buds: parts */

function budPixel(side, M, reg, S, v) {
  const geo = cached(`pixel-${v}-bud`, () => sdfGeometry(S.f, S.min, S.max, STEP_BUD, {
    // The circular touch cap takes the smoother, slightly glossier finish; the rest of the bean is soft-touch.
    mix: (x, y, z, nx) => sstep(0.9, 0.97, nx) * sstep(S.D - 0.016, S.D - 0.006, x) * sstep(S.padR + 0.004, S.padR - 0.01, Math.hypot(y, z - S.CZ)),
  }));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.shell), "touch");
  const touch = touchFace(S.padR, S.padR, (u, v) => domeX(S.D, S.Rd, Math.min(1, Math.hypot(u, v)) * S.padR) - S.D, side);
  touch.position.set(S.D + 0.0012, 0, S.CZ);
  // The mic: a dark rounded slot on the Pro; on the Pro 2 an oval mesh vent sits in a shallow pocket.
  const micMat = M.inner.clone();
  micMat.emissive = new THREE.Color(0);
  let mic;
  if (S.grille) {
    const gr = S.grille;
    const ventGeo = ovalDisc(gr.rz, gr.ry, 2, (u, v) => domeX(S.D, S.Rd, Math.hypot(gr.at.y + v * gr.ry, gr.at.z - u * gr.rz - S.CZ)) - gr.at.x, { rings: 8, seg: 96 }).rotateY(Math.PI / 2);
    mic = reg(new THREE.Mesh(ventGeo, micMat), "mics");
    mic.position.copy(gr.at).add(V3(0.0015, 0, 0));
  } else {
    mic = reg(new THREE.Mesh(new THREE.CapsuleGeometry(0.0072, 0.05, 4, 10).rotateX(Math.PI / 2), micMat), "mics");
    mic.position.copy(S.micAt).add(V3(0.0, -0.025, 0.033).multiplyScalar(0));
    mic.visible = false; // the slot is cut into the face; this only carries the glow and hover
  }
  // The pressure vent: a small dark slot on the underside of the housing.
  const vent = reg(new THREE.Mesh(new THREE.CapsuleGeometry(0.0065, 0.04, 4, 10).rotateX(Math.PI / 2).rotateZ(Math.PI / 2), M.mesh), "mics");
  const vp = surfacePoint(S.f, V3(S.ventAt.x, S.ventAt.y + 0.08, S.ventAt.z), V3(0, -1, 0), 0.4);
  vent.position.copy(vp).add(V3(0, 0.003, 0));
  faceY(vent, V3(0, -1, 0));
  // Two gold charging contacts on the inner back.
  const pins = [];
  for (const dz of [-0.04, 0.0]) {
    const p = surfacePoint(S.f, V3(-0.12, -0.05, dz - 0.09), V3(0, -0.7, -0.7).normalize(), 0.4);
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.005, 16), M.pin);
    pin.position.copy(p);
    faceY(pin, V3(0, -0.7, -0.7).normalize());
    pins.push(pin);
  }
  const tipGroup = earTip(M, reg, S);
  placeTip(tipGroup, S.sA, S.sB);
  const drv = driverGroup(M, reg);
  drv.position.set(-0.08, 0, 0);
  g.add(head, touch, vent, ...pins, tipGroup, drv);
  if (mic.visible) g.add(mic);
  let finMesh = null;
  if (S.fin) {
    // The stabiliser fin: a short horn tapering to a soft rounded tip.
    finMesh = reg(new THREE.Mesh(taperTube(S.fin.pts, 0.045, 0.036), M.fin), "tips");
    g.add(finMesh);
  }
  return { group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMat: mic.material, micAt: S.micAt, tipBase: tipGroup.position.clone(), tipDir: S.sB.clone().sub(S.sA).normalize(), drvBase: drv.position.x, fin: finMesh };
}

/* ------------------------------------------------------------------ cases */

// The case STANDS like an upright egg in landscape: hw = half the width, H = the height, hd = half the depth, `r` is the
// corner radius of the front outline (the larger, the more oval) and rr rounds the front and back faces. The lid is the
// top third (seam above the middle), hinged on the back long edge and opening backwards. `pose` seats each bud in the
// top opening of the base: x out from the centre, y above the rim, z, and the right bud's rotation as a list of
// [axis, angle] steps (the left bud mirrors it); `bs` scales the bud to fit the 25 mm depth. The wells are cut from the
// bud's own shape, grown by `margin`.
const CASES = {
  // The Pro case: a plump, nearly elliptical egg.
  "google-pixel-buds-pro": {
    hw: 0.55, egg: 0.09, hd: 0.232, r: 0.37, rr: 0.14, H: 0.91, LH: 0.3, notch: true, margin: 0.012, T: 0.022, bs: 0.93,
    pose: { x: 0.285, y: 0.12, z: -0.02, rot: [["x", 0.55], ["z", -0.16], ["y", -Math.PI / 2 + 0.25], ["z", Math.PI / 2]] }, view: 7.0,
  },
  // The Pro 2 case: a squarer pebble with a flatter front.
  "google-pixel-buds-pro2": {
    hw: 0.57, egg: 0.04, hd: 0.232, r: 0.25, rr: 0.1, H: 0.9, LH: 0.3, notch: true, margin: 0.012, T: 0.022, bs: 0.93,
    pose: { x: 0.285, y: 0.12, z: 0.0, rot: [["x", 0.55], ["z", -0.14], ["y", -Math.PI / 2], ["z", Math.PI / 2]] }, view: 7.0,
  },
};
const STEP_CASE = 0.006;
const CASE_Y = -1.0;
const DECK_DROP = 0.03; // the opening is recessed this far below the rim of the base

/** The pose of one bud in case coordinates, and the inverse map from case space into the bud's own space. */
function budPlacement(C, HB, side) {
  const dir = side === "R" ? 1 : -1;
  const q = new THREE.Quaternion();
  for (const [axis, ang] of C.pose.rot) {
    // Mirroring in x flips rotations about y and z.
    q.multiply(new THREE.Quaternion().setFromAxisAngle(axis === "x" ? V3(1, 0, 0) : axis === "y" ? V3(0, 1, 0) : V3(0, 0, 1), axis === "x" ? ang : dir * ang));
  }
  const pos = V3(dir * C.pose.x, HB - DECK_DROP + C.pose.y, C.pose.z);
  return { dir, pos, quat: q, matrix: new THREE.Matrix4().compose(pos, q, V3(dir * C.bs, C.bs, C.bs)) };
}
function wellFields(v, S, C, HB) {
  const mk = (side) => {
    const e = budPlacement(C, HB, side).matrix.clone().invert().elements;
    const [b0, b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14] = e;
    const cx = b12, cy = b13, cz = b14;
    return (x, y, z) => {
      const lx = b0 * x + b4 * y + b8 * z + cx, ly = b1 * x + b5 * y + b9 * z + cy, lz = b2 * x + b6 * y + b10 * z + cz;
      const rr = Math.hypot(lx, ly, lz);
      return rr > 0.7 ? rr - 0.66 : S.cut(lx, ly, lz);
    };
  };
  const L = mk("L"), R = mk("R");
  return (x, y, z) => Math.min(L(x, y, z), R(x, y, z)) - C.margin;
}

/** An upright egg: the front outline (rounded rectangle, radius r) extruded through the depth, every edge rounded by rr. */
const eggSlab = (hw, hh, hd, r, rr, yc, egg = 0) => (x, y, z) => {
  // The egg: the outline is a little wider at the bottom than at the top.
  const k = 1 + egg * (yc - y) / hh;
  const d2 = roundRect2(x / k, y - yc, hw, hh, r) * Math.min(1, k);
  const wx = d2 + rr, wz = Math.abs(z) - hd + rr;
  return Math.min(Math.max(wx, wz), 0) + Math.hypot(Math.max(wx, 0), Math.max(wz, 0)) - rr;
};

function caseShapes(v, S) {
  const C = CASES[v];
  const { hw, hd, r, rr, H, LH, T } = C;
  const HB = H - LH, g = 0.005;
  const outer = eggSlab(hw, H / 2, hd, r, rr, H / 2, C.egg);
  const cavity = eggSlab(hw - T, H / 2 - T, hd - T, Math.max(0.03, r - T), Math.max(0.02, rr - T), H / 2, C.egg);
  const wells = wellFields(v, S, C, HB);
  const notch = roundBox(0, HB - g, hd, 0.07, 0.012, 0.03, 0.009);
  const base = (x, y, z) => {
    let d = smax(outer(x, y, z), y - (HB - g), 0.02);
    d = smax(d, -Math.max(wells(x, y, z), outer(x, y, z) + 0.03), 0.01); // never cut through the skin
    if (C.notch) d = smax(d, -notch(x, y, z), 0.004);
    return d;
  };
  const lid = (x, y, z) => smax(smax(outer(x, y, z), HB + g - y, 0.02), -cavity(x, y, z), 0.022);
  return { C, HB, outer, base, lid };
}

function buildCase(v, S, M, reg) {
  const SH = caseShapes(v, S);
  const { hw, hd, H } = SH.C;
  const HB = SH.HB;
  const classify = (x, y, z) => (SH.outer(x, y, z) < -0.027 ? 1 : 0);
  const pad = 0.03;
  // The collar boundary sits exactly on a grid plane of the mesher, so no triangle straddles it and the edge is straight.
  const yCollar = -pad + Math.round((HB - 0.06 + pad) / STEP_CASE) * STEP_CASE + 1e-5;
  const classifyBase = (x, y, z) => (SH.outer(x, y, z) < -0.027 ? 1 : y > yCollar ? 2 : 0);
  const baseGeo = cached(`pixel-${v}-case2`, () => sdfGeometry(SH.base, [-hw - pad, -pad, -hd - pad], [hw + pad, HB + 0.02, hd + pad], STEP_CASE, { classify: classifyBase }));
  const lidGeo = cached(`pixel-${v}-lid`, () => sdfGeometry(SH.lid, [-hw - pad, HB - 0.02, -hd - pad], [hw + pad, H + 0.08, hd + pad], STEP_CASE, { classify }).translate(0, -HB, hd));
  const caseGroup = new THREE.Group();
  caseGroup.position.y = CASE_Y;
  const base = reg(new THREE.Mesh(baseGeo, [M.case, M.well, M.collar]), "case");
  const lid = reg(new THREE.Mesh(lidGeo, [M.caseLid, M.well]), "case");
  caseGroup.add(base);
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, HB, -hd);
  lidPivot.add(lid);
  lidPivot.rotation.x = -1.9; // starts open, as the live model does
  caseGroup.add(lidPivot);
  // The pairing button on the back of the base, just under the hinge, and the status LED on the front.
  const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.012, 28).rotateX(Math.PI / 2), M.inner);
  btn.position.set(0, HB * 0.55, -hd + 0.002);
  btn.userData.part = "case";
  caseGroup.add(btn);
  const ledMat = new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false });
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.012, 14, 10), ledMat);
  dot.scale.z = 0.4;
  dot.position.set(0, HB - 0.075, hd + 0.001);
  dot.userData.part = "case";
  caseGroup.add(dot);
  return { caseGroup, lidPivot, leds: [dot], HB, D: hd * 2, C: SH.C, caseMats: [base, lid] };
}

/* ------------------------------------------------------------------ assembly + behaviour */

/**
 * Google Pixel Buds. `variant`: "google-pixel-buds-pro" | "google-pixel-buds-pro2" (the scene ids).
 * `finish`: Charcoal by default; see api.finishes.
 */
export function createPixelBuds(variant = "google-pixel-buds-pro", finish) {
  if (!VARIANTS[variant]) variant = "google-pixel-buds-pro";
  const finishes = FINISHES[variant];
  const order = Object.keys(finishes);
  const F0 = finishes[finish] || finishes[order[0]];
  const M = materials(variant, F0);
  const S = SHAPES[variant]();
  const partMats = {};
  const root = new THREE.Group();
  root.name = variant;
  const reg = (mesh, part) => {
    mesh.userData.part = part;
    mesh.castShadow = true;
    // Per-mesh copies so hover highlights stay on their part (some meshes carry several materials).
    const copy = (m) => { const c = m.clone(); if (m.customProgramCacheKey !== THREE.Material.prototype.customProgramCacheKey) { c.onBeforeCompile = m.onBeforeCompile; c.customProgramCacheKey = m.customProgramCacheKey; } c.userData = m.userData; return c; };
    mesh.material = Array.isArray(mesh.material) ? mesh.material.map(copy) : copy(mesh.material);
    for (const m of [mesh.material].flat()) (partMats[part] ||= new Set()).add(m);
    return mesh;
  };

  const { caseGroup, lidPivot, leds, HB, D, C, caseMats } = buildCase(variant, S, M, reg);
  root.add(caseGroup);

  const sides = {};
  const rest = {};
  for (const side of ["L", "R"]) {
    const P = budPlacement(C, HB, side);
    const sideGroup = new THREE.Group();
    const mount = new THREE.Group();
    const bud = budPixel(side, M, reg, S, variant);
    bud.group.scale.set(P.dir * C.bs, C.bs, C.bs); // mirror the left bud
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

  /** Recolour a finish: the bud body, touch cap, silicone, case base and lid. */
  function setFinish(name) {
    const f = finishes[name] || finishes[order[0]];
    api.finish = finishes[name] ? name : order[0];
    for (const m of partMats.touch || []) { m.color.setHex(f.body); if (m.userData.alt) m.userData.alt.setHex(f.face); }
    for (const m of partMats.tips || []) if (m.color && m.color.getHex() !== 0x08080a) m.color.setHex(f.tip);
    const [base, lid] = caseMats;
    base.material[0].color.setHex(f.case);
    lid.material[0].color.setHex(f.lid);
    base.material[1].color.setHex(wellColor(f));
    lid.material[1].color.setHex(wellColor(f));
    base.material[2].color.setHex(f.inner ?? new THREE.Color(f.case).multiplyScalar(0.55).getHex());
  }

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
    finishes: order,
    finish: order[0],
    finishLabels: Object.fromEntries(order.map((k) => [k, finishes[k].label])),
    setFinish,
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
        sd.tipGroup.position.copy(sd.tipBase).addScaledVector(sd.tipDir, 0.22 * e);
        sd.driverGroup.visible = e > 0.02;
        sd.driverGroup.position.x = sd.drvBase - 0.16 * e;
        const sc = 1 + thump * 0.02;
        sd.group.scale.set(dir * sc * C.bs, sc * C.bs, sc * C.bs);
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
