// Procedural Samsung Galaxy Buds Live (SM-R180, 2020), shaped from product photos:
//   * Each bud is an open-type "bean": a glossy metal-look outer cap (the touch surface) over a matte inner body,
//     split by a hairline groove. The outer cap carries a long capsule mesh, a mic pinhole and the bass-duct slit.
//     The inner side has a short oval sound nozzle (no silicone tip), a vertical mesh vent, a mic pinhole and an
//     oval pad with two gold charging pins.
//   * The case is a soft rounded square (50 x 50 x 27.8 mm) with a glossy lid on a rear tab hinge, a matte tray with
//     two bean-shaped wells, a lid with matching pockets and a hinge slot, a status LED on the front, L / R marks.
// Everything is modelled in millimetres (1 scene unit = 40 mm), meshed from signed-distance fields and kept in the
// shared mesh cache under "gbl-" keys so the website can build them in a worker. No logos.
// Same API as createSonyBuds, so the stage, effects, hotspots and UI drive it unchanged.
import * as THREE from "three";
import { grainTexture } from "./textures.js";
import { touchPanelMaterial } from "./headphones.js";
import { cached as cached0 } from "./geo-cache.js";
const cached = (k, f) => cached0(k, () => { const t = performance.now(); const r = f(); console.log(k, Math.round(performance.now() - t), "ms"); return r; });
import { sdfGeometry, sphere, capsule, roundBox, roundSlab, smin, smax } from "./sdf.js";

const MM = 1 / 40; // scene units per millimetre
const GRAIN = grainTexture(512, 0.7);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const sstep = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };

function canvasTex(w, h, draw, { repeat = false, aniso = 4 } = {}) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = aniso;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
/** Fine, low-contrast metal mesh: never a bright white patch under the showroom key light. */
const meshTex = () => canvasTex(64, 64, (x, w, h) => {
  x.fillStyle = "#050607"; x.fillRect(0, 0, w, h);
  x.strokeStyle = "#252a30"; x.lineWidth = 5;
  for (let i = -h; i <= w + h; i += 16) {
    x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h, h); x.stroke();
    x.beginPath(); x.moveTo(i + h, 0); x.lineTo(i, h); x.stroke();
  }
}, { repeat: true, aniso: 8 });
/** A round "L" / "R" mark: a slightly lighter disc with a darker letter. */
const markTex = (ch) => canvasTex(128, 128, (x, w, h) => {
  x.clearRect(0, 0, w, h);
  x.fillStyle = "rgba(255,255,255,0.10)"; x.beginPath(); x.arc(w / 2, h / 2, w * 0.46, 0, Math.PI * 2); x.fill();
  x.strokeStyle = "rgba(0,0,0,0.5)"; x.lineWidth = 3; x.beginPath(); x.arc(w / 2, h / 2, w * 0.45, 0, Math.PI * 2); x.stroke();
  x.fillStyle = "rgba(255,255,255,0.55)"; x.font = "bold 70px sans-serif"; x.textAlign = "center"; x.textBaseline = "middle";
  x.fillText(ch, w / 2, h / 2 + 4);
});

/* ------------------------------------------------------------------ finishes + materials */

// Mystic Black is the default; Mystic Bronze is the other classic finish.
const FINISHES = {
  black: {
    // Glossy injection-moulded plastic, not chrome: clearcoat gives the highlight without white mirror patches.
    shell: { color: 0x0d0e11, metalness: 0.18, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.12 },
    matte: { color: 0x1d1e22, metalness: 0, roughness: 0.5, bump: 0.12 },
    caseOuter: { color: 0x0f1013, metalness: 0.25, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.05 },
    // The tray is an almost-black, dry satin moulding.  Keeping it very rough and neutral prevents the blue
    // studio rim lights from turning the interior into a blue plastic insert.
    caseIn: { color: 0x0b0c0e, metalness: 0, roughness: 0.92, bump: 0.1 },
    gold: 0xc9a25a,
  },
  bronze: {
    shell: { color: 0xc58468, metalness: 0.9, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.05 },
    matte: { color: 0x7d4f45, metalness: 0, roughness: 0.55, bump: 0.12 },
    caseOuter: { color: 0xa66e5c, metalness: 0.5, roughness: 0.2, clearcoat: 0.9, clearcoatRoughness: 0.08 },
    caseIn: { color: 0x8e5f55, metalness: 0, roughness: 0.6, bump: 0.2 },
    gold: 0xe0b46a,
  },
};

