// Procedural Bose over-ear headphones (no logos or text), built from product photos, reviews and spec sheets:
//   "bose-qc35"  QuietComfort 35 II: tall oval cups held in a fork yoke (an arch of plastic over the top of each
//                cup that pivots on two caps at its front and rear), a soft, thick padded band on slim telescoping
//                arms, plump protein-leather pads. Volume +/-, a multifunction key and the power slider on the
//                right cup; the Action key on the left.
//   "bose-nc700" Noise Cancelling Headphones 700: a one-piece slim stainless-steel band that runs down into the
//                cups with no visible hinge: the steel strip slides along the outer face of each cup (the slider),
//                slim chamfered oval cups with a shimmer finish, a touch-sensitive right cup with three keys.
// Both: a band that is ONE smooth arc, widest a little above the hinges and curving inward into the cups.
// Default finish: black. Same returned API as createHeadphones() in headphones.js.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { oval, padSeams, sweep } from "./headphones.js";
import { grainTexture, leatherTexture, fabricTexture } from "./textures.js";

/* ------------------------------------------------------------------ finishes */

// Colours per finish and role. The first finish of each variant is the default (black).
const FINISHES = {
  "bose-qc35": {
    black: { label: "Black", wall: 0x1b1c1e, face: 0x232427, band: 0x1c1d1f, bandPad: 0x131314, pad: 0x121214, arm: 0x202124, accent: 0x6b6e75, button: 0x25262a },
    silver: { label: "Silver", wall: 0xb4b6ba, face: 0xc0c2c6, band: 0xb0b2b6, bandPad: 0x6c6d70, pad: 0x4a4b4e, arm: 0xaaacb0, accent: 0xd6d8dc, button: 0xa3a5a9 },
    rose: { label: "Rose Gold", wall: 0xd3b5aa, face: 0xdcc0b6, band: 0xcfb0a5, bandPad: 0x6e5a55, pad: 0x4f423f, arm: 0xcaa99d, accent: 0xe6cbc0, button: 0xc2a094 },
    blue: { label: "Midnight Blue", wall: 0x1f2a3f, face: 0x283550, band: 0x1d2739, bandPad: 0x131a28, pad: 0x121722, arm: 0x222d43, accent: 0x7a869d, button: 0x253149 },
  },
  "bose-nc700": {
    black: { label: "Triple Black", wall: 0x161618, face: 0x1d1e21, band: 0x1a1a1c, bandPad: 0x101011, pad: 0x101012, arm: 0x1a1a1c, accent: 0x2a2b2e, button: 0x1d1e21 },
    silver: { label: "Luxe Silver", wall: 0xb9bbbf, face: 0xc3c5c9, band: 0xc0c2c6, bandPad: 0x6a6b6f, pad: 0x45464a, arm: 0xc0c2c6, accent: 0xd3d5d9, button: 0xaeb0b4 },
    soapstone: { label: "Soapstone", wall: 0xe0ddd6, face: 0xe8e5de, band: 0xd0ced0, bandPad: 0x8a8a8c, pad: 0xcfccc6, arm: 0xcfd0d2, accent: 0xe6e3dc, button: 0xd2cfc8 },
  },
};

/* ------------------------------------------------------------------ variants */

const VARIANTS = {
  // One unit is about 100 mm: a QC35 II cup is 80 x 62 mm, the whole headset about 180 x 180 mm.
  "bose-qc35": {
    style: "fork",
    cup: { a: 0.25, b: 0.34, n: 2.1, egg: 0.03, depth: 0.17, bevel: 0.08, bevelSize: 0.06, bevelSeg: 14, taper: 0.07, faceFrac: 0.8, dome: 0.012, padD: 0.22, padW: 0.13 },
    // The band is one elliptical arc, widest at the horizontal (phi = 0) and carried on down to phiE where the yoke meets the cup.
    rig: { RX: 0.74, RY: 0.88, CY: 0.30, phi: 0.05, phiE: 0.17 },
    band: { crown: 0.32, arm: 0.1, thick: 0.09, armThick: 0.05, cush: 0.11, taper: 1.0 },
  },
  "bose-nc700": {
    style: "steel",
    cup: { a: 0.28, b: 0.335, n: 2.3, egg: 0.0, depth: 0.09, bevel: 0.07, bevelSize: 0.06, bevelSeg: 6, taper: 0.1, faceFrac: 0.9, dome: 0.012, padD: 0.2, padW: 0.12 },
    rig: { RX: 0.87, RY: 0.88, CY: 0.30, phi: 0.05, phiE: 0.17 },
    band: { crown: 0.23, arm: 0.14, thick: 0.065, armThick: 0.065, cush: 0.06, taper: 1.2 },
  },
};

/* ------------------------------------------------------------------ helpers */

