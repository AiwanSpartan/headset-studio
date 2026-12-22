// Procedural JBL headphones (no logos or text), built from product photos:
//   "jbl-tour-one"  Tour One M3: egg-shaped soft-touch cups with a glossy face plate, wide padded band, flat sliders.
//   "jbl-live-over" Live 780NC / 770NC: round "hockey puck" cups with a metal rim and a satin disc, fabric-wrapped band.
//   "jbl-tune-over" Tune 780NC / 770NC: round satin cups with a recessed disc, flat plastic band, big soft pads.
//   "jbl-tune-on"   Tune 680NC / 670NC: small round on-ear cups with a ribbed rim and a thin flat band.
// One parametric builder with the same API as createHeadphones() (headphones.js). The band is one smooth arc that is
// widest a little above the hinges and curves inward into the cups (a horseshoe), and the whole cup assembly tilts
// with the arc so the cups tuck in toward the head.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { oval, ovalShape, ovalDisc, padSeams, sweep, touchPanelMaterial } from "./headphones.js";
import { grainTexture, leatherTexture } from "./textures.js";

/* ------------------------------------------------------------------ textures */

let CLOTH = null, WEAVE = null;
/** Dark acoustic mesh over the driver (no lettering). */
function clothTexture() {
  if (CLOTH) return CLOTH;
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#0b0b0d";
  g.fillRect(0, 0, 256, 256);
  g.strokeStyle = "rgba(255,255,255,0.05)";
  for (let i = -256; i < 512; i += 5) {
    g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 256, 256); g.stroke();
    g.beginPath(); g.moveTo(i, 256); g.lineTo(i + 256, 0); g.stroke();
  }
  CLOTH = new THREE.CanvasTexture(c);
  CLOTH.colorSpace = THREE.SRGBColorSpace;
  CLOTH.anisotropy = 8;
  return CLOTH;
}

/** Woven fabric (bump only) for the Live headband. */
function weaveTexture() {
  if (WEAVE) return WEAVE;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  g.fillStyle = "#808080";
  g.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 4) {
    for (let x = 0; x < 128; x += 4) {
      const over = ((x + y) / 4) % 2 === 0;
      g.fillStyle = over ? "#c4c4c4" : "#4a4a4a";
      g.fillRect(x, y, 4, 3);
    }
  }
  WEAVE = new THREE.CanvasTexture(c);
  WEAVE.wrapS = WEAVE.wrapT = THREE.RepeatWrapping;
  WEAVE.colorSpace = THREE.NoColorSpace;
  WEAVE.repeat.set(8, 2);
  return WEAVE;
}

const GRAIN = grainTexture();
const LEATHER = leatherTexture();

/* ------------------------------------------------------------------ variants */