function mat(o) {
  return new THREE.MeshPhysicalMaterial({
    color: o.color, roughness: o.roughness, metalness: o.metalness || 0, clearcoat: o.clearcoat || 0, clearcoatRoughness: o.clearcoatRoughness ?? 0.5,
    bumpMap: o.bump ? GRAIN : null, bumpScale: o.bump || 0,
  });
}
/** One material with two finishes blended per vertex by aMix: glossy cap flowing into the matte body. */
function twoTone(base, alt) {
  const m = base.clone();
  const c2 = new THREE.Color(alt.color);
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uColor2 = { value: c2 };
    sh.uniforms.uRough2 = { value: alt.roughness };
    sh.uniforms.uMetal2 = { value: alt.metalness || 0 };
    sh.uniforms.uCoat2 = { value: alt.clearcoat ?? 0 };
    sh.vertexShader = "attribute float aMix;\nvarying float vMix;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvMix = aMix;");
    sh.fragmentShader = "uniform vec3 uColor2;\nuniform float uRough2;\nuniform float uMetal2;\nuniform float uCoat2;\nvarying float vMix;\n" + sh.fragmentShader
      .replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, uColor2, vMix);")
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, uRough2, vMix);")
      .replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\nmetalnessFactor = mix(metalnessFactor, uMetal2, vMix);")
      .replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat = mix(material.clearcoat, uCoat2, vMix);\n#endif");
  };
  m.customProgramCacheKey = () => "gbl-twoTone";
  return m;
}

function materials(finish) {
  const F = FINISHES[finish];
  return {
    shell: twoTone(mat(F.shell), F.matte),
    case: mat(F.caseOuter),
    inner: mat(F.caseIn),
    // Openings must stay charcoal under every view: no environment reflection or back-face flash.
    dark: new THREE.MeshBasicMaterial({ color: 0x050607, side: THREE.DoubleSide, toneMapped: false }),
    mesh: new THREE.MeshBasicMaterial({ color: 0x1e2328, map: meshTex(), side: THREE.DoubleSide, toneMapped: false }),
    mic: new THREE.MeshStandardMaterial({ color: 0x070809, roughness: 0.82, metalness: 0.1, emissive: 0x000000, side: THREE.DoubleSide }),
    gold: new THREE.MeshPhysicalMaterial({ color: F.gold, metalness: 1, roughness: 0.25 }),
    driver: new THREE.MeshPhysicalMaterial({ color: 0x9aa0ab, roughness: 0.35, metalness: 0.6, clearcoat: 0.6, iridescence: 0.3 }),
    magnet: new THREE.MeshStandardMaterial({ color: 0x55585f, roughness: 0.3, metalness: 1 }),
    hinge: new THREE.MeshPhysicalMaterial({ color: F.caseOuter.color, metalness: 0.7, roughness: 0.3, clearcoat: 0.6 }),
  };
}

/* ------------------------------------------------------------------ the bean (millimetres, bud-local)
   +X is outward (the glossy cap), -X inward (the nozzle side), Y runs along the bean's length (small lobe at +Y),
   Z across it (the concave side at +Z). The left bud is this mirrored in X. */

