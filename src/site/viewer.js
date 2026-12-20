// The website's live 3D viewer: the app's own stage and models, running in the browser.
// Built into site/viewer.js by scripts/build-site.mjs.
import { SHOWCASE } from "./showcase.js";
import { createStage, STAGE_SCENES } from "../renderer/scene/stage.js";
import { createGlbHeadphones, XM4_CREDIT, XM4_FINISHES } from "../renderer/scene/xm-glb.js";
import { loadMesh } from "./load-mesh.js";
import { MODELS, sceneState } from "../renderer/models.js";
import { DEFAULT_STATE } from "../protocol/session.js";
import { DEFAULT_STATE as SC_DEFAULT } from "../protocol/soundcore/session.js";

// The devices the picker offers: a brand row, then that brand's models. To add one, add its id here (the key
// of its MODELS entry). An id with no MODELS entry yet is skipped, so this list can run ahead of the catalogue.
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

const idle = () => new Promise((r) => (window.requestIdleCallback ? requestIdleCallback(() => r(), { timeout: 500 }) : setTimeout(r, 60)));
const t0 = performance.now();
const log = DEBUG ? (...a) => console.log("[viewer]", Math.round(performance.now() - t0), ...a) : () => {};

function init(root) {
  const canvasBox = root.querySelector(".viewer-canvas");
  const brandsEl = root.querySelector(".viewer-brands");
  const tabs = root.querySelector(".viewer-tabs");
  const comparison = document.querySelector(".viewer-comparison");
  const info = root.querySelector(".viewer-info");
  const chip = root.querySelector(".viewer-chip");
  const status = root.querySelector(".viewer-status");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // The catalogue is already ranked. Reuse its cards for every model in a group.
  const cards = new Map();
  for (const card of document.querySelectorAll(".device[data-ids]")) {
    for (const id of card.dataset.ids.split(" ")) cards.set(id, card);
  }
  const groups = SHOWCASE.map((g) => ({
    brand: g.brand,
    ids: g.ids.filter((id) => cards.has(id) && STAGE_SCENES.has(MODELS[id].scene))
      .sort((a, b) => cards.get(a).dataset.rank - cards.get(b).dataset.rank),
  })).filter((g) => g.ids.length);
  const all = groups.flatMap((g) => g.ids);
  const groupOf = (id) => groups.find((g) => g.ids.includes(id));
  const lastOf = {}; // brand -> the model last shown for it

  // Keep the initial scene in sync with the preloaded XM5 mesh used for the XM6.
  let model = all.includes("xm6") ? "xm6" : all[0];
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
  let visible = true;
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(root);
  let chipTimer = 0;
  const stage = createStage(canvasBox, {
    model: MODELS[model].scene,
    getState,
    zoom: false,
    maxPixelRatio: 1.5,
    transition: true,
    precompile: true,
    isVisible: () => visible,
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
    const details = cards.get(model)?.querySelector(".comparison")?.cloneNode(true);
    if (details && comparison) {
      details.open = !!comparison.querySelector("details[open]");
      details.querySelector("summary").removeAttribute("aria-controls");
      details.querySelector(".control-count").prepend(MODELS[model].name + " · ");
      comparison.replaceChildren(details);
    }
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
  // A scene is "ready" once its geometry exists and its shaders and textures are on the GPU, so showing it
  // never stalls a frame. The scene the stage starts on is ready from the start.
  const initialScene = MODELS[model].scene;
  const warmDone = new Set([initialScene]);
  const preparing = new Map();
  const isReady = (scene) => warmDone.has(scene);
  const prepare = (scene) => {
    if (isReady(scene)) return Promise.resolve();
    if (!preparing.has(scene)) {
      preparing.set(scene, (async () => {
        await loadMesh(scene);
        try { await stage.warm(scene); } catch (e) { console.warn("warm", scene, e); }
        warmDone.add(scene);
        log("ready", scene);
      })().finally(() => preparing.delete(scene)));
    }
    return preparing.get(scene);
  };

  // Give an intentional hover or keyboard focus a head start. Avoid
  // speculative downloads on slow or metered connections.
  const connection = navigator.connection;
  if (!connection?.saveData && !/2g/.test(connection?.effectiveType)) {
    let timer;
    const cancel = () => clearTimeout(timer);
    const anticipate = (e) => {
      cancel();
      const b = e.target.closest("button");
      if (!b || e.pointerType === "touch") return;
      const { id, brand } = b.dataset;
      const next = id || lastOf[brand] || groups.find((g) => g.brand === brand)?.ids[0];
      if (!next || next === model) return;
      timer = setTimeout(() => {
        if (visible && !preparing.size) prepare(MODELS[next].scene).catch(console.warn);
      }, 160);
    };
    const picker = root.querySelector(".viewer-picker");
    picker.addEventListener("pointerover", anticipate);
    picker.addEventListener("focusin", anticipate);
    for (const event of ["pointerout", "focusout", "click"]) picker.addEventListener(event, cancel);
  }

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
    loadDetail(scene);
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

  // Keep the built-in model interactive during the optional detail upgrade.
  const detailed = new Set();
  async function loadDetail(scene) {
    if (detailed.has(scene) || !["overear", "overear-xm4"].includes(scene)) return;
    detailed.add(scene);
    const xm4 = scene === "overear-xm4";
    try {
      const response = await fetch(xm4 ? "models/xm4.glb" : "models/xm5.glb");
      if (!response.ok) throw new Error(response.status);
      const opts = xm4 ? { credit: XM4_CREDIT, finishes: XM4_FINISHES } : { finish: "black" };
      const api = await createGlbHeadphones(await response.arrayBuffer(), { dracoPath: "draco/", ...opts });
      await idle();
      await stage.warm(scene, api);
      stage.upgradeModel(scene, api);
      warmDone.add(scene);
      log("glb installed", scene);
    } catch (error) {
      detailed.delete(scene);
      console.warn("Detailed model", scene, error);
    }
  }
  status.textContent = "Drag to turn · click a part · tap the touch panel";
  loadDetail(initialScene);

  if (DEBUG) window.__viewer = { stage, select, createGlbHeadphones, prepare, isReady, root };
  log("init done");
}

// main.js loads this bundle as the viewer approaches the screen.
const root = document.getElementById("viewer");
if (root) {
  try { init(root); } catch (e) { root.classList.add("failed"); console.error(e); }
}