function cnv(w, h) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  return [c, c.getContext("2d")];
}
const role = (m, r) => { m.userData.role = r; return m; };
const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const Vv = (x, y, z) => new THREE.Vector3(x, y, z);
const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/** Faint horizontal brushing for the steel band. */
function brushedTexture() {
  const [c, g] = cnv(64, 256);
  g.fillStyle = "#808080"; g.fillRect(0, 0, 64, 256);
  for (let i = 0; i < 700; i++) {
    const x = Math.random() * 64, v = 90 + Math.random() * 90;
    g.strokeStyle = `rgb(${v},${v},${v})`; g.globalAlpha = 0.35; g.lineWidth = 1;
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (Math.random() - 0.5) * 2, 256); g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.NoColorSpace;
  return t;
}
/** The size marks on the QC35's sliding arm (fine ribs across it). */
function ribTexture(count) {
  const [c, g] = cnv(32, 8);
  const grd = g.createLinearGradient(0, 0, 32, 0);
  grd.addColorStop(0, "#303030"); grd.addColorStop(0.5, "#f0f0f0"); grd.addColorStop(1, "#303030");
  g.fillStyle = grd; g.fillRect(0, 0, 32, 8);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(count, 1);
  t.colorSpace = THREE.NoColorSpace;
  return t;
}

