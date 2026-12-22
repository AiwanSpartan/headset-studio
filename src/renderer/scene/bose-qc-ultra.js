// Procedural Bose QuietComfort Ultra Headphones (no logos or text). Proportions from published descriptions, not
// checked against photos. One unit is about 100 mm:
//   cups      smooth rounded ovals, about 66 x 86 mm, one soft matte shell with a gently domed face;
//   yokes     a short flat metal arm on each side that carries the band's curve onto the top of the cup's outer
//             face and ends in a round pivot;
//   headband  padded faux leather, wide over the crown, narrowing evenly into the yokes.
// The band and yokes are ONE smooth arc curving into the cups. Same returned API as createHeadphones().
import * as THREE from "three";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { oval, ovalDisc, padSeams, sweep } from "./headphones.js";
import { grainTexture, leatherTexture, fabricTexture } from "./textures.js";

const Vv = (x, y, z) => new THREE.Vector3(x, y, z);
const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

const CUP = { a: 0.26, b: 0.36, n: 2.15, depth: 0.08, bevel: 0.09, bevelSize: 0.07, padD: 0.2, padW: 0.135, faceK: 0.86, dome: 0.03 };
const RIG = { RX: 0.82, RY: 0.9, CY: 0.3, phi: 0.2, phiE: 0.1 };
const BAND = { crown: 0.27, arm: 0.085, thick: 0.085, armThick: 0.036, cush: 0.085, taper: 0.55 };

const outline = (t, ka, kb) => oval(CUP.a * ka, CUP.b * kb, CUP.n, t);
function shapeOf(ka, kb) {
  const pts = [];
  for (let i = 0; i < 120; i++) pts.push(outline((i / 120) * Math.PI * 2, ka, kb));
  return new THREE.Shape(pts);
}
function loopOf(ka, kb) {
  const pts = [];
  for (let i = 0; i < 200; i++) { const p = outline((i / 200) * Math.PI * 2, ka, kb); pts.push(Vv(p.x, p.y, 0)); }
  const c = new THREE.CatmullRomCurve3(pts, true, "centripetal");
  return { getPoint: (s) => c.getPoint(s % 1), getTangent: (s) => c.getTangent(s % 1) };
}

function makeMaterials() {
  const GRAIN = grainTexture(256);
  const LEATHER = leatherTexture(256);
  LEATHER.repeat.set(6, 5);
  const soft = { color: 0x1c1d20, roughness: 0.62, bumpMap: GRAIN, bumpScale: 0.16, clearcoat: 0.12, clearcoatRoughness: 0.5, sheen: 0.2, sheenColor: new THREE.Color(0x666a74), sheenRoughness: 0.7 };
  const leather = { color: 0x141416, roughness: 0.74, bumpMap: LEATHER, bumpScale: 0.45, sheen: 0.12, sheenColor: new THREE.Color(0x3a3d44), sheenRoughness: 0.9, envMapIntensity: 0.45 };
  return {
    shell: new THREE.MeshPhysicalMaterial(soft),
    band: new THREE.MeshPhysicalMaterial(leather),
    pad: new THREE.MeshPhysicalMaterial(leather),
    metal: new THREE.MeshPhysicalMaterial({ color: 0x6d7076, roughness: 0.3, metalness: 1, clearcoat: 0.25, clearcoatRoughness: 0.3 }),
    button: new THREE.MeshPhysicalMaterial({ color: 0x2a2b2f, roughness: 0.4, metalness: 0.3, clearcoat: 0.3 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.9 }),
    driver: new THREE.MeshPhysicalMaterial({ color: 0x9aa0ab, roughness: 0.35, metalness: 0.6, clearcoat: 0.6, iridescence: 0.25 }),
  };
}

