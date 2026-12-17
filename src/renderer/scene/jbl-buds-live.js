// Procedural JBL premium earbuds with their "Smart Charging Case" (touchscreen), shaped from product photos:
//   jbl-tour-pro   Tour Pro 3 (2024): a ribbed barrel of a head on a flat stem, matte black, a flat pill-shaped
//                  touch plate on the outside, a silicone tip on the nozzle, a copper charging pin on the foot.
//                  Upright rounded-rectangle case: a screen on the front of the base, a lid cap on a back hinge
//                  with a bright seam ring.
//   jbl-live-beam  Live Beam 4 (2025): a round head on a slim stem, a glossy hatched touch pill down the outer
//                  face, two mic dots on the inner shoulder, silicone tip. Squircle case, screen on the lid.
//   jbl-live-buds  Live Buds 4 (2025): a stemless bean with a glossy hatched oval plate, silicone tip.
//   jbl-live-flex  Live Flex 4 (2025): open fit, a glossy egg-shaped head with a round speaker mesh on the ear side
//                  (no tip) on a flat stem with the hatched pill and a mesh mic at the foot.
// The three Live 4 cases are the same family: a soft squircle whose lid carries the screen, a ribbed band behind
// two bud wells inside, a soft debossed pad in the lid. No logos or text. Same API as sony-buds.js, so the
// stage, effects, hotspots and UI drive these unchanged. Local frame of the right bud: +X = outer face,
// -X = towards the ear, +Y up, +Z forward.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { grainTexture } from "./textures.js";
import { ovalDisc, touchPanelMaterial } from "./headphones.js";
import { cached } from "./geo-cache.js";
import { sdfGeometry, surfacePoint, sphere, capsule, ellipsoid, roundCylX, roundBox, roundSlab, smin, smax } from "./sdf.js";

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const STEP_BUD = 0.0056;
const STEP_CASE = 0.0105;
const faceY = (o, n) => { o.quaternion.setFromUnitVectors(V3(0, 1, 0), n.clone().normalize()); return o; };
const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

function canvasTex(w, h, draw, { srgb = true } = {}) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
const rrect = (g, x, y, w, h, r) => {
  g.beginPath();
  g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};

/* ------------------------------------------------------------------ textures */

/** The glossy touch plate: a dark chrome pill with a hatched (diagonal slash) area on its upper part. */
function plateTexture(kind) {
  return canvasTex(160, 640, (g, w, h) => {
    g.fillStyle = "#42464e"; g.fillRect(0, 0, w, h);
    const grad = g.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, "rgba(255,255,255,0.10)"); grad.addColorStop(0.5, "rgba(255,255,255,0)"); grad.addColorStop(1, "rgba(0,0,0,0.25)");
    g.fillStyle = grad; g.fillRect(0, 0, w, h);
    if (kind === "grille") {
      // Tour Pro: a smooth plate with perforated mic windows at both ends.
      g.fillStyle = "#08090a";
      for (const [y0, y1] of [[34, 96], [h - 96, h - 34]]) {
        for (let y = y0, row = 0; y < y1; y += 9, row++) for (let x = 40 + (row % 2) * 6; x < w - 36; x += 12) { g.beginPath(); g.arc(x, y, 2.6, 0, 7); g.fill(); }
      }
      return;
    }
    g.save();
    if (kind === "oval") { g.beginPath(); g.ellipse(w / 2, h * 0.42, w * 0.38, h * 0.34, 0, 0, 7); g.clip(); }
    else { rrect(g, 14, 14, w - 28, h * 0.66, 46); g.clip(); }
    g.strokeStyle = "rgba(235,240,250,0.78)"; g.lineWidth = 4;
    for (let i = -h; i < h * 1.2; i += 12) { g.beginPath(); g.moveTo(-10, i + 60); g.lineTo(w + 10, i - 70); g.stroke(); }
    g.restore();
  });
}

/** Fine round perforations on a base colour (speaker mesh, mic mesh). */
const meshTexture = (base, hole) => canvasTex(128, 128, (g, w) => {
  g.fillStyle = base; g.fillRect(0, 0, w, w);
  g.fillStyle = hole;
  for (let row = 0, y = 4; y < w; y += 7, row++) for (let x = (row % 2) * 4 + 3; x < w; x += 8) { g.beginPath(); g.arc(x, y, 2.3, 0, 7); g.fill(); }
});

/** Diagonal ribs on the tray deck (a transparent decal over the deck). */
const ribTexture = () => canvasTex(512, 128, (g, w, h) => {
  g.fillStyle = "#000"; g.fillRect(0, 0, w, h);
  g.strokeStyle = "#fff"; g.lineWidth = 3;
  for (let x = -h; x < w + h; x += 8) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + h * 0.7, 0); g.stroke(); }
}, { srgb: false });

/** The case screen: a dark glass panel with a soft lit lock-screen layout (widgets and rings, no text). */
const screenTexture = () => canvasTex(512, 384, (g, w, h) => {
  const bg = g.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#0c1126"); bg.addColorStop(1, "#1b2347");
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  const glow = g.createRadialGradient(w * 0.72, h * 0.2, 0, w * 0.72, h * 0.2, w * 0.55);
  glow.addColorStop(0, "rgba(90,140,255,0.45)"); glow.addColorStop(1, "rgba(90,140,255,0)");
  g.fillStyle = glow; g.fillRect(0, 0, w, h);
  // status dots and a big soft clock-shaped block
  g.fillStyle = "rgba(255,255,255,0.55)";
  for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(30 + i * 22, 28, 5, 0, 7); g.fill(); }
  g.fillStyle = "rgba(190,210,255,0.5)";
  rrect(g, w * 0.22, h * 0.22, w * 0.56, h * 0.16, 16); g.fill();
  g.fillStyle = "rgba(190,210,255,0.22)";
  rrect(g, w * 0.3, h * 0.44, w * 0.4, h * 0.05, 8); g.fill();
  // three battery rings
  const rings = [[0.27, "#6fe3a1", 0.85], [0.5, "#8fb6ff", 0.55], [0.73, "#6fe3a1", 1]];
  for (const [cx, col, f] of rings) {
    g.lineWidth = 12; g.strokeStyle = "rgba(255,255,255,0.14)";
    g.beginPath(); g.arc(w * cx, h * 0.68, 44, 0, 7); g.stroke();
    g.strokeStyle = col; g.lineCap = "round";
    g.beginPath(); g.arc(w * cx, h * 0.68, 44, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * f); g.stroke();
  }
  g.fillStyle = "rgba(255,255,255,0.3)";
  for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(w / 2 + (i - 2) * 16, h - 24, i === 2 ? 5 : 3.5, 0, 7); g.fill(); }
});

