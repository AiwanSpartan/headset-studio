// The LDAC setup guide: a small three-step dialog. Words and decisions live in ../ldac-guide.js.
import { h, icon } from "./dom.js";
import { store, subscribe, actions } from "../store.js";
import { modelInfo } from "../models.js";
import { Get } from "../../protocol/commands.js";
import { GetV1 } from "../../protocol/commands-v1.js";
import { isWindows } from "../ldac.js";
import { EXPECT, LINKS, TWO_DEVICES, checkStep, choices, formatLine, hasLdac, headphoneStep, spotTransmitter } from "../ldac-guide.js";
import "../ldac-guide.css";

const DONE = "studio.ldac.done";
const readDone = () => { try { return localStorage.getItem(DONE) || ""; } catch { return ""; } };

/** The button that goes next to the LDAC notes, or null where it has no use. */
export function ldacGuideButton(model) {
  if (!hasLdac(model) || !isWindows(navigator.userAgent)) return null;
  return h("button.btn.ghost.sm.ld-open", { type: "button", "aria-haspopup": "dialog", onclick: () => openLdacGuide() }, icon("sparkle", 14), "Help me set up LDAC");
}

export function openLdacGuide() {
  const opener = document.activeElement;
  const model = store.model;
  const driver = modelInfo(model).driver;
  let step = 0, simulated = null, simTimer = 0, path = readDone(), found = null;

  const format = h("p.ld-format", { role: "status" });
  const names = ["Headphones", "Your PC", "Check it"];
  const tabs = names.map((name, i) => h("button.ld-tab", { type: "button", onclick: () => go(i) }, h("b", {}, String(i + 1)), name));

  // Step 1
  const s1Text = h("p.ld-big");
  const turnOn = h("button.btn.primary.sm", { type: "button", onclick: () => (driver === "sony" ? actions.toggle("preferQuality", true) : actions.sc.flag("ldac", true)) }, "Turn it on");
  const s1Before = h("p.ld-dim");
  const s1Extra = h("p.ld-dim");

  // Step 2
  const ticks = {};
  const spotted = {};
  const cards = choices(driver).map((c) => {
    const tick = (ticks[c.id] = h("input", { type: "checkbox" }));
    tick.addEventListener("change", () => {
      path = tick.checked ? c.id : "";
      try { localStorage.setItem(DONE, path); } catch {}
      update();
    });
    spotted[c.id] = h("p.ld-spot", { role: "status" });
    const row = (label, text) => [h("dt", {}, label), h("dd", {}, text)];
    return h("section.ld-choice", { "aria-label": c.title },
      h("h3", {}, c.title),
      h("p", {}, c.what),
      h("dl", {}, ...row("Cost", c.cost), ...row("You need", c.need), ...row("The catch", c.catch)),
      h("p.ld-dim", {}, c.after),
      h("div.ld-foot", {},
        spotted[c.id],
        h("button.btn.ghost.sm", { type: "button", onclick: () => window.open(LINKS[c.id], "_blank") }, c.id === "usb" ? "Open FiiO's page" : "Open the maker's page"),
        h("label.ld-tick", {}, tick, "I've done this")));
  });

  // Step 3
  const s3Title = h("p.ld-big", { role: "status" });
  const s3Lead = h("p");
  const s3Fixes = h("ul");
  const s3Caveat = h("p.ld-dim");
  const play = h("button.btn.primary.sm", { type: "button", onclick: () => {
    play.disabled = true;
    simulated = null;
    simTimer = setTimeout(() => { play.disabled = false; simulated = store.state.preferQuality ? "LDAC" : "AAC"; update(); }, 900);
  } }, icon("play", 14), "Play music (simulated)");

  const panels = [
    h("div.ld-panel", {}, s1Text, h("div", {}, turnOn), s1Before, s1Extra),
    h("div.ld-panel.ld-choices", {}, ...cards),
    h("div.ld-panel", {}, s3Title, h("div", {}, play), s3Lead, s3Fixes, s3Caveat),
  ];
  const back = h("button.btn.ghost.sm", { type: "button", onclick: () => go(step - 1) }, "Back");
  const next = h("button.btn.primary.sm", { type: "button", onclick: () => (step === 2 ? close() : go(step + 1)) });
  const closer = h("button.icon-btn", { type: "button", title: "Close", "aria-label": "Close", onclick: () => close() }, icon("x", 16));
  const box = h("div.cd.ld.glass", { role: "dialog", "aria-modal": "true", "aria-labelledby": "ld-title" },
    h("header.cd-head", {},
      h("div", {}, h("h2", { id: "ld-title" }, "Set up LDAC"), h("p", {}, "LDAC is a higher quality Bluetooth format. Your headphones and your PC both need it.")),
      closer),
    format,
    h("nav.ld-tabs", { "aria-label": "Steps" }, ...tabs),
    h("div.ld-body", {}, ...panels),
    h("footer.ld-end", {}, h("p.ld-dim", {}, EXPECT), back, next));
  const overlay = h("div.modal", { onclick: (e) => { if (e.target === overlay) close(); } }, box);

  function update() {
    if (store.model !== model) return close();
    const s = store.state;
    const connected = store.conn.status === "connected";
    const demo = store.conn.kind === "demo";
    if (!connected) simulated = null;
    const key = driver === "sony" ? "preferQuality" : "ldac";
    const allowed = !!s[key];
    const facts = { connected, driver, model, codec: s.codec, demo, simulated, allowed, path, reported: store.known.has(key) };
    format.textContent = formatLine(facts);
    if (connected && !demo && driver === "sony" && s.codec && s.codec !== "Unknown") format.textContent += " " + TWO_DEVICES;

    const one = headphoneStep(facts);
    s1Text.textContent = one.text;
    s1Text.classList.toggle("ok", one.state === "on");
    turnOn.hidden = !one.canTurnOn;
    s1Before.textContent = one.before;
    s1Extra.textContent = one.extra;

    for (const id of Object.keys(ticks)) ticks[id].checked = path === id;
    spotted.driver.textContent = found && found.driver ? "The driver is installed on this PC. Now choose it for your headphones." : "";
    const bt = found && spotTransmitter(found.outputs);
    spotted.usb.textContent = bt ? `This PC sees "${bt}".` : found ? "No BT11 seen in your sound outputs. It may use another name." : "";

    const three = checkStep(facts);
    s3Title.textContent = three.title;
    s3Title.classList.toggle("ok", three.state === "ldac");
    s3Lead.textContent = three.lead;
    const list = three.fixes.join("\n");
    if (s3Fixes.dataset.list !== list) { s3Fixes.dataset.list = list; s3Fixes.replaceChildren(...three.fixes.map((f) => h("li", {}, f))); }
    s3Caveat.textContent = three.caveat;
    play.hidden = !(demo && connected && driver === "sony");
  }

  function go(i) {
    step = Math.max(0, Math.min(2, i));
    panels.forEach((p, j) => (p.hidden = j !== step));
    tabs.forEach((t, j) => (j === step ? t.setAttribute("aria-current", "step") : t.removeAttribute("aria-current")));
    back.style.visibility = step ? "visible" : "hidden";
    next.textContent = step === 2 ? "Done" : "Next";
    if (document.activeElement === back && !step) next.focus();
    ask();
    update();
  }

  // Sony only: read the format again while the user is on step 3. A read, never a change.
  function ask() {
    if (step !== 2 || driver !== "sony" || store.conn.status !== "connected" || store.conn.kind === "demo") return;
    store.session.send(store.state.protocol === "v1" ? GetV1.codec() : Get.codec());
  }

  // Keys stay in the dialog, so the app's own shortcuts don't act behind it.
  function onKey(e) {
    e.stopPropagation();
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key !== "Tab") return;
    const items = [...box.querySelectorAll("button, input")].filter((el) => !el.disabled && el.offsetParent && getComputedStyle(el).visibility !== "hidden");
    const first = items[0], last = items[items.length - 1];
    const inside = items.includes(document.activeElement);
    if (e.shiftKey && (!inside || document.activeElement === first)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (!inside || document.activeElement === last)) { e.preventDefault(); first.focus(); }
  }

  let closed = false;
  function close() {
    if (closed) return;
    closed = true;
    clearTimeout(simTimer);
    clearInterval(poll);
    unsubscribe();
    window.removeEventListener("keydown", onKey, true);
    overlay.classList.remove("in");
    setTimeout(() => overlay.remove(), 250);
    opener && opener.focus && opener.focus();
  }

  const unsubscribe = subscribe(() => update());
  const poll = setInterval(ask, 4000);
  window.addEventListener("keydown", onKey, true);
  document.body.appendChild(overlay);
  go(0);
  requestAnimationFrame(() => { overlay.classList.add("in"); next.focus(); });
  // Read-only look at this PC (app/ldac.cjs). Without it, the "I've done this" ticks are all there is.
  window.native?.ldacDetect?.().then((r) => { found = r; if (!closed) update(); }).catch(() => {});
}
