// Sidebar tab contents for Google Pixel Buds. Panels are built once per model. A setting shows when the earbuds answered its
// read (state.caps), and before connecting when the model is known to have it, so the preview looks like the real thing.
// Nothing here is sent on its own: every control goes through actions.google (src/renderer/store.js).
import { h, icon } from "./dom.js";
import { card, toggle, segmented, selectRow, slider, note, bind } from "./controls.js";
import { miniRing } from "./samsung-panels.js";
import { specOf, supports, HOLD_ACTIONS, EQ_BANDS, EQ_RANGE, BALANCE_RANGE } from "../../protocol/google/commands.js";
import { modelInfo } from "../models.js";
import { actions } from "../store.js";

const g = actions.google;
const on = (st) => st.conn.status === "connected";
const showIf = (el, fn) => { bind((s, st) => (el.style.display = fn(s, st) ? "" : "none")); return el; };
const rowStack = (iconName, title, sub, control) => h("div.row.stack", {}, h("div.row-head", {}, h("div.row-icon", {}, icon(iconName, 17)), h("div.row-text", {}, h("span", {}, title), sub ? h("small", {}, sub) : null)), control);
const signed = (v) => (v > 0 ? "+" + v : String(v));

const MODE_TEXT = {
  anc: "Blocks the sound around you.",
  ambient: "Lets the outside in through the microphones, so you can hear what is going on around you.",
  adaptive: "Adjusts how much of the outside you hear to your surroundings.",
  off: "No noise control. The earbuds play as they are.",
};

const READ_ONLY = "Only the Pixel Buds Pro and Pixel Buds Pro 2 are documented, so for this model the app reads the battery and software versions and sends nothing else. Changes you make here only move the 3D preview.";

function setup(ctx) {
  const M = modelInfo(ctx.store.model);
  const spec = specOf(ctx.store.model);
  // Visible when the earbuds answered its read; before that, when the model is known to have it.
  const has = (f) => (s, st) => (on(st) && s.ready ? s.caps[f] === true : supports(spec, f));
  return { M, spec, has };
}

/* ------------------------------------------------------------------ Sound */

export function googleSoundPanel(ctx) {
  const { M, spec, has } = setup(ctx);
  const cards = [];

  if (M.noise.length) {
    const modeText = h("p.mode-text");
    bind((s) => (modeText.textContent = MODE_TEXT[s.noise] || ""));
    cards.push(card("Noise control", "anc", { id: "card-noise" },
      segmented({ options: M.noise.map((n) => ({ value: n.value, label: n.label, icon: n.icon })), get: (s) => s.noise, set: (v) => g.noise(v), size: M.noise.length > 3 ? "lg" : "lg" }),
      modeText,
      showIf(toggle({ label: "Conversation detection", sub: "Switches to Transparency by itself when you start talking", iconName: "chat", get: (s) => s.speech, set: (v) => g.flag("speech", v) }), has("speech")),
    ));
  } else {
    cards.push(card("Noise control", "anc", { id: "card-noise" }, note(READ_ONLY)));
  }

  if (supports(spec, "eq")) {
    const bands = EQ_BANDS.map((b) => rowStack("sound", b.label, b.hz,
      slider({ min: -EQ_RANGE, max: EQ_RANGE, step: 0.5, center: true, get: (s) => s.eq[b.key] ?? 0, set: (v) => g.eqBand(b.key, v), format: (v) => signed(v) + " dB" })));
    cards.push(showIf(card("Equalizer", "sound", { id: "card-eq", action: h("button.btn.ghost.sm", { type: "button", onclick: () => g.eqReset() }, "Reset") },
      ...bands,
      showIf(toggle({ label: "Volume EQ", sub: "Adds bass and treble at low volume so quiet music still sounds full", iconName: "volume", get: (s) => s.volumeEq, set: (v) => g.flag("volumeEq", v) }), has("volumeEq")),
      note(`Each band goes from −${EQ_RANGE} to +${EQ_RANGE} dB, as in the Pixel Buds app.`),
    ), has("eq")));
  }

  if (supports(spec, "balance")) {
    cards.push(showIf(card("Balance", "sound", { id: "card-balance" },
      slider({
        min: -BALANCE_RANGE, max: BALANCE_RANGE, step: 5, center: true, get: (s) => s.balance, set: (v) => g.balance(v),
        format: (v) => (v === 0 ? "Centered" : `${Math.abs(v)} ${v < 0 ? "left" : "right"}`),
      }),
      showIf(toggle({ label: "Mono audio", sub: "Plays the same sound in both ears", iconName: "sound", get: (s) => s.mono, set: (v) => g.flag("mono", v) }), has("mono")),
    ), has("balance")));
  }
  return h("div.panel", {}, ...cards);
}

/* ------------------------------------------------------------------ Controls */

