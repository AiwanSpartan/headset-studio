// Apple and Sennheiser over-ear headphones (no logos or text), built from published dimensions and product
// descriptions (one unit is about 100 mm):
//   "apple-airpods-max"     AirPods Max: 168.6 x 187.3 x 83.4 mm; tall rounded-rectangle aluminium cups, thick mesh
//                           cushions, slim stainless stems into the top of each cup, a thin steel frame with a knit
//                           canopy over the head, a crown and a key on top of the right cup.
//   "sennheiser-momentum-4" MOMENTUM 4 Wireless: slim plain oval cups, a fabric-covered padded band with a small
//                           yoke on top of each cup, a power key on the right cup.
// Both headbands are ONE smooth arc curving into the cups. Same returned API as createHeadphones() in headphones.js.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { oval, padSeams, sweep } from "./headphones.js";
import { grainTexture, fabricTexture } from "./textures.js";

const VARIANTS = {
  "apple-airpods-max": {
    frame: true,
    cup: { a: 0.33, b: 0.43, n: 3.5, depth: 0.09, bevel: 0.05, bevelSize: 0.045, taper: 0.03, faceFrac: 0.95, padD: 0.21, padW: 0.15 },
    rig: { RX: 0.8, RY: 0.86, CY: 0.34, phi: 0.05, phiE: 0.17 },
    band: { half: 0.14, arm: 0.056 },
    colors: { wall: 0x3a3f4b, face: 0x444a58, pad: 0x262a34, band: 0x2c313c, metal: 0x9ea2a9 },
    wallMat: { metalness: 0.85, roughness: 0.42 },
  },
  "sennheiser-momentum-4": {
    frame: false,
    cup: { a: 0.29, b: 0.37, n: 2.3, depth: 0.08, bevel: 0.065, bevelSize: 0.055, taper: 0.09, faceFrac: 0.86, padD: 0.2, padW: 0.125 },
    rig: { RX: 0.79, RY: 0.88, CY: 0.30, phi: 0.05, phiE: 0.17 },
    band: { crown: 0.24, arm: 0.1, thick: 0.075, armThick: 0.055, cush: 0.075 },
    colors: { wall: 0x191a1d, face: 0x222327, pad: 0x111215, band: 0x25262a, metal: 0x3a3c41 },
    wallMat: { metalness: 0.15, roughness: 0.46 },
  },
};

const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

