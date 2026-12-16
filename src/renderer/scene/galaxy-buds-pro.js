// Procedural Samsung Galaxy Buds and their rounded-square cases, shaped from product photos (no logos):
//   pro      Galaxy Buds Pro (2021, SM-R190): glossy faceted outer plate split in two tones, matte body, oval
//            nozzle, silicone tip; matte case with a glossy interior.
//   buds2    Galaxy Buds2 (2021, SM-R177): small egg-shaped bud, glossy outer shell over a matte inner half, two
//            pin-hole mics; matte graphite case.
//   buds2pro Galaxy Buds2 Pro (2022, SM-R510): smaller soft-touch pebble with a diagonal vent slot, pin mic
//            and a rounded domed outer face; matte case.
//   fe       Galaxy Buds FE (2023, SM-R400N): matte bud with a recessed, diagonally two-tone oval panel, a
//            wing fin on top and two gold pogo pins on the inside; matte case.
// Same API as createSonyBuds (sony-buds.js), so the stage, effects, hotspots and UI drive these unchanged.
// One unit is about 50 mm.
import * as THREE from "three";
import { grainTexture } from "./textures.js";
import { ovalDisc, touchPanelMaterial } from "./headphones.js";
import { cached } from "./geo-cache.js";
import { sdfGeometry, surfacePoint, sphere, capsule, roundBox, roundSlab, union, smin, smax } from "./sdf.js";

const GRAIN = grainTexture(512, 0.7);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/* ------------------------------------------------------------------ variants */

const VARIANTS = {
  pro: {
    body: { color: 0x17181c, roughness: 0.5, bump: 0.12, clearcoat: 0.15, clearcoatRoughness: 0.5 },
    plateA: { color: 0x050507, roughness: 0.07, clearcoat: 1, clearcoatRoughness: 0.03 },
    plateB: { color: 0x34363e, roughness: 0.13, metalness: 0.85, clearcoat: 1, clearcoatRoughness: 0.04 },
    case: { color: 0x2b2d31, roughness: 0.82, bump: 0.16 },
    inner: { color: 0x24262a, roughness: 0.76, bump: 0.08 },
    tip: 0x141518,
  },
  buds2: {
    body: { color: 0x1e1f23, roughness: 0.62, bump: 0.1 },                                             // matte inner half
    plateA: { color: 0x1b1c20, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.04, metalness: 0.15 }, // glossy outer shell
    plateB: { color: 0x1b1c20, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.04 },
    case: { color: 0x2b2d31, roughness: 0.8, bump: 0.14 },
    inner: { color: 0x24262a, roughness: 0.76, bump: 0.07 },
    tip: 0x16171a,
  },
  buds2pro: {
    body: { color: 0x28292d, roughness: 0.74, bump: 0.16 },
    plateA: { color: 0x28292d, roughness: 0.74, bump: 0.16 },
    plateB: { color: 0x28292d, roughness: 0.74, bump: 0.16 },
    case: { color: 0x2b2d31, roughness: 0.84, bump: 0.16 },
    inner: { color: 0x24262a, roughness: 0.8, bump: 0.1 },
    tip: 0x151619,
  },
  fe: {
    body: { color: 0x2b2c30, roughness: 0.72, bump: 0.14 },
    plateA: { color: 0x232427, roughness: 0.58, bump: 0.05 },
    plateB: { color: 0x3a3b41, roughness: 0.2, clearcoat: 0.8, clearcoatRoughness: 0.12 },
    case: { color: 0x2b2d31, roughness: 0.84, bump: 0.16 },
    inner: { color: 0x24262a, roughness: 0.8, bump: 0.08 },
    tip: 0x151619,
  },
};

function mat(o) {
  return new THREE.MeshPhysicalMaterial({
    color: o.color, roughness: o.roughness, metalness: o.metalness || 0, clearcoat: o.clearcoat || 0, clearcoatRoughness: o.clearcoatRoughness ?? 0.5,
    bumpMap: o.bump ? GRAIN : null, bumpScale: o.bump || 0, sheen: o.bump ? 0.08 : 0, sheenColor: new THREE.Color(0x555555), sheenRoughness: 0.7,
  });
}

/**
 * One material, three finishes: the shell (body), plate A and plate B. Per-vertex weights aP (0 shell .. 1 plate)
 * and aB (0 plate A .. 1 plate B) blend colour, roughness, metalness and clearcoat, so the boundaries are smooth
 * and need no material groups. The grain bump is faded out on the plates.
 */
function blend3(shellSpec, aSpec, bSpec) {
  const m = mat({ ...shellSpec, clearcoat: Math.max(shellSpec.clearcoat || 0, 0.001) });
  const cA = new THREE.Color(aSpec.color), cB = new THREE.Color(bSpec.color);
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uCA = { value: cA };
    sh.uniforms.uCB = { value: cB };
    sh.uniforms.uRA = { value: [aSpec.roughness, bSpec.roughness] };
    sh.uniforms.uMA = { value: [aSpec.metalness || 0, bSpec.metalness || 0] };
    sh.uniforms.uCC = { value: [aSpec.clearcoat || 0, bSpec.clearcoat || 0] };
    sh.uniforms.uCCR = { value: [aSpec.clearcoatRoughness ?? 0.1, bSpec.clearcoatRoughness ?? 0.1] };
    sh.vertexShader = "attribute float aP;\nattribute float aB;\nvarying float vP;\nvarying float vB;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvP = aP; vB = aB;");
    const nrm = THREE.ShaderChunk.normal_fragment_maps.replace(/dHdxy_fwd\(\)/g, "dHdxy_fwd() * (1.0 - vP)");
    sh.fragmentShader = "uniform vec3 uCA;\nuniform vec3 uCB;\nuniform float uRA[2];\nuniform float uMA[2];\nuniform float uCC[2];\nuniform float uCCR[2];\nvarying float vP;\nvarying float vB;\n" + sh.fragmentShader
      .replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, mix(uCA, uCB, vB), vP);")
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, mix(uRA[0], uRA[1], vB), vP);")
      .replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\nmetalnessFactor = mix(metalnessFactor, mix(uMA[0], uMA[1], vB), vP);")
      .replace("#include <normal_fragment_maps>", nrm)
      .replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat = mix(material.clearcoat, mix(uCC[0], uCC[1], vB), vP);\nmaterial.clearcoatRoughness = mix(material.clearcoatRoughness, mix(uCCR[0], uCCR[1], vB), vP);\n#endif");
  };
  m.customProgramCacheKey = () => "gbpBlend3";
  return m;
}

