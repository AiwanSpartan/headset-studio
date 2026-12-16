// The over-ear headset from a glTF model (assets/models/sony-wh-1000xm5, "Sony wh 1000xm5" by
// Angelica_Andreasson, CC Attribution). It is recoloured (the source is white) and wired into the same
// API as the procedural headphones.js, so picking, gestures, hotspots, effects and explode all work.
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { computeBoundsTree, disposeBoundsTree, acceleratedRaycast } from "three-mesh-bvh";
import { ovalDisc, touchPanelMaterial } from "./headphones.js";

THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;
THREE.BufferGeometry.prototype.disposeBoundsTree = disposeBoundsTree;

export const MODEL_FILE = "models/sony-wh-1000xm5/source/Angelica_Andreasson_Hörlurar_White1.glb";
export const MODEL_CREDIT = {
  title: "Sony wh 1000xm5",
  author: "Angelica_Andreasson",
  url: "https://sketchfab.com/3d-models/sony-wh-1000xm5-6012e71450874d7594968a607d9fffce",
  license: "CC Attribution 4.0",
};

// "Sony WH-1000XM4 - Black and brown" by La_Grekula (CC BY 4.0), converted with scripts/blender/build_xm4.py.
export const XM4_FILE = "models/sony-wh-1000xm4-black-and-brown/source/xm4.glb";
export const XM4_CREDIT = {
  title: "Sony WH-1000XM4 - Black and brown",
  author: "La_Grekula",
  url: "https://sketchfab.com/3d-models/sony-wh-1000xm4-black-and-brown-18e9aa472d884f95897a3e70ee38026b",
  license: "CC Attribution 4.0",
};
/** The XM4 is all black, like the XM5 and XM6: the source model's brown leather is darkened, keeping its grain. */
export const XM4_FINISHES = { black: { label: "Black", leather: 0x161618 } };

/** Colours per finish. null = keep the model's own texture colour. */
export const FINISHES = {
  black: {
    label: "Black",
    shell: 0x1c1c1f, leather: 0x161618, gloss: 0x18181b, holes: 0x0b0b0c, mesh: 0x101012, net: 0x0d0d0f,
    metal: 0x3b3c40, mark: 0x5d6066, logo: 0x8a8d93, accent: null,
  },
  silver: {
    label: "Platinum Silver",
    shell: null, leather: null, gloss: null, holes: null, mesh: null, net: null, metal: null, mark: null, logo: 0x9a9ca2, accent: null,
  },
  blue: {
    label: "Midnight Blue",
    shell: 0x1d2433, leather: 0x191f2c, gloss: 0x1a2130, holes: 0x0b0e14, mesh: 0x121722, net: 0x0f131b,
    metal: 0x3d4454, mark: 0x6b7488, logo: 0x9aa4ba, accent: null,
  },
};

/** What each material is, from its name and its texture's name. */
function roleOf(mat) {
  const n = (mat.name || "").toLowerCase();
  const t = (mat.map && mat.map.name ? mat.map.name : "").toLowerCase();
  if (/sony/.test(t)) return "logo";
  if (/^right/.test(t)) return "accent";
  if (/left|power|bluetooth|nc-amb/.test(t)) return "mark";
  if (n.includes("leather")) return "leather";
  if (n.includes("gloss")) return "gloss";
  if (n.includes("gold")) return "holes";
  if (n.includes("white mesh")) return "mesh";
  if (n === "material") return "net";
  if (n.includes("metal")) return "metal";
  if (n.includes("lamp")) return "led";
  if (n.includes("black")) return null;
  if (n.includes("plastic")) return "shell";
  return null;
}

/** Average colour of a texture (linear), so a tint can land on an exact target colour. */
function textureAverage(tex) {
  const img = tex && tex.image;
  if (!img || !img.width) return new THREE.Color(1, 1, 1);
  const c = document.createElement("canvas");
  c.width = c.height = 16;
  const x = c.getContext("2d", { willReadFrequently: true });
  x.drawImage(img, 0, 0, 16, 16);
  const d = x.getImageData(0, 0, 16, 16).data;
  let r = 0, g = 0, b = 0, n = 0;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 40) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
  if (!n) return new THREE.Color(1, 1, 1);
  return new THREE.Color().setRGB(r / n / 255, g / n / 255, b / n / 255, THREE.SRGBColorSpace);
}

