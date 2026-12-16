// Procedural Samsung Galaxy Buds (2019, SM-R170) and Galaxy Buds+ (2020, SM-R175), shaped from product photos
// (no logos or trademarks):
//   buds      Galaxy Buds: a small rounded bud with a matte body, a glossy rounded-triangle touch cap, one outer
//             mic hole and a pill vent slot; a silicone tip with a wing fin; a long pill-shaped case.
//   budsplus  Galaxy Buds+: the same family with a larger, squarer cap, a second outer mic hole and a taller
//             lid dome on the case.
// Both buds sit upright in two bean-shaped wells in the case tray (nozzle down, towards the outer front), with
// a pogo-pin cluster in each well, L / R marks and a USB-C slot on the deck, a thumb notch and LED on the front
// and two shallow dishes in the lid that mirror the bud caps. Same API as sony-buds.js, so the stage, effects,
// hotspots and UI drive it unchanged.
import * as THREE from "three";
import { grainTexture } from "./textures.js";
import { touchPanelMaterial } from "./headphones.js";
import { cached } from "./geo-cache.js";
import { sdfGeometry, surfacePoint, sphere, capsule, roundBox, roundSlab, smin, smax } from "./sdf.js";

const GRAIN = grainTexture(512, 0.7);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

function canvasTex(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
/** Fine perforated mesh (nozzle grille). */
const grilleTex = (base, hole, step = 8) => canvasTex(128, 128, (x, w) => {
  x.fillStyle = base; x.fillRect(0, 0, w, w);
  x.fillStyle = hole;
  for (let row = 0, y = step / 2; y < w; y += step * 0.87, row++) {
    for (let cx = (row % 2 ? step / 2 : 0) + step / 2; cx < w; cx += step) { x.beginPath(); x.arc(cx, y, step * 0.28, 0, Math.PI * 2); x.fill(); }
  }
});
/** A small engraved letter for the case deck. */
const letterTex = (ch) => {
  const t = canvasTex(64, 64, (x, w) => {
    x.clearRect(0, 0, w, w);
    x.fillStyle = "rgba(200,204,212,0.8)";
    x.font = "600 46px 'Segoe UI', Arial, sans-serif";
    x.textAlign = "center"; x.textBaseline = "middle";
    x.fillText(ch, w / 2, w / 2 + 2);
  });
  return t;
};

/* ------------------------------------------------------------------ variants */

const VARIANTS = {
  buds: {
    body: { color: 0x1b1c1e, roughness: 0.62, bump: 0.18 },                      // soft matte shell
    gloss: { color: 0x0a0a0c, roughness: 0.07, clearcoat: 1 },                   // glossy touch cap
    case: { color: 0x1c1d1f, roughness: 0.66, bump: 0.1 },
    cap: { rv: 0.045, rr: 0.07, rot: 0.35, D: 0.105, t: 0.009 },               // rounded-triangle cap
    dome: 0.012, mics: 1,
  },
  budsplus: {
    body: { color: 0x151618, roughness: 0.56, bump: 0.16 },
    gloss: { color: 0x08080a, roughness: 0.06, clearcoat: 1 },
    case: { color: 0x17181a, roughness: 0.56, bump: 0.16 },
    cap: { rv: 0.058, rr: 0.066, rot: 0.55, D: 0.1, t: 0.009 },                // bigger, squarer cap
    dome: 0.03, mics: 2,
  },
};

function mat(o) {
  return new THREE.MeshPhysicalMaterial({
    color: o.color, roughness: o.roughness, clearcoat: o.clearcoat || 0, clearcoatRoughness: o.clearcoatRoughness ?? 0.4,
    bumpMap: o.bump ? GRAIN : null, bumpScale: o.bump || 0, sheen: 0.12, sheenColor: new THREE.Color(0x4f535c), sheenRoughness: 0.7,
  });
}
/** One material with two finishes, blended per vertex by the geometry's aMix attribute (shell -> glossy cap). */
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
  m.customProgramCacheKey = () => "gbcTwoTone";
  return m;
}
function materials(v) {
  const V = VARIANTS[v];
  return {
    body: mat(V.body),
    shell: twoTone(mat({ ...V.body, clearcoat: 0 }), V.gloss),
    case: mat(V.case),
    caseShell: twoTone(mat(V.case), { color: 0x0c0c0e, roughness: 0.8, clearcoat: 0 }),
    inner: new THREE.MeshStandardMaterial({ color: 0x0b0b0d, roughness: 0.78, bumpMap: GRAIN, bumpScale: 0.1 }),
    silicone: new THREE.MeshPhysicalMaterial({ color: 0x1a1b1e, roughness: 0.5, sheen: 0.1, sheenColor: new THREE.Color(0x30333a), side: THREE.DoubleSide }),
    hole: new THREE.MeshStandardMaterial({ color: 0x020203, roughness: 0.9 }),
    gold: new THREE.MeshPhysicalMaterial({ color: 0xd8b25e, metalness: 1, roughness: 0.28 }),
    grille: new THREE.MeshStandardMaterial({ map: grilleTex("#34363b", "#050506", 6), roughness: 0.6, metalness: 0.4 }),
    driver: new THREE.MeshPhysicalMaterial({ color: 0x9aa0ab, roughness: 0.35, metalness: 0.6, clearcoat: 0.6, iridescence: 0.3 }),
    magnet: new THREE.MeshStandardMaterial({ color: 0x55585f, roughness: 0.3, metalness: 1 }),
    metal: new THREE.MeshStandardMaterial({ color: 0x2a2c30, roughness: 0.38, metalness: 0.85 }),
  };
}

