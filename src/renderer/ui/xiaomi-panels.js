// Sidebar tab contents for Xiaomi and Redmi earbuds. Panels are built once per model and only contain the settings that
// model's table (protocol/xiaomi/commands.js) says it has.
import { h } from "./dom.js";
import { card, toggle, segmented, selectRow, note, bind } from "./controls.js";
import { eqEditor } from "./eq-editor.js";
import { specOf, supports, readOnly, ANC_STRENGTHS, TRANSPARENCY, EQ_PRESETS, ACTIONS, LONG_ACTIONS, CYCLES, GESTURE_TYPES, EQ_HZ, EQ_RANGE } from "../../protocol/xiaomi/commands.js";
import { modelInfo } from "../models.js";
import { actions } from "../store.js";
import { miniRing } from "./samsung-panels.js";

const xm = actions.xm;
const showIf = (el, fn) => { bind((s, st) => (el.style.display = fn(s, st) ? "" : "none")); return el; };
const on = (st) => st.conn.status === "connected";

const MODE_TEXT = {
  anc: "Blocks the sound around you.",
  ambient: "Lets the outside in through the earbud microphones.",
  off: "No noise control. The earbuds play as they are.",
};
const DEMO_NOTE = "Xiaomi and Redmi earbuds only answer after a security handshake this app does not have yet, so they are shown here in the demo and the preview. Nothing is ever sent to real earbuds.";

function unknownModel(spec) {
  return h("div.panel", {}, card("This model", "info", { id: "card-unknown" },
    note(spec.generic
      ? "These earbuds are not one of the Xiaomi or Redmi models the app knows yet, so it can only show the battery and the firmware. Nothing is changed on the earbuds."
      : "Open-source clients only read the battery and the firmware of these earbuds. The app does not change anything on them."),
    note(DEMO_NOTE),
  ));
}

/* ------------------------------------------------------------------ Sound */

export function xiaomiSoundPanel(ctx) {
  const M = modelInfo(ctx.store.model);
  const spec = specOf(ctx.store.model);
  if (readOnly(spec)) return unknownModel(spec);
  const cards = [];

  if (spec.modes.length) {
    const kids = [
      segmented({ options: M.noise.map((n) => ({ value: n.value, label: n.label, icon: n.icon })), get: (s) => s.noise, set: (v) => xm.noise(v), size: "lg" }),
      (() => { const p = h("p.mode-text"); bind((s) => (p.textContent = MODE_TEXT[s.noise] || "")); return p; })(),
    ];
    if (spec.ancStrengths.length) {
      kids.push(showIf(h("div.sub-block", {},
        h("div.pf-label", {}, "Noise cancelling strength"),
        segmented({ options: ANC_STRENGTHS.filter((x) => spec.ancStrengths.includes(x.key)).map((x) => ({ value: x.key, label: x.label })), get: (s) => s.ancStrength, set: (v) => xm.strength("anc", v) }),
      ), (s) => s.noise === "anc"));
    }
    if (spec.adaptiveAnc) {
      kids.push(showIf(toggle({ label: "Adaptive noise cancelling", sub: "Adjusts the strength to your surroundings", iconName: "anc", get: (s) => s.adaptiveAnc, set: (v) => xm.flag("adaptiveAnc", v) }), (s) => s.noise === "anc"));
    }
    if (spec.transStrengths.length) {
      kids.push(showIf(h("div.sub-block", {},
        h("div.pf-label", {}, "Transparency type"),
        segmented({ options: TRANSPARENCY.filter((x) => spec.transStrengths.includes(x.key)).map((x) => ({ value: x.key, label: x.label })), get: (s) => s.transStrength, set: (v) => xm.strength("ambient", v) }),
      ), (s) => s.noise === "ambient"));
    }
    cards.push(card("Noise control", "anc", { id: "card-noise" }, ...kids));
  }

  if (spec.eq.length) {
    const chips = h("div.chips");
    for (const p of EQ_PRESETS.filter((x) => spec.eq.includes(x.key))) {
      const b = h("button.chip", { type: "button", dataset: { key: p.key } }, p.label);
      b.addEventListener("click", () => (p.key === "custom" ? xm.customEq(ctx.store.state.customEq) : xm.eqPreset(p.key)));
      chips.appendChild(b);
    }
    bind((s) => chips.querySelectorAll(".chip").forEach((c) => c.classList.toggle("on", c.dataset.key === s.eqPreset)));
    const kids = [chips];
    if (spec.customEq) {
      const ed = eqEditor({
        range: EQ_RANGE, unit: " dB", labels: EQ_HZ.map((f) => (f >= 1000 ? f / 1000 + "k" : String(f))),
        get: (s) => s.customEq, set: (bands) => xm.customEq(bands.map((v) => Math.round(v))),
      });
      kids.push(showIf(ed.el, (s) => s.eqPreset === "custom"), h("p.mode-text", {}, "Pick Custom, then drag the points to shape the sound."));
    }
    cards.push(card("Equalizer", "sound", { id: "card-eq" }, ...kids));
  }

  if (spec.adaptiveSound) {
    cards.push(card("Sound options", "sound", { id: "card-options" },
      toggle({ label: "Adaptive sound", sub: "Adjusts the sound to your surroundings", iconName: "sparkle", get: (s) => s.adaptiveSound, set: (v) => xm.flag("adaptiveSound", v) })));
  }
  if (!cards.length) cards.push(card("Sound", "sound", { id: "card-noise" }, note("These earbuds have no sound settings the app can change.")));
  cards.push(card(null, null, {}, note(DEMO_NOTE)));
  return h("div.panel", {}, ...cards);
}

