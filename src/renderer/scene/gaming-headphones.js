// Procedural gaming headsets (no logos or text): large over-ear cups with a boom microphone, in six shapes. One shape
// serves its close relatives (which model uses which is in protocol/hid/specs.js). Built from general knowledge of these
// products' silhouettes, not measured from photos, so proportions are approximate (one unit is about 100 mm).
//   "gaming-arctis"  SteelSeries Arctis: a thin steel arch with a wide elastic "ski goggle" strap hanging under it
//   "gaming-gpro"    Logitech G PRO X style (also INZONE): thick padded band, metal forks, round cups with a face ring
//   "gaming-g733"    Logitech G733 / G535: thin arch, wide blue elastic strap, compact square-round cups, a light strip
//   "gaming-hyperx"  HyperX (also BlackShark): flat exposed metal forks, stitched leatherette band, red accents
//   "gaming-astro"   ASTRO A50: tall angular cups with slanted plates, twin metal rods on each side
//   "gaming-maxwell" Audeze Maxwell, Corsair Void / Virtuoso, G935: big chunky cups and yokes, foam-tipped boom
// Band and arms are one smooth arc into the cups (headband-arc.js). Same returned API as createHeadphones().
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { oval, sweep, padSeams } from "./headphones.js";
import { buildHeadbandArc } from "./headband-arc.js";
import { grainTexture, leatherTexture, fabricTexture } from "./textures.js";

const FRAME = { topY: 1.2, CY: 0.34, cupX: 0.55, cupY: -0.55, tilt: 0.16, attach: 0.52, tongue: 0, footY: 0.34 };
const CUP = { n: 2.2, depth: 0.11, bevel: 0.09, bevelSize: 0.065, taper: 0.1, faceFrac: 0.88, dome: 0.008, padD: 0.22, padW: 0.19 };