/* ------------------------------------------------------------------ sdf helpers */

/** Exact round cone from a (radius r1) to b (radius r2). */
const roundCone = (a, b, r1, r2) => {
  const bax = b.x - a.x, bay = b.y - a.y, baz = b.z - a.z;
  const l2 = bax * bax + bay * bay + baz * baz, rr = r1 - r2, a2 = l2 - rr * rr, il2 = 1 / l2;
  return (x, y, z) => {
    const px = x - a.x, py = y - a.y, pz = z - a.z;
    const yy = px * bax + py * bay + pz * baz, zz = yy - l2;
    const qx = px * l2 - bax * yy, qy = py * l2 - bay * yy, qz = pz * l2 - baz * yy;
    const x2 = qx * qx + qy * qy + qz * qz, y2 = yy * yy * l2, z2 = zz * zz * l2;
    const k = Math.sign(rr) * rr * rr * x2;
    if (Math.sign(zz) * a2 * z2 > k) return Math.sqrt(x2 + z2) * il2 - r2;
    if (Math.sign(yy) * a2 * y2 < k) return Math.sqrt(x2 + y2) * il2 - r1;
    return (Math.sqrt(x2 * a2 * il2) + yy * rr) * il2 - r1;
  };
};
/** Exact 2D triangle distance (negative inside). */
function sdTri(px, py, p0, p1, p2) {
  const e0x = p1[0] - p0[0], e0y = p1[1] - p0[1], e1x = p2[0] - p1[0], e1y = p2[1] - p1[1], e2x = p0[0] - p2[0], e2y = p0[1] - p2[1];
  const v0x = px - p0[0], v0y = py - p0[1], v1x = px - p1[0], v1y = py - p1[1], v2x = px - p2[0], v2y = py - p2[1];
  const t0 = Math.max(0, Math.min(1, (v0x * e0x + v0y * e0y) / (e0x * e0x + e0y * e0y)));
  const t1 = Math.max(0, Math.min(1, (v1x * e1x + v1y * e1y) / (e1x * e1x + e1y * e1y)));
  const t2 = Math.max(0, Math.min(1, (v2x * e2x + v2y * e2y) / (e2x * e2x + e2y * e2y)));
  const q0x = v0x - e0x * t0, q0y = v0y - e0y * t0, q1x = v1x - e1x * t1, q1y = v1y - e1y * t1, q2x = v2x - e2x * t2, q2y = v2y - e2y * t2;
  const s = Math.sign(e0x * e2y - e0y * e2x);
  const dd = Math.min(q0x * q0x + q0y * q0y, q1x * q1x + q1y * q1y, q2x * q2x + q2y * q2y);
  const ds = Math.min(s * (v0x * e0y - v0y * e0x), s * (v1x * e1y - v1y * e1x), s * (v2x * e2y - v2y * e2x));
  return -Math.sqrt(dd) * Math.sign(ds);
}
/** Orthonormal in-plane axes for a face with normal n: up (towards +Y) and fwd. */
function faceAxes(n) {
  const ref = Math.abs(n.y) > 0.95 ? V3(0, 0, 1) : V3(0, 1, 0);
  const up = ref.clone().addScaledVector(n, -ref.dot(n)).normalize();
  const fwd = new THREE.Vector3().crossVectors(n, up).normalize();
  return { up, fwd };
}
/** Point an object's +Y (cylinders, discs) along n. */
const faceY = (o, n) => { o.quaternion.setFromUnitVectors(V3(0, 1, 0), n); return o; };

