// Procedural realme and OnePlus earbuds, shaped from product photos and spec sheets (no logos or lettering anywhere).
// Uses the stem-bud engine in xiaomi-buds.js (a signed-distance bud with wells cut from its own shape).
//   realme-air        Buds Air 7: a slim flat slab of a stem (a dark glossy stripe down its outer face) under a round head
//                     with a silicone tip; a flat, near-square "jewellery box" case with a flat lid (translucent in the
//                     coloured finishes) and a green status bar.
//   realme-t-series   Buds T200 / T110: a ballooned round head on a very short stub stem; a wide, soft capsule case, two-tone
//                     (dark shell, coloured inside).
//   oneplus-buds4     OnePlus Buds 4: a round head on a short, thick pencil stem, matte metallic; a deep half-egg bowl case
//                     with a shallow domed lid.
//   realme-neckband   Buds Wireless 5 ANC: a flexible round neckband with a battery pod and a three-key control pod, a
//                     thin cable to each barrel earbud with a magnetic back. It has no case, so the "case" pose shows the
//                     two buds clipped back to back; opening the "lid" lets them hang apart.
// One unit is about 50 mm. Same API as createSonyBuds (sony-buds.js), so the stage, effects, hotspots and UI drive these unchanged.
import * as THREE from "three";
import { ovalDisc, touchPanelMaterial } from "./headphones.js";
import { createStemBuds, finishScene, stemMaterials, mat, V3, lerp, clamp01, driverGroup } from "./xiaomi-buds.js";

const plain = (c, r = 0.6) => ({ color: c, roughness: r, bump: 0.1 });