/* ------------------------------------------------------------------ variants and finishes */

// body: matte-metal shell; plate: the touch plate; trim: case; tip: silicone. Default finish is black.
const FINISHES = {
  "jbl-tour-pro": {
    black: { label: "Black", body: 0x17181b, case: 0x1a1b1e, inner: 0x0d0d0f, tip: 0x1b1c1f },
    latte: { label: "Latte", body: 0xb5a999, case: 0xbcb0a0, inner: 0x9a8f81, tip: 0xcfc6b8 },
  },
  "jbl-live-beam": {
    black: { label: "Black", body: 0x2e3035, case: 0x2d2f34, inner: 0x1a1b1e, tip: 0x232428 },
    green: { label: "Green", body: 0x1f6a58, case: 0x226556, inner: 0x1a4a40, tip: 0x1d4d42 },
    blue: { label: "Blue", body: 0x2f40a0, case: 0x2e3f9c, inner: 0x2b3883, tip: 0x2f3c8c },
    sand: { label: "Sand", body: 0xbfae98, case: 0xc2b29f, inner: 0xd0c3b3, tip: 0xdcd2c4 },
  },
  "jbl-live-buds": {
    black: { label: "Black", body: 0x303237, case: 0x2f3136, inner: 0x1b1c20, tip: 0x2b2c30 },
    blue: { label: "Blue", body: 0x2f40a0, case: 0x2e3f9c, inner: 0x2b3883, tip: 0x2f3c8c },
    sand: { label: "Sand", body: 0xbfae98, case: 0xc2b29f, inner: 0xd0c3b3, tip: 0xdcd2c4 },
  },
  "jbl-live-flex": {
    black: { label: "Black", body: 0x0b0c0e, case: 0x2d2f34, inner: 0x1a1b1e, tip: 0x232428 },
    sand: { label: "Sand", body: 0xb09c84, case: 0xc2b29f, inner: 0xd0c3b3, tip: 0xdcd2c4 },
    blue: { label: "Blue", body: 0x2f40a0, case: 0x2e3f9c, inner: 0x2b3883, tip: 0x2f3c8c },
  },
};

const BODY = {
  "jbl-tour-pro": { metalness: 0.25, roughness: 0.5, clearcoat: 0.1, clearcoatRoughness: 0.5, bump: 0.1 },
  "jbl-live-beam": { metalness: 0.5, roughness: 0.5, clearcoat: 0.2, clearcoatRoughness: 0.4, bump: 0.12 },
  "jbl-live-buds": { metalness: 0.55, roughness: 0.4, clearcoat: 0.25, clearcoatRoughness: 0.35, bump: 0.12 },
  "jbl-live-flex": { metalness: 0.0, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05, bump: 0 },
};

function materials(v) {
  const F = FINISHES[v].black, B = BODY[v];
  const GRAIN = grainTexture(512, 0.7);
  const role = (m, r) => { m.userData.role = r; return m; };
  const tour = v === "jbl-tour-pro";
  return {
    body: role(new THREE.MeshPhysicalMaterial({
      color: F.body, metalness: B.metalness, roughness: B.roughness, clearcoat: B.clearcoat, clearcoatRoughness: B.clearcoatRoughness,
      bumpMap: B.bump ? GRAIN : null, bumpScale: B.bump,
    }), "body"),
    plate: new THREE.MeshPhysicalMaterial({
      color: 0xffffff, map: plateTexture(tour ? "grille" : v === "jbl-live-buds" ? "oval" : "pill"),
      metalness: tour ? 0.3 : 0.55, roughness: tour ? 0.4 : 0.16, clearcoat: 1, clearcoatRoughness: 0.05,
    }),
    case: role(new THREE.MeshPhysicalMaterial({
      color: FINISHES[v].black.case, metalness: tour ? 0.35 : 0.6, roughness: tour ? 0.5 : 0.38, clearcoat: tour ? 0.05 : 0.2, clearcoatRoughness: 0.4,
      bumpMap: GRAIN, bumpScale: 0.1,
    }), "case"),
    inner: role(new THREE.MeshPhysicalMaterial({ color: F.inner, roughness: tour ? 0.7 : 0.55, clearcoat: 0.1, bumpMap: GRAIN, bumpScale: 0.2 }), "inner"),
    silicone: role(new THREE.MeshPhysicalMaterial({ side: THREE.DoubleSide, color: F.tip, roughness: 0.5, sheen: 0.5, sheenColor: new THREE.Color(0x6b7080), sheenRoughness: 0.5 }), "tip"),
    dark: new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.9 }),
    mic: new THREE.MeshStandardMaterial({ color: 0x0a0a0c, roughness: 0.8, emissive: new THREE.Color(0) }),
    steel: new THREE.MeshPhysicalMaterial({ color: 0xb9bdc6, metalness: 1, roughness: 0.28 }),
    copper: new THREE.MeshPhysicalMaterial({ color: 0xc58b62, metalness: 1, roughness: 0.28 }),
    gold: new THREE.MeshPhysicalMaterial({ color: 0xd9a95f, metalness: 1, roughness: 0.25 }),
    seam: new THREE.MeshPhysicalMaterial({ color: 0xc9ccd4, metalness: 1, roughness: 0.18 }),
    speaker: new THREE.MeshStandardMaterial({ map: meshTexture("#8f939b", "#23252a"), metalness: 0.6, roughness: 0.45 }),
    micMesh: new THREE.MeshStandardMaterial({ map: meshTexture("#9ea2aa", "#1a1b1e"), metalness: 0.6, roughness: 0.5 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x050608, roughness: 0.06, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.03 }),
    screen: new THREE.MeshPhysicalMaterial({
      color: 0x0a0c14, map: screenTexture(), emissive: 0xffffff, emissiveMap: screenTexture(), emissiveIntensity: 0.42,
      roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.03, metalness: 0.1,
    }),
    ribs: new THREE.MeshStandardMaterial({ color: 0x000000, alphaMap: ribTexture(), opacity: 0.5, transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 }),
    driver: new THREE.MeshPhysicalMaterial({ color: 0x9aa0ab, roughness: 0.35, metalness: 0.6, clearcoat: 0.6, iridescence: 0.3 }),
    magnet: new THREE.MeshStandardMaterial({ color: 0x55585f, roughness: 0.3, metalness: 1 }),
  };
}