const outline = ({ a, b, n }) => (t, ka = 1, kb = ka) => oval(a * ka, b * kb, n, t);
function shapeOf(fn, ka, kb, seg = 144) {
  return new THREE.Shape(Array.from({ length: seg }, (_, i) => fn((i / seg) * Math.PI * 2, ka, kb)));
}
function loopOf(fn, ka, kb) {
  const c = new THREE.CatmullRomCurve3(Array.from({ length: 200 }, (_, i) => { const p = fn((i / 200) * Math.PI * 2, ka, kb); return V3(p.x, p.y, 0); }), true, "centripetal");
  return { getPoint: (s) => c.getPoint(s % 1), getTangent: (s) => c.getTangent(s % 1) };
}
/** The outline filled with a gently domed surface. */
function discOf(fn, sa, sb, zFn, { rings = 14, seg = 144 } = {}) {
  const pos = [0, 0, zFn(0)], uv = [0.5, 0.5], idx = [];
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

function makeMaterials(V) {
  const grain = grainTexture();
  const std = (o) => new THREE.MeshPhysicalMaterial(o);
  const C = V.colors;
  const cloth = (color) => std({ color, roughness: 0.96, sheen: 0.45, sheenColor: new THREE.Color(0x6a7080), sheenRoughness: 0.6, bumpMap: grain, bumpScale: 1.4, envMapIntensity: 0.5 });
  return {
    wall: std({ color: C.wall, ...V.wallMat, clearcoat: 0.15, clearcoatRoughness: 0.4, bumpMap: grain, bumpScale: 0.15 }),
    face: std({ color: C.face, ...V.wallMat, clearcoat: 0.15, clearcoatRoughness: 0.4, bumpMap: grain, bumpScale: 0.15 }),
    pad: V.frame ? cloth(C.pad) : std({ color: C.pad, roughness: 0.62, sheen: 0.2, bumpMap: grain, bumpScale: 0.6 }),
    band: cloth(C.band),
    metal: std({ color: C.metal, metalness: 0.95, roughness: 0.3 }),
    button: std({ color: V.frame ? C.metal : C.face, metalness: V.frame ? 0.9 : 0.2, roughness: 0.34 }),
    dark: std({ color: 0x050506, roughness: 0.85 }),
    driver: std({ color: 0x9aa0ab, roughness: 0.35, metalness: 0.6, clearcoat: 0.6 }),
    magnet: std({ color: 0x55585f, roughness: 0.3, metalness: 1 }),
  };
}

function buildCup(side, V, M, partMats) {
  const C = V.cup;
  const fn = outline(C);
  const EDGE_A = C.a + C.bevelSize, EDGE_B = C.b + C.bevelSize;
  const OUTER_Z = C.depth + 2 * C.bevel;
  const taperAt = (z) => 1 - C.taper * Math.max(0, Math.min(1, z / OUTER_Z)) ** 1.6;
  const g = new THREE.Group();
  const reg = (mesh, part) => {
    mesh.userData.part = part;
    mesh.castShadow = true;
    (partMats[part] ||= new Set()).add(mesh.material);
    return mesh;
  };

  const shellGeo = new THREE.ExtrudeGeometry(shapeOf(fn, 1, 1), {
    depth: C.depth, bevelEnabled: true, bevelThickness: C.bevel, bevelSize: C.bevelSize, bevelSegments: 10, curveSegments: 24,
  });
  shellGeo.translate(0, 0, C.bevel);
  const p = shellGeo.attributes.position;
  for (let i = 0; i < p.count; i++) { const z = p.getZ(i), k = taperAt(z); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, z); }
  const shellGroup = new THREE.Group();
  shellGroup.add(reg(new THREE.Mesh(toCreasedNormals(shellGeo, 0.75), M.wall.clone()), "controls"));
  g.add(shellGroup);

  const fk = taperAt(OUTER_Z) * C.faceFrac;
  const baseZ = OUTER_Z + 0.002;
  shellGroup.add(reg(new THREE.Mesh(discOf(fn, fk, fk, (k) => baseZ + 0.003 + 0.012 * (1 - k * k)), M.face.clone()), "controls"));

  // A point and outward normal at outline angle t (t = 0 rear, pi/2 top), at depth zz on the wall.
  const wallAt = (t, zz, lift = 0) => {
    const k = taperAt(zz);
    const P = (tt) => fn(tt, (EDGE_A / C.a) * k, (EDGE_B / C.b) * k);
    const q = P(t), tan = P(t + 1e-3).sub(P(t - 1e-3));
    const nrm = new THREE.Vector2(tan.y, -tan.x).normalize();
    return { pos: q.clone().addScaledVector(nrm, lift), nrm };
  };
  const place = (mesh, t, zz, lift = 0.004) => {
    const w = wallAt(t, zz, lift);
    mesh.position.set(w.pos.x, w.pos.y, zz);
    mesh.rotation.z = Math.atan2(w.nrm.y, w.nrm.x);
    shellGroup.add(mesh);
    return mesh;
  };

  const micMat = new THREE.MeshStandardMaterial({ color: 0x020202, roughness: 1, emissive: new THREE.Color(0x000000) });
  const holeGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.01, 14).rotateZ(Math.PI / 2);
  for (const t of [2.05, 1.05, -1.95]) place(reg(new THREE.Mesh(holeGeo, micMat), "mics"), t, OUTER_Z * 0.5, 0);

  const rimZ = OUTER_Z * 0.5;
  let led = null;
  const pill = (w, h, d) => new RoundedBoxGeometry(w, h, d, 3, Math.min(w, h, d) * 0.45);
  const key = (geo) => reg(new THREE.Mesh(geo, M.button.clone()), "controls");
  const port = (t) => place(key(pill(0.012, 0.07, 0.026)), t, rimZ, 0).material.color.setHex(0x050506);
  if (side === "R") {
    if (V.frame) {
      // The crown (a short knurled drum) and the noise control key on top of the right cup.
      place(key(new THREE.CylinderGeometry(0.043, 0.043, 0.055, 40).rotateZ(Math.PI / 2)), 1.12, rimZ, 0.026);
      place(key(pill(0.026, 0.12, 0.05)), 2.02, rimZ, 0.008);
    } else {
      place(key(pill(0.022, 0.085, 0.05)), -0.35, rimZ);
    }
    port(-1.42);
    led = place(new THREE.Mesh(new THREE.SphereGeometry(0.0065, 14, 10), new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false })), -1.12, rimZ, 0.001);
  }

  const seamShape = shapeOf(fn, (EDGE_A + 0.003) / C.a, (EDGE_B + 0.003) / C.b);
  seamShape.holes.push(shapeOf(fn, (C.a - 0.06) / C.a, (C.b - 0.06) / C.b));
  const seam = reg(new THREE.Mesh(new THREE.ExtrudeGeometry(seamShape, { depth: 0.014, bevelEnabled: false, curveSegments: 24 }), M.dark.clone()), "controls");
  seam.position.z = -0.006;
  const seamGroup = new THREE.Group();
  seamGroup.add(seam);
  g.add(seamGroup);

  const driverGroup = new THREE.Group();
  const profile = [];
  for (let i = 0; i <= 24; i++) profile.push(new THREE.Vector2(0.03 + (i / 24) * 0.2, -0.045 * Math.pow(1 - i / 24, 1.6)));
  const cone = reg(new THREE.Mesh(new THREE.LatheGeometry(profile, 64).rotateX(Math.PI / 2), M.driver.clone()), "driver");
  const dome = reg(new THREE.Mesh(new THREE.SphereGeometry(0.035, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(-Math.PI / 2), M.metal.clone()), "driver");
  dome.position.z = -0.035;
  const ring = reg(new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.012, 12, 80), M.metal.clone()), "driver");
  const magnet = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 40).rotateX(Math.PI / 2), M.magnet.clone()), "driver");
  magnet.position.z = 0.03;
  driverGroup.add(cone, dome, ring, magnet);
  driverGroup.position.z = 0.05;
  driverGroup.rotation.y = Math.PI;
  g.add(driverGroup);

  // Ear cushion: a thick rounded ring along the outline.
  const padGeo = sweep(loopOf(fn, (EDGE_A - C.padW / 2 + 0.006) / C.a, (EDGE_B - C.padW / 2 + 0.006) / C.b), { steps: 240, around: 32, width: () => C.padD, thick: () => C.padW, n: 2.6 });
  const cushionGroup = new THREE.Group();
  const pad = reg(new THREE.Mesh(padGeo, M.pad.clone()), "cushion");
  cushionGroup.add(pad); if (!V.frame) for (const m of padSeams(pad, 32)) cushionGroup.add(reg(m, "cushion")); // the framed one has knit pads
  cushionGroup.position.z = -C.padD / 2 - 0.004;
  g.add(cushionGroup);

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
    group: g, shellGroup, led, micMat, wallAt, taperAt, OUTER_Z, baseZ, edgeB: EDGE_B, outerZ: OUTER_Z + 0.012,
    explode(e) {
      shellGroup.position.z = 0.36 * e;
      seamGroup.position.z = 0.18 * e;
      driverGroup.position.z = 0.05 + 0.04 * e;
      fabricGroup.position.z = -0.03 - 0.16 * e;
      cushionGroup.position.z = -C.padD / 2 - 0.004 - 0.32 * e;
    },
  };
}

