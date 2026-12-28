import "./styles.css";
import { h, icon } from "./ui/dom.js";
import { runUpdaters, scoped, card, segmented } from "./ui/controls.js";
import { store, subscribe, setUI, actions, log, batteryThresholds } from "./store.js";
import { startTray } from "./tray.js";
import { createStage } from "./scene/stage.js";
import { createMeshWorker } from "./scene/mesh-worker-client.js";
import { createGlbHeadphones, MODEL_FILE, XM4_FILE, XM4_CREDIT, XM4_FINISHES } from "./scene/xm-glb.js";
import { titleBar, deviceCard, noiseDock, viewToolbar, hotspotLayer, connectDialog, toast, toastBox, hotspotsFor } from "./ui/chrome.js";
import { soundPanel, controlsPanel, devicePanel, GESTURES } from "./ui/panels.js";
import { EXTRA_PANELS } from "./ui/extra-panels.js";
import { libertySoundPanel, libertyControlsPanel, libertyDevicePanel } from "./ui/liberty-panels.js";
import { samsungSoundPanel, samsungControlsPanel, samsungDevicePanel } from "./ui/samsung-panels.js";
import { xiaomiSoundPanel, xiaomiControlsPanel, xiaomiDevicePanel } from "./ui/xiaomi-panels.js";
import { specOf as xiaomiSpec, ACTIONS as ACTIONS_XM, LONG_ACTIONS as LONG_ACTIONS_XM } from "../protocol/xiaomi/commands.js";
import { opoSoundPanel, opoControlsPanel, opoDevicePanel } from "./ui/opo-panels.js";
import { specOf as opoSpec, ACTIONS as ACTIONS_OPO } from "../protocol/opo/commands.js";
import { jblSoundPanel, jblControlsPanel, jblDevicePanel } from "./ui/jbl-panels.js";
import { bwSoundPanel, bwControlsPanel, bwDevicePanel } from "./ui/bw-panels.js";
import { huaweiSoundPanel, huaweiControlsPanel, huaweiDevicePanel } from "./ui/huawei-panels.js";
import { nothingSoundPanel, nothingControlsPanel, nothingDevicePanel } from "./ui/nothing-panels.js";
import { ACTIONS as NT_ACTIONS } from "../protocol/nothing/commands.js";
import { googleSoundPanel, googleControlsPanel, googleDevicePanel } from "./ui/google-panels.js";
import { boseSoundPanel, boseControlsPanel, boseDevicePanel } from "./ui/bose-panels.js";
import { BUTTON_ACTIONS as JBL_ACTIONS, BUTTONS as JBL_BUTTONS } from "../protocol/jbl/commands.js";
import { specOf as huaweiSpec, TAP_ACTIONS as HW_TAPS, HOLD_ACTIONS as HW_HOLDS } from "../protocol/huawei/commands.js";
import { specOf as samsungSpec, supports as samsungSupports } from "../protocol/samsung/commands.js";
import { BUTTON_ACTIONS, BUTTONS, GESTURE_LABEL } from "../protocol/soundcore/commands.js";
import { modelInfo, isSoundcore, isSamsung, isJbl, isBw, isHuawei, isNothing, isGoogle, isBose, isOpo, isXiaomi, sceneOf, allScenes, noiseOf, batteryOf, sceneState, touchOn, fallbackSceneFor } from "./models.js";
import { bridge } from "./transports.js";
import { sonySpecOf } from "../protocol/sony-models.js";
import { homeScreen, saveThumb, thumbsToRender } from "./ui/home.js";
import { openReportDialog } from "./ui/report.js";
import { compatibilityButton, initCompatibility } from "./ui/compatibility.js";
import { supportOfDevice } from "./models.js";
import { hidSoundPanel, hidControlsPanel, hidDevicePanel } from "./ui/hid-panels.js";

