// Procedural Sony true-wireless earbuds and cases, shaped from product photos:
//   wfxm5    WF-1000XM5: small glossy bean, matte angled touch face, round rose-gold mic grille, foam tip;
//            low rounded pebble case.
//   wfxm4    WF-1000XM4: larger rounded cylinder with a flat round outer face, copper mic slot and top
//            accent, foam tip; oval lozenge case with a front LED slit.
//   linkbuds LinkBuds S: matte ball plus a smaller nozzle housing with a mesh grille, silicone tip with a
//            green inner sleeve; boxier rounded case with a front notch.
//   wfxm6    WF-1000XM6: matte elongated pill, clearly taller than it is wide, with a flat stadium-shaped touch
//            face, foam tip; tall flat-faced case with fully rounded sides (about 61 x 41 x 26 mm).
//            Proportions from published hands-on descriptions, not checked against photos.
// No logos. Same API as earbuds.js, so the stage, effects, hotspots and UI drive these unchanged.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { grainTexture } from "./textures.js";
import { ovalDisc, touchPanelMaterial } from "./headphones.js";
import { cached } from "./geo-cache.js";
import { sdfGeometry, surfacePoint, ellipsoid, sphere, capsule, roundCylX, roundBox, roundSlab, smin, smax, relief, moulded, domedCeiling } from "./sdf.js";
import { solidEarTip } from "./ear-tip.js";

const GRAIN = grainTexture(512, 0.7);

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
  wfxm5: {
    body: { color: 0x101113, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.06 },      // glossy shell
    face: { color: 0x17181b, roughness: 0.72, bump: 0.1 },                                      // matte touch face
    case: { color: 0x1a1b1e, roughness: 0.8, bump: 0.22 },
    tip: "foam",
  },
  wfxm4: {
    body: { color: 0x141518, roughness: 0.58, clearcoat: 0.2, clearcoatRoughness: 0.5, bump: 0.08 },
    face: { color: 0x101113, roughness: 0.45, clearcoat: 0.5 },
    case: { color: 0x17181b, roughness: 0.62, bump: 0.12 },
    tip: "foam",
  },
  wfxm6: {
    body: { color: 0x151619, roughness: 0.62, clearcoat: 0.15, clearcoatRoughness: 0.5, bump: 0.1 },
    face: { color: 0x101113, roughness: 0.5, clearcoat: 0.3 },
    case: { color: 0x191a1d, roughness: 0.74, bump: 0.16 },
    tip: "foam",
  },
  linkbuds: {
    body: { color: 0x34363a, roughness: 0.82, bump: 0.2 },
    face: { color: 0x34363a, roughness: 0.82, bump: 0.2 },
    case: { color: 0x37393d, roughness: 0.82, bump: 0.22 },
    under: 0x1d1e21,
    tip: "silicone",
  },
};

function mat(o) {
  return new THREE.MeshPhysicalMaterial({
    color: o.color, roughness: o.roughness, clearcoat: o.clearcoat || 0, clearcoatRoughness: o.clearcoatRoughness ?? 0.5,
    bumpMap: o.bump ? GRAIN : null, bumpScale: o.bump || 0, sheen: 0.1, sheenColor: new THREE.Color(0x5a5e68), sheenRoughness: 0.7,
  });
}
const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/**
 * One material with two finishes, blended per vertex by the geometry's aMix attribute: e.g. a glossy shell
 * flowing into a matte touch face with no visible triangle steps at the boundary.
 */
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
    under: mat({ ...V.body, color: V.under ?? V.body.color }),
    shell: twoTone(mat(V.body), V.face),
    case: mat(V.case),
    inner: new THREE.MeshStandardMaterial({ color: 0x08080a, roughness: 0.85 }),
    foam: new THREE.MeshStandardMaterial({ color: 0x1c1d20, roughness: 1, bumpMap: GRAIN, bumpScale: 0.9 }),
    silicone: new THREE.MeshPhysicalMaterial({ color: 0x232428, roughness: 0.5, sheen: 0.5, sheenColor: new THREE.Color(0x6b7080) }),
    sleeve: new THREE.MeshStandardMaterial({ color: 0x1e8f72, roughness: 0.45 }),
    copper: new THREE.MeshPhysicalMaterial({ color: 0xc89478, metalness: 0.9, roughness: 0.32 }),
    roseGrille: new THREE.MeshPhysicalMaterial({ map: grilleTex("#d7a894", "#5a3b30", 8), metalness: 0.7, roughness: 0.4 }),
    darkGrille: new THREE.MeshStandardMaterial({ map: grilleTex("#2c2e32", "#060607", 7), roughness: 0.7 }),
    driver: new THREE.MeshPhysicalMaterial({ color: 0x9aa0ab, roughness: 0.35, metalness: 0.6, clearcoat: 0.6, iridescence: 0.3 }),
    magnet: new THREE.MeshStandardMaterial({ color: 0x55585f, roughness: 0.3, metalness: 1 }),
  };
}