const CFG = {
  "realme-air": {
    id: "realme-air", cachePrefix: "realme-air",
    finishes: {
      black: {
        label: "Black",
        body: { color: 0x17181b, roughness: 0.62, bump: 0.1 },
        alt: { color: 0x0b0c0e, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 },
        case: { color: 0x1c1d20, roughness: 0.58, bump: 0.14 },
        lid: { color: 0x1e2024, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.06 },
        inner: 0x0a0b0d, tip: 0x17181b,
      },
      lavender: {
        label: "Lavender Purple",
        body: { color: 0xcbbfe6, roughness: 0.6, bump: 0.08 },
        alt: { color: 0x15151a, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 },
        case: { color: 0xd5cbec, roughness: 0.56, bump: 0.1 },
        lid: { color: 0xc9bdea, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.05, opacity: 0.58 },
        inner: 0x8e82b6, tip: 0xcec3ea, transLid: true,
      },
      green: {
        label: "Moss Green",
        body: { color: 0x9db8a0, roughness: 0.6, bump: 0.08 },
        alt: { color: 0x15171a, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 },
        case: { color: 0xa5bfa8, roughness: 0.56, bump: 0.1 },
        lid: { color: 0xa0bca4, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.05, opacity: 0.58 },
        inner: 0x5f7a63, tip: 0xa6c0a8, transLid: true,
      },
    },
    shape: {
      head: { c: [0.0, 0.05, 0.0], r: [0.15, 0.16, 0.17] },
      low: { c: [0.01, -0.06, 0.0], r: [0.085, 0.17, 0.11] },
      stem: { cx: 0.02, top: 0.02, bottom: -0.56, hxT: 0.05, hxB: 0.042, hzT: 0.108, hzB: 0.092, rr: 0.04, lean: 0, sweep: 0 },
      noz: { a: [-0.1, 0.04, -0.03], b: [-0.17, 0.01, -0.105], r: 0.07 },
      faceD: 0.056, faceSoft: 0.025, blendLow: 0.06, blendStem: 0.05,
      pill: { u0: 0.22, u1: 0.4, r: 0.028, depth: 0.005 },
      vent: { from: [0, 0.05, 0], n: [0.45, 0.8, 0.4], t: [0, 0.5, -0.85], len: 0.032 },
      tip: { r0: 0.068, dome: 0.1, len: 0.11, oval: 1.1 },
      pads: -0.32,
      box: { min: [-0.3, -0.62, -0.26], max: [0.2, 0.3, 0.26] },
      // The glossy dark stripe down the outer face of the stem.
      classify: (SH, x, y, z, nx) => (nx > 0.75 && y < -0.08 && Math.abs(z) < 0.045 ? 1 : 0),
    },
    case: { hw: 0.615, hd: 0.485, r: 0.17, rr: 0.13, H: 0.6, LH: 0.22, dome: 0, belly: 0.0, notch: 0.09, led: "bar", ledDrop: 0.075, button: true, hinge: 0.4, transLid: true },
    caseY: -0.5,
    orient: { face: V3(0.05, 0.83, 0.55), up: V3(0, 0.55, -0.83), yaw: 0, show: 0.2, dz: 0 },
    view: 6.4, shield: [0.34, 0.5, 0.34], ring: 0.64,
  },

  "realme-t-series": {
    id: "realme-t-series", cachePrefix: "realme-t-series",
    finishes: {
      black: {
        label: "Black",
        body: { color: 0x17181b, roughness: 0.5, clearcoat: 0.25, bump: 0.06 },
        alt: { color: 0x9a9da3, roughness: 0.28, metalness: 0.9 },
        case: { color: 0x1d1e21, roughness: 0.64, bump: 0.16 },
        lid: { color: 0x1b1c1f, roughness: 0.5, clearcoat: 0.2 },
        inner: 0x2a2b2f, tip: 0x17181b,
      },
      yellow: {
        label: "Black and Yellow",
        body: { color: 0x17181b, roughness: 0.5, clearcoat: 0.25, bump: 0.06 },
        alt: { color: 0x9a9da3, roughness: 0.28, metalness: 0.9 },
        case: { color: 0x1d1e21, roughness: 0.64, bump: 0.16 },
        lid: { color: 0x1b1c1f, roughness: 0.5, clearcoat: 0.2 },
        inner: 0xe0a31a, tip: 0x17181b,
      },
      purple: {
        label: "Violet",
        body: { color: 0xc9bff0, roughness: 0.46, clearcoat: 0.3, bump: 0.05 },
        alt: { color: 0xb4b6bd, roughness: 0.28, metalness: 0.9 },
        case: { color: 0xc8bdef, roughness: 0.4, clearcoat: 0.35 },
        lid: { color: 0xc8bdef, roughness: 0.4, clearcoat: 0.35 },
        inner: 0x5b4db0, tip: 0xcec5f2,
      },
      white: {
        label: "White",
        body: { color: 0xe8e8e6, roughness: 0.46, clearcoat: 0.3, bump: 0.05 },
        alt: { color: 0xc2c4ca, roughness: 0.28, metalness: 0.9 },
        case: { color: 0xe4e4e2, roughness: 0.42, clearcoat: 0.3 },
        lid: { color: 0xe8e8e6, roughness: 0.42, clearcoat: 0.3 },
        inner: 0xa9abb0, tip: 0xe6e6e4,
      },
    },
    shape: {
      head: { c: [0.0, 0.07, 0.0], r: [0.165, 0.178, 0.18] },
      stem: { cx: 0.025, top: 0.02, bottom: -0.3, hxT: 0.054, hxB: 0.046, hzT: 0.066, hzB: 0.056, rr: 0.042, lean: 0.12, sweep: 0 },
      noz: { a: [-0.1, 0.055, 0.03], b: [-0.18, 0.025, 0.1], r: 0.074 },
      faceD: 0.058, faceSoft: 0.03, blendStem: 0.06,
      pill: { u0: 0.07, u1: 0.19, r: 0.03, depth: 0.006 },
      vent: { from: [0, 0.07, 0], n: [0.4, 0.82, -0.4], t: [0, 0.5, 0.85], len: 0.03 },
      tip: { r0: 0.07, dome: 0.105, len: 0.115, oval: 1.1 },
      pads: -0.2,
      box: { min: [-0.32, -0.36, -0.28], max: [0.2, 0.32, 0.28] },
      // The foot of the stub carries the bright charging contacts.
      classify: (SH, x, y, z, nx, ny) => (y < -0.17 && ny < -0.3 ? 1 : 0),
    },
    case: { hw: 0.635, hd: 0.34, r: 0.33, rr: 0.25, H: 0.76, LH: 0.27, dome: 0.04, belly: 0.03, notch: 0.11, led: "dot", ledDrop: 0.09, hinge: 0.34 },
    caseY: -0.5,
    orient: { face: V3(0.1, 0.1, -1), up: V3(0, 1, 0.2), yaw: 0, show: 0.16, dz: 0 },
    view: 6.2, shield: [0.36, 0.44, 0.34], ring: 0.64,
  },

  "oneplus-buds4": {
    id: "oneplus-buds4", cachePrefix: "oneplus-buds4",
    finishes: {
      gray: {
        label: "Storm Gray",
        body: { color: 0x44474c, roughness: 0.42, metalness: 0.55, bump: 0.05, env: 1.2 },
        alt: { color: 0x1a1b1e, roughness: 0.18, clearcoat: 0.9, clearcoatRoughness: 0.08 },
        case: { color: 0x474a4f, roughness: 0.46, metalness: 0.5, bump: 0.12, env: 1.1 },
        lid: { color: 0x3a3d42, roughness: 0.3, metalness: 0.6, clearcoat: 0.3, clearcoatRoughness: 0.25 },
        inner: 0x0b0c0e, tip: 0x1a1b1e,
      },
      green: {
        label: "Zen Green",
        body: { color: 0x66806b, roughness: 0.42, metalness: 0.45, bump: 0.05, env: 1.2 },
        alt: { color: 0x1a1b1e, roughness: 0.18, clearcoat: 0.9, clearcoatRoughness: 0.08 },
        case: { color: 0x6c866f, roughness: 0.46, metalness: 0.4, bump: 0.12, env: 1.1 },
        lid: { color: 0x5d7561, roughness: 0.3, metalness: 0.5, clearcoat: 0.3, clearcoatRoughness: 0.25 },
        inner: 0x0d100e, tip: 0x1c201d,
      },
    },
    shape: {
      head: { c: [0.0, 0.06, 0.0], r: [0.15, 0.162, 0.165] },
      stem: { cx: 0.02, top: 0.02, bottom: -0.36, hxT: 0.058, hxB: 0.052, hzT: 0.072, hzB: 0.064, rr: 0.048, lean: 0.08, sweep: 0 },
      noz: { a: [-0.095, 0.045, 0.03], b: [-0.17, 0.015, 0.1], r: 0.072 },
      faceD: 0.062, faceSoft: 0.03, blendStem: 0.06,
      pill: { u0: 0.1, u1: 0.25, r: 0.03, depth: 0.006 },
      vent: { from: [0, 0.06, 0], n: [0.4, 0.82, -0.4], t: [0, 0.5, 0.85], len: 0.03 },
      tip: { r0: 0.068, dome: 0.102, len: 0.11, oval: 1.1 },
      pads: -0.24,
      box: { min: [-0.3, -0.42, -0.26], max: [0.2, 0.3, 0.26] },
      // The head's outer cap and the mirror-glossy upper stem are a darker, glassier finish.
      classify: (SH, x, y, z, nx) => (nx > 0.8 && y > 0.1 ? 1 : 0),
    },
    case: { hw: 0.58, hd: 0.46, r: 0.44, rr: 0.3, H: 0.68, LH: 0.2, dome: 0.05, belly: 0.1, taper: 0.38, led: "dot", ledDrop: 0.08, hinge: 0.3, clear: 0.016, guard: 0.1 },
    caseY: -0.5,
    orient: { face: V3(0.1, 0.1, -1), up: V3(0, 1, 0.3), yaw: 0, show: 0.22, dz: 0, margin: 0.2, gap: 0.0 },
    view: 6.2, shield: [0.34, 0.42, 0.34], ring: 0.62,
  },
};

