import "./styles.css";
import { h, icon } from "./ui/dom.js";
import { runUpdaters, scoped, card } from "./ui/controls.js";
import { store, subscribe, setUI, actions, log } from "./store.js";
import { createStage } from "./scene/stage.js";
import { createMeshWorker } from "./scene/mesh-worker-client.js";
import { createGlbHeadphones, MODEL_FILE, XM4_FILE, XM4_CREDIT, XM4_FINISHES } from "./scene/xm-glb.js";
import { titleBar, deviceCard, noiseDock, viewToolbar, hotspotLayer, connectDialog, toast, toastBox, hotspotsFor } from "./ui/chrome.js";
import { soundPanel, controlsPanel, devicePanel, GESTURES } from "./ui/panels.js";
import { libertySoundPanel, libertyControlsPanel, libertyDevicePanel } from "./ui/liberty-panels.js";
import { samsungSoundPanel, samsungControlsPanel, samsungDevicePanel } from "./ui/samsung-panels.js";
import { specOf as samsungSpec, supports as samsungSupports } from "../protocol/samsung/commands.js";
import { BUTTON_ACTIONS, BUTTONS, GESTURE_LABEL } from "../protocol/soundcore/commands.js";
import { MODELS, modelInfo, isSoundcore, isSamsung, sceneOf, allScenes, noiseOf, batteryOf, sceneState, touchOn, SCENE_FALLBACK } from "./models.js";
import { bridge } from "./transports.js";
import { homeScreen, saveThumb, thumbsToRender } from "./ui/home.js";
import { openReportDialog } from "./ui/report.js";
import { updateDevice } from "./devices.js";

const ACCENTS = {
  anc: ["#5aa9ff", "#9ad8ff"],
  ambient: ["#ffb547", "#ffe09a"],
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
  sony: { sound: soundPanel, controls: controlsPanel, device: devicePanel },
  soundcore: { sound: libertySoundPanel, controls: libertyControlsPanel, device: libertyDevicePanel },
  samsung: { sound: samsungSoundPanel, controls: samsungControlsPanel, device: samsungDevicePanel },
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

// The scene to show for a model: its own, or SCENE_FALLBACK while that scene has no builder in the stage yet
// (the Galaxy Buds 3D models are added separately).
function sceneFor(model) {
  const id = sceneOf(model);
  return stage.has(id) ? id : SCENE_FALLBACK;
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
const meshes = createMeshWorker(allScenes(), new URL("../dist/mesh-worker.js", document.baseURI), { thumbnails: true });
let requestedScene = stage.has(sceneOf(store.model)) ? sceneOf(store.model) : SCENE_FALLBACK;
function showScene(model) {
  const id = sceneFor(model);
  requestedScene = id;
  meshes.get(id).then(() => {
    if (requestedScene === id) stage.setModel(id);
  }).catch((e) => log("warn", `Couldn't prepare ${id}: ${e.message}`));
}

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
// Pictures of each headset for the home screen, rendered from the 3D models themselves.
function idle() {
  return new Promise((resolve) => {
    if ("requestIdleCallback" in window) requestIdleCallback(resolve, { timeout: 1200 });
    else setTimeout(resolve, 0);
  });
}
let thumbsStarted = false;
async function refreshThumbs(ids = allScenes()) {
  // Thumbnail rendering is deliberately post-splash and serial: workers make the meshes, then
  // the UI only pays for a small off-screen WebGL render in an idle slice.
  for (const id of ids) {
    await meshes.get(id);
    await idle();
    try {
      const bitmap = await meshes.thumbnail(id);
      if (bitmap) {
        const canvas = document.createElement("canvas");
        canvas.width = bitmap.width; canvas.height = bitmap.height;
        canvas.getContext("2d").drawImage(bitmap, 0, 0);
        saveThumb(id, canvas.toDataURL("image/webp", 0.9));
        bitmap.close?.();
      } else saveThumb(id, stage.snapshot(id, { width: 280, height: 200 })); // worker fallback
      home.refresh();
    } catch (e) { log("warn", `Couldn't render the ${id} picture: ${e.message}`); }
  }
}
// Pictures still to draw this launch (none on most launches: they're kept between runs).
const pendingThumbs = thumbsToRender(allScenes());
// The detailed glTF headsets can't go to the worker, and their first picture compiles every material
// (over a second). Draw those behind the splash, so the app never freezes right after it appears.
const MAIN_THREAD_THUMBS = ["overear", "overear-xm4"];
function drawMainThreadThumbs() {
  for (const id of MAIN_THREAD_THUMBS) {
    if (!pendingThumbs.includes(id)) continue;
    try { saveThumb(id, stage.snapshot(id)); } catch (e) { log("warn", `Couldn't render the ${id} picture: ${e.message}`); }
  }
}
function startThumbs() {
  if (thumbsStarted) return;
  thumbsStarted = true;
  refreshThumbs(pendingThumbs.filter((id) => !MAIN_THREAD_THUMBS.includes(id)));
}
// Loading screen (markup lives in index.html so it shows before this script runs).
const splash = document.getElementById("splash");
const splashStart = performance.now();
function splashStatus(text, pct) {
  if (!splash) return;
  splash.querySelector(".sp-status").textContent = text;
  if (pct != null) splash.style.setProperty("--sp-progress", pct + "%");
}
let splashGone = false;
function hideSplash() {
  if (!splash || splashGone) return;
  splashGone = true;
  splashStatus("Ready", 100);
  const wait = Math.max(0, 900 - (performance.now() - splashStart));
  setTimeout(() => { splash.classList.add("out"); setTimeout(() => { splash.remove(); startThumbs(); }, 700); }, wait);
}
setTimeout(hideSplash, 8000); // never keep the app hidden behind the splash

if (window.native && window.native.readAsset) {
  splashStatus("Loading 3D headset…", 35);
  window.native.readAsset(MODEL_FILE)
    .then((bytes) => { splashStatus("Preparing materials…", 70); return createGlbHeadphones(assetBuffer(bytes), { finish: store.ui.finish }); })
    .then((api) => { glbHeadset = api; stage.upgradeModel("overear", api); glbCredits.overear = creditOf(api); showCredit(); })
    .catch((e) => log("warn", "Detailed headset model not loaded, using the built-in one: " + e.message))
    .finally(() => {
      splashStatus("Preparing detailed models…", 90);
      // Parsing the optional XM4 glTF can still take a frame or two. Keep it behind the
      // startup curtain; the thumbnail queue starts only after this curtain is gone.
      loadXm4().finally(() => { drawMainThreadThumbs(); home.refresh(); requestAnimationFrame(() => requestAnimationFrame(hideSplash)); });
    });
  // The WH-1000XM4 has its own model; it loads after the app is showing.
  function loadXm4() {
    return window.native.readAsset(XM4_FILE)
      .then((bytes) => createGlbHeadphones(assetBuffer(bytes), { credit: XM4_CREDIT, finishes: XM4_FINISHES }))
      .then((api) => { stage.upgradeModel("overear-xm4", api); glbCredits["overear-xm4"] = creditOf(api); showCredit(); if (thumbsStarted) refreshThumbs(["overear-xm4"]); })
      .catch((e) => log("warn", "WH-1000XM4 model not loaded, using the built-in one: " + e.message));
  }
} else {
  requestAnimationFrame(hideSplash);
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
let modelScope = null, builtModel = null, hotspots = null;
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
      if (t.id === "device") panels[t.id].appendChild(reportCard());
      panelsWrap.appendChild(panels[t.id]);
    }
    dockSlot.innerHTML = "";
    dockSlot.appendChild(noiseDock(model));
  });
  hotspots = hotspotLayer(stage, selectHotspot, model);
  hotspotSlot.appendChild(hotspots);
  showScene(model);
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