const ACCENTS = {
  anc: ["#5aa9ff", "#9ad8ff"],
  ambient: ["#ffb547", "#ffe09a"],
  talk: ["#ff8a4a", "#ffc29a"],
  off: ["#aab2c3", "#e3e7ee"],
  wind: ["#6fe3cf", "#bff7ee"],
};
const TABS = [
  { id: "sound", label: "Sound", icon: "sound" },
  { id: "controls", label: "Controls", icon: "touch" },
  { id: "device", label: "Device", icon: "device" },
];
// Settings panels per driver (protocol family).
const PANEL_BUILDERS = {
  ...EXTRA_PANELS,
  sony: { sound: soundPanel, controls: controlsPanel, device: devicePanel },
  soundcore: { sound: libertySoundPanel, controls: libertyControlsPanel, device: libertyDevicePanel },
  samsung: { sound: samsungSoundPanel, controls: samsungControlsPanel, device: samsungDevicePanel },
  jbl: { sound: jblSoundPanel, controls: jblControlsPanel, device: jblDevicePanel },
  bw: { sound: bwSoundPanel, controls: bwControlsPanel, device: bwDevicePanel },
  huawei: { sound: huaweiSoundPanel, controls: huaweiControlsPanel, device: huaweiDevicePanel },
  nothing: { sound: nothingSoundPanel, controls: nothingControlsPanel, device: nothingDevicePanel },
  google: { sound: googleSoundPanel, controls: googleControlsPanel, device: googleDevicePanel },
  bose: { sound: boseSoundPanel, controls: boseControlsPanel, device: boseDevicePanel },
  xiaomi: { sound: xiaomiSoundPanel, controls: xiaomiControlsPanel, device: xiaomiDevicePanel },
  opo: { sound: opoSoundPanel, controls: opoControlsPanel, device: opoDevicePanel },
  hid: { sound: hidSoundPanel, controls: hidControlsPanel, device: hidDevicePanel },
};
const SIDEBAR_W = 452;

/* ------------------------------------------------------------------ layout */

const app = document.getElementById("app");
const stageEl = h("div.stage");
const sidebar = h("aside.sidebar.glass");
app.append(stageEl);

let stage;
let atHome = true;
const ctx = {
  store,
  toast,
  refresh: () => scheduleRender(),
  tryGesture(k, side = 1) {
    if (store.ui.explode) { setUI({ explode: false }); stage.setExplode(false); }
    stage.focus("controls");
    setTimeout(() => stage.touchFeedback(k, side), 450);
    gestureChip(k, touchEnabled(), side);
  },
};
const touchEnabled = () => touchOn(store.model, store.state);

// The scene to show for a model: its own, or a stand-in of the same kind (over-ear headphones or earbuds) while that scene
// has no builder in the stage yet (the Galaxy Buds and JBL 3D models are added separately).
function sceneFor(model) {
  const id = sceneOf(model);
  return stage.has(id) ? id : fallbackSceneFor(model);
}

stage = createStage(stageEl, {
  // Always start with the lightweight over-ear fallback. A remembered earbud model is swapped in
  // after its worker geometry arrives, rather than making startup depend on its SDF build.
  model: "overear",
  getState: () => sceneState(store.model, store.state),
  // At home the headset stands to the right of the info column; in the studio, left of the sidebar.
  sidebarWidth: () => (atHome ? (window.innerWidth > 900 ? -Math.round(window.innerWidth * 0.3) : 0) : window.innerWidth > 980 ? SIDEBAR_W + 16 : 0),
  onHover: (part) => setUI({ hoverPart: part }),
  onPick: (part) => selectHotspot(part),
  onGesture: (g, enabled, side) => gestureChip(g, enabled, side),
});
// SDF earbud geometry is expensive to create.  Keep that work in the worker and only instantiate
// a scene on this thread after its transferred geometries have landed in the cache.
// Workers draw only the home-screen pictures that aren't saved yet.
const BAKED = typeof __BAKED__ !== "undefined" ? __BAKED__ : []; // scenes whose meshes ship with the app
const missingThumbs = new Set(thumbsToRender(allScenes(), (localStorage.getItem("studio.finish") || "black") !== "black" ? ["overear"] : []));
const meshes = createMeshWorker(allScenes(), new URL("../dist/mesh-worker.js", document.baseURI), {
  thumbnails: (scene) => missingThumbs.has(scene),
  cache: typeof __BUILD_ID__ !== "undefined" ? __BUILD_ID__ : null, // meshes kept between launches of this build
  packed: (scene) => (BAKED.includes(scene) && window.native?.readAsset ? window.native.readAsset(`meshes/${scene}.bin`) : null),
});
meshes.limit(1); // one at a time in the background; a model someone is waiting for doesn't queue

