// Sidebar tab contents for Nothing and CMF earbuds. Panels are built once per model and only contain the settings that model has.
// A read-only model (no project documents its values) shows what the earbuds report and says plainly that nothing is changed.
import { h, icon } from "./dom.js";
import { card, toggle, segmented, selectRow, slider, note, bind } from "./controls.js";
import { eqEditor } from "./eq-editor.js";
import { miniRing } from "./samsung-panels.js";
import { specOf, hasNoise, canWrite, actionsFor, GESTURE_TYPES, ANC_LEVELS, CUSTOM_EQ_RANGE, CUSTOM_EQ_BANDS, BASS_LEVELS, gestureKey, customPreset } from "../../protocol/nothing/commands.js";
import { modelInfo } from "../models.js";
import { actions } from "../store.js";

const nt = actions.nt;
const showIf = (el, fn) => { bind((s, st) => (el.style.display = fn(s, st) ? "" : "none")); return el; };
const on = (st) => st.conn.status === "connected";
const rowStack = (iconName, title, sub, control) => h("div.row.stack", {}, h("div.row-head", {}, h("div.row-icon", {}, icon(iconName, 17)), h("div.row-text", {}, h("span", {}, title), sub ? h("small", {}, sub) : null)), control);
const hint = (fn) => { const p = h("p.mode-text"); bind((s) => (p.textContent = fn(s) || "")); return p; };

const MODE_TEXT = {
  anc: "Blocks the sound around you.",
  ambient: "Lets the outside in through the earbud microphones.",
  off: "No noise control. The earbuds play as they are.",
};
const READ_ONLY_TEXT = "The app only reads this model (battery, firmware and its current mode). No open project documents what its settings accept, so nothing is changed on the earbuds. If you have them, Device → Report my device helps add support.";

/* ------------------------------------------------------------------ Sound */

export function nothingSoundPanel(ctx) {
  const M = modelInfo(ctx.store.model);
  const spec = specOf(ctx.store.model);
  const ro = !!spec.readOnly;
  const off = () => ro; // a control on a read-only model is shown but does nothing on the earbuds
  const cards = [];

  /* Noise control */
  if (hasNoise(spec)) {
    const kids = [];
    if (ro) kids.push(note(READ_ONLY_TEXT));
    kids.push(
      segmented({
        options: M.noise.map((n) => ({ value: n.value, label: n.label, icon: n.icon })),
        get: (s) => s.noise, set: (v) => nt.noise(v), size: M.noise.length > 2 ? "lg" : "", disabled: off,
      }),
      hint((s) => MODE_TEXT[s.noise]),
    );
    if (spec.levels.length > 1) {
      kids.push(showIf(h("div.sub-block", {},
        h("div.pf-label", {}, "Noise cancelling strength"),
        segmented({
          options: ANC_LEVELS.filter((l) => spec.levels.includes(l.value)).map((l) => ({ value: l.value, label: l.label, title: l.hint })),
          get: (s) => s.ancLevel, set: (v) => nt.ancLevel(v), disabled: off,
        }),
        hint((s) => (ANC_LEVELS.find((l) => l.value === s.ancLevel) || {}).hint),
      ), (s) => s.noise === "anc"));
    }
    cards.push(card("Noise control", "anc", { id: "card-noise" }, ...kids));
  } else {
    cards.push(card("Sound", "sound", { id: "card-noise" },
      note(ro ? READ_ONLY_TEXT : "These earbuds have no noise control. Their sound options are below, if they have any."),
    ));
  }

  /* Equalizer */
  const eqAnchor = h("span", { id: "card-eq" });
  if (spec.eq) {
    const custom = customPreset(spec);
    const chips = h("div.chips");
    for (const p of spec.presets) {
      const b = h("button.chip", { type: "button", dataset: { code: String(p.code) } }, p.label);
      b.addEventListener("click", () => (p.custom ? nt.customEq(ctx.store.state.customEq) : nt.eqPreset(p.code)));
      chips.appendChild(b);
    }
    bind((s) => chips.querySelectorAll(".chip").forEach((c) => c.classList.toggle("on", +c.dataset.code === s.eqPreset)));
    const kids = [chips];
    if (spec.customEq) {
      const ed = eqEditor({
        range: CUSTOM_EQ_RANGE, unit: " dB", labels: CUSTOM_EQ_BANDS.map((b) => b.label),
        get: (s) => s.customEq, set: (bands) => nt.customEq(bands),
      });
      kids.push(showIf(ed.el, (s) => s.eqPreset === custom), h("p.mode-text", {}, "Pick Custom, then drag the three points: bass, mid and treble."));
    }
    cards.push(card("Equalizer", "sound", { id: "card-eq" }, ...kids));
  } else if (cards.length) cards[0].prepend(eqAnchor); // hotspots that point at the equaliser land on the noise card

  /* Extras */
  const extras = [];
  if (canWrite(spec, "bass")) {
    extras.push(
      toggle({ label: "Ultra bass", sub: "Boosts the low end", iconName: "volume", get: (s) => s.bassOn, set: (v) => nt.bass(v) }),
      showIf(rowStack("sound", "Bass level", null, slider({ min: 1, max: BASS_LEVELS, get: (s) => s.bassLevel, set: (v) => nt.bass(true, v), format: (v) => String(v) })), (s) => s.bassOn),
    );
  }
  if (canWrite(spec, "spatial")) extras.push(toggle({ label: "Spatial audio", sub: "Widens the sound around you", iconName: "ambient", get: (s) => s.spatial, set: (v) => nt.spatial(v) }));
  if (canWrite(spec, "latency")) extras.push(toggle({ label: "Low lag mode", sub: "Less delay between a game or video and what you hear", iconName: "game", get: (s) => s.latency, set: (v) => nt.latency(v) }));
  if (extras.length) cards.push(card("Extras", "sparkle", { id: "card-extras" }, ...extras));

  return h("div.panel", {}, ...cards);
}