// Units match headphones.js (the XM6 cup is 0.66 x 0.9). Finish colours are hex numbers per material role.
const VARIANTS = {
  "jbl-tour-one": {
    label: "JBL Tour One M3",
    face: "tour",
    touch: true, // capacitive plate on the right cup (volume rocker on the left, power slider + action button on the right)
    cup: { a: 0.35, b: 0.465, n: 2.5, depth: 0.16, bevel: 0.09, bevelSize: 0.06, taper: 0.1, egg: 0.06, dome: 0.014 },
    pad: { depth: 0.17, width: 0.19, n: 2.6 },
    band: { rx: 0.95, ry: 0.9, cy: 0.42, delta: 0.36, n: 2.3, wCrown: 0.2, wEnd: 0.125, thick: 0.1, padW: 0.17, padT: 0.05, style: "leather", stitch: true },
    slider: { w: 0.085, t: 0.016, mat: "slider", sleeve: [0.12, 0.125], notches: 4 },
    drop: 0.27,
    buttons: {
      L: [{ kind: "rocker", u: -0.5 }],
      R: [{ kind: "slide", u: -0.4 }, { kind: "pill", u: -0.85 }],
    },
    ledU: -1.15, ledSide: "R", usbU: -1.57, usbSide: "R",
    inlay: true, // slim glossy inlay on the cup face
    finishes: {
      black: { label: "Black", shell: 0x1b1b1e, face: 0x222226, accent: 0x34353a, band: 0x1a1a1d, cushion: 0x141416, slider: 0x2b2c31 },
      blue: { label: "Blue", shell: 0x1b2742, face: 0x22304f, accent: 0x9d8a63, band: 0x1a2440, cushion: 0x131b30, slider: 0x2a3552 },
      champagne: { label: "Champagne", shell: 0x9a8b74, face: 0xa5977f, accent: 0x6e624f, band: 0x8f8069, cushion: 0x6c6150, slider: 0x7d7059 },
    },
  },
  "jbl-live-over": {
    label: "JBL Live 780NC",
    face: "live",
    touch: true,
    cup: { a: 0.405, b: 0.425, n: 2.05, depth: 0.17, bevel: 0.09, bevelSize: 0.06, taper: 0.07, egg: 0, dome: 0.02 },
    pad: { depth: 0.18, width: 0.2, n: 2.3 },
    band: { rx: 0.96, ry: 0.9, cy: 0.42, delta: 0.36, n: 2.25, wCrown: 0.17, wEnd: 0.115, thick: 0.1, padW: 0.15, padT: 0.048, style: "fabric", stitch: false },
    slider: { w: 0.075, t: 0.014, mat: "accent", sleeve: [0.1, 0.12], notches: 4 },
    drop: 0.27,
    buttons: {
      L: [{ kind: "rocker", u: -0.5 }],
      R: [{ kind: "slide", u: -0.4 }, { kind: "pill", u: -0.85 }],
    },
    ledU: -1.15, ledSide: "R", usbU: -1.57, usbSide: "R",
    finishes: {
      black: { label: "Black", shell: 0x1d1d20, face: 0x28282c, accent: 0x777a82, band: 0x1c1c1f, cushion: 0x151517, slider: 0x4a4c52 },
      white: { label: "White", shell: 0xd9dadd, face: 0xe4e5e8, accent: 0xb5b7bd, band: 0xd0d1d5, cushion: 0xdcdde0, slider: 0xb5b7bd },
      blue: { label: "Blue", shell: 0x2d3d62, face: 0x384a74, accent: 0x9aa6bf, band: 0x2a3858, cushion: 0x222d49, slider: 0x9aa6bf },
      sand: { label: "Sandstone", shell: 0xc7774f, face: 0xd18559, accent: 0xd6a37b, band: 0xc0704a, cushion: 0xb9683f, slider: 0xd6a37b },
    },
  },
  "jbl-tune-over": {
    label: "JBL Tune 780NC",
    face: "tune",
    touch: false, // no touch surface: every control is a button on the right cup
    cup: { a: 0.385, b: 0.42, n: 2.1, depth: 0.17, bevel: 0.09, bevelSize: 0.06, taper: 0.08, egg: 0.03, dome: 0.016 },
    pad: { depth: 0.18, width: 0.2, n: 2.4 },
    band: { rx: 0.96, ry: 0.9, cy: 0.42, delta: 0.35, n: 2.25, wCrown: 0.16, wEnd: 0.115, thick: 0.085, padW: 0.15, padT: 0.05, style: "plastic", stitch: false },
    slider: { w: 0.07, t: 0.016, mat: "slider", sleeve: [0.1, 0.12], notches: 4 },
    drop: 0.27,
    buttons: {
      R: [{ kind: "rocker", u: -2.3 }, { kind: "slide", u: -0.5 }, { kind: "pill", u: -0.9 }],
      L: [],
    },
    ledU: -1.25, ledSide: "R", usbU: -1.57, usbSide: "R",
    badge: true, // blank raised badge on the face (where the maker's mark would be, left empty)
    finishes: {
      black: { label: "Black", shell: 0x212124, face: 0x2a2a2e, accent: 0x303034, band: 0x1f1f22, cushion: 0x161618, slider: 0x2a2a2e },
      white: { label: "White", shell: 0xdddee0, face: 0xe6e7e9, accent: 0xc7c8cc, band: 0xd6d7da, cushion: 0xdcddde, slider: 0xc3c4c8 },
      blue: { label: "Blue", shell: 0x2f4a7d, face: 0x39578f, accent: 0x3a5a94, band: 0x2c4572, cushion: 0x243a60, slider: 0x2f4a7d },
      beige: { label: "Beige", shell: 0xcdb98e, face: 0xd8c59d, accent: 0xb9a57b, band: 0xc4b087, cushion: 0xb8a57d, slider: 0xb9a57b },
    },
  },
  "jbl-tune-on": {
    label: "JBL Tune 680NC",
    face: "tuneOn",
    touch: false,
    cup: { a: 0.28, b: 0.31, n: 2.05, depth: 0.1, bevel: 0.06, bevelSize: 0.05, taper: 0.07, egg: 0.02, dome: 0.016 },
    pad: { depth: 0.11, width: 0.15, n: 2.2 },
    band: { rx: 0.84, ry: 0.8, cy: 0.37, delta: 0.36, n: 2.25, wCrown: 0.13, wEnd: 0.1, thick: 0.07, padW: 0.12, padT: 0.04, style: "plastic", stitch: false },
    slider: { w: 0.06, t: 0.014, mat: "slider", sleeve: [0.08, 0.1], notches: 3 },
    drop: 0.21,
    buttons: {
      R: [{ kind: "pill", u: -0.45 }, { kind: "pill", u: -0.8 }, { kind: "pill", u: -1.15 }],
      L: [],
    },
    ribs: [-2.95, -1.95],
    ledU: -0.15, ledSide: "R", usbU: -1.57, usbSide: "R",
    badge: true,
    finishes: {
      black: { label: "Black", shell: 0x1f1f22, face: 0x28282c, accent: 0x2d2d31, band: 0x1d1d20, cushion: 0x171719, slider: 0x28282c },
      white: { label: "White", shell: 0xe0e1e3, face: 0xe9eaec, accent: 0xcbccd0, band: 0xd9dadd, cushion: 0xdddee0, slider: 0xc6c7cb },
      blue: { label: "Blue", shell: 0x2e4f93, face: 0x385ba3, accent: 0x34559a, band: 0x2b4888, cushion: 0x233d73, slider: 0x2e4f93 },
      purple: { label: "Purple", shell: 0xa79ad3, face: 0xb3a7dc, accent: 0x9d90c9, band: 0x9f93cc, cushion: 0x9084bd, slider: 0x9d90c9 },
    },
  },
};

export const JBL_SCENES = Object.keys(VARIANTS);

/* ------------------------------------------------------------------ materials */

