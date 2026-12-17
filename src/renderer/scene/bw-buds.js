// Procedural Bowers & Wilkins true-wireless earbuds and their cases, shaped from product photos and reviews
// (no logos or lettering anywhere):
//   bw-pi5-s2  Pi5 S2 (2023): small, tall oval bud with a flat outer face and one raised round metal "nub"
//              (the touch handle), a vent slot on the upper edge, short oval nozzle; plain upright rounded-
//              rectangle case with a flip-up lid, hinge at the back and a single front LED.
//   bw-pi7-s2  Pi7 S2 (2023): same body as the Pi5 S2 with a brighter polished nub; its case adds a metal
//              band round the lid seam (the transmitter case) and a USB-C port in the base.
//   bw-pi6     Pi6 (2024): rounder bud, domed outer face ringed by a fine slot that hides the mics, a small
//              ridge on the back edge, short oval nozzle; pebble case with a contrasting band round the middle.
//   bw-pi8     Pi8 (2024): the Pi6's shape, with a satin ceramic-look outer disc, a hairline metal bezel and
//              matte body; the same pebble case with a dark satin band.
// Real sizes: each bud 7 g; Pi5/Pi7 case 61 x 56 x 28 mm. One unit here is about 50 mm.
// Same API as createSonyBuds (sony-buds.js), so the stage, effects, hotspots and UI drive these unchanged.
import * as THREE from "three";
import { grainTexture } from "./textures.js";
import { ovalDisc, touchPanelMaterial } from "./headphones.js";
import { cached } from "./geo-cache.js";
import { sdfGeometry, ellipsoid, capsule, roundCylX, roundBox, roundSlab, smin, smax } from "./sdf.js";

const GRAIN = grainTexture(512, 0.7);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/* ------------------------------------------------------------------ variants + finishes */

// Each finish: body (the housing), face (outer cap), accent (metal nub / bezel), caseBody, band (case band),
// tip. Finish names other than the first are the other real colourways; the default is the darkest.
const BODY = (color, roughness, extra = {}) => ({ color, roughness, bump: 0.1, ...extra });

