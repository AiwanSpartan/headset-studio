// The 3D stage: renderer, lights, bloom, camera choreography, picking and touch-panel gestures.
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { createHeadphones } from "./headphones.js";
import { createEarbuds } from "./earbuds.js";
import { createSonyBuds } from "./sony-buds.js";
import { createJblBudsLive } from "./jbl-buds-live.js";
import { createGalaxyBudsClassic } from "./galaxy-buds-classic.js";
import { createGalaxyBudsPro } from "./galaxy-buds-pro.js";
import { createGalaxyBuds3 } from "./galaxy-buds3.js";
import { createGalaxyBudsLive } from "./galaxy-buds-live.js";
import { createJblHeadphones } from "./jbl-headphones.js";
import { createJblBudsTune } from "./jbl-buds-tune.js";
import { createBwHeadphones } from "./bw-headphones.js";
import { createBwBuds } from "./bw-buds.js";
import { createSonyHeadphonesMore } from "./sony-headphones-more.js";
import { createPixelBuds } from "./pixel-buds.js";
import { createBoseHeadphones } from "./bose-headphones.js";
import { createBoseQcUltra } from "./bose-qc-ultra.js";
import { createHuaweiBuds } from "./huawei-buds.js";
import { createXiaomiBuds } from "./xiaomi-buds.js";
import { createRealmeBuds } from "./realme-buds.js";
import { createSoundcoreBudsMore } from "./soundcore-buds-more.js";
import { createSoundcoreHeadphones } from "./soundcore-headphones.js";
import { createSonyBudsMore } from "./sony-buds-more.js";
import { createNothingBuds } from "./nothing-buds.js";
import { createHuaweiStudio } from "./huawei-studio.js";
import { createEffects } from "./effects.js";
import { createShowroom } from "./showroom.js";
import { shadowTexture, backdropTexture } from "./textures.js";

export const VIEWS = {
  sound: { az: 0.62, polar: 1.3, r: 8.0 },
  controls: { az: 1.3, polar: 1.36, r: 7.0 },
  device: { az: -1.2, polar: 1.4, r: 7.0 },
  explode: { az: 0.78, polar: 1.22, r: 9.2 },
  home: { az: 0.62, polar: 1.3, r: 8.0 },
};

// Keep this public so lightweight hosts (the website) can avoid offering a catalogue
// entry before its scene has a corresponding builder here.
import { EXTRA_BUILDERS } from "./extra-scenes.js";
import { GAMING_BUILDERS } from "./gaming-scenes.js";

export const STAGE_SCENES = new Set([
  ...Object.keys(EXTRA_BUILDERS),
  ...Object.keys(GAMING_BUILDERS),
  "overear", "overear-xm4", "earbuds", "sony-wfxm5", "sony-wfxm4", "sony-linkbuds",
  "galaxy-buds", "galaxy-budsplus", "galaxy-buds-live", "galaxy-buds-pro", "galaxy-buds2", "galaxy-buds2-pro",
  "galaxy-buds-fe", "galaxy-buds3", "galaxy-buds3-pro",
  "jbl-tour-one", "jbl-live-over", "jbl-tune-over", "jbl-tune-on",
  "jbl-tour-pro", "jbl-live-beam", "jbl-live-buds", "jbl-live-flex",
  "jbl-tune-beam", "jbl-tune-buds", "jbl-tune-flex",
  "bw-px7-s2", "bw-px7-s3", "bw-px8", "bw-pi5-s2", "bw-pi7-s2", "bw-pi6", "bw-pi8",
  "sony-xm3", "sony-ult-wear", "sony-ch720n", "sony-xb910n",
  "sony-wfxm3", "sony-linkbuds-ring", "sony-linkbuds-open", "sony-linkbuds-fit", "sony-wfc700n",
  "nothing-ear1", "nothing-ear", "nothing-ear-a", "nothing-ear-stick", "nothing-ear-open", "cmf-buds", "cmf-buds-pro",
  "google-pixel-buds-pro", "google-pixel-buds-pro2",
  "bose-qc35", "bose-nc700",
  "huawei-freebuds-pro", "huawei-freebuds5", "huawei-freebuds-i", "huawei-freeclip",
  "xiaomi-redmi-buds-pro", "xiaomi-redmi-buds-lite", "xiaomi-buds-pro",
  "realme-air", "realme-t-series", "oneplus-buds4", "realme-neckband",
  "sc-liberty4", "sc-liberty4-pro", "sc-liberty3-pro",
  "sc-space-one", "sc-space-q45", "sc-life-q30",
  "sony-wfxm6", "galaxy-buds4", "galaxy-buds4-pro", "bose-qc-ultra", "sc-p20i",
  "huawei-studio",
]);