// Shared by every driver: send what the app learned about this headset to the project.
function reportCard() {
  const M = modelInfo(store.model);
  return card("Help improve support", "info", { id: "card-report" },
    h("p.hint", {}, M.status === "verified"
      ? "Something not working on your headset? Send a report with what the app sees, so it can be fixed."
      : `Support for this headset is experimental. A report from you helps make it work fully.`),
    h("button.btn.ghost.sm", { type: "button", onclick: () => openReportDialog(toast) }, icon("send", 14), "Report my device"));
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
  stage.hp.setMicGlow(isSamsung(st.model) ? s.noise === "ambient" : isSoundcore(st.model) ? s.ambient === "transparency" : s.s2c || (s.noiseMode === "ambient" && s.focusVoice));
  if (c.status === "connecting") stage.hp.setLed("pairing", "#3a8cff");
  else if (c.status === "connected") stage.hp.setLed(bat.charging ? "charging" : "connected", bat.charging ? "#ff9a3a" : bat.pct != null && bat.pct <= 10 ? "#ff4040" : isSoundcore(st.model) || isSamsung(st.model) ? "#f4f6ff" : "#3a8cff");
  else stage.hp.setLed("off");

  if (c.status === "connected" && c.deviceId) rememberLive(c.deviceId, st.model, s);

  if (c.status !== lastStatus) {
    if (c.status === "connected") {
      stage.celebrate();
      toast(c.kind === "demo" ? `Demo ${modelInfo(st.model).name} connected` : `Connected to ${c.name}`);
    }
    if (lastStatus === "connected" && c.status === "idle" && c.error) toast(c.error, "warn", 4200);
    lastStatus = c.status;
  }
  // Visual reactions to specific setting changes.
  if (source !== "ui" && keys.includes("touchPanel") && s.touchPanel) stage.touchFeedback("tap");
  if (source !== "ui" && keys.includes("touchLock") && !s.touchLock) stage.touchFeedback("single", 1);
  if (source === "device" && keys.includes("protocol") && s.protocol === "v1")
    toast("This headset uses Sony's older protocol, so some settings may not work. Device → Report my device helps add support.", "warn", 7000);
  if (keys.includes("eqBass") && s.eqBass > 0) stage.hp.thump(Math.min(1, s.eqBass / 10));
});

// Keep the home screen's "last battery / firmware" for this headset current (written at most every few seconds).
let liveTimer = 0;
function rememberLive(id, model, s) {
  if (liveTimer) return;
  liveTimer = setTimeout(() => {
    liveTimer = 0;
    const b = batteryOf(model, s);
    const battery = b.parts ? { L: b.parts.L, R: b.parts.R, case: b.parts.C } : b.pct != null ? { pct: b.pct } : null;
    const patch = { battery };
    if (s.firmware) patch.firmware = s.firmware;
    if (battery) updateDevice(id, patch);
  }, 3000);
}

/* ------------------------------------------------------------------ input */

window.addEventListener("keydown", (e) => {
  if (e.target.closest?.("input, textarea")) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if (home.open && k !== "escape") return; // the home screen has its own keys
  if (["1", "2", "3"].includes(k)) selectTab(TABS[+k - 1].id);
  else if (k === "n") {
    const order = ["anc", "ambient", "off"];
    actions.setNoiseMode(order[(order.indexOf(noiseOf(store.model, store.state)) + 1) % 3]);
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

// Warm up the bridge in the background so the first Connect is fast.
if (bridge.available) bridge.start().catch((e) => log("warn", "Bridge: " + e.message));

// A new version was downloaded in the background: offer to restart into it.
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
window.xm6 = { store, actions, stage, selectTab, setUI, home };