/* ------------------------------------------------------------------ Controls */

export function nothingControlsPanel(ctx) {
  const spec = specOf(ctx.store.model);
  const ro = !!spec.readOnly;
  const out = [];
  const kids = [];
  if (spec.gestures.length && !ro) {
    for (const side of ["L", "R"]) {
      const slots = spec.gestures.filter((g) => g.side === side);
      if (!slots.length) continue;
      kids.push(h("div.pf-label", {}, side === "L" ? "Left earbud" : "Right earbud"));
      for (const g of slots) {
        const t = GESTURE_TYPES.find((x) => x.type === g.type);
        kids.push(selectRow({
          label: t.label, iconName: "touch",
          options: actionsFor(spec, side, g.type).map((a) => ({ value: a.key, label: a.label })),
          get: (s) => s[gestureKey(side, g.type)], set: (v) => nt.gesture(side, g.type, v),
        }));
      }
    }
    kids.push(note("A single pinch always plays or pauses."));
  } else {
    kids.push(note(ro ? "These earbuds' pinch controls keep the settings from the Nothing X app. This model is only read by Headset Studio." : "The pinch controls on these earbuds keep the settings from the Nothing X app. A single pinch plays or pauses."));
  }
  kids.push(h("div.btn-row", {},
    ...[["single", "Pinch"], ["double", "Double"], ["triple", "Triple"], ["long", "Hold"]].map(([k, label]) =>
      h("button.btn.ghost.sm", { type: "button", title: "Show on the 3D model", onclick: () => ctx.tryGesture(k, 1) }, label)),
  ));
  kids.push(note("Tap the earbuds on the 3D model, or these buttons, to try a gesture."));
  out.push(card("Pinch controls", "touch", { id: "card-touch", badge: "Both earbuds" }, ...kids));

  if (spec.inEar) {
    out.push(card("Wearing", "earbuds", { id: "card-wear" },
      toggle({ label: "In-ear detection", sub: "Pauses the music when you take an earbud out, and resumes when you put it back", iconName: "earbuds", get: (s) => s.inEar, set: (v) => nt.inEar(v), disabled: () => ro }),
    ));
  }
  return h("div.panel", {}, ...out);
}

/* ------------------------------------------------------------------ Device */

export function nothingDevicePanel(ctx) {
  const M = modelInfo(ctx.store.model);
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
      h("div.batt-foot", {},
        (() => { const t = h("span"); bind((s, st) => (t.textContent = on(st) ? "The case level shows while the lid is open; the last reading is kept" : "Connect to read the battery levels")); return t; })()),
    ),
    card("Connection", "bt", { id: "card-conn" },
      h("div.kvs", {},
        info("Status", (s, st) => ({ connected: "Connected", connecting: "Connecting…", idle: "Not connected" })[st.conn.status]),
        info("Link", (s, st) => ({ native: "Native RFCOMM (Windows)", webserial: "Web Serial", demo: "Demo earbuds" })[st.conn.kind] || null),
        info("Firmware", (s, st) => (on(st) ? s.firmware : null)),
        info("Address", (s, st) => (st.conn.address ? st.conn.address.toUpperCase().match(/../g).join(":") : null)),
      ),
    ),
    card("This model", "info", { id: "card-support" },
      note(spec.readOnly
        ? `${M.name}: read-only. ${spec.generic ? "The app does not know this model yet, so it only reads the battery and the current mode." : "Nothing is written to the earbuds."}`
        : `${M.name}: experimental. The settings shown here come from ${spec.evidence}. They have not been confirmed on these earbuds by this app.`),
      note("Close the Nothing X app on your phone first: only one app at a time can hold the earbuds' control channel."),
    ),
  ];
  return h("div.panel", {}, ...out);
}