/** Ear tip pointing down -X: a foam cylinder with a rounded end, or a silicone dome with a coloured sleeve. */
function earTip(kind, M, reg, size = {}) {
  const foam = kind === "foam"; // Sony's polyurethane tips: a solid, squarer plug instead of a hollow skirt
  const g = solidEarTip(reg, {
    material: foam ? M.foam : M.silicone, mesh: M.inner, ring: M.sleeve, core: 0.046, mouth: 0.04, at: 0.035,
    ...(foam ? { radius: 0.09, length: 0.172, wall: 0.022, skirt: 0.2, full: 0.62, depth: 0.045 } : { radius: 0.103, length: 0.14 }), ...size,
  });
  const nozzle = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.12, 32).rotateZ(Math.PI / 2), M.inner), "tips");
  nozzle.position.x = -0.04;
  g.add(nozzle);
  return g;
}

/** A domed touch overlay for a face of radius a whose surface bulges by `dome` (or follows a height function of u, v). */
function touchFace(a, b, dome, side) {
  const t = new THREE.Mesh(ovalDisc(a, b, 2.2, typeof dome === "function" ? dome : (u, v) => dome * (1 - Math.min(1, u * u + v * v)), { rings: 12, seg: 72 }), touchPanelMaterial([12, 12]));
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

/* ------------------------------------------------------------------ buds (signed-distance modelled) */

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const STEP_BUD = 0.0058;
/** Point an object's +Y (cylinders, discs) along n. */
const faceY = (o, n) => { o.quaternion.setFromUnitVectors(V3(0, 1, 0), n); return o; };
/** A thin disc of radius r and thickness t along axis g, centred at c (for recesses). */
const discAlong = (c, g, r, t, round = 0.004) => (x, y, z) => {
  const vx = x - c.x, vy = y - c.y, vz = z - c.z;
  const a = vx * g.x + vy * g.y + vz * g.z;
  const rad = Math.hypot(vx - g.x * a, vy - g.y * a, vz - g.z * a);
  const dx = rad - r + round, dy = Math.abs(a) - t + round;
  return Math.min(Math.max(dx, dy), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) - round;
};
/** Orthonormal in-plane axes for a face with normal n: up (towards +Y) and fwd (towards +Z). */
function faceAxes(n) {
  const up = V3(0, 1, 0).addScaledVector(n, -n.y).normalize();
  const fwd = new THREE.Vector3().crossVectors(n, up).normalize();
  return { up, fwd };
}
function placeTip(tipGroup, from, to) {
  const d = new THREE.Vector3().subVectors(to, from).normalize();
  tipGroup.position.copy(to);
  tipGroup.quaternion.setFromUnitVectors(V3(-1, 0, 0), d);
}

// WF-1000XM5: a small glossy bean; a large matte face cut at an angle across the outside, a rose-gold
// feed-forward mic flush in the face's lower front, a short stem into a foam tip.
function xm5Shape() {
  const n = V3(0.93, 0.1, 0.36).normalize();
  const D = 0.112;
  const shell = ellipsoid(0, 0, 0, 0.2, 0.214, 0.232);
  const back = ellipsoid(-0.09, 0.025, -0.045, 0.15, 0.158, 0.158);
  const sA = V3(-0.1, 0.04, -0.06), sB = V3(-0.212, 0.074, -0.112);
  const stem = capsule(sA.x, sA.y, sA.z, sB.x, sB.y, sB.z, 0.05);
  const { up, fwd } = faceAxes(n);
  const c0 = n.clone().multiplyScalar(D);
  const micAt = c0.clone().addScaledVector(up, -0.072).addScaledVector(fwd, 0.072);
  const topMic = V3(0.015, 0.212, -0.03);
  const topSlot = capsule(topMic.x - 0.022, topMic.y, topMic.z, topMic.x + 0.022, topMic.y, topMic.z, 0.007);
  const f = (x, y, z) => {
    let d = smin(shell(x, y, z), back(x, y, z), 0.06);
    d = smin(d, stem(x, y, z), 0.05);
    d = smax(d, x * n.x + y * n.y + z * n.z - D, 0.024); // the angled face, with a rounded edge
    d = smax(d, -topSlot(x, y, z), 0.004);
    return d;
  };
  return { f, n, D, c0, up, fwd, micAt, topMic, sA, sB };
}
function budXM5(side, M, reg) {
  const S = xm5Shape();
  const geo = cached("xm5", () => sdfGeometry(S.f, [-0.3, -0.24, -0.29], [0.17, 0.25, 0.26], STEP_BUD, {
    mix: (x, y, z, nx, ny, nz) => sstep(0.84, 0.95, nx * S.n.x + ny * S.n.y + nz * S.n.z) * sstep(S.D - 0.014, S.D - 0.004, x * S.n.x + y * S.n.y + z * S.n.z),
  }));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.shell), "mics");
  // Touch overlay lying on the face.
  const holder = new THREE.Group();
  holder.quaternion.setFromUnitVectors(V3(1, 0, 0), S.n);
  holder.position.copy(S.c0).addScaledVector(S.n, 0.0015);
  const touch = touchFace(0.15, 0.158, 0.0, side);
  holder.add(touch);
  // Rose-gold mic grille, sitting in its pocket, and its polished rim.
  const micMat = M.roseGrille.clone();
  micMat.emissive = new THREE.Color(0);
  const mic = reg(faceY(new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.031, 0.006, 48), micMat), S.n), "mics");
  mic.position.copy(S.micAt).addScaledVector(S.n, 0.0018);
  const rim = faceY(new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.0025, 8, 48).rotateX(Math.PI / 2), M.copper), S.n);
  rim.position.copy(S.micAt).addScaledVector(S.n, 0.0018);
  // Top mic slot (dark).
  const slot = new THREE.Mesh(new THREE.CapsuleGeometry(0.0045, 0.04, 4, 12).rotateZ(Math.PI / 2), M.inner);
  slot.position.copy(S.topMic).add(V3(0, -0.004, 0));
  const tipGroup = earTip("foam", M, reg);
  placeTip(tipGroup, S.sA, S.sB);
  const drv = driverGroup(M, reg);
  drv.position.set(-0.08, 0.02, -0.02);
  g.add(head, holder, mic, rim, slot, tipGroup, drv);
  return { group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMat: mic.material, tipBase: tipGroup.position.x, drvBase: drv.position.x };
}