const VARIANTS = {
  "gaming-arctis": {
    cup: { ...CUP, a: 0.36, b: 0.47, n: 2.25 },
    frame: { ...FRAME, footY: 0.42 },
    band: { width: 0.11, thick: 0.045, footWidth: 0.1, footThick: 0.045 }, arm: { width: 0.09, thick: 0.048 }, bandMetal: true,
    strap: { width: 0.3, drop: 0.2 }, face: "plate", boom: { foam: 0.052 },
    colors: { wall: 0x1a1b1e, face: 0x24262a, accent: 0x595d66, band: 0x3b3e45, bandPad: 0x202125, pad: 0x17181b, arm: 0x3b3e45, strap: 0x222327 },
  },
  "gaming-gpro": {
    cup: { ...CUP, a: 0.41, b: 0.45, n: 2.05 },
    frame: { ...FRAME },
    band: { width: 0.25, thick: 0.1, footWidth: 0.2, footThick: 0.085, cush: 0.085 }, arm: { width: 0.075, thick: 0.05 }, armMetal: true,
    fork: { width: 0.045, thick: 0.055, metal: true }, face: "ring", boom: { foam: 0.058 }, leather: true,
    colors: { wall: 0x151619, face: 0x1f2023, accent: 0x8d9097, band: 0x17181a, bandPad: 0x121214, pad: 0x141417, arm: 0x54575e },
  },
  "gaming-g733": {
    cup: { ...CUP, a: 0.34, b: 0.42, n: 3.1, padD: 0.2, padW: 0.17 },
    frame: { ...FRAME, footY: 0.42, cupY: -0.52 },
    band: { width: 0.14, thick: 0.05, footWidth: 0.13, footThick: 0.05 }, arm: { width: 0.11, thick: 0.05 },
    strap: { width: 0.34, drop: 0.2 }, face: "lights", boom: { foam: 0.055 },
    colors: { wall: 0x17181c, face: 0x202127, accent: 0x4b4f5c, band: 0x1b1c20, bandPad: 0x141416, pad: 0x1c2036, arm: 0x1b1c20, strap: 0x24358f },
  },
  "gaming-hyperx": {
    cup: { ...CUP, a: 0.385, b: 0.485, n: 2.35, depth: 0.12 },
    frame: { ...FRAME },
    band: { width: 0.28, thick: 0.11, footWidth: 0.2, footThick: 0.08, cush: 0.075 }, arm: { width: 0.16, thick: 0.028 }, armMetal: true,
    fork: { width: 0.028, thick: 0.13, metal: true }, face: "badge", boom: { foam: 0.062 }, stitched: true, leather: true,
    colors: { wall: 0x141416, face: 0x1b1b1e, accent: 0xb3121f, band: 0x17171a, bandPad: 0x111113, pad: 0x131315, arm: 0x6e1018 },
  },
  "gaming-astro": {
    cup: { ...CUP, a: 0.35, b: 0.52, n: 4.2, depth: 0.12, bevel: 0.07, bevelSize: 0.055, bevelSeg: 3, padW: 0.18 },
    frame: { ...FRAME, cupY: -0.56, footY: 0.45 },
    band: { width: 0.3, thick: 0.1, footWidth: 0.25, footThick: 0.085, cush: 0.08 }, arm: { width: 0.042, thick: 0.042, join: 0.004 }, armMetal: true,
    rods: 0.085, face: "slant", boom: { foam: 0.055 },
    colors: { wall: 0x1b1d22, face: 0x30343c, accent: 0x6d737f, band: 0x1a1c20, bandPad: 0x121316, pad: 0x15161a, arm: 0x8b9099 },
  },
  "gaming-maxwell": {
    cup: { ...CUP, a: 0.43, b: 0.52, n: 2.3, depth: 0.14, bevel: 0.1, bevelSize: 0.07, padD: 0.24, padW: 0.21 },
    frame: { ...FRAME, cupX: 0.57 },
    band: { width: 0.3, thick: 0.13, footWidth: 0.22, footThick: 0.1, cush: 0.09 }, arm: { width: 0.12, thick: 0.07 },
    fork: { width: 0.065, thick: 0.1 }, face: "panel", boom: { foam: 0.085 }, leather: true,
    colors: { wall: 0x1a1b1d, face: 0x35373c, accent: 0x7b7f87, band: 0x1a1b1d, bandPad: 0x131315, pad: 0x151517, arm: 0x2b2d31 },
  },
};
export const GAMING_SCENES = Object.keys(VARIANTS);

const lerp = (a, b, t) => a + (b - a) * t;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const outline = ({ a, b, n }) => (t, ka = 1, kb = ka) => oval(a * ka, b * kb, n, t);
const shapeOf = (fn, ka, kb, seg = 128) => new THREE.Shape(Array.from({ length: seg }, (_, i) => fn((i / seg) * Math.PI * 2, ka, kb)));
function loopOf(fn, ka, kb) {
  const c = new THREE.CatmullRomCurve3(Array.from({ length: 200 }, (_, i) => { const p = fn((i / 200) * Math.PI * 2, ka, kb); return V3(p.x, p.y, 0); }), true, "centripetal");
  return { getPoint: (s) => c.getPoint(s % 1), getTangent: (s) => c.getTangent(s % 1) };
}
/** A thin raised plate in an outline shape, its face at z. */
function plate(fn, ka, kb, z, depth = 0.012, bevel = 0.008) {
  const g = new THREE.ExtrudeGeometry(shapeOf(fn, ka, kb), { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 24 });
  g.translate(0, 0, z - depth - bevel);
  return toCreasedNormals(g, 0.8);
}
/** A closed band between two sizes of the outline. */
function ringGeo(fn, outer, inner, z, depth = 0.008) {
  const shape = shapeOf(fn, outer, outer);
  shape.holes.push(shapeOf(fn, inner, inner));
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.005, bevelSize: 0.004, bevelSegments: 2, curveSegments: 24 });
  g.translate(0, 0, z - depth - 0.005);
  return g;
}