/* ------------------------------------------------------------------ the bud */

// Bud-local frame (right bud): +X is the outer axis (the body's back, away from the ear canal), -X runs down the
// nozzle into the ear tip, +Z is the front. Units: 1 = about 52 mm.
const STEP_BUD = 0.0058;
const NOZ_A = V3(-0.1, -0.004, 0.012), NOZ_B = V3(-0.165, -0.01, 0.02);

// How the bud sits in the case (right bud): which way its axes point in the case's frame, and the case-frame
// direction of the cap normal. The left bud is the mirror image.
const SEAT_X = V3(-0.42, 0.66, -0.62).normalize();                   // bud +X (outer axis) in case space
const CAP_UP = V3(-0.2, 0.9, -0.08).normalize();                     // where the cap faces in case space
const seatBasis = (() => {
  const ex = SEAT_X;
  const ey = V3(0, 1, 0).addScaledVector(ex, -ex.y).normalize();
  const ez = new THREE.Vector3().crossVectors(ex, ey).normalize();
  return new THREE.Matrix4().makeBasis(ex, ey, ez);
})();
const CAP_N = CAP_UP.clone().applyMatrix4(new THREE.Matrix4().copy(seatBasis).transpose()).normalize(); // in bud space

function budShape(v) {
  const P = VARIANTS[v].cap;
  const n = CAP_N.clone(), D = P.D;
  const { up, fwd } = faceAxes(n);
  const head = capsule(0, 0, -0.012, 0, 0, 0.014, 0.172);
  const lower = roundCone(V3(-0.01, 0, 0), NOZ_A, 0.162, 0.115);
  const noz = capsule(NOZ_A.x, NOZ_A.y, NOZ_A.z, NOZ_B.x, NOZ_B.y, NOZ_B.z, 0.06);
  const tri = [0, 1, 2].map((k) => [P.rv * Math.cos(P.rot + (k * 2 * Math.PI) / 3), P.rv * Math.sin(P.rot + (k * 2 * Math.PI) / 3)]);
  const body = (x, y, z) => {
    let d = smin(head(x, y, z), lower(x, y, z), 0.07);
    d = smin(d, noz(x, y, z), 0.04);
    return smax(d, x * n.x + y * n.y + z * n.z - D, 0.03);
  };
  const f = body; // the cap is flush with the face: gloss by vertex mix, seam as a thin tube
  // 0 on the matte shell, 1 on the glossy cap.
  const capMix = (x, y, z) => {
    const h = x * n.x + y * n.y + z * n.z - D;
    const u = x * up.x + y * up.y + z * up.z, w = x * fwd.x + y * fwd.y + z * fwd.z;
    return (1 - sstep(-0.004, 0.0015, sdTri(u, w, tri[0], tri[1], tri[2]) - P.rr)) * sstep(-0.012, -0.004, h);
  };
  return { f, body, capMix, n, D, up, fwd, tri, P };
}