// WF-1000XM4: a larger rounded cylinder with a big flat circular face ringed by a fine groove, a short lobe
// at the upper front ending in a copper-ringed mic, a copper pill mic at the face's lower edge, foam tip.
function xm4Shape() {
  const main = roundCylX(0.02, 0, 0, 0.228, 0.095, 0.05);
  const back = ellipsoid(-0.09, -0.03, 0.02, 0.15, 0.17, 0.17);
  const L = V3(0.3, 0.42, 0.86).normalize();
  const P0 = V3(0.0, 0.11, 0.1), P1 = P0.clone().addScaledVector(L, 0.1);
  const lobe = capsule(P0.x, P0.y, P0.z, P1.x, P1.y, P1.z, 0.048);
  const sA = V3(-0.12, -0.06, 0.03), sB = V3(-0.232, -0.08, 0.066);
  const stem = capsule(sA.x, sA.y, sA.z, sB.x, sB.y, sB.z, 0.052);
  const pillAt = V3(0.115, -0.15, 0.09);
  const pill = capsule(pillAt.x, pillAt.y - 0.008, pillAt.z - 0.02, pillAt.x, pillAt.y + 0.008, pillAt.z + 0.02, 0.011);
  const f = (x, y, z) => {
    let d = smin(main(x, y, z), back(x, y, z), 0.07);
    d = smin(d, smax(lobe(x, y, z), x * L.x + y * L.y + z * L.z - (P1.x * L.x + P1.y * L.y + P1.z * L.z), 0.012), 0.04);
    d = smin(d, stem(x, y, z), 0.05);
    d = smax(d, -pill(x, y, z), 0.003);
    return d;
  };
  return { f, L, P1, sA, sB, pillAt };
}
function budXM4(side, M, reg) {
  const S = xm4Shape();
  const geo = cached("xm4", () => sdfGeometry(S.f, [-0.31, -0.26, -0.26], [0.16, 0.27, 0.27], STEP_BUD, {
    mix: (x, y, z, nx) => sstep(0.9, 0.97, nx) * sstep(0.095, 0.108, x),
  }));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.shell), "mics");
  // The fine groove that rings the face.
  const groove = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.0028, 8, 160).rotateY(Math.PI / 2), M.inner);
  groove.position.x = 0.1135;
  g.add(groove);
  const touch = touchFace(0.19, 0.19, 0.0, side);
  touch.position.x = 0.1165;
  // Copper-ringed mic at the end of the lobe.
  const micMat = M.copper.clone();
  micMat.emissive = new THREE.Color(0);
  const ring = reg(faceY(new THREE.Mesh(new THREE.TorusGeometry(0.033, 0.009, 12, 48).rotateX(Math.PI / 2), micMat), S.L), "mics");
  ring.position.copy(S.P1).addScaledVector(S.L, 0.046);
  const hole = faceY(new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.004, 32), M.darkGrille), S.L);
  hole.position.copy(ring.position).addScaledVector(S.L, -0.002);
  // Copper pill mic at the lower front of the face.
  const pill = reg(new THREE.Mesh(new THREE.CapsuleGeometry(0.008, 0.04, 4, 12), micMat), "mics");
  pill.material = ring.material;
  pill.position.copy(S.pillAt).add(V3(-0.004, 0, 0));
  pill.rotation.x = Math.atan2(0.04, 0.016);
  const tipGroup = earTip("foam", M, reg);
  placeTip(tipGroup, S.sA, S.sB);
  const drv = driverGroup(M, reg);
  drv.position.set(-0.08, 0, 0);
  g.add(head, touch, ring, hole, pill, tipGroup, drv);
  return { group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMat: ring.material, tipBase: tipGroup.position.x, drvBase: drv.position.x };
}

