// Procedural Bowers & Wilkins over-ear headphones (no logos or text), built from photo references:
//   "bw-px7-s2"  Px7 S2 / Px7 S2e: fabric-wrapped cups with a thin champagne ring, matte face plates, slim fork arms.
//   "bw-px7-s3"  Px7 S3: flatter, slimmer cups, a bright bevel ring round the face plate, a ridged trim ring at the pad.
//   "bw-px8"     Px8 / Px8 S2: Nappa-leather cups and band, gunmetal cast arms with a long slot, diamond-cut face ring.
// Common to all three: a wide, softly padded band that is one smooth arc (widest above the hinges, curving inward
// into the cups), big oval cups with their arm wrapping round the rear of the cup, and three controls (two pills
// and a ridged slider) on the rim of the right cup, USB-C on the left.
// Same returned API as createHeadphones() in headphones.js.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { oval, padSeams, sweep } from "./headphones.js";
import { grainTexture, leatherTexture, fabricTexture } from "./textures.js";

/* ------------------------------------------------------------------ finishes */

// Colours per finish and role. The first finish of each variant is the default (the most common, black).
const FINISHES = {
  "bw-px7-s2": {
    black: { label: "Anthracite Black", wall: 0x17181a, face: 0x2b2d31, band: 0x161719, bandPad: 0x111112, pad: 0x111113, arm: 0x1c1d20, accent: 0x9a8760, button: 0x1f2023 },
    grey: { label: "Cloud Grey", wall: 0x6b6d71, face: 0x8f9296, band: 0x686a6e, bandPad: 0x4c4d50, pad: 0x3e3f42, arm: 0x5b5d61, accent: 0xb8a67c, button: 0x6d6f73 },
    blue: { label: "Ocean Blue", wall: 0x1d344d, face: 0x35526f, band: 0x1b3046, bandPad: 0x10202f, pad: 0x12202d, arm: 0x20374f, accent: 0xa68c5d, button: 0x233c55 },
    green: { label: "Forest Green", wall: 0x2b4a3e, face: 0x41645a, band: 0x294738, bandPad: 0x16261f, pad: 0x15241d, arm: 0x2e4d40, accent: 0xb09a68, button: 0x2d4b3f },
  },
  "bw-px7-s3": {
    black: { label: "Black", wall: 0x18191b, face: 0x36383c, band: 0x161719, bandPad: 0x101011, pad: 0x101011, arm: 0x1a1b1d, accent: 0xbfc2c8, button: 0x1e1f21 },
    blue: { label: "Midnight Blue", wall: 0x232a52, face: 0x4a527d, band: 0x20274c, bandPad: 0x121631, pad: 0x13172f, arm: 0x252c55, accent: 0xbfc2d0, button: 0x272e57 },
    grey: { label: "Cloud Grey", wall: 0x6a6c70, face: 0x93969c, band: 0x666870, bandPad: 0x4a4b4e, pad: 0x3d3e41, arm: 0x5a5c60, accent: 0xd0d2d6, button: 0x6e7074 },
  },
  "bw-px8": {
    black: { label: "Black", wall: 0x151517, face: 0x4a4c52, band: 0x141415, bandPad: 0x0f0f10, pad: 0x0f0f10, arm: 0x6d7077, accent: 0xc4c6cb, button: 0x1b1b1d },
    tan: { label: "Tan", wall: 0x8f7d62, face: 0x6c6a5f, band: 0x9c8767, bandPad: 0x8f7c5f, pad: 0x9a8566, arm: 0x8a887f, accent: 0xd8d4c8, button: 0x7d7b70 },
    green: { label: "Forest Green", wall: 0x233a30, face: 0x4a5c52, band: 0x21372d, bandPad: 0x131f19, pad: 0x16231c, arm: 0x4c5750, accent: 0xc9c9c2, button: 0x1c2f26 },
    burgundy: { label: "Royal Burgundy", wall: 0x4b1d2b, face: 0xa48a5e, band: 0x482030, bandPad: 0x2a1019, pad: 0x2d121c, arm: 0x9a8760, accent: 0xd1b783, button: 0x3c1824 },
  },
};

/* ------------------------------------------------------------------ variants */

