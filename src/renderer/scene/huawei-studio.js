// Procedural Huawei FreeBuds Studio over-ear headphones (no logos or text), built from reviews and product photos:
// big round-oval cups with a flat face disc inside a thin metal-toned ring, a slim band (protein leather over a steel
// frame, thin metal sliders, soft cushion under it), slim arms that hold the cups at their upper rear rim, thick soft pads.
// Buttons (power, noise control) and a status light on the left cup's rim, USB-C and the touch face on the right.
// The band is one smooth arc (widest above the hinges, curving inward into the cups so the cups tuck in toward the head).
// Same returned API as createHeadphones() in headphones.js. Finishes: Graphite Black (default), Blush Gold, Silver Frost.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { oval, ovalDisc, padSeams, sweep, touchPanelMaterial } from "./headphones.js";
import { buildHeadbandArc } from "./headband-arc.js";
import { grainTexture, leatherTexture, fabricTexture } from "./textures.js";

const FINISHES = {
  black: { label: "Graphite Black", wall: 0x1b1c1f, face: 0x26272b, band: 0x1a1b1d, bandPad: 0x131314, pad: 0x121214, arm: 0x1d1e21, slider: 0x5d6068, accent: 0x6c707a, button: 0x25262a },
  gold: { label: "Blush Gold", wall: 0xcfb2a2, face: 0xdcc2b3, band: 0xc7aa9b, bandPad: 0xa98e80, pad: 0xb89d8f, arm: 0xc9ad9e, slider: 0xb9a090, accent: 0xb89886, button: 0xcdb0a0 },
  silver: { label: "Silver Frost", wall: 0xb4b8bf, face: 0xc3c7cd, band: 0xaeb2b9, bandPad: 0x8d9097, pad: 0x9a9da4, arm: 0xb0b4bb, slider: 0x9a9ea6, accent: 0x8a8e96, button: 0xb6bac1 },
};

const V = {
  touch: true, led: "rim", ctrlSide: "L", fold: true,
  cup: { a: 0.37, b: 0.52, n: 2.1, depth: 0.09, bevel: 0.1, bevelSize: 0.065, taper: 0.12, faceFrac: 0.92, dome: 0.006, ring: 0.05, padD: 0.22, padW: 0.195, seam: 0.5 },
  frame: { topY: 1.2, CY: 0.34, cupX: 0.52, cupY: -0.55, tilt: 0.17, attach: 0.5, tongue: 0, footY: 0.3 },
  band: { width: 0.23, thick: 0.08, footWidth: 0.19, footThick: 0.075, cush: 0.055, material: "leather" },
  arm: { width: 0.11, thick: 0.045, join: 0.06, metal: true },
  shield: [0.4, 0.79, 0.64],
};

/* ------------------------------------------------------------------ geometry helpers */

const role = (m, r) => { m.userData.role = r; return m; };
const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;

