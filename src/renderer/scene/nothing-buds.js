// Procedural Nothing and CMF true-wireless earbuds and cases, shaped from product photos and spec sheets
// (no logos or lettering anywhere):
//   nothing-ear1       Ear (1) (2021): rounded oval head, short nozzle with a silicone tip, a flat clear-plastic stem that shows
//                      the antenna, cell and board inside, a red (right) or white (left) dot; square case with a clear lid.
//   nothing-ear        Ear (2) / Ear (2024): a compact head and a longer, slimmer stem that is clear in its lower half and ends
//                      in a plug, with the dot near the end; a wider, softer-cornered case with a clear lid and a flat hinge barrel.
//   nothing-ear-a      Ear (a) (2024): a chunky stem with a big clear section; pill-shaped case, a solid base under a clear lid.
//   nothing-ear-stick  Ear (stick) (2022): a half in-ear "stick": a round pod with an ear-side grille, a round clear stem, no tip;
//                      a lipstick-style cylinder case with a red end cap and a clear sleeve that twists open.
//   nothing-ear-open   Ear (open) (2024): an open-ear pod on a soft C-shaped hook with a clear neck; a long slim pill case, clear lid.
//   cmf-buds           CMF Buds / Buds 2 (2023 to 2025): glossy head on a matte stem, a circular touch mark; a square case with
//                      rounded corners and a small see-through fidget dial in one corner.
//   cmf-buds-pro       CMF Buds Pro / Pro 2: slimmer longer stems, a round touch dot; a squarer case with a metal Smart Dial ring.
// Real sizes: one unit here is about 55 mm. Buds 4.4 to 8.1 g; cases 40 to 64 g.
// Same API as createSonyBuds (sony-buds.js), so the stage, effects, hotspots and UI drive these unchanged.
// The case wells are cut from the bud shapes themselves, so every bud sits snugly in its own pocket.
// The clear plastic is a cheap transparent physical material (no transmission) with a few simple parts inside.
import * as THREE from "three";
import { grainTexture } from "./textures.js";
import { ovalDisc, touchPanelMaterial } from "./headphones.js";
import { cached } from "./geo-cache.js";
import { sdfGeometry, surfacePoint, sphere, ellipsoid, capsule, roundCylX, roundBox, roundSlab, smin, smax } from "./sdf.js";

const GRAIN = grainTexture(512, 0.7);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (t) => Math.max(0, Math.min(1, t));