function materials(v) {
  const V = VARIANTS[v];
  return {
    body: mat(V.body), shell: blend3(V.body, V.plateA, V.plateB),
    case: mat(V.case), inner: mat(V.inner),
    dark: new THREE.MeshStandardMaterial({ color: 0x060607, roughness: 0.85 }),
    silicone: new THREE.MeshPhysicalMaterial({ color: V.tip, roughness: 0.5, sheen: 0.5, sheenColor: new THREE.Color(0x6b7080) }),
    sleeve: new THREE.MeshStandardMaterial({ color: 0x0d0e10, roughness: 0.5 }),
    gold: new THREE.MeshPhysicalMaterial({ color: 0xd9b25a, metalness: 1, roughness: 0.28 }),
    grille: new THREE.MeshStandardMaterial({ color: 0x15161a, roughness: 0.75, bumpMap: GRAIN, bumpScale: 0.6 }),
    driver: new THREE.MeshPhysicalMaterial({ color: 0x9aa0ab, roughness: 0.35, metalness: 0.6, clearcoat: 0.6, iridescence: 0.3 }),
    magnet: new THREE.MeshStandardMaterial({ color: 0x55585f, roughness: 0.3, metalness: 1 }),
    hinge: new THREE.MeshStandardMaterial({ color: 0x0d0e10, roughness: 0.45, metalness: 0.4 }),
  };
}

/* ------------------------------------------------------------------ distance-field helpers */

/** Conservative scaled-sphere "ellipsoid": never overestimates the distance, so blends stay lump-free. */
const ell = (c, rx, ry, rz) => {
  const m = Math.min(rx, ry, rz);
  return (x, y, z) => (Math.hypot((x - c.x) / rx, (y - c.y) / ry, (z - c.z) / rz) - 1) * m;
};
/** Exact distance to a cone with rounded ends (radius ra at a, rb at b). */
function roundCone(a, b, ra, rb) {
  const bax = b.x - a.x, bay = b.y - a.y, baz = b.z - a.z;
  const l2 = bax * bax + bay * bay + baz * baz, rr = ra - rb, a2 = l2 - rr * rr, il2 = 1 / l2;
  return (x, y, z) => {
    const pax = x - a.x, pay = y - a.y, paz = z - a.z;
    const y1 = pax * bax + pay * bay + paz * baz, z1 = y1 - l2;
    const qx = pax * l2 - bax * y1, qy = pay * l2 - bay * y1, qz = paz * l2 - baz * y1;
    const x2 = qx * qx + qy * qy + qz * qz, y2 = y1 * y1 * l2, z2 = z1 * z1 * l2;
    const k = Math.sign(rr) * rr * rr * x2;
    if (Math.sign(z1) * a2 * z2 > k) return Math.sqrt(x2 + z2) * il2 - rb;
    if (Math.sign(y1) * a2 * y2 < k) return Math.sqrt(x2 + y2) * il2 - ra;
    return (Math.sqrt(x2 * a2 * il2) + y1 * rr) * il2 - ra;
  };
}
/** Evaluate f in a frame rotated by q about c. */
function tilt(f, q, c) {
  const e = new THREE.Matrix4().makeRotationFromQuaternion(q.clone().invert()).elements;
  return (x, y, z) => {
    const px = x - c.x, py = y - c.y, pz = z - c.z;
    return f(c.x + e[0] * px + e[4] * py + e[8] * pz, c.y + e[1] * px + e[5] * py + e[9] * pz, c.z + e[2] * px + e[6] * py + e[10] * pz);
  };
}
/** Orthonormal frame for a face with outward normal n; `roll` turns "up" about n. */
function faceFrame(n, roll = 0) {
  n = n.clone().normalize();
  let up = V3(0, 1, 0).addScaledVector(n, -n.y).normalize();
  let side = new THREE.Vector3().crossVectors(n, up).normalize();
  const c = Math.cos(roll), s = Math.sin(roll);
  const u2 = up.clone().multiplyScalar(c).addScaledVector(side, s);
  const s2 = new THREE.Vector3().crossVectors(n, u2).normalize();
  return { n, up: u2, side: s2 };
}
/** Thin oval prism (extent only in-plane, infinite along n): negative inside the oval of semi-axes a (along ax) and b. */
const ovalPrism = (c, ax, ay, a, b) => {
  const m = Math.min(a, b);
  return (x, y, z) => {
    const px = x - c.x, py = y - c.y, pz = z - c.z;
    const u = (px * ax.x + py * ax.y + pz * ax.z) / a, v = (px * ay.x + py * ay.y + pz * ay.z) / b;
    return (Math.hypot(u, v) - 1) * m;
  };
};
/** Carve a shallow recess of `depth` into the surface of f wherever the prism is inside (follows the surface's curvature). */
const recess = (f, prism, depth, k = 0.004) => (x, y, z) => {
  const d = f(x, y, z);
  const cd = Math.max(prism(x, y, z), -(d + depth));
  return smax(d, -cd, k);
};
/** Round dead-end hole of radius r, going `depth` into f's surface at point p (surface normal approximated by nrm). */
const pinhole = (p, nrm, r, depth) => {
  const c = p.clone().addScaledVector(nrm, r - depth);
  return sphere(c.x, c.y, c.z, r);
};
/** A short oval slot lying in the surface: capsule from a to b (surface points), radius r, `depth` deep. */
const slotCut = (a, b, nrm, r, depth) => {
  const s = r - depth, A = a.clone().addScaledVector(nrm, s), B = b.clone().addScaledVector(nrm, s);
  return capsule(A.x, A.y, A.z, B.x, B.y, B.z, r);
};
/** Add the per-vertex finish weights aP / aB (see blend3) from w(x, y, z, nx, ny, nz) -> [aP, aB]. */
function addWeights(geo, w) {
  const pos = geo.attributes.position.array, nrm = geo.attributes.normal.array, n = pos.length / 3;
  const aP = new Float32Array(n), aB = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const r = w(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2], nrm[i * 3], nrm[i * 3 + 1], nrm[i * 3 + 2]);
    aP[i] = r[0]; aB[i] = r[1];
  }
  geo.setAttribute("aP", new THREE.BufferAttribute(aP, 1));
  geo.setAttribute("aB", new THREE.BufferAttribute(aB, 1));
  return geo;
}
/** Flatten the inner side of a body: cut it at distance D behind the face (along -n) with a rounded edge. */
const flatInner = (f, n, D, k) => (x, y, z) => smax(f(x, y, z), -(x * n.x + y * n.y + z * n.z) - D, k);
const faceDist = (f, from, dir, max = 0.4) => surfacePoint(f, from, dir, max);

