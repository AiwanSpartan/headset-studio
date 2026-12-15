// Home screen: the headsets this PC has connected to before, one click to connect, plus "add" and demos.
import { h, icon } from "./dom.js";
import { knownDevices, forgetDevice, ago } from "../devices.js";
import { modelInfo, previewModels, sceneOf } from "../models.js";
import { bridge } from "../transports.js";

const ART = {
  over: `<svg viewBox="0 0 120 120" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--accent-2)"/><stop offset="1" stop-color="var(--accent)"/></linearGradient></defs>
    <path d="M26 70V58a34 34 0 0 1 68 0v12" stroke="url(#hg)" stroke-width="6"/>
    <rect x="17" y="64" width="20" height="34" rx="10" fill="url(#hg)"/>
    <rect x="83" y="64" width="20" height="34" rx="10" fill="url(#hg)"/></svg>`,
  buds: `<svg viewBox="0 0 120 120" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--accent-2)"/><stop offset="1" stop-color="var(--accent)"/></linearGradient></defs>
    <circle cx="40" cy="44" r="15" fill="url(#bg)"/><rect x="36" y="52" width="9" height="40" rx="4.5" fill="url(#bg)"/>
    <circle cx="80" cy="44" r="15" fill="url(#bg)"/><rect x="75" y="52" width="9" height="40" rx="4.5" fill="url(#bg)"/></svg>`,
};
const glyphFor = (model) => (modelInfo(model).kind === "earbuds" ? ART.buds : ART.over);
const THUMB_KEY = (scene) => `studio.thumb.${scene}`;
/** Save a rendered picture of a 3D scene ("overear", "earbuds") for the cards. */
export function saveThumb(scene, url) { try { if (url) localStorage.setItem(THUMB_KEY(scene), url); } catch {} }
function artFor(model) {
  const url = localStorage.getItem(THUMB_KEY(sceneOf(model)));
  if (url) return h("div.home-art.photo", {}, h("img", { src: url, alt: "", draggable: "false" }));
  return h("div.home-art", { html: glyphFor(model) });
}

function batteryText(b) {
  if (!b) return null;
  if (b.L != null || b.R != null) return `L ${b.L ?? "–"}% · R ${b.R ?? "–"}%${b.case != null ? ` · Case ${b.case}%` : ""}`;
  return b.pct != null ? `${b.pct}%` : null;
}

/**
 * onConnect(target): connect to a remembered headset. onAdd(): open the device picker.
 * onDemo(model): start a simulated headset. onPreview(): just open the studio.
 */
export function homeScreen({ onConnect, onAdd, onDemo, onPreview, onReport }) {
  const grid = h("div.home-grid");
  const sub = h("p.home-sub");
  const el = h("section.home", {},
    h("div.home-inner", {},
      h("header.home-head", {},
        h("div", {}, h("h1", {}, "Your devices"), sub),
        h("button.btn.ghost.sm", { type: "button", onclick: () => onPreview() }, icon("cube", 15), "Open studio without connecting")),
      grid,
      h("footer.home-foot", {},
        "Headset Studio is free, open-source software (GPL-3.0) and is not affiliated with Sony, soundcore/Anker or Apple. ",
        "Product names are trademarks of their owners. ",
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

  function deviceCardEl(d, i) {
    const M = modelInfo(d.model);
    const isPaired = paired ? paired.has(String(d.address || "").toLowerCase()) : null;
    const batt = batteryText(d.battery);
    const forget = h("button.home-forget", { type: "button", title: "Forget this device" }, icon("x", 14));
    forget.addEventListener("click", (e) => { e.stopPropagation(); forgetDevice(d.id); render(); });
    const card = h("button.home-card", { type: "button", style: { animationDelay: `${i * 60}ms` } },
      forget,
      artFor(d.model),
      h("div.home-name", {}, d.name || M.name),
      h("div.home-brand", {}, `${M.brand} · ${M.kind === "earbuds" ? "Wireless earbuds" : "Over-ear headphones"}`,
        M.status !== "verified" ? h("span.home-badge", { title: "Not yet tested on this model. Some settings may not work." }, "Experimental") : null),
      h("div.home-meta", {},
        h("span", {}, icon("timer", 13), ago(d.lastConnected)),
        batt ? h("span", {}, icon("battery", 13), batt) : null,
        isPaired === false ? h("span.warn", {}, icon("bt", 13), "Not paired with this PC") : null),
      h("div.home-cta", {}, icon("link", 15), "Connect"));
    card.addEventListener("click", () => onConnect({ kind: d.kind, address: d.address, name: d.name, model: d.model }));
    return card;
  }

  function render() {
    const list = knownDevices();
    sub.textContent = list.length
      ? "Pick a headset to connect. Make sure it's on and paired in Windows Bluetooth settings."
      : "No headsets yet. Add one that's paired with this PC, or try a demo.";
    grid.innerHTML = "";
    list.forEach((d, i) => grid.appendChild(deviceCardEl(d, i)));
    const add = h("button.home-card.add", { type: "button", style: { animationDelay: `${list.length * 60}ms` }, onclick: () => onAdd() },
      h("div.home-plus", {}, icon("plus", 26)),
      h("div.home-name", {}, "Add a device"),
      h("div.home-brand", {}, "A Sony or soundcore headset paired in Windows"));
    grid.appendChild(add);
    const demos = h("div.home-card.demo", { style: { animationDelay: `${(list.length + 1) * 60}ms` } },
      h("div.home-plus", {}, icon("play", 24)),
      h("div.home-name", {}, "Try without headphones"),
      h("div.home-brand", {}, "Simulated devices, every control works"),
      h("div.home-demos", {},
        ...previewModels().map((m) => h("button.btn.sm", { type: "button", onclick: () => onDemo(m.id) }, icon(m.kind === "earbuds" ? "earbuds" : "device", 15), m.name))));
    grid.appendChild(demos);
  }

  return {
    el,
    show() { render(); loadPaired(); document.body.classList.add("at-home"); },
    hide() { document.body.classList.remove("at-home"); },
    get open() { return document.body.classList.contains("at-home"); },
    refresh() { if (this.open) render(); },
  };
}
