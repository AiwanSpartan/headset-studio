// True-wireless earbuds + charging case modelled on the soundcore Liberty 4 NC (from product photos): long
// flat-faced glossy stems with a chamfered edge, a small matte head behind the top of the stem with an
// angled silicone tip, a mic slot at the stem's foot; a squircle pebble case with a glossy domed lid hinged
// at the back, a smoky glossy tray with sloped wells and gold pins, and a light bar on the front.
// No logos or trademarks. Signed-distance modelled (see sdf.js); same API as headphones.js.
import * as THREE from "three";
import { grainTexture } from "./textures.js";
import { ovalDisc, touchPanelMaterial } from "./headphones.js";
import { sphere, ellipsoid, capsule, roundBox, roundSlab, smin, smax, sdfGeometry, surfacePoint } from "./sdf.js";

const GRAIN = grainTexture(512, 0.7);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const geoCache = {};
const cached = (key, fn) => geoCache[key] || (geoCache[key] = fn());

/** One material with two finishes blended per vertex by aMix (glossy stem flowing into the matte head). */
function twoTone(base, alt) {
  const m = base.clone();
  const c2 = new THREE.Color(alt.color);
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uColor2 = { value: c2 };
    sh.uniforms.uRough2 = { value: alt.roughness };
    sh.uniforms.uMetal2 = { value: alt.metalness ?? 0 };
    sh.uniforms.uCoat2 = { value: alt.clearcoat ?? 0 };
    sh.vertexShader = "attribute float aMix;\nvarying float vMix;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvMix = aMix;");
    sh.fragmentShader = "uniform vec3 uColor2;\nuniform float uRough2;\nuniform float uMetal2;\nuniform float uCoat2;\nvarying float vMix;\n" + sh.fragmentShader
      .replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, uColor2, vMix);")
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, uRough2, vMix);")
      .replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\nmetalnessFactor = mix(metalnessFactor, uMetal2, vMix);")
      .replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat = mix(material.clearcoat, uCoat2, vMix);\n#endif");
  };
  m.customProgramCacheKey = () => "twoTone-liberty";
  return m;
}

function materials() {
  // The stem: dark gunmetal with a deep gloss (the photos show strong, crisp reflections).
  const stem = new THREE.MeshPhysicalMaterial({ color: 0x2b2d33, metalness: 0.55, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08 });
  return {
    bud: twoTone(stem, { color: 0x141518, roughness: 0.6, metalness: 0, clearcoat: 0.1 }),
    silicone: new THREE.MeshPhysicalMaterial({ side: THREE.DoubleSide, color: 0x1d1e22, roughness: 0.48, sheen: 0.5, sheenColor: new THREE.Color(0x6b7080), sheenRoughness: 0.5 }),
    nozzleMesh: new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.9 }),
    case: new THREE.MeshPhysicalMaterial({
      color: 0x16171a, roughness: 0.42, clearcoat: 0.45, clearcoatRoughness: 0.3,
      bumpMap: GRAIN, bumpScale: 0.05, sheen: 0.08, sheenColor: new THREE.Color(0x50545c), sheenRoughness: 0.8,
    }),
    // The tray is smoked, glossy plastic.
    inner: new THREE.MeshPhysicalMaterial({ color: 0x08090b, roughness: 0.38, clearcoat: 0.5, clearcoatRoughness: 0.2, envMapIntensity: 0.45 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x030304, roughness: 1 }),
    gold: new THREE.MeshPhysicalMaterial({ color: 0xd9a95f, metalness: 1, roughness: 0.25 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x0d0e10, roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.85 }),
    driver: new THREE.MeshPhysicalMaterial({ color: 0x9aa0ab, roughness: 0.35, metalness: 0.6, clearcoat: 0.6, iridescence: 0.3 }),
    magnet: new THREE.MeshStandardMaterial({ color: 0x55585f, roughness: 0.3, metalness: 1 }),
  };
}

/* ------------------------------------------------------------------ bud */

// Local frame of the right bud: +X = outer face, -X = towards the ear, +Y up, +Z forward.
const STEM = { top: 0.1, bottom: -0.5, wTop: 0.074, wBot: 0.064, t: 0.052, rr: 0.03 };
const HEAD = { c: V3(-0.105, 0.035, -0.01), r: 0.138 };
const NOZ = { a: V3(-0.15, 0.01, 0.01), b: V3(-0.215, -0.02, 0.05), r: 0.056 };

