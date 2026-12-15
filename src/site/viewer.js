// The website's live 3D viewer: the app's own stage and models, running in the browser.
// Built into site/viewer.js by scripts/build-site.mjs.
import { createStage } from "../renderer/scene/stage.js";
import { createGlbHeadphones, XM4_CREDIT, XM4_FINISHES } from "../renderer/scene/xm-glb.js";
import { importGeometry } from "../renderer/scene/geo-cache.js";
import { MODELS, sceneState } from "../renderer/models.js";
import { DEFAULT_STATE } from "../protocol/session.js";
import { DEFAULT_STATE as SC_DEFAULT } from "../protocol/soundcore/session.js";

const DEVICES = ["xm6", "xm5", "xm4", "liberty", "wfxm5", "wfxm4", "linkbudss"];
const ACCENTS = { anc: "#5aa9ff", ambient: "#ffb547", off: "#aab2c3" };
const PARTS = {
  touch: ["Touch sensor", "Swipe for volume and tracks, tap to play or pause. Try it on the model."],
  controls: ["Buttons", "Power and the noise-control button. Choose what the button cycles through."],
  mics: ["Microphones", "Noise cancelling, Speak-to-Chat and calls."],
  cushion: ["Ear pads", "Wearing detection pauses music when you take the headset off."],
  headband: ["Headband", "Connection, multipoint and device info."],
  driver: ["Driver", "Shape the sound with the equalizer and the presets for what you're watching."],
  tips: ["Ear tips", "Sound quality and the seal that noise cancelling relies on."],
  case: ["Charging case", "Case battery, shown on the light bar. Double-click it to open or close the lid."],
};
const GESTURES = {
  tap: "Tap", "double-tap": "Double tap", hold: "Touch and hold", "swipe-up": "Swipe up", "swipe-down": "Swipe down",
  "swipe-forward": "Swipe forward", "swipe-back": "Swipe back", single: "Single tap", double: "Double tap", triple: "Triple tap", long: "Press and hold",
};

function init(root) {
  const canvasBox = root.querySelector(".viewer-canvas");
  const tabs = root.querySelector(".viewer-tabs");
  const info = root.querySelector(".viewer-info");
  const chip = root.querySelector(".viewer-chip");
  const status = root.querySelector(".viewer-status");
  let model = "xm6";
  let noise = "anc";
  const baseOf = (id) => (MODELS[id].driver === "soundcore" ? SC_DEFAULT : DEFAULT_STATE);
  const getState = () => ({ ...sceneState(model, { ...baseOf(model) }), noiseMode: noise, caseBattery: 4, touchPanel: true });

  const showInfo = (part) => {
    const p = PARTS[part];
    if (!p) return;
    info.innerHTML = `<b>${p[0]}</b><span>${p[1]}</span>`;
    info.classList.add("on");
  };
  let chipTimer = 0;
  const stage = createStage(canvasBox, {
    model: MODELS[model].scene,
    getState,
    zoom: false,
    maxPixelRatio: 1.5,
    onHover: (part) => { canvasBox.title = part && PARTS[part] ? PARTS[part][0] : ""; },
    onPick: (part) => { showInfo(part); if (part) stage.focus(part); },
    onGesture: (g) => {
      chip.textContent = `${GESTURES[g] || g} detected`;
      chip.classList.add("on");
      clearTimeout(chipTimer);
      chipTimer = setTimeout(() => chip.classList.remove("on"), 1600);
    },
  });

  for (const id of DEVICES) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = MODELS[id].name;
    b.dataset.id = id;
    b.addEventListener("click", () => select(id));
    tabs.appendChild(b);
  }
  const meshes = meshWorker(DEVICES.map((id) => MODELS[id].scene));
  async function select(id) {
    model = id;
    for (const b of tabs.children) b.classList.toggle("on", b.dataset.id === id);
    info.classList.remove("on");
    const scene = MODELS[id].scene;
    if (!meshes.ready(scene)) {
      root.classList.add("building");
      await meshes.get(scene);
      if (model !== id) return; // another device was picked meanwhile
      root.classList.remove("building");
    }
    stage.setModel(scene);
  }
  select("xm6");

  root.querySelectorAll("[data-noise]").forEach((b) => b.addEventListener("click", () => {
    noise = b.dataset.noise;
    stage.setAccent(ACCENTS[noise]);
    root.style.setProperty("--accent", ACCENTS[noise]);
    root.querySelectorAll("[data-noise]").forEach((x) => x.classList.toggle("on", x === b));
  }));
  let exploded = false;
  root.querySelector("[data-explode]").addEventListener("click", (e) => {
    exploded = !exploded;
    stage.setExplode(exploded);
    e.currentTarget.classList.toggle("on", exploded);
  });
  root.querySelector("[data-reset]").addEventListener("click", () => stage.resetView());

  // The detailed over-ear models load in the background; built-in ones show until then.
  const load = (file, scene, opts) => fetch(file)
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
    .then((buf) => createGlbHeadphones(buf, { dracoPath: "draco/", ...opts }))
    .then((api) => stage.upgradeModel(scene, api));
  status.textContent = "Loading detailed models…";
  Promise.allSettled([
    load("models/xm5.glb", "overear", { finish: "black" }),
    load("models/xm4.glb", "overear-xm4", { credit: XM4_CREDIT, finishes: XM4_FINISHES }),
  ]).then(() => { status.textContent = "Drag to turn · click a part · tap the touch panel"; });
}

/**
 * The earbud models are generated from signed-distance shapes, which takes a second or two each: do it in
 * a worker, one model at a time, so the page stays smooth. A model asked for jumps the queue. If the
 * worker can't run, the stage builds the model itself on first use, as the app does.
 */
function meshWorker(scenes) {
  const JOBS = ["earbuds", "sony-wfxm5", "sony-wfxm4", "sony-linkbuds"];
  const queue = JOBS.filter((s) => scenes.includes(s));
  const done = new Set(), waiting = {};
  let worker = null, busy = null;
  const finish = (scene) => { done.add(scene); (waiting[scene] || []).forEach((r) => r()); delete waiting[scene]; };
  const giveUp = () => { worker = null; for (const s of [...queue, busy]) if (s) finish(s); queue.length = 0; };
  const next = () => {
    busy = queue.shift() || null;
    if (busy && worker) worker.postMessage(busy);
  };
  try {
    if (typeof OffscreenCanvas === "undefined") throw new Error("no OffscreenCanvas");
    worker = new Worker("mesh-worker.js");
    worker.onmessage = ({ data }) => {
      if (data.error) { console.warn("mesh worker:", data.error); giveUp(); return; }
      importGeometry(data.data);
      finish(data.scene);
      next();
    };
    worker.onerror = (e) => { console.warn("mesh worker failed", e.message); giveUp(); };
    next();
  } catch (e) {
    giveUp();
  }
  return {
    ready: (scene) => !JOBS.includes(scene) || done.has(scene),
    get(scene) {
      if (this.ready(scene)) return Promise.resolve();
      const i = queue.indexOf(scene);
      if (i > 0) { queue.splice(i, 1); queue.unshift(scene); }
      return new Promise((r) => (waiting[scene] ||= []).push(r));
    },
  };
}

// Start when the viewer comes near the screen, so the page itself loads fast.
const root = document.getElementById("viewer");
if (root) {
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      io.disconnect();
      try { init(root); } catch (e) { root.classList.add("failed"); console.error(e); }
    }
  }, { rootMargin: "400px" });
  io.observe(root);
}