/* ------------------------------------------------------------------ Controls */

export function xiaomiControlsPanel(ctx) {
  const spec = specOf(ctx.store.model);
  if (readOnly(spec)) return unknownModel(spec);
  const out = [];

  if (supports(spec, "touch")) {
    const kids = [];
    for (const g of spec.touch) {
      const type = GESTURE_TYPES.find((x) => x.key === g.type);
      const list = g.type === "long" ? LONG_ACTIONS : ACTIONS;
      const options = list.filter((a) => g.actions.includes(a.key)).map((a) => ({ value: a.key, label: a.label }));
      kids.push(h("div.pf-label", {}, type.label));
      for (const [side, label] of [["L", "Left earbud"], ["R", "Right earbud"]]) {
        kids.push(selectRow({ label, iconName: "earbuds", options, get: (s) => s.gestures[`${g.type}.${side}`] ?? g.actions[0], set: (v) => xm.gesture(g.type, side, v) }));
      }
    }
    kids.push(h("div.btn-row", {},
      ...[["single", "Tap"], ["double", "Double tap"], ["triple", "Triple tap"], ["long", "Hold"]].map(([k, label]) =>
        h("button.btn.ghost.sm", { type: "button", title: "Show on the 3D model", onclick: () => ctx.tryGesture(k, 1) }, label))));
    kids.push(note("Each gesture lists only what these earbuds accept."));
    out.push(card("Touch controls", "touch", { id: "card-touch", badge: "Both earbuds" }, ...kids));
  }

  if (spec.cycle) {
    const options = CYCLES.map((c) => ({ value: c.key, label: c.label }));
    out.push(card("Noise control switching", "anc", { id: "card-cycle" },
      h("p.mode-text", {}, "Which modes a touch and hold steps through, when it is set to “Switch noise control”."),
      selectRow({ label: "Left earbud", iconName: "earbuds", options, get: (s) => s.cycleL, set: (v) => xm.cycle("L", v) }),
      selectRow({ label: "Right earbud", iconName: "earbuds", options, get: (s) => s.cycleR, set: (v) => xm.cycle("R", v) }),
    ));
  }

  const wearing = [];
  if (spec.wear) wearing.push(toggle({ label: "Wear detection", sub: "Pauses the music when you take an earbud out", iconName: "earbuds", get: (s) => s.wear, set: (v) => xm.wear(v) }));
  if (spec.autoAnswer) wearing.push(toggle({ label: "Answer calls automatically", sub: "Pick up an incoming call when you put the earbuds in", iconName: "voice", get: (s) => s.autoAnswer, set: (v) => xm.flag("autoAnswer", v) }));
  if (wearing.length) out.push(card("Wearing and calls", "earbuds", { id: "card-wear" }, ...wearing));
  return h("div.panel", {}, ...out);
}

/* ------------------------------------------------------------------ Device */

export function xiaomiDevicePanel(ctx) {
  const spec = specOf(ctx.store.model);
  const info = (label, fn) => {
    const v = h("span.kv-v");
    bind((s, store) => (v.textContent = fn(s, store) || "—"));
    return h("div.kv", {}, h("span.kv-k", {}, label), v);
  };
  const out = [
    card(null, null, { id: "card-battery", class: "hero" },
      h("div.batt-trio", {},
        miniRing("Left", "earbuds", (s) => ({ level: s.batteryL, charging: s.chargingL })),
        miniRing("Right", "earbuds", (s) => ({ level: s.batteryR, charging: s.chargingR })),
        miniRing("Case", "case", (s) => ({ level: s.batteryCase, charging: s.chargingCase })),
      ),
      h("div.batt-foot", {}, (() => { const t = h("span"); bind((s, st) => (t.textContent = on(st) ? "The earbuds report their own battery as it changes" : "Connect to read the battery levels")); return t; })()),
    ),
    card("Connection", "bt", { id: "card-conn" },
      h("div.kvs", {},
        info("Status", (s, st) => ({ connected: "Connected", connecting: "Connecting…", idle: "Not connected" })[st.conn.status]),
        info("Link", (s, st) => ({ native: "Native RFCOMM (Windows)", webserial: "Web Serial", demo: "Demo earbuds" })[st.conn.kind] || null),
        info("Model", (s, st) => (on(st) ? modelInfo(st.model).name : null)),
        info("Firmware", (s, st) => (on(st) ? s.firmware : null)),
        info("Hardware", (s, st) => (on(st) ? s.hardware : null)),
        info("Address", (s, st) => (st.conn.address ? st.conn.address.toUpperCase().match(/../g).join(":") : null)),
      ),
    ),
  ];
  if (spec.dualConnection) out.push(card("Connection options", "link", { id: "card-link" },
    toggle({ label: "Connect to two devices", sub: "Stay connected to your phone and your PC at the same time", iconName: "link", get: (s) => s.dualConnection, set: (v) => xm.flag("dualConnection", v) })));
  if (readOnly(spec)) out.push(card("This model", "info", { id: "card-unknown" }, note(DEMO_NOTE)));
  return h("div.panel", {}, ...out);
}