// A Buds Live is a kidney bean rather than two balls joined at a waist.  Its outside is one long capsule arc;
// a distant circle takes just a shallow bite from the inner edge.  This avoids the unmistakable peanut pinch.
const CONCAVE = { y: 1.6, z: 22.0, r: 18.5 };
/** Signed 2D distance to the bean outline (negative inside), exact circles blended with smin / smax. */
export function beanD(y, z) {
  const ay = y + 5.4, az = z - 0.15, by = 10.9, bz = -0.8;
  const h = clamp01((ay * by + az * bz) / (by * by + bz * bz));
  const a = Math.hypot(ay - by * h, az - bz * h) - 8.1;
  const c = Math.hypot(y - CONCAVE.y, z - CONCAVE.z) - CONCAVE.r;
  return smax(a, -c, 0.85);
}
const XC = -0.25, TH = 6.5, RR = 4.6, XS = XC; // body centre plane, half thickness, edge round, gloss/matte split
/** 2D capsule distance in the (y, z) plane. */
const cap2 = (y, z, y1, z1, y2, z2, r) => {
  const bay = y2 - y1, baz = z2 - z1, pay = y - y1, paz = z - z1;
  const h = clamp01((pay * bay + paz * baz) / (bay * bay + baz * baz || 1));
  return Math.hypot(pay - bay * h, paz - baz * h) - r;
};

// Feature layout on the bud (y, z in mm).
const OUTER = {
  grille: [-6.0, 3.9, -1.2, 3.7, 1.35], // long capsule mesh near the concave edge
  mic: [8.6, 0.6, 0.8], // mic pinhole on the small lobe
  duct: [-8.6, -4.4, 0.4, -6.3, 0.7], // bass-duct slit along the convex edge
  ductHole: [-9.4, -4.0, 1.0],
};
const INNER = {
  vent: [-6.4, -0.9, -1.4, -0.9, 1.3], // vertical mesh vent
  mic: [-3.4, 3.4, 0.7],
  pad: [-9.4, -0.9, -9.4, 1.6, 2.3], // charging pad footprint
  pins: [[-9.4, -0.55], [-9.4, 1.25]],
};
const NOZZLE = { dir: V3(-1, 0.22, -0.08).normalize(), base: V3(-4.8, 5.4, -1.2), len: 3.6, end: 3.35, r: 2.15, holeR: 1.4 };

let _bud = null;
function budShape() {
  if (_bud) return _bud;
  const { dir: dN, base: B0, len, end, r } = NOZZLE;
  const nzA = capsule(B0.x, B0.y - 1.0, B0.z, B0.x + dN.x * len, B0.y - 1.0 + dN.y * len, B0.z + dN.z * len, r);
  const nzB = capsule(B0.x, B0.y + 1.0, B0.z, B0.x + dN.x * len, B0.y + 1.0 + dN.y * len, B0.z + dN.z * len, r);
  const E = B0.clone().addScaledVector(dN, end);
  const low = sphere(0, -5.25, 0.45, 7.35);
  const high = sphere(0, 5.45, -0.5, 7.25);
  const spine = capsule(0, -5.25, 0.45, 0, 5.45, -0.5, 7.08);
  // A very distant cutter: only a sub-millimetre of concavity at the inner mid-edge, never a waist.
  const dish = capsule(-48, 1.4, 43, 48, 1.4, 43, 36.0);
  const base = (x, y, z) => {
    // A genuinely 3D bean: two similarly sized exact spheres blended into an exact capsule.  It is round in
    // every direction (unlike the former extruded 2D outline) and remains a smooth lozenge in profile.
    let d = smin(smin(spine(x, y, z), low(x, y, z), 1.35), high(x, y, z), 1.35);
    // The inner edge is only lightly dished.  The cutter runs through X, so it changes the bean outline without
    // leaving a planar side face.
    d = smax(d, -dish(x, y, z), 0.9);
    // Short, softly blended wing / sound nub on the inner side; there is deliberately no long stem.
    let nz = smin(nzA(x, y, z), nzB(x, y, z), 1.5);
    nz = smax(nz, (x - B0.x) * dN.x + (y - B0.y) * dN.y + (z - B0.z) * dN.z - end, 0.75);
    d = smin(d, nz, 1.55);
    return d;
  };
  const f = (x, y, z) => {
    const b0 = base(x, y, z);
    if (b0 > 2.5 || b0 < -3.5) return b0;
    let d = b0;
    // Sound-port recess in the nozzle's flat end.
    const vx = x - E.x, vy = y - E.y, vz = z - E.z;
    const t = vx * dN.x + vy * dN.y + vz * dN.z;
    const rad = Math.hypot(vx - dN.x * t, vy - dN.y * t, vz - dN.z * t);
    d = smax(d, -Math.max(rad - NOZZLE.holeR, -1.0 - t), 0.2);
    return d;
  };
  return (_bud = { f, base });
}