/** Leatherette with two rows of red stitches along the band (the sweep's v runs once around the section). */
function stitchTexture() {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#17171a"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#c11a28";
  for (const v of [0.34, 0.66]) for (let x = 0; x < 256; x += 22) g.fillRect(x, v * 256 - 2, 13, 4);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.repeat.set(2, 1);
  return t;
}

const role = (m, r) => { m.userData.role = r; return m; };

function makeMaterials(V) {
  const grain = grainTexture(256), leather = leatherTexture(256);
  const tile = leather.clone(); tile.repeat.set(6, 4); tile.needsUpdate = true;
  const C = V.colors;
  const plastic = (color, extra) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.6, bumpMap: grain, bumpScale: 0.2, clearcoat: 0.12, clearcoatRoughness: 0.5, sheen: 0.2, sheenColor: new THREE.Color(0x6a6e78), ...extra });
  const metal = (color) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.34, metalness: 0.92, clearcoat: 0.25, side: THREE.DoubleSide });
  const soft = (color, extra) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.8, bumpMap: tile, bumpScale: 0.45, sheen: 0.25, sheenColor: new THREE.Color(0x50545e), sheenRoughness: 0.8, envMapIntensity: 0.45, ...extra });
  return {
    wall: role(plastic(C.wall), "wall"),
    face: role(plastic(C.face, { roughness: 0.45, metalness: 0.25 }), "face"),
    accent: role(new THREE.MeshPhysicalMaterial({ color: C.accent, roughness: 0.3, metalness: 0.85, clearcoat: 0.3 }), "accent"),
    seam: new THREE.MeshPhysicalMaterial({ color: 0x08080a, roughness: 0.5 }),
    pad: role(soft(C.pad), "pad"),
    band: V.stitched ? new THREE.MeshPhysicalMaterial({ color: 0xffffff, map: stitchTexture(), roughness: 0.65, bumpMap: tile, bumpScale: 0.3, side: THREE.DoubleSide })
      : role(V.bandMetal ? metal(C.band) : plastic(C.band, { side: THREE.DoubleSide }), "band"),
    bandPad: role(soft(C.bandPad), "bandPad"),
    arm: role(V.armMetal || V.bandMetal ? metal(C.arm) : plastic(C.arm, { side: THREE.DoubleSide }), "arm"),
    strap: V.strap ? role(soft(C.strap, { bumpScale: 0.8 }), "strap") : null,
    dark: new THREE.MeshStandardMaterial({ color: 0x0a0a0c, roughness: 0.85 }),
    driver: new THREE.MeshPhysicalMaterial({ color: 0x9aa0ab, roughness: 0.35, metalness: 0.6, clearcoat: 0.6 }),
    magnet: new THREE.MeshStandardMaterial({ color: 0x55585f, roughness: 0.3, metalness: 1 }),
  };
}

/* ------------------------------------------------------------------ cup */
// Local frame: the outer face looks along +z, +x is the REAR of the cup, +y is up (the left cup is mirrored in x).