function budShape() {
  // Stem: a stadium outline in YZ (rounded top and foot, slightly wider at the top) extruded through X,
  // its edges rounded so the flat outer face meets the sides in a soft chamfer.
  const stem = (x, y, z) => {
    const h = Math.max(STEM.bottom, Math.min(STEM.top, y));
    const k = (h - STEM.bottom) / (STEM.top - STEM.bottom);
    const w = STEM.wBot + (STEM.wTop - STEM.wBot) * k;
    const d2 = Math.hypot(y - h, z) - w;
    const wx = d2 + STEM.rr, wy = Math.abs(x) - STEM.t + STEM.rr;
    return Math.min(Math.max(wx, wy), 0) + Math.hypot(Math.max(wx, 0), Math.max(wy, 0)) - STEM.rr;
  };
  // Exact distances (sphere, capsule) blend cleanly; an approximate ellipsoid leaves lumps at the join.
  const head = sphere(HEAD.c.x, HEAD.c.y, HEAD.c.z, HEAD.r);
  const noz = capsule(NOZ.a.x, NOZ.a.y, NOZ.a.z, NOZ.b.x, NOZ.b.y, NOZ.b.z, NOZ.r);
  // Mic slot on the outer face at the foot; pinhole on top of the stem.
  const footMic = roundBox(STEM.t, STEM.bottom + 0.075, 0, 0.012, 0.018, 0.008, 0.007);
  const f = (x, y, z) => {
    let d = smin(stem(x, y, z), head(x, y, z), 0.07);
    d = smin(d, noz(x, y, z), 0.05);
    d = smax(d, -footMic(x, y, z), 0.003);
    return d;
  };
  // 0 on the glossy stem, 1 on the matte head behind it.
  const mix = (x) => sstep(-0.045, -0.075, x);
  return { f, mix };
}

function earTip(M, reg) {
  const g = new THREE.Group();
  const prof = [new THREE.Vector2(0.03, 0)]; // closed back where it meets the nozzle
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    // A dome: widest by the bud, closing to a narrow mouth at the ear.
    prof.push(new THREE.Vector2(0.044 + 0.062 * Math.sin(Math.min(1, (1 - t) / 0.75) * Math.PI * 0.5) * (0.8 + 0.2 * Math.min(1, t * 5)), t * 0.12));
  }
  const tip = reg(new THREE.Mesh(new THREE.LatheGeometry(prof, 48).rotateZ(Math.PI / 2), M.silicone), "tips");
  tip.scale.set(1, 1, 1.12); // slightly oval, like the real tips
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(0.036, 28).rotateY(-Math.PI / 2), M.nozzleMesh);
  mesh.position.x = -0.118;
  g.add(tip, mesh);
  return g;
}

function buildBud(side, M, reg) {
  const S = budShape();
  const geo = cached("liberty-bud", () => sdfGeometry(S.f, [-0.33, -0.6, -0.2], [0.09, 0.22, 0.2], 0.0056, {
    mix: (x) => S.mix(x),
  }));
  const g = new THREE.Group();
  const head = reg(new THREE.Mesh(geo, M.bud), "mics");

  // Ear tip on the end of the nozzle, pointing along it.
  const tipGroup = new THREE.Group();
  tipGroup.add(earTip(M, reg));
  const d = new THREE.Vector3().subVectors(NOZ.b, NOZ.a).normalize();
  tipGroup.position.copy(NOZ.b).addScaledVector(d, 0.01);
  tipGroup.quaternion.setFromUnitVectors(V3(-1, 0, 0), d);
  const tipBase = tipGroup.position.x;

  // Driver, inside the head until the exploded view.
  const driverGroup = new THREE.Group();
  const cone = [];
  for (let i = 0; i <= 16; i++) cone.push(new THREE.Vector2(0.012 + (i / 16) * 0.1, -0.018 * Math.pow(1 - i / 16, 1.5)));
  driverGroup.add(reg(new THREE.Mesh(new THREE.LatheGeometry(cone, 48).rotateZ(Math.PI / 2), M.driver), "driver"));
  const mag = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.035, 32).rotateZ(Math.PI / 2), M.magnet), "driver");
  mag.position.x = 0.03;
  driverGroup.add(mag);
  driverGroup.position.set(-0.12, 0.03, 0);
  driverGroup.visible = false;
  const drvBase = driverGroup.position.x;

  // Touch area: the upper part of the stem's flat outer face.
  const touch = new THREE.Mesh(ovalDisc(0.052, 0.17, 4, () => 0, { rings: 10, seg: 64 }), touchPanelMaterial([7, 26]));
  touch.rotation.y = Math.PI / 2;
  touch.position.set(STEM.t + 0.0015, -0.06, 0);
  touch.userData.part = "touch";
  touch.userData.side = side === "R" ? 1 : 0;
  touch.renderOrder = 2;

  // The mic slots read as dark openings; they glow when the mics are highlighted.
  const micMat = new THREE.MeshStandardMaterial({ color: 0x020202, roughness: 1, emissive: new THREE.Color(0) });
  const foot = reg(new THREE.Mesh(new THREE.CapsuleGeometry(0.006, 0.02, 4, 10), micMat), "mics");
  foot.position.set(STEM.t - 0.004, STEM.bottom + 0.075, 0);
  const top = reg(new THREE.Mesh(new THREE.CapsuleGeometry(0.004, 0.024, 4, 10).rotateX(Math.PI / 2), micMat), "mics");
  top.position.set(0, STEM.top + STEM.wTop - 0.006, 0);

  g.add(head, tipGroup, driverGroup, touch, foot, top);
  // Lean like the real bud in the ear: stem slightly forward, head tipped in.
  g.rotation.set(0.1, 0, -0.08);
  g.position.y = 0.16;
  return { group: g, head, tipGroup, driverGroup, touch, micMat, tipBase, drvBase };
}