function canvasTex(size, draw) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  draw(c.getContext("2d"), size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
const grilleTex = (base, hole, step = 9) => canvasTex(128, (x, s) => {
  x.fillStyle = base; x.fillRect(0, 0, s, s);
  x.fillStyle = hole;
  for (let row = 0, y = step / 2; y < s; y += step * 0.87, row++) {
    for (let cx = (row % 2 ? step / 2 : 0) + step / 2; cx < s; cx += step) {
      x.beginPath(); x.arc(cx, y, step * 0.28, 0, Math.PI * 2); x.fill();
    }
  }
});
// Knurled edge for the dial rings: fine vertical ridges.
const knurlTex = () => {
  const t = canvasTex(128, (x, s) => {
    x.fillStyle = "#9a9da2"; x.fillRect(0, 0, s, s);
    x.fillStyle = "#7d8086";
    for (let i = 0; i < s; i += 4) x.fillRect(i, 0, 2, s);
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(6, 1);
  return t;
};

/* ------------------------------------------------------------------ finishes */

// Colours per variant and finish. The first finish listed is the default (the most common real one).
export const FINISHES = {
  "nothing-ear1": ["white", "black"],
  "nothing-ear": ["black", "white"],
  "nothing-ear-a": ["yellow", "black", "white"],
  "nothing-ear-stick": ["white"],
  "nothing-ear-open": ["white"],
  "cmf-buds": ["orange", "black", "green"],
  "cmf-buds-pro": ["grey", "orange", "light grey"],
};
const PAL = {
  black: { body: 0x1a1b1e, rough: 0.58, case: 0x1b1c1f, tip: 0x17181a, stem: 0x1a1b1e, accent: 0x2a2b2f },
  // White is toned down so it does not bloom out in the app (the stage's bloom is tuned for dark models).
  white: { body: 0xb9bab6, rough: 0.55, case: 0xb3b4b0, tip: 0xbfc0bc, stem: 0xb9bab6, accent: 0x9e9f9b },
  yellow: { body: 0xdbb022, rough: 0.5, case: 0xd8ae22, tip: 0xdbb022, stem: 0xdbb022, accent: 0xb9921a },
  orange: { body: 0xf0551f, rough: 0.42, case: 0xe84c18, tip: 0xf0551f, stem: 0xf0551f, accent: 0xff7a43 },
  green: { body: 0xa7c9a0, rough: 0.42, case: 0x9ec197, tip: 0xa7c9a0, stem: 0xa7c9a0, accent: 0xc3dcbd },
  grey: { body: 0x3b3d41, rough: 0.46, case: 0x3a3c40, tip: 0x2e3033, stem: 0x3b3d41, accent: 0x55575c },
  "light grey": { body: 0xa4a6a7, rough: 0.46, case: 0xa1a3a4, tip: 0x9c9e9f, stem: 0xa4a6a7, accent: 0xbcbdbe },
};

/* ------------------------------------------------------------------ materials */

const RED = 0xe4231e;
const clearMat = (opacity = 0.3, tint = 0xeef3f6) => new THREE.MeshPhysicalMaterial({
  color: tint, roughness: 0.07, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.05, transparent: true, opacity,
  side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 0.8,
});

/** Clear plastic reads as glass on a dark background when its edges (grazing angles) catch more light. */
function glassEdge(m, strength = 0.5, glow = 0.3) {
  m.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace("#include <opaque_fragment>", `
      float fe = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.2);
      diffuseColor.a = min(1.0, diffuseColor.a + fe * ${strength.toFixed(2)});
      outgoingLight += vec3(fe * ${glow.toFixed(2)});
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => `glassEdge${strength}${glow}`;
  return m;
}

function mat(o) {
  return new THREE.MeshPhysicalMaterial({
    color: o.color, roughness: o.roughness, metalness: o.metalness || 0, clearcoat: o.clearcoat || 0, clearcoatRoughness: o.clearcoatRoughness ?? 0.5,
    bumpMap: o.bump ? GRAIN : null, bumpScale: o.bump || 0, sheen: 0.1, sheenColor: new THREE.Color(0x5a5e68), sheenRoughness: 0.7,
  });
}
/** One material with two finishes blended per vertex by the geometry's aMix attribute. */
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

function materials(v, finish) {
  const P = PAL[finish];
  const cmf = v.startsWith("cmf");
  const glossHead = cmf;
  const body = mat({ color: P.body, roughness: P.rough, bump: cmf ? 0.06 : 0.14 });
  return {
    P,
    body,
    // CMF heads are shiny plastic over a matte stem.
    shell: glossHead ? twoTone(mat({ color: P.body, roughness: 0.2, clearcoat: 0.8, clearcoatRoughness: 0.1 }), { color: P.stem, roughness: 0.62, clearcoat: 0 }) : body,
    case: mat({ color: P.case, roughness: v === "cmf-buds" ? 0.62 : 0.66, bump: cmf ? 0.34 : 0.16 }),
    caseLidSolid: mat({ color: P.case, roughness: v === "cmf-buds" ? 0.62 : 0.55, bump: cmf ? 0.34 : 0.16 }),
    clear: glassEdge(clearMat(0.2, 0xd5dde2), 0.3, 0.12),
    clearLid: glassEdge(clearMat(0.1, 0xcfd8de), 0.55, 0.3),
    clearDeep: glassEdge(clearMat(0.07, 0xcfd8de), 0.5, 0.25),
    rim: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.25, transparent: true, opacity: 0.45, depthWrite: false, clearcoat: 0.5 }),
    inner: new THREE.MeshStandardMaterial({ color: 0x08080a, roughness: 0.85 }),
    // The tray the buds sit on: dark on the black models, the case colour (a shade deeper) on the others.
    tray: finish === "black" ? new THREE.MeshStandardMaterial({ color: 0x08080a, roughness: 0.85 })
      : new THREE.MeshStandardMaterial({ color: new THREE.Color(P.case).multiplyScalar(0.82), roughness: 0.7 }),
    silicone: new THREE.MeshPhysicalMaterial({ color: P.tip, roughness: 0.5, sheen: 0.25, sheenColor: new THREE.Color(0x4a4e58) }),
    sleeve: new THREE.MeshStandardMaterial({ color: 0x2b2c30, roughness: 0.5 }),
    darkGrille: new THREE.MeshStandardMaterial({ map: grilleTex("#2c2e32", "#060607", 7), roughness: 0.7 }),
    // The stick's ear-side grille is light, like the head, with dark pin-holes.
    headGrille: new THREE.MeshStandardMaterial({ map: grilleTex(`#${P.body.toString(16).padStart(6, "0")}`, "#2a2b2e", 7), roughness: 0.6 }),
    driver: new THREE.MeshPhysicalMaterial({ color: 0x9aa0ab, roughness: 0.35, metalness: 0.6, clearcoat: 0.6, iridescence: 0.3 }),
    magnet: new THREE.MeshStandardMaterial({ color: 0x55585f, roughness: 0.3, metalness: 1 }),
    // Parts you can see through the clear plastic.
    pcb: new THREE.MeshStandardMaterial({ color: 0x1d1f22, roughness: 0.6 }),
    copper: new THREE.MeshStandardMaterial({ color: 0xc9814f, roughness: 0.3, metalness: 0.9 }),
    cell: new THREE.MeshStandardMaterial({ color: 0xb9bdc4, roughness: 0.35, metalness: 0.85 }),
    chip: new THREE.MeshStandardMaterial({ color: 0x111214, roughness: 0.4 }),
    white: new THREE.MeshStandardMaterial({ color: 0xd8d8d4, roughness: 0.55 }),
    redDot: new THREE.MeshStandardMaterial({ color: RED, roughness: 0.45 }),
    metal: new THREE.MeshPhysicalMaterial({ color: 0xa4a8ad, roughness: 0.32, metalness: 1, clearcoat: 0.3, bumpMap: GRAIN, bumpScale: 0.05 }),
    dial: new THREE.MeshStandardMaterial({ map: knurlTex(), roughness: 0.38, metalness: 0.8 }),
    button: new THREE.MeshPhysicalMaterial({ color: 0xc4c7cc, roughness: 0.3, metalness: 0.9 }),
  };
}

/* ------------------------------------------------------------------ shared pieces */

/** Silicone ear tip pointing down -X (same construction as sony-buds.js). */
function earTip(M, reg, bulb = 0.055) {
  const g = new THREE.Group();
  const nozzle = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.12, 32).rotateZ(Math.PI / 2), M.inner), "tips");
  nozzle.position.x = -0.04;
  g.add(nozzle);
  const prof = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    prof.push(new THREE.Vector2(0.05 + bulb * Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.62), t * 0.14));
  }
  const tip = reg(new THREE.Mesh(new THREE.LatheGeometry(prof, 48).rotateZ(Math.PI / 2), M.silicone), "tips");
  tip.position.x = -0.06;
  g.add(tip);
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.05, 28, 1, true).rotateZ(Math.PI / 2), M.sleeve);
  sleeve.position.x = -0.185;
  const hole = new THREE.Mesh(new THREE.CircleGeometry(0.03, 24).rotateY(-Math.PI / 2), M.inner);
  hole.position.x = sleeve.position.x - 0.02;
  g.add(sleeve, hole);
  return g;
}
function placeTip(tipGroup, from, to) {
  const d = new THREE.Vector3().subVectors(to, from).normalize();
  tipGroup.position.copy(to);
  tipGroup.quaternion.setFromUnitVectors(V3(-1, 0, 0), d);
}
/** A domed touch overlay (see sony-buds.js). */
function touchFace(a, b, dome, side) {
  const t = new THREE.Mesh(ovalDisc(a, b, 2.2, (u, v) => dome * (1 - Math.min(1, u * u + v * v)), { rings: 12, seg: 72 }), touchPanelMaterial([12, 12]));
  t.rotation.y = Math.PI / 2;
  t.userData.part = "touch";
  t.userData.side = side === "R" ? 1 : 0;
  t.renderOrder = 4;
  return t;
}
function touchHolder(touch, at, n, sink = 0) {
  const holder = new THREE.Group();
  holder.quaternion.setFromUnitVectors(V3(1, 0, 0), n);
  holder.position.copy(at).addScaledVector(n, 0.0015 - sink);
  holder.add(touch);
  return holder;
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
const cap = (a, b, r) => capsule(a.x, a.y, a.z, b.x, b.y, b.z, r);
/** A disc along +X (a dot or a button face) of radius r, thickness t. */
const discX = (r, t, m) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, t, 32).rotateZ(-Math.PI / 2), m);

/** A tapering rounded box along Y: top at y1 (half-extents hx0, hz0), bottom at y0 (hx1, hz1), centred on x=cx, z=cz. */
const tapBox = (cx, cz, y0, y1, hx0, hz0, hx1, hz1, rr) => (x, y, z) => {
  const t = clamp01((y1 - y) / (y1 - y0));
  const hx = lerp(hx0, hx1, t), hz = lerp(hz0, hz1, t);
  const qx = Math.abs(x - cx) - hx + rr, qz = Math.abs(z - cz) - hz + rr, qy = Math.abs(y - (y0 + y1) / 2) - (y1 - y0) / 2 + rr;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - rr;
};

/* ------------------------------------------------------------------ buds: shapes */

const STEP_BUD = 0.0058;

