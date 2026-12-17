// Sidebar tab contents for Bowers & Wilkins headphones and earbuds. Built once per model and only containing what the
// model supports: noise control and pass-through, bass and treble, wear sensor and battery. Models without evidence for
// their control values (see protocol/bw/commands.js) get a clear "read only" note, and the controls only preview.
import { h, icon } from "./dom.js";
import { card, toggle, segmented, slider, note, bind } from "./controls.js";
import { miniRing } from "./samsung-panels.js";
import { specOf, supports, TONE_RANGE, VPT_LEVELS } from "../../protocol/bw/commands.js";
import { modelInfo } from "../models.js";
import { actions } from "../store.js";

const bw = actions.bw;
const on = (st) => st.conn.status === "connected";
const showIf = (el, fn) => { bind((s, st) => (el.style.display = fn(s, st) ? "" : "none")); return el; };
const MODE_TEXT = {
  anc: "Blocks the sound around you.",
  ambient: "Lets the outside in, so you can hear what is going on around you.",
  off: "No noise control. The headphones play as they are.",
};
const signed = (v) => (v > 0 ? "+" + v : String(v));

const READ_ONLY = "The app has no confirmed settings for this model yet, so it only reads the battery, name and firmware. Changes you make here only move the 3D preview; nothing is sent to the headphones.";

/* ------------------------------------------------------------------ Sound */

export function bwSoundPanel(ctx) {
  const M = modelInfo(ctx.store.model);
  const spec = specOf(ctx.store.model);
  const cards = [];

  const noise = [
    segmented({
      options: M.noise.map((n) => ({ value: n.value, label: n.label, icon: n.icon })),
      get: (s) => s.noise,
      set: (v) => bw.noise(v),
      size: "lg",
    }),
    (() => { const p = h("p.mode-text"); bind((s) => (p.textContent = MODE_TEXT[s.noise] || "")); return p; })(),
  ];
  if (spec.vpt) {
    noise.push(showIf(h("div.sub-block", {},
      h("div.row", {}, h("div.row-icon", {}, icon("ambient", 17)), h("div.row-text", {}, h("span", {}, "Pass-through level"), h("small", {}, "How much of the outside you hear"))),
      segmented({
        options: Array.from({ length: VPT_LEVELS }, (_, i) => ({ value: i, label: `Level ${i + 1}` })),
        get: (s) => s.vptLevel, set: (v) => bw.vptLevel(v),
      }),
    ), (s) => s.noise === "ambient"));
  }
  if (!supports(spec, "noise")) noise.push(note(READ_ONLY));
  cards.push(card("Noise control", "anc", { id: "card-noise" }, ...noise));

  if (supports(spec, "tone")) {
    const tone = (label, sub, key) => h("div.row.stack", {},
      h("div.row-head", {}, h("div.row-icon", {}, icon("sound", 17)), h("div.row-text", {}, h("span", {}, label), h("small", {}, sub))),
      slider({ min: -TONE_RANGE, max: TONE_RANGE, step: 5, center: true, get: (s) => s[key], set: (v) => bw[key](v), format: signed }));
    cards.push(card("Bass and treble", "sound", { id: "card-tone" },
      tone("Bass", "Fuller or lighter low notes", "bass"),
      tone("Treble", "Softer or brighter high notes", "treble"),
      note("Values are in the headphones' own steps, from −60 to +60."),
    ));
  }
  return h("div.panel", {}, ...cards);
}

/* ------------------------------------------------------------------ Controls */

export function bwControlsPanel(ctx) {
  const spec = specOf(ctx.store.model);
  const kids = [];
  if (supports(spec, "wear")) {
    kids.push(
      toggle({
        label: "Wear sensor", sub: "Pauses the music when you take the earbuds out and resumes it when you put them back",
        iconName: "ear", get: (s) => s.wearSensor, set: (v) => bw.wear(v),
      }),
    );
  } else {
    kids.push(note("Buttons, touch controls and the wear sensor can't be changed from here yet. Use the Bowers & Wilkins Music app on your phone for those."));
  }
  return h("div.panel", {}, card(supports(spec, "wear") ? "Wear sensor" : "Controls", "touch", { id: "card-wear" }, ...kids));
}

/* ------------------------------------------------------------------ Device */

export function bwDevicePanel(ctx) {
  const M = modelInfo(ctx.store.model);
  const spec = specOf(ctx.store.model);
  const earbuds = M.kind === "earbuds";
  const info = (label, fn) => {
    const v = h("span.kv-v");
    bind((s, st) => (v.textContent = fn(s, st) || "—"));
    return h("div.kv", {}, h("span.kv-k", {}, label), v);
  };
  const rings = earbuds
    ? [miniRing("Left", "earbuds", (s) => ({ level: s.batteryL })), miniRing("Right", "earbuds", (s) => ({ level: s.batteryR })), miniRing("Case", "case", (s) => ({ level: s.batteryCase }))]
    : [miniRing("Battery", "battery", (s) => ({ level: s.battery }))];
  const out = [
    card(null, null, { id: "card-battery", class: "hero" },
      h("div.batt-trio", {}, ...rings),
      h("div.batt-foot", {}, (() => { const t = h("span"); bind((s, st) => (t.textContent = on(st) ? "Battery as the headphones report it" : "Connect to read the battery level")); return t; })()),
    ),
    card("Connection", "bt", { id: "card-conn" },
      h("div.kvs", {},
        info("Status", (s, st) => ({ connected: "Connected", connecting: "Connecting…", idle: "Not connected" })[st.conn.status]),
        info("Link", (s, st) => ({ native: "Bluetooth LE", demo: "Demo " + (earbuds ? "earbuds" : "headphones") })[st.conn.kind] || null),
        info("Name", (s, st) => (on(st) ? s.deviceName : null)),
        info("Firmware", (s, st) => (on(st) ? s.firmware : null)),
      ),
    ),
    card("About this model", "info", { id: "card-support" },
      note(spec.source
        ? `Settings for this model come from ${spec.source}. It is experimental: it has not been confirmed on a real pair by this app yet.`
        : READ_ONLY),
    ),
  ];
  return h("div.panel", {}, ...out);
}
