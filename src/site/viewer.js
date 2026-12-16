// The website's live 3D viewer: the app's own stage and models, running in the browser.
// Built into site/viewer.js by scripts/build-site.mjs.
import { createStage, STAGE_SCENES } from "../renderer/scene/stage.js";
import { createGlbHeadphones, XM4_CREDIT, XM4_FINISHES } from "../renderer/scene/xm-glb.js";
import { importGeometry } from "../renderer/scene/geo-cache.js";
import { MODELS, sceneState } from "../renderer/models.js";
import { DEFAULT_STATE } from "../protocol/session.js";
import { DEFAULT_STATE as SC_DEFAULT } from "../protocol/soundcore/session.js";

// The devices the picker offers: a brand row, then that brand's models. To add one, add its id here (the key
// of its MODELS entry). An id with no MODELS entry yet is skipped, so this list can run ahead of the catalogue.
const DEVICES = [
  { brand: "Sony", ids: ["xm6", "xm5", "xm4", "wfxm5", "wfxm4", "linkbudss"] },
  { brand: "soundcore", ids: ["liberty"] },
  {
    brand: "Samsung",
    ids: ["galaxybuds", "galaxybudsplus", "galaxybudslive", "galaxybudspro", "galaxybuds2", "galaxybuds2pro", "galaxybudsfe", "galaxybuds3", "galaxybuds3pro"],
  },
];
// The state a driver's models start from. Any driver not listed uses the Sony shape the 3D effects were written for.
const DRIVER_DEFAULTS = { soundcore: SC_DEFAULT };
const DEBUG = location.search.includes("debug");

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

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const idle = () => new Promise((r) => (window.requestIdleCallback ? requestIdleCallback(() => r(), { timeout: 500 }) : setTimeout(r, 60)));
const t0 = performance.now();
const log = DEBUG ? (...a) => console.log("[viewer]", Math.round(performance.now() - t0), ...a) : () => {};

