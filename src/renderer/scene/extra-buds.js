// Apple, Sennheiser and EarFun earbuds (no logos or text), built on the stem-bud engine in xiaomi-buds.js from published
// dimensions and product descriptions (one unit is about 44 mm):
//   "apple-airpods-pro"      AirPods Pro: bud 30.9 x 19.2 x 27.0 mm, round white stem with a metal foot, silicone tips,
//                            a black vent oval on top; a wide pill case 62.2 x 47.2 x 21.8 mm with one light on the front.
//   "apple-airpods"          AirPods 4: the open design (no tips), bud 30.2 x 18.3 x 18.1 mm, case 50.1 x 46.2 x 21.2 mm.
//   "sennheiser-momentum-tw" Momentum True Wireless 4: a compact bud (20 x 26 x 18 mm) with a flat metal faceplate, no stem;
//                            a fabric-covered case 70.1 x 44.6 x 34.8 mm.
//   "earfun-air"             EarFun Air Pro 4 / Free Pro 3 / Air S: a glossy stem bud with tips in a rounded case.
import * as THREE from "three";
import { createStemBuds } from "./xiaomi-buds.js";

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const gloss = (color) => ({ color, roughness: 0.4, clearcoat: 0.35, clearcoatRoughness: 0.3 });

const CFG = {
  "apple-airpods-pro": {
    finishes: {
      white: {
        label: "White", body: gloss(0xc3c4c6), alt: { color: 0xc9ccd1, roughness: 0.25, metalness: 1, env: 1.2 },
        case: gloss(0xc3c4c6), lid: gloss(0xc3c4c6), inner: 0x9a9b9e, tip: 0xbfc0c2,
      },
    },
    shape: {
      head: { c: [0.0, 0.055, 0.005], r: [0.148, 0.165, 0.188] },
      low: { c: [0.0, -0.035, 0.0], r: [0.092, 0.13, 0.11] },
      stem: { cx: 0.025, top: 0.02, bottom: -0.5, hxT: 0.066, hxB: 0.06, hzT: 0.074, hzB: 0.066, rr: 0.056, lean: 0, sweep: -0.12 },
      noz: { a: [-0.09, 0.04, 0.035], b: [-0.165, 0.02, 0.11], r: 0.07 },
      faceD: 0.11, faceSoft: 0.06, blendLow: 0.05, blendStem: 0.06,
      pill: { u0: 0.14, u1: 0.27, r: 0.022, depth: 0.004 },
      vent: { from: [0, 0.06, 0], n: [0.35, 0.88, 0.25], t: [0.2, -0.3, 0.93], len: 0.045 },
      tip: { r0: 0.068, dome: 0.1, len: 0.1, oval: 1.16 },
      pads: -0.3,
      box: { min: [-0.3, -0.58, -0.26], max: [0.2, 0.3, 0.26] },
      classify: (SH, x, y) => (y < -0.452 ? 1 : 0), // the metal contact cap on the foot of the stem
    },
    case: { hw: 0.66, hd: 0.245, r: 0.23, rr: 0.2, H: 0.98, LH: 0.33, dome: 0.02, belly: 0.02, led: "dot", ledDrop: 0.2, hinge: 0.34 },
    caseY: -0.6,
    orient: { face: V3(0.75, 0, 0.66), up: V3(0, 1, 0), yaw: 0, show: 0.4, dz: 0, margin: 0.11 },
    view: 6.4, shield: [0.34, 0.5, 0.34], ring: 0.64,
  },
  "apple-airpods": {
    finishes: {
      white: { label: "White", body: gloss(0xc3c4c6), alt: { color: 0xc9ccd1, roughness: 0.25, metalness: 1, env: 1.2 }, case: gloss(0xc3c4c6), lid: gloss(0xc3c4c6), inner: 0x9a9b9e, tip: 0xbfc0c2 },
    },
    shape: {
      head: { c: [0.0, 0.055, 0.0], r: [0.142, 0.178, 0.17] },
      low: { c: [0.0, -0.035, 0.0], r: [0.088, 0.13, 0.108] },
      stem: { cx: 0.025, top: 0.02, bottom: -0.49, hxT: 0.064, hxB: 0.058, hzT: 0.074, hzB: 0.064, rr: 0.054, lean: 0, sweep: -0.12 },
      noz: { a: [-0.07, 0.05, 0.025], b: [-0.135, 0.035, 0.08], r: 0.092 },
      hardNozzle: { r: 0.052, oval: 1.5 },
      faceD: 0.11, faceSoft: 0.06, blendLow: 0.05, blendStem: 0.06,
      pill: { u0: 0.14, u1: 0.27, r: 0.022, depth: 0.004 },
      vent: { from: [0, 0.06, 0], n: [0.35, 0.88, 0.25], t: [0.2, -0.3, 0.93], len: 0.036 },
      pads: -0.3,
      box: { min: [-0.3, -0.58, -0.26], max: [0.2, 0.3, 0.26] },
      classify: (SH, x, y) => (y < -0.442 ? 1 : 0),
    },
    case: { hw: 0.53, hd: 0.24, r: 0.22, rr: 0.19, H: 0.94, LH: 0.31, dome: 0.02, belly: 0.02, led: "dot", ledDrop: 0.2, hinge: 0.28 },
    caseY: -0.58,
    orient: { face: V3(0.75, 0, 0.66), up: V3(0, 1, 0), yaw: 0, show: 0.4, dz: 0, margin: 0.09 },
    view: 6.2, shield: [0.34, 0.5, 0.34], ring: 0.64,
  },
  "sennheiser-momentum-tw": {
    finishes: {
      black: {
        label: "Black Graphite",
        body: { color: 0x232428, roughness: 0.34, clearcoat: 0.55, clearcoatRoughness: 0.2 },
        alt: { color: 0x74777d, roughness: 0.34, metalness: 0.95, env: 1.1 },
        case: { color: 0x2a2b2f, roughness: 0.95, bump: 1.1, sheen: 0.25 },
        lid: { color: 0x2a2b2f, roughness: 0.95, bump: 1.1, sheen: 0.25 },
        inner: 0x0b0c0e, tip: 0x17181b,
      },
    },
    // The stem is hidden inside the head: the whole bud is the rounded body with a flat outer face for the plate.
    shape: {
      head: { c: [0.0, 0.0, 0.0], r: [0.185, 0.21, 0.225] },
      stem: { cx: 0.0, top: 0.02, bottom: -0.09, hxT: 0.08, hxB: 0.08, hzT: 0.11, hzB: 0.11, rr: 0.07, lean: 0, sweep: 0 },
      noz: { a: [-0.09, -0.02, 0.035], b: [-0.18, -0.05, 0.1], r: 0.076 },
      faceD: 0.1, faceSoft: 0.035,
      pill: { u0: -0.01, u1: 0.05, r: 0.05, depth: 0.0002 },
      vent: { from: [0, 0.03, 0], n: [0.2, 0.95, -0.2], t: [0, 0.2, 1], len: 0.022 },
      tip: { r0: 0.07, dome: 0.1, len: 0.1, oval: 1.1 },
      pads: -0.1,
      box: { min: [-0.32, -0.26, -0.28], max: [0.2, 0.26, 0.28] },
      classify: () => 0, // one material, but the engine needs the groups
    },
    case: { hw: 0.72, hd: 0.36, r: 0.24, rr: 0.14, H: 0.92, LH: 0.3, dome: 0, belly: 0.015, notch: 0.09, led: "bar", ledDrop: 0.1, hinge: 0.4 },
    caseY: -0.55,
    orient: { face: V3(0.62, 0.5, 0.6), up: V3(0, 1, -0.4), yaw: 0, show: 0.3, dz: 0, margin: 0.14 },
    view: 6.2, shield: [0.34, 0.4, 0.34], ring: 0.62,
    plate: { x: 0.1, r: 0.125 },
  },
  "earfun-air": {
    finishes: {
      black: {
        label: "Black",
        body: { color: 0x141518, roughness: 0.34, clearcoat: 0.6, clearcoatRoughness: 0.15 },
        alt: { color: 0x3c3f45, roughness: 0.28, metalness: 0.9, env: 1.1 },
        case: { color: 0x17181b, roughness: 0.55, bump: 0.15 },
        lid: { color: 0x141518, roughness: 0.25, clearcoat: 0.8, clearcoatRoughness: 0.1 },
        inner: 0x0a0b0d, tip: 0x17181b,
      },
    },
    shape: {
      head: { c: [0.0, 0.055, 0.0], r: [0.15, 0.17, 0.182] },
      low: { c: [0.012, -0.025, 0.0], r: [0.1, 0.14, 0.13] },
      stem: { cx: 0.028, top: 0.02, bottom: -0.45, hxT: 0.068, hxB: 0.056, hzT: 0.098, hzB: 0.078, rr: 0.042, lean: 0.04, sweep: 0 },
      noz: { a: [-0.095, 0.04, 0.03], b: [-0.17, 0.015, 0.105], r: 0.072 },
      faceD: 0.074, faceSoft: 0.025,
      pill: { u0: 0.12, u1: 0.28, r: 0.03, depth: 0.005 },
      vent: { from: [0, 0.05, 0], n: [0.45, 0.8, -0.4], t: [0, 0.5, 0.85], len: 0.03 },
      tip: { r0: 0.066, dome: 0.1, len: 0.11, oval: 1.12 },
      pads: -0.28,
      box: { min: [-0.3, -0.54, -0.26], max: [0.2, 0.3, 0.26] },
      // The metallic strip down the flat outer face of the stem.
      classify: (SH, x, y, z, nx) => (nx > 0.82 && y < -0.1 && Math.abs(z) < 0.045 ? 1 : 0),
    },
    case: { hw: 0.66, hd: 0.33, r: 0.3, rr: 0.27, H: 0.98, LH: 0.36, dome: 0.04, belly: 0.04, led: "bar", ledDrop: 0.14, hinge: 0.32 },
    caseY: -0.56,
    orient: { face: V3(0.35, 0.1, 1), up: V3(0, 1, 0), yaw: 0, show: 0.3, dz: 0, margin: 0.17 },
    view: 6.5, shield: [0.36, 0.5, 0.34], ring: 0.66,
  },
};
for (const [id, cfg] of Object.entries(CFG)) Object.assign(cfg, { id, cachePrefix: id });