// The detailed over-ear headset (glTF) loads in the background; the built-in model shows until it's ready.
const FINISH_KEY = "studio.finish";
setUI({ finish: localStorage.getItem(FINISH_KEY) || "black", modelCredit: null });
let glbHeadset = null;
// Credits of the downloaded models, by scene, for the Appearance card.
const glbCredits = {};
const showCredit = () => setUI({ modelCredit: glbCredits[sceneOf(store.model)] || null });
const creditOf = (api) => ({ ...api.credit, recolour: api.finishes.length > 1 });
const assetBuffer = (bytes) => bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
ctx.setFinish = (name) => {
  localStorage.setItem(FINISH_KEY, name);
  setUI({ finish: name });
  if (glbHeadset) { glbHeadset.setFinish(name); refreshThumbs(["overear"]); }
};
// The two detailed headsets are glTF files, read and parsed on demand. If one fails, the built-in model stays.
const GLB = {
  overear: { file: MODEL_FILE, options: () => ({ finish: store.ui.finish }), failed: "Detailed headset model not loaded, using the built-in one: " },
  "overear-xm4": { file: XM4_FILE, options: () => ({ credit: XM4_CREDIT, finishes: XM4_FINISHES }), failed: "WH-1000XM4 model not loaded, using the built-in one: " },
};
async function loadGlb(id, onStep) {
  if (!window.native?.readAsset) return;
  try {
    const bytes = await window.native.readAsset(GLB[id].file);
    onStep(0.5);
    const api = await createGlbHeadphones(assetBuffer(bytes), GLB[id].options());
    if (id === "overear") glbHeadset = api;
    stage.upgradeModel(id, api);
    glbCredits[id] = creditOf(api);
    showCredit();
  } catch (e) { log("warn", GLB[id].failed + e.message); }
}

// Getting a model ready to show: its meshes (or glTF file), then its shaders and GPU uploads. Each model is
// prepared once; `urgent` is for the one on screen, which jumps the queue.
const prepared = new Set(), preparing = new Map();
function prepare(id, urgent = false, onStep = () => {}) {
  if (urgent && !GLB[id]) meshes.get(id, true);
  let job = preparing.get(id);
  if (!job) {
    job = (async () => {
      if (GLB[id]) await loadGlb(id, (f) => onStep(f * 0.6));
      else await meshes.get(id);
      onStep(0.6);
      await stage.warm(id, undefined, (f) => onStep(0.6 + f * 0.4));
      prepared.add(id);
    })();
    preparing.set(id, job);
    job.catch(() => preparing.delete(id)); // a later pick may try again
  }
  return job;
}

// The model the page wants on screen. One that isn't ready yet shows a small loading note meanwhile.
const loadingNote = h("div.model-note.glass", { role: "status" });
function modelLoading(on) {
  document.body.classList.toggle("model-loading", on);
  loadingNote.replaceChildren(...(on ? [h("i"), "Loading 3D model…"] : []));
}
let requestedScene = null, pickTimer = 0, picked = Promise.resolve();
function applyScene(id) {
  if (requestedScene !== id || !prepared.has(id)) return;
  modelLoading(false);
  stage.setModel(id);
}
function showScene(model) {
  const id = sceneFor(model);
  requestedScene = id;
  clearTimeout(pickTimer);
  if (prepared.has(id)) return applyScene(id);
  // A moment's pause, so stepping quickly through the carousel doesn't start every model on the way.
  pickTimer = setTimeout(() => {
    modelLoading(true);
    picked = prepare(id, true).then(() => applyScene(id), (e) => {
      log("warn", `Couldn't prepare ${id}: ${e.message}`);
      if (requestedScene !== id) return;
      modelLoading(false);
      toast("Couldn't load the 3D view for this model", "warn");
    });
  }, 60);
}
// Pictures of each headset for the home screen, rendered from the 3D models themselves.
function idle() {
  return new Promise((resolve) => {
    if ("requestIdleCallback" in window) requestIdleCallback(resolve, { timeout: 1200 });
    else setTimeout(resolve, 0);
  });
}
function bitmapToWebp(bitmap) {
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width; canvas.height = bitmap.height;
  canvas.getContext("2d").drawImage(bitmap, 0, 0);
  bitmap.close?.();
  return canvas.toDataURL("image/webp", 0.9);
}
// The detailed glTF headsets can't go to the worker: their pictures are drawn on this thread.
const MAIN_THREAD_THUMBS = ["overear", "overear-xm4"];
async function drawThumb(id) {
  try {
    const bitmap = MAIN_THREAD_THUMBS.includes(id) ? null : await meshes.thumbnail(id);
    saveThumb(id, bitmap ? bitmapToWebp(bitmap) : stage.snapshot(id, MAIN_THREAD_THUMBS.includes(id) ? undefined : { width: 280, height: 200 }));
  } catch (e) { log("warn", `Couldn't render the ${id} picture: ${e.message}`); }
}
// Redraw pictures later (a new finish): wait for an idle slice so the UI never stutters.
async function refreshThumbs(ids = allScenes()) {
  for (const id of ids) {
    await meshes.get(id);
    await idle();
    await drawThumb(id);
    home.refresh();
  }
}

