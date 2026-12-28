// App chrome around the 3D stage: title bar, device card, noise dock, view toolbar, toasts,
// connect dialog and the hotspot labels that track parts of the model.
import { h, icon } from "./dom.js";
import { bind, segmented, tilt } from "./controls.js";
import { actions, store, setUI } from "../store.js";
import { bridge, webSerialAvailable, detectHid } from "../transports.js";
import { EXTRA_HOTSPOTS } from "./extra-hotspots.js";
import { GAMING_HOTSPOTS } from "./gaming-hotspots.js";
import { BRAND_GROUPS, brandGroup, searchModels, modelInfo, previewModels, matchScore, pairedGroups, unsupportedReason, unsupportedModels, SUPPORT, looksLikeEarbuds, sceneOf, noiseOf, batteryOf, supportOf, supportOfDevice, modelForName } from "../models.js";
import { supportBadge } from "./support-badge.js";
import { specOf as samsungSpec, supports as samsungSupports } from "../../protocol/samsung/commands.js";
import { specOf as bwSpec } from "../../protocol/bw/commands.js";
import { ANC_LEVELS as NT_LEVELS } from "../../protocol/nothing/commands.js";

/* ------------------------------------------------------------------ toasts */

const toastBox = h("div.toasts");
export function toast(text, kind = "info", ms = 2600) {
  const t = h("div.toast." + kind, {}, icon(kind === "warn" ? "info" : kind === "err" ? "x" : "check", 15), h("span", {}, text));
  toastBox.appendChild(t);
  requestAnimationFrame(() => t.classList.add("in"));
  setTimeout(() => { t.classList.remove("in"); setTimeout(() => t.remove(), 400); }, ms);
}

/* ------------------------------------------------------------------ title bar */

export function titleBar({ onHome } = {}) {
  const status = h("span.tb-status");
  bind((s, st) => {
    const c = st.conn;
    status.className = "tb-status " + c.status + (c.kind === "demo" ? " demo" : "");
    status.textContent = c.status === "connected" ? (c.kind === "demo" ? "Demo mode" : "Live") : c.status === "connecting" ? "Connecting" : "Preview";
  });
  return h("header.titlebar", {},
    h("div.tb-brand", {}, h("div.tb-logo", { html: `<svg viewBox="0 0 24 24" width="16" height="16"><path d="M5.5 14v-2a6.5 6.5 0 0 1 13 0v2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><rect x="3.6" y="12.6" width="4.4" height="7.4" rx="2.2" fill="currentColor"/><rect x="16" y="12.6" width="4.4" height="7.4" rx="2.2" fill="currentColor"/></svg>` }),
      h("span.tb-name", {}, "Headset Studio"), h("span.tb-tag", {}, "unofficial")),
    onHome ? h("button.tb-home", { type: "button", title: "Your devices", onclick: () => onHome() }, icon("home", 14), h("span", {}, "Devices")) : null,
    status,
  );
}

/* ------------------------------------------------------------------ device card */