// Top-level node names (lower case, letters and digits only) -> what they are.
const classify = (name) => {
  const n = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (/^(headband|hinges|slider)/.test(n)) return "headband";
  if (/^earpuff/.test(n)) return "pad";
  if (/^innercup/.test(n)) return "inner";
  if (/^outercup/.test(n)) return "outer";
  if (/^(hole|mesh)/.test(n)) return "mics";
  if (/^(button|jack)/.test(n)) return "controls";
  if (/^lamp/.test(n)) return "led";
  return "other";
};

// One Draco decoder (its workers and wasm) serves every compressed model on the page.
let draco = null;
const dracoLoader = (path) => draco || (draco = new DRACOLoader().setDecoderPath(path));

// Hit-testing trees for the pickable parts are built a little at a time while the page is idle: until a mesh's
// tree exists, picking it falls back to plain (slower) ray tests, which is fine for a moment.
const bvhQueue = [];
let bvhBusy = false;
function buildBvhLater(geometry) {
  bvhQueue.push(geometry);
  if (bvhBusy) return;
  bvhBusy = true;
  const idle = typeof requestIdleCallback === "function" ? (fn) => requestIdleCallback(fn, { timeout: 2000 }) : (fn) => setTimeout(fn, 30);
  const step = () => {
    const g = bvhQueue.shift();
    if (g && !g.boundsTree) g.computeBoundsTree();
    if (bvhQueue.length) idle(step); else bvhBusy = false;
  };
  idle(step);
}