const VARIANTS = {
  "bw-px7-s2": {
    material: "fabric", ring: "gold",
    cup: { a: 0.35, b: 0.44, n: 2.3, egg: 0.05, depth: 0.2, bevel: 0.075, bevelSize: 0.055, taper: 0.07, faceFrac: 0.84, dome: 0.016, padD: 0.2, padW: 0.17 },
    rig: { RX: 1.22, RY: 1.0, CY: 0.45, phi: 0.5, La: 0.16, tilt: 0.3 },
    band: { crown: 0.46, foot: 0.22, thick: 0.15, footThick: 0.09, cush: 0.11, material: "fabric" },
    arm: { width: 0.13, yoke: 0.1, thick: 0.055, slot: false, metal: false, chamfer: false },
  },
  "bw-px7-s3": {
    material: "fabric", ring: "knurl",
    cup: { a: 0.34, b: 0.43, n: 2.4, egg: 0.045, depth: 0.15, bevel: 0.07, bevelSize: 0.05, taper: 0.06, faceFrac: 0.9, dome: 0.01, padD: 0.2, padW: 0.17 },
    rig: { RX: 1.22, RY: 1.0, CY: 0.45, phi: 0.5, La: 0.16, tilt: 0.3 },
    band: { crown: 0.44, foot: 0.2, thick: 0.14, footThick: 0.085, cush: 0.1, material: "fabric" },
    arm: { width: 0.12, yoke: 0.095, thick: 0.05, slot: false, metal: false, chamfer: false },
  },
  "bw-px8": {
    material: "leather", ring: "seam",
    cup: { a: 0.35, b: 0.44, n: 2.3, egg: 0.05, depth: 0.17, bevel: 0.08, bevelSize: 0.055, taper: 0.07, faceFrac: 0.93, dome: 0.012, padD: 0.2, padW: 0.17 },
    rig: { RX: 1.22, RY: 1.0, CY: 0.45, phi: 0.5, La: 0.16, tilt: 0.3 },
    band: { crown: 0.48, foot: 0.21, thick: 0.16, footThick: 0.095, cush: 0.11, material: "leather" },
    arm: { width: 0.16, yoke: 0.135, thick: 0.066, slot: true, metal: true, chamfer: true },
  },
};

/* ------------------------------------------------------------------ textures */

function cnv(w, h) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  return [c, c.getContext("2d")];
}