export function createExtraHeadphones(variant = "sennheiser-momentum-4") {
  const V = VARIANTS[variant] || VARIANTS["sennheiser-momentum-4"];
  const M = makeMaterials(V);
  const C = V.cup, B = V.band;
  const partMats = {};
  const root = new THREE.Group();
  root.name = variant;
  const reg = (mesh, part) => {
    mesh.userData.part = part;
    mesh.castShadow = true;
    (partMats[part] ||= new Set()).add(mesh.material);
    return mesh;
  };
  const { RX, RY, CY, phi, phiE } = V.rig;

  /* ---------------- headband: ONE elliptical arc from cup to cup ---------------- */
  const span = Math.PI + 2 * phiE;
  const at = (s) => Math.PI + phiE - s * span;
  const arcP = (s) => V3(RX * Math.cos(at(s)), CY + RY * Math.sin(at(s)), 0);
  const arcT = (s) => V3(RX * Math.sin(at(s)), -RY * Math.cos(at(s)), 0).normalize();
  const sub = (s0, s1) => ({ getPoint: (s) => arcP(s0 + (s1 - s0) * s), getTangent: (s) => arcT(s0 + (s1 - s0) * s) });
  const sA = (phiE - phi) / span; // where the band ends and the arm begins
  const dA = phiE - phi;
  const grow = (g, over) => smooth(dA, dA + over, Math.min(g, 1 - g) * span); // 0 at the arm, 1 over the crown
  const headband = new THREE.Group();
  const padGroup = new THREE.Group();
  let piece;
  if (V.frame) {
    piece = (s0, s1, steps) => sweep(sub(s0, s1), { steps, around: 28, n: 2, width: () => B.arm, thick: () => B.arm });
    // The steel frame: two thin rods on the same arc, spreading apart over the head and meeting in the stems.
    const half = (s) => B.half * grow(s, 0.75);
    for (const z of [-1, 1]) {
      const curve = new THREE.CatmullRomCurve3(Array.from({ length: 121 }, (_, i) => { const s = lerp(sA, 1 - sA, i / 120); return arcP(s).setZ(z * half(s)); }), false, "centripetal");
      headband.add(reg(new THREE.Mesh(new THREE.TubeGeometry(curve, 240, 0.019, 16, false), M.metal.clone()), "headband"));
    }
    // The knit canopy stretched between them.
    const c0 = sA + 0.1;
    const canopy = sweep(sub(c0, 1 - c0), {
      steps: 180, around: 28, n: 3,
      width: (l) => 2 * half(lerp(c0, 1 - c0, l)) + 0.012, thick: () => 0.016, offset: () => -0.008,
    });
    padGroup.add(reg(new THREE.Mesh(canopy, M.band.clone()), "headband"));
    headband.add(padGroup);
  } else {
    const wAt = (s) => lerp(B.arm, B.crown, grow(s, 0.9));
    const tAt = (s) => lerp(B.armThick, B.thick, grow(s, 0.9));
    piece = (s0, s1, steps) => sweep(sub(s0, s1), {
      steps, around: 40, n: 2.8, width: (l) => wAt(lerp(s0, s1, l)), thick: (l) => tAt(lerp(s0, s1, l)),
    });
    headband.add(reg(new THREE.Mesh(piece(sA, 1 - sA, 200), M.band.clone()), "headband"));
    const c0 = sA + 0.07;
    const cush = (l) => 0.015 + B.cush * Math.pow(Math.sin(l * Math.PI), 0.5);
    const under = sweep(sub(c0, 1 - c0), {
      steps: 180, around: 32, n: 2.5,
      offset: (l) => -(tAt(lerp(c0, 1 - c0, l)) / 2 + cush(l) / 2 - 0.02),
      width: (l) => wAt(lerp(c0, 1 - c0, l)) * 0.86, thick: cush,
    });
    padGroup.add(reg(new THREE.Mesh(under, M.pad.clone()), "headband"));
    headband.add(padGroup);
  }
  root.add(headband);

  /* ---------------- per side: stem and cup ---------------- */
  const tE = arcT(1); // direction of travel at the right end: down and slightly inward
  const tilt = Math.atan2(-tE.x, -tE.y); // the cup leans by the arc's angle, so the line carries straight on into it
  const sides = {};
  for (const side of ["L", "R"]) {
    const dir = side === "R" ? 1 : -1;
    const sideGroup = new THREE.Group();
    root.add(sideGroup);
    const cup = buildCup(side, V, M, partMats);
    const wmid = cup.OUTER_Z * 0.5;
    const E = arcP(1);
    const joint = V3(0, (C.b + C.bevelSize) * cup.taperAt(wmid) + (V.frame ? -0.01 : 0.025), wmid);
    const rot = (x, y) => [x * Math.cos(-tilt) - y * Math.sin(-tilt), x * Math.sin(-tilt) + y * Math.cos(-tilt)];
    const [jx, jy] = rot(joint.z, joint.y);
    const Apos = V3(E.x * dir, E.y, 0);
    const mount = new THREE.Group();
    mount.position.copy(Apos);
    sideGroup.add(mount);
    sideGroup.add(reg(new THREE.Mesh(dir > 0 ? piece(1 - sA, 1, 60) : piece(0, sA, 60), (V.frame ? M.metal : M.band).clone()), "headband"));
    const tiltGroup = new THREE.Group();
    tiltGroup.position.set(dir * (E.x - jx) - Apos.x, E.y - jy - Apos.y, 0);
    tiltGroup.rotation.z = -dir * tilt;
    const cupWrap = new THREE.Group();
    cupWrap.rotation.y = (dir * Math.PI) / 2;
    if (dir < 0) cupWrap.scale.x = -1;
    cupWrap.add(cup.group);
    tiltGroup.add(cupWrap);
    mount.add(tiltGroup);

    // Where the stem enters the cup: a steel collar (Max) or a small yoke hub (Momentum).
    const hub = V.frame
      ? new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.052, 0.035, 32), M.metal.clone())
      : new THREE.Mesh(new RoundedBoxGeometry(0.075, 0.075, 0.12, 4, 0.03), M.metal.clone());
    hub.position.copy(joint);
    cup.group.add(reg(hub, "headband"));

    const shieldAnchor = new THREE.Object3D();
    shieldAnchor.rotation.y = -Math.PI / 2;
    shieldAnchor.position.set(0, 0, 0.1);
    cup.group.add(shieldAnchor);
    sides[side] = {
      ...cup, dir, sideGroup, mount, shieldAnchor, shieldSize: [0.4, 0.78, 0.66],
      armBase: V3(tE.x * dir, tE.y, 0), apos: Apos.clone(),
    };
  }
  root.position.y = -0.15;

  /* ---------------- behaviour ---------------- */
  const tmpColor = new THREE.Color();
  const hl = {};
  let explode = 0, explodeTarget = 0;
  let swivel = 0, swivelTarget = 0;
  let extend = 0, extendTarget = 0;
  let ledMode = "off";
  const ledColor = new THREE.Color(0xffffff);
  let micGlow = 0, micTarget = 0;
  let thump = 0;

  const api = {
    root, sides, parts: partMats,
    touchPanel: null, touchPanels: [],
    gestureMode: "swipe",
    pickables: [],
    accent: new THREE.Color(0x5aa9ff),
    hover: null,
    baseY: -0.15,
    anchors: {
      touch: () => sides.R.shellGroup.localToWorld(V3(0, 0.1, sides.R.outerZ)),
      controls: () => {
        const w = sides.R.wallAt(1.12, sides.R.OUTER_Z * 0.5, 0.03);
        return sides.R.shellGroup.localToWorld(V3(w.pos.x, w.pos.y, sides.R.OUTER_Z * 0.5));
      },
      mics: () => sides.L.shellGroup.localToWorld(V3(0, sides.L.edgeB * 0.8, sides.L.OUTER_Z * 0.5)),
      cushion: () => sides.L.shellGroup.localToWorld(V3(0, sides.L.edgeB - 0.05, -0.08)),
      headband: () => V3(0, CY + RY + 0.05, 0).applyMatrix4(root.matrixWorld),
      driver: () => sides.R.shellGroup.localToWorld(V3(0, 0.12, 0)),
    },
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
        sd.mount.rotation.y = (-sd.dir * swivel * Math.PI) / 2 + sd.dir * 0.1 * e;
        sd.explode(e);
        sd.group.scale.setScalar(1 + thump * 0.012);
      }
      thump *= Math.pow(0.02, dt);
      for (const [part, mats] of Object.entries(partMats)) {
        hl[part] = (hl[part] || 0) + ((api.hover === part ? 1 : 0) - (hl[part] || 0)) * k;
        tmpColor.copy(api.accent).multiplyScalar(0.11 * hl[part]);
        for (const m of mats) if (m.emissive) m.emissive.copy(tmpColor);
      }
      micGlow += (micTarget - micGlow) * k;
      const mg = micGlow * (0.55 + 0.45 * Math.sin(t * 5));
      for (const side of ["L", "R"]) sides[side].micMat.emissive.copy(api.accent).multiplyScalar(mg * 1.6);
      let on = 0;
      if (ledMode === "connected") on = t % 4 < 0.14 ? 1 : 0;
      else if (ledMode === "pairing") on = Math.sin(t * 14) > 0 ? 1 : 0;
      else if (ledMode === "charging") on = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2));
      else if (ledMode === "idle") on = 0.25;
      sides.R.led.material.color.copy(ledColor).multiplyScalar(on * 4);
    },
  };
  root.traverse((o) => { if (o.isMesh && o.userData.part) api.pickables.push(o); });
  return api;
}