export const FINISHES_REALME = {
  ...Object.fromEntries(Object.entries(CFG).map(([k, v]) => [k, v.finishes])),
  "realme-neckband": {
    black: { label: "Midnight Black" },
    silver: { label: "Dawn Silver" },
    purple: { label: "Twilight Purple" },
  },
};

/* ------------------------------------------------------------------ the neckband */

const NB = {
  black: { band: { color: 0x151618, roughness: 0.62, bump: 0.1 }, pod: { color: 0x1a1b1e, roughness: 0.5, bump: 0.06, clearcoat: 0.15 }, key: { color: 0x25262a, roughness: 0.5 }, bud: { color: 0x1a1b1e, roughness: 0.4, metalness: 0.5 }, accent: 0xe8913a, tip: 0x17181b },
  silver: { band: { color: 0xb5b6b9, roughness: 0.6, bump: 0.1 }, pod: { color: 0xc3c4c7, roughness: 0.5, bump: 0.06, clearcoat: 0.15 }, key: { color: 0xa9aaae, roughness: 0.5 }, bud: { color: 0xa7a8ac, roughness: 0.38, metalness: 0.55 }, accent: 0xe8913a, tip: 0xc7c8cb },
  purple: { band: { color: 0x6f5aa8, roughness: 0.6, bump: 0.1 }, pod: { color: 0x7a65b4, roughness: 0.5, bump: 0.06, clearcoat: 0.15 }, key: { color: 0x65519b, roughness: 0.5 }, bud: { color: 0x5d4a93, roughness: 0.38, metalness: 0.5 }, accent: 0xf0b45a, tip: 0x6a56a2 },
};

