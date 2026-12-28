// Home screen, a showroom: the selected headset turns on a lit plinth in the live 3D scene, its name and
// last-known state sit beside it, and a carousel along the bottom picks between the headsets this PC has
// connected to before and the demo devices.
import { h, icon } from "./dom.js";
import { knownDevices, HOME_SELECTION as SEL_KEY, ago } from "../devices.js";
import { modelInfo, modelForName, previewModels, unsupportedModels, unsupportedReason, sceneOf, BRAND_GROUPS, brandGroup, searchModels, supportOf, supportOfDevice } from "../models.js";
import { desktopSettings } from "../../site/desktop-settings.js";
import { supportBadge } from "./support-badge.js";
import { compatibilityButton } from "./compatibility.js";
import { bridge } from "../transports.js";

const THUMB_KEY = (scene) => `studio.thumb.${scene}`;
const THUMB_REV_KEY = "studio.thumb.rev";
// Bump when a scene's visible geometry or its thumbnail presentation changes.
export const THUMB_REV = 5;
const SHIPPED = typeof __THUMBS__ !== "undefined" ? __THUMBS__ : []; // scenes whose picture comes with the app
/** Save a rendered picture of a 3D scene ("overear", "earbuds", ...) for the carousel. */
export function saveThumb(scene, url) { try { if (url) localStorage.setItem(THUMB_KEY(scene), url); } catch {} }
/** Scenes that need a picture drawn this launch: the ones that don't ship with one (or whose finish was changed: `own`). */
export function thumbsToRender(scenes, own = []) {
  scenes = scenes.filter((scene) => own.includes(scene) || !SHIPPED.includes(scene));
  try {
    const stale = Number(localStorage.getItem(THUMB_REV_KEY)) !== THUMB_REV;
    localStorage.setItem(THUMB_REV_KEY, String(THUMB_REV));
    if (stale) for (const key of Object.keys(localStorage)) if (key.startsWith(THUMB_KEY("")) && key !== THUMB_REV_KEY) localStorage.removeItem(key);
    return stale ? scenes : scenes.filter((scene) => !localStorage.getItem(THUMB_KEY(scene)));
  } catch { return scenes; }
}
const thumbOf = (model) => { const s = sceneOf(model); return localStorage.getItem(THUMB_KEY(s)) || (SHIPPED.includes(s) ? `../dist/thumbs/${s}.webp` : null); };
const kindLabel = (M) => (M.kind === "earbuds" ? "Wireless earbuds" : "Over-ear headphones");
const pad = (n) => String(n).padStart(2, "0");

const thumbImg = (src) => h("img", { src, alt: "", draggable: "false" });

function meter(label, pct) {
  const p = Math.max(0, Math.min(100, pct ?? 0));
  return h("div.hm-meter", { class: pct == null ? "none" : p <= 20 ? "low" : "" },
    h("div.hm-meter-top", {}, h("span", {}, label), h("b", {}, pct == null ? "–" : `${p}%`)),
    h("div.hm-meter-bar", {}, h("i", { style: { width: `${p}%` } })));
}
function batteryMeters(b) {
  if (!b) return null;
  if (b.L != null || b.R != null || b.case != null) return [meter("Left", b.L), meter("Right", b.R), b.case != null ? meter("Case", b.case) : null];
  return b.pct != null ? [meter("Battery", b.pct)] : null;
}
function shortBattery(b) {
  if (!b) return null;
  if (b.L != null || b.R != null) return `L ${b.L ?? "–"}% · R ${b.R ?? "–"}%`;
  return b.pct != null ? `${b.pct}%` : null;
}

/**
 * onConnect(target): connect to a remembered headset. onAdd(): open the device picker.
 * onDemo(model): start a simulated headset. onPreview(): just open the studio.
 * onShowcase(model): show this model in the 3D scene. onVisible(open): the home screen opened or closed.
 */