/** Ear tip pointing down -X: dome-shaped silicone with a mouth, a mesh grille deep inside and a short collar. */
function earTip(M, reg) {
  const g = new THREE.Group();
  const collar = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.07, 0.03, 32).rotateZ(Math.PI / 2), M.silicone), "tips");
  collar.position.x = -0.012;
  g.add(collar);
  const L = 0.1, prof = [];
  for (let i = 0; i <= 20; i++) { // outer skin, base to rim
    const t = i / 20;
    prof.push(new THREE.Vector2(0.07 + 0.05 * Math.sin(Math.min(1, t * 1.12) * Math.PI * 0.68) * (1 - 0.28 * t * t), t * L));
  }
  for (let i = 1; i <= 8; i++) { // rim curls inwards to the mouth
    const t = i / 8;
    prof.push(new THREE.Vector2(0.115 - t * 0.075, L - Math.sin(t * Math.PI) * 0.01 - t * 0.012));
  }
  const tip = reg(new THREE.Mesh(new THREE.LatheGeometry(prof, 56).rotateZ(Math.PI / 2), M.silicone), "tips");
  tip.position.x = -0.03;
  tip.scale.z = 0.8;
  g.add(tip);
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(0.036, 28).rotateY(-Math.PI / 2), M.grille); // nozzle mesh
  mesh.position.x = -0.03 - L + 0.018;
  const throat = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 28, 1, true).rotateZ(Math.PI / 2), M.inner);
  throat.position.x = mesh.position.x + 0.025;
  g.add(mesh, throat);
  return g;
}
/** A flexible band hugging the body: the stabiliser fin that tucks into the ear. */
function wingFin(M, reg, body, d0, d1, arc) {
  const k = new THREE.Vector3().crossVectors(d0, d1).normalize();
  const e = new THREE.Vector3().crossVectors(k, d0).normalize();
  const N = 28, S = 12, pos = [], idx = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, a = t * arc;
    const dir = d0.clone().multiplyScalar(Math.cos(a)).addScaledVector(e, Math.sin(a));
    const R = surfacePoint(body, V3(0, 0, 0), dir, 0.4).length();
    const w = (0.016 + 0.05 * Math.sin(Math.PI * Math.pow(t, 0.7))) * 0.5, th = 0.012 * (0.5 + 0.5 * Math.sin(Math.PI * t));
    for (let s = 0; s < S; s++) {
      const b = (s / S) * Math.PI * 2;
      const p = dir.clone().multiplyScalar(R + 0.003 + 0.004 * Math.sin(Math.PI * t) + th * (0.55 + 0.45 * Math.sin(b))).addScaledVector(k, Math.cos(b) * w);
      pos.push(p.x, p.y, p.z);
    }
  }
  for (let i = 0; i < N; i++) for (let s = 0; s < S; s++) {
    const a = i * S + s, b = i * S + ((s + 1) % S), c = (i + 1) * S + s, d = (i + 1) * S + ((s + 1) % S);
    idx.push(a, c, b, b, c, d);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return reg(new THREE.Mesh(geo, M.silicone), "tips");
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

function touchCap(S, side, M) {
  // A flat rounded-triangle overlay lying on the cap; local +X is the cap normal, local Y is "up", Z is "forward".
  const { tri, P, n, up, fwd } = S;
  const rim = [];
  const SEG = 72;
  for (let i = 0; i < SEG; i++) {
    const a = (i / SEG) * Math.PI * 2, dx = Math.cos(a), dy = Math.sin(a);
    let best = tri[0], bd = -1e9;
    for (const t of tri) { const dd = t[0] * dx + t[1] * dy; if (dd > bd) { bd = dd; best = t; } }
    rim.push([best[0] + P.rr * dx, best[1] + P.rr * dy]);
  }
  const R = (P.rv + P.rr) * 1.18;
  const pos = [0, 0, 0], uv = [0.5, 0.5], idx = [];
  for (const [u, w] of rim) { pos.push(0, u, w); uv.push(0.5 + u / (2 * R), 0.5 + w / (2 * R)); }
  for (let i = 0; i < SEG; i++) idx.push(0, 1 + i, 1 + ((i + 1) % SEG));
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  const mt = touchPanelMaterial([13, 13]);
  mt.side = THREE.DoubleSide;
  const t = new THREE.Mesh(geo, mt);
  t.userData.part = "touch";
  t.userData.side = side === "R" ? 1 : 0;
  t.renderOrder = 2;
  const holder = new THREE.Group();
  holder.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(n, up, fwd));
  holder.position.copy(n).multiplyScalar(P.D + 0.0015);
  holder.add(t);
  // The thin dark seam where the glossy cap meets the shell.
  const seamPts = rim.map(([u, w]) => new THREE.Vector3(0.0012, u * 1.0, w * 1.0));
  const seam = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(seamPts, true), 160, 0.0028, 6, true), M.hole);
  seam.scale.setScalar(1);
  holder.add(seam);
  return { holder, touch: t };
}