/* ------------------------------------------------------------------ ear tips and parts */

/** Ear tip pointing down -X: short stem plus a silicone dome (oval when oval != 1). */
function earTip(M, reg, { r0 = 0.055, dome = 0.088, len = 0.12, oval = 1 } = {}) {
  const g = new THREE.Group();
  const nozzle = reg(new THREE.Mesh(new THREE.CylinderGeometry(r0 * 0.95, r0, 0.1, 32).rotateZ(Math.PI / 2), M.silicone), "tips");
  nozzle.position.x = -0.03;
  nozzle.scale.z = oval;
  g.add(nozzle);
  const prof = [];
  const rEnd = r0 * 0.72;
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
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(r0 * 0.75, r0 * 0.75, 0.05, 28, 1, true).rotateZ(Math.PI / 2), M.sleeve);
  sleeve.position.x = -0.05 - len + 0.0;
  sleeve.scale.z = oval;
  const hole = new THREE.Mesh(new THREE.CircleGeometry(r0 * 0.6, 24).rotateY(-Math.PI / 2), M.dark);
  hole.position.x = sleeve.position.x - 0.022;
  hole.scale.z = oval;
  g.add(sleeve, hole);
  return g;
}
function placeTip(tipGroup, to, dir) {
  tipGroup.position.copy(to);
  tipGroup.quaternion.setFromUnitVectors(V3(-1, 0, 0), dir);
}
function touchFace(a, b, dome, side, zFn) {
  const fn = zFn || ((u, v) => dome * (1 - Math.min(1, u * u + v * v)));
  const t = new THREE.Mesh(ovalDisc(a, b, 2.2, fn, { rings: 12, seg: 72 }), touchPanelMaterial([12, 12]));
  t.rotation.y = Math.PI / 2;
  t.userData.part = "touch";
  t.userData.side = side === "R" ? 1 : 0;
  t.renderOrder = 2;
  return t;
}
/** Group whose local X is the face normal and Y the face's up; the touch overlay is added into it. */
function faceHolder(F, at) {
  const h = new THREE.Group();
  h.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(F.n, F.up, F.side));
  h.position.copy(at);
  return h;
}
function driverGroup(M, reg, n) {
  const g = new THREE.Group();
  const cone = [];
  for (let i = 0; i <= 16; i++) cone.push(new THREE.Vector2(0.01 + (i / 16) * 0.085, -0.016 * Math.pow(1 - i / 16, 1.5)));
  g.add(reg(new THREE.Mesh(new THREE.LatheGeometry(cone, 48).rotateZ(Math.PI / 2), M.driver), "driver"));
  const mag = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.03, 32).rotateZ(Math.PI / 2), M.magnet), "driver");
  mag.position.x = 0.026;
  g.add(mag);
  g.quaternion.setFromUnitVectors(V3(1, 0, 0), n);
  g.visible = false;
  return g;
}

/* ------------------------------------------------------------------ bud shapes */

// Sub-millimetre tessellation adds seconds in Electron but is invisible at the
// showcase scale.  0.007 retains round slots while cutting voxel work by ~60%.
const STEP_BUD = 0.007;
const BUD_MIN = [-0.3, -0.27, -0.27], BUD_MAX = [0.17, 0.27, 0.27];

function nozzleParts(A, B, rA, rB, tipEnd, rTip, oval = 0) {
  // Galaxy Buds have a compact shell and a separate 4–6 mm nozzle.  Deliberately
  // do not blend a cone from the shell: that turns the bud into a long teardrop.
  const caps = [capsule(A.x, A.y, A.z, tipEnd.x, tipEnd.y, tipEnd.z, rTip)];
  if (oval) caps.push(capsule(A.x, A.y, A.z + oval, tipEnd.x, tipEnd.y, tipEnd.z + oval, rTip), capsule(A.x, A.y, A.z - oval, tipEnd.x, tipEnd.y, tipEnd.z - oval, rTip));
  return (x, y, z) => {
    let d = caps[0](x, y, z);
    for (const c of caps.slice(1)) d = smin(d, c(x, y, z), 0.012);
    return d;
  };
}