/* ------------------------------------------------------------------ small parts */

/** A rounded-rectangle slab lying in XY (thickness along Z, centred), for the screen glass. */
function glassSlab(hw, hh, r, depth) {
  const sh = new THREE.Shape();
  sh.moveTo(-hw + r, -hh); sh.lineTo(hw - r, -hh); sh.absarc(hw - r, -hh + r, r, -Math.PI / 2, 0);
  sh.lineTo(hw, hh - r); sh.absarc(hw - r, hh - r, r, 0, Math.PI / 2);
  sh.lineTo(-hw + r, hh); sh.absarc(-hw + r, hh - r, r, Math.PI / 2, Math.PI);
  sh.lineTo(-hw, -hh + r); sh.absarc(-hw + r, -hh + r, r, Math.PI, Math.PI * 1.5);
  const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 2, curveSegments: 16 });
  g.translate(0, 0, -depth / 2);
  return g;
}

/** Silicone ear tip pointing down -X: a dome, closed at the back, slightly oval, with a mesh in its mouth. */
function earTip(M, reg, s = 1) {
  const g = new THREE.Group();
  const prof = [new THREE.Vector2(0.03 * s, 0)];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    prof.push(new THREE.Vector2((0.046 + 0.062 * Math.sin(Math.min(1, (1 - t) / 0.75) * Math.PI * 0.5) * (0.8 + 0.2 * Math.min(1, t * 5))) * s, t * 0.12 * s));
  }
  const tip = reg(new THREE.Mesh(new THREE.LatheGeometry(prof, 48).rotateZ(Math.PI / 2), M.silicone), "tips");
  tip.scale.set(1, 1, 1.1);
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(0.036 * s, 28).rotateY(-Math.PI / 2), M.micMesh);
  mesh.position.x = -0.118 * s;
  g.add(tip, mesh);
  return g;
}

function placeTip(tipGroup, from, to, gap = 0.01) {
  const d = new THREE.Vector3().subVectors(to, from).normalize();
  tipGroup.position.copy(to).addScaledVector(d, gap);
  tipGroup.quaternion.setFromUnitVectors(V3(-1, 0, 0), d);
}

function driverGroup(M, reg, at) {
  const g = new THREE.Group();
  const cone = [];
  for (let i = 0; i <= 16; i++) cone.push(new THREE.Vector2(0.012 + (i / 16) * 0.1, -0.018 * Math.pow(1 - i / 16, 1.5)));
  g.add(reg(new THREE.Mesh(new THREE.LatheGeometry(cone, 48).rotateZ(Math.PI / 2), M.driver), "driver"));
  const mag = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.035, 32).rotateZ(Math.PI / 2), M.magnet), "driver");
  mag.position.x = 0.03;
  g.add(mag);
  g.position.copy(at);
  g.visible = false;
  return g;
}

/** A raised pill/oval plate lying on the plane x = px: half-width hw (Z), half-length hl (Y), centred at (py, pz). */
function plateMesh(M, reg, { hw, hl, n, px, py, pz = 0, raise = 0.005 }) {
  const geo = ovalDisc(hw, hl, n, (u, v) => raise * (1 - Math.min(1, Math.pow(Math.abs(u), 4) + Math.pow(Math.abs(v), 4))) ** 0.35, { rings: 10, seg: 72 });
  const plate = reg(new THREE.Mesh(geo, M.plate), "touch");
  plate.rotation.y = Math.PI / 2;
  plate.position.set(px, py, pz);
  return plate;
}

function touchOverlay(hw, hl, n, side, px, py, pz = 0) {
  const t = new THREE.Mesh(ovalDisc(hw, hl, n, () => 0, { rings: 10, seg: 64 }), touchPanelMaterial([6, 24]));
  t.rotation.y = Math.PI / 2;
  t.position.set(px, py, pz);
  t.userData.part = "touch";
  t.userData.side = side === "R" ? 1 : 0;
  t.renderOrder = 2;
  return t;
}

/** Stem: a stadium outline in YZ (rounded top and foot, a little wider at the top) extruded through X, edges rounded. */
function stemField({ top, bottom, wTop, wBot, t, rr, cx = 0, zc = 0 }) {
  return (x, y, z) => {
    const h = Math.max(bottom, Math.min(top, y));
    const k = (h - bottom) / (top - bottom);
    const w = wBot + (wTop - wBot) * k;
    const d2 = Math.hypot(y - h, z - zc) - w;
    const wx = d2 + rr, wy = Math.abs(x - cx) - t + rr;
    return Math.min(Math.max(wx, wy), 0) + Math.hypot(Math.max(wx, 0), Math.max(wy, 0)) - rr;
  };
}

/** Surface point and outward normal of field f, found by marching from `from` along `dir`. */
function onSurface(f, from, dir) {
  const p = surfacePoint(f, from, dir.clone().normalize(), 0.8);
  const e = 0.004;
  const n = V3(f(p.x + e, p.y, p.z) - f(p.x - e, p.y, p.z), f(p.x, p.y + e, p.z) - f(p.x, p.y - e, p.z), f(p.x, p.y, p.z + e) - f(p.x, p.y, p.z - e)).normalize();
  return { p, n };
}

/* ------------------------------------------------------------------ buds */

