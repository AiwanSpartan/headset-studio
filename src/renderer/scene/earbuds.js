// Procedural true-wireless earbuds + charging case modelled on the soundcore Liberty 4 NC silhouette
// (stem earbuds with angled nozzles, a pebble case with a flip lid). No logos or trademarks.
// Exposes the same API as headphones.js so the stage, effects and UI can drive either.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { grainTexture } from "./textures.js";
import { ovalDisc, touchPanelMaterial } from "./headphones.js";

const GRAIN = grainTexture(512, 0.7);

// Painted depth for the bud cavities (a lit rim falling off into a dark well).
const CAVITY = (() => {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const x = c.getContext("2d");
  const g = x.createRadialGradient(58, 70, 4, 64, 64, 64);
  g.addColorStop(0, "#000");
  g.addColorStop(0.62, "#050506");
  g.addColorStop(0.86, "#16171a");
  g.addColorStop(0.94, "#34363c");
  g.addColorStop(1, "#0b0b0d");
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
})();

function materials() {
  return {
    body: new THREE.MeshPhysicalMaterial({
      color: 0x1a1b1e, roughness: 0.62, clearcoat: 0.12, clearcoatRoughness: 0.6,
      bumpMap: GRAIN, bumpScale: 0.12, sheen: 0.12, sheenColor: new THREE.Color(0x60646e), sheenRoughness: 0.7,
    }),
    stem: new THREE.MeshPhysicalMaterial({ color: 0x151619, roughness: 0.4, clearcoat: 0.45, clearcoatRoughness: 0.35 }),
    tip: new THREE.MeshPhysicalMaterial({ color: 0x2a2b30, roughness: 0.55, transmission: 0.0, sheen: 0.6, sheenColor: new THREE.Color(0x6b7080), sheenRoughness: 0.5 }),
    metal: new THREE.MeshPhysicalMaterial({ color: 0x8d929c, roughness: 0.25, metalness: 0.95 }),
    case: new THREE.MeshPhysicalMaterial({
      color: 0x131416, roughness: 0.78, clearcoat: 0.05, clearcoatRoughness: 0.8,
      bumpMap: GRAIN, bumpScale: 0.18, sheen: 0.08, sheenColor: new THREE.Color(0x50545c), sheenRoughness: 0.8,
    }),
    inner: new THREE.MeshStandardMaterial({ color: 0x08080a, roughness: 0.85 }),
    driver: new THREE.MeshPhysicalMaterial({ color: 0x9aa0ab, roughness: 0.35, metalness: 0.6, clearcoat: 0.6, iridescence: 0.3 }),
    magnet: new THREE.MeshStandardMaterial({ color: 0x55585f, roughness: 0.3, metalness: 1 }),
  };
}