function buildCup(side, V, M, reg) {
  const C = V.cup;
  const fn = outline(C);
  const EDGE_A = C.a + C.bevelSize, EDGE_B = C.b + C.bevelSize;
  const OUTER_Z = C.depth + 2 * C.bevel;
  const taperAt = (z) => 1 - C.taper * Math.max(0, Math.min(1, z / OUTER_Z)) ** 1.6;
  const g = new THREE.Group();
  g.name = "cup" + side;
  const shellGroup = new THREE.Group(), seamGroup = new THREE.Group(), driverGroup = new THREE.Group(), cushionGroup = new THREE.Group(), fabricGroup = new THREE.Group();
  g.add(shellGroup, seamGroup, driverGroup, cushionGroup, fabricGroup);
  const add = (parent, geo, mat, part = "controls") => { const m = reg(new THREE.Mesh(geo, mat), part); parent.add(m); return m; };

  const shellGeo = new THREE.ExtrudeGeometry(shapeOf(fn, 1, 1), { depth: C.depth, bevelEnabled: true, bevelThickness: C.bevel, bevelSize: C.bevelSize, bevelSegments: C.bevelSeg ?? 10, curveSegments: 24 });
  shellGeo.translate(0, 0, C.bevel);
  const p = shellGeo.attributes.position;
  for (let i = 0; i < p.count; i++) { const k = taperAt(p.getZ(i)); p.setXY(i, p.getX(i) * k, p.getY(i) * k); }
  add(shellGroup, toCreasedNormals(shellGeo, 0.75), M.wall);

  // The outer face, one style per shape. k is the outline fraction of the shell's top.
  const k = taperAt(OUTER_Z) * C.faceFrac;
  const z = OUTER_Z + 0.012;
  if (V.face === "plate") {
    add(shellGroup, ringGeo(fn, k, k - 0.05, z), M.accent);
    add(shellGroup, plate(fn, k - 0.14, k - 0.14, z + 0.012), M.face);
  } else if (V.face === "ring") {
    const circle = (t, ka) => oval(Math.min(C.a, C.b) * ka, Math.min(C.a, C.b) * ka, 2, t);
    add(shellGroup, plate(fn, k, k, z - 0.004), M.face);
    add(shellGroup, ringGeo(circle, k * 0.78, k * 0.68, z + 0.008), M.accent);
    add(shellGroup, plate(circle, k * 0.6, k * 0.6, z + 0.004), M.wall);
  } else if (V.face === "lights") {
    add(shellGroup, plate(fn, k, k, z), M.face);
    // Light strip down the front edge of the face.
    const curve = new THREE.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => { const q = fn(lerp(Math.PI * 0.62, Math.PI * 1.38, i / 39), k * 0.86); return V3(q.x, q.y, z + 0.006); }));
    const tube = new THREE.TubeGeometry(curve, 80, 0.016, 10);
    const colors = [], col = new THREE.Color(), n = tube.attributes.position.count;
    for (let i = 0; i < n; i++) { col.setHSL(lerp(0.52, 0.88, Math.floor(i / 11) / 80), 0.95, 0.6); colors.push(col.r * 1.5, col.g * 1.5, col.b * 1.5); }
    tube.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    add(shellGroup, tube, new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }));
  } else if (V.face === "badge") {
    add(shellGroup, ringGeo(fn, k, k - 0.045, z), M.accent);
    add(shellGroup, plate(fn, k - 0.11, k - 0.11, z + 0.016, 0.02, 0.012), M.face);
  } else if (V.face === "slant") {
    const flat = (t, ka, kb = ka) => oval(C.a * ka, C.b * kb, 5, t);
    add(shellGroup, plate(fn, k, k, z - 0.004), M.wall);
    const top = add(shellGroup, plate(flat, k * 0.74, k * 0.7, 0, 0.022, 0.012), M.face);
    top.position.set(0.02, 0.03, z + 0.03);
    top.rotation.set(0, 0, -0.16);
    const strip = add(shellGroup, new RoundedBoxGeometry(C.a * 1.15, 0.032, 0.02, 2, 0.01), M.accent);
    strip.position.set(0, -C.b * 0.55, z + 0.012);
    strip.rotation.z = -0.16;
  } else {
    add(shellGroup, plate(fn, k, k, z), M.face);
    add(shellGroup, ringGeo(fn, k - 0.1, k - 0.14, z + 0.01), M.accent);
    for (let i = -2; i <= 2; i++) {
      const slot = add(shellGroup, new RoundedBoxGeometry(C.a * (0.9 - Math.abs(i) * 0.13), 0.022, 0.012, 2, 0.006), M.dark);
      slot.position.set(0, i * 0.07, z + 0.002);
    }
  }

  // A point and outward normal at outline angle t (t = 0 rear, pi/2 top), at depth zz on the wall.
  const wallAt = (t, zz, lift = 0) => {
    const kk = taperAt(zz);
    const P = (tt) => fn(tt, (EDGE_A / C.a) * kk, (EDGE_B / C.b) * kk);
    const q = P(t), tan = P(t + 1e-3).sub(P(t - 1e-3));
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

  // Controls on the rim: a volume wheel and keys at the back, and the status LED.
  const ctrl = {};
  const rimZ = OUTER_Z * 0.5;
  if (side === "L") {
    ctrl.wheel = place(reg(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.035, 28).rotateX(Math.PI / 2), M.accent), "controls"), -0.35, rimZ, -0.02);
    ctrl.mute = place(reg(new THREE.Mesh(new RoundedBoxGeometry(0.024, 0.08, 0.05, 3, 0.011), M.face), "controls"), 0.1, rimZ);
  } else {
    ctrl.power = place(reg(new THREE.Mesh(new RoundedBoxGeometry(0.022, 0.07, 0.045, 3, 0.01), M.face), "controls"), -0.3, rimZ);
  }
  const led = place(new THREE.Mesh(new THREE.SphereGeometry(0.009, 14, 10), new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false })), -0.62, rimZ, 0.002);

  // Boom microphone on the left cup: out of the lower front, forward and in toward the mouth.
  const micMat = new THREE.MeshStandardMaterial({ color: 0x0b0b0d, roughness: 0.95, emissive: new THREE.Color(0x000000) });
  const mics = [];
  if (side === "L") {
    const start = V3(-C.a * 0.45, -C.b * 0.62, OUTER_Z * 0.72);
    const end = V3(-C.a - 0.56, -C.b - 0.2, -0.2);
    const curve = new THREE.CatmullRomCurve3([start, V3(-C.a * 1.05, -C.b * 0.95, OUTER_Z * 0.72), V3(-C.a - 0.34, -C.b - 0.17, 0.05), end], false, "centripetal");
    const boom = add(shellGroup, new THREE.TubeGeometry(curve, 60, 0.022, 12), M.wall, "mics");
    const hub = add(shellGroup, new THREE.CylinderGeometry(0.058, 0.064, 0.05, 28).rotateX(Math.PI / 2), M.accent, "mics");
    hub.position.copy(start);
    const r = V.boom.foam;
    const tip = add(shellGroup, new THREE.CapsuleGeometry(r, r * 1.3, 8, 20), micMat, "mics");
    tip.position.copy(end);
    tip.quaternion.setFromUnitVectors(V3(0, 1, 0), curve.getTangent(1).normalize());
    mics.push(boom, tip);
  }

  const seamShape = shapeOf(fn, (EDGE_A + 0.003) / C.a, (EDGE_B + 0.003) / C.b);
  seamShape.holes.push(shapeOf(fn, (C.a - 0.06) / C.a, (C.b - 0.06) / C.b));
  const seamGeo = new THREE.ExtrudeGeometry(seamShape, { depth: 0.014, bevelEnabled: false, curveSegments: 24 });
  seamGeo.translate(0, 0, -0.006);
  add(seamGroup, seamGeo, M.seam);

  // Driver unit (seen in the exploded view).
  const R = Math.min(C.a, C.b) * 0.68;
  const profile = Array.from({ length: 25 }, (_, i) => new THREE.Vector2(0.03 + (i / 24) * (R - 0.03), -0.045 * Math.pow(1 - i / 24, 1.6) + 0.012 * Math.sin((i / 24) * Math.PI * 3) * (i / 24)));
  add(driverGroup, new THREE.LatheGeometry(profile, 64).rotateX(Math.PI / 2), M.driver, "driver");
  add(driverGroup, new THREE.TorusGeometry(R + 0.01, 0.013, 12, 80), M.magnet, "driver");
  add(driverGroup, new THREE.CylinderGeometry(0.075, 0.075, 0.05, 40).rotateX(Math.PI / 2), M.magnet, "driver").position.z = 0.03;
  driverGroup.position.z = 0.06;
  driverGroup.rotation.y = Math.PI;

  const padGeo = sweep(loopOf(fn, (EDGE_A - C.padW / 2 + 0.006) / C.a, (EDGE_B - C.padW / 2 + 0.006) / C.b), { steps: 240, around: 32, width: () => C.padD, thick: () => C.padW, n: 2.4 });
  const pad = add(cushionGroup, padGeo, M.pad, "cushion");
  if (V.leather) for (const line of padSeams(pad, 32)) cushionGroup.add(reg(line, "cushion")); // fabric pads have no stitched seams
  cushionGroup.position.z = -C.padD / 2 - 0.004;

  const fabric = new THREE.Mesh(new THREE.ShapeGeometry(shapeOf(fn, (EDGE_A - C.padW + 0.01) / C.a, (EDGE_B - C.padW + 0.01) / C.b)), new THREE.MeshStandardMaterial({ map: fabricTexture(side), roughness: 1, side: THREE.DoubleSide }));
  // ShapeGeometry's UVs are in model units; centre the letter in the cup.
  const uv = fabric.geometry.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.5 - uv.getX(i) / (2 * (EDGE_A - C.padW)), 0.5 + uv.getY(i) / (2 * (EDGE_B - C.padW)));
  fabric.userData.part = "cushion";
  fabricGroup.add(fabric);
  fabricGroup.position.z = -0.03;

  return {
    group: g, shellGroup, seamGroup, driverGroup, cushionGroup, fabricGroup, led, mics, micMat, ctrl, fn, wallAt, taperAt,
    outerZ: OUTER_Z + 0.02, edgeB: EDGE_B, OUTER_Z, EDGE_A,
    explode(e) {
      shellGroup.position.z = 0.36 * e;
      seamGroup.position.z = 0.18 * e;
      driverGroup.position.z = 0.06 + 0.04 * e;
      fabricGroup.position.z = -0.03 - 0.16 * e;
      cushionGroup.position.z = -C.padD / 2 - 0.004 - 0.32 * e;
    },
  };
}