// Live Beam 4: a round head on a slim stem. The outer face is one flat plane running up the stem and over the
// head's shoulder; the nozzle leans up toward the ear canal.
const BEAM = {
  stem: { top: 0.06, bottom: -0.3, wTop: 0.092, wBot: 0.078, t: 0.07, rr: 0.036 },
  headA: { c: V3(-0.07, 0.13, 0.0), r: 0.15 },
  headB: { c: V3(-0.05, 0.17, -0.015), r: 0.125 },
  noz: { a: V3(-0.17, 0.15, 0.005), b: V3(-0.27, 0.19, 0.02), r: 0.07 },
  plane: 0.072,
};
function beamShape() {
  const { stem, headA, headB, noz, plane } = BEAM;
  const st = stemField(stem);
  const hA = sphere(headA.c.x, headA.c.y, headA.c.z, headA.r);
  const hB = sphere(headB.c.x, headB.c.y, headB.c.z, headB.r);
  const nz = capsule(noz.a.x, noz.a.y, noz.a.z, noz.b.x, noz.b.y, noz.b.z, noz.r);
  const f = (x, y, z) => {
    let d = smin(smin(hA(x, y, z), hB(x, y, z), 0.07), st(x, y, z), 0.06);
    d = smax(d, x - plane, 0.03);
    return smin(d, nz(x, y, z), 0.05);
  };
  return { f };
}
function budBeam(side, M, reg, V) {
  const S = beamShape();
  const geo = cached("jbll-beam-bud", () => sdfGeometry(S.f, [-0.4, -0.36, -0.2], [0.12, 0.32, 0.2], STEP_BUD));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.body), "mics");
  const plate = plateMesh(M, reg, { hw: 0.062, hl: 0.22, n: 3.4, px: BEAM.plane + 0.0008, py: -0.04 });
  const touch = touchOverlay(0.062, 0.22, 3.4, side, BEAM.plane + 0.0065, -0.04);
  // Two silver mic dots and a dark sensor on the inner shoulder, a lens on the stem's inner face, a port at the foot.
  const micMat = M.mic.clone();
  const dots = [];
  const spec = [[V3(-0.13, 0.22, 0.075), V3(-0.25, 0.95, 0.4), 0.014, "steel"], [V3(-0.15, 0.2, -0.045), V3(-0.3, 0.95, -0.12), 0.012, "steel"], [V3(-0.12, 0.24, 0.0), V3(-0.3, 0.9, 0.12), 0.026, "dark"]];
  for (const [from, dir, r, mname] of spec) {
    const { p, n } = onSurface(S.f, from, dir);
    const m = faceY(new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.006, 20), mname === "dark" ? micMat : M.steel), n);
    m.position.copy(p).addScaledVector(n, -0.0006);
    dots.push(m);
  }
  const lens = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), M.dark);
  lens.scale.set(0.004, 0.028, 0.02);
  lens.position.set(-BEAM.stem.t + 0.0005, -0.12, 0.0);
  const foot = onSurface(S.f, V3(-0.01, -0.22, 0.0), V3(-0.15, -1, 0.1));
  const footPort = faceY(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.008, 24), M.steel), foot.n);
  footPort.position.copy(foot.p).addScaledVector(foot.n, -0.001);
  const footHole = faceY(new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.01, 16), M.dark), foot.n);
  footHole.position.copy(foot.p).addScaledVector(foot.n, 0.0005);
  const tipGroup = earTip(M, reg, 1.12);
  placeTip(tipGroup, BEAM.noz.a, BEAM.noz.b, 0.0);
  const drv = driverGroup(M, reg, V3(-0.12, 0.15, 0));
  g.add(head, plate, touch, ...dots, lens, footPort, footHole, tipGroup, drv);
  g.rotation.set(0.1, 0, -0.08);
  return { group: g, head, tipGroup, driverGroup: drv, touch, micMat: dots[2].material, tipBase: tipGroup.position.x, drvBase: drv.position.x };
}

// Tour Pro 3: a barrel head ringed with fine grooves, a flat stem flush with the head's outer face, a pill
// plate with mic windows at both ends, a copper charging pin at the foot.
const TOUR = {
  head: { c: V3(-0.07, 0.085, 0.0), r: 0.148, h: 0.115, rr: 0.06 },
  stem: { top: 0.04, bottom: -0.3, wTop: 0.085, wBot: 0.068, t: 0.058, rr: 0.03, cx: 0.0 },
  noz: { a: V3(-0.17, 0.09, 0.0), b: V3(-0.26, 0.115, 0.025), r: 0.058 },
  plane: 0.055,
};
function tourShape() {
  const { head, stem, noz, plane } = TOUR;
  const st = stemField(stem);
  const hd = roundCylX(head.c.x, head.c.y, head.c.z, head.r, head.h, head.rr);
  const nz = capsule(noz.a.x, noz.a.y, noz.a.z, noz.b.x, noz.b.y, noz.b.z, noz.r);
  const f = (x, y, z) => {
    // Fine grooves ring the head's side.
    const ring = Math.abs(x - head.c.x) < head.h - 0.02 ? 0.0022 * (0.5 + 0.5 * Math.cos(((x - head.c.x) / 0.022) * Math.PI * 2)) : 0;
    let d = smin(hd(x, y, z) - ring, st(x, y, z), 0.045);
    d = smax(d, x - plane, 0.02);
    return smin(d, nz(x, y, z), 0.05);
  };
  return { f };
}
function budTour(side, M, reg) {
  const S = tourShape();
  const geo = cached("jbll-tourpro-bud", () => sdfGeometry(S.f, [-0.36, -0.36, -0.2], [0.1, 0.26, 0.2], STEP_BUD));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.body), "mics");
  const plate = plateMesh(M, reg, { hw: 0.052, hl: 0.235, n: 5, px: TOUR.plane + 0.0008, py: -0.04, raise: 0.004 });
  const touch = touchOverlay(0.052, 0.235, 5, side, TOUR.plane + 0.0055, -0.04);
  const micMat = M.mic.clone();
  const top = onSurface(S.f, V3(-0.07, 0.1, 0), V3(0, 1, 0));
  const topMic = reg(faceY(new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.006, 16), micMat), top.n), "mics");
  topMic.position.copy(top.p);
  const pin = reg(new THREE.Mesh(new THREE.SphereGeometry(1, 18, 12), M.copper), "driver");
  pin.scale.set(0.02, 0.012, 0.03);
  pin.position.set(-0.025, -0.3, 0);
  pin.userData.part = "case";
  const tipGroup = earTip(M, reg);
  placeTip(tipGroup, TOUR.noz.a, TOUR.noz.b, 0.012);
  const drv = driverGroup(M, reg, V3(-0.1, 0.085, 0));
  g.add(head, plate, touch, topMic, pin, tipGroup, drv);
  g.rotation.set(0.1, 0, -0.08);
  return { group: g, head, tipGroup, driverGroup: drv, touch, micMat: topMic.material, tipBase: tipGroup.position.x, drvBase: drv.position.x };
}