/** Cup outline: a superellipse, a touch wider in its lower half. */
function makeOutline({ a, b, n, egg }) {
  return (t, ka = 1, kb = ka) => {
    const p = oval(a * ka, b * kb, n, t);
    p.x *= 1 - egg * (p.y / (b * kb));
    return p;
  };
}
function shapeOf(fn, ka, kb, seg = 120) {
  const pts = [];
  for (let i = 0; i < seg; i++) pts.push(fn((i / seg) * Math.PI * 2, ka, kb));
  return new THREE.Shape(pts);
}
function loopOf(fn, ka, kb) {
  const pts = [];
  for (let i = 0; i < 200; i++) { const p = fn((i / 200) * Math.PI * 2, ka, kb); pts.push(new THREE.Vector3(p.x, p.y, 0)); }
  const c = new THREE.CatmullRomCurve3(pts, true, "centripetal");
  return { getPoint: (s) => c.getPoint(s % 1), getTangent: (s) => c.getTangent(s % 1) };
}
function discOf(fn, sa, sb, zFn, { rings = 14, seg = 120 } = {}) {
  const pos = [], uv = [], idx = [];
  pos.push(0, 0, zFn(0)); uv.push(0.5, 0.5);
  for (let r = 1; r <= rings; r++) {
    const k = r / rings;
    for (let i = 0; i < seg; i++) {
      const p = fn((i / seg) * Math.PI * 2, sa * k, sb * k);
      pos.push(p.x, p.y, zFn(k));
      uv.push(0.5 + p.x / (sa * 2), 0.5 + p.y / (sb * 2));
    }
  }
  for (let i = 0; i < seg; i++) idx.push(0, 1 + i, 1 + ((i + 1) % seg));
  for (let r = 1; r < rings; r++) {
    const o0 = 1 + (r - 1) * seg, o1 = 1 + r * seg;
    for (let i = 0; i < seg; i++) {
      const j = (i + 1) % seg;
      idx.push(o0 + i, o1 + i, o1 + j, o0 + i, o1 + j, o0 + j);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** A rounded-section tube along a 3D curve: width along S, thickness along U (U = across the path's bend plane). */
function ribbon(curve, { steps = 80, around = 20, width, thick, n = 3.2, ref = Vv(1, 0, 0) }) {
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const P = curve.getPointAt(u), T = curve.getTangentAt(u).normalize();
    const S = new THREE.Vector3().crossVectors(T, ref).normalize();
    const U = new THREE.Vector3().crossVectors(S, T).normalize();
    const w = width(u) / 2, h = thick(u) / 2;
    for (let j = 0; j < around; j++) {
      const q = oval(h, w, n, (j / around) * Math.PI * 2);
      const v = P.clone().addScaledVector(U, q.x).addScaledVector(S, q.y);
      pos.push(v.x, v.y, v.z);
      uv.push(u * 4, j / around);
    }
  }
  for (let i = 0; i < steps; i++) for (let j = 0; j < around; j++) {
    const a = i * around + j, b = i * around + ((j + 1) % around), c = (i + 1) * around + j, d = (i + 1) * around + ((j + 1) % around);
    idx.push(a, c, b, b, c, d);
  }
  for (const [i, flip] of [[0, true], [steps, false]]) {
    const c = pos.length / 3;
    const P = curve.getPointAt(i / steps);
    pos.push(P.x, P.y, P.z); uv.push(0.5, 0.5);
    for (let j = 0; j < around; j++) {
      const a = i * around + j, b = i * around + ((j + 1) % around);
      if (flip) idx.push(c, a, b); else idx.push(c, b, a);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/* ------------------------------------------------------------------ materials */

function makeMaterials(V) {
  const steel = V.style === "steel";
  const GRAIN = grainTexture(256);
  const LEATHER = leatherTexture(256);
  const BRUSH = brushedTexture();
  const RIBS = ribTexture(30);
  const tile = (x, y) => { const t = LEATHER.clone(); t.repeat.set(x, y); t.needsUpdate = true; return t; };
  const LPAD = tile(6, 5);
  const M = {
    // Cup wall: soft-touch plastic (QC35) or a satin, faintly sparkling finish (700).
    wall: new THREE.MeshPhysicalMaterial({ color: 0x1b1c1e, roughness: steel ? 0.42 : 0.68, metalness: steel ? 0.35 : 0, bumpMap: GRAIN, bumpScale: steel ? 0.12 : 0.22, clearcoat: steel ? 0.3 : 0.06, clearcoatRoughness: 0.45, sheen: steel ? 0 : 0.2, sheenColor: new THREE.Color(0x6a6e78), sheenRoughness: 0.7 }),
    face: new THREE.MeshPhysicalMaterial({ color: 0x232427, roughness: steel ? 0.4 : 0.6, metalness: steel ? 0.35 : 0, bumpMap: GRAIN, bumpScale: steel ? 0.1 : 0.18, clearcoat: steel ? 0.35 : 0.1, clearcoatRoughness: 0.4 }),
    faceRing: new THREE.MeshPhysicalMaterial({ color: 0x6b6e75, roughness: 0.26, metalness: 1, clearcoat: 0.3, clearcoatRoughness: 0.2 }),
    seam: new THREE.MeshPhysicalMaterial({ color: 0x080809, roughness: 0.5 }),
    pad: new THREE.MeshPhysicalMaterial({ color: 0x121214, roughness: 0.78, bumpMap: LPAD, bumpScale: 0.5, sheen: 0.1, sheenColor: new THREE.Color(0x3a3d44), sheenRoughness: 0.9, clearcoat: 0, envMapIntensity: 0.4 }),
    band: new THREE.MeshPhysicalMaterial(steel
      ? { color: 0x1a1a1c, roughness: 0.34, metalness: 0.95, bumpMap: BRUSH, bumpScale: 0.1, clearcoat: 0.25, clearcoatRoughness: 0.3 }
      : { color: 0x1c1d1f, roughness: 0.55, bumpMap: GRAIN, bumpScale: 0.22, clearcoat: 0.12, clearcoatRoughness: 0.5, sheen: 0.2, sheenColor: new THREE.Color(0x5c606b), sheenRoughness: 0.6 }),
    // The soft underside of the band: alcantara-like (QC35) or a gel-foam strip (700).
    bandPad: new THREE.MeshPhysicalMaterial({ color: 0x131314, roughness: 0.92, bumpMap: LPAD, bumpScale: 0.35, sheen: 0.5, sheenColor: new THREE.Color(0x4a4d55), sheenRoughness: 0.8, envMapIntensity: 0.4 }),
    arm: new THREE.MeshPhysicalMaterial(steel
      ? { color: 0x1a1a1c, roughness: 0.34, metalness: 0.95, bumpMap: BRUSH, bumpScale: 0.1, clearcoat: 0.25, clearcoatRoughness: 0.3, side: THREE.DoubleSide }
      : { color: 0x202124, roughness: 0.46, metalness: 0.25, bumpMap: GRAIN, bumpScale: 0.1, clearcoat: 0.3, clearcoatRoughness: 0.35, side: THREE.DoubleSide }),
    rail: new THREE.MeshPhysicalMaterial({ color: 0x4a4c52, roughness: 0.32, metalness: 0.9, bumpMap: RIBS, bumpScale: 0.5 }),
    pin: new THREE.MeshPhysicalMaterial({ color: 0x8a8d93, roughness: 0.22, metalness: 1, clearcoat: 0.3 }),
    button: new THREE.MeshPhysicalMaterial({ color: 0x25262a, roughness: 0.45, metalness: 0.2, clearcoat: 0.3 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.9 }),
    driver: new THREE.MeshPhysicalMaterial({ color: 0x9aa0ab, roughness: 0.35, metalness: 0.6, clearcoat: 0.6, iridescence: 0.25 }),
    magnet: new THREE.MeshStandardMaterial({ color: 0x55585f, roughness: 0.3, metalness: 1 }),
    metal: new THREE.MeshPhysicalMaterial({ color: 0x34363b, roughness: 0.38, metalness: 0.8, clearcoat: 0.25 }),
  };
  return M;
}

/* ------------------------------------------------------------------ cup (built in the right-hand frame) */
// Local frame: the outer face looks along +z (the cup's depth), +x is the REAR of the cup, +y is up. The left cup is
// this same cup mirrored in x. Part groups (shell, seam, driver, cushion, fabric) slide apart in the exploded view.

function buildCup(side, V, M, partMats) {
  const C = V.cup;
  const steel = V.style === "steel";
  const fn = makeOutline(C);
  const EDGE_A = C.a + C.bevelSize, EDGE_B = C.b + C.bevelSize;
  const OUTER_Z = C.depth + 2 * C.bevel;
  const SHELL_Z = C.bevel;
  const taperAt = (z) => 1 - C.taper * Math.max(0, Math.min(1, z / OUTER_Z)) ** 1.6;
  const g = new THREE.Group();
  g.name = "cup" + side;
  const reg = (mesh, part) => {
    mesh.userData.part = part;
    mesh.castShadow = true;
    (partMats[part] ||= new Set()).add(mesh.material);
    return mesh;
  };

  // Cup wall: extruded outline, tapered toward the outer face.
  const shellGeo = new THREE.ExtrudeGeometry(shapeOf(fn, 1, 1), {
    depth: C.depth, bevelEnabled: true, bevelThickness: C.bevel, bevelSize: C.bevelSize, bevelSegments: C.bevelSeg, curveSegments: 24,
  });
  shellGeo.translate(0, 0, SHELL_Z);
  const p = shellGeo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const z = p.getZ(i), k = taperAt(z);
    p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, z);
  }
  // Smooth the wall (the extrusion is faceted along its outline) but keep the crisp edge of the face.
  const shellSmooth = toCreasedNormals(shellGeo, 0.75);
  const shell = reg(new THREE.Mesh(shellSmooth, role(M.wall.clone(), "wall")), "controls");
  const shellGroup = new THREE.Group();
  shellGroup.add(shell);
  g.add(shellGroup);

  // Face plate inside a fine ring (QC35: a metal ring round the plate; 700: a bare chamfered edge).
  const faceK = taperAt(OUTER_Z);
  const fk = faceK * C.faceFrac;
  const baseZ = OUTER_Z + 0.002;
  const disc = reg(new THREE.Mesh(discOf(fn, fk, fk, (k) => baseZ + 0.003 + C.dome * (1 - k * k), { rings: 14 }), role(M.face.clone(), "face")), "controls");
  shellGroup.add(disc);
  if (!steel) {
    const ringW = 0.022;
    const ringShape = shapeOf(fn, fk + ringW * 0.4, fk + ringW * 0.4);
    ringShape.holes.push(shapeOf(fn, fk - ringW * 0.6, fk - ringW * 0.6));
    const ring = reg(new THREE.Mesh(new THREE.ExtrudeGeometry(ringShape, { depth: 0.004, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.005, bevelSegments: 1, curveSegments: 40 }), role(M.faceRing.clone(), "ring")), "controls");
    ring.position.z = baseZ - 0.002;
    shellGroup.add(ring);
  }

  // A point and outward normal at outline angle t (t = 0 rear, pi/2 top), at depth zz on the wall.
  const wallAt = (t, zz, lift = 0) => {
    const k = taperAt(zz);
    const P = (tt) => fn(tt, (EDGE_A / C.a) * k, (EDGE_B / C.b) * k);
    const e = 1e-3;
    const q = P(t), a = P(t + e), b = P(t - e);
    const tan = a.clone().sub(b);
    const nrm = new THREE.Vector2(tan.y, -tan.x).normalize();
    return { pos: q.clone().addScaledVector(nrm, lift), nrm, tan: tan.normalize() };
  };
  const place = (mesh, t, zz, lift = 0.004) => {
    const w = wallAt(t, zz, lift);
    mesh.position.set(w.pos.x, w.pos.y, zz);
    mesh.rotation.z = Math.atan2(w.nrm.y, w.nrm.x);
    shellGroup.add(mesh);
    return mesh;
  };

  // Microphone openings: tiny dark holes.
  const micMat = new THREE.MeshStandardMaterial({ color: 0x020202, roughness: 1, emissive: new THREE.Color(0x000000) });
  const holeGeo = new THREE.CylinderGeometry(0.0085, 0.0085, 0.01, 14).rotateZ(Math.PI / 2);
  const mics = [];
  const micSpots = steel ? [[1.9, OUTER_Z * 0.5], [1.3, OUTER_Z * 0.5], [-1.55, OUTER_Z * 0.5]] : [[1.95, OUTER_Z * 0.5], [1.7, OUTER_Z * 0.5], [-1.6, OUTER_Z * 0.5]];
  for (const [t, zz] of micSpots) {
    const m = reg(new THREE.Mesh(holeGeo, micMat), "mics");
    place(m, t, zz, 0.0);
    mics.push(m);
  }
  // Face mic pinholes (the 700 has a pair beside the strip).
  if (steel) {
    for (const dx of [-0.07, 0.07]) {
      const m = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.006, 12).rotateX(Math.PI / 2), micMat), "mics");
      m.position.set(dx, -0.16, baseZ + 0.005);
      shellGroup.add(m);
      mics.push(m);
    }
  }

  // Controls on the rim.
  const rimZ = OUTER_Z * 0.5;
  const ctrl = {};
  let led = null;
  const pill = (w, h, d) => new RoundedBoxGeometry(w, h, d, 3, Math.min(w, h, d) * 0.45);
  const mkBtn = () => role(M.button.clone(), "button");
  if (side === "R") {
    if (steel) {
      // 700: three keys in a column on the rear rim; the whole outer face is touch-sensitive.
      ctrl.nc = place(reg(new THREE.Mesh(pill(0.02, 0.07, 0.045), mkBtn()), "controls"), -0.55, rimZ);
      ctrl.power = place(reg(new THREE.Mesh(pill(0.02, 0.07, 0.045), mkBtn()), "controls"), -0.35, rimZ);
      ctrl.voice = place(reg(new THREE.Mesh(pill(0.02, 0.07, 0.045), mkBtn()), "controls"), -0.15, rimZ);
      led = place(new THREE.Mesh(new THREE.SphereGeometry(0.0065, 14, 10), new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false })), -0.72, rimZ, 0.001);
    } else {
      // QC35: volume +, multifunction, volume - stacked on the rear edge; the power slider and the USB port below.
      ctrl.plus = place(reg(new THREE.Mesh(pill(0.02, 0.085, 0.05), mkBtn()), "controls"), 0.32, rimZ);
      ctrl.multi = place(reg(new THREE.Mesh(pill(0.016, 0.07, 0.04), mkBtn()), "controls"), 0.0, rimZ, 0.002);
      ctrl.minus = place(reg(new THREE.Mesh(pill(0.02, 0.085, 0.05), mkBtn()), "controls"), -0.32, rimZ);
      const slider = place(reg(new THREE.Mesh(pill(0.02, 0.09, 0.05), mkBtn()), "controls"), -0.74, rimZ, 0.003);
      ctrl.slider = slider;
      led = place(new THREE.Mesh(new THREE.SphereGeometry(0.0065, 14, 10), new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false })), -0.95, rimZ, 0.001);
      const usb = place(new THREE.Mesh(new RoundedBoxGeometry(0.012, 0.06, 0.022, 2, 0.006), M.dark), -1.45, rimZ, 0.0);
      usb.userData.part = "controls";
      ctrl.usb = usb;
    }
  } else {
    if (steel) {
      ctrl.nc = place(reg(new THREE.Mesh(pill(0.02, 0.07, 0.045), mkBtn()), "controls"), -0.4, rimZ);
      const usb = place(new THREE.Mesh(new RoundedBoxGeometry(0.012, 0.06, 0.022, 2, 0.006), M.dark), -1.45, rimZ, 0.0);
      usb.userData.part = "controls";
      ctrl.usb = usb;
    } else {
      // QC35 left: the Action key on the rear edge, the 3.5 mm jack on the lower rim.
      ctrl.action = place(reg(new THREE.Mesh(pill(0.02, 0.085, 0.05), mkBtn()), "controls"), 0.1, rimZ);
      const jack = place(new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.012, 16).rotateZ(Math.PI / 2), M.dark), -1.45, rimZ, 0.0);
      jack.userData.part = "controls";
      ctrl.jack = jack;
    }
  }

  // Trim seam between the cup wall and the pad holder.
  const seamShape = shapeOf(fn, (EDGE_A + 0.003) / C.a, (EDGE_B + 0.003) / C.b);
  seamShape.holes.push(shapeOf(fn, (C.a - 0.06) / C.a, (C.b - 0.06) / C.b));
  const seam = reg(new THREE.Mesh(new THREE.ExtrudeGeometry(seamShape, { depth: 0.014, bevelEnabled: false, curveSegments: 24 }), M.seam.clone()), "controls");
  seam.position.z = -0.006;
  const seamGroup = new THREE.Group();
  seamGroup.add(seam);
  g.add(seamGroup);

  // Driver unit (visible only in the exploded view).
  const driverGroup = new THREE.Group();
  const coneProfile = [];
  for (let i = 0; i <= 24; i++) {
    const r = 0.03 + (i / 24) * 0.2;
    coneProfile.push(new THREE.Vector2(r, -0.045 * Math.pow(1 - i / 24, 1.6) + 0.012 * Math.sin((i / 24) * Math.PI * 3) * (i / 24)));
  }
  const cone = reg(new THREE.Mesh(new THREE.LatheGeometry(coneProfile, 64).rotateX(Math.PI / 2), M.driver.clone()), "driver");
  const dome = reg(new THREE.Mesh(new THREE.SphereGeometry(0.035, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(-Math.PI / 2), M.metal.clone()), "driver");
  dome.position.z = -0.035;
  const rim = reg(new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.012, 12, 80), M.metal.clone()), "driver");
  const magnet = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 40).rotateX(Math.PI / 2), M.magnet.clone()), "driver");
  magnet.position.z = 0.03;
  driverGroup.add(cone, dome, rim, magnet);
  driverGroup.position.z = 0.06;
  driverGroup.rotation.y = Math.PI;
  g.add(driverGroup);

  // Ear pad: a thick, soft, rounded ring swept along the outline, flush with the cup's edge.
  const padK = (EDGE_A - C.padW / 2 + 0.006) / C.a, padKb = (EDGE_B - C.padW / 2 + 0.006) / C.b;
  const padGeo = sweep(loopOf(fn, padK, padKb), { steps: 240, around: 32, width: () => C.padD, thick: () => C.padW, n: 2.4 });
  const pad = reg(new THREE.Mesh(padGeo, role(M.pad.clone(), "pad")), "cushion");
  const pp = padGeo.attributes.position;
  for (let i = 0; i < pp.count; i++) { const z = pp.getZ(i); if (z < -C.padD * 0.25) pp.setZ(i, z - 0.014); }
  padGeo.computeVertexNormals();
  const cushionGroup = new THREE.Group();
  cushionGroup.add(pad); for (const m of padSeams(pad, 32)) cushionGroup.add(reg(m, "cushion"));
  cushionGroup.position.z = -C.padD / 2 - 0.004;
  g.add(cushionGroup);

  // Acoustic fabric over the driver, recessed inside the pad.
  const fabric = new THREE.Mesh(
    discOf(fn, (EDGE_A - C.padW + 0.01) / C.a, (EDGE_B - C.padW + 0.01) / C.b, () => 0, { rings: 4 }),
    new THREE.MeshStandardMaterial({ map: fabricTexture(side), roughness: 1, side: THREE.DoubleSide }),
  );
  fabric.rotation.y = Math.PI;
  fabric.userData.part = "cushion";
  const fabricGroup = new THREE.Group();
  fabricGroup.add(fabric);
  fabricGroup.position.z = -0.03;
  g.add(fabricGroup);

  return {
    group: g, shellGroup, seamGroup, driverGroup, cushionGroup, fabricGroup, led, mics, micMat, ctrl, fn, wallAt, taperAt, place,
    outerZ: OUTER_Z + C.dome, edgeB: EDGE_B, OUTER_Z, EDGE_A, baseZ,
    explode(e) {
      shellGroup.position.z = 0.36 * e;
      seamGroup.position.z = 0.18 * e;
      driverGroup.position.z = 0.06 + 0.04 * e;
      fabricGroup.position.z = -0.03 - 0.16 * e;
      cushionGroup.position.z = -C.padD / 2 - 0.004 - 0.32 * e;
    },
  };
}