/** The U-shaped yoke over the top of a cup, from its front pivot to its rear one. */
function addFork(cup, V, M, reg) {
  const C = V.cup, F = V.fork, z = cup.OUTER_Z * 0.52, kk = cup.taperAt(z), off = F.width * 0.5 + 0.004;
  const pts = Array.from({ length: 29 }, (_, i) => {
    const q = cup.fn(lerp(-0.12, Math.PI + 0.12, i / 28), ((cup.EDGE_A + off) / C.a) * kk, ((C.b + C.bevelSize + off) / C.b) * kk);
    return V3(q.x, q.y, z);
  });
  const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
  const thin = (u) => 0.6 + 0.4 * Math.pow(Math.max(0, Math.sin(u * Math.PI)), 0.5);
  const mat = F.metal ? M.arm : M.wall;
  const strip = reg(new THREE.Mesh(sweep(curve, { steps: 120, around: 24, width: (u) => F.thick * thin(u), thick: () => F.width, n: 3 }), mat), "headband");
  cup.group.add(strip);
  for (const q of [pts[0], pts[pts.length - 1]]) {
    const pivot = reg(new THREE.Mesh(new THREE.CylinderGeometry(F.thick * 0.42, F.thick * 0.42, F.width + 0.012, 28).rotateZ(Math.PI / 2), M.accent), "headband");
    pivot.position.copy(q);
    cup.group.add(pivot);
  }
}