// Local frame of the right bud: +X = the outer face, -X = towards the ear (nozzle and tip), -Y = down the stem, +Z = front.
// A stem bud: a head with a nozzle housing, a tapered stem whose lower part is a clear shell (when `clearTop` is set)
// around the parts inside, closed by an opaque plug.
const STEM = {
  "nothing-ear1": {
    head: [0.0, 0.07, 0.0, 0.15, 0.165, 0.175], housing: [-0.1, 0.075, 0.045, 0.1, 0.1, 0.11], D: 0.14,
    sA: V3(-0.14, 0.075, 0.05), sB: V3(-0.245, 0.08, 0.058),
    stem: { cx: 0.03, cz: 0.02, y1: 0.0, y0: -0.36, hx0: 0.1, hz0: 0.082, hx1: 0.082, hz1: 0.068, rr: 0.04 },
    clearTop: -0.075, plug: 0.045, dotY: -0.24, dotR: 0.021, touchY: -0.035, touch: [0.06, 0.07],
    tipBulb: 0.05, micHead: V3(0.1, 0.19, -0.09),
  },
  "nothing-ear": {
    head: [0.0, 0.075, 0.0, 0.14, 0.15, 0.165], housing: [-0.09, 0.08, 0.04, 0.095, 0.095, 0.105], D: 0.125,
    sA: V3(-0.13, 0.08, 0.045), sB: V3(-0.235, 0.085, 0.052),
    stem: { cx: 0.035, cz: 0.02, y1: 0.0, y0: -0.38, hx0: 0.088, hz0: 0.07, hx1: 0.062, hz1: 0.052, rr: 0.035 },
    clearTop: -0.15, plug: 0.05, dotY: -0.29, dotR: 0.018, touchY: -0.07, touch: [0.045, 0.075],
    tipBulb: 0.05, micHead: V3(0.1, 0.17, -0.08), metalPlug: true,
  },
  "nothing-ear-a": {
    head: [0.0, 0.06, 0.0, 0.15, 0.155, 0.175], housing: [-0.1, 0.065, 0.045, 0.105, 0.1, 0.115], D: 0.14,
    sA: V3(-0.14, 0.065, 0.05), sB: V3(-0.245, 0.07, 0.058),
    stem: { cx: 0.03, cz: 0.02, y1: -0.01, y0: -0.285, hx0: 0.108, hz0: 0.092, hx1: 0.098, hz1: 0.085, rr: 0.05 },
    clearTop: -0.06, plug: 0.04, dotY: -0.18, dotR: 0.022, touchY: -0.03, touch: [0.062, 0.05],
    tipBulb: 0.052, micHead: V3(0.1, 0.18, -0.09),
  },
  "nothing-ear-stick": {
    // A smooth, flattened round head (AirPods 3 type) flowing into a slim rounded stem; no tip.
    head: [-0.02, 0.08, 0.0, 0.118, 0.145, 0.145], housing: null, D: 0.14, noTip: true, blend: 0.09,
    stem: { cx: -0.01, cz: 0.0, y1: 0.0, y0: -0.34, hx0: 0.08, hz0: 0.092, hx1: 0.07, hz1: 0.08, rr: 0.062 },
    clearTop: -0.1, plug: 0.045, dotY: -0.24, dotR: 0.019, touchY: -0.15, touch: [0.04, 0.05],
    micHead: V3(0.1, 0.2, -0.08), grille: true,
  },
  "cmf-buds": {
    head: [0.0, 0.07, 0.0, 0.15, 0.16, 0.175], housing: [-0.1, 0.075, 0.045, 0.105, 0.105, 0.115], D: 0.14,
    sA: V3(-0.14, 0.075, 0.05), sB: V3(-0.245, 0.08, 0.058),
    stem: { cx: 0.03, cz: 0.02, y1: 0.0, y0: -0.285, hx0: 0.098, hz0: 0.082, hx1: 0.078, hz1: 0.066, rr: 0.045 },
    dotY: -0.2, touchY: -0.03, touch: [0.058, 0.058], circle: 0.056, matte: true,
    tipBulb: 0.05, micHead: V3(0.1, 0.18, -0.09),
  },
  "cmf-buds-pro": {
    head: [0.0, 0.075, 0.0, 0.145, 0.158, 0.17], housing: [-0.095, 0.08, 0.045, 0.1, 0.1, 0.11], D: 0.135,
    sA: V3(-0.135, 0.08, 0.05), sB: V3(-0.24, 0.085, 0.058),
    stem: { cx: 0.03, cz: 0.02, y1: 0.0, y0: -0.37, hx0: 0.09, hz0: 0.072, hx1: 0.062, hz1: 0.054, rr: 0.04 },
    dotY: -0.26, touchY: -0.035, touch: [0.05, 0.05], circle: 0.048, matte: true,
    tipBulb: 0.05, micHead: V3(0.1, 0.18, -0.08),
  },
};

function stemShape(v) {
  const P = STEM[v];
  const head = ellipsoid(...P.head);
  const housing = P.housing ? ellipsoid(...P.housing) : null;
  const S = P.stem;
  const stemFull = tapBox(S.cx, S.cz, S.y0, S.y1, S.hx0, S.hz0, S.hx1, S.hz1, S.rr);
  // The stem's half-width at height y (for placing things on its outer face).
  const hxAt = (y) => lerp(S.hx0, S.hx1, clamp01((S.y1 - y) / (S.y1 - S.y0)));
  const clear = P.clearTop != null;
  // Opaque stem: all of it for the opaque variants, or the upper part plus a plug at the end when the rest is clear.
  const stemTop = clear ? tapBox(S.cx, S.cz, P.clearTop, S.y1 + 0.02, S.hx0, S.hz0, hxAt(P.clearTop), lerp(S.hz0, S.hz1, clamp01((S.y1 - P.clearTop) / (S.y1 - S.y0))), S.rr) : stemFull;
  const stemPlug = clear ? tapBox(S.cx, S.cz, S.y0, S.y0 + P.plug, hxAt(S.y0 + P.plug), lerp(S.hz0, S.hz1, 1 - P.plug / (S.y1 - S.y0)), S.hx1, S.hz1, S.rr) : null;
  const D = P.D;
  const f = (x, y, z) => {
    let d = head(x, y, z);
    if (housing) d = smin(d, housing(x, y, z), 0.05);
    d = smin(d, stemTop(x, y, z), P.blend || 0.045);
    d = smax(d, x - D, 0.03);
    if (stemPlug) d = Math.min(d, stemPlug(x, y, z));
    return d;
  };
  // The clear shell: the lower stem a hair larger than the opaque parts it covers.
  const shell = clear ? tapBox(S.cx, S.cz, S.y0 + 0.004, P.clearTop + 0.01, hxAt(P.clearTop + 0.01) + 0.004, lerp(S.hz0, S.hz1, clamp01((S.y1 - P.clearTop) / (S.y1 - S.y0))) + 0.004, hxAt(S.y0) + 0.004, S.hz1 + 0.004, S.rr) : null;
  let whole = f;
  let tipCut = () => 1;
  if (P.sA) {
    const dir = P.sB.clone().sub(P.sA).normalize();
    tipCut = cap(P.sB, P.sB.clone().addScaledVector(dir, 0.14), 0.1);
  }
  whole = (x, y, z) => Math.min(f(x, y, z), tipCut(x, y, z), clear ? shell(x, y, z) : 9);
  const faceX = (y) => S.cx + hxAt(y);
  return { P, f, cut: whole, shell, clear, D, S, faceX, hxAt, min: [-0.34, -0.42, -0.28], max: [0.2, 0.3, 0.3] };
}