// Cup local frame: the outer face looks along +z, +x is the rear, +y is up. The left cup is mirrored.
const SHELL_Z = CUP.bevel;
const OUTER_Z = CUP.depth + 2 * CUP.bevel;
const EDGE_A = CUP.a + CUP.bevelSize, EDGE_B = CUP.b + CUP.bevelSize;
const FACE_Z = OUTER_Z + 0.002;
const faceHeight = (k) => FACE_Z + CUP.dome * (1 - k * k);

function buildCup(side, M, reg) {
  const g = new THREE.Group();
  const shellGroup = new THREE.Group(), cushionGroup = new THREE.Group(), driverGroup = new THREE.Group(), fabricGroup = new THREE.Group();

  const shellGeo = new THREE.ExtrudeGeometry(shapeOf(1, 1), {
    depth: CUP.depth, bevelEnabled: true, bevelThickness: CUP.bevel, bevelSize: CUP.bevelSize, bevelSegments: 16, curveSegments: 24,
  });
  shellGeo.translate(0, 0, SHELL_Z);
  shellGroup.add(reg(new THREE.Mesh(toCreasedNormals(shellGeo, 0.75), M.shell.clone()), "controls"));
  // The gently domed face, meeting the rounded wall in one surface.
  const face = ovalDisc(CUP.a * CUP.faceK * 1.14, CUP.b * CUP.faceK * 1.1, CUP.n, (u, v) => faceHeight(Math.min(1, Math.hypot(u, v))), { rings: 16, seg: 120 });
  shellGroup.add(reg(new THREE.Mesh(face, M.shell.clone()), "controls"));
  // Seam where the shell meets the pad.
  const seamShape = shapeOf((EDGE_A + 0.002) / CUP.a, (EDGE_B + 0.002) / CUP.b);
  seamShape.holes.push(shapeOf((CUP.a - 0.06) / CUP.a, (CUP.b - 0.06) / CUP.b));
  const seam = reg(new THREE.Mesh(new THREE.ExtrudeGeometry(seamShape, { depth: 0.012, bevelEnabled: false }), M.dark.clone()), "controls");
  seam.position.z = -0.004;
  shellGroup.add(seam);

  // A point on the rim at outline angle t (0 = rear, pi/2 = top), turned to face outward.
  const wallAt = (t, z, lift = 0) => {
    const at = (tt) => outline(tt, EDGE_A / CUP.a, EDGE_B / CUP.b);
    const q = at(t), tan = at(t + 1e-3).sub(at(t - 1e-3));
    const nrm = new THREE.Vector2(tan.y, -tan.x).normalize();
    return { pos: q.addScaledVector(nrm, lift), nrm };
  };
  const place = (mesh, t, z, lift) => {
    const w = wallAt(t, z, lift);
    mesh.position.set(w.pos.x, w.pos.y, z);
    mesh.rotation.z = Math.atan2(w.nrm.y, w.nrm.x);
    shellGroup.add(mesh);
    return mesh;
  };

  const micMat = new THREE.MeshStandardMaterial({ color: 0x020202, roughness: 1, emissive: new THREE.Color(0) });
  const hole = new THREE.CylinderGeometry(0.009, 0.009, 0.012, 14).rotateZ(Math.PI / 2);
  for (const t of [1.95, 1.7, -1.6]) place(reg(new THREE.Mesh(hole, micMat), "mics"), t, OUTER_Z * 0.55, -0.001);

  const key = (h) => new THREE.Mesh(new THREE.CapsuleGeometry(0.014, h, 4, 10), M.button.clone());
  let led = null;
  if (side === "R") {
    // Power and multi-function keys and the touch volume strip on the rear edge.
    place(reg(key(0.04), "controls"), -0.35, OUTER_Z * 0.45, 0.002);
    place(reg(key(0.04), "controls"), -0.62, OUTER_Z * 0.45, 0.002);
    const strip = place(reg(key(0.13), "controls"), 0.18, OUTER_Z * 0.72, -0.008);
    strip.material.roughness = 0.2;
    led = place(new THREE.Mesh(new THREE.SphereGeometry(0.0065, 14, 10), new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false })), -0.9, OUTER_Z * 0.45, 0.001);
  }
  const port = place(new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.06, 0.022), M.dark), -1.4, OUTER_Z * 0.5, -0.003);
  port.userData.part = "controls";

  // Thick rounded ear pad.
  const padGeo = sweep(loopOf((EDGE_A - CUP.padW / 2 + 0.008) / CUP.a, (EDGE_B - CUP.padW / 2 + 0.008) / CUP.b), { steps: 240, around: 32, width: () => CUP.padD, thick: () => CUP.padW, n: 2.3 });
  const pad = reg(new THREE.Mesh(padGeo, M.pad.clone()), "cushion");
  cushionGroup.add(pad); for (const m of padSeams(pad, 32)) cushionGroup.add(reg(m, "cushion"));
  cushionGroup.position.z = -CUP.padD / 2 - 0.004;

  const fabric = new THREE.Mesh(
    ovalDisc(EDGE_A - CUP.padW + 0.012, EDGE_B - CUP.padW + 0.012, CUP.n, () => 0, { rings: 4 }),
    new THREE.MeshStandardMaterial({ map: fabricTexture(side), roughness: 1, side: THREE.DoubleSide }),
  );
  fabric.rotation.y = Math.PI;
  fabric.userData.part = "cushion";
  fabricGroup.add(fabric);
  fabricGroup.position.z = -0.03;

  const cone = [];
  for (let i = 0; i <= 24; i++) cone.push(new THREE.Vector2(0.03 + (i / 24) * 0.19, -0.045 * Math.pow(1 - i / 24, 1.6)));
  driverGroup.add(
    reg(new THREE.Mesh(new THREE.LatheGeometry(cone, 64).rotateX(Math.PI / 2), M.driver.clone()), "driver"),
    reg(new THREE.Mesh(new THREE.TorusGeometry(0.225, 0.012, 12, 80), M.metal.clone()), "driver"),
    reg(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 40).rotateX(Math.PI / 2), M.metal.clone()), "driver"),
  );
  driverGroup.rotation.y = Math.PI;
  driverGroup.position.z = 0.06;
  g.add(shellGroup, cushionGroup, fabricGroup, driverGroup);

  return {
    group: g, shellGroup, cushionGroup, fabricGroup, driverGroup, led, micMat, wallAt,
    explode(e) {
      shellGroup.position.z = 0.34 * e;
      driverGroup.position.z = 0.06 + 0.04 * e;
      fabricGroup.position.z = -0.03 - 0.16 * e;
      cushionGroup.position.z = -CUP.padD / 2 - 0.004 - 0.3 * e;
    },
  };
}

