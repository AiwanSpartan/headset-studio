// Sidebar tab contents for Huawei FreeBuds. Built once per model and only containing what the model has (see the feature lists in
// protocol/huawei/commands.js): noise control and its strength, the built-in equalizer presets, sound quality and low latency,
// pause when removed, the touch gestures, and battery. A model with no confirmed settings gets a plain note, and what you change
// there only moves the 3D preview.
import { h, icon } from "./dom.js";
import { card, toggle, segmented, selectRow, note, bind } from "./controls.js";
import { miniRing } from "./samsung-panels.js";
import {
  specOf, supports, holdSides, presetLabel,
  CANCEL_LEVELS, AWARE_LEVELS, TAP_ACTIONS, HOLD_ACTIONS, CYCLES, SWIPE_ACTIONS, QUALITY,
} from "../../protocol/huawei/commands.js";
import { modelInfo } from "../models.js";
import { actions } from "../store.js";

const hw = actions.hw;
const on = (st) => st.conn.status === "connected";
const showIf = (el, fn) => { bind((s, st) => (el.style.display = fn(s, st) ? "" : "none")); return el; };
const MODE_TEXT = {
  anc: "Blocks the sound around you.",
  ambient: "Lets the outside in through the earbud microphones.",
  off: "No noise control. The earbuds play as they are.",
};
const PREVIEW = "The app has no confirmed settings for this model yet, so it only reads the battery, name and firmware. Changes you make here only move the 3D preview; nothing is sent to the earbuds.";
// The captions say "earbuds"; the FreeBuds Studio is an over-ear, so its captions say "headphones".
const worded = (M, text) => (M.kind === "earbuds" ? text : text.replace("earbud microphones", "headphone microphones").replace(/take an earbud out/g, "take the headphones off").replace(/put it back\b/g, "put them back on").replace(/earbuds/g, "headphones"));
const opts = (list) => list.map((a) => ({ value: a.key, label: a.label }));
const sideName = (side) => (side === "L" ? "Left earbud" : "Right earbud");

/* ------------------------------------------------------------------ Sound */

export function huaweiSoundPanel(ctx) {
  const M = modelInfo(ctx.store.model);
  const spec = specOf(ctx.store.model);
  const has = (f) => supports(spec, f);
  const cards = [];

  /* Noise control */
  const kids = !M.noise.length ? [note("These earbuds have no noise control.")] : [
    segmented({
      options: M.noise.map((n) => ({ value: n.value, label: n.label, icon: n.icon })),
      get: (s) => s.noise,
      set: (v) => hw.noise(v),
      size: "lg",
    }),
    (() => { const p = h("p.mode-text"); bind((s) => (p.textContent = worded(M, MODE_TEXT[s.noise] || ""))); return p; })(),
  ];
  if (has("ancLevels")) {
    const levels = CANCEL_LEVELS.filter((l) => l.key !== "dynamic" || has("ancDynamic"));
    kids.push(showIf(h("div.sub-block", {},
      h("div.row", {}, h("div.row-icon", {}, icon("anc", 17)), h("div.row-text", {}, h("span", {}, "Noise cancelling strength"), h("small", {}, "Higher blocks more; Dynamic follows your surroundings"))),
      segmented({ options: opts(levels), get: (s) => s.ancLevel, set: (v) => hw.ancLevel(v) }),
    ), (s) => s.noise === "anc"));
  }
  if (has("voiceBoost")) {
    kids.push(showIf(h("div.sub-block", {},
      h("div.row", {}, h("div.row-icon", {}, icon("voice", 17)), h("div.row-text", {}, h("span", {}, "Awareness"), h("small", {}, "Voice boost makes voices stand out"))),
      segmented({ options: opts(AWARE_LEVELS), get: (s) => s.awareLevel, set: (v) => hw.awareLevel(v) }),
    ), (s) => s.noise === "ambient"));
  }
  if (!spec.control) kids.push(note(worded(M, PREVIEW)));
  cards.push(card("Noise control", "anc", { id: "card-noise" }, ...kids));

  /* Equalizer */
  if (has("eq")) {
    const chips = h("div.chips");
    for (const [, k] of spec.presets) {
      const b = h("button.chip", { type: "button", dataset: { key: k } }, presetLabel(k));
      b.addEventListener("click", () => hw.eq(k));
      chips.appendChild(b);
    }
    const custom = h("button.chip.on", { type: "button", disabled: true, title: "Made in Huawei AI Life" }, "Custom");
    chips.appendChild(custom);
    bind((s) => {
      chips.querySelectorAll(".chip[data-key]").forEach((c) => c.classList.toggle("on", c.dataset.key === s.eqPreset));
      custom.style.display = s.eqPreset === "custom" ? "" : "none";
    });
    cards.push(card("Equalizer", "sound", { id: "card-eq" },
      chips,
      h("p.mode-text", {}, "Pick one of the built-in sound profiles. Custom curves are made in Huawei AI Life; picking a preset here replaces the active one."),
    ));
  }

  /* Sound quality and delay */
  const extras = [];
  if (has("quality")) {
    extras.push(h("div.row.stack", {},
      h("div.row-head", {}, h("div.row-icon", {}, icon("sound", 17)), h("div.row-text", {}, h("span", {}, "Bluetooth priority"), h("small", {}, "Best sound quality uses a higher-bitrate link, so it can drop out more easily"))),
      segmented({ options: QUALITY.map((q) => ({ value: q.value, label: q.label })), get: (s) => !!s.preferQuality, set: (v) => hw.quality(v) }),
    ));
    extras.push(note(worded(M, "Changing this can make the earbuds reconnect for a moment.")));
  }
  if (has("latency")) {
    extras.push(toggle({
      label: "Low latency mode", sub: "Less delay between a game or video and what you hear",
      iconName: "game", get: (s) => s.latency, set: (v) => hw.latency(v),
    }));
  }
  if (extras.length) cards.push(card("Quality and delay", "game", { id: "card-quality" }, ...extras));

  return h("div.panel", {}, ...cards);
}