// Ear (open): a flat pod on a soft hook that loops up and round in the YZ plane (+Y up, -Z back), ending in a small bulb.
const OPEN_PTS = [V3(0, -0.14, 0.1), V3(0, -0.01, 0.07), V3(0, 0.12, 0.0), V3(0, 0.23, -0.11), V3(0, 0.28, -0.24), V3(0, 0.24, -0.35), V3(0, 0.13, -0.41), V3(0, 0.02, -0.39)];
/** A tube along a smooth curve whose radius tapers evenly (r0 at the start, r1 at the end), for the samples i0..i1. */
function taperedTube(samples, radii, i0, i1, grow = 0) {
  const lo = V3(1e9, 1e9, 1e9), hi = V3(-1e9, -1e9, -1e9);
  for (let i = i0; i <= i1; i++) { lo.min(samples[i]); hi.max(samples[i]); }
  const pad = Math.max(...radii) + grow + 0.06;
  const segs = [];
  for (let i = i0; i < i1; i++) {
    const a = samples[i], b = samples[i + 1];
    const d = b.clone().sub(a);
    segs.push({ ax: a.x, ay: a.y, az: a.z, dx: d.x, dy: d.y, dz: d.z, l2: d.lengthSq(), ra: radii[i] + grow, rb: radii[i + 1] + grow });
  }
  return (x, y, z) => {
    const ox = Math.max(lo.x - pad - x, 0, x - hi.x - pad), oy = Math.max(lo.y - pad - y, 0, y - hi.y - pad), oz = Math.max(lo.z - pad - z, 0, z - hi.z - pad);
    if (ox > 0 || oy > 0 || oz > 0) return Math.hypot(ox, oy, oz) + 0.05;
    let best = 1e9;
    for (const s of segs) {
      const px = x - s.ax, py = y - s.ay, pz = z - s.az;
      const t = Math.max(0, Math.min(1, (px * s.dx + py * s.dy + pz * s.dz) / s.l2));
      const d = Math.hypot(px - s.dx * t, py - s.dy * t, pz - s.dz * t) - (s.ra + (s.rb - s.ra) * t);
      if (d < best) best = d;
    }
    return best;
  };
}
function openShape() {
  const POD = V3(0.0, -0.3, 0.1);
  const pod = roundCylX(POD.x, POD.y, POD.z, 0.19, 0.11, 0.065);
  const podBack = ellipsoid(-0.06, POD.y, POD.z - 0.01, 0.1, 0.16, 0.17);
  const pts = OPEN_PTS;
  // One smooth curve through the points, with an even taper from the neck to a slim end.
  const N = 64;
  const samples = new THREE.CatmullRomCurve3(pts, false, "centripetal").getSpacedPoints(N);
  const R0 = 0.05, R1 = 0.027;
  const radii = samples.map((_, i) => lerp(R0, R1, i / N));
  let kNeck = 0, best = 1e9;
  samples.forEach((p, i) => { const d = p.distanceTo(pts[2]); if (d < best) { best = d; kNeck = i; } });
  const hookTube = taperedTube(samples, radii, kNeck, N);
  // A small smooth counterweight at the end, grown out of the hook.
  const last = samples[N], before = samples[N - 4];
  const tail = last.clone().sub(before).normalize();
  const bulbAt = last.clone().addScaledVector(tail, -0.005);
  const bulb = ellipsoid(bulbAt.x, bulbAt.y, bulbAt.z, 0.043, 0.048, 0.048);
  const hook = (x, y, z) => smin(hookTube(x, y, z), bulb(x, y, z), 0.07);
  const body = (x, y, z) => smin(smin(pod(x, y, z), podBack(x, y, z), 0.05), hook(x, y, z), 0.03);
  const neckClear = taperedTube(samples, radii, 0, kNeck + 1, 0.006);
  return { body, f: body, neckPts: pts, neckR: R0, neckClear, cut: (x, y, z) => Math.min(body(x, y, z), neckClear(x, y, z)), POD, min: [-0.2, -0.52, -0.58], max: [0.22, 0.42, 0.34] };
}

const SHAPES = {
  "nothing-ear1": () => stemShape("nothing-ear1"), "nothing-ear": () => stemShape("nothing-ear"), "nothing-ear-a": () => stemShape("nothing-ear-a"),
  "nothing-ear-stick": () => stemShape("nothing-ear-stick"), "nothing-ear-open": openShape,
  "cmf-buds": () => stemShape("cmf-buds"), "cmf-buds-pro": () => stemShape("cmf-buds-pro"),
};

/* ------------------------------------------------------------------ buds: parts */

/** What shows through the clear stem: a thin board with chips, a cell, a coil and a magnet. */
function stemInternals(M, S) {
  const P = S.P, st = S.S;
  const g = new THREE.Group();
  const yTop = P.clearTop, yBot = st.y0 + P.plug;
  const len = yTop - yBot, yMid = (yTop + yBot) / 2;
  const cx = st.cx, cz = st.cz;
  const board = new THREE.Mesh(new THREE.BoxGeometry(0.012, len * 0.78, st.hz1 * 1.35), M.pcb);
  board.position.set(cx - 0.012, yMid - len * 0.04, cz);
  const chipA = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.03, 0.026), M.chip);
  chipA.position.set(cx - 0.0, yMid + len * 0.18, cz - 0.014);
  const chipB = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.022, 0.034), M.chip);
  chipB.position.set(cx - 0.0, yMid - len * 0.12, cz + 0.012);
  const cell = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, Math.min(0.1, len * 0.45), 24), M.cell);
  cell.position.set(cx - 0.04, yMid + len * 0.16, cz);
  const coilPts = [];
  for (let i = 0; i <= 14; i++) coilPts.push(V3(cx + 0.028, yBot + len * 0.08 + (i / 14) * len * 0.5, cz + (i % 2 ? 0.026 : -0.026)));
  const coil = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coilPts), 40, 0.0035, 6), M.copper);
  const magnet = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.016, 20).rotateZ(Math.PI / 2), M.cell);
  magnet.position.set(cx + 0.02, yTop - 0.02, cz);
  // A few small silver and copper parts on the dark board.
  const solder = (dy, dz, sy, sz, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.016, sy, sz), m); b.position.set(cx + 0.002, yMid + dy, cz + dz); return b; };
  g.add(board, chipA, chipB, cell, coil, magnet,
    solder(len * 0.02, 0.018, 0.016, 0.012, M.cell), solder(-len * 0.28, -0.012, 0.012, 0.016, M.copper), solder(len * 0.3, 0.016, 0.01, 0.01, M.copper));
  return g;
}