export function createBoseQcUltra() {
  const M = makeMaterials();
  const partMats = {};
  const root = new THREE.Group();
  root.name = "bose-qc-ultra";
  const reg = (mesh, part) => {
    mesh.userData.part = part;
    mesh.castShadow = true;
    (partMats[part] ||= new Set()).add(mesh.material);
    return mesh;
  };
  const { RX, RY, CY, phi, phiE } = RIG;

  // One elliptical arc carries the padded band and both yokes, so there is no corner anywhere along it.
  const span = Math.PI + 2 * phiE;
  const arcP = (s) => { const th = Math.PI + phiE - s * span; return Vv(RX * Math.cos(th), CY + RY * Math.sin(th), 0); };
  const arcT = (s) => { const th = Math.PI + phiE - s * span; return Vv(RX * Math.sin(th), -RY * Math.cos(th), 0).normalize(); };
  const part = (s0, s1) => ({ getPoint: (s) => arcP(s0 + (s1 - s0) * s), getTangent: (s) => arcT(s0 + (s1 - s0) * s) });
  const sA = (phiE + phi) / span; // the padded band ends this far above the horizontal
  const grow = (g) => smooth(0, BAND.taper, Math.min(g - sA, 1 - sA - g) * span);
  const wAt = (g) => lerp(BAND.arm * 1.45, BAND.crown, grow(g));
  const tAt = (g) => lerp(BAND.armThick * 1.6, BAND.thick, grow(g));
  const headband = new THREE.Group();
  headband.name = "headband";
  const band = sweep(part(sA, 1 - sA), {
    steps: 200, around: 40, n: 2.8,
    width: (l) => wAt(sA + (1 - 2 * sA) * l), thick: (l) => tAt(sA + (1 - 2 * sA) * l),
  });
  headband.add(reg(new THREE.Mesh(band, M.band.clone()), "headband"));
  const cs = sA + 0.045;
  const cushT = (l) => 0.012 + BAND.cush * Math.pow(Math.sin(l * Math.PI), 0.55);
  const cushion = sweep(part(cs, 1 - cs), {
    steps: 180, around: 32, n: 2.4,
    offset: (l) => -(tAt(cs + l * (1 - 2 * cs)) / 2 + cushT(l) / 2 - 0.022),
    width: (l) => wAt(cs + l * (1 - 2 * cs)) * 0.84,
    thick: cushT,
  });
  const padGroup = new THREE.Group();
  padGroup.add(reg(new THREE.Mesh(cushion, M.pad.clone()), "headband"));
  headband.add(padGroup);
  root.add(headband);

  const tE = arcT(1); // direction of travel at the right-hand end of the arc: down and inward
  const tilt = Math.atan2(-tE.x, -tE.y); // the cup leans by the arc's angle, so the yoke lies flat on its face
  const sides = {};
  for (const side of ["L", "R"]) {
    const dir = side === "R" ? 1 : -1;
    const sideGroup = new THREE.Group();
    root.add(sideGroup);
    const cup = buildCup(side, M, reg);
    const E = arcP(1);
    const mx = (v) => Vv(v.x * dir, v.y, v.z);
    // Where the arc reaches the cup: on the outer face just under its top edge.
    const joint = Vv(0, EDGE_B - 0.1, faceHeight(0.75) + BAND.armThick / 2);
    const th = -tilt;
    const jx = joint.z * Math.cos(th) - joint.y * Math.sin(th), jy = joint.z * Math.sin(th) + joint.y * Math.cos(th);
    const cupO = Vv(E.x - jx, E.y - jy, 0);

    const mount = new THREE.Group();
    const apos = mx(E);
    mount.position.copy(apos);
    sideGroup.add(mount);

    // Metal yoke along the arc, from inside the band's end down to the cup.
    const s0 = dir > 0 ? 1 - sA - 0.02 : 0, s1 = dir > 0 ? 1 : sA + 0.02;
    const arm = reg(new THREE.Mesh(sweep(part(s0, s1), { steps: 60, around: 32, n: 3.6, width: () => BAND.arm, thick: () => BAND.armThick }), M.metal.clone()), "headband");
    sideGroup.add(arm);
    // The same section carried straight on down the face, ending in the pivot.
    const d = dir > 0 ? arcT(1) : arcT(0).negate();
    const L = 0.16, back = 0.02;
    const line = { getPoint: (u) => d.clone().multiplyScalar(-back + u * (L + back)), getTangent: () => d.clone() };
    mount.add(reg(new THREE.Mesh(sweep(line, { steps: 16, around: 32, n: 3.6, width: () => BAND.arm, thick: () => BAND.armThick }), M.metal.clone()), "headband"));

    const tiltGroup = new THREE.Group();
    tiltGroup.position.set(dir * cupO.x - apos.x, cupO.y - apos.y, 0);
    tiltGroup.rotation.z = -dir * tilt;
    const cupWrap = new THREE.Group();
    cupWrap.rotation.y = dir * Math.PI / 2;
    if (dir < 0) cupWrap.scale.x = -1;
    cupWrap.add(cup.group);
    tiltGroup.add(cupWrap);
    mount.add(tiltGroup);

    const pivot = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.036, 40).rotateX(Math.PI / 2), M.metal.clone()), "headband");
    pivot.position.set(0, joint.y - L, faceHeight(0.35) + 0.008);
    cup.shellGroup.add(pivot);

    const shieldAnchor = new THREE.Object3D();
    shieldAnchor.rotation.y = -Math.PI / 2;
    shieldAnchor.position.set(0, 0, 0.1);
    cup.group.add(shieldAnchor);
    sides[side] = { ...cup, dir, sideGroup, mount, tiltGroup, stub: arm, knuckle: arm, slider: arm, yoke: mount, shieldAnchor, shieldSize: [0.36, 0.72, 0.6], armBase: Vv(tE.x * dir, tE.y, 0), apos: apos.clone() };
  }
  sides.L.led = sides.R.led;
  root.position.y = -0.2;

  const tmpColor = new THREE.Color();
  const hl = {};
  let explode = 0, explodeTarget = 0;
  let swivel = 0, swivelTarget = 0;
  let extend = 0, extendTarget = 0;
  let ledMode = "off";
  const ledColor = new THREE.Color(0x3a8cff);
  let micGlow = 0, micTarget = 0;
  let thump = 0;

  const api = {
    root, sides, parts: partMats,
    touchPanel: null, touchPanels: [],
    gestureMode: "swipe",
    pickables: [],
    accent: new THREE.Color(0x5aa9ff),
    hover: null,
    baseY: -0.2,
    anchors: {
      touch: () => sides.R.shellGroup.localToWorld(Vv(0, 0, faceHeight(0))),
      controls: () => {
        const w = sides.R.wallAt(-0.35, OUTER_Z * 0.45, 0.03);
        return sides.R.shellGroup.localToWorld(Vv(w.pos.x, w.pos.y, OUTER_Z * 0.45));
      },
      mics: () => sides.L.shellGroup.localToWorld(Vv(0, EDGE_B * 0.85, OUTER_Z * 0.55)),
      cushion: () => sides.L.cushionGroup.localToWorld(Vv(0, EDGE_B - 0.05, -0.05)),
      headband: () => Vv(0, CY + RY + 0.05, 0).applyMatrix4(root.matrixWorld),
      driver: () => sides.R.driverGroup.localToWorld(Vv(0, 0.12, 0)),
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
        sd.mount.rotation.y = -sd.dir * swivel * Math.PI / 2 + sd.dir * 0.1 * e;
        sd.explode(e);
        sd.group.scale.setScalar(1 + thump * 0.012);
      }
      thump *= Math.pow(0.02, dt);
      for (const [p, mats] of Object.entries(partMats)) {
        hl[p] = (hl[p] || 0) + ((api.hover === p ? 1 : 0) - (hl[p] || 0)) * k;
        tmpColor.copy(api.accent).multiplyScalar(0.11 * hl[p]);
        for (const m of mats) if (m.emissive) m.emissive.copy(tmpColor);
      }
      micGlow += (micTarget - micGlow) * k;
      const mg = micGlow * (0.55 + 0.45 * Math.sin(t * 5));
      for (const side of ["L", "R"]) sides[side].micMat.emissive.copy(api.accent).multiplyScalar(mg * 1.6);
      let on = 0;
      if (ledMode === "connected") { const c = t % 4; on = (c < 0.12 || (c > 0.3 && c < 0.42)) ? 1 : 0; }
      else if (ledMode === "pairing") on = Math.sin(t * 14) > 0 ? 1 : 0;
      else if (ledMode === "charging") on = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2));
      else if (ledMode === "idle") on = 0.25;
      sides.R.led.material.color.copy(ledColor).multiplyScalar(on * 4);
    },
  };
  root.traverse((o) => { if (o.isMesh && o.userData.part) api.pickables.push(o); });
  return api;
}