/** The elastic strap slung under a thin arch (Arctis, G733): a half ellipse from one arm to the other. */
function addStrap(V, M, reg, parent) {
  const F = V.frame, C = V.cup, S = V.strap;
  // Where the arc meets the cup (the same maths as headband-arc.js), to end the strap on the arms.
  const outerZ = C.depth + 2 * C.bevel, z = outerZ * F.attach;
  const over = Math.max(0, z - C.bevel - C.depth) / C.bevel;
  const y = (C.b + C.bevelSize * Math.sqrt(Math.max(0, 1 - over * over))) * (1 - C.taper * (z / outerZ) ** 1.6) + V.arm.thick * 0.3;
  const ex = F.cupX + z * Math.cos(F.tilt) + y * Math.sin(F.tilt), ey = F.cupY - z * Math.sin(F.tilt) + y * Math.cos(F.tilt);
  const RY = F.topY - F.CY, RX = ex / Math.cos(Math.asin((ey - F.CY) / RY));
  const footY = F.footY - 0.02, footX = RX * Math.sqrt(1 - ((footY - F.CY) / RY) ** 2) - 0.02;
  const rise = F.topY - S.drop - footY;
  const at = (s) => Math.PI * (1 - s);
  const curve = {
    getPoint: (s) => V3(footX * Math.cos(at(s)), footY + rise * Math.sin(at(s)), 0),
    getTangent: (s) => V3(footX * Math.sin(at(s)), -rise * Math.cos(at(s)), 0).normalize(),
  };
  parent.add(reg(new THREE.Mesh(sweep(curve, { steps: 160, around: 28, width: (s) => S.width * (0.55 + 0.45 * Math.pow(Math.sin(s * Math.PI), 0.35)), thick: () => 0.036, n: 3 }), M.strap), "headband"));
  for (const dir of [-1, 1]) {
    const clip = reg(new THREE.Mesh(new RoundedBoxGeometry(0.085, 0.07, S.width * 0.6, 4, 0.028), M.arm), "headband");
    clip.position.set(dir * (footX + 0.008), footY, 0);
    parent.add(clip);
  }
}