export function createStage(container, { model = "overear", getState, onPick, onHover, onGesture, sidebarWidth = () => 0, zoom = true, maxPixelRatio = 2, transition = false, precompile = false, isVisible = () => true }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxPixelRatio));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);
  renderer.domElement.className = "stage-canvas";

  const scene = new THREE.Scene();
  scene.background = backdropTexture();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.32;
  scene.fog = new THREE.Fog(0x06070a, 9, 18);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, -0.08, 0);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.enableZoom = zoom; // off when embedded in a scrolling web page
  controls.minDistance = 4.2;
  controls.maxDistance = 13;
  controls.minPolarAngle = 0.35;
  controls.maxPolarAngle = 1.75;
  controls.rotateSpeed = 0.7;
  controls.zoomSpeed = 0.8;
  setSpherical(VIEWS.home);

  // Lights: neutral key, accent-coloured rims.
  scene.add(new THREE.HemisphereLight(0xb9c8ff, 0x08080a, 0.35));
  const key = new THREE.DirectionalLight(0xffffff, 1.7);
  key.position.set(3, 5, 4.5);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xdfe6ff, 0.35);
  fill.position.set(-4, 1, 3);
  scene.add(fill);
  const rimL = new THREE.SpotLight(0x5aa9ff, 55, 14, 0.6, 0.8, 1.6);
  rimL.position.set(-4.2, 2.4, -3.6);
  const rimR = new THREE.SpotLight(0x5aa9ff, 45, 14, 0.6, 0.8, 1.6);
  rimR.position.set(4.4, 3.0, -3.2);
  const top = new THREE.SpotLight(0xffffff, 18, 10, 0.5, 1, 1.5);
  top.position.set(0, 5.5, 0.5);
  scene.add(rimL, rimR, top, rimL.target, rimR.target, top.target);

  // Floor shadow.
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.6), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false, opacity: 0.85 }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -1.33;
  scene.add(shadow);

  // Headset + effects. Each model is built on first use and kept for quick switching.
  // 3D scenes by kind; each catalogue model names the scene it uses.
  const builders = {
    ...EXTRA_BUILDERS,
    ...GAMING_BUILDERS,
    overear: createHeadphones,
    "overear-xm4": () => createSonyHeadphonesMore("sony-xm3"), // its near twin, until the detailed WH-1000XM4 has loaded
    earbuds: createEarbuds,
    "sony-wfxm5": () => createSonyBuds("wfxm5"),
    "sony-wfxm4": () => createSonyBuds("wfxm4"),
    "sony-linkbuds": () => createSonyBuds("linkbuds"),
    "galaxy-buds": () => createGalaxyBudsClassic("buds"),
    "galaxy-budsplus": () => createGalaxyBudsClassic("budsplus"),
    "galaxy-buds-live": createGalaxyBudsLive,
    "galaxy-buds-pro": () => createGalaxyBudsPro("pro"),
    "galaxy-buds2": () => createGalaxyBudsPro("buds2"),
    "galaxy-buds2-pro": () => createGalaxyBudsPro("buds2pro"),
    "galaxy-buds-fe": () => createGalaxyBudsPro("fe"),
    "galaxy-buds3": () => createGalaxyBuds3("buds3"),
    "galaxy-buds3-pro": () => createGalaxyBuds3("buds3pro"),
    "jbl-tour-one": () => createJblHeadphones("jbl-tour-one"),
    "jbl-live-over": () => createJblHeadphones("jbl-live-over"),
    "jbl-tune-over": () => createJblHeadphones("jbl-tune-over"),
    "jbl-tune-on": () => createJblHeadphones("jbl-tune-on"),
    "jbl-tour-pro": () => createJblBudsLive("jbl-tour-pro"),
    "jbl-live-beam": () => createJblBudsLive("jbl-live-beam"),
    "jbl-live-buds": () => createJblBudsLive("jbl-live-buds"),
    "jbl-live-flex": () => createJblBudsLive("jbl-live-flex"),
    "jbl-tune-beam": () => createJblBudsTune("jbl-tune-beam"),
    "jbl-tune-buds": () => createJblBudsTune("jbl-tune-buds"),
    "jbl-tune-flex": () => createJblBudsTune("jbl-tune-flex"),
    "bw-px7-s2": () => createBwHeadphones("bw-px7-s2"),
    "bw-px7-s3": () => createBwHeadphones("bw-px7-s3"),
    "bw-px8": () => createBwHeadphones("bw-px8"),
    "bw-pi5-s2": () => createBwBuds("bw-pi5-s2"),
    "bw-pi7-s2": () => createBwBuds("bw-pi7-s2"),
    "bw-pi6": () => createBwBuds("bw-pi6"),
    "bw-pi8": () => createBwBuds("bw-pi8"),
    "sony-xm3": () => createSonyHeadphonesMore("sony-xm3"),
    "sony-ult-wear": () => createSonyHeadphonesMore("sony-ult-wear"),
    "sony-ch720n": () => createSonyHeadphonesMore("sony-ch720n"),
    "sony-xb910n": () => createSonyHeadphonesMore("sony-xb910n"),
    "sony-wfxm3": () => createSonyBudsMore("sony-wfxm3"),
    "sony-linkbuds-ring": () => createSonyBudsMore("sony-linkbuds-ring"),
    "sony-linkbuds-open": () => createSonyBudsMore("sony-linkbuds-open"),
    "sony-linkbuds-fit": () => createSonyBudsMore("sony-linkbuds-fit"),
    "sony-wfc700n": () => createSonyBudsMore("sony-wfc700n"),
    "google-pixel-buds-pro": () => createPixelBuds("google-pixel-buds-pro"),
    "google-pixel-buds-pro2": () => createPixelBuds("google-pixel-buds-pro2"),
    "bose-qc35": () => createBoseHeadphones("bose-qc35"),
    "bose-nc700": () => createBoseHeadphones("bose-nc700"),
    "huawei-freebuds-pro": () => createHuaweiBuds("huawei-freebuds-pro"),
    "huawei-freebuds5": () => createHuaweiBuds("huawei-freebuds5"),
    "huawei-freebuds-i": () => createHuaweiBuds("huawei-freebuds-i"),
    "huawei-freeclip": () => createHuaweiBuds("huawei-freeclip"),
    "xiaomi-redmi-buds-pro": () => createXiaomiBuds("xiaomi-redmi-buds-pro"),
    "xiaomi-redmi-buds-lite": () => createXiaomiBuds("xiaomi-redmi-buds-lite"),
    "xiaomi-buds-pro": () => createXiaomiBuds("xiaomi-buds-pro"),
    "realme-air": () => createRealmeBuds("realme-air"),
    "realme-t-series": () => createRealmeBuds("realme-t-series"),
    "oneplus-buds4": () => createRealmeBuds("oneplus-buds4"),
    "realme-neckband": () => createRealmeBuds("realme-neckband"),
    "sc-liberty4": () => createSoundcoreBudsMore("sc-liberty4"),
    "sc-liberty4-pro": () => createSoundcoreBudsMore("sc-liberty4-pro"),
    "sc-liberty3-pro": () => createSoundcoreBudsMore("sc-liberty3-pro"),
    "sc-space-one": () => createSoundcoreHeadphones("sc-space-one"),
    "sc-space-q45": () => createSoundcoreHeadphones("sc-space-q45"),
    "sc-life-q30": () => createSoundcoreHeadphones("sc-life-q30"),
    "nothing-ear1": () => createNothingBuds("nothing-ear1"),
    "nothing-ear": () => createNothingBuds("nothing-ear"),
    "nothing-ear-a": () => createNothingBuds("nothing-ear-a"),
    "nothing-ear-stick": () => createNothingBuds("nothing-ear-stick"),
    "nothing-ear-open": () => createNothingBuds("nothing-ear-open"),
    "cmf-buds": () => createNothingBuds("cmf-buds"),
    "cmf-buds-pro": () => createNothingBuds("cmf-buds-pro"),
    "huawei-studio": () => createHuaweiStudio(),
    "sony-wfxm6": () => createSonyBuds("wfxm6"),
    "galaxy-buds4": () => createGalaxyBuds3("buds4"),
    "galaxy-buds4-pro": () => createGalaxyBuds3("buds4pro"),
    "bose-qc-ultra": createBoseQcUltra,
    "sc-p20i": () => createSoundcoreBudsMore("sc-p20i"),
  };
  const built = {};
  let modelId = builders[model] ? model : "overear";
  let hp = (built[modelId] = builders[modelId]());
  scene.add(hp.root);
  const fx = createEffects(scene, () => hp);
  const room = createShowroom(scene);
  let showcase = false;
  const views = () => {
    const v = hp.views || VIEWS;
    // The home screen's showroom pose: a little lower and further out so the plinth is in frame.
    return { ...v, showcase: v.showcase || { az: v.home.az, polar: 1.4, r: v.home.r * 1.2 } };
  };
  setSpherical(views().home);
  controls.minDistance = views().minR || 4.2;
  controls.maxDistance = views().maxR || 13;

  // Post-processing.
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.55, 0.55, 0.82);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  // White and silver finishes catch far more light than black ones and used to bloom into a white blob. Measure how
  // light the headset is (now and then, so a new finish is noticed too) and ease the lights and the glow down to match.
  const KEY = key.intensity, TOP = top.intensity, HAZE = bloom.threshold;
  let pale = 0, paleGoal = 0, paleWait = 0, paleOf = null;
  function measurePale() {
    let sum = 0, area = 0;
    hp.root.traverse((o) => {
      const m = o.isMesh && (Array.isArray(o.material) ? o.material[0] : o.material);
      if (!m || !m.color || !o.visible || (m.transparent && m.opacity < 0.6)) return;
      if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
      const w = o.geometry.boundingSphere.radius ** 2, avg = m.userData.avg || { r: 1, g: 1, b: 1 };
      sum += w * Math.min(1, 0.2126 * m.color.r * avg.r + 0.7152 * m.color.g * avg.g + 0.0722 * m.color.b * avg.b);
      area += w;
    });
    return THREE.MathUtils.smoothstep(area ? sum / area : 0, 0.12, 0.6);
  }
  function balanceLight(dt) {
    if ((paleWait -= dt) <= 0 || paleOf !== hp) {
      paleGoal = measurePale();
      if (paleOf !== hp) pale = paleGoal;
      paleOf = hp; paleWait = 0.5;
    }
    pale += (paleGoal - pale) * Math.min(1, dt * 5);
    key.intensity = KEY * (1 - 0.45 * pale);
    top.intensity = TOP * (1 - 0.6 * pale);
    bloom.threshold = HAZE + 0.7 * pale;
  }

  /* ---------------- sizing (the scene centres in the space left of the sidebar) ---------------- */
  function resize() {
    const w = container.clientWidth, h = container.clientHeight;
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    bloom.setSize(w, h);
    camera.aspect = w / h;
    // In the showroom the scene also sits a little higher, clear of the carousel.
    camera.setViewOffset(w, h, sidebarWidth() / 2, showcase ? Math.round(h * 0.07) : 0, w, h);
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(container);
  resize();

  /* ---------------- camera choreography ---------------- */
  let tween = null;
  const sph = new THREE.Spherical();
  function setSpherical(v) {
    const p = new THREE.Vector3().setFromSphericalCoords(v.r, v.polar, v.az);
    camera.position.copy(controls.target).add(p);
    camera.lookAt(controls.target);
  }
  function focus(name) {
    const v = views()[name];
    if (!v) return;
    sph.setFromVector3(camera.position.clone().sub(controls.target));
    let daz = v.az - sph.theta;
    daz = Math.atan2(Math.sin(daz), Math.cos(daz));
    tween = { from: { az: sph.theta, polar: sph.phi, r: sph.radius }, to: { az: sph.theta + daz, polar: v.polar, r: v.r }, t: 0, dur: calm ? 0.01 : 1.25 };
  }
  let userBusy = false, lastInteract = performance.now() - 10000;
  controls.addEventListener("start", () => { tween = null; userBusy = true; lastInteract = performance.now(); });
  controls.addEventListener("end", () => { userBusy = false; lastInteract = performance.now(); });

  /* ---------------- picking, hover, gestures ---------------- */
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2(9, 9);
  let pointerIn = false;
  let down = null;
  let clock = 0;
  const el = renderer.domElement;

  function pick(ev) {
    const r = el.getBoundingClientRect();
    ndc.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    if (!hp.root.visible || showcase) return null;
    const hits = ray.intersectObjects(hp.pickables, false);
    return hits.find((h) => h.object.visible) || null;
  }

  el.addEventListener("pointermove", (ev) => {
    pointerIn = true;
    pointer.x = (ev.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (ev.clientY / window.innerHeight) * 2 - 1;
    if (down && down.onPanel) {
      const h = pick(ev);
      if (h && h.uv && h.object === down.hit.object) down.lastUv = h.uv.clone();
      return;
    }
    if (userBusy) return;
    hoverEv = ev; // picked once per frame, not on every pointer event
  });
  let hoverEv = null;
  function updateHover() {
    if (!hoverEv) return;
    const h = pick(hoverEv);
    hoverEv = null;
    const part = h ? h.object.userData.part : null;
    if (part !== hp.hover) { hp.hover = part; onHover && onHover(part); }
    el.style.cursor = part ? (part === "touch" ? "crosshair" : "pointer") : "grab";
  }
  el.addEventListener("pointerleave", () => { pointerIn = false; hoverEv = null; hp.hover = null; onHover && onHover(null); });
  el.addEventListener("pointerdown", (ev) => {
    const h = pick(ev);
    const onPanel = !!(h && h.uv && hp.touchPanels.includes(h.object));
    down = { x: ev.clientX, y: ev.clientY, time: performance.now(), hit: h, onPanel, uv: h && h.uv ? h.uv.clone() : null, lastUv: h && h.uv ? h.uv.clone() : null };
    if (onPanel) { controls.enabled = false; el.setPointerCapture(ev.pointerId); }
  });
  let lastTap = 0;
  let taps = 0, tapTimer = 0;
  el.addEventListener("pointerup", (ev) => {
    if (!down) return;
    const d = down;
    down = null;
    controls.enabled = true;
    const moved = Math.hypot(ev.clientX - d.x, ev.clientY - d.y);
    const held = performance.now() - d.time;
    if (d.onPanel && hp.gestureMode === "tap") {
      // Earbud stems: count taps (single/double/triple) or a long press, per side.
      const s = getState();
      const side = d.hit.object.userData.side ?? 1;
      hp.ripple(d.uv, clock, d.hit.object);
      if (held > 650) { clearTimeout(tapTimer); taps = 0; hp.ripple(d.uv, clock + 0.2, d.hit.object); onGesture && onGesture("long", s.touchPanel, side); return; }
      taps = Math.min(3, taps + 1);
      clearTimeout(tapTimer);
      tapTimer = setTimeout(() => { const n = taps; taps = 0; onGesture && onGesture(["single", "double", "triple"][n - 1], getState().touchPanel, side); }, 420);
      return;
    }
    if (d.onPanel) {
      const s = getState();
      const du = d.lastUv.x - d.uv.x, dv = d.lastUv.y - d.uv.y;
      let gesture;
      if (Math.hypot(du, dv) > 0.12) {
        // The cup's local frame is mirrored relative to the screen on the right side.
        if (Math.abs(dv) > Math.abs(du)) { gesture = dv > 0 ? "swipe-up" : "swipe-down"; hp.swipe(0, Math.sign(dv), clock); }
        else { gesture = du > 0 ? "swipe-back" : "swipe-forward"; hp.swipe(Math.sign(du), 0, clock); }
      } else if (held > 650) {
        gesture = "hold"; hp.ripple(d.uv, clock); setTimeout(() => hp.ripple(d.uv, clock), 220);
      } else {
        const now = performance.now();
        gesture = now - lastTap < 380 ? "double-tap" : "tap";
        lastTap = now;
        hp.ripple(d.uv, clock);
      }
      onGesture && onGesture(gesture, s.touchPanel);
      return;
    }
    if (moved < 5 && d.hit) onPick && onPick(d.hit.object.userData.part, d.hit);
  });
  el.addEventListener("dblclick", (ev) => {
    const h = pick(ev);
    if (h && (h.object.userData.part === "cushion" || h.object.userData.part === "controls" || h.object.userData.part === "case")) hp.toggleSwivel();
  });

  /* ---------------- hotspots (each model knows where its parts are) ---------------- */
  function projectAnchor(name) {
    const fn = hp.anchors[name];
    if (!fn) return null;
    const w = fn();
    const camDist = camera.position.distanceTo(w);
    const centerDist = camera.position.distanceTo(controls.target);
    const v = w.clone().project(camera);
    const r = el.getBoundingClientRect();
    return { x: (v.x * 0.5 + 0.5) * r.width + r.left, y: (-v.y * 0.5 + 0.5) * r.height + r.top, behind: camDist > centerDist + 0.25 };
  }

  /* ---------------- custom .glb model ---------------- */
  let custom = null;
  async function loadModelFile(file) {
    const buf = await file.arrayBuffer();
    const gltf = await new GLTFLoader().parseAsync(buf, "");
    if (custom) scene.remove(custom);
    custom = gltf.scene;
    const box = new THREE.Box3().setFromObject(custom);
    const size = box.getSize(new THREE.Vector3());
    const s = 2.4 / Math.max(size.x, size.y, size.z);
    custom.scale.setScalar(s);
    box.setFromObject(custom);
    custom.position.sub(box.getCenter(new THREE.Vector3())).add(new THREE.Vector3(0, -0.05, 0));
    custom.userData.offset = custom.position.clone();
    scene.add(custom);
    hp.root.visible = false;
    return file.name;
  }
  function useBuiltInModel() {
    if (custom) { scene.remove(custom); custom = null; }
    hp.root.visible = true;
  }

  /* ---------------- loop ---------------- */
  const pointer = new THREE.Vector2();
  const accent = new THREE.Color(0x5aa9ff);
  const accentTarget = new THREE.Color(0x5aa9ff);
  let spin = 0, spinT = 1;
  let last = performance.now();
  let autoRotate = true;
  let exploded = false;
  let live = false;
  // Switching models: the new one eases in from slightly smaller (opt-in; the website uses it).
  let swap = 1, swapBase = 1;
  const calm = transition && typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden || !isVisible()) { last = now; return; }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    clock += dt;
    const s = getState();
    if (!userBusy) updateHover(); else hoverEv = null;

    accent.lerp(accentTarget, 1 - Math.pow(0.02, dt));
    hp.accent.copy(accent);
    rimL.color.copy(accent);
    rimR.color.copy(accent).lerp(new THREE.Color(0xffffff), 0.25);

    if (tween) {
      tween.t += dt / tween.dur;
      const e = tween.t >= 1 ? 1 : 1 - Math.pow(1 - tween.t, 3);
      setSpherical({
        az: tween.from.az + (tween.to.az - tween.from.az) * e,
        polar: tween.from.polar + (tween.to.polar - tween.from.polar) * e,
        r: tween.from.r + (tween.to.r - tween.from.r) * e,
      });
      if (tween.t >= 1) tween = null;
    }
    const idle = performance.now() - lastInteract > 9000 && !tween && !userBusy;
    // In the showroom the headset turns slowly on its plinth (a drag still orbits it).
    controls.autoRotate = showcase ? !userBusy && !tween : autoRotate && idle;
    controls.autoRotateSpeed = showcase ? 0.9 : 0.55;
    controls.target.y += ((showcase ? -0.42 : -0.08) - controls.target.y) * Math.min(1, dt * 2.5);
    room.update(dt, clock, accent);
    fx.group.visible = room.amount < 0.5;
    scene.fog.near = 9 + 5 * room.amount;
    scene.fog.far = 18 + 8 * room.amount;
    controls.update();

    // Float, pointer parallax and the connect spin.
    if (spinT < 1) {
      spinT = Math.min(1, spinT + dt / 1.9);
      spin = Math.PI * 2 * (1 - Math.pow(1 - spinT, 3));
      if (spinT >= 1) { spin = 0; hp.root.rotation.y -= Math.PI * 2; }
    }
    hp.root.position.y = (hp.baseY ?? 0.05) + Math.sin(clock * 0.9) * 0.025;
    const px = pointerIn && !userBusy ? pointer.x : 0, py = pointerIn && !userBusy ? pointer.y : 0;
    hp.root.rotation.y += ((px * 0.12 + spin) - hp.root.rotation.y) * Math.min(1, dt * 3);
    hp.root.rotation.x += ((py * 0.06) - hp.root.rotation.x) * Math.min(1, dt * 3);
    hp.root.rotation.z = Math.sin(clock * 0.6) * 0.012;
    if (custom) custom.rotation.y = hp.root.rotation.y;

    if (swap < 1) {
      swap = Math.min(1, swap + dt / 0.38);
      hp.root.scale.setScalar(swapBase * (0.9 + 0.1 * (1 - Math.pow(1 - swap, 3))));
    }
    hp.update(dt, clock, s);
    fx.update(dt, clock, s, accent, live);
    balanceLight(dt);
    composer.render(dt);
  }

  /** Swap a model's built-in geometry for a better one once it has loaded (e.g. the glTF headset). */
  function upgradeModel(id, api) {
    built[id] = api;
    if (modelId !== id) return;
    const wasHover = hp.hover;
    scene.remove(hp.root);
    hp = api;
    scene.add(hp.root);
    hp.hover = wasHover;
    hp.setExplode(exploded);
    hp.root.visible = !custom;
  }

  /**
   * A still image of a headset model for the home screen: rendered off-screen on a transparent
   * background in the model's own home pose, returned as a data URL.
   */
  let thumbR = null;
  function snapshot(id, { width = 560, height = 400, view = null } = {}) {
    if (!builders[id]) return null;
    const m = built[id] || (built[id] = builders[id]());
    if (!thumbR) {
      thumbR = { renderer: new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }), scene: new THREE.Scene() };
      const { renderer: r, scene: sc } = thumbR;
      r.toneMapping = THREE.ACESFilmicToneMapping;
      r.toneMappingExposure = 1.15;
      r.outputColorSpace = THREE.SRGBColorSpace;
      r.setClearColor(0x000000, 0);
      sc.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture;
      sc.environmentIntensity = 0.6;
      sc.add(new THREE.HemisphereLight(0xb9c8ff, 0x08080a, 0.5));
      const k = new THREE.DirectionalLight(0xffffff, 2.0); k.position.set(3, 5, 4.5);
      const f = new THREE.DirectionalLight(0xdfe6ff, 0.5); f.position.set(-4, 1, 3);
      const rl = new THREE.SpotLight(0x5aa9ff, 60, 14, 0.6, 0.8, 1.6); rl.position.set(-4.2, 2.4, -3.6);
      const rr = new THREE.SpotLight(0x9ad8ff, 50, 14, 0.6, 0.8, 1.6); rr.position.set(4.4, 3.0, -3.2);
      sc.add(k, f, rl, rr, rl.target, rr.target);
    }
    const { renderer: r, scene: sc } = thumbR;
    r.setPixelRatio(1);
    r.setSize(width, height, false);

    // Borrow the model, pose it neutrally, render, then put everything back exactly as it was.
    const root = m.root;
    const parent = root.parent;
    const saved = { pos: root.position.clone(), rot: root.rotation.clone(), visible: root.visible };
    sc.add(root);
    root.visible = true;
    root.position.set(0, 0, 0);
    root.rotation.set(0, 0, 0);
    root.updateMatrixWorld(true);

    const box = new THREE.Box3();
    root.traverseVisible((o) => {
      if (!o.isMesh || !o.geometry) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      box.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld));
    });
    const center = box.getCenter(new THREE.Vector3());
    const radius = box.getSize(new THREE.Vector3()).length() / 2;
    const v = view || (m.views || VIEWS).home;
    const cam = new THREE.PerspectiveCamera(26, width / height, 0.05, 100);
    const fitV = radius / Math.sin(THREE.MathUtils.degToRad(cam.fov / 2));
    const fitH = fitV / Math.min(1, cam.aspect);
    cam.position.copy(center).add(new THREE.Vector3().setFromSphericalCoords(Math.max(fitV, fitH) * 0.92, view ? v.polar : Math.min(v.polar, 1.25), v.az));
    cam.lookAt(center);
    r.render(sc, cam);
    const url = r.domElement.toDataURL("image/webp", 0.9);

    sc.remove(root);
    if (parent) parent.add(root);
    root.position.copy(saved.pos);
    root.rotation.copy(saved.rot);
    root.visible = saved.visible;
    root.updateMatrixWorld(true);
    return url;
  }

  /**
   * Get a model ready to appear without a hitch: build it if needed, link its shaders in parallel, and push its
   * geometry and textures to the GPU with a tiny off-screen render. Nothing visible changes. `api` is for a
   * model that is loaded but not installed yet (see upgradeModel). `onStep` is told how far it has got (0 to 1).
   */
  const warmed = new WeakSet();
  let warmRT = null;
  const tick = () => new Promise((r) => setTimeout(r, 0));
  // Let the page breathe only when this slice of work has really taken a while (each timer costs a few ms by itself).
  let sliceFrom = 0;
  const breathe = async () => { if (performance.now() - sliceFrom > 8) { await tick(); sliceFrom = performance.now(); } };
  async function warm(id, api, onStep = () => {}) {
    const m = api || built[id] || (builders[id] ? (built[id] = builders[id]()) : null);
    if (!m || warmed.has(m)) return;
    warmed.add(m);
    const shown = m.root.parent === scene; // already on screen: nothing left to upload
    if (!warmRT) warmRT = new THREE.WebGLRenderTarget(8, 8, { type: THREE.HalfFloatType });
    // Shaders: link them in parallel, a part at a time. Programs are keyed on what they render into, so
    // compile against the same kind of target the composer uses.
    const parts = m.root.children.length ? [...m.root.children] : [m.root];
    for (const [n, part] of parts.entries()) {
      renderer.setRenderTarget(warmRT);
      // Most parts reuse shaders that earlier models already linked: only wait when there is a new one.
      const programs = renderer.info.programs.length;
      let ready = null;
      try {
        renderer.compile(part, camera, scene);
        if (renderer.info.programs.length > programs) ready = renderer.compileAsync(part, camera, scene);
      } finally { renderer.setRenderTarget(null); }
      if (ready) await ready;
      onStep(((n + 1) / parts.length) * (shown ? 1 : 0.6));
      await breathe();
    }
    if (shown) return;
    // Geometry and textures: draw the parts in small batches, so no single frame has to upload everything.
    const leaves = [];
    m.root.traverse((o) => {
      if (!(o.isMesh || o.isPoints || o.isLine)) return;
      const g = o.geometry;
      const tris = g ? (g.index ? g.index.count : g.attributes.position ? g.attributes.position.count : 0) / 3 : 0;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      leaves.push({ o, visible: o.visible, culled: o.frustumCulled, cost: tris / 1000 + (mats.some((x) => x && x.map) ? 5 : 0) });
    });
    const attached = m.root.parent === scene;
    const wasVisible = m.root.visible;
    for (const l of leaves) { l.o.visible = false; l.o.frustumCulled = false; }
    if (!attached) scene.add(m.root);
    m.root.visible = true;
    try {
      for (let i = 0; i < leaves.length;) {
        let cost = 0;
        const batch = [];
        while (i < leaves.length && (batch.length === 0 || cost + leaves[i].cost <= 60)) { cost += leaves[i].cost; batch.push(leaves[i++]); }
        for (const l of batch) l.o.visible = l.visible;
        const prev = renderer.getRenderTarget();
        renderer.setRenderTarget(warmRT);
        try { renderer.render(scene, camera); } finally { renderer.setRenderTarget(prev); }
        for (const l of batch) l.o.visible = false;
        onStep(0.6 + (i / leaves.length) * 0.4);
        if (i < leaves.length) await breathe();
      }
    } finally {
      for (const l of leaves) { l.o.visible = l.visible; l.o.frustumCulled = l.culled; }
      if (!attached) scene.remove(m.root);
      m.root.visible = wasVisible;
    }
  }

  function setModel(id) {
    if (!builders[id] || id === modelId) return;
    if (swap < 1) { hp.root.scale.setScalar(swapBase); swap = 1; }
    scene.remove(hp.root);
    modelId = id;
    hp = built[id] || (built[id] = builders[id]());
    scene.add(hp.root);
    hp.hover = null;
    hp.setExplode(exploded);
    if (!custom) hp.root.visible = true; else hp.root.visible = false;
    if (spinT >= 1 && !calm) spinT = 0;
    if (transition && !calm) { swapBase = hp.root.scale.x; swap = 0; hp.root.scale.setScalar(swapBase * 0.9); }
    const v = views();
    controls.minDistance = v.minR || 4.2;
    controls.maxDistance = v.maxR || 13;
    focus(showcase ? "showcase" : exploded ? "explode" : "home");
  }

  /** The home screen's showroom: plinth, beam and turntable; the scene shifts to the right of the info column. */
  function setShowcase(on) {
    if (on === showcase) return;
    showcase = on;
    room.set(on);
    resize();
    focus(on ? "showcase" : "home");
  }

  // Start drawing. With `precompile` the shaders are linked in parallel first (the first frame would otherwise
  // freeze the page while they build), then the post-processing passes get one tiny frame.
  if (precompile) {
    (async () => {
      try {
        if (!warmRT) warmRT = new THREE.WebGLRenderTarget(8, 8, { type: THREE.HalfFloatType });
        renderer.setRenderTarget(warmRT);
        let ready;
        try { ready = renderer.compileAsync(scene, camera); } finally { renderer.setRenderTarget(null); }
        await ready;
        await tick();
        composer.setSize(8, 8);
        bloom.setSize(8, 8);
        composer.render(0);
        resize();
      } catch (e) { console.warn("precompile", e); }
      requestAnimationFrame(frame);
    })();
  } else requestAnimationFrame(frame);

  return {
    get hp() { return hp; },
    has: (id) => !!builders[id],
    camera, controls,
    setModel,
    warm,
    renderer,
    setShowcase,
    get showcase() { return showcase; },
    upgradeModel,
    snapshot,
    focus,
    resize,
    projectAnchor,
    loadModelFile,
    /** A built model by scene id (for debugging and previews). */
    getModel(id) { return built[id] || null; },
    useBuiltInModel,
    setAccent(hex) { accentTarget.set(hex); },
    setExplode(on) { exploded = !!on; hp.setExplode(exploded); focus(exploded ? "explode" : "home"); },
    // Turning auto-rotate on starts it straight away rather than after the usual idle pause.
    setAutoRotate(on) { autoRotate = on; if (on) { lastInteract = performance.now() - 10000; tween = null; } },
    setLive(on) { live = on; },
    celebrate() { if (spinT >= 1) spinT = 0; },
    resetView() { focus(showcase ? "showcase" : exploded ? "explode" : "home"); },
    touchFeedback(kind, side = 1) {
      const uv = new THREE.Vector2(0.5, 0.5);
      if (hp.gestureMode === "tap") {
        const panel = hp.touchPanels.find((p) => p.userData.side === side) || hp.touchPanels[0];
        const n = { single: 1, double: 2, triple: 3, long: 1 }[kind] || 1;
        for (let i = 0; i < n; i++) setTimeout(() => hp.ripple(uv, clock, panel), i * 190);
        if (kind === "long") setTimeout(() => hp.ripple(uv, clock, panel), 260);
        return;
      }
      if (kind === "swipe-up") hp.swipe(0, 1, clock);
      else if (kind === "swipe-down") hp.swipe(0, -1, clock);
      else if (kind === "swipe-forward") hp.swipe(-1, 0, clock);
      else if (kind === "swipe-back") hp.swipe(1, 0, clock);
      else hp.ripple(uv, clock);
    },
  };
}