/** Cup outline: a superellipse. */
function makeOutline({ a, b, n }) {
  return (t, ka = 1, kb = ka) => oval(a * ka, b * kb, n, t);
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
function discOf(fn, sa, sb, zFn, { rings = 14, seg = 120 } = {}) {
  const pos = [], uv = [], idx = [];
  pos.push(0, 0, zFn(0)); uv.push(0.5, 0.5);
  for (let r = 1; r <= rings; r++) {
    const k = r / rings;
    for (let i = 0; i < seg; i++) {
      const p = fn((i / seg) * Math.PI * 2, sa * k, sb * k);
      pos.push(p.x, p.y, zFn(k));
      uv.push(0.5 + p.x, 0.5 + p.y);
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

/* ------------------------------------------------------------------ materials */

function makeMaterials(V) {
  const GRAIN = grainTexture(256);
  const LEATHER = leatherTexture(256);
  const tile = (x, y) => { const t = LEATHER.clone(); t.repeat.set(x, y); t.needsUpdate = true; return t; };
  const LBAND = tile(5, 7), LPAD = tile(6, 5);
  const plastic = V.band.material === "plastic";
  const M = {
    // Cup wall: matte, finely grained plastic.
    wall: new THREE.MeshPhysicalMaterial({
      color: 0x1b1c1e, roughness: 0.7, metalness: 0, bumpMap: GRAIN, bumpScale: 0.22,
      clearcoat: 0.1, clearcoatRoughness: 0.7, sheen: 0.2, sheenColor: new THREE.Color(0x707684), sheenRoughness: 0.7,
    }),
    // Face disc: a touch smoother and lighter than the wall.
    face: new THREE.MeshPhysicalMaterial({
      color: 0x232427, roughness: 0.5, metalness: 0, bumpMap: GRAIN, bumpScale: 0.08,
      clearcoat: 0.22, clearcoatRoughness: 0.45, sheen: 0.15, sheenColor: new THREE.Color(0x6c717d), sheenRoughness: 0.6,
    }),
    groove: new THREE.MeshPhysicalMaterial({ color: 0x070708, roughness: 0.55, clearcoat: 0.2 }),
    seam: new THREE.MeshPhysicalMaterial({ color: 0x090909, roughness: 0.5, clearcoat: 0.3 }),
    pad: new THREE.MeshPhysicalMaterial({
      color: 0x111113, roughness: 0.62, bumpMap: LPAD, bumpScale: 0.55,
      sheen: 0.5, sheenColor: new THREE.Color(0x60646f), sheenRoughness: 0.45, clearcoat: 0.08, clearcoatRoughness: 0.5, envMapIntensity: 0.5,
    }),
    band: new THREE.MeshPhysicalMaterial(
      plastic
        ? { color: 0x1a1b1d, roughness: 0.66, bumpMap: GRAIN, bumpScale: 0.18, clearcoat: 0.08, clearcoatRoughness: 0.6, sheen: 0.15, sheenColor: new THREE.Color(0x6a6e79), sheenRoughness: 0.7 }
        : { color: 0x18191b, roughness: 0.55, bumpMap: LBAND, bumpScale: 0.4, sheen: 0.6, sheenColor: new THREE.Color(0x6a6e78), sheenRoughness: 0.4, clearcoat: 0.12, clearcoatRoughness: 0.45 },
    ),
    bandPad: new THREE.MeshPhysicalMaterial({ color: 0x121213, roughness: 0.78, bumpMap: LPAD, bumpScale: 0.45, sheen: 0.22, sheenColor: new THREE.Color(0x4a4d55), sheenRoughness: 0.85, envMapIntensity: 0.55 }),
    arm: new THREE.MeshPhysicalMaterial({
      color: 0x1b1c1f, roughness: 0.55, metalness: 0.05, bumpMap: GRAIN, bumpScale: 0.14,
      clearcoat: 0.18, clearcoatRoughness: 0.5, side: THREE.DoubleSide,
    }),
    // Exposed slider: satin, slightly lighter than the arm.
    slider: new THREE.MeshPhysicalMaterial({ color: 0x2c2e33, roughness: 0.4, metalness: 0.5, bumpMap: GRAIN, bumpScale: 0.05, clearcoat: 0.3, clearcoatRoughness: 0.3, side: THREE.DoubleSide }),
    accent: new THREE.MeshPhysicalMaterial({ color: 0xb7714a, roughness: 0.3, metalness: 1, clearcoat: 0.4, clearcoatRoughness: 0.2 }),
    button: new THREE.MeshPhysicalMaterial({ color: 0x202124, roughness: 0.5, metalness: 0.1, clearcoat: 0.2, clearcoatRoughness: 0.4 }),
    iri: new THREE.MeshPhysicalMaterial({ color: 0x101012, roughness: 0.2, metalness: 0.4, clearcoat: 1, clearcoatRoughness: 0.08, iridescence: 1, iridescenceIOR: 1.6, iridescenceThicknessMinimum: 200, iridescenceThicknessMaximum: 600 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.9 }),
    metalDark: new THREE.MeshPhysicalMaterial({ color: 0x1d1e21, roughness: 0.3, metalness: 0.9 }),
    driver: new THREE.MeshPhysicalMaterial({ color: 0x9aa0ab, roughness: 0.35, metalness: 0.6, clearcoat: 0.6, iridescence: 0.25 }),
    magnet: new THREE.MeshStandardMaterial({ color: 0x55585f, roughness: 0.3, metalness: 1 }),
    metal: new THREE.MeshPhysicalMaterial({ color: 0x34363b, roughness: 0.38, metalness: 0.8, clearcoat: 0.25 }),
  };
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
  const shellPart = side === "R" ? "touch" : "controls";

  // Cup wall: extruded outline, tapered toward the outer face.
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

  // Face disc: set into the outer face inside a dark groove.
  const faceK = taperAt(OUTER_Z);
  const fk = faceK * C.faceFrac;
  const ringW = C.ring;
  const baseZ = OUTER_Z + 0.002;
  const discGeo = discOf(fn, fk - ringW * 0.5, fk - ringW * 0.5, (k) => baseZ + 0.003 + C.dome * (1 - k * k), { rings: 14 });
  const disc = reg(new THREE.Mesh(discGeo, role(M.face.clone(), "face")), shellPart);
  shellGroup.add(disc);
  const ringShape = shapeOf(fn, fk, fk);
  ringShape.holes.push(shapeOf(fn, fk - ringW, fk - ringW));
  const faceRing = reg(new THREE.Mesh(new THREE.ExtrudeGeometry(ringShape, { depth: 0.004, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.004, bevelSegments: 1, curveSegments: 40 }), role(M.accent.clone(), "accent")), shellPart);
  faceRing.position.z = baseZ - 0.002;
  shellGroup.add(faceRing);

  // Right cup: the face is the touch sensor .
  let touch = null;
  if (side === "R" && V.touch) {
    touch = new THREE.Mesh(
      ovalDisc(C.a * (fk - ringW) - 0.006, C.b * (fk - ringW) - 0.006, C.n, (x, y) => baseZ + 0.003 + C.dome * Math.max(0, 1 - x * x - y * y) + 0.004, { rings: 20 }),
      touchPanelMaterial(),
    );
    touch.userData.part = "touch";
    touch.userData.side = 1;
    touch.renderOrder = 2;
    shellGroup.add(touch);
  }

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

  // A dark groove (and for the ULT Wear a proud lip) running round the wall: where the two shells meet.
  {
    const zz = OUTER_Z * C.seam, k = taperAt(zz);
    const ka = ((EDGE_A + 0.002) / C.a) * k, kb = ((EDGE_B + 0.002) / C.b) * k;
    const groove = reg(new THREE.Mesh(sweep(loopOf(fn, ka, kb), { steps: 240, around: 10, width: () => 0.008, thick: () => 0.006, n: 3 }), M.groove.clone()), shellPart);
    groove.position.z = zz;
    shellGroup.add(groove);
    if (C.step) {
      const z2 = OUTER_Z * (C.seam + 0.12), k2 = taperAt(z2);
      const lip = reg(new THREE.Mesh(sweep(loopOf(fn, ((EDGE_A + 0.0) / C.a) * k2, ((EDGE_B + 0.0) / C.b) * k2), { steps: 240, around: 10, width: () => 0.008, thick: () => 0.012, n: 3 }), M.groove.clone()), shellPart);
      lip.position.z = z2;
      shellGroup.add(lip);
    }
  }

  // Microphone openings: tiny holes on the upper rim; 
  const micMat = new THREE.MeshStandardMaterial({ color: 0x020202, roughness: 1, emissive: new THREE.Color(0x000000) });
  const mics = [];
  const holeGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.01, 14).rotateZ(Math.PI / 2);
  const mic = (t, zz, ringed) => {
    const m = reg(new THREE.Mesh(holeGeo, micMat), "mics");
    place(m, t, zz, 0.0);
    mics.push(m);
    if (ringed) {
      const r = reg(new THREE.Mesh(new THREE.TorusGeometry(0.0115, 0.0028, 8, 20).rotateY(Math.PI / 2), role(M.accent.clone(), "accent")), "mics");
      place(r, t, zz, 0.003);
    }
  };

  // Controls on the rim.
  const rimZ = OUTER_Z * 0.5;
  let led = null;
  const ctrl = {};
  const pill = (w, h, d, r = 0.01) => reg(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), role(M.button.clone(), "button")), "controls");
  const roundBtn = (r, h = 0.016) => reg(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 28).rotateZ(Math.PI / 2), role(M.button.clone(), "button")), "controls");
  const usbC = (t, zz = rimZ) => {
    const usb = place(new THREE.Mesh(new RoundedBoxGeometry(0.014, 0.07, 0.024, 2, 0.007), M.dark), t, zz, 0.0);
    usb.userData.part = "controls";
    return usb;
  };
  const jack = (t, zz = rimZ) => {
    const j = place(new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.012, 20).rotateZ(Math.PI / 2), M.dark), t, zz, 0.0);
    j.userData.part = "controls";
    return j;
  };
  const dot = (t, zz = rimZ, r = 0.0065) => {
    const l = place(new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false })), t, zz, 0.002);
    l.userData.part = "controls";
    return l;
  };
  const smallHole = (t, zz = rimZ) => { const m = reg(new THREE.Mesh(holeGeo, micMat), "mics"); place(m, t, zz, 0); mics.push(m); };

  mic(1.2, OUTER_Z * 0.45); mic(1.0, OUTER_Z * 0.45);
  if (side === "L") {
    // Power and noise-control buttons on the lower rear rim, the status light between them and the 3.5 mm-free edge.
    ctrl.nc = place(pill(0.022, 0.085, 0.045), -2.0, rimZ);
    ctrl.power = place(pill(0.022, 0.06, 0.045), -1.66, rimZ);
    led = dot(-1.45);
    smallHole(-0.8);
  } else {
    ctrl.usb = usbC(-1.55);
    smallHole(-1.25);
    smallHole(-1.9);
  }
  if (led) led.userData.part = "controls";

  // Trim between the cup wall and the pad holder.
  const seamGroup = new THREE.Group();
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
    group: g, shellGroup, seamGroup, driverGroup, cushionGroup, fabricGroup, led, mics, micMat, ctrl, fn, wallAt, taperAt, touch,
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