function init(root) {
  const canvasBox = root.querySelector(".viewer-canvas");
  const brandsEl = root.querySelector(".viewer-brands");
  const tabs = root.querySelector(".viewer-tabs");
  const info = root.querySelector(".viewer-info");
  const chip = root.querySelector(".viewer-chip");
  const status = root.querySelector(".viewer-status");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // The picker's data: brands that have at least one catalogue model with a stage builder.
  // This lets DEVICES safely get ahead of scenes added on another branch.
  const groups = DEVICES.map((g) => ({
    brand: g.brand,
    ids: g.ids.filter((id) => MODELS[id] && STAGE_SCENES.has(MODELS[id].scene)),
  })).filter((g) => g.ids.length);
  const all = groups.flatMap((g) => g.ids);
  const groupOf = (id) => groups.find((g) => g.ids.includes(id));
  const lastOf = {}; // brand -> the model last shown for it

  let model = all[0];
  let noise = "anc";
  const baseOf = (id) => DRIVER_DEFAULTS[MODELS[id].driver] || DEFAULT_STATE;
  const getState = () => {
    let s;
    try { s = sceneState(model, { ...baseOf(model) }); } catch (e) { s = { ...DEFAULT_STATE }; }
    return { ...s, noiseMode: noise, caseBattery: 4, touchPanel: true };
  };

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
    transition: true,
    precompile: true,
    onHover: (part) => { canvasBox.title = part && PARTS[part] ? PARTS[part][0] : ""; },
    onPick: (part) => { showInfo(part); if (part) stage.focus(part); },
    onGesture: (g) => {
      chip.textContent = `${GESTURES[g] || g} detected`;
      chip.classList.add("on");
      clearTimeout(chipTimer);
      chipTimer = setTimeout(() => chip.classList.remove("on"), 1600);
    },
  });
  log("stage created");
  if (reduced) stage.setAutoRotate(false);

  // Don't do background work while someone is dragging the model.
  let dragging = false;
  canvasBox.addEventListener("pointerdown", () => { dragging = true; });
  addEventListener("pointerup", () => { dragging = false; });
  addEventListener("pointercancel", () => { dragging = false; });

  /* ---------------- device picker ---------------- */
  const makeBtn = (label, dataset) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "tab");
    b.textContent = label;
    Object.assign(b.dataset, dataset);
    return b;
  };
  groups.forEach((g) => brandsEl.appendChild(makeBtn(g.brand, { brand: g.brand })));
  brandsEl.hidden = groups.length < 2;
  const fillModels = (g) => {
    tabs.replaceChildren(...g.ids.map((id) => makeBtn(MODELS[id].name, { id })));
    tabs.dataset.brand = g.brand;
  };
  const syncPicker = () => {
    const g = groupOf(model);
    if (tabs.dataset.brand !== g.brand) fillModels(g);
    for (const b of brandsEl.children) {
      const on = b.dataset.brand === g.brand;
      b.classList.toggle("on", on);
      b.setAttribute("aria-selected", on);
      b.tabIndex = on ? 0 : -1;
    }
    for (const b of tabs.children) {
      const on = b.dataset.id === model;
      b.classList.toggle("on", on);
      b.setAttribute("aria-selected", on);
      b.tabIndex = on ? 0 : -1;
      if (on && tabs.scrollWidth > tabs.clientWidth) {
        // Keep the chosen model in view in a scrolling row, without moving the page.
        tabs.scrollTo({ left: b.offsetLeft - (tabs.clientWidth - b.offsetWidth) / 2, behavior: reduced ? "auto" : "smooth" });
      }
    }
  };
  const onKeys = (row) => (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) {
      e.preventDefault();
      const list = [...row.children];
      const i = list.indexOf(b);
      const j = e.key === "Home" ? 0 : e.key === "End" ? list.length - 1 : (i + (e.key === "ArrowRight" ? 1 : -1) + list.length) % list.length;
      list[j].click(); // may rebuild the model row (a brand change), so focus after it has settled
      (row === brandsEl ? brandsEl.children[j] : tabs.children[j]).focus();
    } else if ((e.key === "ArrowUp" || e.key === "ArrowDown") && groups.length > 1) {
      e.preventDefault();
      const i = groups.indexOf(groupOf(model));
      const g = groups[(i + (e.key === "ArrowDown" ? 1 : -1) + groups.length) % groups.length];
      brandsEl.querySelector(`[data-brand="${g.brand}"]`).click();
      (row === brandsEl ? brandsEl.querySelector(".on") : tabs.querySelector(".on")).focus();
    }
  };
  brandsEl.addEventListener("keydown", onKeys(brandsEl));
  tabs.addEventListener("keydown", onKeys(tabs));
  brandsEl.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const g = groups.find((x) => x.brand === b.dataset.brand);
    if (g && g !== groupOf(model)) select(lastOf[g.brand] || g.ids[0]);
  });
  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) select(b.dataset.id);
  });

  /* ---------------- getting models ready ---------------- */
  const meshes = meshWorker(all.map((id) => MODELS[id].scene));
  // A scene is "ready" once its geometry exists and its shaders and textures are on the GPU, so showing it
  // never stalls a frame. The scene the stage starts on is ready from the start.
  const initialScene = MODELS[model].scene;
  const warmDone = new Set([initialScene]);
  const preparing = new Map();
  // The first scene is already on the stage. It must remain selectable while the
  // worker is still booting and has not yet told us which scenes it owns.
  const isReady = (scene) => warmDone.has(scene) && (scene === initialScene || meshes.ready(scene));
  const prepare = (scene) => {
    if (isReady(scene)) return Promise.resolve();
    if (!preparing.has(scene)) {
      preparing.set(scene, (async () => {
        await meshes.get(scene);
        try { await stage.warm(scene); } catch (e) { console.warn("warm", scene, e); }
        warmDone.add(scene);
        log("ready", scene);
      })().finally(() => preparing.delete(scene)));
    }
    return preparing.get(scene);
  };

  // The "Building model…" overlay shows only while the *selected* model isn't ready.
  let token = 0;
  function select(id) {
    if (!MODELS[id] || id === model) return;
    if (!STAGE_SCENES.has(MODELS[id].scene)) return;
    model = id;
    lastOf[groupOf(id).brand] = id;
    const mine = ++token;
    syncPicker();
    info.classList.remove("on");
    const scene = MODELS[id].scene;
    if (isReady(scene)) {
      root.classList.remove("building");
      stage.setModel(scene);
      return;
    }
    root.classList.add("building");
    prepare(scene)
      .then(() => {
        if (mine !== token) return; // another device was picked meanwhile: it owns the overlay now
        stage.setModel(scene);
      })
      .catch((e) => {
        // A worker/model failure must not leave the UI blocked. The stage retains its
        // previous model, which is preferable to pretending this selection appeared.
        console.warn("prepare", scene, e);
      })
      .finally(() => {
        // Only the current selection owns the overlay; an older failure/success may
        // never clear the newer selection's status.
        if (mine === token) root.classList.remove("building");
      });
  }
  lastOf[groupOf(model).brand] = model;
  fillModels(groupOf(model));
  syncPicker();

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
    e.currentTarget.setAttribute("aria-pressed", exploded);
  });
  root.querySelector("[data-reset]").addEventListener("click", () => stage.resetView());

  // The detailed over-ear models load in the background; built-in ones show until then. Each is prepared
  // before it replaces the built-in one, so the swap doesn't stall.
  const load = (file, scene, opts) => fetch(file)
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
    .then((buf) => createGlbHeadphones(buf, { dracoPath: "draco/", ...opts }))
    .then(async (api) => {
      log("glb parsed", scene);
      await idle();
      await stage.warm(scene, api);
      stage.upgradeModel(scene, api);
      warmDone.add(scene);
      log("glb installed", scene);
    });
  status.textContent = "Loading detailed models…";
  // One after the other, so only one model's setup work lands on the page at a time.
  (async () => {
    for (const [file, scene, opts] of [
      ["models/xm5.glb", "overear", { finish: "black" }],
      ["models/xm4.glb", "overear-xm4", { credit: XM4_CREDIT, finishes: XM4_FINISHES }],
    ]) {
      if (!all.some((id) => MODELS[id].scene === scene)) continue;
      try { await load(file, scene, opts); } catch (e) { console.warn("model", file, e); }
      await idle();
    }
    status.textContent = "Drag to turn · click a part · tap the touch panel";
    // Then get every other model ready in the background, one at a time, nearest the current brand first.
    const scenes = [...new Set([...groupOf(model).ids, ...all].map((id) => MODELS[id].scene))];
    for (const scene of scenes) {
      while (dragging) await sleep(150);
      await prepare(scene);
      await idle();
    }
    log("all ready");
  })();

  if (DEBUG) window.__viewer = { stage, select, createGlbHeadphones, prepare, isReady, root };
  log("init done");
}