// LinkBuds S: a wide, softly flattened outer lobe (the touch surface) sitting over a smaller, darker inner housing with a
// crease where they meet. The housing's chin carries the round mic mesh and, right behind it, the short nozzle.
function linkShape() {
  const p = 2.7, C = V3(0.045, 0.05, -0.035), A = 0.15, B = 0.196;
  // A squarish ellipsoid: rounder than a drum, flatter than a ball, and curved everywhere.
  const lobe = (x, y, z) => {
    const u = Math.abs(x - C.x) / A, r = Math.hypot(y - C.y, z - C.z), v = r / B;
    const k = (u ** p + v ** p) ** (1 / p);
    if (k < 1e-6) return -A;
    const g = Math.hypot((u / k) ** (p - 1) / A, (v / k) ** (p - 1) / B);
    return (k - 1) / g;
  };
  const face = (r) => A * (1 - Math.min(1, r / B) ** p) ** (1 / p); // height of the outer face at radius r
  const HC = V3(-0.055, -0.045, 0.045);
  const housing = ellipsoid(HC.x, HC.y, HC.z, 0.128, 0.142, 0.15);
  const sA = V3(-0.11, -0.07, 0.07), sB = V3(-0.166, -0.088, 0.095);
  const stem = capsule(sA.x, sA.y, sA.z, sB.x, sB.y, sB.z, 0.052);
  const inner = (x, y, z) => smin(housing(x, y, z), stem(x, y, z), 0.06);
  const base = (x, y, z) => smin(lobe(x, y, z), inner(x, y, z), 0.01);
  const gDir = V3(0.12, -0.28, 0.95).normalize();
  const G = surfacePoint(base, HC.clone(), gDir, 0.3);
  const pocket = discAlong(G, gDir, 0.04, 0.009);
  const f = (x, y, z) => smax(base(x, y, z), -pocket(x, y, z), 0.005);
  const part = (x, y, z) => (inner(x, y, z) < lobe(x, y, z) ? 1 : 0);
  return { f, part, C, face, G, gDir, sA, sB };
}
function budLinkBuds(side, M, reg) {
  const S = linkShape();
  const geo = cached("linkbuds", () => sdfGeometry(S.f, [-0.28, -0.23, -0.26], [0.23, 0.28, 0.23], STEP_BUD, { classify: S.part }));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, [M.body, M.under]), "touch");
  const touch = touchFace(0.13, 0.13, (u, v) => S.face(0.13 * Math.min(1, Math.hypot(u, v))), side);
  touch.position.set(S.C.x + 0.0015, S.C.y, S.C.z);
  const micMat = M.darkGrille.clone();
  micMat.emissive = new THREE.Color(0);
  const grille = reg(faceY(new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.004, 48), micMat), S.gDir), "mics");
  grille.position.copy(S.G).addScaledVector(S.gDir, -0.008);
  const tipGroup = earTip("silicone", M, reg, { radius: 0.12, length: 0.145 });
  placeTip(tipGroup, S.sA, S.sB);
  const drv = driverGroup(M, reg);
  drv.position.set(-0.1, -0.06, 0.07);
  g.add(head, touch, grille, tipGroup, drv);
  return { group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMat: grille.material, tipBase: tipGroup.position.x, drvBase: drv.position.x };
}