// Galaxy Buds Pro: a tilted oval body; the outer face is cut by two shallow planes (a faceted plate with a
// diagonal crease) whose halves are glossy black and glossy chrome; oval nozzle.
function shapePro() {
  const F = faceFrame(V3(0.9, 0.22, -0.26), 0.5);
  const q = new THREE.Quaternion().setFromUnitVectors(V3(1, 0, 0), F.n);
  const body = flatInner(tilt(ell(V3(0, 0, 0), 0.155, 0.2, 0.19), q, V3(0, 0, 0)), F.n, 0.118, 0.03);
  const A = V3(-0.06, -0.06, 0.05), B = V3(-0.13, -0.09, 0.08), E = V3(-0.16, -0.105, 0.09);
  const noz = nozzleParts(A, B, 0.1, 0.07, E, 0.068, 0.016);
  let base = union(0.05, body, noz);
  // Two facet planes meeting at a crease that runs along F.up.
  const tiltA = 0.17, D = 0.108;
  const n1 = F.n.clone().multiplyScalar(Math.cos(tiltA)).addScaledVector(F.side, Math.sin(tiltA));
  const n2 = F.n.clone().multiplyScalar(Math.cos(tiltA)).addScaledVector(F.side, -Math.sin(tiltA));
  const p1 = (x, y, z) => x * n1.x + y * n1.y + z * n1.z - D;
  const p2 = (x, y, z) => x * n2.x + y * n2.y + z * n2.z - D;
  const cutter = (x, y, z) => smax(p1(x, y, z), p2(x, y, z), 0.004);
  { const b0 = base; base = (x, y, z) => smax(b0(x, y, z), cutter(x, y, z), 0.016); }
  // Mic holes: one at the top of the plate's edge, a pin hole at the lower rim.
  const topMic = faceDist(base, V3(0, 0, 0), F.n.clone().multiplyScalar(0.55).addScaledVector(F.up, 0.82).normalize(), 0.5);
  const lowMic = faceDist(base, V3(0, 0, 0), F.n.clone().multiplyScalar(0.55).addScaledVector(F.up, -0.82).addScaledVector(F.side, 0.1).normalize(), 0.5);
  const holeA = pinhole(topMic, F.n.clone().multiplyScalar(0.5).addScaledVector(F.up, 0.85).normalize(), 0.0075, 0.016);
  const holeB = pinhole(lowMic, F.n.clone().multiplyScalar(0.5).addScaledVector(F.up, -0.85).normalize(), 0.0065, 0.014);
  // Round sensor window and vent on the inner housing.
  const f = (x, y, z) => smax(smax(base(x, y, z), -holeA(x, y, z), 0.002), -holeB(x, y, z), 0.002);
  const weights = (x, y, z) => {
    const a = p1(x, y, z), b = p2(x, y, z);
    return [sstep(-0.0042, -0.0012, Math.max(a, b)), sstep(-0.0035, 0.0035, b - a)];
  };
  const tOrigin = F.n.clone().multiplyScalar(D / Math.cos(tiltA));
  return {
    f, weights, F, tOrigin, A, B, E, topMic, lowMic,
    touch: { a: 0.115, b: 0.135, zFn: (u, v) => -Math.tan(tiltA) * Math.abs(u) * 0.115 + Math.tan(tiltA) * 0 + 0.0 },
    micPos: topMic, tipDir: E.clone().sub(B).normalize(), tipAt: E, tipOpts: { r0: 0.07, dome: 0.11, len: 0.04, oval: 1.1 },
    drvAt: V3(-0.07, -0.04, 0.03), drvN: F.n,
    pins: [], sensor: null,
  };
}

// Galaxy Buds2: a small smooth egg, wide at the front-bottom and narrowing upward; glossy outer shell above a
// seam, matte inside; two pin-hole mics; short nozzle.
function shapeBuds2() {
  const F = faceFrame(V3(0.92, 0.12, -0.3), -0.35);
  const A = V3(0.0, -0.035, 0.03), Bp = V3(0.015, 0.05, -0.04);
  const egg = roundCone(A, Bp, 0.165, 0.138);
  const inner = ell(V3(-0.06, -0.03, 0.03), 0.11, 0.15, 0.15);
  const N0 = V3(-0.08, -0.065, 0.055), N1 = V3(-0.13, -0.09, 0.08), E = V3(-0.16, -0.105, 0.09);
  const noz = nozzleParts(N0, N1, 0.085, 0.068, E, 0.068);
  let base = union(0.045, union(0.06, egg, inner), noz);
  const seam = (x, y, z) => x * F.n.x + y * F.n.y + z * F.n.z - 0.002;
  // The shell/body seam: a hairline groove.
  const mic1 = faceDist(base, V3(0, 0, 0), F.n.clone().addScaledVector(F.up, 0.62).addScaledVector(F.side, 0.12).normalize(), 0.5);
  const mic2 = faceDist(base, V3(0, 0, 0), F.n.clone().addScaledVector(F.up, -0.62).addScaledVector(F.side, 0.05).normalize(), 0.5);
  const h1 = pinhole(mic1, F.n.clone().addScaledVector(F.up, 0.62).normalize(), 0.0072, 0.015);
  const h2 = pinhole(mic2, F.n.clone().addScaledVector(F.up, -0.62).normalize(), 0.0064, 0.013);
  const f = (x, y, z) => smax(smax(base(x, y, z), -h1(x, y, z), 0.002), -h2(x, y, z), 0.002);
  const weights = (x, y, z) => [sstep(-0.0007, 0.0007, seam(x, y, z)), 0];
  const top = faceDist(base, V3(0, 0, 0), F.n, 0.5);
  return {
    f, weights, F, tOrigin: top, A, B: N1, E, mic1, mic2,
    touch: { a: 0.115, b: 0.13, dome: 0.03 },
    micPos: mic1, tipDir: E.clone().sub(N1).normalize(), tipAt: E, tipOpts: { r0: 0.07, dome: 0.11, len: 0.04, oval: 1 },
    drvAt: V3(-0.04, -0.03, 0.02), drvN: F.n,
  };
}