const VARIANTS = {
  "bw-pi5-s2": {
    shape: "nub",
    default: "storm",
    finishes: {
      storm: {
        body: BODY(0x2b2d31, 0.52, { clearcoat: 0.15, clearcoatRoughness: 0.45 }),
        face: BODY(0x2e3034, 0.42, { clearcoat: 0.3, clearcoatRoughness: 0.3, bump: 0.05 }),
        accent: { color: 0x6b6e75, metalness: 0.9, roughness: 0.34 },
        case: BODY(0x2a2c30, 0.6, { bump: 0.14 }),
        band: { color: 0x6b6e75, metalness: 0.9, roughness: 0.34 },
        tip: 0x1c1d20,
      },
      cloud: {
        body: BODY(0xb9bbbf, 0.5, { clearcoat: 0.15 }), face: BODY(0xc0c2c6, 0.4, { clearcoat: 0.3, bump: 0.05 }),
        accent: { color: 0xb59a74, metalness: 0.9, roughness: 0.34 }, case: BODY(0xb9bbbf, 0.6, { bump: 0.14 }),
        band: { color: 0xb59a74, metalness: 0.9, roughness: 0.34 }, tip: 0x8e9094,
      },
      forest: {
        body: BODY(0x2f4a3c, 0.52, { clearcoat: 0.15 }), face: BODY(0x335040, 0.42, { clearcoat: 0.3, bump: 0.05 }),
        accent: { color: 0xb59a74, metalness: 0.9, roughness: 0.34 }, case: BODY(0x2f4a3c, 0.6, { bump: 0.14 }),
        band: { color: 0xb59a74, metalness: 0.9, roughness: 0.34 }, tip: 0x1c2a22,
      },
    },
    nubScale: 1, caseBand: null,
  },
  "bw-pi7-s2": {
    shape: "nub",
    default: "black",
    finishes: {
      black: {
        body: BODY(0x141517, 0.36, { clearcoat: 0.3, clearcoatRoughness: 0.3 }),
        face: BODY(0x17181a, 0.3, { clearcoat: 0.5, clearcoatRoughness: 0.2, bump: 0.04 }),
        accent: { color: 0x8b8e95, metalness: 1, roughness: 0.28 },
        case: BODY(0x17181a, 0.5, { bump: 0.12 }),
        band: { color: 0x8b8e95, metalness: 1, roughness: 0.3 },
        tip: 0x1b1c1f,
      },
      white: {
        body: BODY(0xd9d8d3, 0.38, { clearcoat: 0.3 }), face: BODY(0xdddcd7, 0.3, { clearcoat: 0.5, bump: 0.04 }),
        accent: { color: 0xc8a96f, metalness: 1, roughness: 0.22 }, case: BODY(0xd9d8d3, 0.5, { bump: 0.12 }),
        band: { color: 0xc8a96f, metalness: 1, roughness: 0.24 }, tip: 0xb9b8b3,
      },
      blue: {
        body: BODY(0x1d2c4a, 0.36, { clearcoat: 0.3 }), face: BODY(0x1f3050, 0.3, { clearcoat: 0.5, bump: 0.04 }),
        accent: { color: 0xc8a96f, metalness: 1, roughness: 0.22 }, case: BODY(0x1d2c4a, 0.5, { bump: 0.12 }),
        band: { color: 0xc8a96f, metalness: 1, roughness: 0.24 }, tip: 0x161f33,
      },
    },
    nubScale: 1, caseBand: { half: 0.04, at: 0 },
  },
  "bw-pi6": {
    shape: "slot",
    default: "storm",
    finishes: {
      storm: {
        body: BODY(0x3b3d42, 0.34, { clearcoat: 0.45, clearcoatRoughness: 0.22 }),
        face: BODY(0x3f4146, 0.28, { clearcoat: 0.55, clearcoatRoughness: 0.15, bump: 0.03 }),
        accent: { color: 0x3b3d42, metalness: 0.2, roughness: 0.34 },
        case: BODY(0x3b3d42, 0.46, { clearcoat: 0.25, bump: 0.08 }),
        band: BODY(0x6a6d73, 0.4, { clearcoat: 0.25, bump: 0.05 }),
        tip: 0x1e1f22,
      },
      cloud: {
        body: BODY(0xc6c8cc, 0.34, { clearcoat: 0.45 }), face: BODY(0xcbcdd1, 0.28, { clearcoat: 0.55, bump: 0.03 }),
        accent: { color: 0xc6c8cc, metalness: 0.2, roughness: 0.34 }, case: BODY(0xc6c8cc, 0.46, { clearcoat: 0.25, bump: 0.08 }),
        band: BODY(0x5a5d63, 0.4, { clearcoat: 0.25, bump: 0.05 }), tip: 0x9b9da1,
      },
      forest: {
        body: BODY(0x2f4a3c, 0.34, { clearcoat: 0.45 }), face: BODY(0x335040, 0.28, { clearcoat: 0.55, bump: 0.03 }),
        accent: { color: 0x2f4a3c, metalness: 0.2, roughness: 0.34 }, case: BODY(0x2f4a3c, 0.46, { clearcoat: 0.25, bump: 0.08 }),
        band: BODY(0x9db0a4, 0.4, { clearcoat: 0.25, bump: 0.05 }), tip: 0x1c2a22,
      },
      glacier: {
        body: BODY(0x8fa9bd, 0.34, { clearcoat: 0.45 }), face: BODY(0x95aec2, 0.28, { clearcoat: 0.55, bump: 0.03 }),
        accent: { color: 0x8fa9bd, metalness: 0.2, roughness: 0.34 }, case: BODY(0x8fa9bd, 0.46, { clearcoat: 0.25, bump: 0.08 }),
        band: BODY(0x3d4a58, 0.4, { clearcoat: 0.25, bump: 0.05 }), tip: 0x6d8294,
      },
    },
    nubScale: 1, caseBand: { half: 0.085, at: -0.015 },
  },
  "bw-pi8": {
    shape: "slot",
    ceramic: true,
    default: "anthracite",
    finishes: {
      anthracite: {
        body: BODY(0x1a1b1d, 0.62, { bump: 0.14 }),
        face: BODY(0x141517, 0.2, { clearcoat: 0.85, clearcoatRoughness: 0.08, bump: 0 }),
        accent: { color: 0x585b61, metalness: 1, roughness: 0.26 },
        case: BODY(0x18191b, 0.66, { bump: 0.16 }),
        band: { color: 0x34363a, metalness: 0.7, roughness: 0.34 },
        tip: 0x1b1c1f,
      },
      dove: {
        body: BODY(0xdcdad4, 0.6, { bump: 0.14 }), face: BODY(0xe6e4de, 0.2, { clearcoat: 0.85, clearcoatRoughness: 0.08, bump: 0 }),
        accent: { color: 0xc8a96f, metalness: 1, roughness: 0.24 }, case: BODY(0xdcdad4, 0.66, { bump: 0.16 }),
        band: { color: 0xc8a96f, metalness: 1, roughness: 0.3 }, tip: 0xbab8b2,
      },
      jade: {
        body: BODY(0x35574a, 0.6, { bump: 0.14 }), face: BODY(0x3a6052, 0.2, { clearcoat: 0.85, clearcoatRoughness: 0.08, bump: 0 }),
        accent: { color: 0xc8a96f, metalness: 1, roughness: 0.24 }, case: BODY(0x35574a, 0.66, { bump: 0.16 }),
        band: { color: 0xc8a96f, metalness: 1, roughness: 0.3 }, tip: 0x1f322a,
      },
      midnight: {
        body: BODY(0x1d2c4a, 0.6, { bump: 0.14 }), face: BODY(0x22345a, 0.2, { clearcoat: 0.85, clearcoatRoughness: 0.08, bump: 0 }),
        accent: { color: 0xc8a96f, metalness: 1, roughness: 0.24 }, case: BODY(0x1d2c4a, 0.66, { bump: 0.16 }),
        band: { color: 0xc8a96f, metalness: 1, roughness: 0.3 }, tip: 0x161f33,
      },
    },
    nubScale: 1, caseBand: { half: 0.085, at: -0.015 },
  },
};