function budBuild(v, side, M, reg) {
  const S = budShape(v);
  const { n, D, up, fwd, P } = S;
  const geo = cached(`gbc-bud-${v}`, () => sdfGeometry(S.f, [-0.3, -0.26, -0.26], [0.26, 0.26, 0.26], STEP_BUD, {
    mix: (x, y, z, nx, ny, nz) => S.capMix(x, y, z),
  }));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.shell), "mics");
  const { holder, touch } = touchCap(S, side, M);

  // Dark mic holes and the pill vent, placed on the body surface.
  const micMat = M.hole.clone();
  micMat.emissive = new THREE.Color(0);
  const onBody = (dir, from = V3(0, 0, 0)) => {
    const d = dir.clone().normalize();
    const p = surfacePoint(S.body, from, d, 0.4);
    const e = 0.004;
    const nrm = V3(S.body(p.x + e, p.y, p.z) - S.body(p.x - e, p.y, p.z), S.body(p.x, p.y + e, p.z) - S.body(p.x, p.y - e, p.z), S.body(p.x, p.y, p.z + e) - S.body(p.x, p.y, p.z - e)).normalize();
    return { p, nrm };
  };
  const place = (o, s, lift = 0.0006) => { o.position.copy(s.p).addScaledVector(s.nrm, lift); faceY(o, s.nrm); return o; };
  const mics = [];
  const frontOut = onBody(V3(-0.12, -0.1, 1)); // outer mic: front of the body, just below the cap
  mics.push(reg(place(new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.004, 16), micMat), frontOut), "mics"));
  const ringA = place(new THREE.Mesh(new THREE.TorusGeometry(0.0105, 0.0016, 6, 20).rotateX(Math.PI / 2), M.inner), frontOut, 0.0005);
  g.add(ringA);
  if (VARIANTS[v].mics === 2) { // Buds+: a second outer mic on the upper rear flank
    const topMic = onBody(V3(0.05, 0.85, 0.4));
    mics.push(reg(place(new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.004, 16), micMat), topMic), "mics"));
    g.add(place(new THREE.Mesh(new THREE.TorusGeometry(0.0105, 0.0016, 6, 20).rotateX(Math.PI / 2), M.inner), topMic, 0.0005));
  }
  const pillAt = onBody(V3(-0.4, -0.55, 0.78));
  const pill = place(new THREE.Mesh(new THREE.CapsuleGeometry(0.0075, 0.038, 4, 10).rotateZ(Math.PI / 2), M.hole), pillAt, 0.0005);
  pill.rotation.z += 0; // aligned along the flank
  const pillQ = new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), pillAt.nrm);
  pill.quaternion.copy(pillQ).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0.5)));
  pill.scale.set(1, 1, 0.3);
  pill.position.copy(pillAt.p).addScaledVector(pillAt.nrm, -0.001);

  // Pogo contacts on the lower back (they meet the pins in the case).
  const cDir = V3(-0.5, -0.05, -0.86).normalize();
  const contact = onBody(cDir);
  const contactG = new THREE.Group();
  const cu = new THREE.Vector3().crossVectors(contact.nrm, V3(0, 1, 0)).normalize(), cv = new THREE.Vector3().crossVectors(cu, contact.nrm).normalize();
  for (const [a, b] of [[-0.017, -0.011], [0.017, -0.011], [-0.017, 0.011], [0.017, 0.011], [0, 0.0]]) {
    const dot = new THREE.Mesh(new THREE.CylinderGeometry(0.0078, 0.0078, 0.004, 14), M.gold);
    dot.position.copy(contact.p).addScaledVector(cu, a).addScaledVector(cv, b).addScaledVector(contact.nrm, 0.0004);
    faceY(dot, contact.nrm);
    contactG.add(dot);
  }

  // Silicone tip and wing fin.
  const tipGroup = earTip(M, reg);
  tipGroup.position.copy(NOZ_B).add(V3(0.035, 0, 0));
  const wing = wingFin(M, reg, S.body, V3(-0.74, -0.2, -0.64).normalize(), V3(0.18, 0.22, -0.96).normalize(), 1.2);
  const drv = driverGroup(M, reg);
  drv.position.set(-0.04, 0, 0);
  const shieldAnchor = new THREE.Object3D();
  g.add(head, holder, ...mics, pill, contactG, tipGroup, wing, drv);
  return { group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMat, mics, tipBase: tipGroup.position.x, drvBase: drv.position.x, shieldAnchor, S, contact, cu, cv };
}