function buildBud(side, M, reg) {
  const dir = side === "R" ? 1 : -1;
  const g = new THREE.Group();

  // Head: a soft rounded capsule, slightly flatter toward the ear.
  const headGeo = new THREE.SphereGeometry(0.3, 64, 48);
  const hp = headGeo.attributes.position;
  for (let i = 0; i < hp.count; i++) {
    let x = hp.getX(i), y = hp.getY(i), z = hp.getZ(i);
    x *= x < 0 ? 0.66 : 0.78; // a flat bean: ear side flattest
    z *= 1.22 + 0.12 * Math.max(0, -y / 0.3); // longer toward the stem
    y *= 0.9;
    hp.setXYZ(i, x, y, z);
  }
  headGeo.computeVertexNormals();
  const head = reg(new THREE.Mesh(headGeo, M.body.clone()), "mics");

  // Nozzle + silicone tip, angled down and forward into the ear canal.
  const tipGroup = new THREE.Group();
  const nozzle = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.1, 0.2, 40).rotateZ(Math.PI / 2), M.body.clone()), "tips");
  nozzle.position.x = -0.1;
  const profile = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    profile.push(new THREE.Vector2(0.07 + 0.1 * Math.sin(Math.min(1, t * 1.25) * Math.PI * 0.5) * (1 - 0.15 * t), t * 0.17));
  }
  const tip = reg(new THREE.Mesh(new THREE.LatheGeometry(profile, 48).rotateZ(Math.PI / 2), M.tip.clone()), "tips");
  tip.position.x = -0.18;
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(0.065, 32).rotateY(-Math.PI / 2), M.inner);
  mesh.position.x = -0.352;
  tipGroup.add(nozzle, tip, mesh);
  tipGroup.position.set(-0.17, -0.02, 0.06);
  tipGroup.rotation.set(0, -0.35, 0.28);
  // Driver, hidden inside the head until the exploded view pulls the nozzle away.
  const driverGroup = new THREE.Group();
  const cone = [];
  for (let i = 0; i <= 16; i++) cone.push(new THREE.Vector2(0.015 + (i / 16) * 0.12, -0.02 * Math.pow(1 - i / 16, 1.5)));
  driverGroup.add(reg(new THREE.Mesh(new THREE.LatheGeometry(cone, 48).rotateZ(Math.PI / 2), M.driver.clone()), "driver"));
  const mag = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 32).rotateZ(Math.PI / 2), M.magnet.clone()), "driver");
  mag.position.x = 0.03;
  driverGroup.add(mag);
  driverGroup.position.set(-0.1, -0.01, 0.04);
  driverGroup.visible = false;

  // Stem: a flattened capsule hanging down and slightly forward, with a glossy touch strip outside.
  const stemGroup = new THREE.Group();
  const stem = reg(new THREE.Mesh(new RoundedBoxGeometry(0.13, 0.6, 0.17, 6, 0.06), M.stem.clone()), "touch");
  stemGroup.add(stem);
  const cap = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.066, 0.03, 32), M.metal.clone()), "mics");
  cap.scale.z = 1.25;
  cap.position.y = -0.305;
  stemGroup.add(cap);
  const touch = new THREE.Mesh(ovalDisc(0.045, 0.2, 4, () => 0, { rings: 10, seg: 64 }), touchPanelMaterial([7, 26]));
  touch.rotation.y = Math.PI / 2;
  touch.position.set(0.067, 0.02, 0);
  touch.userData.part = "touch";
  touch.userData.side = side === "R" ? 1 : 0;
  touch.renderOrder = 2;
  stemGroup.add(touch);
  stemGroup.position.set(0.05, -0.36, 0.1);
  stemGroup.rotation.set(0.12, 0, -0.06);

  // Feed-forward mic on top of the head.
  const micMat = new THREE.MeshStandardMaterial({ color: 0x020202, roughness: 1, emissive: new THREE.Color(0) });
  const mic = reg(new THREE.Mesh(new RoundedBoxGeometry(0.05, 0.016, 0.03, 2, 0.007), micMat), "mics");
  mic.position.set(0.16, 0.21, 0.0);
  mic.rotation.z = -0.8;
  const mic2 = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.01, 14).rotateZ(Math.PI / 2), micMat), "mics");
  mic2.position.set(0.255, 0.02, 0.12);

  g.add(head, tipGroup, driverGroup, stemGroup, mic, mic2);
  // Outer face toward the viewer's side: mirror the left bud.
  g.scale.x = dir;
  return { group: g, head, tipGroup, driverGroup, stemGroup, touch, micMat };
}