// WF-1000XM6: a matte pill standing upright in the ear, slimmer than the XM5 bean and clearly taller, with a
// flat stadium-shaped touch face, a mic grille low on the face's front edge and a slot mic at the top end.
function xm6Shape() {
  const D = 0.13;
  const pill = capsule(0, -0.095, 0.012, 0, 0.095, -0.012, 0.162);
  const back = ellipsoid(-0.085, 0.005, -0.015, 0.14, 0.165, 0.145);
  const sA = V3(-0.1, 0.02, -0.03), sB = V3(-0.214, 0.044, -0.07);
  const stem = capsule(sA.x, sA.y, sA.z, sB.x, sB.y, sB.z, 0.05);
  const micAt = V3(D, -0.15, 0.035);
  const pocket = discAlong(micAt, V3(1, 0, 0), 0.03, 0.008);
  const topMic = V3(0.01, 0.252, -0.012);
  const topSlot = capsule(topMic.x - 0.024, topMic.y, topMic.z, topMic.x + 0.024, topMic.y, topMic.z, 0.007);
  const f = (x, y, z) => {
    let d = smin(pill(x, y, z), back(x, y, z), 0.05);
    d = smin(d, stem(x, y, z), 0.05);
    d = smax(d, x - D, 0.05);
    d = smax(d, -pocket(x, y, z), 0.004);
    d = smax(d, -topSlot(x, y, z), 0.004);
    return d;
  };
  return { f, D, micAt, topMic, sA, sB };
}
function budXM6(side, M, reg) {
  const S = xm6Shape();
  const geo = cached("xm6-bud", () => sdfGeometry(S.f, [-0.3, -0.29, -0.23], [0.17, 0.3, 0.22], STEP_BUD, {
    mix: (x, y, z, nx) => sstep(0.9, 0.97, nx) * sstep(S.D - 0.016, S.D - 0.004, x),
  }));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.shell), "mics");
  const touch = touchFace(0.092, 0.118, 0.0, side);
  touch.position.set(S.D + 0.0015, 0.03, 0);
  const micMat = M.darkGrille.clone();
  micMat.emissive = new THREE.Color(0);
  const mic = reg(faceY(new THREE.Mesh(new THREE.CylinderGeometry(0.029, 0.029, 0.004, 40), micMat), V3(1, 0, 0)), "mics");
  mic.position.copy(S.micAt).add(V3(-0.005, 0, 0));
  const slot = new THREE.Mesh(new THREE.CapsuleGeometry(0.0045, 0.042, 4, 12).rotateZ(Math.PI / 2), M.inner);
  slot.position.copy(S.topMic).add(V3(0, -0.004, 0));
  const tipGroup = earTip("foam", M, reg);
  placeTip(tipGroup, S.sA, S.sB);
  const drv = driverGroup(M, reg);
  drv.position.set(-0.08, 0.01, -0.01);
  g.add(head, touch, mic, slot, tipGroup, drv);
  return { group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMat: mic.material, tipBase: tipGroup.position.x, drvBase: drv.position.x };
}