/** Woven cloth: a bump map of over-and-under threads, tiled. */
function weaveTexture(repeat) {
  const [c, g] = cnv(128, 128);
  g.fillStyle = "#808080";
  g.fillRect(0, 0, 128, 128);
  const cell = 16;
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      const x = i * cell, y = j * cell;
      const horizontal = (i + j) % 2 === 0;
      const grd = horizontal ? g.createLinearGradient(x, y, x, y + cell) : g.createLinearGradient(x, y, x + cell, y);
      grd.addColorStop(0, "#4a4a4a");
      grd.addColorStop(0.5, horizontal ? "#e6e6e6" : "#d6d6d6");
      grd.addColorStop(1, "#4a4a4a");
      g.fillStyle = grd;
      g.fillRect(x + 1, y + 1, cell - 2, cell - 2);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.colorSpace = THREE.NoColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Fine ridges for the knurled trim ring and the slider thumb-wheel (ridges run across u). */
function ribTexture(count) {
  const [c, g] = cnv(32, 8);
  const grd = g.createLinearGradient(0, 0, 32, 0);
  grd.addColorStop(0, "#303030");
  grd.addColorStop(0.5, "#f0f0f0");
  grd.addColorStop(1, "#303030");
  g.fillStyle = grd;
  g.fillRect(0, 0, 32, 8);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(count, 1);
  t.colorSpace = THREE.NoColorSpace;
  return t;
}

/* ------------------------------------------------------------------ geometry helpers */

const role = (m, r) => { m.userData.role = r; return m; };
const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;

/** Cup outline: a superellipse with a slightly wider lower half (B&W cups are a little egg-shaped). */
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

/** Closed planar loop usable by sweep(). */
function loopOf(fn, ka, kb) {
  const pts = [];
  for (let i = 0; i < 200; i++) { const p = fn((i / 200) * Math.PI * 2, ka, kb); pts.push(new THREE.Vector3(p.x, p.y, 0)); }
  const c = new THREE.CatmullRomCurve3(pts, true, "centripetal");
  return { getPoint: (s) => c.getPoint(s % 1), getTangent: (s) => c.getTangent(s % 1) };
}

/** Disc with interior vertices (so it can be domed), in XY, facing +Z. zFn gets the radial fraction 0..1. */
function discOf(fn, sa, sb, zFn, { rings = 14, seg = 120, uvScale = 1 } = {}) {
  const pos = [], uv = [], idx = [];
  pos.push(0, 0, zFn(0)); uv.push(0.5, 0.5);
  for (let r = 1; r <= rings; r++) {
    const k = r / rings;
    for (let i = 0; i < seg; i++) {
      const p = fn((i / seg) * Math.PI * 2, sa * k, sb * k);
      pos.push(p.x, p.y, zFn(k));
      uv.push(0.5 + (p.x / (sa * 2)) * uvScale, 0.5 + (p.y / (sb * 2)) * uvScale);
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

/**
 * Sweep a rounded-rectangle section along a 3D path with a controllable roll. The section's width axis S turns
 * from "across the band" (z) to "along the cup" (x) as twist(u) goes 0 -> pi/2, so the flat arm turns into the
 * yoke that hugs the cup wall. thick is measured along U, width along S.
 */
function sweepPath(curve, { u0 = 0, u1 = 1, steps = 120, around = 24, width, thick, n = 4, twist = () => 0, offsetS = () => 0, offsetU = () => 0, outward = null }) {
  const pos = [], uv = [], idx = [];
  const X = new THREE.Vector3(1, 0, 0);
  const ring = (u) => {
    const P = curve.getPointAt(u);
    const T = curve.getTangentAt(u).normalize();
    let N0 = new THREE.Vector3().crossVectors(T, X);
    if (N0.lengthSq() < 1e-6) N0.set(0, 0, 1);
    N0.normalize();
    const N1 = new THREE.Vector3().crossVectors(T, N0).normalize();
    const al = twist(u);
    const S = N0.clone().multiplyScalar(Math.cos(al)).addScaledVector(N1, Math.sin(al)).normalize();
    const U = new THREE.Vector3().crossVectors(T, S).normalize();
    let ou = offsetU(u);
    if (outward && ou !== 0 && U.dot(outward(u, P)) < 0) ou = -ou; // keep the offset on the outer face
    P.addScaledVector(S, offsetS(u)).addScaledVector(U, ou);
    return { P, S, U, w: width(u) / 2, h: thick(u) / 2 };
  };
  for (let i = 0; i <= steps; i++) {
    const u = u0 + ((u1 - u0) * i) / steps;
    const { P, S, U, w, h } = ring(u);
    for (let j = 0; j < around; j++) {
      const q = oval(h, w, n, (j / around) * Math.PI * 2);
      const v = P.clone().addScaledVector(U, q.x).addScaledVector(S, q.y);
      pos.push(v.x, v.y, v.z);
      uv.push((i / steps) * 4, j / around);
    }
  }
  for (let i = 0; i < steps; i++) {
    for (let j = 0; j < around; j++) {
      const a = i * around + j, b = i * around + ((j + 1) % around);
      const c = (i + 1) * around + j, d = (i + 1) * around + ((j + 1) % around);
      idx.push(a, c, b, b, c, d);
    }
  }
  // End caps: a fan to the section's centre.
  for (const [i, flip] of [[0, true], [steps, false]]) {
    const u = u0 + ((u1 - u0) * i) / steps;
    const { P } = ring(u);
    const c = pos.length / 3;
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
  const fabric = V.material === "fabric";
  const GRAIN = grainTexture(256);
  const LEATHER = leatherTexture(256);
  const WEAVE = weaveTexture(fabric ? 16 : 10);
  const BAND_WEAVE = weaveTexture(9);
  const RIBS = ribTexture(120);
  const tile = (x, y) => { const t = LEATHER.clone(); t.repeat.set(x, y); t.needsUpdate = true; return t; };
  const LW = tile(7, 7), LBAND = tile(5, 7), LPAD = tile(6, 5); // cup wall (xyz-based uvs), band and pad (swept uvs)
  const leather = (bump = 0.55, map = LW) => ({ roughness: 0.52, bumpMap: map, bumpScale: bump, sheen: 0.7, sheenColor: new THREE.Color(0x777a83), sheenRoughness: 0.4, clearcoat: 0.12, clearcoatRoughness: 0.45 });
  const cloth = (tex, bump = 1.1) => ({ roughness: 0.97, bumpMap: tex, bumpScale: bump, sheen: 0.12, sheenColor: new THREE.Color(0x777b85), sheenRoughness: 1 });
  const M = {
    // Cup wall: woven fabric on the Px7, Nappa leather on the Px8.
    wall: new THREE.MeshPhysicalMaterial({ color: 0x17181a, ...(fabric ? cloth(WEAVE, 1.6) : leather(0.45)) }),
    // Face plate: matte plastic (S2), satin metal (S3, Px8).
    face: new THREE.MeshPhysicalMaterial(
      V.ring === "gold"
        ? { color: 0x2b2d31, roughness: 0.58, metalness: 0.0, bumpMap: GRAIN, bumpScale: 0.2, clearcoat: 0.18, clearcoatRoughness: 0.5 }
        : { color: 0x36383c, roughness: 0.4, metalness: 0.55, bumpMap: GRAIN, bumpScale: 0.06, clearcoat: 0.35, clearcoatRoughness: 0.3 },
    ),
    // Bevel ring round the face plate: bright, diamond-cut on the S3 and Px8, champagne on the S2.
    faceRing: new THREE.MeshPhysicalMaterial({ color: V.ring === "gold" ? 0x8a7a58 : 0xcfd2d8, roughness: 0.16, metalness: 1, clearcoat: 0.5, clearcoatRoughness: 0.1 }),
    trim: new THREE.MeshPhysicalMaterial({ color: 0xbfc2c8, roughness: 0.26, metalness: 1, bumpMap: V.ring === "knurl" ? RIBS : null, bumpScale: 0.9, clearcoat: 0.3 }),
    seam: new THREE.MeshPhysicalMaterial({ color: 0x090909, roughness: 0.5, clearcoat: 0.3 }),
    pad: new THREE.MeshPhysicalMaterial({ color: 0x111113, roughness: 0.78, bumpMap: LPAD, bumpScale: 0.5, sheen: 0.1, sheenColor: new THREE.Color(0x3a3d44), sheenRoughness: 0.9, clearcoat: 0, envMapIntensity: 0.4 }),
    padFabric: new THREE.MeshStandardMaterial({ map: null, roughness: 1, side: THREE.DoubleSide }),
    band: new THREE.MeshPhysicalMaterial({ color: 0x161719, ...(V.band.material === "fabric" ? cloth(BAND_WEAVE, 0.9) : leather(0.35, LBAND)) }),
    bandPad: new THREE.MeshPhysicalMaterial({ color: 0x111112, roughness: 0.8, bumpMap: LPAD, bumpScale: 0.45, sheen: 0.22, sheenColor: new THREE.Color(0x4a4d55), sheenRoughness: 0.85, envMapIntensity: 0.55 }),
    arm: new THREE.MeshPhysicalMaterial(
      V.arm.metal
        ? { color: 0x3a3c41, roughness: 0.28, metalness: 0.95, clearcoat: 0.4, clearcoatRoughness: 0.15, side: THREE.DoubleSide }
        : { color: 0x1c1d20, roughness: 0.42, metalness: 0.55, bumpMap: GRAIN, bumpScale: 0.08, clearcoat: 0.25, clearcoatRoughness: 0.35, side: THREE.DoubleSide },
    ),
    thread: role(new THREE.MeshLambertMaterial({ color: 0x2c2d31 }), "thread"),
    slot: new THREE.MeshStandardMaterial({ color: 0x070708, roughness: 0.8 }),
    button: new THREE.MeshPhysicalMaterial({ color: 0x1f2023, roughness: 0.4, metalness: 0.3, clearcoat: 0.3 }),
    wheel: new THREE.MeshPhysicalMaterial({ color: 0xbfc2c8, roughness: 0.3, metalness: 1, bumpMap: RIBS, bumpScale: 0.6 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.9 }),
    driver: new THREE.MeshPhysicalMaterial({ color: 0x9aa0ab, roughness: 0.35, metalness: 0.6, clearcoat: 0.6, iridescence: 0.25 }),
    magnet: new THREE.MeshStandardMaterial({ color: 0x55585f, roughness: 0.3, metalness: 1 }),
    metal: new THREE.MeshPhysicalMaterial({ color: 0x34363b, roughness: 0.38, metalness: 0.8, clearcoat: 0.25 }),
  };
  M.trim.map = null;
  return M;
}

/* ------------------------------------------------------------------ cup */

function buildCup(side, V, M, partMats) {
  const C = V.cup;
  const dir = side === "R" ? 1 : -1;
  const fn = makeOutline(C);
  const EDGE_A = C.a + C.bevelSize, EDGE_B = C.b + C.bevelSize; // outer silhouette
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
  const shellPart = "controls";
  let stitches = null;

  // Cup wall: extruded outline, tapered toward the outer face and gently domed.
  const shellGeo = new THREE.ExtrudeGeometry(shapeOf(fn, 1, 1), {
    depth: C.depth, bevelEnabled: true, bevelThickness: C.bevel, bevelSize: C.bevelSize, bevelSegments: 14, curveSegments: 16,
  });
  shellGeo.translate(0, 0, SHELL_Z);
  const p = shellGeo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const z = p.getZ(i);
    const k = taperAt(z);
    p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, z);
  }
  shellGeo.computeVertexNormals();
  const shell = reg(new THREE.Mesh(shellGeo, role(M.wall.clone(), "wall")), shellPart);
  shell.name = "shell";
  const shellGroup = new THREE.Group();
  shellGroup.add(shell);
  g.add(shellGroup);

  // Face plate: domed disc inside a bright bevel ring, set into the outer face.
  const faceK = taperAt(OUTER_Z);
  const fk = faceK * C.faceFrac; // face plate size relative to the outline
  const ringW = V.ring === "gold" ? 0.03 : 0.04;
  const baseZ = OUTER_Z + 0.002;
  const discGeo = discOf(fn, fk - ringW * 0.5, fk - ringW * 0.5, (k) => baseZ + 0.003 + C.dome * (1 - k * k), { rings: 14, uvScale: 1 });
  const disc = reg(new THREE.Mesh(discGeo, role(M.face.clone(), "face")), shellPart);
  shellGroup.add(disc);
  const ringShape = shapeOf(fn, fk, fk);
  ringShape.holes.push(shapeOf(fn, fk - ringW, fk - ringW));
  const faceRing = reg(new THREE.Mesh(new THREE.ExtrudeGeometry(ringShape, { depth: 0.006, bevelEnabled: true, bevelThickness: 0.011, bevelSize: 0.0095, bevelSegments: 1, curveSegments: 40 }), role(M.faceRing.clone(), "ring")), shellPart);
  faceRing.position.z = baseZ - 0.004;
  shellGroup.add(faceRing);

  // Placing things on the cup wall: a point and outward normal at outline angle t (in the rear/up frame:
  // t = 0 is the rear of the cup, pi/2 the top), at depth zz.
  const tl = (t) => (dir > 0 ? t : Math.PI - t);
  const wallAt = (t, zz, lift = 0) => {
    const k = taperAt(zz);
    const P = (tt) => fn(tl(tt), (EDGE_A / C.a) * k, (EDGE_B / C.b) * k);
    const e = 1e-3;
    const q = P(t), a = P(t + e), b = P(t - e);
    const tan = a.clone().sub(b);
    const nrm = new THREE.Vector2(tan.y, -tan.x).normalize();
    if (dir < 0) nrm.negate(); // mirrored angle flips the traversal direction
    return { pos: q.clone().addScaledVector(nrm, lift), nrm, tan: tan.normalize() };
  };
  const place = (mesh, t, zz, lift = 0.004) => {
    const w = wallAt(t, zz, lift);
    mesh.position.set(w.pos.x, w.pos.y, zz);
    mesh.rotation.z = Math.atan2(w.nrm.y, w.nrm.x);
    shellGroup.add(mesh);
    return mesh;
  };

  // Microphone openings: tiny dark holes on the upper rim, nearest the arm.
  const micMat = new THREE.MeshStandardMaterial({ color: 0x020202, roughness: 1, emissive: new THREE.Color(0x000000) });
  const mics = [];
  const holeGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.01, 14).rotateZ(Math.PI / 2);
  for (const [t, zz] of [[1.2, OUTER_Z * 0.45], [1.0, OUTER_Z * 0.45], [-0.5, OUTER_Z * 0.55]]) {
    const m = reg(new THREE.Mesh(holeGeo, micMat), "mics");
    place(m, t, zz, 0.0);
    mics.push(m);
  }

  // Controls on the rim.
  const rimZ = OUTER_Z * 0.5;
  let led = null;
  const ctrl = {};
  if (side === "R") {
    const pill = new RoundedBoxGeometry(0.024, 0.085, 0.05, 3, 0.011);
    const btnMat = role(M.button.clone(), "button");
    ctrl.minus = place(reg(new THREE.Mesh(pill, btnMat), "controls"), -1.95, rimZ);
    ctrl.plus = place(reg(new THREE.Mesh(pill, btnMat), "controls"), -1.19, rimZ);
    // Ridged slider (power / pairing) between the two pills.
    const wheelMat = M.wheel.clone();
    const slider = place(reg(new THREE.Mesh(new RoundedBoxGeometry(0.02, 0.075, 0.046, 3, 0.01), role(M.button.clone(), "button")), "controls"), -1.57, rimZ, 0.002);
    for (let i = -2; i <= 2; i++) {
      const rib = new THREE.Mesh(new RoundedBoxGeometry(0.008, 0.005, 0.034, 1, 0.002), wheelMat);
      rib.position.set(0.011, i * 0.014, 0);
      slider.add(rib);
    }
    ctrl.slider = slider;
    led = place(new THREE.Mesh(new THREE.SphereGeometry(0.007, 16, 12), new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false })), -0.95, rimZ, 0.002);
    led.userData.part = "controls";
  } else {
    // Left cup: noise-control pill and the USB-C port on the lower rim.
    ctrl.nc = place(reg(new THREE.Mesh(new RoundedBoxGeometry(0.024, 0.085, 0.05, 3, 0.011), role(M.button.clone(), "button")), "controls"), -2.0, rimZ);
    const usb = place(new THREE.Mesh(new RoundedBoxGeometry(0.016, 0.075, 0.026, 2, 0.008), M.dark), -1.45, rimZ, 0.0);
    usb.userData.part = "controls";
    ctrl.usb = usb;
    // A perforated mic grille on the lower rim.
    for (let i = 0; i < 4; i++) {
      const m = reg(new THREE.Mesh(holeGeo, micMat), "mics");
      place(m, -0.9 - i * 0.1, rimZ, 0.0);
      mics.push(m);
    }
  }

  // Trim between the cup wall and the pad holder.
  const seamGroup = new THREE.Group();
  if (V.ring === "knurl") {
    // Ridged metal trim ring right behind the pad.
    const trim = reg(new THREE.Mesh(sweep(loopOf(fn, (EDGE_A - 0.004) / C.a, (EDGE_B - 0.004) / C.b), { steps: 240, around: 14, width: () => 0.045, thick: () => 0.022, n: 3 }), role(M.trim.clone(), "trim")), "controls");
    trim.position.z = 0.03;
    seamGroup.add(trim);
  } else if (V.ring === "gold") {
    const ring = reg(new THREE.Mesh(sweep(loopOf(fn, (EDGE_A + 0.001) / C.a, (EDGE_B + 0.001) / C.b), { steps: 240, around: 10, width: () => 0.011, thick: () => 0.016, n: 3 }), role(M.faceRing.clone(), "ring")), "controls");
    ring.position.z = 0.05;
    seamGroup.add(ring);
  }
  const seamShape = shapeOf(fn, (EDGE_A + 0.003) / C.a, (EDGE_B + 0.003) / C.b);
  seamShape.holes.push(shapeOf(fn, (C.a - 0.06) / C.a, (C.b - 0.06) / C.b));
  const seam = reg(new THREE.Mesh(new THREE.ExtrudeGeometry(seamShape, { depth: 0.014, bevelEnabled: false, curveSegments: 24 }), M.seam.clone()), shellPart);
  seam.position.z = -0.006;
  seamGroup.add(seam);
  g.add(seamGroup);

  // Driver unit (only visible in the exploded view).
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
  const padGeo = sweep(loopOf(fn, padK, padKb), { steps: 240, around: 32, width: () => C.padD, thick: () => C.padW, n: 2.6 });
  const pad = reg(new THREE.Mesh(padGeo, role(M.pad.clone(), "pad")), "cushion");
  const pp = padGeo.attributes.position;
  for (let i = 0; i < pp.count; i++) { const z = pp.getZ(i); if (z < -C.padD * 0.25) pp.setZ(i, z - 0.014); }
  padGeo.computeVertexNormals();
  // Stitching where the pad meets the cup: small dashes along the outline, on the pad's outer surface.
  {
    const n = 260;
    const dash = new THREE.InstancedMesh(new RoundedBoxGeometry(0.0085, 0.006, 0.006, 1, 0.002), role(M.thread.clone(), "thread"), n);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(1, 1, 1), pos = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      const t = (i / n) * Math.PI * 2, e = 1e-3;
      const kk = (EDGE_A - 0.011) / C.a, kb = (EDGE_B - 0.011) / C.b;
      const P = fn(t, kk, kb), A = fn(t + e, kk, kb), Bq = fn(t - e, kk, kb);
      const ang = Math.atan2(A.y - Bq.y, A.x - Bq.x);
      pos.set(P.x, P.y, -0.032);
      q.setFromAxisAngle(new THREE.Vector3(0, 0, 1), ang);
      m4.compose(pos, q, sc);
      dash.setMatrixAt(i, m4);
    }
    dash.instanceMatrix.needsUpdate = true;
    dash.userData.part = "cushion";
    (partMats.cushion ||= new Set()).add(dash.material);
    stitches = dash;
  }
  const cushionGroup = new THREE.Group();
  cushionGroup.add(pad); cushionGroup.add(reg(padSeams(pad, 32)[1], "cushion")); // its outer seam is the stitching above
  cushionGroup.add(stitches);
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
    group: g, shellGroup, seamGroup, driverGroup, cushionGroup, fabricGroup, led, mics, micMat, ctrl, fn, wallAt, taperAt,
    outerZ: OUTER_Z + C.dome, edgeB: EDGE_B, OUTER_Z, EDGE_A,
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