function mat(o) {
  return new THREE.MeshPhysicalMaterial({
    color: o.color, roughness: o.roughness, metalness: o.metalness || 0,
    clearcoat: o.clearcoat || 0, clearcoatRoughness: o.clearcoatRoughness ?? 0.5,
    bumpMap: o.bump ? GRAIN : null, bumpScale: o.bump || 0, sheen: o.bump ? 0.08 : 0,
    sheenColor: new THREE.Color(0x5a5e68), sheenRoughness: 0.7,
  });
}

/** One material, two finishes (housing -> outer cap), blended per vertex by the geometry's aMix attribute. */
function twoTone(base, alt) {
  const m = base.clone();
  const c2 = new THREE.Color(alt.color);
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uColor2 = { value: c2 };
    sh.uniforms.uRough2 = { value: alt.roughness };
    sh.uniforms.uCoat2 = { value: alt.clearcoat ?? 0 };
    sh.uniforms.uMetal2 = { value: alt.metalness ?? 0 };
    sh.vertexShader = "attribute float aMix;\nvarying float vMix;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvMix = aMix;");
    sh.fragmentShader = "uniform vec3 uColor2;\nuniform float uRough2;\nuniform float uCoat2;\nuniform float uMetal2;\nvarying float vMix;\n" + sh.fragmentShader
      .replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, uColor2, vMix);")
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, uRough2, vMix);")
      .replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\nmetalnessFactor = mix(metalnessFactor, uMetal2, vMix);")
      .replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat = mix(material.clearcoat, uCoat2, vMix);\n#endif");
  };
  m.customProgramCacheKey = () => "bwTwoTone";
  return m;
}

function materials(F) {
  return {
    body: mat(F.body),
    shell: twoTone(mat({ ...F.body, clearcoat: Math.max(F.body.clearcoat || 0, 0.001) }), F.face),
    case: twoTone(mat({ ...F.case, clearcoat: Math.max(F.case.clearcoat || 0, 0.001) }), F.band),
    accent: mat(F.accent),
    inner: new THREE.MeshStandardMaterial({ color: 0x07070a, roughness: 0.85 }),
    caseInner: new THREE.MeshStandardMaterial({ color: 0x101113, roughness: 0.78, bumpMap: GRAIN, bumpScale: 0.1 }),
    vent: new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.8 }),
    silicone: new THREE.MeshPhysicalMaterial({ color: F.tip, roughness: 0.5, sheen: 0.5, sheenColor: new THREE.Color(0x6b7080) }),
    mesh: new THREE.MeshStandardMaterial({ color: 0x2a2b2f, roughness: 0.7, metalness: 0.4 }),
    pin: new THREE.MeshPhysicalMaterial({ color: 0xc9a46a, metalness: 0.9, roughness: 0.32 }),
    driver: new THREE.MeshPhysicalMaterial({ color: 0x9aa0ab, roughness: 0.35, metalness: 0.6, clearcoat: 0.6, iridescence: 0.3 }),
    magnet: new THREE.MeshStandardMaterial({ color: 0x55585f, roughness: 0.3, metalness: 1 }),
  };
}