// Live Buds 4: a compact stemless bean. A big glossy oval plate caps the outside, the body swells toward the
// ear and runs into the nozzle, a round mesh and a dot on the shoulder.
const BUDS = {
  a: { p: V3(-0.02, -0.04, 0.0), q: V3(-0.02, 0.06, 0.0), r: 0.16 },
  b: { c: V3(-0.1, -0.02, 0.03), r: 0.15 },
  noz: { a: V3(-0.17, -0.01, 0.035), b: V3(-0.23, 0.01, 0.05), r: 0.07 },
  plane: 0.118,
};
function budsShape() {
  const { a, b, noz, plane } = BUDS;
  const A = capsule(a.p.x, a.p.y, a.p.z, a.q.x, a.q.y, a.q.z, a.r);
  const B = sphere(b.c.x, b.c.y, b.c.z, b.r);
  const nz = capsule(noz.a.x, noz.a.y, noz.a.z, noz.b.x, noz.b.y, noz.b.z, noz.r);
  const f = (x, y, z) => {
    let d = smin(A(x, y, z), B(x, y, z), 0.09);
    d = smax(d, x - plane, 0.035);
    return smin(d, nz(x, y, z), 0.05);
  };
  return { f };
}
function budBuds(side, M, reg) {
  const S = budsShape();
  const geo = cached("jbll-buds-bud", () => sdfGeometry(S.f, [-0.38, -0.26, -0.22], [0.14, 0.3, 0.22], STEP_BUD));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.body), "mics");
  const plate = plateMesh(M, reg, { hw: 0.092, hl: 0.14, n: 2.3, px: BUDS.plane + 0.0008, py: 0.01, raise: 0.006 });
  const touch = touchOverlay(0.092, 0.14, 2.3, side, BUDS.plane + 0.0075, 0.01);
  const micMat = M.mic.clone();
  const mics = [];
  const spec = [[V3(-0.12, 0.1, 0.1), V3(-0.3, 0.7, 0.9), 0.028, "micMesh"], [V3(-0.14, 0.18, -0.02), V3(-0.3, 0.95, -0.1), 0.012, "dark"], [V3(-0.1, -0.12, 0.1), V3(-0.3, -0.7, 0.8), 0.01, "steel"]];
  for (const [from, dir, r, mname] of spec) {
    const { p, n } = onSurface(S.f, from, dir);
    const m = faceY(new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.006, 20), mname === "dark" ? micMat : M[mname]), n);
    m.position.copy(p).addScaledVector(n, -0.0008);
    mics.push(m);
  }
  const tipGroup = earTip(M, reg, 1.1);
  placeTip(tipGroup, BUDS.noz.a, BUDS.noz.b, 0.0);
  const drv = driverGroup(M, reg, V3(-0.1, 0, 0));
  g.add(head, plate, touch, ...mics, tipGroup, drv);
  g.rotation.set(0.05, 0, -0.1);
  return { group: g, head, tipGroup, driverGroup: drv, touch, micMat: mics[1].material, tipBase: tipGroup.position.x, drvBase: drv.position.x };
}

// Live Flex 4: open fit. A plump glossy egg head, no tip: a round speaker mesh sits in a shallow dish on the ear
// side. A flat stem with the pill plate on its outer face and a round mesh mic at the foot.
const FLEX = {
  head: { p: V3(-0.06, 0.12, 0.02), q: V3(-0.04, 0.2, -0.01), r: 0.158 },
  stem: { top: 0.06, bottom: -0.4, wTop: 0.088, wBot: 0.064, t: 0.062, rr: 0.034, cx: 0.0 },
  plane: 0.064,
  dish: { dir: V3(-0.95, 0.16, 0.28), r: 0.085 },
};
function flexShape() {
  const { head, stem, plane, dish } = FLEX;
  const st = stemField(stem);
  const hd = capsule(head.p.x, head.p.y, head.p.z, head.q.x, head.q.y, head.q.z, head.r);
  const base = (x, y, z) => smax(smin(hd(x, y, z), st(x, y, z), 0.07), x - plane, 0.03);
  const G = surfacePoint(base, V3(-0.05, 0.15, 0.02), dish.dir.clone().normalize(), 0.5);
  const dn = dish.dir.clone().normalize();
  const pocket = (x, y, z) => {
    const vx = x - G.x, vy = y - G.y, vz = z - G.z;
    const a = vx * dn.x + vy * dn.y + vz * dn.z;
    const rad = Math.hypot(vx - dn.x * a, vy - dn.y * a, vz - dn.z * a);
    const dx = rad - dish.r + 0.006, dy = Math.abs(a) - 0.012 + 0.006;
    return Math.min(Math.max(dx, dy), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) - 0.006;
  };
  const f = (x, y, z) => smax(base(x, y, z), -pocket(x, y, z), 0.006);
  return { f, G, dn };
}
function budFlex(side, M, reg) {
  const S = flexShape();
  const geo = cached("jbll-flex-bud", () => sdfGeometry(S.f, [-0.3, -0.46, -0.22], [0.1, 0.38, 0.22], STEP_BUD));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.body), "mics");
  const plate = plateMesh(M, reg, { hw: 0.05, hl: 0.27, n: 4.2, px: FLEX.plane + 0.0008, py: -0.07, raise: 0.004 });
  const touch = touchOverlay(0.05, 0.27, 4.2, side, FLEX.plane + 0.0055, -0.07);
  // The speaker mesh in its dish moves out with the "tip" in the exploded view.
  const tipGroup = new THREE.Group();
  const speaker = reg(new THREE.Mesh(new THREE.CircleGeometry(FLEX.dish.r - 0.006, 36), M.speaker), "tips");
  speaker.material.side = THREE.DoubleSide;
  speaker.quaternion.setFromUnitVectors(V3(0, 0, 1), S.dn);
  tipGroup.add(speaker);
  tipGroup.position.copy(S.G).addScaledVector(S.dn, 0.004);
  const micMat = M.mic.clone();
  const foot = onSurface(S.f, V3(-0.005, -0.3, 0.0), V3(0, -1, 0.25));
  const footMic = reg(faceY(new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.008, 24), M.micMesh), foot.n), "mics");
  footMic.material = micMat;
  footMic.position.copy(foot.p).addScaledVector(foot.n, -0.002);
  const ring = faceY(new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.004, 8, 32).rotateX(Math.PI / 2), M.steel), foot.n);
  ring.position.copy(foot.p).addScaledVector(foot.n, 0.0005);
  const sensors = [-0.07, -0.015].map((y) => {
    const s = new THREE.Mesh(new THREE.CircleGeometry(0.011, 14).rotateY(-Math.PI / 2), M.dark);
    s.position.set(-FLEX.stem.t - 0.0008, y - 0.12, 0.0);
    return s;
  });
  const drv = driverGroup(M, reg, V3(-0.07, 0.14, 0.02));
  g.add(head, plate, touch, tipGroup, footMic, ring, ...sensors, drv);
  g.rotation.set(0.1, 0, -0.08);
  return { group: g, head, tipGroup, driverGroup: drv, touch, micMat: footMic.material, tipBase: tipGroup.position.x, drvBase: drv.position.x };
}