export function deviceCard({ openConnect }) {
  const name = h("div.dc-name");
  const meta = h("div.dc-meta");
  const dot = h("span.dc-dot");
  const battFill = h("span.dc-batt-fill");
  const battText = h("span.dc-batt-text");
  const btn = h("button.btn.primary.dc-btn", { type: "button" });
  const err = h("div.dc-err");
  btn.addEventListener("click", () => (store.conn.status === "connected" ? actions.disconnect() : store.conn.status === "idle" ? openConnect() : null));
  // Which headset to preview while nothing is connected.
  const pick = h("select.dc-pick", { "aria-label": "Headset to preview" }, ...BRAND_GROUPS.filter((b) => previewModels().some((m) => brandGroup(m.id) === b)).map((b) => h("optgroup", { label: b },
    ...previewModels().filter((m) => brandGroup(m.id) === b).map((m) => h("option", { value: m.id }, m.name)))));
  pick.addEventListener("change", () => { actions.setModel(pick.value); pick.blur(); });
  const switcher = h("div.dc-models", {}, pick, icon("chevR", 14));
  bind((s, st) => {
    const c = st.conn;
    const M = modelInfo(st.model);
    name.textContent = (c.status !== "idle" && c.name) || M.name;
    dot.className = "dc-dot " + c.status;
    if (pick.value !== st.model) pick.value = st.model; // a model that isn't in the list shows as blank
    switcher.classList.toggle("hidden", c.status !== "idle");
    const bat = batteryOf(st.model, s);
    const bits = [];
    if (c.status === "connected") {
      bits.push(c.kind === "demo" ? "Simulated" : "Connected");
      if (M.driver === "sony" && s.codec) bits.push(s.codec);
      if ((M.driver === "soundcore" || M.driver === "samsung" || M.driver === "jbl" || M.driver === "bw" || M.driver === "huawei" || M.driver === "nothing" || M.driver === "google" || M.driver === "opo" || M.driver === "xiaomi" || M.driver === "sennheiser" || M.driver === "earfun" || M.driver === "apple") && bat.parts && bat.parts.L != null) bits.push(`L ${bat.parts.L}% · R ${bat.parts.R ?? "–"}%`);
      if (M.driver === "soundcore" && s.ldac) bits.push("LDAC");
      bits.push(supportOfDevice(st.model, c).label);
    } else if (c.status === "connecting") bits.push(c.info || "Connecting…");
    else bits.push("Not connected · changes preview only");
    meta.textContent = bits.join(" · ");
    const b = c.status === "connected" ? bat.pct : null;
    battFill.style.width = (b ?? 0) + "%";
    battFill.classList.toggle("low", b != null && b <= 20);
    battText.textContent = b != null ? b + "%" : "";
    battFill.parentElement.parentElement.classList.toggle("hidden", b == null);
    battFill.parentElement.parentElement.classList.toggle("charging", !!bat.charging);
    btn.innerHTML = "";
    btn.className = "btn dc-btn " + (c.status === "connected" ? "ghost" : "primary") + (c.status === "connecting" ? " busy" : "");
    btn.append(icon(c.status === "connected" ? "unlink" : "link", 15), h("span", {}, c.status === "connected" ? "Disconnect" : c.status === "connecting" ? "Connecting" : "Connect"));
    err.textContent = c.error || "";
    err.classList.toggle("show", !!c.error && c.status === "idle");
  });
  const el = h("div.device-card.glass", {},
    h("div.dc-top", {}, dot, h("div.dc-text", {}, name, meta)),
    switcher,
    h("div.dc-bottom", {}, h("div.dc-batt", {}, h("span.dc-batt-body", {}, battFill), battText), btn),
    err,
  );
  tilt(el, 4);
  return el;
}

/* ------------------------------------------------------------------ noise dock */

export function noiseDock(model) {
  const M = modelInfo(model);
  const level = h("span.dock-level");
  bind((s, st) => {
    const mode = noiseOf(st.model, s);
    const opt = M.noise.find((o) => o.value === mode);
    if (M.driver === "sony" && mode === "ambient") level.textContent = `Level ${s.ambientLevel}${s.focusVoice ? " · Voice" : ""}${s.autoAmbient ? " · Auto" : ""}`;
    else if (M.driver === "soundcore" && mode === "anc") level.textContent = ["Manual · strength " + Math.max(1, s.ncManual), "Adaptive", "Transport · " + ["plane", "train", "bus", "car"][s.transport]][s.ncMode] || "";
    else if (M.driver === "soundcore" && mode === "ambient") level.textContent = s.transparency ? "Vocal mode" : "Fully transparent";
    else if (M.driver === "samsung" && mode === "ambient" && samsungSupports(samsungSpec(st.model), "ambientVolume")) level.textContent = `Level ${s.ambientVolume}${s.voiceFocus ? " · Voice focus" : ""}`;
    else if (M.driver === "jbl" && mode === "ambient" && s.ambientLevel && st.session && st.session.spec && st.session.spec.protocol === "race") level.textContent = `Level ${s.ambientLevel > 0 ? "+" : ""}${s.ambientLevel}`;
    else if (M.driver === "nothing" && mode === "anc" && st.session && st.session.spec && st.session.spec.levels && st.session.spec.levels.length > 1) level.textContent = (NT_LEVELS.find((l) => l.value === s.ancLevel) || { label: "" }).label;
    else if (M.driver === "xiaomi" && mode === "anc" && st.session && st.session.spec && st.session.spec.ancStrengths.length) level.textContent = { balanced: "Balanced", light: "Light", deep: "Deep", adaptive: "Adaptive" }[s.ancStrength] || (opt ? opt.hint : "");
    else if (M.driver === "xiaomi" && mode === "ambient" && st.session && st.session.spec && st.session.spec.transStrengths.length) level.textContent = { regular: "Natural", voice: "Voice boost", ambient: "Ambient" }[s.transStrength] || (opt ? opt.hint : "");
    else if (M.driver === "opo" && mode === "anc" && st.session && st.session.spec && st.session.spec.anc && st.session.spec.anc.levels) level.textContent = { auto: "Adaptive", low: "Light", mid: "Medium", high: "Strong" }[s.ancLevel] || (opt ? opt.hint : "");
    else if (M.driver === "bw" && mode === "ambient" && bwSpec(st.model).vpt) level.textContent = `Level ${(s.vptLevel ?? 0) + 1}`;
    else level.textContent = mode === "wind" ? "Wind reduction" : opt ? opt.hint : "";
  });
  return h("div.dock.glass", {},
    segmented({
      options: M.noise.map(({ value, label, icon }) => ({ value, label, icon })),
      get: (s) => { const m = noiseOf(model, s); return m === "wind" ? "anc" : m; },
      set: (v) => actions.setNoiseMode(v),
      size: "dockseg",
    }),
    level,
  );
}