function budStem(side, M, reg, S, v) {
  const P = S.P, st = S.S;
  const geo = cached(`nothing-${v}-bud`, () => sdfGeometry(S.f, S.min, S.max, STEP_BUD, P.matte
    ? { mix: (x, y) => sstep(-0.02, -0.07, y) }
    : {}));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, P.matte ? M.shell : M.body), "mics");
  g.add(head);
  if (S.clear) {
    const clearGeo = cached(`nothing-${v}-clear`, () => sdfGeometry(S.shell, [-0.2, st.y0 - 0.04, -0.2], [0.24, P.clearTop + 0.06, 0.2], STEP_BUD));
    const shell = reg(new THREE.Mesh(clearGeo, M.clear), "touch");
    shell.renderOrder = 3;
    g.add(shell, stemInternals(M, S));
  }
  // The dot: red on the right bud, white on the left.
  const dotMat = side === "R" ? M.redDot : M.white;
  const dotY = P.dotY;
  if (!P.matte) {
    const dot = discX(P.dotR, 0.006, dotMat);
    dot.position.set(S.faceX(dotY) + 0.001, dotY, st.cz);
    dot.renderOrder = 5;
    g.add(dot);
  }
  // Touch: a domed overlay on the stem's outer face, with the printed circle on the CMF stems.
  const touch = touchFace(P.touch[0], P.touch[1], 0.0, side);
  const tAt = V3(S.faceX(P.touchY) - 0.001, P.touchY, st.cz);
  const holder = touchHolder(touch, tAt, V3(1, 0, 0));
  g.add(holder);
  if (P.circle) {
    const ring = discX(P.circle, 0.004, mat({ color: M.P.accent, roughness: 0.5 }));
    ring.position.set(S.faceX(P.touchY) + 0.0003, P.touchY, st.cz);
    g.add(ring);
  }
  // Mics: a pinhole on the top of the head and one on the very end of the stem.
  const micMat = M.inner.clone();
  micMat.emissive = new THREE.Color(0);
  const mic = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.006, 16).rotateZ(Math.PI / 2), micMat), "mics");
  const mp = surfacePoint(S.f, V3(P.micHead.x - 0.1, P.micHead.y, P.micHead.z), V3(1, 0.15, 0).normalize(), 0.5);
  mic.position.copy(mp);
  mic.quaternion.setFromUnitVectors(V3(1, 0, 0), V3(1, 0.15, 0).normalize());
  g.add(mic);
  const end = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.006, 16), M.inner);
  end.position.set(st.cx, st.y0 + 0.001, st.cz + 0.0);
  g.add(end);
  if (P.metalPlug) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(st.hx1 * 0.98, 0.006, 8, 40).rotateX(Math.PI / 2), M.metal);
    band.position.set(st.cx, st.y0 + P.plug + 0.002, st.cz);
    band.scale.set(1, 1, st.hz1 / st.hx1);
    g.add(band);
  }
  let tipGroup;
  if (P.sA) {
    tipGroup = earTip(M, reg, P.tipBulb);
    placeTip(tipGroup, P.sA, P.sB);
    tipGroup.scale.setScalar(0.85);
  } else {
    // Ear (stick): no tip. The ear-side speaker grille is a flush patch on the head (a cap of the same ellipsoid, a hair
    // proud), so the head stays smooth; it rides out on explode.
    tipGroup = new THREE.Group();
    const [hx, hy, hz, rx, ry, rz] = P.head;
    const capGeo = new THREE.SphereGeometry(1, 56, 20, 0, Math.PI * 2, 0, 0.62).rotateZ(Math.PI / 2).scale(rx + 0.0025, ry + 0.0025, rz + 0.0025);
    const uv = capGeo.attributes.uv, pos = capGeo.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.5 + pos.getZ(i) / 0.17, 0.5 + pos.getY(i) / 0.17);
    const grille = reg(new THREE.Mesh(capGeo, M.headGrille), "tips");
    grille.position.set(hx, hy, hz);
    M.headGrille.map.wrapS = M.headGrille.map.wrapT = THREE.RepeatWrapping;
    tipGroup.add(grille);
  }
  const drv = driverGroup(M, reg);
  drv.position.set(-0.08, P.head[1], 0);
  g.add(tipGroup, drv);
  return { group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMat: mic.material, micAt: mp.clone(), tipBase: tipGroup.position.x, drvBase: drv.position.x };
}

function budOpen(side, M, reg, S, v) {
  const geo = cached(`nothing-${v}-bud`, () => sdfGeometry(S.body, S.min, S.max, STEP_BUD));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.body), "mics");
  g.add(head);
  // The clear neck at the root of the hook, with a board, a cell and a chip inside.
  const neckGeo = cached(`nothing-${v}-clear`, () => sdfGeometry(S.neckClear, [-0.1, -0.22, -0.12], [0.1, 0.18, 0.22], STEP_BUD));
  const neck = reg(new THREE.Mesh(neckGeo, M.clear), "touch");
  neck.renderOrder = 3;
  g.add(neck);
  const [n0, n1, n2] = S.neckPts;
  const along = (mesh, a, b, t) => {
    const mid = a.clone().lerp(b, t);
    mesh.position.copy(mid);
    mesh.quaternion.setFromUnitVectors(V3(0, 1, 0), b.clone().sub(a).normalize());
    return mesh;
  };
  g.add(along(new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.2, 0.05), M.pcb), n0, n2, 0.5));
  const cellM = along(new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.07, 20), M.cell), n0, n1, 0.5);
  cellM.position.x -= 0.02;
  g.add(cellM);
  g.add(along(new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.03, 0.024), M.chip), n1, n2, 0.5));
  // The dot, on the pod's face, red or white.
  const dot = discX(0.022, 0.006, side === "R" ? M.redDot : M.white);
  dot.position.set(S.POD.x + 0.115, S.POD.y - 0.1, S.POD.z + 0.06);
  g.add(dot);
  // The driver face on the ear side of the pod: a dark grille.
  const grille = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.008, 48).rotateZ(Math.PI / 2), M.darkGrille), "tips");
  grille.position.set(S.POD.x - 0.115, S.POD.y, S.POD.z);
  const tipGroup = new THREE.Group();
  tipGroup.add(grille);
  const touch = touchFace(0.1, 0.1, 0.0, side);
  const holder = touchHolder(touch, V3(S.POD.x + 0.113, S.POD.y + 0.02, S.POD.z), V3(1, 0, 0));
  g.add(holder);
  const micMat = M.inner.clone();
  micMat.emissive = new THREE.Color(0);
  const mic = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.006, 16).rotateZ(Math.PI / 2), micMat), "mics");
  mic.position.set(S.POD.x + 0.1, S.POD.y + 0.16, S.POD.z - 0.04);
  g.add(mic, tipGroup);
  const drv = driverGroup(M, reg);
  drv.position.set(-0.07, S.POD.y, S.POD.z);
  g.add(drv);
  return { group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMat: mic.material, micAt: mic.position.clone(), tipBase: tipGroup.position.x, drvBase: drv.position.x };
}