export async function createGlbHeadphones(buffer, { finish = "black", credit = MODEL_CREDIT, finishes = FINISHES, dracoPath = null } = {}) {
  const loader = new GLTFLoader();
  // Compressed web copies of the models (the website) need the Draco decoder.
  if (dracoPath) loader.setDRACOLoader(dracoLoader(dracoPath));
  const gltf = await loader.parseAsync(buffer, "");
  const src = gltf.scene;
  src.updateMatrixWorld(true);

  const tops = [...src.children];
  const boxOf = (objs) => { const b = new THREE.Box3(); for (const o of objs) b.expandByObject(o); return b; };
  const centerOf = (objs) => boxOf(objs).getCenter(new THREE.Vector3());
  const byKind = (k) => tops.filter((o) => classify(o.name) === k);

  /* ---- orientation: left-right along X, headband up along Y ---- */
  // Parts named *_L / *_R (our own conversions) say which side they are; otherwise the file order does.
  const sideTag = (o) => (/_l$/i.test(o.name) ? -1 : /_r$/i.test(o.name) ? 1 : 0);
  const inners = byKind("inner").sort((a, b) => sideTag(a) - sideTag(b));
  const named = inners.length === 2 && sideTag(inners[0]) === -1 && sideTag(inners[1]) === 1;
  const sideA = inners[0] ? centerOf([inners[0]]) : new THREE.Vector3(-1, 0, 0);
  const sideB = inners[1] ? centerOf([inners[1]]) : new THREE.Vector3(1, 0, 0);
  const mid = sideA.clone().add(sideB).multiplyScalar(0.5);
  const xAxis = sideB.clone().sub(sideA).normalize();
  // The left cup carries the buttons; put it at -X like the built-in model.
  const ctrl = byKind("controls");
  if (!named && ctrl.length && centerOf(ctrl).sub(mid).dot(xAxis) > 0) xAxis.negate();
  const up = centerOf(byKind("headband")).sub(mid);
  const yAxis = up.sub(xAxis.clone().multiplyScalar(up.dot(xAxis))).normalize();
  const zAxis = new THREE.Vector3().crossVectors(xAxis, yAxis);
  const basis = new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis).invert();

  const orient = new THREE.Group();
  orient.add(src);
  orient.quaternion.setFromRotationMatrix(basis);
  orient.updateMatrixWorld(true);

  // Anything well below the cups (a display stand, if the file has one) is hidden.
  const core = [...byKind("outer"), ...byKind("pad"), ...byKind("headband"), ...byKind("inner")];
  let coreBox = boxOf(core);
  for (const o of tops) {
    if (classify(o.name) !== "other") continue;
    const c = centerOf([o]);
    if (c.y < coreBox.min.y - 0.05 * (coreBox.max.y - coreBox.min.y)) o.visible = false;
  }

  // Scale and centre: about the size of the built-in model, bottom just above the floor shadow.
  coreBox = boxOf(core);
  const size = coreBox.getSize(new THREE.Vector3());
  const scale = 2.3 / size.y;
  orient.scale.setScalar(scale);
  orient.updateMatrixWorld(true);
  coreBox = boxOf(core);
  const cc = coreBox.getCenter(new THREE.Vector3());
  orient.position.set(-cc.x, -1.08 - coreBox.min.y, -cc.z);
  orient.updateMatrixWorld(true);

  /* ---- regroup into movable parts (attach keeps world transforms) ---- */
  const root = new THREE.Group();
  root.name = "xm-glb";
  root.add(orient);
  root.updateMatrixWorld(true);
  const headband = new THREE.Group();
  root.add(headband);
  const sides = {};
  for (const side of ["L", "R"]) {
    const dir = side === "R" ? 1 : -1;
    const own = tops.filter((o) => o.visible && classify(o.name) !== "headband" && Math.sign(centerOf([o]).x || dir) === dir);
    const outer = own.filter((o) => classify(o.name) === "outer");
    const center = centerOf(outer.length ? outer : own);
    const sideGroup = new THREE.Group();
    const pivot = new THREE.Group();
    pivot.position.copy(center);
    sideGroup.add(pivot);
    root.add(sideGroup);
    root.updateMatrixWorld(true);
    const layers = { cup: new THREE.Group(), inner: new THREE.Group(), pad: new THREE.Group() };
    for (const g of Object.values(layers)) pivot.add(g);
    root.updateMatrixWorld(true);
    for (const o of own) {
      const k = classify(o.name);
      (k === "pad" ? layers.pad : k === "inner" ? layers.inner : layers.cup).attach(o);
    }
    sides[side] = { dir, sideGroup, pivot, layers, group: pivot, mount: pivot, outer, own };
  }
  for (const o of tops) if (classify(o.name) === "headband" || (o.parent === src && o.visible)) headband.attach(o);
  root.updateMatrixWorld(true);

  /* ---- noise-field frame per cup: principal axes of the cup + pad, so the field hugs the tilted cup ---- */
  let ringScale = 1;
  for (const side of ["L", "R"]) {
    const sd = sides[side];
    const pts = [];
    const v = new THREE.Vector3();
    for (const o of sd.own) {
      if (!["outer", "pad", "inner"].includes(classify(o.name))) continue;
      o.traverse((m) => {
        if (!m.isMesh) return;
        const pos = m.geometry.attributes.position;
        const step = Math.max(1, Math.floor(pos.count / 4000));
        for (let i = 0; i < pos.count; i += step) pts.push(v.fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld).clone());
      });
    }
    if (pts.length < 10) continue;
    const { center, axes, half } = principalFrame(pts);
    // Field axes: x = through the cup (thinnest), y = the cup's long axis, z = the remaining width.
    const anchor = new THREE.Object3D();
    anchor.position.copy(center);
    anchor.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(axes[0], axes[1], axes[2]));
    root.add(anchor);
    root.updateMatrixWorld(true);
    sd.pivot.attach(anchor);
    sd.shieldAnchor = anchor;
    sd.shieldSize = [half[0] * 1.35 + 0.06, half[1] * 1.12 + 0.04, half[2] * 1.12 + 0.04];
    ringScale = half[1] / 0.45;
  }

  /* ---- materials: one clone per part (for hover glow), recoloured per finish ---- */
  const partMats = {};
  const allMats = [];
  const ledMats = [];
  const micMats = [];
  const pickables = [];
  // The right cup's shell is ray-tested right away (to fit the touch panel to it); the rest can wait.
  const eager = new Set();
  for (const o of sides.R.outer.length ? sides.R.outer : sides.R.own) o.traverse((m) => m.isMesh && eager.add(m));
  const matCache = new Map();
  const partOf = (o, side) => {
    const k = classify(o.name);
    if (k === "headband") return "headband";
    if (k === "pad") return "cushion";
    if (k === "inner") return "driver";
    if (k === "mics") return "mics";
    if (k === "controls" || k === "led") return "controls";
    if (k === "outer") return side === "R" ? "touch" : "controls";
    return null;
  };
  const register = (top, side) => {
    const part = partOf(top, side);
    top.traverse((m) => {
      if (!m.isMesh) return;
      m.castShadow = true;
      const key = m.material.uuid + "|" + part;
      let mat = matCache.get(key);
      if (!mat) {
        mat = m.material.clone();
        mat.userData.role = roleOf(m.material);
        mat.userData.base = mat.color.clone();
        mat.userData.avg = mat.map ? textureAverage(mat.map) : new THREE.Color(1, 1, 1);
        mat.userData.roughness = mat.roughness;
        matCache.set(key, mat);
        allMats.push(mat);
        if (mat.userData.role === "led") ledMats.push(mat);
        else if (part) (partMats[part] ||= new Set()).add(mat);
        if (part === "mics") micMats.push(mat);
      }
      m.material = mat;
      m.userData.part = part;
      if (eager.has(m)) m.geometry.computeBoundsTree(); else buildBvhLater(m.geometry);
      m.raycast = acceleratedRaycast;
      if (part) pickables.push(m);
    });
  };
  for (const side of ["L", "R"]) for (const o of sides[side].own) register(o, side);
  for (const o of headband.children) register(o, null);

  function setFinish(name) {
    const fallback = Object.keys(finishes)[0];
    const f = finishes[name] || finishes[fallback];
    for (const m of allMats) {
      const role = m.userData.role;
      const target = role ? f[role] : null;
      if (target == null) { m.color.copy(m.userData.base); m.roughness = m.userData.roughness; continue; }
      // Multiply the texture down to the target colour so its grain and stitching survive.
      const want = new THREE.Color(target);
      const avg = m.userData.avg;
      m.color.setRGB(want.r / Math.max(avg.r, 0.02), want.g / Math.max(avg.g, 0.02), want.b / Math.max(avg.b, 0.02));
      if (role === "shell" || role === "leather") m.roughness = Math.min(1, (m.userData.roughness ?? 0.6) + 0.08);
    }
    api.finish = finishes[name] ? name : fallback;
  }

  /* ---- touch panel overlay on the right cup, fitted to its curved surface ---- */
  let touch = null, touchLocal = new THREE.Vector3();
  {
    const R = sides.R;
    const shell = R.outer.length ? R.outer : R.own;
    const box = boxOf(shell);
    const a = (box.max.z - box.min.z) * 0.3, b = (box.max.y - box.min.y) * 0.3;
    const cy = (box.max.y + box.min.y) / 2, cz = (box.max.z + box.min.z) / 2;
    const geo = ovalDisc(a, b, 2.2, () => 0, { rings: 8, seg: 48 });
    const pos = geo.attributes.position;
    const ray = new THREE.Raycaster();
    const shellMeshes = [];
    for (const o of shell) o.traverse((m) => m.isMesh && shellMeshes.push(m));
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i), py = pos.getY(i);
      const y = cy + py, z = cz - px;
      ray.set(new THREE.Vector3(box.max.x + 1, y, z), new THREE.Vector3(-1, 0, 0));
      const hit = ray.intersectObjects(shellMeshes, false)[0];
      pos.setXYZ(i, (hit ? hit.point.x : box.max.x) + 0.006, y, z);
    }
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    touch = new THREE.Mesh(geo, touchPanelMaterial([20, 26]));
    touch.userData.part = "touch";
    touch.userData.side = 1;
    touch.renderOrder = 2;
    R.layers.cup.attach(touch);
    touchLocal = R.layers.cup.worldToLocal(new THREE.Vector3(box.max.x + 0.02, cy + b * 0.4, cz));
    pickables.push(touch);
  }

  /* ---- hotspot anchors: points on the parts, kept in the parts' own frames ---- */
  const anchorOn = (obj, worldPoint) => { const local = obj.worldToLocal(worldPoint.clone()); return () => obj.localToWorld(local.clone()); };
  const sideBox = (side, kind) => { const o = sides[side].own.filter((x) => classify(x.name) === kind); return o.length ? boxOf(o) : null; };
  const anchors = {};
  {
    anchors.touch = () => sides.R.layers.cup.localToWorld(touchLocal.clone());
    const cb = sideBox("L", "controls") || sideBox("L", "outer");
    if (cb) anchors.controls = anchorOn(sides.L.layers.cup, cb.getCenter(new THREE.Vector3()));
    const mb = sideBox("R", "mics") || sideBox("L", "mics");
    if (mb) anchors.mics = anchorOn((sideBox("R", "mics") ? sides.R : sides.L).layers.cup, mb.getCenter(new THREE.Vector3()));
    const pb = sideBox("L", "pad");
    if (pb) anchors.cushion = anchorOn(sides.L.layers.pad, new THREE.Vector3(pb.max.x, pb.min.y + 0.12 * (pb.max.y - pb.min.y), (pb.min.z + pb.max.z) / 2));
    const hb = boxOf(headband.children);
    anchors.headband = anchorOn(headband, new THREE.Vector3(0, hb.max.y, (hb.min.z + hb.max.z) / 2));
    const ib = sideBox("R", "inner");
    if (ib) anchors.driver = anchorOn(sides.R.layers.inner, ib.getCenter(new THREE.Vector3()));
  }

  /* ---- behaviour ---- */
  const tmpColor = new THREE.Color();
  const hl = {};
  let explode = 0, explodeTarget = 0, swivel = 0, swivelTarget = 0, thump = 0, micGlow = 0, micTarget = 0;
  let ledMode = "off";
  const ledColor = new THREE.Color(0x3a8cff);

  const api = {
    root,
    sides,
    parts: partMats,
    touchPanel: touch,
    touchPanels: [touch],
    gestureMode: "swipe",
    pickables,
    accent: new THREE.Color(0x5aa9ff),
    hover: null,
    baseY: 0.05,
    ringScale,
    anchors,
    credit,
    finishes: Object.keys(finishes),
    finish: "black",
    setFinish,
    setExplode(on) { explodeTarget = on ? 1 : 0; },
    toggleSwivel() { swivelTarget = swivelTarget ? 0 : 1; },
    setExtend() {},
    setLed(mode, color) { ledMode = mode; if (color) ledColor.set(color); },
    setMicGlow(on) { micTarget = on ? 1 : 0; },
    thump(v = 1) { thump = Math.max(thump, v); },
    ripple(uv, time) { touch.material.uniforms.uRipple.value.set(uv.x, uv.y, time); },
    swipe(dx, dy, time) { touch.material.uniforms.uSwipe.value.set(dx, dy, 0, time); },
    get exploded() { return explode; },

    update(dt, t, s) {
      const k = 1 - Math.pow(0.0015, dt);
      explode += (explodeTarget - explode) * k * 0.9;
      swivel += (swivelTarget - swivel) * k * 0.8;
      const e = easeInOut(explode);

      headband.position.y = 0.3 * e;
      for (const side of ["L", "R"]) {
        const sd = sides[side];
        const dir = sd.dir;
        sd.sideGroup.position.x = dir * 0.22 * e;
        sd.sideGroup.position.y = -0.06 * e;
        // Exploded: the outer cup moves out furthest, the baffle less, the pad stays near the head.
        sd.layers.cup.position.x = dir * 0.42 * e;
        sd.layers.inner.position.x = dir * 0.2 * e;
        sd.layers.pad.position.x = -dir * 0.06 * e;
        sd.pivot.rotation.y = -dir * swivel * Math.PI / 2;
        sd.pivot.scale.setScalar(1 + thump * 0.012);
      }
      thump *= Math.pow(0.02, dt);

      for (const [part, mats] of Object.entries(partMats)) {
        const target = api.hover === part ? 1 : 0;
        hl[part] = (hl[part] || 0) + (target - (hl[part] || 0)) * k;
        tmpColor.copy(api.accent).multiplyScalar(0.11 * hl[part]);
        for (const m of mats) if (m.emissive) m.emissive.copy(tmpColor);
      }

      micGlow += (micTarget - micGlow) * k;
      if (micGlow > 0.001) {
        const mg = micGlow * (0.55 + 0.45 * Math.sin(t * 5));
        for (const m of micMats) if (m.emissive) m.emissive.add(tmpColor.copy(api.accent).multiplyScalar(mg * 0.9));
      }

      const u = touch.material.uniforms;
      u.uTime.value = t;
      u.uColor.value.copy(api.accent);
      u.uHoverAmt.value += ((api.hover === "touch" ? 1 : 0) - u.uHoverAmt.value) * k;
      u.uEnabled.value += ((s.touchPanel ? 1 : 0.15) - u.uEnabled.value) * k;

      let on = 0;
      if (ledMode === "connected") { const c = t % 4; on = (c < 0.12 || (c > 0.3 && c < 0.42)) ? 1 : 0; }
      else if (ledMode === "pairing") on = Math.sin(t * 14) > 0 ? 1 : 0;
      else if (ledMode === "charging") on = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2));
      else if (ledMode === "idle") on = 0.25;
      for (const m of ledMats) if (m.emissive) m.emissive.copy(ledColor).multiplyScalar(on * 3);
    },
  };

  setFinish(finish);
  return api;
}