/** The Momentum's flat round faceplate, laid on the outer face of each bud. */
function addPlates(api, { x, r }) {
  const metal = new THREE.MeshPhysicalMaterial({ color: 0x777a80, metalness: 0.85, roughness: 0.55, envMapIntensity: 0.7 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0x0d0e10, roughness: 0.6 });
  for (const side of ["L", "R"]) {
    const sd = api.sides[side];
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.014, 64).rotateZ(-Math.PI / 2), metal);
    plate.position.x = x;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.008, 10, 72).rotateY(Math.PI / 2), rimMat);
    rim.position.x = x + 0.005;
    for (const m of [plate, rim]) { m.userData.part = "touch"; sd.group.add(m); api.pickables.push(m); }
    sd.touch.parent.position.x += 0.01; // keep the touch overlay above the plate
  }
}

/** `variant` is the scene id. */
export function createExtraBuds(variant, finish) {
  const cfg = CFG[variant] || CFG["earfun-air"];
  const api = createStemBuds(cfg, finish || Object.keys(cfg.finishes)[0]);
  if (cfg.plate) addPlates(api, cfg.plate);
  // No 3D gesture playground: the app's gesture chips describe other brands' controls.
  api.touchPanels = [];
  return api;
}

export const EXTRA_BUD_JOBS = Object.fromEntries(Object.keys(CFG).map((id) => [id, () => createExtraBuds(id)]));