const BUDS = { wfxm5: budXM5, wfxm4: budXM4, wfxm6: budXM6, linkbuds: budLinkBuds };

/* ------------------------------------------------------------------ cases */

// Outline half-width/depth, corner radius, edge rounding, height, lid height, lid dome; wells per bud.
const CASES = {
  wfxm5: { hw: 0.61, hd: 0.31, r: 0.29, rr: 0.19, H: 0.66, LH: 0.25, dome: 0.025, well: [0.26, 0.15, 0.17, 0.14], notch: false },
  wfxm4: { hw: 0.67, hd: 0.36, r: 0.33, rr: 0.16, H: 0.62, LH: 0.22, dome: 0.05, well: [0.29, 0.17, 0.18, 0.16], notch: true },
  wfxm6: { hw: 0.6, hd: 0.26, r: 0.255, rr: 0.075, H: 0.8, LH: 0.27, dome: 0, well: [0.25, 0.15, 0.2, 0.14], notch: false },
  linkbuds: { hw: 0.62, hd: 0.3, r: 0.17, rr: 0.12, H: 0.74, LH: 0.27, dome: 0, well: [0.27, 0.16, 0.2, 0.15], notch: true },
};
const STEP_CASE = 0.0105;

function caseShapes(v) {
  const C = CASES[v];
  const { hw, hd, r, rr, H, LH, dome } = C;
  const HB = H - LH, T = 0.028, g = 0.005;
  const slab = roundSlab(hw, hd, r, 0, H, rr);
  const outer = (x, y, z) => slab(x, y, z) - (dome ? dome * Math.max(0, Math.min(1, (y - HB) / LH)) * Math.max(0, 1 - (x / hw) ** 2) : 0);
  const cavity = domedCeiling(roundSlab(hw - T, hd - T, r - T, HB - 0.2, H - T - 0.01, Math.max(0.02, rr - T)), hw - T, hd - T);
  const deck = moulded(roundSlab(hw - T, hd - T, r - T, HB - 0.03, HB + 0.2, 0.024), relief(hw - T, hd - T));
  const [wx, wr, wdepth, wz] = C.well;
  const wellL = ellipsoid(-wx, HB - 0.03, 0, wr, wdepth, wz), wellR = ellipsoid(wx, HB - 0.03, 0, wr, wdepth, wz);
  const usb = roundBox(0, HB * 0.42, -hd, 0.048, 0.015, 0.03, 0.013);
  const notch = roundBox(0, HB - g, hd, 0.075, 0.011, 0.03, 0.009);
  const base = (x, y, z) => {
    let d = smax(outer(x, y, z), y - (HB - g), 0.016);
    d = smax(d, -deck(x, y, z), 0.016);
    d = smax(d, -Math.min(wellL(x, y, z), wellR(x, y, z)), 0.05);
    d = smax(d, -usb(x, y, z), 0.003);
    if (C.notch) d = smax(d, -notch(x, y, z), 0.004);
    return d;
  };
  const lid = (x, y, z) => smax(smax(outer(x, y, z), HB + g - y, 0.016), -cavity(x, y, z), 0.016);
  return { C, HB, outer, base, lid };
}