// Galaxy Buds2 Pro: a soft-touch pebble with a smooth domed outer face, a diagonal vent slot high on the
// face's rear edge and a pin hole below; the nozzle joins low and forward.
function shapeBuds2Pro() {
  const F = faceFrame(V3(0.95, 0.14, -0.27), -0.55);
  const q = new THREE.Quaternion().setFromUnitVectors(V3(1, 0, 0), F.n);
  const body = flatInner(tilt(ell(V3(0.005, 0, 0), 0.155, 0.188, 0.178), q, V3(0, 0, 0)), F.n, 0.118, 0.03);
  const A = V3(-0.06, -0.055, 0.045), B = V3(-0.13, -0.09, 0.08), E = V3(-0.16, -0.105, 0.09);
  const noz = nozzleParts(A, B, 0.095, 0.068, E, 0.068);
  const base = union(0.045, body, noz);
  // Vent slot (diagonal, at the upper rear of the face) and pin-hole mic at the lower front.
  const sA = faceDist(base, V3(0, 0, 0), F.n.clone().multiplyScalar(0.7).addScaledVector(F.up, 0.55).addScaledVector(F.side, 0.42).normalize(), 0.5);
  const sB = faceDist(base, V3(0, 0, 0), F.n.clone().multiplyScalar(0.7).addScaledVector(F.up, 0.8).addScaledVector(F.side, -0.1).normalize(), 0.5);
  const slot = slotCut(sA, sB, F.n.clone().multiplyScalar(0.8).addScaledVector(F.up, 0.45).normalize(), 0.0125, 0.012);
  const pinP = faceDist(base, V3(0, 0, 0), F.n.clone().multiplyScalar(0.75).addScaledVector(F.up, -0.45).addScaledVector(F.side, -0.4).normalize(), 0.5);
  const pin = pinhole(pinP, F.n.clone().multiplyScalar(0.85).addScaledVector(F.up, -0.3).normalize(), 0.0068, 0.014);
  const f = (x, y, z) => smax(smax(base(x, y, z), -slot(x, y, z), 0.003), -pin(x, y, z), 0.002);
  const top = faceDist(base, V3(0, 0, 0), F.n, 0.5);
  return {
    f, weights: null, F, tOrigin: top, A, B, E, slotA: sA, slotB: sB, pinP,
    touch: { a: 0.115, b: 0.13, dome: 0.03 },
    micPos: sA.clone().lerp(sB, 0.5), tipDir: E.clone().sub(B).normalize(), tipAt: E, tipOpts: { r0: 0.07, dome: 0.11, len: 0.04, oval: 1 },
    drvAt: V3(-0.05, -0.03, 0.025), drvN: F.n,
  };
}

// Galaxy Buds FE: like the Buds2 Pro in plan, but with a recessed oval touch panel (two-tone, diagonal), a
// wing fin on top at the rear, two pin-hole mics and two gold pogo pins inside.
function shapeFE() {
  const F = faceFrame(V3(0.95, 0.12, -0.28), -0.4);
  const q = new THREE.Quaternion().setFromUnitVectors(V3(1, 0, 0), F.n);
  const body = flatInner(tilt(ell(V3(0.005, 0, 0), 0.155, 0.188, 0.18), q, V3(0, 0, 0)), F.n, 0.118, 0.03);
  const A = V3(-0.06, -0.055, 0.045), B = V3(-0.13, -0.09, 0.08), E = V3(-0.16, -0.105, 0.09);
  const noz = nozzleParts(A, B, 0.095, 0.07, E, 0.068);
  // The wing fin: a swept ridge rising from the upper rear of the shell.
  const base = union(0.042, body, noz);
  const topP = faceDist(base, V3(0, 0, 0), F.n, 0.5);
  const panelC = topP.clone();
  const prism0 = ovalPrism(panelC, F.side, F.up, 0.098, 0.122);
  // Only the outer side of the body: the oval prism would otherwise also cut the inner face.
  const prism = (x, y, z) => Math.max(prism0(x, y, z), -((x - panelC.x) * F.n.x + (y - panelC.y) * F.n.y + (z - panelC.z) * F.n.z + 0.03));
  const depth = 0.01;
  const withPanel = recess(base, prism, depth, 0.006);
  const mic1 = faceDist(base, V3(0, 0, 0), F.n.clone().multiplyScalar(0.62).addScaledVector(F.up, 0.1).addScaledVector(F.side, 0.78).normalize(), 0.5);
  const mic2 = faceDist(base, V3(0, 0, 0), F.n.clone().multiplyScalar(0.55).addScaledVector(F.up, -0.82).addScaledVector(F.side, 0.1).normalize(), 0.5);
  const h1 = pinhole(mic1, F.n.clone().multiplyScalar(0.6).addScaledVector(F.side, 0.8).normalize(), 0.0062, 0.013);
  const h2 = pinhole(mic2, F.n.clone().multiplyScalar(0.5).addScaledVector(F.up, -0.85).normalize(), 0.006, 0.013);
  const f = (x, y, z) => smax(smax(withPanel(x, y, z), -h1(x, y, z), 0.002), -h2(x, y, z), 0.002);
  const diag = F.up.clone().multiplyScalar(0.8).addScaledVector(F.side, 0.6).normalize();
  const weights = (x, y, z) => {
    const outward = sstep(-0.03, -0.012, (x - panelC.x) * F.n.x + (y - panelC.y) * F.n.y + (z - panelC.z) * F.n.z);
    const inside = (1 - sstep(-0.008, -0.001, prism(x, y, z))) * outward;
    const floor = 1 - sstep(-0.006, -0.002, base(x, y, z));
    const sx = (x - panelC.x) * diag.x + (y - panelC.y) * diag.y + (z - panelC.z) * diag.z;
    const t = (x - panelC.x) * F.side.x + (y - panelC.y) * F.side.y + (z - panelC.z) * F.side.z;
    return [inside * floor, sstep(-0.004, 0.004, sx + 0.45 * t)];
  };
  return {
    f, weights, F, tOrigin: topP.clone().addScaledVector(F.n, -depth), A, B, E, mic1, mic2,
    touch: { a: 0.09, b: 0.114, dome: 0.016 },
    micPos: mic1, tipDir: E.clone().sub(B).normalize(), tipAt: E, tipOpts: { r0: 0.07, dome: 0.11, len: 0.04, oval: 1 },
    drvAt: V3(-0.05, -0.03, 0.025), drvN: F.n,
    panelC, recessDepth: depth,
    // a separate thin silicone ridge is added as a mesh below; keeping it out of
    // the SDF avoids the former horn-like solid fin.
    wing: [V3(-0.035, 0.10, -0.10), V3(-0.055, 0.155, -0.135), V3(-0.03, 0.205, -0.155)],
  };
}