function makeMaterials(V) {
  const tagged = [];
  const tag = (m, role) => { m.userData.role = role; tagged.push(m); return m; };
  const live = V.face === "live";
  const tune = V.face === "tune" || V.face === "tuneOn";
  const soft = V.face === "tour";
  const factory = {
    shell: () => new THREE.MeshPhysicalMaterial({
      color: 0x1f1f22, roughness: soft ? 0.66 : live ? 0.52 : 0.5, metalness: 0, clearcoat: soft ? 0.12 : tune ? 0.3 : 0.22,
      clearcoatRoughness: soft ? 0.65 : 0.4, bumpMap: GRAIN, bumpScale: soft ? 0.22 : 0.12,
      sheen: 0.15, sheenColor: new THREE.Color(0x707684), sheenRoughness: 0.7,
    }),
    face: () => new THREE.MeshPhysicalMaterial({
      color: 0x28282c, roughness: soft ? 0.34 : live ? 0.4 : 0.36, metalness: live ? 0.25 : 0, clearcoat: soft ? 0.55 : live ? 0.35 : 0.5, clearcoatRoughness: 0.22,
    }),
    accent: () => new THREE.MeshPhysicalMaterial({ color: 0x5b5d63, roughness: live ? 0.38 : 0.38, metalness: live ? 0.65 : 0.4, clearcoat: 0.3 }),
    slider: () => new THREE.MeshPhysicalMaterial({ color: 0x2b2c31, roughness: soft ? 0.4 : 0.45, metalness: soft ? 0.75 : 0.25, clearcoat: 0.25 }),
    cushion: () => new THREE.MeshPhysicalMaterial({
      color: 0x151518, roughness: 0.6, bumpMap: LEATHER, bumpScale: 0.7,
      sheen: 0.6, sheenColor: new THREE.Color(0x60646f), sheenRoughness: 0.4, clearcoat: 0.1, clearcoatRoughness: 0.5,
    }),
    band: () => {
      const fabric = V.band.style === "fabric";
      return new THREE.MeshPhysicalMaterial({
        color: 0x1a1a1d, roughness: fabric ? 0.95 : V.band.style === "plastic" ? 0.55 : 0.78,
        bumpMap: fabric ? weaveTexture() : V.band.style === "plastic" ? GRAIN : LEATHER, bumpScale: fabric ? 0.9 : V.band.style === "plastic" ? 0.12 : 0.32,
        sheen: fabric ? 0.7 : 0.22, sheenColor: new THREE.Color(0x5c606b), sheenRoughness: 0.8, clearcoat: V.band.style === "plastic" ? 0.2 : 0,
      });
    },
  };
  const make = (role) => tag(factory[role](), role);
  return {
    make,
    tagged,
    seam: new THREE.MeshPhysicalMaterial({ color: 0x08080a, roughness: 0.5, clearcoat: 0.4, clearcoatRoughness: 0.3 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.9 }),
    hinge: new THREE.MeshPhysicalMaterial({ color: 0x2b2c30, roughness: 0.3, metalness: 0.9 }),
    metal: new THREE.MeshPhysicalMaterial({ color: 0x34363b, roughness: 0.38, metalness: 0.8, clearcoat: 0.25 }),
    driver: new THREE.MeshPhysicalMaterial({ color: 0x9aa0ab, roughness: 0.35, metalness: 0.6, clearcoat: 0.6, iridescence: 0.25 }),
    magnet: new THREE.MeshStandardMaterial({ color: 0x55585f, roughness: 0.3, metalness: 1 }),
  };
}

/* ------------------------------------------------------------------ cup */

/** Average the normals of vertices that share a position (an extrusion is unindexed, so it would shade in facets). */
function smoothNormals(geo) {
  geo.computeVertexNormals();
  const pos = geo.attributes.position, nor = geo.attributes.normal;
  const sum = new Map();
  const key = (i) => `${Math.round(pos.getX(i) * 2e4)},${Math.round(pos.getY(i) * 2e4)},${Math.round(pos.getZ(i) * 2e4)}`;
  for (let i = 0; i < pos.count; i++) {
    const k = key(i);
    const a = sum.get(k) || [0, 0, 0];
    a[0] += nor.getX(i); a[1] += nor.getY(i); a[2] += nor.getZ(i);
    sum.set(k, a);
  }
  for (let i = 0; i < pos.count; i++) {
    const a = sum.get(key(i));
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    nor.setXYZ(i, a[0] / l, a[1] / l, a[2] / l);
  }
  return geo;
}

/** Closed planar loop usable by sweep(). */
function loop(a, b, n) {
  const pts = [];
  for (let i = 0; i < 200; i++) { const p = oval(a, b, n, (i / 200) * Math.PI * 2); pts.push(new THREE.Vector3(p.x, p.y, 0)); }
  const c = new THREE.CatmullRomCurve3(pts, true, "centripetal");
  return { getPoint: (s) => c.getPoint(s % 1), getTangent: (s) => c.getTangent(s % 1) };
}