/* ------------------------------------------------------------------ small parts */

/** Oval silicone ear tip pointing down -X: a flared dome with a stepped skirt, a dark mesh in its mouth. */
function earTip(M, reg, { reach = 0.1, base = 0.048, flare = 0.03 } = {}) {
  const g = new THREE.Group();
  const prof = [];
  for (let i = 0; i <= 28; i++) {
    const t = i / 28;
    // Rises from the nozzle collar, swells into a rounded dome, closes toward the mouth.
    const swell = Math.sin(Math.min(1, t * 1.12) * Math.PI * 0.62);
    prof.push(new THREE.Vector2(base + flare * swell * (1 - 0.15 * t), t * reach));
  }
  const tip = reg(new THREE.Mesh(new THREE.LatheGeometry(prof, 56).rotateZ(Math.PI / 2).scale(1, 0.9, 1.18), M.silicone), "tips");
  tip.position.x = -0.06;
  g.add(tip);
  const collar = reg(new THREE.Mesh(new THREE.CylinderGeometry(base * 0.98, base * 1.04, 0.07, 40).rotateZ(Math.PI / 2).scale(1, 0.9, 1.18), M.inner), "tips");
  collar.position.x = -0.035;
  g.add(collar);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(base * 0.7, 28).rotateY(-Math.PI / 2).scale(1, 0.9, 1.18), M.mesh);
  hole.position.x = -0.06 - reach - 0.002;
  g.add(hole);
  return g;
}

function placeTip(tipGroup, from, to) {
  const d = new THREE.Vector3().subVectors(to, from).normalize();
  tipGroup.position.copy(to);
  tipGroup.quaternion.setFromUnitVectors(V3(-1, 0, 0), d);
}