const SHAPES = { pro: shapePro, buds2: shapeBuds2, buds2pro: shapeBuds2Pro, fe: shapeFE };

function buildBud(variant, side, M, reg) {
  const S = SHAPES[variant]();
  const geo = cached(`gbp-${variant}-bud`, () => {
    const g0 = sdfGeometry(S.f, BUD_MIN, BUD_MAX, STEP_BUD);
    return S.weights ? addWeights(g0, S.weights) : g0;
  });
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, S.weights ? M.shell : M.body), "touch");
  g.add(head);
  if (S.wing) {
    const curve = new THREE.CatmullRomCurve3(S.wing, false, "centripetal");
    const wing = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, 0.014, 8, false), M.silicone);
    // Flatten the tube across the shell: visually a 1.5 mm flexible ridge, not a horn.
    wing.scale.set(0.72, 1, 0.72);
    g.add(wing);
  }
  // Touch overlay on the outer face.
  const T = S.touch;
  const holder = faceHolder(S.F, V3(0, 0, 0));
  let touch;
  if (variant === "pro") {
    // The two facets fall away on either side of the crease; the overlay follows them.
    touch = touchFace(T.a, T.b, 0, side, (u) => -Math.tan(0.17) * Math.abs(u) * T.a);
    holder.position.copy(S.tOrigin).addScaledVector(S.F.n, 0.0018);
  } else if (variant === "fe") {
    // Floor of the recessed panel: curved like the shell, so edges sit lower than the centre.
    touch = touchFace(T.a, T.b, 0, side, (u, v) => T.dome * (1 - Math.min(1, u * u + v * v)) - T.dome);
    holder.position.copy(S.tOrigin).addScaledVector(S.F.n, 0.0016);
  } else {
    touch = touchFace(T.a, T.b, T.dome, side);
    holder.position.copy(S.tOrigin).addScaledVector(S.F.n, -T.dome + 0.0016);
  }
  holder.add(touch);
  g.add(holder);

  // Dark mic inserts (they glow when the mic highlight is on), gold pins and sensor on the inside.
  const micMat = M.dark.clone();
  micMat.emissive = new THREE.Color(0);
  const micMats = [];
  const dot = (p, nrm, r) => {
    const m = reg(new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.004, 20), micMat), "mics");
    micMats.push(m.material);
    m.quaternion.setFromUnitVectors(V3(0, 1, 0), nrm);
    m.position.copy(p).addScaledVector(nrm, -0.012);
    g.add(m);
    return m;
  };
  const F = S.F;
  if (variant === "pro") {
    dot(S.topMic, F.n.clone().multiplyScalar(0.5).addScaledVector(F.up, 0.85).normalize(), 0.0062);
    dot(S.lowMic, F.n.clone().multiplyScalar(0.5).addScaledVector(F.up, -0.85).normalize(), 0.0055);
  } else if (variant === "buds2") {
    dot(S.mic1, F.n.clone().addScaledVector(F.up, 0.62).normalize(), 0.006);
    dot(S.mic2, F.n.clone().addScaledVector(F.up, -0.62).normalize(), 0.0054);
  } else if (variant === "buds2pro") {
    const m = reg(new THREE.Mesh(new THREE.CapsuleGeometry(0.0095, S.slotA.distanceTo(S.slotB), 6, 14), micMat), "mics");
    micMats.push(m.material);
    const dir = S.slotB.clone().sub(S.slotA).normalize();
    const nn = F.n.clone().multiplyScalar(0.8).addScaledVector(F.up, 0.45).normalize();
    m.quaternion.setFromUnitVectors(V3(0, 1, 0), dir);
    m.scale.setScalar(1);
    m.position.copy(S.slotA).lerp(S.slotB, 0.5).addScaledVector(nn, -0.0125);
    g.add(m);
    dot(S.pinP, F.n.clone().multiplyScalar(0.85).addScaledVector(F.up, -0.3).normalize(), 0.0055);
  } else {
    dot(S.mic1, F.n.clone().multiplyScalar(0.6).addScaledVector(F.side, 0.8).normalize(), 0.005);
    dot(S.mic2, F.n.clone().multiplyScalar(0.5).addScaledVector(F.up, -0.85).normalize(), 0.0048);
  }
  // Inner side: two gold charging pins and a round optical sensor window on the shell.
  const surf = (from, dir) => {
    const d = dir.clone().normalize();
    const p = surfacePoint(S.f, from, d, 0.5);
    const e = 0.004, n = V3(S.f(p.x + e, p.y, p.z) - S.f(p.x - e, p.y, p.z), S.f(p.x, p.y + e, p.z) - S.f(p.x, p.y - e, p.z), S.f(p.x, p.y, p.z + e) - S.f(p.x, p.y, p.z - e)).normalize();
    return { p, n };
  };
  const place = (geo, material, hit, lift = 0.0008) => {
    const m = new THREE.Mesh(geo, material);
    m.quaternion.setFromUnitVectors(V3(0, 1, 0), hit.n);
    m.position.copy(hit.p).addScaledVector(hit.n, lift);
    g.add(m);
    return m;
  };
  const inn = S.inner || { sensor: V3(-0.3, 0.0, -0.02), pins: [V3(-0.3, 0.07, -0.07), V3(-0.3, 0.07, -0.025)] };
  place(new THREE.CylinderGeometry(0.0125, 0.0125, 0.003, 24), M.dark, surf(V3(-0.02, inn.sensor.y, inn.sensor.z), V3(-1, 0, 0)));
  for (const pp of inn.pins) place(new THREE.CylinderGeometry(0.0085, 0.0085, 0.004, 16), M.gold, surf(V3(-0.02, pp.y, pp.z), V3(-1, -0.1, 0)));

  const tipGroup = earTip(M, reg, S.tipOpts);
  placeTip(tipGroup, S.tipAt, S.tipDir);
  const drv = driverGroup(M, reg, S.drvN);
  drv.position.copy(S.drvAt);
  g.add(tipGroup, drv);
  return {
    group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMats,
    tipBase: tipGroup.position.clone(), tipDir: S.tipDir, drvBase: drv.position.clone(), drvDir: S.drvN.clone().negate(), micPos: S.micPos, S,
  };
}