export function createHuaweiStudio(finish = "black") {
  const variant = "huawei-studio";
  const finishes = FINISHES;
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
  /* ---------------- headband and arms: one smooth arc from cup to cup (headband-arc.js) ---------------- */
  const F = V.frame;
  const { headband, padGroup, arms } = buildHeadbandArc({
    frame: F, cup: V.cup, band: V.band, arm: V.arm, reg,
    materials: {
      band: role(M.band.clone(), "band"), bandPad: role(M.bandPad.clone(), "bandPad"),
      arm: V.arm.metal ? role(M.slider.clone(), "slider") : role(M.arm.clone(), "arm"),
    },
  });
  root.add(headband);

  /* ---------------- per side: arm and cup ---------------- */
  const sides = {};
  for (const side of ["L", "R"]) {
    const dir = side === "R" ? 1 : -1;
    const sideGroup = new THREE.Group();
    root.add(sideGroup);
    const cup = buildCup(side, V, M, partMats);
    const { upper, lower, apos, armBase } = arms[side];
    sideGroup.add(upper);

    // Mount: the lower arm plus the cup; slides down to extend and turns to fold flat.
    const mount = new THREE.Group();
    mount.position.copy(apos);
    sideGroup.add(mount);
    mount.add(lower);

    // Cup, tilted so its bottom tucks in toward the head.
    const tiltGroup = new THREE.Group();
    tiltGroup.position.set(dir * F.cupX - apos.x, F.cupY - apos.y, -apos.z);
    tiltGroup.rotation.z = -dir * F.tilt;
    cup.group.rotation.y = dir * Math.PI / 2;
    tiltGroup.add(cup.group);
    mount.add(tiltGroup);
    // Noise-field frame: x along the cup axis, y up, z front/back.
    const shieldAnchor = new THREE.Object3D();
    shieldAnchor.rotation.y = -Math.PI / 2;
    shieldAnchor.position.set(0, 0, 0.1);
    cup.group.add(shieldAnchor);
    sides[side] = { ...cup, dir, sideGroup, mount, tiltGroup, shieldAnchor, shieldSize: V.shield, armBase, apos };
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
  const topY = F.topY;
  const cs = V.ctrlSide, os = cs === "L" ? "R" : "L";
  const touchSide = sides.R;

  /* ---------------- finishes ---------------- */
  const finishOrder = Object.keys(finishes);
  let currentFinish = finishOrder[0];
  function setFinish(name) {
    const f = finishes[name] || finishes[finishOrder[0]];
    currentFinish = finishes[name] ? name : finishOrder[0];
    api.finish = currentFinish;
    const hex = { wall: f.wall, face: f.face, band: f.band, bandPad: f.bandPad, pad: f.pad, arm: f.arm, slider: f.slider, accent: f.accent, button: f.button };
    root.traverse((o) => {
      const r = o.isMesh && o.material && o.material.userData && o.material.userData.role;
      if (r && hex[r] != null) o.material.color.setHex(hex[r]);
    });
  }

  const api = {
    root,
    sides,
    parts: partMats,
    touchPanel: touchSide.touch || null,
    touchPanels: touchSide.touch ? [touchSide.touch] : [],
    gestureMode: "swipe",
    pickables: [],
    accent: new THREE.Color(0x5aa9ff),
    hover: null,
    baseY: 0.05,
    anchors: {
      touch: () => sides.R.shellGroup.localToWorld(Vv(0, 0.1, sides.R.outerZ)),
      controls: () => {
        const w = sides[cs].wallAt(-Math.PI / 2 - 0.2, sides[cs].OUTER_Z * 0.5, 0.03);
        return sides[cs].shellGroup.localToWorld(Vv(w.pos.x, w.pos.y, sides[cs].OUTER_Z * 0.5));
      },
      mics: () => sides[os].shellGroup.localToWorld(Vv(0.0, sides[os].edgeB * 0.82, sides[os].OUTER_Z * 0.5)),
      cushion: () => sides.L.cushionGroup.localToWorld(Vv(0, sides.L.edgeB - 0.05, -0.05)),
      headband: () => Vv(0, topY + 0.05, 0).applyMatrix4(root.matrixWorld),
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
    ripple(uv, time) { if (api.touchPanel) api.touchPanel.material.uniforms.uRipple.value.set(uv.x, uv.y, time); },
    /** dx, dy: swipe direction in panel UV space (e.g. 0,1 = up). */
    swipe(dx, dy, time) { if (api.touchPanel) api.touchPanel.material.uniforms.uSwipe.value.set(dx, dy, 0, time); },
    get exploded() { return explode; },

    update(dt, t, s) {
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
        // The CH720N's cups only swivel a little; the others turn flat to fold.
        sd.mount.rotation.y = -dir * swivel * (V.fold ? Math.PI / 2 : 0.25) + dir * 0.1 * e;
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

      if (api.touchPanel) {
        const u = api.touchPanel.material.uniforms;
        u.uTime.value = t;
        u.uColor.value.copy(api.accent);
        u.uHoverAmt.value += ((api.hover === "touch" ? 1 : 0) - u.uHoverAmt.value) * k;
        u.uEnabled.value += (((s && s.touchPanel) ? 1 : 0.15) - u.uEnabled.value) * k;
      }

      micGlow += (micTarget - micGlow) * k;
      const mg = micGlow * (0.55 + 0.45 * Math.sin(t * 5));
      for (const side of ["L", "R"]) sides[side].micMat.emissive.copy(api.accent).multiplyScalar(mg * 1.6);

      const led = sides.L.led;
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