/* ------------------------------------------------------------------ case */

const CASE = { hw: 0.6, hd: 0.47, r: 0.36, H: 0.9, LH: 0.34, rr: 0.24 };
const STEP_CASE = 0.0105;

function caseShapes() {
  const { hw, hd, r, H, LH, rr } = CASE;
  const HB = H - LH, T = 0.03, g = 0.005;
  // A pebble: the outline swells a little toward the bottom, and the lid's top domes gently.
  const slab = roundSlab(hw, hd, r, 0, H, rr);
  const outer = (x, y, z) => {
    const s = 1 + 0.045 * Math.max(0, Math.min(1, (HB - y) / HB)) - 0.02 * Math.max(0, (y - HB) / LH);
    const dome = 0.04 * Math.max(0, Math.min(1, (y - HB) / LH)) * Math.max(0, 1 - (x / hw) ** 2 - (z / hd) ** 2 * 0.5);
    return slab(x / s, y, z / s) * s - dome;
  };
  const cavity = roundSlab(hw - T, hd - T, r - T, HB - 0.2, H - T - 0.01, Math.max(0.03, rr - T));
  const deck = roundSlab(hw - T, hd - T, r - T, HB - 0.035, HB + 0.2, 0.012);
  // Sloped wells: the head sits at the back, the stem runs down toward the front.
  const wells = [-0.26, 0.26].map((wx) => {
    const head = ellipsoid(wx, HB - 0.08, -0.17, 0.16, 0.14, 0.17);
    const stem = capsule(wx, HB - 0.12, -0.08, wx, HB - 0.2, 0.24, 0.085);
    return (x, y, z) => smin(head(x, y, z), stem(x, y, z), 0.05);
  });
  // Light-bar window and USB-C port on the front.
  const bar = roundBox(0, HB - 0.085, hd + 0.02, 0.12, 0.024, 0.06, 0.022);
  const usb = roundBox(0, 0.1, hd + 0.04, 0.05, 0.016, 0.06, 0.014);
  const base = (x, y, z) => {
    let d = smax(outer(x, y, z), y - (HB - g), 0.008);
    d = smax(d, -deck(x, y, z), 0.01);
    d = smax(d, -Math.min(wells[0](x, y, z), wells[1](x, y, z)), 0.025);
    d = smax(d, -bar(x, y, z), 0.004);
    d = smax(d, -usb(x, y, z), 0.003);
    return d;
  };
  const lid = (x, y, z) => smax(smax(outer(x, y, z), HB + g - y, 0.008), -cavity(x, y, z), 0.012);
  return { HB, outer, base, lid };
}