/* ------------------------------------------------------------------ view toolbar */

export function viewToolbar(stage, { onHome } = {}) {
  const btn = (ic, title, fn, key) => {
    const b = h("button.tool", { type: "button", title }, icon(ic, 17));
    b.addEventListener("click", () => fn(b));
    if (key) bind((s, st) => b.classList.toggle("on", !!st.ui[key]));
    return b;
  };
  const file = h("input", { type: "file", accept: ".glb,.gltf", style: { display: "none" } });
  file.addEventListener("change", async () => {
    if (!file.files[0]) return;
    try { toast(`Loaded ${await stage.loadModelFile(file.files[0])}`); setUI({ customModel: true }); } catch (e) { toast("Couldn't load that model: " + e.message, "err", 4000); }
    file.value = "";
  });
  return h("div.toolbar.glass", {},
    onHome ? btn("home", "Your devices", () => onHome()) : null,
    onHome ? h("span.tool-sep") : null,
    btn("cube", "Reset view (R)", () => stage.resetView()),
    btn("rotate", "Auto-rotate when idle", () => { setUI({ autoRotate: !store.ui.autoRotate }); stage.setAutoRotate(store.ui.autoRotate); }, "autoRotate"),
    btn("explode", "Exploded view", () => { setUI({ explode: !store.ui.explode }); stage.setExplode(store.ui.explode); }, "explode"),
    h("span.tool-sep"),
    btn("upload", "Load a .glb model (or drop one on the window)", () => (store.ui.customModel ? (stage.useBuiltInModel(), setUI({ customModel: false }), toast("Back to the built-in model")) : file.click()), "customModel"),
    file,
  );
}

/* ------------------------------------------------------------------ hotspots */