const tabBar = h("nav.tabs");
const tabInk = h("span.tab-ink");
tabBar.appendChild(tabInk);
const panelsWrap = h("div.panels");
let panels = {};
const tabButtons = {};
for (const t of TABS) {
  const b = h("button.tab", { type: "button", dataset: { tab: t.id } }, icon(t.icon, 16), h("span", {}, t.label));
  b.addEventListener("click", () => selectTab(t.id));
  tabBar.appendChild(b);
  tabButtons[t.id] = b;
}
sidebar.append(tabBar, panelsWrap);

const connect = connectDialog();
async function connectTo(target) {
  const ok = await actions.connect(target);
  if (ok === false && store.conn.error) toast(store.conn.error, "err", 5200);
}
const home = homeScreen({
  onReport: () => openReportDialog(toast),
  onConnect: (t) => { home.hide(); connectTo(t); },
  onForget: (id) => actions.forget(id),
  onAdd: () => { home.hide(); connect.open(); },
  onDemo: (model) => { home.hide(); connectTo({ kind: "demo", model, name: `${modelInfo(model).name} (demo)` }); },
  onPreview: () => home.hide(),
  onShowcase: (model) => showScene(model),
  onVisible: (open) => {
    atHome = open;
    stage.setShowcase(open);
    if (!open) showScene(store.model); // back to the headset the studio is set up for
  },
});
const gesture = h("div.gesture-chip");
const dockSlot = h("div.dock-slot");
const hotspotSlot = h("div.hotspot-slot");

// Everything that differs between the two headsets is rebuilt when the model changes.
let modelScope = null, builtModel = null, hotspots = null, started = false;
function buildForModel() {
  const model = store.model;
  if (model === builtModel) return;
  builtModel = model;
  if (modelScope) modelScope.dispose();
  if (hotspots) hotspots.dispose();
  modelScope = scoped(() => {
    panelsWrap.innerHTML = "";
    panels = {};
    for (const t of TABS) {
      panels[t.id] = PANEL_BUILDERS[modelInfo(model).driver][t.id](ctx);
      panels[t.id].dataset.tab = t.id;
      if (t.id === "device") {
        if (window.native?.trayState) panels[t.id].appendChild(batteryAlertCard());
        panels[t.id].appendChild(reportCard());
      }
      panelsWrap.appendChild(panels[t.id]);
    }
    dockSlot.innerHTML = "";
    if (modelInfo(model).noise.length) dockSlot.appendChild(noiseDock(model)); // some models have no noise control
  });
  hotspots = hotspotLayer(stage, selectHotspot, model);
  hotspotSlot.appendChild(hotspots);
  if (started) showScene(model); // at launch the home screen picks the model
  document.body.dataset.model = model;
  document.body.dataset.driver = modelInfo(model).driver;
  document.body.dataset.scene = sceneOf(model);
  showCredit();
  lastMode = null;
  if (store.ui.tab) selectTab(store.ui.tab, { focus: false });
}

app.append(
  titleBar({ onHome: () => (home.open ? home.hide() : home.show()) }),
  h("div.top-left", {}, deviceCard({ openConnect: connect.open })),
  dockSlot,
  viewToolbar(stage, { onHome: () => home.show() }),
  sidebar,
  hotspotSlot,
  gesture,
  toastBox,
  loadingNote,
  h("div.drop-hint", {}, icon("upload", 28), h("b", {}, "Drop a .glb to use your own model")),
  home.el,
);
document.documentElement.style.setProperty("--sidebar-w", SIDEBAR_W + "px");

// The noise dock is centred under the stage, but in a narrower window that puts it under the
// view toolbar: slide it right until it clears the toolbar.
function placeDock() {
  const dock = dockSlot.querySelector(".dock"), bar = app.querySelector(".toolbar");
  if (!dock || !bar) return;
  dock.style.left = "";
  const t = bar.getBoundingClientRect(), d = dock.getBoundingClientRect();
  const min = t.right + 14;
  if (d.left < min) dock.style.left = `${min + d.width / 2}px`;
}
const dockFit = new ResizeObserver(placeDock);
new MutationObserver(() => { dockFit.disconnect(); const d = dockSlot.querySelector(".dock"); if (d) dockFit.observe(d); placeDock(); })
  .observe(dockSlot, { childList: true });
addEventListener("resize", placeDock);