/** The shared silicone ear tip (pointing -X). */
function barrelTip(M, reg) {
  const g = new THREE.Group();
  const prof = [];
  for (let i = 0; i <= 28; i++) {
    const t = i / 28;
    const r = t < 0.5 ? 0.04 + (0.088 - 0.04) * Math.sin((t / 0.5) * Math.PI * 0.5) : 0.04 + (0.088 - 0.04) * Math.sqrt(Math.max(0, 1 - ((t - 0.5) / 0.5) ** 2)) * 0.9 + 0.0;
    prof.push(new THREE.Vector2(r, t * 0.12));
  }
  const tip = reg(new THREE.Mesh(new THREE.LatheGeometry(prof, 40).rotateZ(Math.PI / 2), M.silicone), "tips");
  tip.position.x = -0.04;
  g.add(tip);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(0.028, 24).rotateY(-Math.PI / 2), M.mesh);
  hole.position.x = -0.158;
  g.add(hole);
  return g;
}

/** A barrel earbud lying along X: nozzle and tip toward -X, the magnetic back cap (and cable) toward +X. */
function neckBud(side, M, reg, ac) {
  const g = new THREE.Group();
  const prof = [];
  // Body: a smooth pill, a collar and a short nozzle shoulder.
  const pts = [[0, 0.17], [0.06, 0.168], [0.09, 0.162], [0.1, 0.15], [0.105, 0.11], [0.09, 0.06], [0.078, 0.0], [0.07, -0.05], [0.058, -0.1], [0.05, -0.12], [0.0, -0.12]];
  for (const [r, x] of pts) prof.push(new THREE.Vector2(r, x));
  const body = reg(new THREE.Mesh(new THREE.LatheGeometry(prof.map((p) => new THREE.Vector2(p.x, p.y)), 56).rotateZ(-Math.PI / 2), M.body), "touch");
  g.add(body);
  // A satin outer band (a narrow ring) and the bright accent ring near the nozzle.
  const ring = reg(new THREE.Mesh(new THREE.TorusGeometry(0.0905, 0.007, 10, 56).rotateY(Math.PI / 2), M.alt), "touch");
  ring.position.x = 0.0;
  g.add(ring);
  // The magnetic back cap: a bright metal disc.
  const cap = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.014, 48).rotateZ(Math.PI / 2), M.alt), "touch");
  cap.position.x = 0.172;
  g.add(cap);
  // Cable strain relief.
  const relief = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.026, 0.07, 18).rotateZ(Math.PI / 2), M.dark);
  relief.position.x = 0.215;
  g.add(relief);
  const tipGroup = barrelTip(M, reg);
  tipGroup.position.x = -0.115;
  g.add(tipGroup);
  // Touch overlay on the cap face (the pad that rests against the other bud's magnet).
  const touch = new THREE.Mesh(ovalDisc(0.06, 0.06, 2.2, () => 0, { rings: 10, seg: 48 }), touchPanelMaterial([8, 8]));
  touch.rotation.y = Math.PI / 2;
  touch.userData.part = "touch";
  touch.userData.side = side === "R" ? 1 : 0;
  touch.renderOrder = 2;
  touch.position.x = 0.1;
  const micMat = M.dark.clone();
  micMat.emissive = new THREE.Color(0);
  const mic = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.006, 16), micMat), "mics");
  mic.position.set(0.04, 0.104, 0);
  g.add(touch, mic);
  const drv = driverGroup(M, reg);
  drv.position.set(-0.02, 0, 0);
  g.add(drv);
  return { group: g, head: body, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMats: [micMat], micPos: mic.position.clone(), tipBase: tipGroup.position.x, drvBase: drv.position.x };
}