function buildCup(side, V, M, partMats) {
  const dir = side === "R" ? 1 : -1;
  const C = V.cup;
  const EDGE_A = C.a + C.bevelSize, EDGE_B = C.b + C.bevelSize;
  const OUTER_Z = C.depth + 2 * C.bevel;
  const taperAt = (z) => 1 - C.taper * Math.max(0, Math.min(1, z / OUTER_Z)) ** 1.6;
  const skewX = (x, y) => x * (1 + C.egg * y / EDGE_B); // the egg shape: wider at the top
  const skew = (geo) => {
    if (!C.egg) return geo;
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) p.setX(i, skewX(p.getX(i), p.getY(i)));
    geo.computeVertexNormals();
    return geo;
  };

  const g = new THREE.Group();
  g.name = "cup" + side;
  const reg = (mesh, part) => {
    mesh.userData.part = part;
    mesh.castShadow = true;
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const m of mats) (partMats[part] ||= new Set()).add(m);
    return mesh;
  };
  const shellPart = side === "R" ? "touch" : "controls";

  // Housing: extruded outline, tapered toward the outer face and gently domed.
  const shellGeo = new THREE.ExtrudeGeometry(ovalShape(C.a, C.b, C.n), {
    depth: C.depth, bevelEnabled: true, bevelThickness: C.bevel, bevelSize: C.bevelSize, bevelSegments: 14, curveSegments: 16,
  });
  shellGeo.translate(0, 0, C.bevel);
  const p = shellGeo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const z = p.getZ(i);
    const k = taperAt(z);
    const x = p.getX(i) * k, y = p.getY(i) * k;
    let nz = z;
    if (z > OUTER_Z * 0.6) {
      const r2 = (x / (EDGE_A * k)) ** 2 + (y / (EDGE_B * k)) ** 2;
      nz = z + C.dome * Math.max(0, 1 - r2) * ((z - OUTER_Z * 0.6) / (OUTER_Z * 0.4));
    }
    p.setXYZ(i, skewX(x, y), y, nz);
  }
  smoothNormals(shellGeo);
  const shell = reg(new THREE.Mesh(shellGeo, M.make("shell")), shellPart);
  shell.name = "shell";
  const shellGroup = new THREE.Group();
  shellGroup.add(shell);
  g.add(shellGroup);

  const faceK = taperAt(OUTER_Z);
  const faceZ = (x, y) => OUTER_Z + C.dome * Math.max(0, 1 - x * x - y * y);
  const FA = C.a * faceK, FB = C.b * faceK;
  const put = (geo, mat, z, part = shellPart) => {
    const m = reg(new THREE.Mesh(skew(geo), mat), part);
    m.position.z = z;
    shellGroup.add(m);
    return m;
  };

  // Face treatment per family.
  const ringGeo = (k, w, t, n = 2.2) => sweep(loop(FA * k, FB * k, C.n), { steps: 200, around: 16, width: () => w, thick: () => t, n });
  if (V.face === "tour") {
    // Chamfered frame, a glossy plate set into the soft-touch housing with a hairline groove, and a matte centre pad.
    put(ringGeo(0.975, 0.02, 0.02, 2.2), M.make("accent"), OUTER_Z + 0.004);
    put(ovalDisc(FA * 0.93, FB * 0.93, C.n, (x, y) => faceZ(x * 0.93, y * 0.93) + 0.003, { rings: 18 }), M.make("face"), 0);
    put(ringGeo(0.935, 0.012, 0.007, 2), M.seam, faceZ(0.93, 0) - 0.001);
    put(ovalDisc(FA * 0.6, FB * 0.6, C.n, (x, y) => faceZ(x * 0.6, y * 0.6) + 0.0055, { rings: 10 }), M.make("shell"), 0);
    put(ringGeo(0.61, 0.01, 0.005, 2), M.seam, faceZ(0.6, 0) + 0.0025);
  } else if (V.face === "live") {
    // Metal rim standing proud of the face, a stepped inner ring and a satin disc inside it.
    put(ovalDisc(FA * 0.9, FB * 0.9, C.n, (x, y) => faceZ(x * 0.9, y * 0.9) + 0.004, { rings: 16 }), M.make("face"), 0);
    put(ringGeo(0.935, 0.026, 0.03, 2.4), M.make("accent"), OUTER_Z + 0.006);
    put(ringGeo(0.985, 0.012, 0.01, 2), M.seam, OUTER_Z * 0.55);
    put(ringGeo(0.875, 0.01, 0.006, 2), M.seam, faceZ(0.87, 0) + 0.004);
    put(ovalDisc(FA * 0.5, FB * 0.5, C.n, (x, y) => faceZ(x * 0.5, y * 0.5) + 0.0065, { rings: 8 }), M.make("shell"), 0);
  } else {
    // Tune: a satin disc inside a raised lip, with a hairline step and a ring of fine ridges on the lip.
    const k = V.face === "tuneOn" ? 0.9 : 0.84;
    put(ovalDisc(FA * k, FB * k, C.n, (x, y) => faceZ(x * k, y * k) + 0.003, { rings: 16 }), M.make("face"), 0);
    put(ringGeo(k + 0.025, 0.028, 0.02, 2.2), M.make("shell"), OUTER_Z + 0.006);
    put(ringGeo(k - 0.01, 0.014, 0.008, 2), M.seam, OUTER_Z + 0.004);
    put(ringGeo(k + 0.075, 0.012, 0.012, 2), M.seam, OUTER_Z * 0.78);
  }

  // Edge point on the tapered housing. u: angle from the back of the headset, up and down mirrored for the left cup.
  const edgeAt = (u, zz, grow = 0) => {
    const t = dir > 0 ? u : Math.PI - u;
    const k = taperAt(zz);
    const q = oval(EDGE_A * k + grow, EDGE_B * k + grow, C.n, t);
    const nrm = new THREE.Vector2(Math.cos(t) / (C.a ** 0.6), Math.sin(t) / (C.b ** 0.6)).normalize();
    return { x: skewX(q.x, q.y), y: q.y, nrm, t };
  };

  // Right cup: the outer face is the touch sensor on the Tour One and Live. The Tune models have none, so their
  // pick target is an invisible disc (same API, no grid drawn).
  let touch = null;
  if (side === "R") {
    touch = new THREE.Mesh(
      skew(ovalDisc((C.a - 0.02) * faceK, (C.b - 0.02) * faceK, C.n, (x, y) => faceZ(x * 0.9, y * 0.9) + 0.006, { rings: 20 })),
      touchPanelMaterial(),
    );
    if (!V.touch) touch.material.visible = false;
    touch.userData.part = "touch";
    touch.userData.side = 1;
    touch.renderOrder = 2;
    shellGroup.add(touch);
  }

  // Microphone pinholes: two on the face, a row of three on the top edge and a feedback mic by the bottom.
  const micMat = new THREE.MeshStandardMaterial({ color: 0x020202, roughness: 1, emissive: new THREE.Color(0x000000) });
  const mics = [];
  const slotGeo = new THREE.CylinderGeometry(0.0085, 0.0085, 0.012, 14).rotateX(Math.PI / 2);
  for (const t of [1.2, -1.95]) {
    const q = oval(C.a * 0.93 * faceK, C.b * 0.95 * faceK, C.n, t);
    const m = reg(new THREE.Mesh(slotGeo, micMat), "mics");
    m.position.set(skewX(q.x, q.y), q.y, faceZ(q.x / (C.a * faceK), q.y / (C.b * faceK)) - 0.002);
    shellGroup.add(m); mics.push(m);
  }
  const portGeo = new THREE.CylinderGeometry(0.0075, 0.0075, 0.012, 12);
  const zz = OUTER_Z * 0.5;
  for (const u of [1.15, 1.3, 1.45, 2.5]) {
    const e = edgeAt(u, OUTER_Z * 0.55);
    const m = reg(new THREE.Mesh(portGeo, micMat), "mics");
    m.position.set(e.x, e.y, OUTER_Z * 0.55);
    m.lookAt(e.x * 4, e.y * 4, OUTER_Z * 0.55);
    m.rotateX(Math.PI / 2);
    shellGroup.add(m); mics.push(m);
  }

  // Controls sit on the cup edge. Each has a dark bezel slot so it reads as an inset part.
  const placeOnEdge = (mesh, u, lift = 0.004) => {
    const e = edgeAt(u, zz);
    mesh.position.set(e.x + e.nrm.x * lift, e.y + e.nrm.y * lift, zz);
    mesh.rotation.z = Math.atan2(e.nrm.y, e.nrm.x);
    shellGroup.add(mesh);
    return mesh;
  };
  const rbox = (x, y, z, r = 0.01) => new RoundedBoxGeometry(x, y, z, 3, Math.min(r, x / 2 - 0.0005, y / 2 - 0.0005, z / 2 - 0.0005));
  const bezel = (u, len, wid) => placeOnEdge(new THREE.Mesh(rbox(0.012, len + 0.018, wid + 0.016, 0.008), M.dark), u, 0.0005);
  const btnMat = M.make("shell");
  btnMat.userData.role = "button";
  const buttonOf = (spec) => {
    const root = new THREE.Group();
    const add = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); root.add(m); return m; };
    if (spec.kind === "rocker") {
      add(rbox(0.022, 0.085, 0.056), btnMat, 0, 0.048, 0);
      add(rbox(0.022, 0.085, 0.056), btnMat, 0, -0.048, 0);
      add(new THREE.CylinderGeometry(0.0075, 0.0075, 0.004, 14).rotateZ(Math.PI / 2), M.dark, 0.0105, 0.048, 0);          // raised dot on the upper half
      add(rbox(0.004, 0.0035, 0.02, 0.0015), M.dark, 0.0105, -0.048, 0);                                                 // dash on the lower half
      return { node: root, len: 0.19, wid: 0.056 };
    }
    if (spec.kind === "slide") {
      add(rbox(0.012, 0.15, 0.05, 0.008), M.dark, -0.003, 0, 0);                                                          // track
      add(rbox(0.024, 0.052, 0.042, 0.01), btnMat, 0.001, -0.02, 0);                                                      // sliding nub
      for (const dy of [-0.034, -0.02, -0.006]) add(rbox(0.004, 0.0035, 0.03, 0.0015), M.dark, 0.0125, dy, 0);          // grip ridges
      return { node: root, len: 0.15, wid: 0.05 };
    }
    add(rbox(0.021, 0.085, 0.05), btnMat);
    add(new THREE.CylinderGeometry(0.006, 0.006, 0.004, 14).rotateZ(Math.PI / 2), M.dark, 0.0105, 0, 0);                    // tactile dot
    return { node: root, len: 0.085, wid: 0.05 };
  };
  for (const spec of V.buttons[side] || []) {
    const { node, len, wid } = buttonOf(spec);
    bezel(spec.u, len, wid);
    reg2(node, placeOnEdge(new THREE.Group(), spec.u), "controls");
  }
  function reg2(node, holder, part) {
    holder.add(node);
    node.traverse((o) => { if (o.isMesh) { o.userData.part = part; o.castShadow = true; (partMats[part] ||= new Set()).add(o.material); } });
  }

  // Status LED, and the USB-C port, on the cup that carries them.
  let led = null;
  if (V.ledSide === side) {
    bezel(V.ledU, 0.016, 0.016);
    led = placeOnEdge(new THREE.Mesh(new THREE.SphereGeometry(0.0085, 16, 12), new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false })), V.ledU, 0.0035);
    led.scale.set(0.6, 1, 1);
    led.userData.part = "controls";
  }
  if (V.usbSide === side) {
    const e = V.usbU;
    placeOnEdge(new THREE.Mesh(rbox(0.012, 0.096, 0.038, 0.008), M.metal), e, 0.0005);                                       // metal shroud
    const slot = placeOnEdge(new THREE.Mesh(rbox(0.014, 0.082, 0.026, 0.008), M.dark), e, 0.0025);
    const tongue = placeOnEdge(new THREE.Mesh(rbox(0.008, 0.06, 0.007, 0.002), M.metal), e, 0.0032);
    for (const m of [slot, tongue]) m.userData.part = "controls";
  }

  // Face inlay (Tour One): a slim glossy strip near the front edge.
  if (V.inlay) {
    const inlay = new THREE.Mesh(rbox(0.02, 0.22, 0.012, 0.005), M.make("face"));
    inlay.position.set(-dir * C.a * faceK * 0.74, C.b * faceK * 0.18, faceZ(0.7, 0.2) - 0.0035);
    inlay.rotation.z = dir * 0.12;
    reg(inlay, "controls");
    shellGroup.add(inlay);
  }
  // Blank raised badge on the Tune face (where the mark goes on the real one: left empty).
  if (V.badge) {
    const bg = new THREE.Mesh(new RoundedBoxGeometry(V.face === "tuneOn" ? 0.13 : 0.16, 0.045, 0.007, 2, 0.003), M.make("shell"));
    bg.position.set(0, 0, OUTER_Z + C.dome * 0.9 + 0.003);
    bg.rotation.z = Math.PI / 2 * 0.95;
    reg(bg, shellPart);
    shellGroup.add(bg);
  }
  // Ribbed rim (on-ear Tune).
  if (V.ribs) {
    const [u0, u1] = V.ribs;
    for (let i = 0; i < 11; i++) {
      const rib = placeOnEdge(reg(new THREE.Mesh(rbox(0.02, 0.016, 0.052, 0.006), M.make("shell")), "controls"), u0 + ((u1 - u0) * i) / 10, 0.002);
      rib.position.z = zz + 0.035;
    }
  }

  // Thin dark seam where the housing meets the pad holder.
  const seamShape = ovalShape(EDGE_A + 0.003, EDGE_B + 0.003, C.n);
  seamShape.holes.push(ovalShape(C.a - 0.06, C.b - 0.06, C.n));
  const seam = reg(new THREE.Mesh(skew(new THREE.ExtrudeGeometry(seamShape, { depth: 0.014, bevelEnabled: false, curveSegments: 24 })), M.seam.clone()), shellPart);
  seam.position.z = -0.006;
  const seamGroup = new THREE.Group();
  seamGroup.add(seam);
  g.add(seamGroup);
  // Pad holder: a slightly smaller ring that steps down from the housing to the pad.
  const holder = reg(new THREE.Mesh(skew(sweep(loop(EDGE_A - 0.028, EDGE_B - 0.028, C.n), { steps: 200, around: 16, width: () => 0.04, thick: () => 0.05, n: 2.4 })), M.make("shell")), shellPart);
  holder.position.z = -0.014;
  seamGroup.add(holder);
  if (V.face === "live") {
    // The metal band between the housing and the pad.
    const rim = reg(new THREE.Mesh(skew(sweep(loop(EDGE_A - 0.005, EDGE_B - 0.005, C.n), { steps: 200, around: 16, width: () => 0.02, thick: () => 0.016, n: 2.2 })), M.make("accent")), shellPart);
    rim.position.z = 0.012;
    seamGroup.add(rim);
  }

  // Driver unit (only visible in the exploded view).
  const driverGroup = new THREE.Group();
  const ds = C.a / 0.33;
  const coneProfile = [];
  for (let i = 0; i <= 24; i++) {
    const r = 0.03 + (i / 24) * 0.2;
    coneProfile.push(new THREE.Vector2(r * ds, -0.045 * Math.pow(1 - i / 24, 1.6) + 0.012 * Math.sin((i / 24) * Math.PI * 3) * (i / 24)));
  }
  const cone = reg(new THREE.Mesh(new THREE.LatheGeometry(coneProfile, 64).rotateX(Math.PI / 2), M.driver.clone()), "driver");
  const dome = reg(new THREE.Mesh(new THREE.SphereGeometry(0.035 * ds, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(-Math.PI / 2), M.hinge.clone()), "driver");
  dome.position.z = -0.035;
  const rimD = reg(new THREE.Mesh(new THREE.TorusGeometry(0.235 * ds, 0.012, 12, 80), M.metal.clone()), "driver");
  const magnet = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.07 * ds, 0.07 * ds, 0.05, 40).rotateX(Math.PI / 2), M.magnet.clone()), "driver");
  magnet.position.z = 0.03;
  driverGroup.add(cone, dome, rimD, magnet);
  driverGroup.position.z = 0.06;
  driverGroup.rotation.y = Math.PI;
  g.add(driverGroup);

  // Ear pad: a soft rounded ring swept along the housing outline, flush with its edge.
  const P = V.pad;
  const padGeo = skew(sweep(loop(EDGE_A - P.width / 2 + 0.006, EDGE_B - P.width / 2 + 0.006, C.n), {
    steps: 220, around: 30, width: () => P.depth, thick: () => P.width, n: P.n,
  }));
  const pad = reg(new THREE.Mesh(padGeo, M.make("cushion")), "cushion");
  const pp = padGeo.attributes.position;
  for (let i = 0; i < pp.count; i++) { const z = pp.getZ(i); if (z < -P.depth * 0.25) pp.setZ(i, z - 0.014); }
  padGeo.computeVertexNormals();
  const cushionGroup = new THREE.Group();
  cushionGroup.add(pad); for (const m of padSeams(pad, 30)) cushionGroup.add(reg(m, "cushion"));
  cushionGroup.position.z = -P.depth / 2 - 0.004;
  g.add(cushionGroup);

  // Fabric over the driver, recessed inside the pad (on-ear pads nearly close over it).
  const fabric = new THREE.Mesh(
    skew(ovalDisc(EDGE_A - P.width + 0.01, EDGE_B - P.width + 0.01, C.n, () => 0, { rings: 4 })),
    new THREE.MeshStandardMaterial({ map: clothTexture(), roughness: 1, side: THREE.DoubleSide }),
  );
  fabric.rotation.y = Math.PI;
  fabric.userData.part = "cushion";
  const fabricGroup = new THREE.Group();
  fabricGroup.add(fabric);
  fabricGroup.position.z = -0.03;
  g.add(fabricGroup);

  // Swivel point on top of the housing.
  const stemZ = OUTER_Z * 0.45;
  const topY = EDGE_B * taperAt(stemZ);
  const S = V.slider;
  // Hinge yoke: a round hub into the housing, a collar, and a flat bracket the slider drops into, with two screws.
  // (In this frame +Z is world X, so the bracket's thin side is along Z.)
  const swivel = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.04, 0.05, 28), M.hinge.clone()), "headband");
  swivel.position.set(0, topY + 0.012, stemZ);
  g.add(swivel);
  const collar = reg(new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.007, 10, 36).rotateX(Math.PI / 2), M.make("slider")), "headband");
  collar.position.set(0, topY - 0.008, stemZ);
  g.add(collar);
  const bracketT = S.t + 0.03;
  const bracket = reg(new THREE.Mesh(new RoundedBoxGeometry(S.w + 0.018, 0.06, bracketT, 3, 0.014), M.make("slider")), "headband");
  bracket.position.set(0, topY + 0.058, stemZ);
  g.add(bracket);
  for (const zs of [-1, 1]) for (const xs of [-1, 1]) {
    const screw = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.0065, 0.0065, 0.004, 12).rotateX(Math.PI / 2), M.metal), "headband");
    screw.position.set(xs * S.w * 0.3, topY + 0.058, stemZ + zs * (bracketT / 2));
    g.add(screw);
  }

  // Cup +Z points outward along world X; the swivel stem lines up with the slider.
  g.rotation.y = dir * Math.PI / 2;
  g.position.set(-dir * stemZ, -topY - 0.055, 0);

  return {
    group: g, shellGroup, seamGroup, driverGroup, cushionGroup, fabricGroup, touch, led, mics, micMat,
    outerZ: OUTER_Z + C.dome, edgeA: EDGE_A, edgeB: EDGE_B, stemZ, topY, padDepth: P.depth, outerZRaw: OUTER_Z,
    explode(e) {
      shellGroup.position.z = 0.36 * e;
      seamGroup.position.z = 0.18 * e;
      driverGroup.position.z = 0.06 + 0.04 * e;
      fabricGroup.position.z = -0.03 - 0.16 * e;
      cushionGroup.position.z = -P.depth / 2 - 0.004 - 0.32 * e;
    },
  };
}