/** The first time a model connects, say so if nobody has tested it on a real one. */
function supportNotice(model) {
  const s = supportOfDevice(model, store.conn), key = "studio.supportSeen." + model;
  if (s.level === "verified" || localStorage.getItem(key) === s.level) return;
  localStorage.setItem(key, s.level);
  toast(`${s.label}: ${s.hint}`, "warn", 8000);
}

function batteryAlertCard() {
  return card("Low battery alert", "battery", { id: "card-alert" },
    h("p.hint", {}, "Get one alert when a connected headset reaches this level. For earbuds, the lower active bud counts."),
    segmented({
      options: batteryThresholds.map(value => ({ value, label: value ? value + "%" : "Off" })),
      get: () => store.ui.lowBattery, set: actions.setLowBattery,
    }),
    h("p.hint", {}, "Right-click the Headset Studio icon in the Windows system tray for quick controls. Choose Hide to tray to keep alerts on while the window is hidden."));
}

// Shared by every driver: send what the app learned about this headset to the project.
function reportCard() {
  const M = modelInfo(store.model);
  return card("Help improve support", "info", { id: "card-report" },
    h("p.hint", {}, supportOfDevice(store.model, store.conn).level === "verified"
      ? "Something not working on your headset? Send a report with what the app sees, so it can be fixed."
      : `${supportOfDevice(store.model, store.conn).label}: ${supportOfDevice(store.model, store.conn).hint} A report from you helps make it work fully.`),
    h("div.btn-row", {}, compatibilityButton(),
      h("button.btn.ghost.sm", { type: "button", onclick: () => openReportDialog(toast) }, icon("send", 14), "Report my device")));
}

/* ------------------------------------------------------------------ behaviour */

function selectTab(id, { focus = true } = {}) {
  setUI({ tab: id });
  for (const [k, p] of Object.entries(panels)) p.classList.toggle("active", k === id);
  for (const [k, b] of Object.entries(tabButtons)) b.classList.toggle("on", k === id);
  const b = tabButtons[id];
  tabInk.style.width = b.offsetWidth + "px";
  tabInk.style.transform = `translateX(${b.offsetLeft}px)`;
  panelsWrap.scrollTop = 0;
  if (focus && !store.ui.explode) stage.focus(id);
  requestAnimationFrame(() => scheduleRender());
}

function selectHotspot(part) {
  const hs = hotspotsFor(store.model)[part];
  if (!hs) return;
  selectTab(hs.tab, { focus: !store.ui.explode });
  const el = document.getElementById(hs.card);
  if (el) {
    setTimeout(() => {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      el.classList.remove("flash");
      void el.offsetWidth;
      el.classList.add("flash");
    }, 60);
  }
}