/** A touch overlay disc of semi-axes a, b. */
function touchFace(a, b, dome, side) {
  const t = new THREE.Mesh(ovalDisc(a, b, 2.2, (u, v) => dome * (1 - Math.min(1, u * u + v * v)), { rings: 12, seg: 72 }), touchPanelMaterial([12, 12]));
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

/** SDF of a ring-shaped groove (a circle of radius R about the X axis through (cx, cy, cz)), width w, bottom at xb. */
const ringGroove = (cy, cz, R, w, xTop, xBottom, round = 0.003) => (x, y, z) => {
  const rad = Math.hypot(y - cy, z - cz);
  const dx = Math.abs(rad - R) - w + round;
  const mid = (xTop + xBottom) / 2, half = (xTop - xBottom) / 2;
  const dy = Math.abs(x - mid) - half + round;
  return Math.min(Math.max(dx, dy), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) - round;
};

/* ------------------------------------------------------------------ buds */

const STEP_BUD = 0.0048;

// Pi5 S2 / Pi7 S2: a tall oval pebble. A broad, almost flat outer face with a fillet; a lower, smaller back
// half; short nozzle angled forward and up; two vent slits on the upper edge; one raised round metal nub.
function nubShape() {
  const D = 0.108;
  const shell = ellipsoid(0, 0, 0, 0.17, 0.29, 0.228);
  const back = ellipsoid(-0.07, -0.05, 0.02, 0.12, 0.24, 0.19);
  const sA = V3(-0.1, -0.06, 0.08), sB = V3(-0.185, -0.08, 0.118);
  const stem = capsule(sA.x, sA.y, sA.z, sB.x, sB.y, sB.z, 0.056);
  // Vent slits on the upper edge (a grille pointing up toward the ear's upper ridge).
  const slits = [-0.045, 0, 0.045].map((z) => capsule(-0.03, 0.283, z, 0.035, 0.283, z, 0.0065));
  const xs = D - 0.052; // the parting line between the outer cap and the housing
  const f = (x, y, z) => {
    let d = smin(shell(x, y, z), back(x, y, z), 0.07);
    d = smin(d, stem(x, y, z), 0.05);
    d = smax(d, x - D, 0.032); // the broad outer face with a soft edge
    d = smax(d, -smax(Math.abs(x - xs) - 0.0032, -(d + 0.011), 0.002), 0.002);
    for (const s of slits) d = smax(d, -s(x, y, z), 0.003);
    return d;
  };
  return { f, D, sA, sB, nubAt: V3(D, 0.02, 0.005), micAt: V3(0.0, 0.285, 0), tipReach: 0.14 };
}

function nubGeo(S, v) {
  return cached(`bwpi-${v}-nub`, () => {
    const h = 0.022, r = 0.1;
    const cx = S.D + h - 0.012;
    const body = roundCylX(cx, S.nubAt.y, S.nubAt.z, r, h, 0.014);
    // A fine concentric groove and a shallow dished centre, like the real brushed-and-polished disc.
    const groove = ringGroove(S.nubAt.y, S.nubAt.z, 0.068, 0.0035, cx + h + 0.01, cx + h - 0.006, 0.002);
    const dish = (x, y, z) => Math.hypot(x - (cx + h + 0.6), y - S.nubAt.y, z - S.nubAt.z) - (0.6 + 0.0025);
    const f = (x, y, z) => smax(smax(body(x, y, z), -groove(x, y, z), 0.002), -dish(x, y, z), 0.003);
    return sdfGeometry(f, [S.D - 0.03, S.nubAt.y - 0.13, S.nubAt.z - 0.13], [S.D + 0.07, S.nubAt.y + 0.13, S.nubAt.z + 0.13], 0.0032);
  });
}

function budNub(side, M, reg, v, V) {
  const S = nubShape();
  const geo = cached(`bwpi-${v}-bud`, () => sdfGeometry(S.f, [-0.26, -0.33, -0.27], [0.16, 0.33, 0.27], STEP_BUD, {
    mix: (x, y, z, nx) => sstep(0.8, 0.96, nx) * sstep(S.D - 0.05, S.D - 0.012, x),
  }));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.shell), "mics");
  const nub = reg(new THREE.Mesh(nubGeo(S, v), M.accent), "touch");
  // Touch overlay on the nub's face.
  const touch = touchFace(0.086, 0.086, 0, side);
  touch.position.set(S.D + 0.034 - 0.0025, S.nubAt.y, S.nubAt.z);
  // Vent slits read as dark openings.
  const micMat = M.vent.clone();
  micMat.emissive = new THREE.Color(0);
  const slits = new THREE.Group();
  for (const z of [-0.045, 0, 0.045]) {
    const s = reg(new THREE.Mesh(new THREE.CapsuleGeometry(0.0052, 0.05, 4, 10).rotateZ(Math.PI / 2), micMat), "mics");
    s.position.set(0.0, 0.2825, z);
    s.scale.set(1, 0.45, 1);
    slits.add(s);
  }
  // Pinhole mic low on the outer rim.
  const pin = reg(new THREE.Mesh(new THREE.SphereGeometry(0.008, 10, 8), micMat), "mics");
  pin.position.set(S.D - 0.035, -0.248, 0.09);
  pin.scale.set(0.4, 1, 1);
  const tipGroup = earTip(M, reg);
  placeTip(tipGroup, S.sA, S.sB);
  const drv = driverGroup(M, reg);
  drv.position.set(-0.07, 0.0, 0.0);
  g.add(head, nub, touch, slits, pin, tipGroup, drv);
  return { group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMat, tipBase: tipGroup.position.x, drvBase: drv.position.x, micAt: S.micAt };
}