// Labels pinned to parts of each 3D scene.
export const HOTSPOTS_BY_SCENE = {
  overear: {
    touch: { label: "Touch sensor", sub: "Swipe & tap gestures", tab: "controls", card: "card-touch" },
    controls: { label: "Power · NC/AMB · LED", sub: "Buttons & status light", tab: "controls", card: "card-ncbutton" },
    mics: { label: "Microphones", sub: "Speak-to-Chat & calls", tab: "controls", card: "card-s2c" },
    cushion: { label: "Ear pads", sub: "Wearing detection", tab: "device", card: "card-power" },
    headband: { label: "Headband", sub: "Connection & info", tab: "device", card: "card-conn" },
    driver: { label: "30 mm driver", sub: "Equalizer", tab: "sound", card: "card-eq", explodeOnly: true },
  },
  earbuds: {
    touch: { label: "Touch stem", sub: "Tap & hold controls", tab: "controls", card: "card-touch" },
    mics: { label: "Microphones", sub: "Noise cancelling & transparency", tab: "sound", card: "card-noise" },
    tips: { label: "Ear tips", sub: "Seal & sound leak compensation", tab: "sound", card: "card-quality" },
    case: { label: "Charging case", sub: "Battery levels", tab: "device", card: "card-battery" },
    driver: { label: "11 mm driver", sub: "Equalizer", tab: "sound", card: "card-eq", explodeOnly: true },
  },
};
// Sony earbuds: same parts as the soundcore ones, pointing at the Sony panels.
const SONY_BUDS_HOTSPOTS = {
  touch: { label: "Touch sensor", sub: "Tap & hold controls", tab: "controls", card: "card-touch" },
  mics: { label: "Microphones", sub: "Noise cancelling & Speak-to-Chat", tab: "controls", card: "card-s2c" },
  tips: { label: "Ear tips", sub: "Sound quality", tab: "sound", card: "card-quality" },
  case: { label: "Charging case", sub: "Power & connection", tab: "device", card: "card-power" },
  driver: { label: "Driver", sub: "Equalizer", tab: "sound", card: "card-eq", explodeOnly: true },
};
for (const id of ["sony-wfxm5", "sony-wfxm4", "sony-linkbuds"]) HOTSPOTS_BY_SCENE[id] = SONY_BUDS_HOTSPOTS;
// The other Sony earbuds: not every model has Speak-to-Chat, so the microphones point at noise control (shown by every model that has it).
const SONY_BUDS_MORE_HOTSPOTS = { ...SONY_BUDS_HOTSPOTS, mics: { label: "Microphones", sub: "Noise control & ambient sound", tab: "sound", card: "card-noise" } };
for (const id of ["sony-wfxm3", "sony-linkbuds-ring", "sony-linkbuds-open", "sony-linkbuds-fit", "sony-wfc700n"]) HOTSPOTS_BY_SCENE[id] = SONY_BUDS_MORE_HOTSPOTS;
// The other Sony headphones (WH-1000XM3, ULT WEAR, CH720N, XB910N) use the over-ear labels, with the microphones leading to noise control.
const SONY_OVEREAR_MORE_HOTSPOTS = { ...HOTSPOTS_BY_SCENE.overear, mics: { label: "Microphones", sub: "Noise cancelling & ambient sound", tab: "sound", card: "card-noise" } };
for (const id of ["overear-xm4", "sony-xm3", "sony-ult-wear", "sony-ch720n", "sony-xb910n"]) HOTSPOTS_BY_SCENE[id] = SONY_OVEREAR_MORE_HOTSPOTS;
// soundcore models other than the Liberty 4 NC (the plain "earbuds" scene): cards are in ui/liberty-panels.js and are shown per model.
const SC_BUDS_HOTSPOTS = {
  touch: { label: "Touch control", sub: "Noise control cycle", tab: "controls", card: "card-cycle" },
  mics: { label: "Microphones", sub: "Noise cancelling & transparency", tab: "sound", card: "card-noise" },
  tips: { label: "Ear tips", sub: "Equalizer", tab: "sound", card: "card-eq" },
  case: { label: "Charging case", sub: "Battery levels", tab: "device", card: "card-battery" },
  driver: { label: "Driver", sub: "Equalizer", tab: "sound", card: "card-eq", explodeOnly: true },
};
const SC_OVEREAR_HOTSPOTS = {
  mics: { label: "Microphones", sub: "Noise cancelling & transparency", tab: "sound", card: "card-noise" },
  cushion: { label: "Ear pads", sub: "Battery", tab: "device", card: "card-battery" },
  headband: { label: "Headband", sub: "Connection & info", tab: "device", card: "card-conn" },
  driver: { label: "Driver", sub: "Equalizer", tab: "sound", card: "card-eq", explodeOnly: true },
};
for (const id of ["sc-liberty4", "sc-liberty4-pro", "sc-liberty3-pro"]) HOTSPOTS_BY_SCENE[id] = SC_BUDS_HOTSPOTS;
for (const id of ["sc-space-one", "sc-space-q45", "sc-life-q30"]) HOTSPOTS_BY_SCENE[id] = SC_OVEREAR_HOTSPOTS;
// Samsung Galaxy Buds: one map for all nine scenes, pointing at the cards in ui/samsung-panels.js. Every Galaxy Buds model has
// these four cards (the mics and ear tips both lead to the sound tab, where noise control and the equalizer live).
const SAMSUNG_HOTSPOTS = {
  touch: { label: "Touch pad", sub: "Taps, touch and hold", tab: "controls", card: "card-touch" },
  mics: { label: "Microphones", sub: "Noise control & ambient sound", tab: "sound", card: "card-noise" },
  tips: { label: "Ear tips", sub: "Sound & fit", tab: "sound", card: "card-eq" },
  case: { label: "Charging case", sub: "Battery levels", tab: "device", card: "card-battery" },
  driver: { label: "Driver", sub: "Equalizer", tab: "sound", card: "card-eq", explodeOnly: true },
};
for (const id of ["galaxy-buds", "galaxy-budsplus", "galaxy-buds-live", "galaxy-buds-pro", "galaxy-buds2", "galaxy-buds2-pro", "galaxy-buds-fe", "galaxy-buds3", "galaxy-buds3-pro"]) HOTSPOTS_BY_SCENE[id] = SAMSUNG_HOTSPOTS;
// JBL: one map for the headphone scenes and one for the earbud scenes, pointing at the cards in ui/jbl-panels.js. The anchor names
// (touch, mics, ...) are the ones the other scenes use; a scene that lacks one simply shows no label for it.
const JBL_HEADPHONE_HOTSPOTS = {
  touch: { label: "Buttons", sub: "Multi-function button", tab: "controls", card: "card-buttons" },
  controls: { label: "Noise control button", sub: "Noise control, Ambient Aware", tab: "controls", card: "card-buttons" },
  mics: { label: "Microphones", sub: "Noise control & VoiceAware", tab: "sound", card: "card-noise" },
  cushion: { label: "Ear pads", sub: "Power & prompts", tab: "device", card: "card-power" },
  headband: { label: "Headband", sub: "Connection & info", tab: "device", card: "card-conn" },
  driver: { label: "Driver", sub: "Equalizer", tab: "sound", card: "card-eq", explodeOnly: true },
};
const JBL_BUDS_HOTSPOTS = {
  touch: { label: "Touch control", sub: "Buttons", tab: "controls", card: "card-buttons" },
  mics: { label: "Microphones", sub: "Noise control & VoiceAware", tab: "sound", card: "card-noise" },
  tips: { label: "Ear tips", sub: "Power & wear detection", tab: "device", card: "card-power" },
  case: { label: "Charging case", sub: "Battery levels", tab: "device", card: "card-battery" },
  driver: { label: "Driver", sub: "Equalizer", tab: "sound", card: "card-eq", explodeOnly: true },
};
for (const id of ["jbl-tour-one", "jbl-live-over", "jbl-tune-over", "jbl-tune-on"]) HOTSPOTS_BY_SCENE[id] = JBL_HEADPHONE_HOTSPOTS;
for (const id of ["jbl-tour-pro", "jbl-live-beam", "jbl-live-buds", "jbl-live-flex", "jbl-tune-beam", "jbl-tune-buds", "jbl-tune-flex"]) HOTSPOTS_BY_SCENE[id] = JBL_BUDS_HOTSPOTS;
// Xiaomi and Redmi earbuds: cards are in ui/xiaomi-panels.js. Three scenes (xiaomi-redmi-buds-pro, xiaomi-redmi-buds-lite, xiaomi-buds-pro).
const XIAOMI_HOTSPOTS = {
  touch: { label: "Touch control", sub: "Taps and touch and hold", tab: "controls", card: "card-touch" },
  mics: { label: "Microphones", sub: "Noise control", tab: "sound", card: "card-noise" },
  tips: { label: "Ear tips", sub: "Wearing and calls", tab: "controls", card: "card-wear" },
  case: { label: "Charging case", sub: "Battery levels", tab: "device", card: "card-battery" },
  driver: { label: "Driver", sub: "Equalizer", tab: "sound", card: "card-eq", explodeOnly: true },
};
for (const id of ["xiaomi-redmi-buds-pro", "xiaomi-redmi-buds-lite", "xiaomi-buds-pro"]) HOTSPOTS_BY_SCENE[id] = XIAOMI_HOTSPOTS;
// Realme and OnePlus earbuds: cards are in ui/opo-panels.js. Four scenes (realme-air, realme-t-series, realme-neckband, oneplus-buds4).
const OPO_HOTSPOTS = {
  touch: { label: "Touch control", sub: "Taps and touch and hold", tab: "controls", card: "card-touch" },
  mics: { label: "Microphones", sub: "Noise control", tab: "sound", card: "card-noise" },
  tips: { label: "Ear tips", sub: "Wearing and calls", tab: "controls", card: "card-wear" },
  case: { label: "Charging case", sub: "Battery levels", tab: "device", card: "card-battery" },
  driver: { label: "Driver", sub: "Equalizer", tab: "sound", card: "card-eq", explodeOnly: true },
};
for (const id of ["realme-air", "realme-t-series", "realme-neckband", "oneplus-buds4"]) HOTSPOTS_BY_SCENE[id] = OPO_HOTSPOTS;
// Bowers & Wilkins: the Px over-ears and the Pi earbuds; cards are in ui/bw-panels.js.
const BW_OVEREAR_HOTSPOTS = {
  controls: { label: "Noise button", sub: "Noise cancelling & pass-through", tab: "sound", card: "card-noise" },
  mics: { label: "Microphones", sub: "Noise cancelling & pass-through", tab: "sound", card: "card-noise" },
  cushion: { label: "Ear pads", sub: "Wear sensor", tab: "controls", card: "card-wear" },
  headband: { label: "Headband", sub: "Connection & info", tab: "device", card: "card-conn" },
  driver: { label: "Drive unit", sub: "Bass & treble", tab: "sound", card: "card-tone", explodeOnly: true },
};
const BW_BUDS_HOTSPOTS = {
  touch: { label: "Touch pad", sub: "Wear sensor", tab: "controls", card: "card-wear" },
  mics: { label: "Microphones", sub: "Noise cancelling & pass-through", tab: "sound", card: "card-noise" },
  tips: { label: "Ear tips", sub: "Wear sensor", tab: "controls", card: "card-wear" },
  case: { label: "Charging case", sub: "Battery levels", tab: "device", card: "card-battery" },
  driver: { label: "Driver", sub: "Noise control", tab: "sound", card: "card-noise", explodeOnly: true },
};
for (const id of ["bw-px7-s2", "bw-px7-s3", "bw-px8"]) HOTSPOTS_BY_SCENE[id] = BW_OVEREAR_HOTSPOTS;
for (const id of ["bw-pi5-s2", "bw-pi7-s2", "bw-pi6", "bw-pi8"]) HOTSPOTS_BY_SCENE[id] = BW_BUDS_HOTSPOTS;
// Huawei FreeBuds: the earbud scenes and the Studio over-ears; cards are in ui/huawei-panels.js. Every model has these four cards
// except where a feature is missing, and the hotspot then simply opens the nearest card.
const HUAWEI_BUDS_HOTSPOTS = {
  touch: { label: "Touch control", sub: "Gestures", tab: "controls", card: "card-touch" },
  mics: { label: "Microphones", sub: "Noise cancelling & awareness", tab: "sound", card: "card-noise" },
  tips: { label: "Ear tips", sub: "Pause when removed", tab: "controls", card: "card-wear" },
  case: { label: "Charging case", sub: "Battery levels", tab: "device", card: "card-battery" },
  driver: { label: "Driver", sub: "Equalizer", tab: "sound", card: "card-eq", explodeOnly: true },
};
const HUAWEI_OVEREAR_HOTSPOTS = {
  controls: { label: "Buttons", sub: "Noise control", tab: "sound", card: "card-noise" },
  mics: { label: "Microphones", sub: "Noise cancelling & awareness", tab: "sound", card: "card-noise" },
  cushion: { label: "Ear pads", sub: "Pause when removed", tab: "controls", card: "card-wear" },
  headband: { label: "Headband", sub: "Connection & info", tab: "device", card: "card-conn" },
  driver: { label: "Driver", sub: "Battery", tab: "device", card: "card-battery", explodeOnly: true },
};
for (const id of ["huawei-freebuds-pro", "huawei-freebuds5", "huawei-freebuds-i", "huawei-freeclip"]) HOTSPOTS_BY_SCENE[id] = HUAWEI_BUDS_HOTSPOTS;
HOTSPOTS_BY_SCENE["huawei-studio"] = HUAWEI_OVEREAR_HOTSPOTS;
// Nothing and CMF earbuds: one map for every scene, pointing at the cards in ui/nothing-panels.js (every model renders each of these cards).
const NOTHING_HOTSPOTS = {
  touch: { label: "Pinch sensor", sub: "Pinch and hold controls", tab: "controls", card: "card-touch" },
  mics: { label: "Microphones", sub: "Noise control", tab: "sound", card: "card-noise" },
  tips: { label: "Ear tips", sub: "In-ear detection", tab: "controls", card: "card-wear" },
  case: { label: "Charging case", sub: "Battery levels", tab: "device", card: "card-battery" },
  driver: { label: "Driver", sub: "Sound", tab: "sound", card: "card-eq", explodeOnly: true },
};
for (const id of ["nothing-ear1", "nothing-ear", "nothing-ear-a", "nothing-ear-stick", "nothing-ear-open", "cmf-buds", "cmf-buds-pro"]) HOTSPOTS_BY_SCENE[id] = NOTHING_HOTSPOTS;
// Google Pixel Buds and Bose headphones; cards are in ui/google-panels.js and ui/bose-panels.js.
const GOOGLE_BUDS_HOTSPOTS = {
  touch: { label: "Touch pad", sub: "Touch controls", tab: "controls", card: "card-touch" },
  mics: { label: "Microphones", sub: "Noise control", tab: "sound", card: "card-noise" },
  tips: { label: "Ear tips", sub: "On-head detection", tab: "controls", card: "card-wear" },
  case: { label: "Charging case", sub: "Battery levels", tab: "device", card: "card-battery" },
  driver: { label: "Driver", sub: "Equalizer", tab: "sound", card: "card-eq", explodeOnly: true },
};
const BOSE_OVEREAR_HOTSPOTS = {
  controls: { label: "Noise button", sub: "Noise cancelling", tab: "sound", card: "card-noise" },
  mics: { label: "Microphones", sub: "Noise cancelling", tab: "sound", card: "card-noise" },
  cushion: { label: "Ear pads", sub: "Voice prompts and auto-off", tab: "controls", card: "card-controls" },
  headband: { label: "Headband", sub: "Connection & info", tab: "device", card: "card-conn" },
  driver: { label: "Drive unit", sub: "Noise cancelling", tab: "sound", card: "card-noise", explodeOnly: true },
};
for (const id of ["google-pixel-buds-pro", "google-pixel-buds-pro2"]) HOTSPOTS_BY_SCENE[id] = GOOGLE_BUDS_HOTSPOTS;
for (const id of ["bose-qc35", "bose-nc700"]) HOTSPOTS_BY_SCENE[id] = BOSE_OVEREAR_HOTSPOTS;
HOTSPOTS_BY_SCENE["sony-wfxm6"] = SONY_BUDS_HOTSPOTS;
for (const id of ["galaxy-buds4", "galaxy-buds4-pro"]) HOTSPOTS_BY_SCENE[id] = SAMSUNG_HOTSPOTS;
HOTSPOTS_BY_SCENE["bose-qc-ultra"] = BOSE_OVEREAR_HOTSPOTS;
HOTSPOTS_BY_SCENE["sc-p20i"] = SC_BUDS_HOTSPOTS;
Object.assign(HOTSPOTS_BY_SCENE, EXTRA_HOTSPOTS, GAMING_HOTSPOTS);
export const hotspotsFor = (model) => HOTSPOTS_BY_SCENE[sceneOf(model)] || HOTSPOTS_BY_SCENE.overear;