const BUD_FN = { "jbl-tour-pro": budTour, "jbl-live-beam": budBeam, "jbl-live-buds": budBuds, "jbl-live-flex": budFlex };

/* ------------------------------------------------------------------ cases */

// Outline half-width/depth, corner radius, edge rounding, height, lid height; where the screen sits.
const CASES = {
  "jbl-tour-pro": { hw: 0.51, hd: 0.27, r: 0.13, rr: 0.075, H: 1.11, LH: 0.32, wells: "tour", screen: "front", pad: false },
  "jbl-live-beam": { hw: 0.5, hd: 0.43, r: 0.26, rr: 0.16, swell: 0.06, H: 0.66, LH: 0.28, wells: "stem", screen: "top", pad: true },
  "jbl-live-buds": { hw: 0.5, hd: 0.43, r: 0.26, rr: 0.16, swell: 0.06, H: 0.66, LH: 0.28, wells: "bean", screen: "top", pad: true },
  "jbl-live-flex": { hw: 0.5, hd: 0.43, r: 0.26, rr: 0.16, swell: 0.06, H: 0.66, LH: 0.28, wells: "stem", screen: "top", pad: true },
};

function wellShape(C, HB, sgn) {
  if (C.wells === "bean") return ellipsoid(sgn * 0.24, HB - 0.07, 0.02, 0.19, 0.13, 0.27);
  if (C.wells === "tour") {
    const head = ellipsoid(sgn * 0.21, HB - 0.1, 0, 0.15, 0.16, 0.17);
    const stem = capsule(sgn * 0.21, HB - 0.16, 0, sgn * 0.21, HB - 0.5, 0, 0.085);
    return (x, y, z) => smin(head(x, y, z), stem(x, y, z), 0.05);
  }
  const head = ellipsoid(sgn * 0.2, HB - 0.06, -0.12, 0.15, 0.12, 0.16);
  const stem = capsule(sgn * 0.2, HB - 0.09, -0.08, sgn * 0.32, HB - 0.12, 0.26, 0.07);
  return (x, y, z) => smin(head(x, y, z), stem(x, y, z), 0.06);
}

function caseShapes(v) {
  const C = CASES[v];
  const { hw, hd, r, rr, H, LH } = C;
  const HB = H - LH, T = 0.03, g = 0.005;
  // A pillow: the outline swells a little at the seam and eases in toward the bottom and the screen.
  const slab = roundSlab(hw, hd, r, 0, H, rr);
  const swell = C.swell || 0;
  const outer = (x, y, z) => {
    const u = (y - HB) / (H * 0.6);
    const s = 1 + swell * Math.max(0, 1 - u * u);
    return slab(x / s, y, z / s) * s;
  };
  const ceil = H - T - 0.01;
  let cavity = roundSlab(hw - T, hd - T, Math.max(0.04, r - T), HB - 0.2, ceil, Math.max(0.02, rr - T));
  if (C.pad) {
    // A soft raised pad in the lid, standing out of the ceiling.
    const pad = roundSlab(hw * 0.6, hd * 0.55, 0.1, ceil - 0.045, ceil + 0.2, 0.025);
    const c0 = cavity;
    cavity = (x, y, z) => smax(c0(x, y, z), -pad(x, y, z), 0.012);
  }
  const deck = roundSlab(hw - T, hd - T, Math.max(0.04, r - T), HB - 0.03, HB + 0.2, 0.012);
  const wellL = wellShape(C, HB, -1), wellR = wellShape(C, HB, 1);
  const usb = roundBox(0, HB * 0.36, -hd, 0.05, 0.017, 0.03, 0.014);
  const base = (x, y, z) => {
    let d = smax(outer(x, y, z), y - (HB - g), 0.008);
    d = smax(d, -deck(x, y, z), 0.01);
    d = smax(d, -Math.min(wellL(x, y, z), wellR(x, y, z)), 0.02);
    d = smax(d, -usb(x, y, z), 0.003);
    return d;
  };
  const lid = (x, y, z) => smax(smax(outer(x, y, z), HB + g - y, 0.008), -cavity(x, y, z), 0.012);
  return { C, HB, outer, base, lid };
}