export function createBwHeadphones(variant = "bw-px8", finish = "black") {
  if (!VARIANTS[variant]) variant = "bw-px8";
  const V = VARIANTS[variant];
  const finishes = FINISHES[variant];
  const M = makeMaterials(V);
  const partMats = {};
  const root = new THREE.Group();
  root.name = "bw-headphones";
  const reg = (mesh, part) => {
    mesh.userData.part = part;
    mesh.castShadow = true;
    (partMats[part] ||= new Set()).add(mesh.material);
    return mesh;
  };
  const { RX, RY, CY, phi, La, tilt } = V.rig;
  const zb = 0; // the band sits in the same plane as the cups

  /* ---------------- headband: one smooth arc, widest above the hinges, curving inward into the cups ---------------- */
  const span = Math.PI + 2 * phi;
  const arcP = (s) => { const th = Math.PI + phi - s * span; return new THREE.Vector3(RX * Math.cos(th), CY + RY * Math.sin(th), 0); };
  const arcT = (s) => { const th = Math.PI + phi - s * span; return new THREE.Vector3(RX * Math.sin(th), -RY * Math.cos(th), 0).normalize(); };
  const sub = (s0, s1) => ({ getPoint: (s) => arcP(s0 + (s1 - s0) * s), getTangent: (s) => arcT(s0 + (s1 - s0) * s) });
  const crown = (s) => Math.pow(Math.sin(s * Math.PI), 0.75);
  const B = V.band;
  const coverT = (s) => lerp(B.footThick, B.thick, crown(s));
  const bandGeo = sweep(sub(0, 1), {
    steps: 240, around: 40, n: 2.6,
    width: (s) => lerp(B.foot, B.crown, crown(s)),
    thick: coverT,
  });
  const band = reg(new THREE.Mesh(bandGeo, role(M.band.clone(), "band")), "headband");
  // Soft cushion under the cover: it tucks right up against it and runs out toward the sliders.
  const cushT = (s) => 0.02 + B.cush * Math.pow(Math.sin(s * Math.PI), 0.55);
  const padGeoB = sweep(sub(0.1, 0.9), {
    steps: 180, around: 32, n: 2.4,
    offset: (s) => { const g = 0.1 + s * 0.8; return -(coverT(g) / 2 + cushT(s) / 2 - 0.025); },
    width: (s) => lerp(0.17, B.crown * 0.8, Math.pow(Math.sin(s * Math.PI), 0.4)),
    thick: cushT,
  });
  const bandPad = reg(new THREE.Mesh(padGeoB, role(M.bandPad.clone(), "bandPad")), "headband");
  const headband = new THREE.Group();
  headband.name = "headband";
  const padGroup = new THREE.Group();
  padGroup.add(bandPad);
  headband.add(band, padGroup);
  headband.position.z = zb;
  root.add(headband);

  /* ---------------- per side: hinge block, arm, yoke, cup ---------------- */
  const Fp = new THREE.Vector3(RX * Math.cos(phi), CY - RY * Math.sin(phi), zb); // band foot (right side)
  const tvec = new THREE.Vector3(-RX * Math.sin(phi), -RY * Math.cos(phi), 0).normalize(); // arm direction (down + inward)
  const tiltAng = Math.atan2(-tvec.x, -tvec.y); // arm lean from vertical, inward at the bottom
  const sides = {};
  for (const side of ["L", "R"]) {
    const dir = side === "R" ? 1 : -1;
    const sideGroup = new THREE.Group();
    root.add(sideGroup);
    const cup = buildCup(side, V, M, partMats);
    const C = V.cup;

    // Contour of the yoke: follows the rear of the cup wall, a little outside it.
    const wmid = cup.OUTER_Z * 0.52;
    const off = V.arm.thick / 2 + 0.012;
    const kz = cup.taperAt(wmid);
    const contour = [];
    const t0 = 1.22, t1 = 0.02, nC = 10;
    for (let i = 0; i < nC; i++) {
      const tt = lerp(t0, t1, i / (nC - 1));
      const q = cup.fn(tt, ((cup.EDGE_A + off) / C.a) * kz, ((C.b + C.bevelSize + off) / C.b) * kz); // (u rear, v up)
      contour.push(q);
    }
    const rz = (x, y, ang) => new THREE.Vector2(x * Math.cos(ang) - y * Math.sin(ang), x * Math.sin(ang) + y * Math.cos(ang));
    // Right-hand coordinates first; the left side is mirrored in x.
    const A = Fp.clone().addScaledVector(tvec, La);
    A.z = -contour[0].x;
    const o0 = rz(wmid, contour[0].y, -tilt);
    const Cxy = new THREE.Vector2(A.x - o0.x, A.y - o0.y);
    const pts = [Fp.clone(), Fp.clone().addScaledVector(tvec, La * 0.5)];
    pts[1].z = lerp(Fp.z, A.z, 0.15);
    for (const q of contour) {
      const r = rz(wmid, q.y, -tilt);
      pts.push(new THREE.Vector3(Cxy.x + r.x, Cxy.y + r.y, -q.x));
    }
    const mx = (v) => new THREE.Vector3(v.x * dir, v.y, v.z);
    const path = new THREE.CatmullRomCurve3(pts.map(mx), false, "centripetal");
    const total = path.getLength();
    const Apos = mx(A);
    const uA = Math.min(0.9, Fp.distanceTo(A) / total * 1.04);
    const W = V.arm;
    // Cast-arm profile: wide at the hinge, waisted, then a flare and a thicker boss where it pivots on the cup.
    const widthF = (u) => lerp(W.width, W.yoke * 0.92, smooth(0, uA, u)) * (1 - 0.3 * smooth(uA, 1, u)) + 0.03 * smooth(0.78, 0.97, u);
    const thickF = (u) => W.thick * (1 - 0.15 * smooth(uA, 0.7, u)) * (1 + 0.3 * smooth(0.86, 0.98, u));
    const twistF = (u) => (Math.PI / 2) * smooth(uA * 0.4, uA * 1.02, u);
    const armMat = role(M.arm.clone(), "arm");
    const cupMid = new THREE.Vector3(dir * (Cxy.x + 0.1), Cxy.y, 0);
    const outward = (u, P) => (u < uA * 0.9 ? new THREE.Vector3(dir, 0, 0) : P.clone().sub(cupMid));
    const edgeMat = role(M.faceRing.clone(), "ring");
    const piece = (u0, u1, steps, parent, shift) => {
      const g = sweepPath(path, { u0, u1, steps, width: widthF, thick: thickF, n: 4.5, twist: twistF });
      if (shift) g.translate(shift.x, shift.y, shift.z);
      const m = reg(new THREE.Mesh(g, armMat), "headband");
      parent.add(m);
      if (W.chamfer) {
        // Diamond-cut chamfer: a bright line down each edge of the outer face.
        for (const e of [-1, 1]) {
          const eg = sweepPath(path, {
            u0, u1, steps, around: 8, n: 2, twist: twistF, width: () => 0.011, thick: () => 0.012,
            offsetS: (u) => e * (widthF(u) / 2 - 0.004), offsetU: (u) => thickF(u) / 2 - 0.003, outward,
          });
          if (shift) eg.translate(shift.x, shift.y, shift.z);
          const em = reg(new THREE.Mesh(eg, edgeMat), "headband");
          parent.add(em);
        }
      }
      return m;
    };

    // Static stub from the hinge down to the cup's yoke.
    const stub = piece(0, Math.min(1, uA + 0.07), 40, sideGroup, null);

    // Hinge block where the band ends.
    const knuckle = reg(new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.15, B.foot + 0.025, 4, 0.03), armMat), "headband");
    knuckle.position.copy(mx(Fp)).addScaledVector(new THREE.Vector3(tvec.x * dir, tvec.y, 0), 0.015);
    knuckle.rotation.z = dir * tiltAng * -1;
    headband.add(knuckle);
    knuckle.position.z -= zb;

    // Slot along the arm (Px8): a long dark channel in its outer face.
    if (W.slot) {
      const a0 = path.getPointAt(0.14), a1 = path.getPointAt(Math.min(0.9, uA * 0.8));
      const mid = a0.clone().add(a1).multiplyScalar(0.5);
      const len = a0.distanceTo(a1);
      const slot = new THREE.Mesh(new RoundedBoxGeometry(0.012, len, 0.026, 2, 0.005), M.slot);
      slot.position.copy(mid).add(new THREE.Vector3(dir * (W.thick / 2 + 0.0015), 0, 0));
      slot.rotation.z = Math.atan2(-(a1.x - a0.x), a1.y - a0.y);
      sideGroup.add(slot);
    }

    // Mount: the yoke plus the cup, hanging from the arm; slides down to extend and turns to fold flat.
    const mount = new THREE.Group();
    mount.position.copy(Apos);
    sideGroup.add(mount);
    const yoke = piece(Math.max(0, uA - 0.05), 1, 64, mount, Apos.clone().multiplyScalar(-1));
    // Pivot boss at the end of the yoke.
    const E = path.getPointAt(0.985);
    const boss = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, W.thick * 1.7, 36).rotateZ(Math.PI / 2), armMat), "headband");
    boss.position.copy(E).sub(Apos);
    boss.rotation.z = -dir * tilt;
    mount.add(boss);
    const bossRing = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.056, 0.012, 32, 1).rotateZ(-Math.PI / 2 * dir), role(M.faceRing.clone(), "ring")), "headband");
    bossRing.position.set(dir * W.thick * 0.85, 0, 0);
    boss.add(bossRing);

    // Cup, tilted so its bottom tucks in toward the head.
    const tiltGroup = new THREE.Group();
    tiltGroup.position.set(dir * Cxy.x - Apos.x, Cxy.y - Apos.y, -Apos.z);
    tiltGroup.rotation.z = -dir * tilt;
    cup.group.rotation.y = dir * Math.PI / 2;
    tiltGroup.add(cup.group);
    mount.add(tiltGroup);
    // Noise-field frame: x along the cup axis, y up, z front/back.
    const shieldAnchor = new THREE.Object3D();
    shieldAnchor.rotation.y = -Math.PI / 2;
    shieldAnchor.position.set(0, 0, 0.1);
    cup.group.add(shieldAnchor);
    sides[side] = {
      ...cup, dir, sideGroup, mount, tiltGroup, stub, knuckle, slider: stub, yoke, shieldAnchor, shieldSize: [0.36, 0.72, 0.6],
      armBase: new THREE.Vector3(tvec.x * dir, tvec.y, 0), apos: Apos.clone(),
    };
  }

  root.position.y = 0.05;

  /* ---------------- behaviour ---------------- */
  const tmpColor = new THREE.Color();
  const hl = {};
  let explode = 0, explodeTarget = 0;
  let swivel = 0, swivelTarget = 0;
  let extend = 0, extendTarget = 0;
  let ledMode = "off", ledColor = new THREE.Color(0x3a8cff);
  let micGlow = 0, micTarget = 0;
  let thump = 0;
  const Vv = (x, y, z) => new THREE.Vector3(x, y, z);
  const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const topY = CY + RY;

  /* ---------------- finishes ---------------- */
  const finishOrder = Object.keys(finishes);
  let currentFinish = finishOrder[0];
  function setFinish(name) {
    const f = finishes[name] || finishes[finishOrder[0]];
    currentFinish = finishes[name] ? name : finishOrder[0];
    api.finish = currentFinish;
    const hex = { wall: f.wall, face: f.face, band: f.band, bandPad: f.bandPad, pad: f.pad, arm: f.arm, ring: f.accent, trim: f.accent, button: f.button, thread: (() => { const c = new THREE.Color(f.pad); c.r = c.r * 1.5 + 0.004; c.g = c.g * 1.5 + 0.004; c.b = c.b * 1.5 + 0.004; return c.getHex(); })() };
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
    baseY: 0.05,
    anchors: {
      touch: () => sides.R.shellGroup.localToWorld(Vv(0, 0.1, sides.R.outerZ)),
      controls: () => {
        const w = sides.R.wallAt(-Math.PI / 2, sides.R.OUTER_Z * 0.5, 0.03);
        return sides.R.shellGroup.localToWorld(Vv(w.pos.x, w.pos.y, sides.R.OUTER_Z * 0.5));
      },
      mics: () => sides.L.shellGroup.localToWorld(Vv(0.0, sides.L.edgeB * 0.82, sides.L.OUTER_Z * 0.5)),
      cushion: () => sides.L.cushionGroup.localToWorld(Vv(0, sides.L.edgeB - 0.05, -0.05)),
      headband: () => Vv(0, topY + 0.05, zb).applyMatrix4(root.matrixWorld),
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
  sides.L.led = sides.R.led;

  root.traverse((o) => { if (o.isMesh && o.userData.part) api.pickables.push(o); });
  setFinish(finish);
  return api;
}