let chipTimer = 0;
const TAP_GLYPH = { single: "•", double: "◉", triple: "⁂", long: "✋" };
function gestureChip(kind, enabled, side = 1) {
  if (isBw(store.model) || isGoogle(store.model) || isBose(store.model) || modelInfo(store.model).driver === "hid") return; // no touch gestures to show for these yet
  let g = GESTURES[kind];
  if (isSoundcore(store.model)) {
    const slot = BUTTONS.findIndex((b) => b.gesture === kind && b.side === side);
    if (slot < 0) return;
    const act = BUTTON_ACTIONS.find((a) => a.code === store.state.buttons[slot]);
    g = { icon: TAP_GLYPH[kind], label: `${side ? "Right" : "Left"} · ${GESTURE_LABEL[kind]}`, action: act ? act.label : "Nothing" };
  }
  let offText = isSoundcore(store.model) ? "Touch lock is on" : "Touch panel is turned off";
  if (isSamsung(store.model)) {
    // Samsung's fixed gestures (tap = play/pause, double = next, triple = previous) and the configurable touch-and-hold.
    const st = store.state, spec = samsungSpec(store.model);
    const held = spec.touchActions.find((a) => a.key === (side ? st.touchR : st.touchL));
    const fixed = { single: ["Play / pause", "gestureSingle"], double: ["Next track", "gestureDouble"], triple: ["Previous track", "gestureTriple"], long: [held ? held.label : "Not set", "gestureHold"] }[kind];
    if (!fixed) return;
    g = { icon: TAP_GLYPH[kind], label: `${side ? "Right" : "Left"} · ${{ single: "Single tap", double: "Double tap", triple: "Triple tap", long: "Touch and hold" }[kind]}`, action: fixed[0] };
    if (samsungSupports(spec, "advTouch") && st[fixed[1]] === false) { enabled = false; offText = "This gesture is turned off"; } else offText = "Touch lock is on";
  }
  if (isHuawei(store.model)) {
    // Huawei: double tap, triple tap, touch and hold (noise control) and the swipe along the stem; there is no single tap.
    const st = store.state, spec = huaweiSpec(store.model);
    const name = (list, k) => (list.find((a) => a.key === k) || { label: "Not set" }).label;
    const sideKey = side ? "R" : "L";
    const picks = {
      double: ["Double tap", spec.features.has("double") ? name(HW_TAPS, st["double" + sideKey]) : "Not available"],
      triple: ["Triple tap", spec.features.has("triple") ? name(HW_TAPS, st["triple" + sideKey]) : "Not available"],
      long: ["Touch and hold", spec.features.has("hold") ? name(HW_HOLDS, st["hold" + sideKey]) : "Not available"],
    }[kind];
    if (!picks) return;
    g = { icon: TAP_GLYPH[kind], label: `${side ? "Right" : "Left"} · ${picks[0]}`, action: picks[1] };
    offText = "Not available on this model";
  }
  if (isNothing(store.model)) {
    // Nothing / CMF: a single pinch always plays or pauses; double, triple and hold are the gestures the model lets you set.
    const st = store.state, t = { double: "tap2", triple: "tap3", long: "hold" }[kind];
    const side2 = side ? "R" : "L";
    const label = { single: "Pinch", double: "Double pinch", triple: "Triple pinch", long: "Pinch and hold" }[kind];
    const fallback = { single: "Play / pause", double: "Next track", triple: "Previous track", long: "Noise control" }[kind];
    const key = t ? `g${side2}${t}` : null;
    const act = key && store.known && store.known.has(key) ? NT_ACTIONS.find((a) => a.key === st[key]) : null;
    g = { icon: TAP_GLYPH[kind], label: `${side ? "Right" : "Left"} · ${label}`, action: act ? act.label : fallback };
  }
  if (isXiaomi(store.model)) {
    // Xiaomi / Redmi: what the earbuds are set to, or the usual defaults where the model has no setting for the gesture.
    const st = store.state, spec = xiaomiSpec(store.model);
    const has = spec.touch.find((x) => x.type === kind);
    const sd = side ? "R" : "L";
    const key = st.gestures[`${kind}.${sd}`];
    const list = kind === "long" ? LONG_ACTIONS_XM : ACTIONS_XM;
    const fallback = { single: "Play / pause", double: "Play / pause", triple: side ? "Next track" : "Previous track", long: "Voice assistant" }[kind];
    const label = { single: "Tap", double: "Double tap", triple: "Triple tap", long: "Touch and hold" }[kind];
    g = { icon: TAP_GLYPH[kind], label: `${side ? "Right" : "Left"} · ${label}`, action: has && key ? (list.find((a) => a.key === key) || {}).label || fallback : fallback };
  }
  if (isOpo(store.model)) {
    // Realme / OnePlus: what the earbuds are set to, or the usual defaults where the model has no setting for the gesture.
    const st = store.state, spec = opoSpec(store.model);
    const type = { single: "single", double: "double", triple: "triple", long: "hold" }[kind];
    const sd = spec.sides[Math.min(side ? 1 : 0, spec.sides.length - 1)];
    const key = st.gestures[`${sd.key}.${type}`];
    const fallback = { single: "Play / pause", double: "Play / pause", triple: "Next track", long: spec.cycle ? "Switch noise control" : "Voice assistant" }[kind];
    const label = { single: "Tap", double: "Double tap", triple: "Triple tap", long: "Touch and hold" }[kind];
    g = { icon: TAP_GLYPH[kind], label: `${spec.sides.length > 1 ? (side ? "Right" : "Left") + " · " : ""}${label}`, action: key && ACTIONS_OPO[key] ? ACTIONS_OPO[key].label : fallback };
  }
  if (isJbl(store.model)) {
    // JBL: the multi-function button's actions where the model lets you set them, otherwise the usual press actions.
    const st = store.state, b = { single: JBL_BUTTONS[0], double: JBL_BUTTONS[1], triple: JBL_BUTTONS[2], long: JBL_BUTTONS[3] }[kind];
    if (!b) return;
    const act = JBL_ACTIONS.find((a) => a.code === st[b.key]);
    const fallback = { single: "Play / pause", double: "Next track", triple: "Previous track", long: "Voice assistant" }[kind];
    g = { icon: TAP_GLYPH[kind], label: b.label, action: modelInfo(store.model).kind === "earbuds" ? fallback : act ? act.label : fallback };
  }
  if (!g) return;
  gesture.innerHTML = "";
  gesture.append(h("span.gc-glyph", {}, g.icon), h("div", {}, h("b", {}, g.label), h("small", {}, enabled ? g.action : offText)));
  gesture.classList.toggle("off", !enabled);
  gesture.classList.add("show");
  clearTimeout(chipTimer);
  chipTimer = setTimeout(() => gesture.classList.remove("show"), 1800);
}