function buildCase(M, reg) {
  const S = caseShapes();
  const { hw, hd, H } = CASE;
  const HB = S.HB;
  const classify = (x, y, z) => (S.outer(x, y, z) < -0.012 ? 1 : 0);
  const pad = 0.06;
  const baseGeo = cached("liberty-case", () => sdfGeometry(S.base, [-hw - pad, -pad, -hd - pad], [hw + pad, HB + 0.02, hd + pad], STEP_CASE, { classify }));
  const lidGeo = cached("liberty-lid", () => sdfGeometry(S.lid, [-hw - pad, HB - 0.02, -hd - pad], [hw + pad, H + 0.08, hd + pad], STEP_CASE, { classify }).translate(0, -HB, hd));
  const caseGroup = new THREE.Group();
  caseGroup.position.y = -1.02;
  caseGroup.add(reg(new THREE.Mesh(baseGeo, [M.case, M.inner]), "case"));
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, HB, -hd);
  lidPivot.add(reg(new THREE.Mesh(lidGeo, [M.case, M.inner]), "case"));
  lidPivot.rotation.x = -1.9; // starts open, as the live model does
  caseGroup.add(lidPivot);

  // Gold charging pins at the front end of each well.
  for (const wx of [-0.26, 0.26]) for (const dx of [-0.022, 0.022]) {
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.012, 14), M.gold);
    pin.position.set(wx + dx, HB - 0.2 - 0.085 + 0.012, 0.2);
    caseGroup.add(pin);
  }

  // Light bar: a glass window in a recess on the front, three segments behind it showing the case battery.
  const barZ = surfacePoint(S.base, V3(0, HB - 0.085, 0), V3(0, 0, 1), 1).z;
  const glass = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.2, 6, 16).rotateZ(Math.PI / 2), M.glass);
  glass.scale.z = 0.4;
  glass.position.set(0, HB - 0.085, barZ + 0.004);
  glass.userData.part = "case";
  caseGroup.add(glass);
  const leds = [-0.07, 0, 0.07].map((x) => {
    const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.008, 0.052, 4, 10).rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false }));
    m.scale.z = 0.4;
    m.position.set(x, HB - 0.085, barZ + 0.001);
    m.userData.part = "case";
    caseGroup.add(m);
    return m;
  });
  // USB-C opening.
  const usbZ = surfacePoint(S.base, V3(0, 0.1, 0), V3(0, 0, 1), 1).z;
  const port = new THREE.Mesh(new THREE.CapsuleGeometry(0.011, 0.07, 4, 12).rotateZ(Math.PI / 2), M.dark);
  port.scale.z = 0.3;
  port.position.set(0, 0.1, usbZ - 0.004);
  caseGroup.add(port);
  return { caseGroup, lidPivot, leds, HB };
}

/* ------------------------------------------------------------------ assembly + behaviour */

export function createEarbuds() {
  const M = materials();
  const partMats = {};
  const root = new THREE.Group();
  root.name = "earbuds";
  const reg = (mesh, part) => {
    mesh.userData.part = part;
    mesh.castShadow = true;
    // Per-mesh copies so hover highlights stay on their part.
    const copy = (m) => { const c = m.clone(); if (m.onBeforeCompile !== THREE.Material.prototype.onBeforeCompile) { c.onBeforeCompile = m.onBeforeCompile; c.customProgramCacheKey = m.customProgramCacheKey; } return c; };
    mesh.material = Array.isArray(mesh.material) ? mesh.material.map(copy) : copy(mesh.material);
    for (const m of [mesh.material].flat()) (partMats[part] ||= new Set()).add(m);
    return mesh;
  };

  const { caseGroup, lidPivot, leds, HB } = buildCase(M, reg);
  root.add(caseGroup);

  const sides = {};
  for (const side of ["L", "R"]) {
    const dir = side === "R" ? 1 : -1;
    const sideGroup = new THREE.Group();
    sideGroup.position.set(dir * 0.6, 0.12, 0.05);
    const mount = new THREE.Group();
    const bud = buildBud(side, M, reg);
    bud.group.scale.x = dir; // mirror the left bud
    mount.add(bud.group);
    mount.rotation.y = -dir * 0.4; // outer faces turned a little toward the camera
    sideGroup.add(mount);
    root.add(sideGroup);
    sides[side] = { ...bud, sideGroup, mount };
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
      touch: () => sides.R.touch.localToWorld(V3(0, 0.06, 0)),
      mics: () => sides.L.head.localToWorld(V3(STEM.t, STEM.bottom + 0.075, 0)),
      tips: () => sides.R.tipGroup.localToWorld(V3(-0.13, 0, 0)),
      case: () => caseGroup.localToWorld(V3(0.42, HB * 0.6, CASE.hd)),
      driver: () => sides.R.driverGroup.localToWorld(V3(0, 0.09, 0)),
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
        sd.sideGroup.position.set(dir * (0.6 + 0.3 * e), 0.12 + 0.3 * e + bob, 0.05);
        sd.tipGroup.position.x = sd.tipBase - 0.28 * e;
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
      for (const m of micMats) m.emissive.copy(api.accent).multiplyScalar(mg * 1.6 + 0.13 * (hl.mics || 0));

      // Light bar: one to three segments for the case battery, breathing while charging.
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