function buildCase(v, M, reg) {
  const S = caseShapes(v);
  const { hw, hd, H, r, rr } = S.C;
  const { HB } = S;
  const LH = S.C.LH;
  const classify = (x, y, z) => (S.outer(x, y, z) < -0.012 ? 1 : 0);
  const pad = 0.03;
  const baseGeo = cached(`jbll-${v}-case`, () => sdfGeometry(S.base, [-hw - pad, -pad, -hd - pad], [hw + pad, HB + 0.02, hd + pad], STEP_CASE, { classify }));
  const lidGeo = cached(`jbll-${v}-lid`, () => sdfGeometry(S.lid, [-hw - pad, HB - 0.02, -hd - pad], [hw + pad, H + 0.08, hd + pad], STEP_CASE, { classify }).translate(0, -HB, hd));
  const caseGroup = new THREE.Group();
  const tour = v === "jbl-tour-pro";
  caseGroup.position.y = tour ? -1.2 : -0.95;
  caseGroup.add(reg(new THREE.Mesh(baseGeo, [M.case, M.inner]), "case"));
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, HB, -hd);
  lidPivot.add(reg(new THREE.Mesh(lidGeo, [M.case, M.inner]), "case"));
  lidPivot.rotation.x = -1.9; // starts open, as the live model does
  caseGroup.add(lidPivot);

  // Hinge bar between the base and the lid at the back.
  const hinge = new THREE.Mesh(new RoundedBoxGeometry(tour ? 0.4 : 0.34, 0.05, 0.05, 3, 0.012), M.steel);
  hinge.position.set(0, HB + 0.002, -hd + 0.022);
  caseGroup.add(hinge);

  // Charging pins on the floor of each well.
  const pinAt = tour ? { x: 0.21, y: HB - 0.58, z: 0.0 } : S.C.wells === "bean" ? { x: 0.24, y: HB - 0.195, z: 0.02 } : { x: 0.2, y: HB - 0.172, z: -0.1 };
  for (const sgn of [-1, 1]) for (const dz of [-0.022, 0.022]) {
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.012, 12), M.gold);
    pin.position.set(sgn * pinAt.x + dz, pinAt.y, pinAt.z);
    caseGroup.add(pin);
  }

  // Tray decorations (Live 4): a ribbed band behind the wells, and two small round marks.
  if (!tour) {
    const band = new THREE.Mesh(new THREE.PlaneGeometry(hw * 2 - 0.34, 0.15).rotateX(-Math.PI / 2), M.ribs);
    band.position.set(0, HB - 0.03 + 0.001, -hd + 0.16);
    caseGroup.add(band);
    for (const sgn of [-1, 1]) {
      const dot = new THREE.Mesh(new THREE.CircleGeometry(0.018, 18).rotateX(-Math.PI / 2), M.dark);
      dot.position.set(sgn * (hw - 0.1), HB - 0.03 + 0.001, 0.12);
      caseGroup.add(dot);
    }
  }

  // Screen.
  const screenGroup = new THREE.Group();
  let screenMesh;
  if (S.C.screen === "top") {
    const bw = hw - 0.13, bd = hd - 0.12;
    const bezel = new THREE.Mesh(glassSlab(bw, bd, 0.085, 0.012).rotateX(-Math.PI / 2), M.glass);
    bezel.position.set(0, LH - 0.004, hd);
    screenMesh = new THREE.Mesh(ovalDisc(bw - 0.07, bd - 0.07, 7, () => 0, { rings: 4, seg: 48 }), M.screen);
    screenMesh.rotation.x = -Math.PI / 2;
    screenMesh.position.set(0, LH + 0.0075, hd);
    screenGroup.add(bezel, screenMesh);
    lidPivot.add(screenGroup);
  } else {
    const bw = hw - 0.06, bh = 0.33;
    const bezel = new THREE.Mesh(glassSlab(bw, bh, 0.05, 0.012), M.glass);
    bezel.position.set(0, 0.07 + bh, hd - 0.003);
    screenMesh = new THREE.Mesh(ovalDisc(bw - 0.045, bh - 0.045, 7, () => 0, { rings: 4, seg: 48 }), M.screen);
    screenMesh.position.set(0, 0.07 + bh, hd + 0.0085);
    screenGroup.add(bezel, screenMesh);
    caseGroup.add(screenGroup);
    // The bright seam ring where the lid cap meets the base, and the plate on the back.
    const shape = new THREE.Shape();
    const rect = (s, hw2, hd2, rad) => {
      s.moveTo(-hw2 + rad, -hd2); s.lineTo(hw2 - rad, -hd2); s.absarc(hw2 - rad, -hd2 + rad, rad, -Math.PI / 2, 0);
      s.lineTo(hw2, hd2 - rad); s.absarc(hw2 - rad, hd2 - rad, rad, 0, Math.PI / 2);
      s.lineTo(-hw2 + rad, hd2); s.absarc(-hw2 + rad, hd2 - rad, rad, Math.PI / 2, Math.PI);
      s.lineTo(-hw2, -hd2 + rad); s.absarc(-hw2 + rad, -hd2 + rad, rad, Math.PI, Math.PI * 1.5);
    };
    rect(shape, hw + 0.001, hd + 0.001, r);
    const hole = new THREE.Path();
    rect(hole, hw - 0.02, hd - 0.02, r - 0.02);
    shape.holes.push(hole);
    const ringGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.014, bevelEnabled: false, curveSegments: 12 });
    ringGeo.rotateX(-Math.PI / 2);
    const ring = new THREE.Mesh(ringGeo, M.seam);
    ring.position.y = HB - 0.007;
    ring.scale.set(1, 1, -1); // shape's +y became -z after rotateX; flip so it matches the case outline
    caseGroup.add(ring);
    const back = new THREE.Mesh(new RoundedBoxGeometry(hw * 1.5, 0.5, 0.02, 3, 0.01), M.inner);
    back.position.set(0, HB * 0.5, -hd - 0.003);
    caseGroup.add(back);
  }
  screenMesh.userData.part = "case";

  // Status LED on the front.
  const ledMat = new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false });
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.011, 14, 10), ledMat);
  led.scale.z = 0.4;
  led.position.set(0, tour ? 0.03 : HB * 0.4, hd + 0.001);
  led.userData.part = "case";
  caseGroup.add(led);

  // USB-C port at the back.
  const port = new THREE.Mesh(new THREE.CapsuleGeometry(0.011, 0.07, 4, 12).rotateZ(Math.PI / 2), M.dark);
  port.scale.z = 0.3;
  port.position.set(0, HB * 0.36, -hd + 0.004);
  caseGroup.add(port);
  return { caseGroup, lidPivot, leds: [led], HB, D: hd * 2, screenMesh };
}