function buildCase(v, M, reg) {
  const S = caseShapes(v);
  const { hw, hd, H } = S.C;
  const HB = S.HB;
  // Inside surfaces (deck, wells, port, lid interior) take the dark inner material.
  const classify = (x, y, z) => (S.outer(x, y, z) < -0.012 ? 1 : 0);
  const pad = 0.03;
  const baseGeo = cached(`case-${v}`, () => sdfGeometry(S.base, [-hw - pad, -pad, -hd - pad], [hw + pad, HB + 0.02, hd + pad], STEP_CASE, { classify }));
  const lidGeo = cached(`lid-${v}`, () => sdfGeometry(S.lid, [-hw - pad, HB - 0.02, -hd - pad], [hw + pad, H + 0.08, hd + pad], STEP_CASE, { classify }).translate(0, -HB, hd));
  const caseGroup = new THREE.Group();
  caseGroup.position.y = -1.0;
  const base = reg(new THREE.Mesh(baseGeo, [M.case, M.inner]), "case");
  const lid = reg(new THREE.Mesh(lidGeo, [M.case, M.inner]), "case");
  caseGroup.add(base);
  // Charging pins at the bottom of each well.
  for (const x of [-CASES[v].well[0], CASES[v].well[0]]) {
    for (const dz of [-0.025, 0.025]) {
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.01, 12), M.copper);
      pin.position.set(x, HB - 0.03 - CASES[v].well[2] + 0.012, dz);
      caseGroup.add(pin);
    }
  }
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, HB, -hd);
  lidPivot.add(lid);
  lidPivot.rotation.x = -1.9; // starts open, as the live model does
  caseGroup.add(lidPivot);
  // Front details: XM5 single LED dot, XM4 LED slit, LinkBuds LED dot.
  const leds = [];
  const ledMat = new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false });
  if (v === "wfxm4") {
    const slit = new THREE.Mesh(new THREE.CapsuleGeometry(0.006, 0.12, 4, 12).rotateZ(Math.PI / 2), ledMat);
    slit.position.set(0, HB - 0.045, hd + 0.001);
    caseGroup.add(slit); leds.push(slit);
  } else {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.011, 14, 10), ledMat);
    dot.scale.z = 0.4;
    dot.position.set(0, HB * 0.6, hd + 0.001);
    caseGroup.add(dot); leds.push(dot);
  }
  for (const l of leds) l.userData.part = "case";
  return { caseGroup, lidPivot, leds, HB, D: hd * 2 };
}

/* ------------------------------------------------------------------ assembly + behaviour */

export function createSonyBuds(variant = "wfxm5") {
  if (!VARIANTS[variant]) variant = "wfxm5";
  const M = materials(variant);
  const partMats = {};
  const root = new THREE.Group();
  root.name = "sony-buds-" + variant;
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

  const sides = {};
  for (const side of ["L", "R"]) {
    const dir = side === "R" ? 1 : -1;
    const sideGroup = new THREE.Group();
    sideGroup.position.set(dir * 0.62, 0.12, 0.05);
    const mount = new THREE.Group();
    const bud = BUDS[variant](side, M, reg);
    bud.group.scale.x = dir; // mirror the left bud
    mount.add(bud.group);
    mount.rotation.y = -dir * 0.35;
    sideGroup.add(mount);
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
      home: { az: 0.45, polar: 1.28, r: 6.4 },
      sound: { az: 0.45, polar: 1.28, r: 6.4 },
      controls: { az: 1.2, polar: 1.32, r: 5.0 },
      device: { az: -0.25, polar: 1.12, r: 6.0 },
      explode: { az: 0.6, polar: 1.15, r: 7.4 },
      minR: 3.2, maxR: 12,
    },
    anchors: {
      touch: () => sides.R.touch.localToWorld(V(0, 0.06, 0)),
      mics: () => sides.L.head.localToWorld(V(0.12, 0.2, 0)),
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
        const bob = Math.sin(t * 1.1 + (dir > 0 ? 0 : 1.7)) * 0.03;
        sd.sideGroup.position.set(dir * (0.62 + 0.3 * e), 0.12 + 0.3 * e + bob, 0.05);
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