/* ------------------------------------------------------------------ cases */

// Plan half-width/depth, plan corner radius, edge rounding, height, lid height, lid dome. `pose` seats each bud:
// position (x out from the centre, y above the deck, z) and the right bud's Euler rotation (the left bud mirrors it).
// The wells are cut from the bud's own shape, grown by `margin`. `lid`: "clear" or "solid".
// The bud lies on its side (local +Z up), nozzle towards the centre, stem towards the front.
const SIDE = [-Math.PI / 2, 0, 0];
const CASES = {
  "nothing-ear1": {
    hw: 0.53, hd: 0.5, r: 0.17, rr: 0.15, H: 0.54, LH: 0.27, dome: 0.0, lid: "clear", usb: true, led: true, margin: 0.014,
    diag: true, budScale: 0.88, pose: { x: 0.25, y: 0.0, z: -0.1, rot: [SIDE[0], 0, -0.5] }, view: 6.4, button: { side: "R", y: 0.45 }, hinge: true,
    dimple: { x: 0.13, z: 0.2, R: 0.1 },
  },
  "nothing-ear": {
    hw: 0.57, hd: 0.46, r: 0.3, rr: 0.15, H: 0.54, LH: 0.27, dome: 0.03, lid: "clear", usb: true, led: true, margin: 0.014,
    diag: true, budScale: 0.88, pose: { x: 0.27, y: 0.0, z: -0.1, rot: [SIDE[0], 0, -0.5] }, view: 6.5, button: { side: "R", y: 0.45 }, hinge: true,
    dimple: { x: 0.14, z: 0.17, R: 0.1 },
  },
  "nothing-ear-a": {
    hw: 0.63, hd: 0.43, r: 0.43, rr: 0.15, H: 0.5, LH: 0.25, dome: 0.03, lid: "clear", usb: true, led: true, margin: 0.014,
    diag: true, budScale: 0.88, pose: { x: 0.3, y: 0.0, z: -0.08, rot: [SIDE[0], 0, -0.5] }, view: 6.4, button: { side: "R", y: 0.45 }, hinge: true,
  },
  "nothing-ear-open": {
    hw: 1.16, hd: 0.42, r: 0.42, rr: 0.12, H: 0.4, LH: 0.2, dome: 0.02, lid: "clear", usb: true, led: true, margin: 0.014,
    pose: { x: 0.5, y: 0.0, z: 0.06, rot: [0, 0, Math.PI / 2] }, view: 8.6, button: null, hinge: true,
  },
  "cmf-buds": {
    hw: 0.53, hd: 0.5, r: 0.2, rr: 0.15, H: 0.52, LH: 0.26, dome: 0.0, lid: "solid", usb: true, led: true, margin: 0.014,
    diag: true, budScale: 0.88, pose: { x: 0.25, y: 0.0, z: -0.1, rot: [SIDE[0], 0, -0.5] }, view: 6.4, button: { side: "front", y: 0.4 }, hinge: false,
    dial: { x: -0.23, z: -0.22, R: 0.125, clear: true },
  },
  "cmf-buds-pro": {
    hw: 0.53, hd: 0.5, r: 0.15, rr: 0.12, H: 0.52, LH: 0.26, dome: 0.0, lid: "solid", usb: true, led: true, margin: 0.014,
    pose: { x: 0.31, y: 0.0, z: -0.02, rot: [SIDE[0], 0, 0.3] }, view: 6.4, button: { side: "front", y: 0.4 }, hinge: false,
    dial: { x: -0.23, z: -0.22, R: 0.13, clear: false },
  },
};
const STEP_CASE = 0.0078;
const CASE_Y = -1.0;
const DECK_DROP = 0.03;

/** The pose of one bud in case coordinates, and the matrix from the bud's space into the case's. */
function budPlacement(C, HB, side) {
  const dir = side === "R" ? 1 : -1;
  const [rx, ry, rz] = C.pose.rot;
  const sc = C.budScale || 1;
  let pos = V3(dir * C.pose.x, HB - DECK_DROP + C.pose.y, C.pose.z);
  let quat = new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, dir * ry, dir * rz, "XYZ"));
  let scl = V3(dir * sc, sc, sc);
  if (C.diag && dir < 0) {
    // Point-symmetric (diagonal) layout: the left bud is the right bud's pose turned half a revolution about the case's
    // axis. The left bud is a mirror image, so it lies on its other face (a mirror in local Z instead of X).
    pos = V3(-C.pose.x, pos.y, -C.pose.z);
    quat = new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), Math.PI).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, "XYZ")));
    scl = V3(sc, sc, -sc);
  }
  return { dir, pos, quat, scale: sc, scl, matrix: new THREE.Matrix4().compose(pos, quat, scl) };
}
function wellFields(S, C, HB) {
  const mk = (side) => {
    const e = budPlacement(C, HB, side).matrix.clone().invert().elements;
    const [b0, b1, b2, , b4, b5, b6, , b8, b9, b10, , b12, b13, b14] = e;
    return (x, y, z) => {
      const lx = b0 * x + b4 * y + b8 * z + b12, ly = b1 * x + b5 * y + b9 * z + b13, lz = b2 * x + b6 * y + b10 * z + b14;
      const rr = Math.hypot(lx, ly, lz);
      return rr > 0.9 ? rr - 0.86 : S.cut(lx, ly, lz);
    };
  };
  const L = mk("L"), R = mk("R");
  return (x, y, z) => Math.min(L(x, y, z), R(x, y, z)) - C.margin;
}

function caseShapes(v, S) {
  const C = CASES[v];
  const { hw, hd, r, rr, H, LH, dome } = C;
  const HB = H - LH, T = 0.036, g = 0.005;
  const slab = roundSlab(hw, hd, r, 0, H, rr);
  const outer = (x, y, z) => slab(x, y, z) - (dome ? dome * Math.max(0, Math.min(1, (y - HB) / LH)) * Math.max(0, 1 - (x / hw) ** 2) : 0);
  const cavity = roundSlab(hw - T, hd - T, Math.max(0.03, r - T), HB - 0.2, H - T - 0.01, Math.max(0.02, rr - T));
  const deck = roundSlab(hw - T, hd - T, Math.max(0.03, r - T), HB - DECK_DROP, HB + 0.2, 0.01);
  const wells = wellFields(S, C, HB);
  const usb = roundBox(0, HB * 0.42, -hd, 0.048, 0.015, 0.03, 0.013);
  const base = (x, y, z) => {
    let d = smax(outer(x, y, z), y - (HB - g), 0.022);
    d = smax(d, -deck(x, y, z), 0.022);
    d = smax(d, -Math.max(wells(x, y, z), outer(x, y, z) + 0.045), 0.012); // never cut through the skin
    if (C.usb) d = smax(d, -usb(x, y, z), 0.003);
    return d;
  };
  // A shallow round thumb dimple in the lid's roof.
  const dm = C.dimple;
  const roofAt = (x) => H + (dome ? dome * Math.max(0, 1 - (x / hw) ** 2) : 0);
  const dimpleCut = dm ? sphere(dm.x, roofAt(dm.x) + 0.22 - 0.024, dm.z, 0.22) : null;
  const lid = (x, y, z) => {
    let d = smax(smax(outer(x, y, z), HB + g - y, 0.024), -cavity(x, y, z), 0.026);
    if (dimpleCut) d = smax(d, -dimpleCut(x, y, z), 0.012);
    return d;
  };
  return { C, HB, outer, base, lid, roofAt };
}