/** x of the surface of f along the line through (y, z) on the +X (side > 0) or -X side, found by bisection. */
function surfaceX(f, y, z, side) {
  let lo = 0, hi = 20 * side;
  if (f(lo, y, z) > 0) return null;
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2;
    if (f(mid, y, z) < 0) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}
function gradient(f, x, y, z, e = 0.05) {
  const g = V3(f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e));
  return g.length() ? g.normalize() : V3(1, 0, 0);
}
/**
 * A thin patch lying on the surface of the bud (draped from the shape S in the (y, z) plane), `depth` mm below
 * the surface (negative: above it). Polar mesh around centre c; uv from uvFn(y, z). Geometry in scene units.
 */
function drapedPatch(f, S, c, { side = 1, depth = 0.5, rings = 6, seg = 40, uvFn, reach = 30 }) {
  const pos = [], uv = [], idx = [];
  const place = (y, z) => {
    const x = surfaceX(f, y, z, side);
    if (x === null) return null;
    const n = gradient(f, x, y, z);
    return V3(x, y, z).addScaledVector(n, -depth);
  };
  const push = (y, z) => {
    const p = place(y, z) || V3(side * 5, y, z);
    pos.push(p.x * MM, p.y * MM, p.z * MM);
    const u = uvFn(y, z); uv.push(u[0], u[1]);
  };
  push(c[0], c[1]);
  for (let i = 0; i < seg; i++) {
    const a = (i / seg) * Math.PI * 2, dy = Math.cos(a), dz = Math.sin(a);
    // Boundary radius along the ray: last point still inside S.
    let s = 0;
    while (s < reach && S(c[0] + dy * (s + 0.15), c[1] + dz * (s + 0.15)) < 0) s += 0.15;
    for (let r = 1; r <= rings; r++) push(c[0] + dy * s * (r / rings), c[1] + dz * s * (r / rings));
  }
  const ring = (i, r) => 1 + (i % seg) * rings + (r - 1);
  for (let i = 0; i < seg; i++) {
    idx.push(0, ring(i, 1), ring(i + 1, 1));
    for (let r = 1; r < rings; r++) idx.push(ring(i, r), ring(i, r + 1), ring(i + 1, r + 1), ring(i, r), ring(i + 1, r + 1), ring(i + 1, r));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  // Wind towards the outside: compare the first triangle's normal with the surface normal.
  const nrm = g.attributes.normal;
  if (nrm.getX(0) * side < 0) { const ia = g.index.array; for (let i = 0; i < ia.length; i += 3) { const t = ia[i + 1]; ia[i + 1] = ia[i + 2]; ia[i + 2] = t; } g.computeVertexNormals(); }
  return g;
}

const budBox = { min: [-14, -14.5, -9.5], max: [9.5, 16, 9.5] };
function budGeometry() {
  return cached("gbl-bud", () => {
    const S = budShape();
    const geo = sdfGeometry(S.f, budBox.min, budBox.max, 0.21, {
      uvScale: 3 * MM,
      // Glossy cap occupies the entire outside and most of the flank; matte is reserved for the deep inner face.
      mix: (x) => 1 - sstep(-5.8, -2.4, x), // 1 on matte inner body, 0 on glossy cap
    });
    return geo.scale(MM, MM, MM);
  });
}
const patchUV = (c, k = 1 / 0.55) => (y, z) => [(y - c[0]) * k, (z - c[1]) * k];
const bud = (key, fn) => cached(key, () => fn(budShape()));
const outerGrilleGeo = () => bud("gbl-grille-out", (S) => drapedPatch(S.f, (y, z) => cap2(y, z, ...OUTER.grille) + 0.12, [(OUTER.grille[0] + OUTER.grille[2]) / 2, (OUTER.grille[1] + OUTER.grille[3]) / 2], { depth: 0.55, uvFn: patchUV([0, 0]), rings: 5, seg: 36 }));
const innerVentGeo = () => bud("gbl-grille-in", (S) => drapedPatch(S.f, (y, z) => cap2(y, z, ...INNER.vent) + 0.12, [(INNER.vent[0] + INNER.vent[2]) / 2, INNER.vent[1]], { side: -1, depth: 0.55, uvFn: patchUV([0, 0]), rings: 5, seg: 36 }));
const dotGeo = (key, d, side) => bud(key, (S) => drapedPatch(S.f, (y, z) => Math.hypot(y - d[0], z - d[1]) - d[2], [d[0], d[1]], { side, depth: 1.3, uvFn: () => [0, 0], rings: 2, seg: 20 }));
const outerMicGeo = () => dotGeo("gbl-mic-out", OUTER.mic, 1);
const ductHoleGeo = () => dotGeo("gbl-duct-hole", OUTER.ductHole, 1);
const innerMicGeo = () => dotGeo("gbl-mic-in", INNER.mic, -1);
const ductGeo = () => bud("gbl-duct", (S) => drapedPatch(S.f, (y, z) => cap2(y, z, OUTER.duct[0], OUTER.duct[1], OUTER.duct[2], OUTER.duct[3], OUTER.duct[4]), [(OUTER.duct[0] + OUTER.duct[2]) / 2, (OUTER.duct[1] + OUTER.duct[3]) / 2], { depth: 0.6, uvFn: () => [0, 0], rings: 3, seg: 30 }));

/** The touch overlay: a bean-shaped patch on the glossy cap, uv running across the face as seen from outside. */
const TOUCH_BOX = { y: [-11.5, 11.0], z: [-6.5, 6.6] };
function touchGeometry() {
  return bud("gbl-touch", (S) => drapedPatch(S.f, (y, z) => beanD(y, z) + 2.2, [-1.0, -0.6], {
    depth: -0.12, rings: 14, seg: 72,
    uvFn: (y, z) => [(TOUCH_BOX.z[1] - z) / (TOUCH_BOX.z[1] - TOUCH_BOX.z[0]), (y - TOUCH_BOX.y[0]) / (TOUCH_BOX.y[1] - TOUCH_BOX.y[0])],
  }));
}

function buildBud(side, M, reg, finish) {
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(budGeometry(), M.shell), "mics");
  g.add(head);

  // Touch overlay lying on the cap.
  const touch = new THREE.Mesh(touchGeometry(), touchPanelMaterial([8, 14]));
  touch.userData.part = "touch";
  touch.userData.side = side === "R" ? 1 : 0;
  touch.renderOrder = 2;
  g.add(touch);

  // Outer face remains uninterrupted and glossy.  Only the tiny microphone holes sit here; the speaker grille
  // belongs to the inner side of the real Buds Live.
  const micMat = M.mic;
  const addDot = (geo, part, mat) => {
    const m = new THREE.Mesh(geo, mat);
    m.userData.part = part;
    g.add(m);
    return m;
  };
  addDot(outerMicGeo(), "mics", M.mic);
  addDot(ductHoleGeo(), "mics", M.mic);
  addDot(ductGeo(), "mics", M.dark);
  addDot(innerMicGeo(), "mics", M.dark);

  // Everything on the inner side that can slide off when exploded: the nozzle's sound-port cap and the vent mesh.
  const tipGroup = new THREE.Group();
  const vent = reg(new THREE.Mesh(innerVentGeo(), M.mesh), "tips");
  tipGroup.add(vent);
  const { dir: dN, base: B0, end, holeR } = NOZZLE;
  const E = B0.clone().addScaledVector(dN, end);
  const port = reg(new THREE.Mesh(new THREE.CircleGeometry(holeR * MM * 0.98, 32), M.dark), "tips");
  port.quaternion.setFromUnitVectors(V3(0, 0, 1), dN);
  port.position.copy(E).addScaledVector(dN, -0.55).multiplyScalar(MM);
  const portMesh = new THREE.Mesh(new THREE.CircleGeometry(holeR * MM * 0.8, 24), M.mesh);
  portMesh.quaternion.copy(port.quaternion);
  portMesh.position.copy(E).addScaledVector(dN, -0.45).multiplyScalar(MM);
  tipGroup.add(port, portMesh);
  g.add(tipGroup);

  // Two gold pogo pins in the pad.
  for (const [py, pz] of INNER.pins) {
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.62 * MM, 0.62 * MM, 0.7 * MM, 14).rotateZ(Math.PI / 2), M.gold);
    pin.position.set(-7.35 * MM, py * MM, pz * MM);
    g.add(pin);
  }

  // Driver (shown when exploded): dome + magnet, 12 mm.
  const drv = new THREE.Group();
  const prof = [];
  for (let i = 0; i <= 16; i++) prof.push(new THREE.Vector2(0.012 + (i / 16) * 0.138, -0.02 * Math.pow(1 - i / 16, 1.5)));
  drv.add(reg(new THREE.Mesh(new THREE.LatheGeometry(prof, 48).rotateZ(Math.PI / 2), M.driver), "driver"));
  const mag = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.04, 32).rotateZ(Math.PI / 2), M.magnet), "driver");
  mag.position.x = 0.035;
  drv.add(mag);
  drv.position.set(-0.04, -0.02, 0.01);
  drv.visible = false;
  g.add(drv);

  return { group: g, head, tipGroup, driverGroup: drv, stemGroup: new THREE.Group(), touch, micMat, tipBase: 0, drvBase: drv.position.x };
}