export function homeScreen({ onConnect, onAdd, onForget, onDemo, onPreview, onReport, onShowcase, onVisible }) {
  const wm = h("div.hm-wm");
  const info = h("div.hm-info");
  const counter = h("div.hm-count");
  const prev = h("button.hm-arrow", { type: "button", title: "Previous (←)", onclick: () => step(-1) }, icon("chevL", 18));
  const next = h("button.hm-arrow", { type: "button", title: "Next (→)", onclick: () => step(1) }, icon("chevR", 18));
  const rail = h("div.hm-rail");
  // The demos: one brand at a time, or whatever the search finds.
  let brand = null, query = "", showTimer = 0;
  const search = h("input.hm-search-input", { type: "search", placeholder: "Search your headphones", "aria-label": "Search headphones and earbuds", spellcheck: "false", autocomplete: "off" });
  // "Gaming" (USB headsets of every brand) sits second, so it is visible without scrolling the pills.
  const brands = h("div.hm-brands", { role: "group", "aria-label": "Brand" }, ...[BRAND_GROUPS[0], "Gaming", ...BRAND_GROUPS.slice(1).filter((b) => previewModels().some((m) => brandGroup(m.id) === b))].map((b) => h("button.hm-brand-pill", { type: "button", dataset: { brand: b }, onclick: () => pickBrand(b) }, b)));
  const filter = h("div.hm-filter", {}, h("label.hm-search", {}, icon("search", 15), search), brands);
  search.addEventListener("input", () => {
    query = search.value.trim();
    if (!query) { const m = modelInfo(current()?.model); brand = brandGroup(m.id); }
    const before = sel;
    collect();
    if (query) sel = items[0]?.key ?? null;
    render();
    rail.scrollLeft = 0;
    clearTimeout(showTimer);
    if (sel && sel !== before) showTimer = setTimeout(() => { const it = current(); if (it && onShowcase) onShowcase(it.model); }, 250);
  });
  search.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && search.value) { e.stopPropagation(); search.value = ""; search.dispatchEvent(new Event("input")); }
    else if (e.key === "Enter" || e.key === "Escape") search.blur();
  });
  function pickBrand(b) {
    brand = b; query = ""; search.value = "";
    collect();
    const first = items.find((i) => i.type === "demo");
    if (first) select(first.key, { quiet: true });
    rail.scrollLeft = 0;
  }
  // The rail scrolls with the mouse: the wheel (either direction) glides it sideways, and it can be dragged.
  let glideTo = null, glideRaf = 0;
  const glide = () => {
    const max = rail.scrollWidth - rail.clientWidth;
    glideTo = Math.max(0, Math.min(max, glideTo));
    const d = glideTo - rail.scrollLeft;
    if (Math.abs(d) < 0.5) { rail.scrollLeft = glideTo; glideTo = null; glideRaf = 0; return; }
    rail.scrollLeft += d * 0.2;
    glideRaf = requestAnimationFrame(glide);
  };
  rail.addEventListener("wheel", (e) => {
    if (rail.scrollWidth <= rail.clientWidth) return;
    const delta = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? rail.clientWidth : 1);
    if (!delta) return;
    e.preventDefault();
    glideTo = (glideTo ?? rail.scrollLeft) + delta * 1.2;
    if (!glideRaf) glideRaf = requestAnimationFrame(glide);
  }, { passive: false });
  let drag = null;
  rail.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag = { x: e.clientX, left: rail.scrollLeft, moved: false, id: e.pointerId };
  });
  rail.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) < 6) return;
    if (!drag.moved) { drag.moved = true; rail.setPointerCapture(e.pointerId); rail.classList.add("dragging"); cancelAnimationFrame(glideRaf); glideRaf = 0; glideTo = null; }
    rail.scrollLeft = drag.left - dx;
  });
  const endDrag = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (drag.moved) {
      rail.classList.remove("dragging");
      setTimeout(() => { drag = null; }, 0); // the click that follows still sees the drag
    } else drag = null;
  };
  // Swallow the click that ends a drag so it doesn't select a tile.
  rail.addEventListener("click", (ev) => { if (drag?.moved) { ev.stopPropagation(); ev.preventDefault(); } }, { capture: true });
  rail.addEventListener("pointerup", endDrag);
  rail.addEventListener("pointercancel", endDrag);
  const el = h("section.home", {},
    wm,
    info,
    h("div.hm-top", {},
      compatibilityButton(),
      h("button.btn.ghost.sm", { type: "button", onclick: () => onPreview() }, icon("cube", 15), "Open studio without connecting")),
    h("div.hm-bottom", {},
      filter,
      h("div.hm-row", {}, rail, h("div.hm-nav", {}, counter, prev, next)),
      h("footer.hm-foot", {},
        "Headset Studio is free, open-source software (GPL-3.0), not affiliated with Sony, soundcore/Anker, Samsung, JBL/Harman, Bowers & Wilkins, Huawei, Nothing/CMF, Google, Bose, Xiaomi, Redmi, Realme, OnePlus, Sennheiser, EarFun, Apple, SteelSeries, Logitech, HyperX, Corsair, Audeze or Razer. Product names are trademarks of their owners. ",
        h("button.home-link", { type: "button", onclick: () => onReport && onReport() }, "Headset not listed or not working? Report it."))));

  let paired = null; // addresses Windows has paired, when the bridge can tell us
  async function loadPaired() {
    if (!bridge.available) return;
    try {
      await bridge.start();
      const list = await bridge.list();
      paired = new Set(list.map((d) => String(d.address).toLowerCase()));
      render();
    } catch {}
  }

  let items = [];
  let sel = localStorage.getItem(SEL_KEY);
  function collect() {
    const all = previewModels();
    let mine = knownDevices();
    if (!brand) { const m = sel && sel.startsWith("demo:") ? all.find((x) => "demo:" + x.id === sel) : mine[0] && modelInfo(mine[0].model); brand = m ? brandGroup(m.id) : BRAND_GROUPS[0]; }
    if (query) mine = mine.filter((d) => searchModels(query, [{ ...modelInfo(d.model), name: `${modelInfo(d.model).name} ${d.name || ""}` }]).length);
    const known = mine.map((d) => ({ type: "device", key: `dev:${d.id}`, model: d.model, d }));
    const demos = (query ? searchModels(query, all) : all.filter((m) => (brand === "Gaming" ? m.driver === "hid" : brandGroup(m.id) === brand))).map((m) => ({ type: "demo", key: `demo:${m.id}`, model: m.id }));
    items = [...known, ...demos];
    if (!items.some((i) => i.key === sel)) sel = items[0]?.key;
    return { known, demos };
  }
  const current = () => items.find((i) => i.key === sel) || items[0];

  function select(key, { quiet = false } = {}) {
    if (key === sel && !quiet) return;
    sel = key;
    try { localStorage.setItem(SEL_KEY, key); } catch {}
    render();
    const it = current();
    if (it && onShowcase) onShowcase(it.model);
  }
  function step(dir) {
    if (!items.length) return;
    const i = items.findIndex((x) => x.key === sel);
    select(items[(i + dir + items.length) % items.length].key);
    rail.querySelector(".hm-tile.on")?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
  }
  const needsModel = (d) => d.kind === "native" && !d.manualModel && !modelForName(d.name);
  function go(it = current()) {
    if (!it) return;
    if (it.type === "demo") onDemo(it.model);
    else if (needsModel(it.d)) onAdd();
    else onConnect({ kind: it.d.kind, address: it.d.address, name: it.d.name, model: it.d.model, manualModel: it.d.manualModel });
  }

  function infoFor(it, index, total) {
    const M = modelInfo(it.model);
    const name = it.type === "device" ? it.d.name || M.name : M.name;
    const isPaired = it.type === "device" && it.d.kind !== "hid" && paired ? paired.has(String(it.d.address || "").toLowerCase()) : null;
    const support = it.type === "device" ? supportOfDevice(it.model, it.d) : supportOf(it.model);

    let eyebrow, stats, actions, note;
    if (it.type === "device") {
      eyebrow = `Your devices · ${pad(index + 1)} / ${pad(total)}`;
      const meters = batteryMeters(it.d.battery);
      stats = h("div.hm-stats", {},
        meters ? h("div.hm-stat.wide", {}, h("div.hm-stat-label", {}, icon("battery", 13), "Last known battery"), h("div.hm-meters", {}, ...meters)) : null,
        h("div.hm-stat", {}, h("div.hm-stat-label", {}, icon("timer", 13), "Last connected"), h("div.hm-stat-value", {}, ago(it.d.lastConnected))),
        isPaired == null ? null : h("div.hm-stat", { class: isPaired ? "ok" : "warn" },
          h("div.hm-stat-label", {}, icon("bt", 13), "Bluetooth"),
          h("div.hm-stat-value", {}, isPaired ? "Paired with this PC" : "Not paired here")));
      const forget = h("button.btn.ghost.hm-ghost", { type: "button", title: "Remove it from this list. You can add it again any time." }, icon("trash", 15), "Forget");
      forget.addEventListener("click", () => { onForget(it.d.id); sel = null; render(); const c = current(); if (c && onShowcase) onShowcase(c.model); });
      actions = [h("button.btn.primary.hm-go", { type: "button", onclick: () => go(it) }, icon("link", 17), needsModel(it.d) ? "Choose model" : "Connect", h("span.hm-go-key", {}, "Enter")), forget];
      note = isPaired === false ? "Windows doesn't list it as paired. Pair it in Bluetooth settings first, then connect." : "Turn it on, then connect. Settings sync both ways.";
      if (it.d.kind === "hid") note = "Plug in its USB dongle, turn the headset on, then connect.";
      if (needsModel(it.d)) note = "Find your headset under Other paired devices and choose its exact model before connecting.";
    } else {
      const known = items.filter((x) => x.type === "device").length;
      eyebrow = known ? "Demo · no headphones needed" : "Welcome · try a demo";
      const count = Object.keys(desktopSettings(M)).length; // the same number the website shows
      stats = h("div.hm-chips", {},
        h("span.hm-chip", {}, icon("sparkle", 13), "Simulated device"),
        h("span.hm-chip", {}, icon("check", 13), count ? `${count} feature${count === 1 ? "" : "s"} to try` : "Battery and details only"),
        count ? h("span.hm-chip", {}, icon("bt", 13), "Nothing to pair") : null);
      actions = [
        h("button.btn.primary.hm-go", { type: "button", onclick: () => go(it) }, icon("play", 17), "Start demo", h("span.hm-go-key", {}, "Enter")),
        h("button.btn.ghost.hm-ghost", { type: "button", onclick: () => onAdd() }, icon("plus", 15), known ? "Add a device" : "Add your headset"),
      ];
      note = known ? "Explore every setting on a simulated headset. Nothing is sent to a real device." : "No headsets yet. Add one that's paired with this PC, or explore a simulated one first.";
      if (!count) note = "The app can show this headset's battery and details, but it can't change its settings.";
      if (M.driver === "hid") {
        actions[1] = h("button.btn.ghost.hm-ghost", { type: "button", onclick: () => onConnect({ kind: "hid", model: it.model }) }, icon("link", 15), "Connect USB");
        note = "Plug in the headset's USB dongle to control a real one, or explore a simulated one first.";
      }
    }
    return [
      h("div.hm-eyebrow", {}, eyebrow),
      h("h1.hm-title", {}, name),
      h("div.hm-brand", {}, `${M.brand} · ${kindLabel(M)}`, supportBadge(support)),
      h("p.hm-support", {}, support.hint),
      stats,
      h("div.hm-actions", {}, ...actions),
      h("p.hm-note", {}, note),
    ];
  }

  function tileFor(it) {
    const M = modelInfo(it.model);
    const url = thumbOf(it.model);
    const sub = it.type === "device" ? shortBattery(it.d.battery) || ago(it.d.lastConnected) : supportOf(it.model).label;
    const t = h("button.hm-tile", { type: "button", class: it.key === sel ? "on" : "", title: it.type === "device" ? "Click to view, double-click to connect" : "Click to view, double-click to start" },
      h("div.hm-thumb", { dataset: { scene: sceneOf(it.model) } }, url ? thumbImg(url) : icon(M.kind === "earbuds" ? "earbuds" : "device", 30)),
      h("div.hm-tile-name", {}, it.type === "device" ? it.d.name || M.name : M.name),
      h("div.hm-tile-sub", { class: it.type === "demo" ? "sup-" + supportOf(it.model).level : "" }, sub));
    t.addEventListener("click", () => select(it.key));
    t.addEventListener("dblclick", () => go(it));
    return t;
  }

  function render() {
    const { known, demos } = collect();
    const it = current();
    rail.innerHTML = "";
    if (known.length) rail.append(h("div.hm-group", {}, "Yours"), ...known.map(tileFor), h("span.hm-sep"));
    for (const b of brands.children) b.classList.toggle("on", !query && b.dataset.brand === brand);
    if (demos.length) rail.append(h("div.hm-group", {}, "Demos"), ...demos.map(tileFor));
    else if (query && !known.length) {
      const no = searchModels(query, unsupportedModels());
      rail.append(no.length ? h("div.hm-none", {}, h("b", {}, no.length > 1 ? `“${query}” models aren't supported yet` : `${no[0].name} isn't supported yet`), h("span", {}, unsupportedReason(no[0].id)))
        : h("div.hm-none", {}, h("b", {}, `No match for “${query}”`), h("span", {}, "If it's paired with this PC, choose Add a device to see whether the app can connect.")));
    }
    rail.append(h("button.hm-tile.add", { type: "button", onclick: () => onAdd() },
      h("div.hm-thumb", {}, icon("plus", 26)), h("div.hm-tile-name", {}, "Add a device"), h("div.hm-tile-sub", {}, "Sony, Bose, JBL, Samsung and more")));
    if (!it) { info.innerHTML = ""; info.dataset.key = ""; wm.textContent = ""; counter.textContent = "0 / 0"; return; }
    const index = items.indexOf(it);
    const M = modelInfo(it.model);
    const prevKey = info.dataset.key;
    info.innerHTML = "";
    info.append(...infoFor(it, Math.min(index, known.length - 1), known.length));
    info.dataset.key = it.key;
    wm.textContent = M.short || M.name.replace(/^soundcore\s+/i, "");
    counter.textContent = `${pad(index + 1)} / ${pad(items.length)}`;
    if (prevKey !== it.key) for (const n of [info, wm]) { n.classList.remove("swap"); void n.offsetWidth; n.classList.add("swap"); }
  }

  window.addEventListener("keydown", (e) => {
    if (!document.body.classList.contains("at-home") || e.target.closest?.("input, textarea")) return;
    if (e.key === "/" && !e.ctrlKey && !e.metaKey) { e.preventDefault(); search.focus(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    else if (e.key === "Enter" && !e.target.closest?.("button")) { e.preventDefault(); go(); }
  });

  return {
    el,
    show() {
      render();
      loadPaired();
      document.body.classList.add("at-home");
      onVisible && onVisible(true);
      const it = current();
      if (it && onShowcase) onShowcase(it.model);
    },
    hide() {
      if (!document.body.classList.contains("at-home")) return;
      document.body.classList.remove("at-home");
      onVisible && onVisible(false);
    },
    get open() { return document.body.classList.contains("at-home"); },
    refresh() { if (this.open) render(); },
    /** A picture just drawn: swap it in without redrawing the carousel (which would lose the scroll position). */
    thumbReady(scene) {
      const url = localStorage.getItem(THUMB_KEY(scene));
      if (url) for (const box of rail.querySelectorAll(`.hm-thumb[data-scene="${scene}"]`)) box.replaceChildren(thumbImg(url));
    },
  };
}