export function googleControlsPanel(ctx) {
  const { M, spec, has } = setup(ctx);
  const cards = [];
  if (!spec.features.length) {
    cards.push(card("Controls", "touch", { id: "card-touch" }, note(READ_ONLY)));
    return h("div.panel", {}, ...cards);
  }

  const holdOptions = HOLD_ACTIONS.map((a) => ({ value: a.value, label: a.label }));
  const loopToggle = (key, label, sub, mode) => showIf(toggle({ label, sub, iconName: "anc", get: (s) => s[key], set: (v) => g.loop({ [key]: v }) }), (s, st) => !mode || M.noise.some((n) => n.value === mode));
  cards.push(showIf(card("Touch controls", "touch", { id: "card-touch" },
    toggle({ label: "Touch gestures", sub: "Tap, swipe and hold on the earbuds", iconName: "touch", get: (s) => s.gestures, set: (v) => g.flag("gestures", v) }),
    showIf(selectRow({ label: "Left, touch and hold", iconName: "earbuds", options: holdOptions, get: (s) => s.holdLeft, set: (v) => g.hold(v, ctx.store.state.holdRight), disabled: (s) => !s.gestures }), has("holdGesture")),
    showIf(selectRow({ label: "Right, touch and hold", iconName: "earbuds", options: holdOptions, get: (s) => s.holdRight, set: (v) => g.hold(ctx.store.state.holdLeft, v), disabled: (s) => !s.gestures }), has("holdGesture")),
  ), (s, st) => has("gestures")(s, st) || has("holdGesture")(s, st)));

  if (M.noise.length) {
    cards.push(showIf(card("Hold gesture cycle", "anc", { id: "card-loop" },
      note("When a hold gesture is set to Noise control, it steps through the modes you leave on here (at least two)."),
      loopToggle("loopActive", "Active noise cancelling", "Blocks outside sound", "anc"),
      loopToggle("loopAware", "Transparency", "Lets the outside in", "ambient"),
      loopToggle("loopAdaptive", "Adaptive", "Adjusts to your surroundings", "adaptive"),
      loopToggle("loopOff", "Off", "No noise control", "off"),
    ), has("ancLoop")));
  }

  cards.push(showIf(card("Wearing and connecting", "ear", { id: "card-wear" },
    showIf(toggle({ label: "On-head detection", sub: "Pauses the music when you take the earbuds out and resumes it when you put them back", iconName: "ear", get: (s) => s.ohd, set: (v) => g.flag("ohd", v) }), has("ohd")),
    showIf(toggle({ label: "Multipoint", sub: "Stay connected to two devices and switch between them", iconName: "link", get: (s) => s.multipoint, set: (v) => g.flag("multipoint", v) }), has("multipoint")),
  ), (s, st) => has("ohd")(s, st) || has("multipoint")(s, st)));
  return h("div.panel", {}, ...cards);
}

/* ------------------------------------------------------------------ Device */

export function googleDevicePanel(ctx) {
  const { spec } = setup(ctx);
  const info = (label, fn) => {
    const v = h("span.kv-v");
    bind((s, st) => (v.textContent = fn(s, st) || "—"));
    return h("div.kv", {}, h("span.kv-k", {}, label), v);
  };
  const place = (key) => (s, st) => (on(st) ? (s[key] ? "In the case" : "Out of the case") : null);
  return h("div.panel", {},
    card(null, null, { id: "card-battery", class: "hero" },
      h("div.batt-trio", {},
        miniRing("Left", "earbuds", (s) => ({ level: s.batteryL, charging: s.chargingL })),
        miniRing("Right", "earbuds", (s) => ({ level: s.batteryR, charging: s.chargingR })),
        miniRing("Case", "case", (s) => ({ level: s.batteryCase, charging: s.chargingCase }))),
      h("div.batt-foot", {}, (() => { const t = h("span"); bind((s, st) => (t.textContent = on(st) ? "The case level shows while a bud is in the case" : "Connect to read the battery levels")); return t; })()),
    ),
    card("Connection", "bt", { id: "card-conn" },
      h("div.kvs", {},
        info("Status", (s, st) => ({ connected: "Connected", connecting: "Connecting…", idle: "Not connected" })[st.conn.status]),
        info("Link", (s, st) => ({ native: "Bluetooth", demo: "Demo earbuds" })[st.conn.kind] || null),
        info("Firmware (earbuds)", (s, st) => (on(st) ? s.firmware : null)),
        info("Firmware (case)", (s, st) => (on(st) ? s.firmwareCase : null)),
        info("Left bud", place("inCaseL")),
        info("Right bud", place("inCaseR")),
      ),
    ),
    card("About this model", "info", { id: "card-support" },
      note(spec.source
        ? `Settings for this model come from ${spec.source}. It is experimental: it has not been confirmed on a real pair by this app yet. The app never changes automatic updates, diagnostics or setup settings, and never starts a firmware update.`
        : READ_ONLY),
    ),
  );
}