/* ------------------------------------------------------------------ assembly */

export function createBoseHeadphones(variant = "bose-qc35", finish = "black") {
  if (!VARIANTS[variant]) variant = "bose-qc35";
  const V = VARIANTS[variant];
  const steel = V.style === "steel";
  const finishes = FINISHES[variant];
  const M = makeMaterials(V);
  const partMats = {};
  const root = new THREE.Group();
  root.name = "bose-headphones";
  const reg = (mesh, part) => {
    mesh.userData.part = part;
    mesh.castShadow = true;
    (partMats[part] ||= new Set()).add(mesh.material);
    return mesh;
  };
  const { RX, RY, CY, phi, phiE } = V.rig;

  /* ---------------- headband + arms: ONE tangent-continuous curve, widest at the horizontal, tucking in to the cups ---------------- */
  const span = Math.PI + 2 * phiE;
  const arcP = (s) => { const th = Math.PI + phiE - s * span; return new THREE.Vector3(RX * Math.cos(th), CY + RY * Math.sin(th), 0); };
  const arcT = (s) => { const th = Math.PI + phiE - s * span; return new THREE.Vector3(RX * Math.sin(th), -RY * Math.cos(th), 0).normalize(); };
  const sub = (s0, s1) => ({ getPoint: (s) => arcP(s0 + (s1 - s0) * s), getTangent: (s) => arcT(s0 + (s1 - s0) * s) });
  const B = V.band;
  const sA = (phiE - phi) / span; // where the padded band ends and the arm begins
  const dA = phiE - phi;
  // Width and thickness depend only on the angle from the nearest end, so both halves match and the cover meets each arm seamlessly.
  const grow = (g) => smooth(dA, dA + B.taper, Math.min(g, 1 - g) * span);
  const wAt = (g) => lerp(B.arm, B.crown, grow(g));
  const tAt = (g) => lerp(B.armThick, B.thick, grow(g));
  const piece = (s0, s1, steps) => sweep(sub(s0, s1), {
    steps, around: 40, n: steel ? 3.6 : 2.8,
    width: (l) => wAt(s0 + (s1 - s0) * l), thick: (l) => tAt(s0 + (s1 - s0) * l),
  });
  const band = reg(new THREE.Mesh(piece(sA, 1 - sA, 200), role(M.band.clone(), "band")), "headband");
  // The soft underside: a thick cushion over the crown (QC35) or a thin gel-foam strip (700).
  const cs0 = sA + (steel ? 0.06 : 0.04);
  const cushT = (l) => (steel ? 0.012 : 0.02) + B.cush * Math.pow(Math.sin(l * Math.PI), 0.55);
  const padGeoB = sweep(sub(cs0, 1 - cs0), {
    steps: 180, around: 32, n: 2.4,
    offset: (l) => { const g = cs0 + l * (1 - 2 * cs0); return -(tAt(g) / 2 + cushT(l) / 2 - 0.02); },
    width: (l) => wAt(cs0 + l * (1 - 2 * cs0)) * 0.85,
    thick: cushT,
  });
  const bandPad = reg(new THREE.Mesh(padGeoB, role(M.bandPad.clone(), "bandPad")), "headband");
  const headband = new THREE.Group();
  headband.name = "headband";
  const padGroup = new THREE.Group();
  padGroup.add(bandPad);
  headband.add(band, padGroup);
  root.add(headband);

  /* ---------------- per side: arm, yoke/strip, cup ---------------- */
  const tE = arcT(1); // direction of travel at the arm's end (right side): down and inward
  const tilt = Math.atan2(-tE.x, -tE.y); // the cup leans by exactly the arc's angle, so the line carries straight on into it
  const sides = {};
  const C = V.cup;
  for (const side of ["L", "R"]) {
    const dir = side === "R" ? 1 : -1;
    const sideGroup = new THREE.Group();
    root.add(sideGroup);
    const cup = buildCup(side, V, M, partMats);
    const wmid = cup.OUTER_Z * 0.52;
    const kz = cup.taperAt(wmid);
    const E = arcP(1); // the arm's free end (right-hand coordinates)
    const mx = (v) => new THREE.Vector3(v.x * dir, v.y, v.z);
    const topY = (C.b + C.bevelSize) * kz;
    // Where the arm meets the cup, in the cup's own coordinates: a hub over the top (QC35) or the middle of the outer face (700).
    const joint = steel ? Vv(0, topY - 0.02, cup.baseZ + B.armThick / 2) : Vv(0, topY + 0.04, wmid);
    const th = -tilt;
    const rot = (x, y) => [x * Math.cos(th) - y * Math.sin(th), x * Math.sin(th) + y * Math.cos(th)];
    const [jx, jy] = rot(joint.z, joint.y);
    const cupO = Vv(E.x - jx, E.y - jy, 0);

    const armMat = role(M.arm.clone(), "arm");
    const mount = new THREE.Group(); // slides along the arm's direction; holds the cup (and the fork or strip)
    const Apos = mx(E);
    mount.position.copy(Apos);
    sideGroup.add(mount);

    // The fixed arm: the same curve carried on from the band's end down to the cup.
    const arm = reg(new THREE.Mesh(dir > 0 ? piece(1 - sA, 1, 60) : piece(0, sA, 60), armMat), "headband");
    sideGroup.add(arm);

    // Cup group, tilted so its bottom tucks toward the head.
    const tiltGroup = new THREE.Group();
    tiltGroup.position.set(dir * cupO.x - Apos.x, cupO.y - Apos.y, 0);
    tiltGroup.rotation.z = -dir * tilt;
    const cupWrap = new THREE.Group();
    cupWrap.rotation.y = dir * Math.PI / 2;
    if (dir < 0) cupWrap.scale.x = -1;
    cupWrap.add(cup.group);
    tiltGroup.add(cupWrap);
    mount.add(tiltGroup);

    if (!steel) {
      // Yoke: the QC35's slim plastic strip arching over the top of the cup, hugging its rim and tapering into small round pivots.
      const off = 0.02;
      const kk = cup.taperAt(wmid);
      const pts = [];
      const n = 28;
      for (let i = 0; i <= n; i++) {
        const t = lerp(-0.2, Math.PI + 0.2, i / n);
        const q = cup.fn(t, ((cup.EDGE_A + off) / C.a) * kk, ((C.b + C.bevelSize + off) / C.b) * kk);
        pts.push(Vv(q.x, q.y, wmid));
      }
      const fork = new THREE.CatmullRomCurve3(pts, false, "centripetal");
      const taperF = (u) => 0.55 + 0.45 * Math.pow(Math.sin(u * Math.PI), 0.5);
      const forkGeo = ribbon(fork, { steps: 120, around: 20, width: (u) => 0.03 * taperF(u), thick: (u) => 0.07 * taperF(u), n: 2.6, ref: Vv(0, 0, 1) });
      const forkMesh = reg(new THREE.Mesh(forkGeo, role(M.arm.clone(), "arm")), "headband");
      cup.group.add(forkMesh);
      for (const q of [pts[0], pts[pts.length - 1]]) {
        const capM = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.02, 28).rotateZ(Math.PI / 2), role(M.pin.clone(), "pin")), "headband");
        capM.position.set(q.x + Math.sign(q.x) * 0.012, q.y, q.z);
        cup.group.add(capM);
      }
      // The small hub where the arm meets the strip.
      const hub = reg(new THREE.Mesh(new RoundedBoxGeometry(0.075, 0.06, 0.075, 4, 0.025), role(M.arm.clone(), "arm")), "headband");
      hub.position.copy(joint);
      cup.group.add(hub);
    } else {
      // 700: the steel band carries straight on down the middle of the cup's outer face. It is the arm's own section swept
      // along the straight tangent of the arc, so there is no corner; the cup leans by the same angle, so the bar lies flat on the face.
      const d = dir > 0 ? arcT(1).clone() : arcT(0).clone().negate();
      const L = 0.5, back = 0.06, l0 = 0.8;
      const line = { getPoint: (u) => Vv(0, 0, 0).addScaledVector(d, -back + u * (L + back)), getTangent: () => d.clone() };
      const stripGeo = sweep(line, {
        steps: 40, around: 40, n: 3.6,
        width: (u) => { const x = Math.max(0, (u - l0) / (1 - l0)); return B.arm * Math.sqrt(Math.max(0.02, 1 - x * x)); },
        thick: (u) => { const x = Math.max(0, (u - l0) / (1 - l0)); return B.armThick * (0.55 + 0.45 * Math.sqrt(Math.max(0, 1 - x * x))); },
      });
      const strip = reg(new THREE.Mesh(stripGeo, role(M.arm.clone(), "arm")), "headband");
      mount.add(strip);
    }

    // Noise-field frame: x along the cup axis, y up, z front/back.
    const shieldAnchor = new THREE.Object3D();
    shieldAnchor.rotation.y = -Math.PI / 2;
    shieldAnchor.position.set(0, 0, 0.1);
    cup.group.add(shieldAnchor);
    sides[side] = {
      ...cup, dir, sideGroup, mount, tiltGroup, stub: arm, knuckle: arm, slider: arm, yoke: mount, shieldAnchor, shieldSize: [0.36, 0.72, 0.6],
      armBase: new THREE.Vector3(tE.x * dir, tE.y, 0), apos: Apos.clone(),
    };
  }
  sides.L.led = sides.R.led;

  root.position.y = -0.2;

  /* ---------------- behaviour ---------------- */
  const tmpColor = new THREE.Color();
  const hl = {};
  let explode = 0, explodeTarget = 0;
  let swivel = 0, swivelTarget = 0;
  let extend = 0, extendTarget = 0;
  let ledMode = "off", ledColor = new THREE.Color(0x3a8cff);
  let micGlow = 0, micTarget = 0;
  let thump = 0;
  const topYBand = CY + RY;

  /* ---------------- finishes ---------------- */
  const finishOrder = Object.keys(finishes);
  let currentFinish = finishOrder[0];
  function setFinish(name) {
    const f = finishes[name] || finishes[finishOrder[0]];
    currentFinish = finishes[name] ? name : finishOrder[0];
    api.finish = currentFinish;
    const hex = { wall: f.wall, face: f.face, band: f.band, bandPad: f.bandPad, pad: f.pad, arm: f.arm, ring: f.accent, button: f.button, pin: f.accent };
    root.traverse((o) => {
      const r = o.isMesh && o.material && o.material.userData && o.material.userData.role;
      if (r && hex[r] != null) o.material.color.setHex(hex[r]);
    });
  }

  const api = {
    root,
    sides,
    parts: partMats,
    touchPanel: null,
    touchPanels: [],
    gestureMode: "swipe",
    pickables: [],
    accent: new THREE.Color(0x5aa9ff),
    hover: null,
    baseY: -0.2,
    anchors: {
      touch: () => sides.R.shellGroup.localToWorld(Vv(0, 0.1, sides.R.outerZ)),
      controls: () => {
        const w = sides.R.wallAt(-0.2, sides.R.OUTER_Z * 0.5, 0.03);
        return sides.R.shellGroup.localToWorld(Vv(w.pos.x, w.pos.y, sides.R.OUTER_Z * 0.5));
      },
      mics: () => sides.L.shellGroup.localToWorld(Vv(0.0, sides.L.edgeB * 0.82, sides.L.OUTER_Z * 0.5)),
      cushion: () => sides.L.cushionGroup.localToWorld(Vv(0, sides.L.edgeB - 0.05, -0.05)),
      headband: () => Vv(0, topYBand + 0.05, 0).applyMatrix4(root.matrixWorld),
      driver: () => sides.R.driverGroup.localToWorld(Vv(0, 0.12, 0)),
    },
    finishes: finishOrder,
    finish: currentFinish,
    finishLabels: Object.fromEntries(finishOrder.map((k) => [k, finishes[k].label])),
    setFinish,
    setExplode(on) { explodeTarget = on ? 1 : 0; },
    toggleSwivel() { swivelTarget = swivelTarget ? 0 : 1; },
    setExtend(v) { extendTarget = v; },
    setLed(mode, color) { ledMode = mode; if (color) ledColor.set(color); },
    setMicGlow(on) { micTarget = on ? 1 : 0; },
    thump(v = 1) { thump = Math.max(thump, v); },
    ripple() {},
    swipe() {},
    get exploded() { return explode; },

    update(dt, t) {
      const k = 1 - Math.pow(0.0015, dt);
      explode += (explodeTarget - explode) * k * 0.9;
      swivel += (swivelTarget - swivel) * k * 0.8;
      extend += (extendTarget - extend) * k;
      const e = easeInOut(explode);

      headband.position.y = 0.34 * e;
      padGroup.position.y = -0.1 * e;
      for (const side of ["L", "R"]) {
        const sd = sides[side];
        const dir = sd.dir;
        sd.sideGroup.position.x = dir * 0.34 * e;
        sd.sideGroup.position.y = -0.04 * e;
        const slide = 0.07 * extend + 0.08 * e;
        sd.mount.position.copy(sd.apos).addScaledVector(sd.armBase, slide);
        sd.mount.rotation.y = -dir * swivel * Math.PI / 2 + dir * 0.1 * e;
        sd.explode(e);
        sd.group.scale.setScalar(1 + thump * 0.012);
      }
      thump *= Math.pow(0.02, dt);

      for (const [part, mats] of Object.entries(partMats)) {
        const target = api.hover === part ? 1 : 0;
        hl[part] = (hl[part] || 0) + (target - (hl[part] || 0)) * k;
        tmpColor.copy(api.accent).multiplyScalar(0.11 * hl[part]);
        for (const m of mats) if (m.emissive) m.emissive.copy(tmpColor);
      }

      micGlow += (micTarget - micGlow) * k;
      const mg = micGlow * (0.55 + 0.45 * Math.sin(t * 5));
      for (const side of ["L", "R"]) sides[side].micMat.emissive.copy(api.accent).multiplyScalar(mg * 1.6);

      const led = sides.R.led;
      let on = 0;
      if (ledMode === "connected") { const c = t % 4; on = (c < 0.12 || (c > 0.3 && c < 0.42)) ? 1 : 0; }
      else if (ledMode === "pairing") on = Math.sin(t * 14) > 0 ? 1 : 0;
      else if (ledMode === "charging") on = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2));
      else if (ledMode === "idle") on = 0.25;
      led.material.color.copy(ledColor).multiplyScalar(on * 4);
    },
  };

  root.traverse((o) => { if (o.isMesh && o.userData.part) api.pickables.push(o); });
  setFinish(finish);
  return api;
}