/* ------------------------------------------------------------------ assembly */

export function createGamingHeadphones(variant = "gaming-arctis") {
  const V = VARIANTS[variant] || VARIANTS["gaming-arctis"];
  const M = makeMaterials(V);
  const partMats = {};
  const root = new THREE.Group();
  root.name = variant;
  const reg = (mesh, part) => {
    mesh.userData.part = part;
    mesh.castShadow = true;
    (partMats[part] ||= new Set()).add(mesh.material);
    return mesh;
  };
  const F = V.frame;
  const { headband, padGroup, arms } = buildHeadbandArc({ frame: F, cup: V.cup, band: V.band, arm: V.arm, reg, materials: { band: M.band, arm: M.arm, bandPad: M.bandPad } });
  root.add(headband);
  if (V.strap) addStrap(V, M, reg, padGroup);

  const sides = {};
  for (const side of ["L", "R"]) {
    const dir = side === "R" ? 1 : -1;
    const sideGroup = new THREE.Group();
    root.add(sideGroup);
    const cup = buildCup(side, V, M, reg);
    const { upper, lower, apos, armBase } = arms[side];
    sideGroup.add(upper);
    const mount = new THREE.Group();
    mount.position.copy(apos);
    sideGroup.add(mount);
    mount.add(lower);
    if (V.rods) {
      // Two rods follow the arm's curve, in front of and behind where the single arm would be.
      for (const [mesh, parent] of [[upper.children[0], upper], [lower, mount]]) {
        for (const dz of [-V.rods, V.rods]) { const rod = reg(mesh.clone(), "headband"); rod.position.z += dz; parent.add(rod); }
        mesh.visible = false;
      }
    }

    const tiltGroup = new THREE.Group();
    tiltGroup.position.set(dir * F.cupX - apos.x, F.cupY - apos.y, -apos.z);
    tiltGroup.rotation.z = -dir * F.tilt;
    const wrap = new THREE.Group();
    wrap.rotation.y = dir * Math.PI / 2;
    if (dir < 0) wrap.scale.x = -1;
    wrap.add(cup.group);
    tiltGroup.add(wrap);
    mount.add(tiltGroup);
    if (V.fork) addFork(cup, V, M, reg);
    if (V.rods) {
      const yoke = reg(new THREE.Mesh(new RoundedBoxGeometry(V.rods * 0.9, 0.07, V.rods * 2 + 0.07, 3, 0.03), M.wall), "headband");
      yoke.position.set(0, cup.edgeB * cup.taperAt(cup.OUTER_Z * 0.52) - 0.005, cup.OUTER_Z * 0.52);
      yoke.rotation.y = Math.PI / 2;
      cup.group.add(yoke);
    }
    // Noise-field frame: x along the cup axis, y up, z front/back.
    const shieldAnchor = new THREE.Object3D();
    shieldAnchor.rotation.y = -Math.PI / 2;
    shieldAnchor.position.set(0, 0, 0.1);
    cup.group.add(shieldAnchor);
    sides[side] = { ...cup, dir, sideGroup, mount, tiltGroup, stub: lower, knuckle: lower, slider: lower, yoke: mount, shieldAnchor, shieldSize: [V.cup.a * 1.05, V.cup.b * 1.45, 0.6], armBase, apos };
  }
  // One status LED, on the left cup.
  sides.R.led = sides.L.led;

  root.position.y = -0.14;

  const tmp = new THREE.Color();
  const hl = {};
  let explode = 0, explodeTarget = 0, swivel = 0, swivelTarget = 0, extend = 0, extendTarget = 0;
  let ledMode = "off", micGlow = 0, micTarget = 0, thump = 0;
  const ledColor = new THREE.Color(0x3a8cff);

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
    baseY: -0.14,
    anchors: {
      touch: () => sides.R.shellGroup.localToWorld(V3(0, 0.1, sides.R.outerZ)),
      controls: () => {
        const w = sides.L.wallAt(-0.35, sides.L.OUTER_Z * 0.5, 0.02);
        return sides.L.shellGroup.localToWorld(V3(w.pos.x, w.pos.y, sides.L.OUTER_Z * 0.5));
      },
      mics: () => sides.L.mics[1].getWorldPosition(new THREE.Vector3()),
      cushion: () => sides.R.cushionGroup.localToWorld(V3(0, -sides.R.edgeB + 0.08, -0.05)),
      headband: () => V3(0, F.topY + 0.05, 0).applyMatrix4(root.matrixWorld),
      driver: () => sides.R.driverGroup.localToWorld(V3(0, 0.12, 0)),
    },
    finishes: ["black"],
    finish: "black",
    finishLabels: { black: "Black" },
    setFinish() {},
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
        sd.sideGroup.position.set(sd.dir * 0.34 * e, -0.04 * e, 0);
        sd.mount.position.copy(sd.apos).addScaledVector(sd.armBase, 0.07 * extend + 0.08 * e);
        sd.mount.rotation.y = -sd.dir * swivel * Math.PI / 2 + sd.dir * 0.1 * e;
        sd.explode(e);
        sd.group.scale.setScalar(1 + thump * 0.012);
      }
      thump *= Math.pow(0.02, dt);
      for (const [part, mats] of Object.entries(partMats)) {
        hl[part] = (hl[part] || 0) + ((api.hover === part ? 1 : 0) - (hl[part] || 0)) * k;
        tmp.copy(api.accent).multiplyScalar(0.11 * hl[part]);
        for (const m of mats) if (m.emissive) m.emissive.copy(tmp);
      }
      micGlow += (micTarget - micGlow) * k;
      sides.L.micMat.emissive.copy(api.accent).multiplyScalar(micGlow * (0.55 + 0.45 * Math.sin(t * 5)) * 1.6);
      let on = 0;
      if (ledMode === "connected") { const c = t % 4; on = (c < 0.12 || (c > 0.3 && c < 0.42)) ? 1 : 0; }
      else if (ledMode === "pairing") on = Math.sin(t * 14) > 0 ? 1 : 0;
      else if (ledMode === "charging") on = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2));
      else if (ledMode === "idle") on = 0.25;
      sides.L.led.material.color.copy(ledColor).multiplyScalar(on * 4);
    },
  };

  root.traverse((o) => { if (o.isMesh && o.userData.part && o.visible) api.pickables.push(o); });
  return api;
}