/* ------------------------------------------------------------------ store → view */

let pending = false;
function scheduleRender() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => { pending = false; runUpdaters(store); });
}

let lastStatus = "idle";
let lastMode = null;
subscribe((st, keys, source) => {
  if (keys.includes("model")) buildForModel();
  scheduleRender();
  const s = st.state;
  const mode = noiseOf(st.model, s);
  if (mode !== lastMode) {
    lastMode = mode;
    const [a, b] = ACCENTS[mode] || ACCENTS.anc;
    document.documentElement.style.setProperty("--accent", a);
    document.documentElement.style.setProperty("--accent-2", b);
    stage.setAccent(a);
    panels.sound && panels.sound.querySelector(".eq-editor") && requestAnimationFrame(() => runUpdaters(store));
  }
  const c = st.conn;
  const bat = batteryOf(st.model, s);
  stage.setLive(c.status === "connected");
  stage.hp.setMicGlow(isJbl(st.model) ? s.noise === "ambient" || s.noise === "talk" : isHuawei(st.model) || isNothing(st.model) ? s.noise === "ambient" : isSamsung(st.model) || isOpo(st.model) || isXiaomi(st.model) ? s.noise === "ambient" : isSoundcore(st.model) ? s.ambient === "transparency" : s.s2c || (s.noiseMode === "ambient" && s.focusVoice));
  if (c.status === "connecting") stage.hp.setLed("pairing", "#3a8cff");
  else if (c.status === "connected") stage.hp.setLed(bat.charging ? "charging" : "connected", bat.charging ? "#ff9a3a" : bat.pct != null && bat.pct <= 10 ? "#ff4040" : isSoundcore(st.model) || isSamsung(st.model) || isJbl(st.model) || isBw(st.model) || isHuawei(st.model) || isNothing(st.model) || isGoogle(st.model) || isBose(st.model) || isOpo(st.model) || isXiaomi(st.model) ? "#f4f6ff" : "#3a8cff");
  else stage.hp.setLed("off");

  if (c.status !== lastStatus) {
    if (c.status === "connected") {
      stage.celebrate();
      toast(c.kind === "demo" ? `Demo ${modelInfo(st.model).name} connected` : `Connected to ${c.name}`);
      if (c.kind !== "demo") supportNotice(st.model);
    }
    if (lastStatus === "connected" && c.status === "idle" && c.error) toast(c.error, "warn", 4200);
    lastStatus = c.status;
  }
  // Visual reactions to specific setting changes.
  if (source !== "ui" && keys.includes("touchPanel") && s.touchPanel) stage.touchFeedback("tap");
  if (source !== "ui" && keys.includes("touchLock") && !s.touchLock) stage.touchFeedback("single", 1);
  if (source === "device" && keys.includes("protocol") && s.protocol === "v1" && !sonySpecOf(store.model)) // models with their own table are supported
    toast("This headset uses Sony's older protocol, so some settings may not work. Device → Report my device helps add support.", "warn", 7000);
  if (keys.includes("eqBass") && s.eqBass > 0) stage.hp.thump(Math.min(1, s.eqBass / 10));
});

/* ------------------------------------------------------------------ input */

window.addEventListener("keydown", (e) => {
  if (e.target.closest?.("input, textarea")) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if (home.open && k !== "escape") return; // the home screen has its own keys
  if (["1", "2", "3"].includes(k)) selectTab(TABS[+k - 1].id);
  else if (k === "n") {
    const order = ["jbl", "huawei", "nothing", "google", "bose", "opo", "xiaomi", "hid"].includes(modelInfo(store.model).driver) ? modelInfo(store.model).noise.map((n) => n.value) : ["anc", "ambient", "off"];
    if (order.length) actions.setNoiseMode(order[(order.indexOf(noiseOf(store.model, store.state)) + 1) % order.length]);
  } else if (k === "e") { setUI({ explode: !store.ui.explode }); stage.setExplode(store.ui.explode); }
  else if (k === "r") stage.resetView();
  else if (k === "escape") { connect.close(); home.hide(); }
});