/* ------------------------------------------------------------------ Controls */

export function huaweiControlsPanel(ctx) {
  const M = modelInfo(ctx.store.model);
  const spec = specOf(ctx.store.model);
  const has = (f) => supports(spec, f);
  const out = [];

  /* Wearing */
  if (has("autoPause") || has("wear")) {
    const kids = [];
    if (has("autoPause")) {
      kids.push(toggle({
        label: "Pause when removed", sub: worded(M, "Pauses the music when you take an earbud out and resumes it when you put it back"),
        iconName: "ear", get: (s) => s.autoPause, set: (v) => hw.autoPause(v),
      }));
    }
    if (has("wear")) {
      const state = (key) => (s, st) => (on(st) ? (s[key] == null ? null : s[key] ? "In ear" : "Out of ear") : null);
      const info = (label, fn) => { const v = h("span.kv-v"); bind((s, st) => (v.textContent = fn(s, st) || "—")); return h("div.kv", {}, h("span.kv-k", {}, label), v); };
      kids.push(h("div.kvs", {}, info("Left earbud", state("wearL")), info("Right earbud", state("wearR"))));
    }
    out.push(card("Wearing", "ear", { id: "card-wear" }, ...kids));
  }

  /* Gestures */
  const gestures = [];
  const tapRow = (kind, side) => selectRow({
    label: sideName(side), iconName: "touch", options: opts(TAP_ACTIONS),
    visible: (o, s) => !s[kind + "Options"] || s[kind + "Options"].includes(o.value),
    get: (s) => s[kind + side], set: (v) => hw.tap(kind, side, v),
  });
  if (has("double")) gestures.push(h("div.pf-label", {}, "Double tap"), tapRow("double", "L"), tapRow("double", "R"));
  if (has("triple")) gestures.push(h("div.pf-label", {}, "Triple tap"), tapRow("triple", "L"), tapRow("triple", "R"));
  if (has("hold")) {
    gestures.push(h("div.pf-label", {}, "Touch and hold"));
    for (const side of holdSides(spec)) {
      gestures.push(selectRow({ label: sideName(side), iconName: "touch", options: opts(HOLD_ACTIONS), get: (s) => s["hold" + side], set: (v) => hw.hold(side, v) }));
    }
  }
  if (has("swipe")) {
    gestures.push(h("div.pf-label", {}, "Swipe"), selectRow({ label: "Slide along the stem", iconName: "volume", options: opts(SWIPE_ACTIONS), get: (s) => s.swipe, set: (v) => hw.swipe(v) }));
  }
  if (gestures.length) {
    gestures.push(h("div.btn-row", {},
      ...[["double", "Double tap"], ["triple", "Triple tap"], ["long", "Hold"]]
        .filter(([k]) => (k === "double" ? has("double") : k === "triple" ? has("triple") : has("hold")))
        .map(([k, label]) => h("button.btn.ghost.sm", { type: "button", title: "Show on the 3D model", onclick: () => ctx.tryGesture(k, 1) }, label))));
    gestures.push(note("Tap the earbuds on the 3D model, or these buttons, to try a gesture."));
    out.push(card("Touch controls", "touch", { id: "card-touch", badge: "Each earbud" }, ...gestures));
  } else {
    out.push(card("Touch controls", "touch", { id: "card-touch" }, note("The app has no confirmed gesture settings for this model. Use Huawei AI Life on your phone to change them.")));
  }

  /* Which modes a hold steps through */
  if (has("hold") && has("cycle")) {
    const cycleRows = holdSides(spec).map((side) => selectRow({ label: holdSides(spec).length > 1 ? sideName(side) : "Modes", iconName: "anc", options: opts(CYCLES), get: (s) => s["cycle" + side], set: (v) => hw.cycle(side, v) }));
    out.push(card("Noise control switching", "anc", { id: "card-cycle" },
      h("p.mode-text", {}, "Which noise control modes a touch and hold steps through when it is set to “Switch noise control”."),
      ...cycleRows));
  }
  return h("div.panel", {}, ...out);
}