/* ------------------------------------------------------------------ cases */

// Outline half-width / half-depth, corner radius, edge rounding, height, lid height, lid dome; wells.
const CASES = {
  pro: { hw: 0.5, hd: 0.5, r: 0.24, rr: 0.2, H: 0.58, LH: 0.23, dome: 0.03, well: { x: 0.2, rx: 0.17, ry: 0.19, rz: 0.28, z: 0.06 }, ledOut: true },
  buds2: { hw: 0.5, hd: 0.5, r: 0.21, rr: 0.18, H: 0.55, LH: 0.21, dome: 0.02, well: { x: 0.2, rx: 0.17, ry: 0.19, rz: 0.285, z: 0.06 }, ledOut: false },
  buds2pro: { hw: 0.5, hd: 0.5, r: 0.2, rr: 0.16, H: 0.54, LH: 0.21, dome: 0.012, well: { x: 0.2, rx: 0.17, ry: 0.19, rz: 0.285, z: 0.06 }, ledOut: false },
  fe: { hw: 0.5, hd: 0.5, r: 0.2, rr: 0.15, H: 0.54, LH: 0.2, dome: 0.0, well: { x: 0.2, rx: 0.17, ry: 0.19, rz: 0.285, z: 0.06 }, ledOut: false },
};
const STEP_CASE = 0.014;

function caseShapes(v) {
  const C = CASES[v];
  const { hw, hd, r, rr, H, LH, dome } = C;
  const HB = H - LH, T = 0.03, g = 0.005;
  const slab = roundSlab(hw, hd, r, 0, H, rr);
  const outer = (x, y, z) => slab(x, y, z) - (dome ? dome * Math.max(0, Math.min(1, (y - HB) / LH)) * Math.max(0, 1 - (x / hw) ** 2) : 0);
  const cavity = roundSlab(hw - T, hd - T, r - T, HB - 0.2, H - T - 0.01, Math.max(0.02, rr - T));
  const deck = roundSlab(hw - T, hd - T, r - T, HB - 0.035, HB + 0.2, 0.012);
  const W = C.well;
  const wellL = ell(V3(-W.x, HB - 0.035, W.z), W.rx, W.ry, W.rz), wellR = ell(V3(W.x, HB - 0.035, W.z), W.rx, W.ry, W.rz);
  // A raised ledge across the back of the deck (it carries the text on the real case).
  const ledge = roundBox(0, HB - 0.035, -hd + T + 0.1, hw - T - 0.07, 0.022, 0.1, 0.015);
  const usb = roundBox(0, HB * 0.42, -hd, 0.05, 0.016, 0.03, 0.014);
  const lipFront = roundBox(0, HB - g, hd, 0.08, 0.012, 0.03, 0.009);
  // The hinge neck: the case body is cut away a little either side of the middle at the back.
  const base = (x, y, z) => {
    let d = smax(outer(x, y, z), y - (HB - g), 0.008);
    d = smax(d, -deck(x, y, z), 0.008);
    d = smin(d, smax(ledge(x, y, z), outer(x, y, z), 0.004), 0.012);
    d = smax(d, -Math.min(wellL(x, y, z), wellR(x, y, z)), 0.03);
    d = smax(d, -usb(x, y, z), 0.003);
    d = smax(d, -lipFront(x, y, z), 0.004);
    return d;
  };
  const lidBumps = [ell(V3(-W.x, H - T - 0.005, W.z), W.rx * 0.82, 0.02, W.rz * 0.8), ell(V3(W.x, H - T - 0.005, W.z), W.rx * 0.82, 0.02, W.rz * 0.8)];
  const lid = (x, y, z) => {
    let d = smax(smax(outer(x, y, z), HB + g - y, 0.008), -cavity(x, y, z), 0.01);
    d = smax(d, -Math.min(lidBumps[0](x, y, z), lidBumps[1](x, y, z)), 0.012);
    return d;
  };
  return { C, HB, outer, base, lid, W };
}