/* ------------------------------------------------------------------ the case (millimetres) */

const CASE = { hw: 25, hd: 25, r: 10.5, rr: 4.6, H: 27.8, LH: 9.6, dome: 0.7, wall: 2.6, deck: 4.4 };
CASE.HB = CASE.H - CASE.LH;
const GAP = 0.25;
const WELL = { x: 10.4, z: -1.5, depth: 9.6 }; // bean centre offset from the middle, well depth below the deck
const FLOOR_Y = CASE.HB - CASE.deck;

/** Bud-local point → case coordinates for the given side (the right bud lies in the +X well, outer face up). */
function budToCase(side, x, y, z) {
  const X = WELL.x - z, Y = FLOOR_Y + x, Z = WELL.z - y;
  return V3(side === "R" ? X : -X, Y, Z);
}
const wellD = (X, Z, grow) => beanD(WELL.z - Z, WELL.x - Math.abs(X)) - grow;
/** Bean-shaped pocket extruded along Y between y0 and y1, bottom/top edges rounded by rr. */
const pocket = (grow, y0, y1, rr) => (x, y, z) => {
  const qx = wellD(x, z, grow) + rr, qy = Math.abs(y - (y0 + y1) / 2) - (y1 - y0) / 2 + rr;
  return Math.min(Math.max(qx, qy), 0) + Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) - rr;
};