// Pi6 / Pi8: a rounder bud whose outer face is a gently domed disc; a fine slot rings the disc (mics and
// sensors under it); a small ridge on the back edge; short nozzle.
const DOME_R = 0.75;
function slotShape(ceramic) {
  const D = 0.122;
  const shell = ellipsoid(0, 0, 0, 0.16, 0.25, 0.235);
  const back = ellipsoid(-0.07, -0.03, 0.0, 0.12, 0.215, 0.2);
  const ridge = capsule(-0.03, -0.17, -0.19, -0.04, 0.1, -0.205, 0.034);
  const sA = V3(-0.09, -0.04, 0.07), sB = V3(-0.19, -0.06, 0.108);
  const stem = capsule(sA.x, sA.y, sA.z, sB.x, sB.y, sB.z, 0.056);
  const dome = (x, y, z) => Math.hypot(x - (D - DOME_R), y, z) - DOME_R;
  const slotR = 0.16, slotW = 0.0105;
  const slot = ringGroove(0, 0, slotR, slotW, D + 0.05, D - 0.05, 0.003);
  const f = (x, y, z) => {
    let d = smin(shell(x, y, z), back(x, y, z), 0.07);
    d = smin(d, ridge(x, y, z), 0.045);
    d = smin(d, stem(x, y, z), 0.05);
    d = smax(d, dome(x, y, z), 0.035);
    d = smax(d, -slot(x, y, z), 0.004);
    return d;
  };
  const sag = (r) => DOME_R - Math.sqrt(DOME_R * DOME_R - r * r);
  return { f, D, sA, sB, slotR, slotW, sag, micAt: V3(D - 0.03, 0.155, 0), ceramic };
}

function budSlot(side, M, reg, v, V) {
  const S = slotShape(V.ceramic);
  const geo = cached(`bwpi-${v}-bud`, () => sdfGeometry(S.f, [-0.26, -0.3, -0.28], [0.16, 0.3, 0.28], STEP_BUD, {
    // The disc inside the slot takes the face finish (satin ceramic on the Pi8, glossy plastic on the Pi6).
    mix: (x, y, z, nx) => {
      const rad = Math.hypot(y, z);
      return sstep(S.slotR - 0.004, S.slotR - 0.013, rad) * sstep(S.D - 0.06, S.D - 0.03, x);
    },
  }));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.shell), "mics");
  // The slot's dark floor (mics and sensors beneath it).
  const micMat = M.vent.clone();
  micMat.emissive = new THREE.Color(0);
  const floor = reg(new THREE.Mesh(new THREE.TorusGeometry(S.slotR, S.slotW * 0.8, 8, 120).rotateY(Math.PI / 2), micMat), "mics");
  floor.position.x = S.D - 0.036;
  g.add(floor);
  // Hairline metal bezel just outside the slot (Pi8); a soft accent on the Pi6.
  const rb = S.slotR + S.slotW + 0.006;
  const bezel = reg(new THREE.Mesh(new THREE.TorusGeometry(rb, V.ceramic ? 0.0034 : 0.0028, 8, 160).rotateY(Math.PI / 2), M.accent), "mics");
  bezel.position.x = S.D - S.sag(rb) + 0.0004;
  g.add(bezel);
  // Touch overlay on the disc.
  const touch = touchFace(0.14, 0.14, 0.0, side);
  touch.position.x = S.D + 0.0012;
  const tipGroup = earTip(M, reg);
  placeTip(tipGroup, S.sA, S.sB);
  const drv = driverGroup(M, reg);
  drv.position.set(-0.07, 0.0, 0.0);
  g.add(head, touch, tipGroup, drv);
  return { group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMat, tipBase: tipGroup.position.x, drvBase: drv.position.x, micAt: S.micAt };
}

const BUDS = { nub: budNub, slot: budSlot };

/* ------------------------------------------------------------------ cases */

// Plan half-width/depth, plan corner radius, edge rounding, height, lid height. The case stands on its
// bottom edge, the lid hinged at the back: the earbuds stand in two slots nozzle-down.
const CASES = {
  "bw-pi5-s2": { hw: 0.61, hd: 0.28, r: 0.17, rr: 0.1, H: 1.12, LH: 0.42, well: [0.3, 0.28, 0.4, 0.245] },
  "bw-pi7-s2": { hw: 0.61, hd: 0.28, r: 0.17, rr: 0.1, H: 1.12, LH: 0.42, well: [0.3, 0.28, 0.4, 0.245], usb: true },
  "bw-pi6": { hw: 0.6, hd: 0.29, r: 0.29, rr: 0.2, H: 1.02, LH: 0.4, well: [0.3, 0.27, 0.38, 0.25], usb: true },
  "bw-pi8": { hw: 0.6, hd: 0.29, r: 0.29, rr: 0.2, H: 1.02, LH: 0.4, well: [0.3, 0.27, 0.38, 0.25], usb: true },
};
const STEP_CASE = 0.0085;