function buildCase(v, S, M, reg) {
  const SH = caseShapes(v, S);
  const { hw, hd, H } = SH.C;
  const C = SH.C;
  const HB = SH.HB;
  const classify = (x, y, z) => (SH.outer(x, y, z) < -0.027 ? 1 : 0);
  const pad = 0.03;
  const baseGeo = cached(`nothing-${v}-case`, () => sdfGeometry(SH.base, [-hw - pad, -pad, -hd - pad], [hw + pad, HB + 0.02, hd + pad], STEP_CASE, { classify }));
  const lidGeo = cached(`nothing-${v}-lid`, () => sdfGeometry(SH.lid, [-hw - pad, HB - 0.02, -hd - pad], [hw + pad, H + 0.08, hd + pad], STEP_CASE, { classify }).translate(0, -HB, hd));
  const caseGroup = new THREE.Group();
  caseGroup.position.y = CASE_Y;
  const base = reg(new THREE.Mesh(baseGeo, [M.case, M.tray]), "case");
  const clearLid = C.lid === "clear";
  const lid = reg(new THREE.Mesh(lidGeo, clearLid ? [M.clearLid, M.clearDeep] : [M.caseLidSolid, M.tray]), "case");
  if (clearLid) lid.renderOrder = 2;
  caseGroup.add(base);
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, HB, -hd);
  lidPivot.add(lid);
  lidPivot.rotation.x = -1.9;
  caseGroup.add(lidPivot);

  // The thumb dimple's rim catches the light, so the dent reads on the clear lid.
  if (C.dimple) {
    const dm = C.dimple;
    const rimMesh = new THREE.Mesh(new THREE.TorusGeometry(dm.R, 0.0045, 10, 72).rotateX(Math.PI / 2), M.rim);
    rimMesh.position.set(dm.x, SH.roofAt(dm.x) - HB + 0.001, dm.z + hd);
    rimMesh.renderOrder = 3;
    lidPivot.add(rimMesh);
  }
  if (C.hinge) {
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, hw * 0.9, 24).rotateZ(Math.PI / 2), M.metal);
    barrel.position.set(0, HB + 0.005, -hd + 0.015);
    caseGroup.add(barrel);
  }
  // A small pairing button: on the right side for Nothing, on the front for CMF (between the buds).
  if (C.button) {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.012, 24), M.button);
    if (C.button.side === "front") {
      b.rotation.x = Math.PI / 2;
      b.position.set(0, HB * C.button.y + 0.02, hd - 0.004);
    } else {
      b.rotation.z = Math.PI / 2;
      b.position.set(hw - 0.004, HB * C.button.y + 0.02, hd * 0.3);
    }
    caseGroup.add(b);
  }
  // The CMF dial: a solid disc with a rim, lying flat on the lid's outer face near a corner, clear of the edges.
  if (C.dial) {
    const D = C.dial;
    const dialG = new THREE.Group();
    const th = 0.034;
    const rimMat = D.clear ? M.clearLid.clone() : M.metal;
    if (D.clear) { rimMat.opacity = 0.55; rimMat.color.set(0xe9eef1); }
    const discMat = D.clear ? M.clearLid.clone() : M.dial;
    if (D.clear) { discMat.opacity = 0.35; discMat.color.set(0xe3e9ec); }
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(D.R * 0.9, D.R * 0.9, th, 56), D.clear ? discMat : [M.dial, M.metal, M.metal]);
    disc.position.y = th / 2 - 0.004;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(D.R * 0.94, D.R * 0.075, 14, 72).rotateX(Math.PI / 2), rimMat);
    rim.position.y = th - 0.004 - D.R * 0.02;
    const notch = new THREE.Mesh(new THREE.BoxGeometry(D.R * 0.7, 0.004, 0.014), D.clear ? M.cell : M.inner);
    notch.position.set(D.R * 0.22, th - 0.0015, 0);
    dialG.add(disc, rim, notch);
    if (D.clear) { disc.renderOrder = 3; rim.renderOrder = 3; }
    dialG.position.set(D.x, H - HB, D.z + hd);
    dialG.userData.part = "case";
    disc.userData.part = rim.userData.part = "case";
    lidPivot.add(dialG);
  }
  // The single front LED dot, on the base just under the seam.
  const ledMat = new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false });
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.011, 14, 10), ledMat);
  dot.scale.z = 0.4;
  dot.position.set(0, HB * 0.62, hd + 0.001);
  dot.userData.part = "case";
  caseGroup.add(dot);
  return { caseGroup, lidPivot, leds: [dot], HB, D: hd * 2, C: SH.C };
}

/* ------------------------------------------------------------------ the stick's twist-open cylinder case */

const STICK = { R: 0.29, L: 0.835, red: 0.116 };
function stickCaseShapes(S) {
  const { R, L } = STICK;
  const Ls = L - 0.12; // the sleeve's half-length (the end caps take the rest)
  // The buds lie across the tray, heads at the back, stems towards the window, tilted a little in opposite directions.
  const C = {
    hw: L, hd: R, H: R * 2, LH: R, budScale: 0.78, margin: 0.012, view: 7.8,
    pose: { x: 0.33, y: 0.15, z: -0.02, rot: [0, -Math.PI / 2 + 0.3, Math.PI / 2] },
  };
  // The inner tray: a half-round bar with a flat deck, recessed wells cut from the buds' own shape.
  const core = roundCylX(0, 0, 0, 0.245, Ls, 0.05);
  const wells = wellFields(S, C, DECK_DROP);
  const tray = (x, y, z) => {
    let d = smax(core(x, y, z), y - 0.07, 0.012);
    d = smax(d, -Math.max(wells(x, y, z), core(x, y, z) + 0.04), 0.01);
    return d;
  };
  // The outer sleeve: a thin white tube with a long rounded window about a third of the way round.
  const shellO = roundCylX(0, 0, 0, R, Ls, 0.03), shellI = roundCylX(0, 0, 0, R - 0.024, Ls + 0.1, 0);
  const Lw = 0.66, zw = 0.25;
  const window = (x, y, z) => Math.max(Math.hypot(Math.max(Math.abs(x) - (Lw - zw), 0), z) - zw, 0.02 - y);
  const sleeve = (x, y, z) => smax(smax(shellO(x, y, z), -shellI(x, y, z), 0.006), -window(x, y, z), 0.012);
  return { C, tray, sleeve, Ls };
}