export function createEarbuds() {
  const M = materials();
  const partMats = {};
  const root = new THREE.Group();
  root.name = "earbuds";
  const reg = (mesh, part) => {
    mesh.userData.part = part;
    mesh.castShadow = true;
    (partMats[part] ||= new Set()).add(mesh.material);
    return mesh;
  };

  /* ---------------- case ---------------- */
  const W = 1.32, D = 0.66, HB = 0.42, HL = 0.18;
  const caseGroup = new THREE.Group();
  caseGroup.position.y = -0.98;
  const base = reg(new THREE.Mesh(new RoundedBoxGeometry(W, HB, D, 8, 0.2), M.case.clone()), "case");
  base.position.y = HB / 2;
  caseGroup.add(base);
  // Inner tray with two bud cavities (seen when the lid is open).
  const tray = new THREE.Mesh(new RoundedBoxGeometry(W - 0.12, 0.02, D - 0.12, 4, 0.008), M.inner);
  tray.position.y = HB + 0.001;
  caseGroup.add(tray);
  for (const x of [-0.3, 0.3]) {
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.15, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: CAVITY }));
    hole.scale.set(1, 1, 1.3);
    hole.position.set(x, HB + 0.013, 0.02);
    caseGroup.add(hole);
  }
  // Lid hinged along the back edge.
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, HB, -D / 2 + 0.02);
  const lid = reg(new THREE.Mesh(new RoundedBoxGeometry(W, HL, D, 8, 0.12), M.case.clone()), "case");
  lid.position.set(0, HL / 2 - 0.0, D / 2 - 0.02);
  const seam = new THREE.Mesh(new RoundedBoxGeometry(W + 0.004, 0.012, D + 0.004, 4, 0.006), M.inner);
  seam.position.y = HB;
  lidPivot.add(lid);
  caseGroup.add(lidPivot, seam);
  // Three battery LEDs on the front.
  const leds = [-0.08, 0, 0.08].map((x) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.014, 14, 10), new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false }));
    m.scale.z = 0.4;
    m.position.set(x, HB * 0.55, D / 2 + 0.002);
    m.userData.part = "case";
    caseGroup.add(m);
    return m;
  });
  root.add(caseGroup);

  /* ---------------- buds ---------------- */
  const sides = {};
  for (const side of ["L", "R"]) {
    const dir = side === "R" ? 1 : -1;
    const sideGroup = new THREE.Group();
    sideGroup.position.set(dir * 0.62, 0.18, 0.05);
    const mount = new THREE.Group();
    const bud = buildBud(side, M, reg);
    mount.add(bud.group);
    // Turn the outer face a little toward the camera.
    mount.rotation.y = -dir * 0.35;
    sideGroup.add(mount);
    root.add(sideGroup);
    sides[side] = { ...bud, sideGroup, mount, group: bud.group };
  }

  root.position.y = 0.1;
  root.scale.setScalar(1.12);

  /* ---------------- behaviour ---------------- */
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

  const api = {
    root,
    sides,
    parts: partMats,
    touchPanel: sides.R.touch,
    touchPanels,
    gestureMode: "tap",
    pickables: [],
    accent: new THREE.Color(0x5aa9ff),
    hover: null,
    baseY: 0.1,
    shieldScale: [0.36, 0.5, 0.44],
    ringScale: 0.62,
    views: {
      home: { az: 0.45, polar: 1.28, r: 6.6 },
      sound: { az: 0.45, polar: 1.28, r: 6.6 },
      controls: { az: 1.25, polar: 1.35, r: 5.2 },
      device: { az: -0.25, polar: 1.12, r: 6.2 },
      explode: { az: 0.6, polar: 1.15, r: 7.6 },
      minR: 3.4, maxR: 12,
    },
    anchors: {
      touch: () => sides.R.touch.localToWorld(V(0, 0.08, 0)),
      mics: () => sides.L.head.localToWorld(V(0.18, 0.22, 0)),
      tips: () => sides.R.tipGroup.localToWorld(V(-0.3, 0, 0)),
      case: () => caseGroup.localToWorld(V(0.45, HB * 0.6, D / 2)),
      driver: () => sides.R.driverGroup.localToWorld(V(0, 0.1, 0)),
    },
    setExplode(on) { explodeTarget = on ? 1 : 0; },
    /** Double-click the case to open or close the lid. */
    toggleSwivel() { lidTarget = lidTarget ? 0 : 1; },
    setExtend() {},
    setLed(mode, color) { ledMode = mode; if (color) ledColor.set(color); },
    setMicGlow(on) { micTarget = on ? 1 : 0; },
    thump(v = 1) { thump = Math.max(thump, v); },
    ripple(uv, time, panel) {
      const p = panel || api.touchPanel;
      p.material.uniforms.uRipple.value.set(uv.x, uv.y, time);
    },
    swipe(dx, dy, time) { api.touchPanel.material.uniforms.uSwipe.value.set(dx, dy, 0, time); },
    get exploded() { return explode; },

    update(dt, t, s) {
      const k = 1 - Math.pow(0.0015, dt);
      explode += (explodeTarget - explode) * k * 0.9;
      const e = easeInOut(explode);
      const lidGoal = Math.max(lidTarget, e);
      lidOpen += (lidGoal - lidOpen) * k * 0.7;
      lidPivot.rotation.x = -1.95 * easeInOut(lidOpen);

      for (const side of ["L", "R"]) {
        const sd = sides[side];
        const dir = side === "R" ? 1 : -1;
        const bob = Math.sin(t * 1.1 + (dir > 0 ? 0 : 1.7)) * 0.03;
        sd.sideGroup.position.set(dir * (0.62 + 0.3 * e), 0.18 + 0.28 * e + bob, 0.05);
        sd.tipGroup.position.x = -0.17 - 0.32 * e;
        sd.driverGroup.visible = e > 0.02;
        sd.driverGroup.position.x = -0.1 - 0.18 * e;
        sd.stemGroup.position.y = -0.36 - 0.12 * e;
        sd.group.scale.set(dir * (1 + thump * 0.02), 1 + thump * 0.02, 1 + thump * 0.02);
      }
      thump *= Math.pow(0.02, dt);

      for (const [part, mats] of Object.entries(partMats)) {
        const target = api.hover === part ? 1 : 0;
        hl[part] = (hl[part] || 0) + (target - (hl[part] || 0)) * k;
        tmpColor.copy(api.accent).multiplyScalar(0.13 * hl[part]);
        for (const m of mats) if (m.emissive) m.emissive.copy(tmpColor);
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
      for (const side of ["L", "R"]) sides[side].micMat.emissive.copy(api.accent).multiplyScalar(mg * 1.6);

      // Case LEDs: one to three lit for the case battery, breathing while charging.
      const caseLevel = s.caseBattery;
      const lit = caseLevel == null ? 3 : caseLevel >= 4 ? 3 : caseLevel >= 2 ? 2 : 1;
      leds.forEach((m, i) => {
        let on = 0;
        if (ledMode === "connected") on = i < lit ? 0.9 : 0;
        else if (ledMode === "pairing") on = Math.sin(t * 12) > 0 ? 1 : 0;
        else if (ledMode === "charging") on = i < lit ? 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2 - i * 0.6)) : 0;
        m.material.color.copy(ledColor).multiplyScalar(on * 3);
      });
    },
  };

  root.traverse((o) => { if (o.isMesh && o.userData.part) api.pickables.push(o); });
  api.pickables.push(...touchPanels.filter((p) => !api.pickables.includes(p)));
  return api;
}

const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