/* ------------------------------------------------------------------ Device */

export function huaweiDevicePanel(ctx) {
  const M = modelInfo(ctx.store.model);
  const spec = specOf(ctx.store.model);
  const earbuds = M.kind === "earbuds" && spec.tws;
  const info = (label, fn) => {
    const v = h("span.kv-v");
    bind((s, st) => (v.textContent = fn(s, st) || "—"));
    return h("div.kv", {}, h("span.kv-k", {}, label), v);
  };
  const rings = earbuds
    ? [miniRing("Left", "earbuds", (s) => ({ level: s.batteryL, charging: s.chargingL })), miniRing("Right", "earbuds", (s) => ({ level: s.batteryR, charging: s.chargingR })), miniRing("Case", "case", (s) => ({ level: s.batteryCase, charging: s.chargingCase }))]
    : [miniRing("Battery", "battery", (s) => ({ level: s.battery }))];
  const out = [
    card(null, null, { id: "card-battery", class: "hero" },
      h("div.batt-trio", {}, ...rings),
      h("div.batt-foot", {}, (() => { const t = h("span"); bind((s, st) => (t.textContent = on(st) ? worded(M, "Battery as the earbuds report it") : "Connect to read the battery levels")); return t; })()),
    ),
    card("Connection", "bt", { id: "card-conn" },
      h("div.kvs", {},
        info("Status", (s, st) => ({ connected: "Connected", connecting: "Connecting…", idle: "Not connected" })[st.conn.status]),
        info("Link", (s, st) => ({ native: "Native RFCOMM (Windows)", webserial: "Web Serial", demo: worded(M, "Demo earbuds") })[st.conn.kind] || null),
        info("Name", (s, st) => (on(st) ? s.deviceName : null)),
        info("Firmware", (s, st) => (on(st) ? s.firmware : null)),
      ),
    ),
    card("About this model", "info", { id: "card-support" },
      note(spec.control
        ? `Settings for this model come from ${spec.source}. They are experimental: this app has not confirmed them on a real pair yet.`
        : worded(M, PREVIEW)),
      note(worded(M, "Only one app can control the earbuds at a time. If Huawei AI Life is connected on your phone and nothing answers, close it first.")),
    ),
  ];
  return h("div.panel", {}, ...out);
}