/**
 * Centre, principal axes (sorted thinnest, longest, middle) and half-extents of a point cloud.
 * Jacobi eigen-decomposition of the 3x3 covariance.
 */
function principalFrame(pts) {
  const c = new THREE.Vector3();
  for (const p of pts) c.add(p);
  c.multiplyScalar(1 / pts.length);
  const C = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (const p of pts) {
    const d = [p.x - c.x, p.y - c.y, p.z - c.z];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) C[i][j] += d[i] * d[j];
  }
  const A = C.map((r) => r.map((x) => x / pts.length));
  const V = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  for (let sweep = 0; sweep < 24; sweep++) {
    for (const [p, q] of [[0, 1], [0, 2], [1, 2]]) {
      if (Math.abs(A[p][q]) < 1e-12) continue;
      const th = 0.5 * Math.atan2(2 * A[p][q], A[q][q] - A[p][p]);
      const cs = Math.cos(th), sn = Math.sin(th);
      for (let k = 0; k < 3; k++) {
        const akp = A[k][p], akq = A[k][q];
        A[k][p] = cs * akp - sn * akq; A[k][q] = sn * akp + cs * akq;
      }
      for (let k = 0; k < 3; k++) {
        const apk = A[p][k], aqk = A[q][k];
        A[p][k] = cs * apk - sn * aqk; A[q][k] = sn * apk + cs * aqk;
      }
      for (let k = 0; k < 3; k++) {
        const vkp = V[k][p], vkq = V[k][q];
        V[k][p] = cs * vkp - sn * vkq; V[k][q] = sn * vkp + cs * vkq;
      }
    }
  }
  const eig = [0, 1, 2].map((i) => ({ val: A[i][i], vec: new THREE.Vector3(V[0][i], V[1][i], V[2][i]).normalize() }));
  eig.sort((a, b) => a.val - b.val); // thinnest first
  const thin = eig[0].vec;
  const long = eig[2].vec;
  if (long.y < 0) long.negate(); // keep "up" pointing up
  const mid = new THREE.Vector3().crossVectors(thin, long).normalize();
  const axes = [new THREE.Vector3().crossVectors(long, mid).normalize(), long, mid];
  // Half-extents along each axis, centred on the middle of the range (not the mean).
  const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
  const d = new THREE.Vector3();
  for (const p of pts) {
    d.subVectors(p, c);
    axes.forEach((a, i) => { const t = d.dot(a); lo[i] = Math.min(lo[i], t); hi[i] = Math.max(hi[i], t); });
  }
  const center = c.clone();
  axes.forEach((a, i) => center.addScaledVector(a, (lo[i] + hi[i]) / 2));
  return { center, axes, half: axes.map((_, i) => (hi[i] - lo[i]) / 2) };
}

const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