function buildCase(v, M, reg) {
  const S = caseShapes(v);
  const { hw, hd, H } = S.C;
  const HB = S.HB;
  const classify = (x, y, z) => (S.outer(x, y, z) < -0.012 ? 1 : 0);
  const pad = 0.03;
  const baseGeo = cached(`gbp-${v}-case`, () => sdfGeometry(S.base, [-hw - pad, -pad, -hd - pad], [hw + pad, HB + 0.045, hd + pad], STEP_CASE, { classify }));
  const lidGeo = cached(`gbp-${v}-lid`, () => sdfGeometry(S.lid, [-hw - pad, HB - 0.02, -hd - pad], [hw + pad, H + 0.08, hd + pad], STEP_CASE, { classify }).translate(0, -HB, hd));
  const caseGroup = new THREE.Group();
  caseGroup.position.y = -1.0;
  const base = reg(new THREE.Mesh(baseGeo, [M.case, M.inner]), "case");
  const lid = reg(new THREE.Mesh(lidGeo, [M.case, M.inner]), "case");
  caseGroup.add(base);
  // Two gold pins at the nozzle end of each well.
  const W = S.W;
  for (const sx of [-1, 1]) {
    for (const dx of [-0.032, 0.032]) {
      const wy = HB - 0.035 - W.ry * Math.sqrt(Math.max(0, 1 - ((sx * W.x + dx - sx * W.x) / W.rx) ** 2 - ((-0.215) / W.rz) ** 2));
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.01, 14), M.gold);
      pin.position.set(sx * W.x + dx, wy + 0.004, W.z - 0.215);
      caseGroup.add(pin);
    }
  }
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, HB, -hd);
  lidPivot.add(lid);
  lidPivot.rotation.x = -1.9;
  caseGroup.add(lidPivot);
  // Hinge barrel at the back.
  const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 24).rotateZ(Math.PI / 2), M.hinge);
  hinge.position.set(0, HB - 0.002, -hd + 0.012);
  caseGroup.add(hinge);
  // LED: a green dot on the front of the Buds Pro case, inside on the deck for the others.
  const ledMat = new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false });
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.0085, 14, 10), ledMat);
  if (S.C.ledOut) { dot.scale.z = 0.4; dot.position.set(0, HB * 0.55, hd + 0.001); }
  else { dot.scale.y = 0.4; dot.position.set(0, HB - 0.033, hd - 0.1); }
  caseGroup.add(dot);
  dot.userData.part = "case";
  return { caseGroup, lidPivot, leds: [dot], HB, D: hd * 2, hd };
}

/* ------------------------------------------------------------------ assembly + behaviour */

const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

export function createGalaxyBudsPro(variant = "pro") {
  if (!VARIANTS[variant]) variant = "pro";
  const M = materials(variant);
  const partMats = {};
  const root = new THREE.Group();
  root.name = "galaxy-buds-" + variant;
  const reg = (mesh, part) => {
    mesh.userData.part = part;
    mesh.castShadow = true;
    const copy = (m) => { const c = m.clone(); if (m.customProgramCacheKey !== THREE.Material.prototype.customProgramCacheKey) { c.onBeforeCompile = m.onBeforeCompile; c.customProgramCacheKey = m.customProgramCacheKey; } return c; };
    mesh.material = Array.isArray(mesh.material) ? mesh.material.map(copy) : copy(mesh.material);
    for (const m of [mesh.material].flat()) (partMats[part] ||= new Set()).add(m);
    return mesh;
  };

  const { caseGroup, lidPivot, leds, HB, D } = buildCase(variant, M, reg);
  root.add(caseGroup);

  // Keep the 20 mm buds close enough to the 50 mm case that a cut-out can show
  // their scale instead of spending half its frame on empty space.
  const BX = 0.60;
  const sides = {};
  for (const side of ["L", "R"]) {
    const dir = side === "R" ? 1 : -1;
    const sideGroup = new THREE.Group();
    sideGroup.position.set(dir * BX, 0.12, 0.05);
    const mount = new THREE.Group();
    const bud = buildBud(variant, side, M, reg);
    bud.group.scale.x = dir; // mirror the left bud
    mount.add(bud.group);
    mount.rotation.y = -dir * 0.35;
    sideGroup.add(mount);
    root.add(sideGroup);
    sides[side] = { ...bud, sideGroup, mount };
  }
  root.position.y = 0.1;
  root.scale.setScalar(1.3);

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
    baseY: 0.1,
    shieldScale: [0.32, 0.35, 0.35],
    ringScale: 0.55,
    views: {
      home: { az: 0.45, polar: 1.28, r: 6.4 },
      sound: { az: 0.45, polar: 1.28, r: 6.4 },
      controls: { az: 1.2, polar: 1.32, r: 5.0 },
      device: { az: -0.25, polar: 1.12, r: 6.0 },
      explode: { az: 0.6, polar: 1.15, r: 7.4 },
      minR: 3.2, maxR: 12,
    },
    anchors: {
      touch: () => sides.R.touch.localToWorld(V(0, 0.06, 0)),
      mics: () => sides.L.head.localToWorld(sides.L.micPos.clone()),
      tips: () => sides.R.tipGroup.localToWorld(V(-0.2, 0, 0)),
      case: () => caseGroup.localToWorld(V(0.38, HB * 0.6, D / 2)),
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
        const bob = Math.sin(t * 1.1 + (dir > 0 ? 0 : 1.7)) * 0.03;
        sd.sideGroup.position.set(dir * (BX + 0.3 * e), 0.12 + 0.3 * e + bob, 0.05);
        sd.tipGroup.position.copy(sd.tipBase).addScaledVector(sd.tipDir, 0.3 * e);
        sd.driverGroup.visible = e > 0.02;
        sd.driverGroup.position.copy(sd.drvBase).addScaledVector(sd.drvDir, 0.16 * e);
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