function caseShapes() {
  const { hw, hd, r, rr, H, LH, dome, wall, HB } = CASE;
  const slab = roundSlab(hw, hd, r, 0, H, rr);
  const outer = (x, y, z) => slab(x, y, z) - dome * clamp01((y - HB) / LH) * Math.max(0, 1 - (x / hw) ** 2) * Math.max(0, 1 - (z / hd) ** 2) * 1.6;
  const cavity = roundSlab(hw - wall, hd - wall, r - wall, FLOOR_Y, HB + 6, 1.3);
  const wells = pocket(0.9, FLOOR_Y - WELL.depth, FLOOR_Y + 8, 3.2);
  const slot = roundBox(0, HB + GAP, -hd + 8.4, 11.6, 1.1, 1.7, 0.8);
  const usb = roundBox(0, 6.2, -hd, 4.3, 1.55, 3, 1.4);
  const tabNotch = roundBox(0, HB, -hd + 1.6, 10.8, 3.6, 3.2, 1.0);
  const base = (x, y, z) => {
    const o = outer(x, y, z);
    if (o > 3) return o;
    let d = smax(o, y - (HB - GAP), 0.4);
    d = smax(d, -cavity(x, y, z), 0.6);
    d = smax(d, -wells(x, y, z), 0.8);
    d = smax(d, -usb(x, y, z), 0.2);
    d = smax(d, -tabNotch(x, y, z), 0.3);
    return d;
  };
  const lid = (x, y, z) => {
    const o = outer(x, y, z);
    if (o > 3) return o;
    let d = smax(o, HB + GAP - y, 0.4);
    d = smax(d, -slot(x, y, z), 0.3);
    d = smax(d, -tabNotch(x, y, z), 0.3);
    return d;
  };
  return { outer, base, lid };
}