export function hotspotLayer(stage, onSelect, model = "xm6") {
  const HOTSPOTS = hotspotsFor(model);
  const layer = h("div.hotspots");
  const spots = {};
  let alive = true;
  for (const [key, hs] of Object.entries(HOTSPOTS)) {
    const el = h("button.hotspot", { type: "button" }, h("span.hs-dot"), h("span.hs-label", {}, h("b", {}, hs.label), h("small", {}, hs.sub)));
    el.addEventListener("click", () => onSelect(key));
    layer.appendChild(el);
    spots[key] = el;
  }
  function tick() {
    if (!alive) return;
    requestAnimationFrame(tick);
    const explode = store.ui.explode && !store.ui.customModel;
    const hover = store.ui.hoverPart;
    for (const [key, el] of Object.entries(spots)) {
      const visible = !store.ui.customModel && (explode ? true : hover === key) && !(HOTSPOTS[key].explodeOnly && !explode);
      const p = visible ? stage.projectAnchor(key) : null;
      const show = !!p && !p.behind;
      el.classList.toggle("show", show);
      if (p) {
        const flip = p.x > window.innerWidth - (window.innerWidth > 980 ? 452 + 16 : 0) - 240;
        el.classList.toggle("flip", flip);
        el.style.transform = `translate(${p.x}px, ${p.y}px)${flip ? " translateX(-100%)" : ""}`;
      }
    }
  }
  requestAnimationFrame(tick);
  layer.dispose = () => { alive = false; layer.remove(); };
  return layer;
}