function buildStickCase(S, M, reg) {
  const { R, L } = STICK;
  const SH = stickCaseShapes(S);
  const { Ls } = SH;
  const trayGeo = cached("nothing-nothing-ear-stick-tray", () => sdfGeometry(SH.tray, [-Ls - 0.04, -0.27, -0.27], [Ls + 0.04, 0.27, 0.27], 0.0065));
  const sleeveGeo = cached("nothing-nothing-ear-stick-sleeve", () => sdfGeometry(SH.sleeve, [-Ls - 0.04, -R - 0.03, -R - 0.03], [Ls + 0.04, R + 0.03, R + 0.03], 0.0065));
  const capGeo = cached("nothing-nothing-ear-stick-cap", () => sdfGeometry(roundCylX(0, 0, 0, R, 0.056, 0.03), [-0.08, -R - 0.03, -R - 0.03], [0.08, R + 0.03, R + 0.03], 0.0065));
  const caseGroup = new THREE.Group();
  caseGroup.position.y = CASE_Y + R;
  caseGroup.add(reg(new THREE.Mesh(trayGeo, mat({ color: M.P.accent, roughness: 0.6, bump: 0.1 })), "case"));
  // The clear tube round the tray, seen through the sleeve's window.
  const tube = reg(new THREE.Mesh(new THREE.CylinderGeometry(R - 0.028, R - 0.028, Ls * 2, 72, 1, true).rotateZ(Math.PI / 2), M.clear), "case");
  tube.renderOrder = 2;
  caseGroup.add(tube);
  // The twist sleeve rotates round the tube.
  const lidPivot = new THREE.Group();
  lidPivot.add(reg(new THREE.Mesh(sleeveGeo, M.case), "case"));
  caseGroup.add(lidPivot);
  // Fixed end caps: white at one end, red at the other.
  const capW = reg(new THREE.Mesh(capGeo, M.case), "case");
  capW.position.x = -(L - 0.06);
  const capR = reg(new THREE.Mesh(capGeo, mat({ color: RED, roughness: 0.4 })), "case");
  capR.position.x = L - 0.06;
  caseGroup.add(capW, capR);
  // The single charging LED, on the red end.
  const ledMat = new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false });
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.011, 14, 10), ledMat);
  dot.scale.x = 0.4;
  dot.position.set(L - 0.004, 0, 0);
  dot.userData.part = "case";
  caseGroup.add(dot);
  return { caseGroup, lidPivot, leds: [dot], HB: DECK_DROP, D: R * 2, C: SH.C };
}

/* ------------------------------------------------------------------ assembly + behaviour */

/**
 * Nothing and CMF earbuds. `variant`: "nothing-ear1" | "nothing-ear" | "nothing-ear-a" | "nothing-ear-stick" |
 * "nothing-ear-open" | "cmf-buds" | "cmf-buds-pro" (the scene ids). `finish`: one of FINISHES[variant] (the first is the default).
 */
export function createNothingBuds(variant = "nothing-ear", finish = null) {
  if (!SHAPES[variant]) variant = "nothing-ear";
  if (!FINISHES[variant].includes(finish)) finish = FINISHES[variant][0];
  const M = materials(variant, finish);
  const S = SHAPES[variant]();
  const stick = variant === "nothing-ear-stick";
  const partMats = {};
  const root = new THREE.Group();
  root.name = variant;
  const reg = (mesh, part) => {
    mesh.userData.part = part;
    mesh.castShadow = true;
    const copy = (m) => { const c = m.clone(); if (m.customProgramCacheKey !== THREE.Material.prototype.customProgramCacheKey) { c.onBeforeCompile = m.onBeforeCompile; c.customProgramCacheKey = m.customProgramCacheKey; } return c; };
    mesh.material = Array.isArray(mesh.material) ? mesh.material.map(copy) : copy(mesh.material);
    for (const m of [mesh.material].flat()) (partMats[part] ||= new Set()).add(m);
    return mesh;
  };

  const built = stick ? buildStickCase(S, M, reg) : buildCase(variant, S, M, reg);
  const { caseGroup, lidPivot, leds, HB, D, C } = built;
  root.add(caseGroup);

  const makeBud = variant === "nothing-ear-open" ? budOpen : budStem;
  const sides = {};
  const rest = {};
  for (const side of ["L", "R"]) {
    const P = budPlacement(C, HB, side);
    const sideGroup = new THREE.Group();
    const mount = new THREE.Group();
    const bud = makeBud(side, M, reg, S, variant);
    bud.group.scale.copy(P.scl);
    mount.add(bud.group);
    mount.quaternion.copy(P.quat);
    sideGroup.add(mount);
    sideGroup.position.set(P.pos.x, caseGroup.position.y + P.pos.y, P.pos.z);
    rest[side] = sideGroup.position.clone();
    root.add(sideGroup);
    sides[side] = { ...bud, sideGroup, mount, scl: P.scl };
  }
  root.position.y = 0.1;
  root.scale.setScalar(variant === "nothing-ear-open" ? 0.92 : 1.15);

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
  const openAngle = 1.9;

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
    finish,
    views: {
      home: { az: 0.45, polar: 1.28, r: C.view },
      sound: { az: 0.45, polar: 1.28, r: C.view },
      controls: { az: 1.2, polar: 1.32, r: C.view - 1.4 },
      device: { az: -0.25, polar: 1.12, r: C.view - 0.4 },
      explode: { az: 0.6, polar: 1.15, r: C.view + 1.4 },
      minR: 3.2, maxR: 13,
    },
    anchors: {
      touch: () => sides.R.touch.localToWorld(V(0, 0.06, 0)),
      mics: () => sides.L.head.localToWorld(sides.L.micAt.clone()),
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
      lidPivot.rotation.x = stick ? Math.PI * (1 - easeInOut(lidOpen)) : -openAngle * easeInOut(lidOpen);
      for (const side of ["L", "R"]) {
        const sd = sides[side];
        const dir = side === "R" ? 1 : -1;
        const bob = Math.sin(t * 1.1 + (dir > 0 ? 0 : 1.7)) * 0.03 * e;
        const p = rest[side];
        sd.sideGroup.position.set(p.x + dir * 0.3 * e, p.y + 0.45 * e + bob, p.z);
        sd.tipGroup.position.x = sd.tipBase - 0.3 * e;
        sd.driverGroup.visible = e > 0.02;
        sd.driverGroup.position.x = sd.drvBase - 0.16 * e;
        const sc = 1 + thump * 0.02;
        sd.group.scale.set(sd.scl.x * sc, sd.scl.y * sc, sd.scl.z * sc);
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