/**
 * The earbud models are generated from signed-distance shapes, which takes a second or two each: do it in
 * a worker, one model at a time, so the page stays smooth. A model asked for jumps the queue. If the
 * worker can't run, the stage builds the model itself on first use, as the app does.
 * The worker says which scenes it can build; any other scene counts as ready straight away.
 */
function meshWorker(scenes) {
  const wanted = [...new Set(scenes)];
  const queue = [];
  const done = new Set(), waiting = {};
  let worker = null, busy = null, jobs = null; // jobs: the scenes the worker can build (unknown until it says)
  const finish = (scene) => { done.add(scene); (waiting[scene] || []).forEach((r) => r()); delete waiting[scene]; };
  const giveUp = () => {
    worker = null;
    jobs = new Set();
    for (const s of [...queue, busy, ...Object.keys(waiting)]) if (s) finish(s);
    queue.length = 0;
    busy = null;
  };
  const next = () => {
    busy = queue.shift() || null;
    if (busy && worker) worker.postMessage(busy);
  };
  try {
    if (typeof OffscreenCanvas === "undefined") throw new Error("no OffscreenCanvas");
    worker = new Worker("mesh-worker.js");
    worker.onmessage = ({ data }) => {
      if (data.jobs) {
        jobs = new Set(data.jobs);
        for (const s of wanted) if (jobs.has(s)) queue.push(s); else finish(s);
        if (!busy) next();
        return;
      }
      if (data.error) console.warn("mesh worker:", data.scene, data.error);
      else importGeometry(data.data);
      finish(data.scene);
      next(); // one scene failing doesn't stop the rest
    };
    worker.onerror = (e) => { console.warn("mesh worker failed", e.message); giveUp(); };
  } catch (e) {
    giveUp();
  }
  return {
    ready: (scene) => done.has(scene) || (jobs !== null && !jobs.has(scene)),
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