function caseGeometry(which) {
  const { hw, hd, H, HB } = CASE;
  const pad = 1.2;
  return cached(`gbl-case-${which}`, () => {
    const S = caseShapes();
    const classify = (x, y, z) => (S.outer(x, y, z) < -0.5 ? 1 : 0);
    const step = 0.4;
    const g = which === "base"
      ? sdfGeometry(S.base, [-hw - pad, -pad, -hd - pad], [hw + pad, HB + 0.8, hd + pad], step, { classify, uvScale: 3 * MM })
      : sdfGeometry(S.lid, [-hw - pad, HB - 0.8, -hd - pad], [hw + pad, H + 1.6, hd + pad], step, { classify, uvScale: 3 * MM }).translate(0, -HB, hd);
    return g.scale(MM, MM, MM);
  });
}

function buildCase(M, reg) {
  const { hd, HB } = CASE;
  const base = reg(new THREE.Mesh(caseGeometry("base"), [M.case, M.inner]), "case");
  const lid = reg(new THREE.Mesh(caseGeometry("lid"), [M.case, M.inner]), "case");
  const caseGroup = new THREE.Group();
  caseGroup.position.y = -1.0;
  caseGroup.add(base);

  // Charging pins at the bottom of each well, under the bud's gold pad.
  for (const side of ["L", "R"]) {
    for (const [py, pz] of INNER.pins) {
      const p = budToCase(side, -8.6, py, pz);
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.6 * MM, 0.6 * MM, 0.5 * MM, 14), M.gold);
      pin.position.set(p.x * MM, (p.y - 0.25) * MM, p.z * MM);
      caseGroup.add(pin);
    }
  }
  // L / R marks on the tray deck, and the small sensor dot between the wells.
  for (const [ch, x] of [["L", -9.8], ["R", 9.8]]) {
    const mark = new THREE.Mesh(new THREE.PlaneGeometry(4.6 * MM, 4.6 * MM).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: markTex(ch), transparent: true, depthWrite: false, toneMapped: false }));
    mark.position.set(x * MM, (FLOOR_Y + 0.05) * MM, 17.6 * MM);
    mark.renderOrder = 1;
    caseGroup.add(mark);
  }
  const sensor = new THREE.Mesh(new THREE.CircleGeometry(0.45 * MM, 14).rotateX(-Math.PI / 2), M.dark);
  sensor.position.set(0, (FLOOR_Y + 0.06) * MM, 14.0 * MM);
  caseGroup.add(sensor);

  // Lid on a rear hinge with a flat tab (the strap that is visible when it swings open).
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, HB * MM, -hd * MM);
  lidPivot.add(lid);
  const tab = new THREE.Mesh(new THREE.BoxGeometry(21 * MM, 1.2 * MM, 8.5 * MM), M.hinge);
  tab.position.set(0, 0.55 * MM, -1.4 * MM);
  tab.userData.part = "case";
  lidPivot.add(tab);
  lidPivot.rotation.x = -1.9; // starts open, as the live model does
  caseGroup.add(lidPivot);

  // Status LED in the front wall (dark when off) and its tiny lens.
  const ledMat = new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false });
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.62 * MM, 14, 10), ledMat);
  led.scale.z = 0.4;
  led.position.set(0, HB * 0.5 * MM, (hd + 0.02) * MM);
  led.userData.part = "case";
  caseGroup.add(led);
  return { caseGroup, lidPivot, leds: [led], HB: HB * MM, D: hd * 2 * MM };
}