/* ------------------------------------------------------------------ the case */

// Overall 70 x 38.8 x 26.5 mm: half length, half depth, height, lid height, rounding.
const CASE = { hw: 0.675, hd: 0.373, H: 0.51, LH: 0.205, rr: 0.125 };
const STEP_CASE = 0.0105;
const SEAT_AT = V3(0.335, 0.3, -0.02); // bud head centre in the case frame (right bud)

// The seat transform of the right bud (bud space -> case space).
const seatMatrix = () => new THREE.Matrix4().makeTranslation(SEAT_AT.x, SEAT_AT.y, SEAT_AT.z).multiply(seatBasis);

function caseShapes(v) {
  const { hw, hd, H, LH, rr } = CASE;
  const HB = H - LH, T = 0.028, g = 0.005, dome = VARIANTS[v].dome;
  const slab = roundSlab(hw, hd, hd - 0.002, 0, H, rr);
  const outer = (x, y, z) => slab(x, y, z) - dome * Math.max(0, Math.min(1, (y - HB) / LH)) * Math.max(0, 1 - (x / hw) ** 2);
  const cavity = roundSlab(hw - T, hd - T, hd - T - 0.002, HB - 0.2, H - 0.058, Math.max(0.02, rr - T));
  const deck = roundSlab(hw - T, hd - T, hd - T - 0.002, HB - 0.034, HB + 0.2, 0.012);
  // Bean-shaped wells: the bud's own shape grown by a small clearance, plus the lobe for the ear tip.
  const S = budShape(v);
  const inv = seatMatrix().invert().elements; // column-major
  const toLocal = (x, y, z, o) => {
    o[0] = inv[0] * x + inv[4] * y + inv[8] * z + inv[12];
    o[1] = inv[1] * x + inv[5] * y + inv[9] * z + inv[13];
    o[2] = inv[2] * x + inv[6] * y + inv[10] * z + inv[14];
  };
  const tipCap = capsule(-0.2, -0.01, 0.02, -0.3, -0.014, 0.026, 0.115);
  const tmp = [0, 0, 0], gap = 0.012;
  const well1 = (x, y, z) => {
    toLocal(x, y, z, tmp);
    const a = S.f(tmp[0], tmp[1], tmp[2]) - gap;
    const b = tipCap(tmp[0], tmp[1], tmp[2]) - gap * 0.4;
    return smin(a, b, 0.04);
  };
  const wellsMix = (x, y, z) => (x >= 0 ? well1(x, y, z) : well1(-x, y, z)); // the left well is the mirror of the right
  const usb = roundBox(0, HB - 0.042, hd * 0.52, 0.05, 0.026, 0.012, 0.01);
  const notch = roundBox(0, HB - 0.045, hd + 0.01, 0.19, 0.03, 0.035, 0.03);
  const base = (x, y, z) => {
    let d = smax(outer(x, y, z), y - (HB - g), 0.008);
    d = smax(d, -deck(x, y, z), 0.008);
    if (d < 0.1 && y > 0.02) d = smax(d, -wellsMix(x, y, z), 0.022);
    d = smax(d, -usb(x, y, z), 0.004);
    d = smax(d, -notch(x, y, z), 0.01);
    return d;
  };
  // Lid: dishes in the ceiling that mirror the bud caps.
  const dish = (cx) => {
    const c = V3(cx, H - 0.058, -0.03);
    return (x, y, z) => {
      const dx = (x - c.x) / 0.2, dy = (y - c.y) / 0.045, dz = (z - c.z) / 0.21;
      return (Math.hypot(dx, dy, dz) - 1) * 0.045;
    };
  };
  const dishL = dish(-0.335), dishR = dish(0.335);
  const lid = (x, y, z) => {
    let d = smax(smax(outer(x, y, z), HB + g - y, 0.008), -cavity(x, y, z), 0.01);
    if (y > H - 0.1) d = smax(d, -Math.min(dishL(x, y, z), dishR(x, y, z)), 0.02);
    return d;
  };
  return { HB, outer, base, lid, S, T };
}