function caseShapes(v, V) {
  const C = CASES[v];
  const { hw, hd, r, rr, H, LH } = C;
  const HB = H - LH, T = 0.03, g = 0.0045;
  const outer = roundSlab(hw, hd, r, 0, H, rr);
  const cavity = roundSlab(hw - T, hd - T, Math.max(0.03, r - T), HB - 0.2, H - T - 0.01, Math.max(0.02, rr - T));
  const deck = roundSlab(hw - T, hd - T, Math.max(0.03, r - T), HB - 0.03, HB + 0.2, 0.01);
  const [wx, wr, wdepth, wz] = C.well;
  const wellL = ellipsoid(-wx, HB - 0.02, 0, wr, wdepth, wz), wellR = ellipsoid(wx, HB - 0.02, 0, wr, wdepth, wz);
  const usb = roundBox(0, 0.0, 0, 0.06, 0.02, 0.026, 0.012); // in the underside
  const notch = roundBox(0, HB - g, hd, 0.075, 0.011, 0.03, 0.009);
  const base = (x, y, z) => {
    let d = smax(outer(x, y, z), y - (HB - g), 0.008);
    d = smax(d, -deck(x, y, z), 0.008);
    d = smax(d, -Math.min(wellL(x, y, z), wellR(x, y, z)), 0.03);
    if (C.usb) d = smax(d, -usb(x, y, z), 0.003);
    d = smax(d, -notch(x, y, z), 0.004);
    return d;
  };
  const lid = (x, y, z) => smax(smax(outer(x, y, z), HB + g - y, 0.008), -cavity(x, y, z), 0.01);
  return { C, HB, outer, base, lid, g };
}

function buildCase(v, V, M, reg) {
  const S = caseShapes(v, V);
  const { hw, hd, H } = S.C;
  const HB = S.HB;
  const band = V.caseBand;
  const bandY = HB + (band ? band.at : 0);
  // Inside surfaces take the dark interior; the band is a per-vertex blend of the case finish into the band's.
  const classify = (x, y, z) => (S.outer(x, y, z) < -0.012 ? 1 : 0);
  const mix = (x, y, z) => (band ? sstep(band.half + 0.0015, band.half - 0.0015, Math.abs(y - bandY)) : 0);
  const pad = 0.03;
  const baseGeo = cached(`bwpi-${v}-case`, () => sdfGeometry(S.base, [-hw - pad, -pad, -hd - pad], [hw + pad, HB + 0.02, hd + pad], STEP_CASE, { classify, mix }));
  const lidGeo = cached(`bwpi-${v}-lid`, () => sdfGeometry(S.lid, [-hw - pad, HB - 0.02, -hd - pad], [hw + pad, H + 0.08, hd + pad], STEP_CASE, { classify, mix }).translate(0, -HB, hd));
  const caseGroup = new THREE.Group();
  caseGroup.position.y = -1.08;
  const mats = [M.case, M.caseInner];
  const base = reg(new THREE.Mesh(baseGeo, mats), "case");
  const lid = reg(new THREE.Mesh(lidGeo, mats), "case");
  caseGroup.add(base);
  // Charging pins at the bottom of each well.
  const [wx, , wdepth] = S.C.well;
  for (const x of [-wx, wx]) {
    for (const dx of [-0.03, 0.03]) {
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.012, 12), M.pin);
      pin.position.set(x + dx, HB - 0.02 - wdepth + 0.016, 0);
      caseGroup.add(pin);
    }
  }
  if (v === "bw-pi7-s2") {
    // The metal hinge barrel along the back seam.
    const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.46, 32).rotateZ(Math.PI / 2), M.accent);
    hinge.position.set(0, HB, -hd + 0.004);
    caseGroup.add(hinge);
  }
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, HB, -hd);
  lidPivot.add(lid);
  lidPivot.rotation.x = -1.9; // starts open, as the live model does
  caseGroup.add(lidPivot);
  // The single front LED (a dot on the base, below the seam).
  const ledMat = new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false });
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.011, 14, 10), ledMat);
  dot.scale.z = 0.4;
  dot.position.set(0, HB - 0.17, hd + 0.001);
  dot.userData.part = "case";
  caseGroup.add(dot);
  return { caseGroup, lidPivot, leds: [dot], HB, D: hd * 2 };
}