/* ------------------------------------------------------------------ connect dialog */

export function connectDialog() {
  const list = h("div.cd-list");
  const status = h("div.cd-status");
  // Demos: one per brand until something is typed, then everything that matches.
  const demos = previewModels();
  const demoSearch = h("input.hm-search-input", { type: "search", placeholder: `Search ${demos.length} models`, "aria-label": "Search demo models", spellcheck: "false", autocomplete: "off" });
  const demoList = h("div.cd-demos");
  const fillDemos = () => {
    const q = demoSearch.value.trim();
    const hits = q ? searchModels(q, demos) : BRAND_GROUPS.map((b) => demos.find((m) => brandGroup(m.id) === b)).filter(Boolean);
    demoList.replaceChildren(...hits.map((m) => h("button.cd-alt", { type: "button", onclick: () => go({ kind: "demo", model: m.id, name: `${m.name} (demo)` }) }, icon("play", 18),
      h("div", {}, h("b", {}, m.name), h("small", {}, `${m.brand} · ${m.kind === "earbuds" ? "earbuds" : "headphones"}`)), supportBadge(supportOf(m.id)))));
    const [no] = hits.length ? [] : searchModels(q, unsupportedModels());
    if (!hits.length) demoList.append(h("div.cd-status", {}, no ? `${no.name} isn't supported yet. ${unsupportedReason(no.id)}` : `No demo matches “${q}”.`));
    demoList.scrollTop = 0;
  };
  demoSearch.addEventListener("input", fillDemos);
  fillDemos();
  const box = h("div.cd.glass", {},
    h("header.cd-head", {}, h("div", {}, h("h2", {}, "Connect a headset"), h("p", {}, "Pick your headphones or earbuds. They must already be paired in Windows Bluetooth settings.")),
      h("button.icon-btn", { type: "button", title: "Close", onclick: () => close() }, icon("x", 16))),
    h("div.cd-section", {}, h("div.cd-label", {}, "Paired devices", h("button.icon-btn.sm", { type: "button", title: "Refresh", onclick: () => load() }, icon("refresh", 14))), list, status),
    h("div.cd-demo-head", {}, h("div.cd-label", {}, "Or try a demo"), h("label.hm-search", {}, icon("search", 14), demoSearch)),
    demoList,
    h("div.cd-section.alt", {},
      h("button.cd-alt", { type: "button", onclick: async () => {
        const model = await detectHid().catch(() => null);
        if (model) go({ kind: "hid", model });
        else toast("No supported USB gaming headset found. Plug in its USB dongle and try again.", "err", 5200);
      } }, icon("chip", 18), h("div", {}, h("b", {}, "USB gaming headset"), h("small", {}, "Its USB dongle must be plugged in"))),
      h("button.cd-alt", { type: "button", onclick: () => go({ kind: "webserial", model: store.model }), disabled: !webSerialAvailable() }, icon("chip", 18), h("div", {}, h("b", {}, "Web Serial"), h("small", {}, "Bluetooth serial picker (fallback)"))),
    ),
  );
  const overlay = h("div.modal", { onclick: (e) => { if (e.target === overlay) close(); } }, box);
  tilt(box, 2);

  async function load() {
    list.innerHTML = "";
    status.textContent = "";
    if (!bridge.available) { status.textContent = "The native bridge needs the desktop app on Windows."; return; }
    list.appendChild(h("div.cd-loading", {}, h("span.spinner"), "Reading paired devices…"));
    try {
      const devs = await actions.listDevices();
      list.innerHTML = "";
      const score = (d) => matchScore(d.name);
      const { ready, unsupported, other } = pairedGroups(devs);
      const last = actions.lastDevice();
      const row = (d) => h("button.cd-dev" + (score(d) === 3 ? ".best" : ""), { type: "button", onclick: () => go({ kind: "native", address: d.address, name: d.name }) },
        icon(looksLikeEarbuds(d.name) ? "earbuds" : score(d) ? "device" : "bt", 18),
        h("div.cd-dev-text", {}, h("b", {}, d.name), h("small", {}, d.address.toUpperCase().match(/../g).join(":") + (last && last.address === d.address ? " · last used" : ""))),
        score(d) ? supportBadge(supportOf(modelForName(d.name))) : null,
        h("span.cd-go", {}, icon("link", 15)));
      const offRow = (d) => h("div.cd-dev.off", {}, icon(looksLikeEarbuds(d.name) ? "earbuds" : "device", 18),
        h("div.cd-dev-text", {}, h("b", {}, d.name), h("small", {}, unsupportedReason(modelForName(d.name)))), supportBadge(SUPPORT.unsupported));
      const more = (title, rows) => rows.length && list.appendChild(h("details.cd-more", {}, h("summary", {}, `${title} (${rows.length})`), ...rows));
      ready.forEach((d) => list.appendChild(row(d)));
      more("Not supported yet", unsupported.map(offRow));
      const choices = demos.filter(m => !m.generic && m.driver !== "hid").sort((a, b) => a.name.localeCompare(b.name));
      more("Other paired devices", other.map(d => {
        const select = h("select.cd-model", { "aria-label": "Headset model for " + d.name },
          h("option", { value: "" }, "Choose headset model"),
          choices.map(m => h("option", { value: m.id }, m.name)));
        const button = h("button.btn.ghost.sm", { type: "button", disabled: true, onclick: () =>
          go({ kind: "native", address: d.address, name: d.name, model: select.value, manualModel: true }) }, "Connect");
        select.addEventListener("change", () => { button.disabled = !select.value; });
        return h("div.cd-dev", {}, h("div.cd-dev-text", {}, h("b", {}, d.name), select), button);
      }));
      if (!devs.length) status.textContent = "No paired Bluetooth devices found.";
      else if (!ready.length) status.textContent = other.length ? "Renamed your headset? Choose its exact model under Other paired devices." : "No supported headsets found.";
    } catch (e) {
      list.innerHTML = "";
      status.textContent = "Couldn't read paired devices: " + e.message;
    }
  }

  async function go(target) {
    close();
    const ok = await actions.connect(target);
    if (ok === false && store.conn.error) toast(store.conn.error, "err", 5200);
  }
  function open() { document.body.appendChild(overlay); requestAnimationFrame(() => overlay.classList.add("in")); load(); }
  function close() { overlay.classList.remove("in"); setTimeout(() => overlay.remove(), 250); }
  return { open, close };
}

export { toastBox };