/* ------------------------------------------------------------------ assembly + behaviour */

/**
 * Galaxy Buds Live. `finish`: "black" (Mystic Black, default) or "bronze" (Mystic Bronze).
 * Returns the same API as createSonyBuds.
 */
export function createGalaxyBudsLive(finish = "black") {
  if (!FINISHES[finish]) finish = "black";
  const M = materials(finish);
  const partMats = {};
  const root = new THREE.Group();
  root.name = "galaxy-buds-live";
  const reg = (mesh, part) => {
    mesh.userData.part = part;
    mesh.castShadow = true;
    // Per-mesh copies so hover highlights stay on their part (some meshes carry several materials).
    const copy = (m) => { const c = m.clone(); if (m.customProgramCacheKey !== THREE.Material.prototype.customProgramCacheKey) { c.onBeforeCompile = m.onBeforeCompile; c.customProgramCacheKey = m.customProgramCacheKey; } return c; };
    mesh.material = Array.isArray(mesh.material) ? mesh.material.map(copy) : copy(mesh.material);
    for (const m of [mesh.material].flat()) (partMats[part] ||= new Set()).add(m);
    return mesh;
  };

  const { caseGroup, lidPivot, leds, HB, D } = buildCase(M, reg);
  root.add(caseGroup);

  const SX = 0.7;
  const sides = {};
  for (const side of ["L", "R"]) {
    const dir = side === "R" ? 1 : -1;
    const sideGroup = new THREE.Group();
    sideGroup.position.set(dir * SX, 0.12, 0.05);
    const mount = new THREE.Group();
    const b = buildBud(side, M, reg, finish);
    b.group.scale.x = dir; // mirror the left bud
    mount.add(b.group);
    mount.rotation.y = -dir * 0.35;
    sideGroup.add(mount);
    root.add(sideGroup);
    sides[side] = { ...b, sideGroup, mount };
  }
  root.position.y = 0.1;
  root.scale.setScalar(1.12);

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

  const api = {
    root, sides, parts: partMats,
    touchPanel: sides.R.touch, touchPanels,
    gestureMode: "tap",
    pickables: [],
    accent: new THREE.Color(0x5aa9ff),
    hover: null,
    baseY: 0.1,
    shieldScale: [0.3, 0.5, 0.34],
    ringScale: 0.62,
    views: {
      home: { az: 0.45, polar: 1.28, r: 6.6 },
      sound: { az: 0.45, polar: 1.28, r: 6.6 },
      controls: { az: 1.2, polar: 1.32, r: 5.2 },
      device: { az: -0.25, polar: 1.12, r: 6.2 },
      explode: { az: 0.6, polar: 1.15, r: 7.6 },
      minR: 3.2, maxR: 12,
    },
    anchors: {
      touch: () => sides.R.touch.localToWorld(V(7.4 * MM, 0, 0)),
      mics: () => sides.L.head.localToWorld(V(7.0 * MM, OUTER.mic[0] * MM, OUTER.mic[1] * MM)),
      tips: () => sides.R.group.localToWorld(V(-8.6 * MM, -3.7 * MM, -0.9 * MM)),
      case: () => caseGroup.localToWorld(V(0.35, HB * 0.5, D / 2)),
      driver: () => sides.R.driverGroup.localToWorld(V(0, 0.1, 0)),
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
        const bob = Math.sin(t * 1.1 + (dir > 0 ? 0 : 1.7)) * 0.03;
        sd.sideGroup.position.set(dir * (SX + 0.3 * e), 0.12 + 0.3 * e + bob, 0.05);
        sd.tipGroup.position.x = sd.tipBase - 0.32 * e;
        sd.driverGroup.visible = e > 0.02;
        sd.driverGroup.position.x = sd.drvBase - 0.2 * e;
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