/* ------------------------------------------------------------------ assembly + behaviour */

const LAYOUT = {
  // sideX / sideY: where the buds hover; rotY: how far their outer faces turn toward the camera.
  "jbl-tour-pro": { sideX: 0.62, sideY: 0.1, sideZ: 0.1, rotY: 0.35, scale: 1.0, rootY: 0.55, views: { home: { az: 0.5, polar: 1.28, r: 7.4 }, controls: { az: 1.2, polar: 1.32, r: 5.4 }, device: { az: -0.25, polar: 1.12, r: 6.6 }, explode: { az: 0.6, polar: 1.15, r: 8.2 } } },
  "jbl-live-beam": { sideX: 0.62, sideY: 0.2, sideZ: 0.05, rotY: 0.35, scale: 1.05, rootY: 0.1, views: { home: { az: 0.45, polar: 1.28, r: 6.8 }, controls: { az: 1.2, polar: 1.32, r: 5.2 }, device: { az: -0.25, polar: 1.12, r: 6.2 }, explode: { az: 0.6, polar: 1.15, r: 7.6 } } },
  "jbl-live-buds": { sideX: 0.62, sideY: 0.12, sideZ: 0.05, rotY: 0.35, scale: 1.05, rootY: 0.1, views: { home: { az: 0.45, polar: 1.28, r: 6.8 }, controls: { az: 1.2, polar: 1.32, r: 5.2 }, device: { az: -0.25, polar: 1.12, r: 6.2 }, explode: { az: 0.6, polar: 1.15, r: 7.6 } } },
  "jbl-live-flex": { sideX: 0.62, sideY: 0.2, sideZ: 0.05, rotY: 0.35, scale: 1.05, rootY: 0.1, views: { home: { az: 0.45, polar: 1.28, r: 6.8 }, controls: { az: 1.2, polar: 1.32, r: 5.2 }, device: { az: -0.25, polar: 1.12, r: 6.2 }, explode: { az: 0.6, polar: 1.15, r: 7.6 } } },
};

/** variant: "jbl-tour-pro" | "jbl-live-beam" | "jbl-live-buds" | "jbl-live-flex". */
export function createJblBudsLive(variant = "jbl-live-beam") {
  if (!BUD_FN[variant]) variant = "jbl-live-beam";
  const M = materials(variant);
  const L = LAYOUT[variant];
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

  const { caseGroup, lidPivot, leds, HB, D } = buildCase(variant, M, reg);
  root.add(caseGroup);

  const sides = {};
  for (const side of ["L", "R"]) {
    const dir = side === "R" ? 1 : -1;
    const sideGroup = new THREE.Group();
    sideGroup.position.set(dir * L.sideX, L.sideY, L.sideZ);
    const mount = new THREE.Group();
    const bud = BUD_FN[variant](side, M, reg);
    bud.group.scale.x = dir; // mirror the left bud
    mount.add(bud.group);
    mount.rotation.y = -dir * L.rotY;
    sideGroup.add(mount);
    root.add(sideGroup);
    sides[side] = { ...bud, sideGroup, mount };
  }
  root.position.y = L.rootY;
  root.scale.setScalar(L.scale);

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
  const finishes = FINISHES[variant];

  const api = {
    root, sides, parts: partMats,
    touchPanel: sides.R.touch, touchPanels,
    gestureMode: "tap",
    pickables: [],
    accent: new THREE.Color(0x5aa9ff),
    hover: null,
    baseY: L.rootY,
    shieldScale: [0.36, 0.4, 0.4],
    ringScale: 0.64,
    finishes: Object.keys(finishes),
    finish: "black",
    views: { ...L.views, sound: L.views.home, minR: 3.2, maxR: 13 },
    anchors: {
      touch: () => sides.R.touch.localToWorld(V(0, 0.08, 0)),
      mics: () => sides.L.head.localToWorld(V(0.0, 0.2, 0)),
      tips: () => sides.R.tipGroup.localToWorld(V(-0.2, 0, 0)),
      case: () => caseGroup.localToWorld(V(0.42, HB * 0.6, D / 2)),
      driver: () => sides.R.driverGroup.localToWorld(V(0, 0.09, 0)),
    },
    setExplode(on) { explodeTarget = on ? 1 : 0; },
    /** Double-click the case to open or close the lid. */
    toggleSwivel() { lidTarget = lidTarget ? 0 : 1; },
    setExtend() {},
    setLed(mode, color) { ledMode = mode; if (color) ledColor.set(color); },
    setMicGlow(on) { micTarget = on ? 1 : 0; },
    thump(v = 1) { thump = Math.max(thump, v); },
    ripple(uv, time, panel) { (panel || api.touchPanel).material.uniforms.uRipple.value.set(uv.x, uv.y, time); },
    swipe(dx, dy, time) { api.touchPanel.material.uniforms.uSwipe.value.set(dx, dy, 0, time); },
    get exploded() { return explode; },
    /** Recolour the shell, case, tray and tips. */
    setFinish(name) {
      const f = finishes[name] || finishes.black;
      api.finish = finishes[name] ? name : "black";
      for (const mats of Object.values(partMats)) for (const m of mats) {
        const r = m.userData && m.userData.role;
        if (r && f[r] != null) m.color.set(f[r]);
      }
    },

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
        sd.sideGroup.position.set(dir * (L.sideX + 0.3 * e), L.sideY + 0.3 * e + bob, L.sideZ);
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
        for (const m of mats) if (m.emissive && !micMats.has(m) && !m.emissiveMap) m.emissive.copy(tmpColor);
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
      for (const m of micMats) m.emissive.copy(api.accent).multiplyScalar(mg * 1.4 + 0.13 * (hl.mics || 0));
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