function createNeckband(finish) {
  const F = NB[finish] || NB.black;
  const M = stemMaterials({ body: F.bud, alt: { color: 0x55575d, roughness: 0.32, metalness: 0.85 }, case: F.pod, tip: F.tip, inner: 0x0a0b0d });
  const partMats = {};
  const root = new THREE.Group();
  root.name = "realme-neckband";
  const reg = (mesh, part) => {
    mesh.userData.part = part;
    mesh.castShadow = true;
    mesh.material = Array.isArray(mesh.material) ? mesh.material.map((m) => m.clone()) : mesh.material.clone();
    for (const m of [mesh.material].flat()) (partMats[part] ||= new Set()).add(m);
    return mesh;
  };
  // The whole neckband is built flat (a U in the XZ plane, open toward +Z) and then stood up toward the camera.
  const lay = new THREE.Group();
  lay.rotation.x = -1.3;
  root.add(lay);
  const band = new THREE.CatmullRomCurve3([
    V3(-0.98, 0, 0.78), V3(-1.08, 0, 0.3), V3(-0.9, 0, -0.35), V3(-0.42, 0, -0.78), V3(0.0, 0, -0.86), V3(0.42, 0, -0.78), V3(0.9, 0, -0.35), V3(1.08, 0, 0.3), V3(0.98, 0, 0.78),
  ], false, "centripetal", 0.5);
  const bandMat = mat(F.band);
  lay.add(reg(new THREE.Mesh(new THREE.TubeGeometry(band, 160, 0.062, 18, false), bandMat), "case"));
  // Two pods sit on the lower front of the band: a long control pod (three keys) on the right, a short battery pod on the left.
  const podMat = mat(F.pod), keyMat = mat(F.key);
  const pod = (t, len, hz) => {
    const p = band.getPointAt(t), d = band.getTangentAt(t);
    const m = reg(new THREE.Mesh(new THREE.CapsuleGeometry(0.1, len, 12, 28).rotateZ(Math.PI / 2), podMat), "case");
    m.scale.set(1, 0.82, 1);
    m.position.copy(p);
    m.quaternion.setFromUnitVectors(V3(1, 0, 0), d);
    // The capsule is rotated about its own axis so its flatter side faces up.
    lay.add(m);
    return { m, p, d };
  };
  const rightPod = pod(0.86, 0.62), leftPod = pod(0.14, 0.36);
  // Keys on the control pod: a power key and a +, a centre key, and a - key, on its top face.
  for (const [u, w] of [[-0.22, 0.05], [0.04, 0.12], [0.2, 0.05], [0.36, 0.05]]) {
    const k = reg(new THREE.Mesh(new THREE.CapsuleGeometry(0.018, w * 1.0, 6, 14).rotateZ(Math.PI / 2), keyMat), "controls");
    k.position.set(u, 0.082, 0);
    rightPod.m.add(k);
  }
  // A status light on the control pod.
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.012, 12, 8), new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false }));
  led.position.set(-0.36, 0.08, 0);
  led.userData.part = "case";
  rightPod.m.add(led);
  const leds = [led];

  // The two earbuds and the cables to them.
  const sides = {};
  const endR = band.getPointAt(1), endL = band.getPointAt(0);
  const dir = (s) => (s === "R" ? 1 : -1);
  const hang = { R: V3(0.7, 0, 1.95), L: V3(-0.7, 0, 1.95) };
  const clip = { R: V3(0.12, 0, 1.25), L: V3(-0.12, 0, 1.25) };
  for (const side of ["L", "R"]) {
    const sideGroup = new THREE.Group();
    const mount = new THREE.Group();
    const bud = neckBud(side, M, reg, F.accent);
    bud.group.scale.x = dir(side);
    mount.scale.setScalar(1.35);
    mount.add(bud.group);
    sideGroup.add(mount);
    lay.add(sideGroup);
    sides[side] = { ...bud, sideGroup, mount };
  }
  const cableMat = mat({ color: F.band.color, roughness: 0.55 });
  const cables = {};
  for (const side of ["L", "R"]) {
    cables[side] = reg(new THREE.Mesh(new THREE.BufferGeometry(), cableMat), "case");
    lay.add(cables[side]);
  }
  const Y = V3(0, 1, 0);
  let lastLe = -9, lastE = -9;
  // le 1: hanging apart in front of the pods; le 0: clipped back to back. Exploded: further apart and forward.
  const place = (le, e) => {
    if (Math.abs(le - lastLe) < 1e-3 && Math.abs(e - lastE) < 1e-3) return;
    lastLe = le; lastE = e;
    for (const side of ["L", "R"]) {
      const d = dir(side), sd = sides[side];
      const a = hang[side].clone().lerp(clip[side], 1 - le);
      a.x += d * 0.5 * e;
      a.z += 0.35 * e;
      const th = side === "R" ? lerp(Math.PI, Math.PI * 0.5, le) : lerp(Math.PI, Math.PI * 1.5, le);
      sd.sideGroup.position.copy(a);
      sd.sideGroup.rotation.set(0, th, 0);
      // A cable from the pod's free end to the back of the bud, bowing outward when the buds hang.
      const from = (side === "R" ? endR : endL).clone();
      const back = V3(0.32 * d, 0, 0).applyAxisAngle(Y, th).add(a);
      const m1 = from.clone().lerp(back, 0.35); m1.x += d * (0.07 + 0.2 * le);
      const m2 = from.clone().lerp(back, 0.72); m2.x += d * (0.04 + 0.1 * le);
      const cv = new THREE.CatmullRomCurve3([from, m1, m2, back], false, "centripetal");
      cables[side].geometry.dispose();
      cables[side].geometry = new THREE.TubeGeometry(cv, 48, 0.017, 8, false);
    }
  };
  place(0, 0);
  root.position.y = -0.12;
  root.scale.setScalar(0.78);
  return finishScene({ view: 7.6, shield: [0.4, 0.4, 0.4], ring: 0.62, finishes: FINISHES_REALME["realme-neckband"] }, finish, {
    root, sides, partMats, caseGroup: rightPod.m, lidPivot: new THREE.Group(), leds, HB: 0.1, D: 0.3, P: { T: V3(0, 0, 0) },
    lidStart: 0,
    onLid: (le, e) => place(le, e),
    explodePose: () => {},
  });
}

/** realme and OnePlus earbuds. `variant` is the scene id: "realme-air" | "realme-t-series" | "oneplus-buds4" | "realme-neckband". */
export function createRealmeBuds(variant = "realme-air", finish) {
  if (variant === "realme-neckband") return createNeckband(finish || "black");
  const cfg = CFG[variant] || CFG["realme-air"];
  return createStemBuds(cfg, finish);
}