/* ------------------------------------------------------------------ assembly + behaviour */

/**
 * Bowers & Wilkins earbuds. `variant`: "bw-pi5-s2" | "bw-pi7-s2" | "bw-pi6" | "bw-pi8".
 * `finish`: a key of that variant's finishes (the default is the darkest real colourway).
 */
export function createBwBuds(variant = "bw-pi7-s2", finish = null) {
  if (!VARIANTS[variant]) variant = "bw-pi7-s2";
  const V = VARIANTS[variant];
  const F = V.finishes[finish] || V.finishes[V.default];
  const M = materials(F);
  const partMats = {};
  const root = new THREE.Group();
  root.name = variant;
  const reg = (mesh, part) => {
    mesh.userData.part = part;
    mesh.castShadow = true;
    // Per-mesh copies so hover highlights stay on their part (some meshes carry several materials).
    const copy = (m) => { const c = m.clone(); if (m.customProgramCacheKey !== THREE.Material.prototype.customProgramCacheKey) { c.onBeforeCompile = m.onBeforeCompile; c.customProgramCacheKey = m.customProgramCacheKey; } return c; };
    mesh.material = Array.isArray(mesh.material) ? mesh.material.map(copy) : copy(mesh.material);
    for (const m of [mesh.material].flat()) (partMats[part] ||= new Set()).add(m);
    return mesh;
  };

  const { caseGroup, lidPivot, leds, HB, D } = buildCase(variant, V, M, reg);
  root.add(caseGroup);

  const BUD_X = 0.66;
  const sides = {};
  for (const side of ["L", "R"]) {
    const dir = side === "R" ? 1 : -1;
    const sideGroup = new THREE.Group();
    const mount = new THREE.Group();
    const bud = BUDS[V.shape](side, M, reg, variant, V);
    bud.group.scale.x = dir; // mirror the left bud
    mount.add(bud.group);
    // Nozzles angled down and in, outer faces turned toward the viewer.
    mount.rotation.set(0.1, -dir * 0.75, dir * 0.4, "XYZ");
    sideGroup.add(mount);
    sideGroup.position.set(dir * BUD_X, 0.44, 0.05);
    root.add(sideGroup);
    sides[side] = { ...bud, sideGroup, mount };
  }
  root.position.y = 0.1;
  root.scale.setScalar(1.05);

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
    finish: Object.keys(V.finishes).find((k) => V.finishes[k] === F),
    finishes: Object.keys(V.finishes),
    views: {
      home: { az: 0.45, polar: 1.3, r: 7.4 },
      sound: { az: 0.45, polar: 1.3, r: 7.4 },
      controls: { az: 1.0, polar: 1.0, r: 5.6 },
      device: { az: -0.25, polar: 1.18, r: 6.8 },
      explode: { az: 0.6, polar: 1.15, r: 8.4 },
      minR: 3.4, maxR: 13,
    },
    anchors: {
      touch: () => sides.R.touch.localToWorld(V3(0, 0.06, 0)),
      mics: () => sides.L.head.localToWorld(sides.L.micAt.clone()),
      tips: () => sides.R.tipGroup.localToWorld(V3(-0.2, 0, 0)),
      case: () => caseGroup.localToWorld(V3(0.42, HB * 0.6, D / 2)),
      driver: () => sides.R.driverGroup.localToWorld(V3(0, 0.09, 0)),
    },
    setExplode(on) { explodeTarget = on ? 1 : 0; },
    toggleSwivel() { lidTarget = lidTarget ? 0 : 1; },
    setExtend() {},
    setLed(mode, color) { ledMode = mode; if (color) ledColor.set(color); },
    setMicGlow(on) { micTarget = on ? 1 : 0; },
    thump(amount = 1) { thump = Math.max(thump, amount); },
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
        sd.sideGroup.position.set(dir * (BUD_X + 0.3 * e), 0.44 + 0.3 * e + bob, 0.05);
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