function buildCase(v, M, reg, seatTransform) {
  const { hw, hd, H } = CASE;
  const S = caseShapes(v);
  const HB = S.HB;
  const mix = (x, y, z) => sstep(0.004, 0.016, -S.outer(x, y, z)); // inside surfaces (deck, wells, lid interior) take the dark finish
  const pad = 0.03;
  const baseGeo = cached(`gbc-case-${v}`, () => sdfGeometry(S.base, [-hw - pad, -pad, -hd - pad], [hw + pad, HB + 0.02, hd + pad], STEP_CASE, { mix }));
  const lidGeo = cached(`gbc-lid-${v}`, () => sdfGeometry(S.lid, [-hw - pad, HB - 0.02, -hd - pad], [hw + pad, H + 0.08, hd + pad], STEP_CASE, { mix }).translate(0, -HB, hd));
  const caseGroup = new THREE.Group();
  caseGroup.position.y = -1.0;
  const base = reg(new THREE.Mesh(baseGeo, M.caseShell), "case");
  const lid = reg(new THREE.Mesh(lidGeo, M.caseShell), "case");
  caseGroup.add(base);

  // Hinge: a barrel with two lugs along the back seam.
  const barrel = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 24).rotateZ(Math.PI / 2), M.metal), "case");
  barrel.position.set(0, HB - 0.004, -hd + 0.012);
  caseGroup.add(barrel);
  for (const sx of [-1, 1]) {
    const lug = reg(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 0.05), M.case), "case");
    lug.position.set(sx * 0.19, HB - 0.01, -hd + 0.016);
    caseGroup.add(lug);
  }

  // Charging pins in the wells (match the contacts on each bud).
  for (const side of ["L", "R"]) {
    const grp = new THREE.Group();
    seatTransform(grp, side);
    caseGroup.add(grp);
    grp.userData.side = side;
    grp.userData.pinsAt = true;
  }

  // Deck details: L / R marks and the inner LED.
  const letters = [];
  for (const [ch, x] of [["L", -0.13], ["R", 0.13]]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.06).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: letterTex(ch), transparent: true, depthWrite: false, opacity: 0.85 }));
    m.position.set(x, HB - 0.034 + 0.0012, hd * 0.52);
    caseGroup.add(m); letters.push(m);
  }
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, HB, -hd);
  lidPivot.add(lid);
  lidPivot.rotation.x = -1.9;
  caseGroup.add(lidPivot);
  const tab = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.012, 0.045), M.metal);
  tab.position.set(0, 0.008, 0.012);
  lidPivot.add(tab);

  // LEDs: a dot on the deck between the wells and one on the front wall under the thumb notch.
  const leds = [];
  const mk = (r, x, y, z, sz) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false }));
    m.scale.z = sz;
    m.position.set(x, y, z);
    m.userData.part = "case";
    caseGroup.add(m); leds.push(m);
    return m;
  };
  mk(0.0095, 0, HB - 0.034 + 0.001, -hd * 0.45, 1).scale.set(1, 0.4, 1);
  const front = mk(0.011, 0, HB - 0.155, hd - 0.004, 0.4);
  front.scale.set(1, 1, 0.4);
  return { caseGroup, lidPivot, leds, HB, D: hd * 2 };
}

/* ------------------------------------------------------------------ assembly + behaviour */