let dragDepth = 0;
window.addEventListener("dragenter", (e) => { e.preventDefault(); dragDepth++; document.body.classList.add("dragging-file"); });
window.addEventListener("dragleave", () => { if (--dragDepth <= 0) { dragDepth = 0; document.body.classList.remove("dragging-file"); } });
window.addEventListener("dragover", (e) => e.preventDefault());
window.addEventListener("drop", async (e) => {
  e.preventDefault();
  dragDepth = 0;
  document.body.classList.remove("dragging-file");
  const f = [...(e.dataTransfer?.files || [])].find((x) => /\.(glb|gltf)$/i.test(x.name));
  if (!f) { toast("Drop a .glb file", "warn"); return; }
  try { toast(`Loaded ${await stage.loadModelFile(f)}`); setUI({ customModel: true }); } catch (err) { toast("Couldn't load that model: " + err.message, "err", 4000); }
});

/* ------------------------------------------------------------------ start */

buildForModel();
selectTab("sound", { focus: false });
runUpdaters(store);
log("info", "Headset Studio ready. Settings change the 3D preview until a headset is connected.");

// Start on the home screen: the headsets this PC has used before, one click to connect.
home.show();
initCompatibility();
started = true;

// The loading screen (markup in index.html, splash.js keeps it going before this script runs) waits only for the
// model the home screen opens on. Every other model is prepared afterwards, quietly and one at a time.
const splash = document.getElementById("splash");
const splashUI = window.splashUI || { progress() {}, onSkip() {}, done() {}, stop() {} };
const splashStart = performance.now();
let splashGone = false;
function hideSplash() {
  if (!splash || splashGone) return;
  splashGone = true;
  splashUI.done();
  const wait = Math.max(0, 600 - (performance.now() - splashStart));
  setTimeout(() => {
    app.inert = false;
    splash.classList.add("out");
    setTimeout(() => { splashUI.stop(); splash.remove(); }, 750);
    prepareTheRest();
  }, wait);
}

async function prepareTheRest() {
  const rest = allScenes().filter((id) => stage.has(id));
  const order = [...rest.filter((id) => !GLB[id]), ...rest.filter((id) => GLB[id])];
  await new Promise((r) => setTimeout(r, 1000)); // let the home screen settle first
  for (const id of order) {
    await picked; // the model being waited for goes first
    await idle();
    try {
      await prepare(id);
      if (!missingThumbs.has(id)) continue;
      await idle();
      await drawThumb(id);
      home.thumbReady(id);
    } catch (e) { log("warn", `Couldn't prepare ${id}: ${e.message}`); }
  }
}

app.inert = true; // nothing behind the loading screen should be focused or read out
splashUI.onSkip(hideSplash);
setTimeout(hideSplash, 45000); // never keep the app hidden behind the splash
splashUI.progress(0.15, "Loading the 3D view…");
const firstScene = requestedScene || sceneFor(store.model);
picked = prepare(firstScene, true, (f) => splashUI.progress(0.15 + f * 0.8, f >= 0.6 ? "Preparing the graphics…" : null))
  .catch((e) => log("warn", `Couldn't prepare ${firstScene}: ${e.message}`))
  .finally(() => {
    applyScene(firstScene);
    requestAnimationFrame(() => requestAnimationFrame(hideSplash)); // after its first frame
  });

// Warm up the bridge in the background so the first Connect is fast.
if (bridge.available) bridge.start().catch((e) => log("warn", "Bridge: " + e.message));

// A new version was downloaded in the background: offer to restart into it.
if (window.native?.trayState) startTray({ store, subscribe, actions, native: window.native, toast });

if (window.native && window.native.onUpdate) {
  window.native.onUpdate(({ state, version }) => {
    if (state !== "ready") return;
    document.querySelector(".update-bar")?.remove();
    const bar = h("div.update-bar.glass", {},
      icon("sparkle", 16),
      h("span", {}, `Headset Studio ${version} is ready.`),
      h("button.btn.primary.sm", { type: "button", onclick: () => window.native.installUpdate() }, "Restart to update"),
      h("button.icon-btn.sm", { type: "button", title: "Later (installs when you quit)", onclick: () => bar.remove() }, icon("x", 14)));
    document.body.appendChild(bar);
    requestAnimationFrame(() => bar.classList.add("in"));
  });
}

// Handy for poking at the app from DevTools (Ctrl+Shift+I).
window.xm6 = { store, actions, stage, selectTab, setUI, home, prepared };