/* ------------------------------------------------------------------ assembly */

const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

export function createJblHeadphones(variant = "jbl-tour-one") {
  const V = VARIANTS[variant] || VARIANTS["jbl-tour-one"];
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

  // Headband: ONE smooth arc, widest a little above the hinges, curving inward so the cups tuck toward the head.
  const B = V.band;
  const spow = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e);
  const phi = (u) => Math.PI + B.delta - u * (Math.PI + 2 * B.delta);          // more than a half turn: a horseshoe
  const pointAt = (u) => new THREE.Vector3(B.rx * spow(Math.cos(phi(u)), 2 / B.n), B.cy + B.ry * spow(Math.sin(phi(u)), 2 / B.n), 0);
  const curve = {
    getPoint: pointAt,
    getTangent: (u) => pointAt(Math.min(1, u + 1e-3)).sub(pointAt(Math.max(0, u - 1e-3))).normalize(),
  };
  const end = curve.getPoint(1);       // foot of the right arm
  const endT = curve.getTangent(1);
  const tilt = Math.atan2(-endT.x, -endT.y); // lean of the arm from vertical (inward at the bottom for the right side)
  const crown = (u) => Math.pow(Math.sin(u * Math.PI), 0.8);
  const bandThick = (u) => B.thick * (0.85 + 0.15 * crown(u));
  const bandGeo = sweep(curve, {
    width: (u) => B.wEnd + (B.wCrown - B.wEnd) * crown(u), thick: bandThick, n: 4.2, steps: 220,
  });
  const band = reg(new THREE.Mesh(bandGeo, M.make("band")), "headband");
  const headband = new THREE.Group();
  headband.name = "headband";
  const padGroup = new THREE.Group();
  const U0 = 0.1, U1 = 0.9;
  const padCurve = { getPoint: (u) => curve.getPoint(U0 + (U1 - U0) * u), getTangent: (u) => curve.getTangent(U0 + (U1 - U0) * u) };
  const padThick = (u) => B.padT * (0.4 + 0.6 * Math.pow(Math.sin(u * Math.PI), 0.5));
  // The cushion on the underside sits against the shell (it overlaps it a little), so the two read as one band.
  const underPad = reg(new THREE.Mesh(sweep(padCurve, {
    width: (u) => B.padW * (0.65 + 0.35 * Math.pow(Math.sin(u * Math.PI), 0.4)),
    thick: padThick,
    offset: (u) => -(bandThick(U0 + (U1 - U0) * u) / 2 + padThick(u) / 2 - 0.014), n: 3, steps: 160,
  }), M.make("cushion")), "headband");
  padGroup.add(underPad);
  headband.add(band, padGroup);
  if (B.stitch) {
    const stitch = new THREE.Mesh(sweep({ getPoint: (u) => curve.getPoint(0.07 + 0.86 * u), getTangent: (u) => curve.getTangent(0.07 + 0.86 * u) }, { width: () => 0.006, thick: () => 0.006, offset: () => B.thick * 0.5 + 0.001, n: 2, around: 8 }), M.seam);
    stitch.userData.part = "headband";
    headband.add(stitch);
  }
  root.add(headband);

  const S = V.slider;
  const sides = {};
  for (const side of ["L", "R"]) {
    const dir = side === "R" ? 1 : -1;
    // The arm: sits at the foot of the arc and leans with it.
    const sideGroup = new THREE.Group();
    sideGroup.position.set(dir * end.x, end.y, 0);
    sideGroup.rotation.z = -dir * tilt;

    const sleeve = reg(new THREE.Mesh(new RoundedBoxGeometry(B.thick + 0.026, S.sleeve[1], B.wEnd + 0.012, 4, 0.022), M.make("slider")), "headband");
    sleeve.position.y = -S.sleeve[1] / 2 + 0.035;
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, B.wEnd + 0.016, 20).rotateX(Math.PI / 2), M.metal);
    pin.position.set(0, 0.0, 0);
    sideGroup.add(sleeve, pin);

    const sliderTop = -0.07;
    const mountY = -V.drop;
    const sLen = sliderTop - (mountY - 0.03);
    const slider = reg(new THREE.Mesh(new RoundedBoxGeometry(S.t, sLen, S.w, 3, 0.006), M.make(S.mat)), "headband");
    slider.position.y = sliderTop - sLen / 2;
    sideGroup.add(slider);
    // Notches across both faces of the slider (the size steps), with a small dot beside each.
    const visTop = -S.sleeve[1] + 0.035 - 0.014, visBot = mountY + 0.075;
    for (let i = 0; i < S.notches; i++) {
      const ny = visTop - ((visTop - visBot) * (i + 0.5)) / S.notches;
      {
        const notch = new THREE.Mesh(new RoundedBoxGeometry(S.t + 0.004, 0.005, S.w * 0.78, 1, 0.0015), M.dark);
        notch.position.set(0, ny - slider.position.y, 0);
        slider.add(notch);
        const dot = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, S.t + 0.006, 10).rotateZ(Math.PI / 2), i % 2 ? M.dark : M.metal);
        dot.position.set(0, ny - slider.position.y + 0.012, S.w * 0.28);
        slider.add(dot);
      }
    }

    const mount = new THREE.Group();
    mount.position.y = mountY;
    const cup = buildCup(side, V, M, partMats);
    mount.add(cup.group);
    sideGroup.add(mount);

    // Fitted frame for the noise field: centred on the cup body, x outward, leaning with the arm.
    const shieldAnchor = new THREE.Object3D();
    shieldAnchor.position.set(-dir * cup.stemZ + dir * cup.outerZRaw * 0.42, -cup.topY - 0.055, 0);
    shieldAnchor.rotation.y = dir > 0 ? 0 : Math.PI;
    mount.add(shieldAnchor);
    root.add(sideGroup);
    sides[side] = {
      ...cup, sideGroup, mount, slider, knuckle: sleeve, shieldAnchor, mountY, sliderY: slider.position.y,
      shieldSize: [0.34, V.cup.b * 1.55, V.cup.a * 1.75],
    };
  }

  /* ---------------- finishes ---------------- */
  const api = {
    root,
    sides,
    parts: partMats,
    touchPanel: sides.R.touch,
    touchPanels: [sides.R.touch],
    gestureMode: "swipe",
    pickables: [],
    accent: new THREE.Color(0x5aa9ff),
    hover: null,
    finishes: Object.keys(V.finishes),
    finish: "black",
    credit: null,
    label: V.label,
  };
  function setFinish(name) {
    const F = V.finishes[name] || V.finishes[Object.keys(V.finishes)[0]];
    api.finish = V.finishes[name] ? name : Object.keys(V.finishes)[0];
    for (const m of M.tagged) {
      const c = F[m.userData.role];
      if (c != null && m.color) m.color.set(c);
    }
    // Buttons follow the housing but a touch darker.
    for (const m of M.tagged) if (m.userData.role === "button") m.color.set(F.shell).multiplyScalar(0.8);
  }
  setFinish("black");
  api.setFinish = setFinish;

  // Centre the model for the stage (same framing weight as the other headsets).
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root);
  const baseY = 0.3 - (box.min.y + box.max.y) / 2;
  root.position.y = baseY;
  api.baseY = baseY;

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
  const C = V.cup;

  Object.assign(api, {
    anchors: {
      touch: () => sides.R.shellGroup.localToWorld(Vv(0, 0.1, sides.R.outerZ)),
      controls: () => sides.L.shellGroup.localToWorld(Vv(-0.26, -0.36, sides.L.outerZRaw * 0.5)),
      mics: () => sides.R.shellGroup.localToWorld(Vv(0.06, C.b * 0.8, sides.R.outerZ - 0.02)),
      cushion: () => sides.L.cushionGroup.localToWorld(Vv(0, sides.L.edgeB - 0.05, -0.05)),
      headband: () => Vv(0, B.cy + B.ry + 0.03, 0).applyMatrix4(root.matrixWorld),
      driver: () => sides.R.driverGroup.localToWorld(Vv(0, 0.12, 0)),
    },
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

      headband.position.y = 0.32 * e;
      padGroup.position.y = -0.1 * e;
      for (const side of ["L", "R"]) {
        const sd = sides[side];
        const dir = side === "R" ? 1 : -1;
        sd.sideGroup.position.x = dir * (end.x + 0.34 * e);
        sd.sideGroup.position.y = end.y + 0.1 * e * 0; // the arm stays under the lifted band's foot
        sd.mount.position.y = sd.mountY - 0.06 * extend - 0.08 * e;
        sd.slider.position.y = sd.sliderY - 0.03 * extend - 0.04 * e;
        sd.mount.rotation.y = -dir * swivel * Math.PI / 2 + dir * 0.12 * e;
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
        u.uEnabled.value += ((s.touchPanel ? 1 : 0.15) - u.uEnabled.value) * k;
      }

      micGlow += (micTarget - micGlow) * k;
      const mg = micGlow * (0.55 + 0.45 * Math.sin(t * 5));
      for (const side of ["L", "R"]) sides[side].micMat.emissive.copy(api.accent).multiplyScalar(mg * 1.6);

      const led = sides.R.led || sides.L.led;
      let on = 0;
      if (ledMode === "connected") { const c = t % 4; on = (c < 0.12 || (c > 0.3 && c < 0.42)) ? 1 : 0; }
      else if (ledMode === "pairing") on = Math.sin(t * 14) > 0 ? 1 : 0;
      else if (ledMode === "charging") on = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2));
      else if (ledMode === "idle") on = 0.25;
      led.material.color.copy(ledColor).multiplyScalar(on * 4);
    },
  });

  root.traverse((o) => { if (o.isMesh && o.userData.part) api.pickables.push(o); });
  return api;
}