export function createGalaxyBudsClassic(variant = "buds") {
  if (!VARIANTS[variant]) variant = "buds";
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

  // Seat of each bud: right bud = seatMatrix; left bud is mirrored in x.
  const seatM = seatMatrix();
  const mirrorX = new THREE.Matrix4().makeScale(-1, 1, 1);
  const seatFor = (side) => (side === "R" ? seatM.clone() : mirrorX.clone().multiply(seatM));
  const seatParts = {};
  const seatTransform = (grp, side) => { seatParts[side] = grp; };

  const { caseGroup, lidPivot, leds, HB, D } = buildCase(variant, M, reg, seatTransform);
  root.add(caseGroup);

  const sides = {};
  const buds = {};
  for (const side of ["L", "R"]) {
    const dir = side === "R" ? 1 : -1;
    const bud = budBuild(variant, side, M, reg);
    buds[side] = bud;
    // Static well pins: same pattern as the contact cluster on the bud, in the same frame, just proud of it.
    const pinGroup = seatParts[side];
    pinGroup.matrixAutoUpdate = false;
    pinGroup.matrix.copy(seatFor(side));
    pinGroup.matrixWorldNeedsUpdate = true;
    for (const [a, b] of [[-0.017, -0.011], [0.017, -0.011], [-0.017, 0.011], [0.017, 0.011], [0, 0.0]]) {
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.016, 14), M.gold);
      pin.position.copy(bud.contact.p).addScaledVector(bud.cu, a).addScaledVector(bud.cv, b).addScaledVector(bud.contact.nrm, 0.0105);
      faceY(pin, bud.contact.nrm);
      pinGroup.add(pin);
    }

    const sideGroup = new THREE.Group();
    // tilt: a proper rotation carrying the (mirrored) seat orientation; mirror group flips the left bud.
    const tilt = new THREE.Group();
    const m4 = seatFor(side);
    const pos = new THREE.Vector3(), quat = new THREE.Quaternion(), scl = new THREE.Vector3();
    m4.decompose(pos, quat, scl);
    if (scl.x < 0 || scl.y < 0 || scl.z < 0) { // left: rotation of the reflected basis = M x B x M
      const conj = mirrorX.clone().multiply(seatBasis).multiply(mirrorX);
      quat.setFromRotationMatrix(conj);
    }
    const mount = new THREE.Group();
    sideGroup.position.copy(pos);
    sideGroup.position.y += caseGroup.position.y;
    tilt.quaternion.copy(quat);
    bud.group.scale.setScalar(1);
    const mirror = new THREE.Group();
    mirror.scale.x = dir;
    mirror.add(bud.group);
    tilt.add(mirror);
    tilt.add(bud.shieldAnchor);
    mount.add(tilt);
    sideGroup.add(mount);
    root.add(sideGroup);
    sides[side] = { ...bud, sideGroup, mount, tilt, shieldSize: [0.37, 0.38, 0.38], rest: pos.clone() };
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
  const touchPanels = [sides.L.touch, sides.R.touch];
  const micMats = new Set([sides.L.micMat, sides.R.micMat]);
  for (const sd of Object.values(sides)) for (const m of sd.mics) { m.material.emissive = new THREE.Color(0); micMats.add(m.material); }
  const V = V3;

  const api = {
    root, sides, parts: partMats,
    touchPanel: sides.R.touch, touchPanels,
    gestureMode: "tap",
    pickables: [],
    accent: new THREE.Color(0x5aa9ff),
    hover: null,
    baseY: 0.1,
    shieldScale: [0.37, 0.38, 0.38],
    ringScale: 0.5,
    views: {
      home: { az: 0.45, polar: 1.1, r: 6.0 },
      sound: { az: 0.45, polar: 1.1, r: 6.0 },
      controls: { az: 1.2, polar: 1.2, r: 4.8 },
      device: { az: -0.3, polar: 1.0, r: 5.6 },
      explode: { az: 0.6, polar: 1.05, r: 7.0 },
      minR: 3.2, maxR: 12,
    },
    anchors: {
      touch: () => sides.R.touch.localToWorld(V(0, 0.05, 0)),
      mics: () => sides.L.head.localToWorld(V(0.05, 0.12, 0.12)),
      tips: () => sides.R.tipGroup.localToWorld(V(-0.15, 0, 0)),
      case: () => caseGroup.localToWorld(V(0.3, HB * 0.5, D / 2)),
      driver: () => sides.R.driverGroup.localToWorld(V(0, 0.08, 0)),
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
        const bob = e * Math.sin(t * 1.1 + (dir > 0 ? 0 : 1.7)) * 0.02;
        sd.sideGroup.position.set(sd.rest.x + dir * 0.34 * e, sd.rest.y + caseGroup.position.y + 0.4 * e + bob, sd.rest.z + 0.08 * e);
        sd.tipGroup.position.x = sd.tipBase - 0.3 * e;
        sd.driverGroup.visible = e > 0.02;
        sd.driverGroup.position.x = sd.drvBase - 0.16 * e;
        const sc = 1 + thump * 0.02;
        sd.group.scale.setScalar(sc);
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
