// Sidebar tab contents for Realme and OnePlus earbuds. Panels are built once per model and only contain the settings that
// model's table (protocol/opo/commands.js) says it has.
import { h, icon } from "./dom.js";
import { card, toggle, segmented, selectRow, note, bind } from "./controls.js";
import { specOf, supports, FEATURES, ACTIONS, GESTURES, ANC_LEVELS } from "../../protocol/opo/commands.js";
import { modelInfo } from "../models.js";
import { actions } from "../store.js";
import { miniRing } from "./samsung-panels.js";

const opo = actions.opo;
const showIf = (el, fn) => { bind((s, st) => (el.style.display = fn(s, st) ? "" : "none")); return el; };
const on = (st) => st.conn.status === "connected";

const MODE_TEXT = {
  anc: "Blocks the sound around you.",
  ambient: "Lets the outside in through the earbud microphones.",
  off: "No noise control. The earbuds play as they are.",
};
const WEAR_TEXT = { in: "In ear", out: "Out of ear", case: "In the case" };
const CYCLE_MODES = [
  { key: "anc", label: "Noise cancelling", sub: "Blocks outside sound", iconName: "anc" },
  { key: "ambient", label: "Transparency", sub: "Lets outside sound in", iconName: "ambient" },
  { key: "off", label: "Off", sub: "No noise control", iconName: "off" },
];
const SOUND_SWITCHES = ["spatial", "dynamicBass", "volumeEnhancer", "windNoise", "hiRes", "gameMode"];
const ICONS = { spatial: "sound", dynamicBass: "sound", volumeEnhancer: "volume", windNoise: "ambient", hiRes: "sparkle", gameMode: "game", inEar: "earbuds", autoAnswer: "voice", dualConnection: "link" };

const featureToggle = (name) => toggle({
  label: FEATURES[name].label, sub: FEATURES[name].sub, iconName: ICONS[name] || "sound",
  get: (s) => !!s[name], set: (v) => opo.feature(name, v),
});

function unknownModel() {
  return h("div.panel", {}, card("This model", "info", { id: "card-unknown" },
    note("These earbuds are not one of the Realme or OnePlus models the app knows yet, so it can only show the battery and the firmware. Nothing is changed on the earbuds."),
  ));
}

/* ------------------------------------------------------------------ Sound */

export function opoSoundPanel(ctx) {
  const M = modelInfo(ctx.store.model);
  const spec = specOf(ctx.store.model);
  if (spec.generic) return unknownModel();
  const cards = [];

  if (supports(spec, "anc")) {
    const kids = [
      segmented({
        options: M.noise.map((n) => ({ value: n.value, label: n.label, icon: n.icon })),
        get: (s) => s.noise, set: (v) => opo.noise(v), size: "lg",
      }),
      (() => { const p = h("p.mode-text"); bind((s) => (p.textContent = MODE_TEXT[s.noise] || "")); return p; })(),
    ];
    if (spec.anc.levels) {
      const levels = ANC_LEVELS.filter((l) => spec.anc.levels[l.key]);
      kids.push(showIf(h("div.sub-block", {},
        h("div.pf-label", {}, "Noise cancelling strength"),
        segmented({ options: levels.map((l) => ({ value: l.key, label: l.label })), get: (s) => s.ancLevel, set: (v) => opo.ancLevel(v) }),
        h("p.mode-text", {}, "Adaptive adjusts to your surroundings by itself; Strong blocks the most."),
      ), (s) => s.noise === "anc"));
    }
    cards.push(card("Noise control", "anc", { id: "card-noise" }, ...kids));
  } else {
    cards.push(card("Noise control", "anc", { id: "card-noise" }, note("These earbuds have no noise control the app can change.")));
  }

  if (supports(spec, "eq")) {
    const chips = h("div.chips");
    for (const p of spec.eq) {
      const b = h("button.chip", { type: "button", dataset: { id: String(p.id) } }, p.name);
      b.addEventListener("click", () => opo.eq(p.id));
      chips.appendChild(b);
    }
    bind((s) => chips.querySelectorAll(".chip").forEach((c) => c.classList.toggle("on", s.eqPreset != null && +c.dataset.id === s.eqPreset)));
    cards.push(card("Equalizer", "sound", { id: "card-eq" }, chips, h("p.mode-text", {}, "Sound presets built into the earbuds.")));
  }

  const switches = SOUND_SWITCHES.filter((f) => supports(spec, f));
  if (switches.length) cards.push(card("Sound options", "sound", { id: "card-options" }, ...switches.map(featureToggle)));
  return h("div.panel", {}, ...cards);
}

/* ------------------------------------------------------------------ Controls */

export function opoControlsPanel(ctx) {
  const spec = specOf(ctx.store.model);
  if (spec.generic) return unknownModel();
  const out = [];

  if (supports(spec, "touch")) {
    const kids = [];
    for (const g of spec.touch) {
      const options = g.actions.map((a) => ({ value: a, label: ACTIONS[a].label }));
      kids.push(h("div.pf-label", {}, GESTURES[g.type].label));
      for (const side of spec.sides) {
        kids.push(selectRow({
          label: side.label, iconName: spec.sides.length > 1 ? "earbuds" : "touch", options,
          get: (s) => s.gestures[`${side.key}.${g.type}`] ?? "none",
          set: (v) => opo.gesture(side.key, g.type, v),
        }));
      }
    }
    kids.push(h("div.btn-row", {},
      ...[["single", "Tap"], ["double", "Double tap"], ["triple", "Triple tap"], ["long", "Hold"]].map(([k, label]) =>
        h("button.btn.ghost.sm", { type: "button", title: "Show on the 3D model", onclick: () => ctx.tryGesture(k, 1) }, label)),
    ));
    kids.push(note("Each gesture lists only what these earbuds accept. Tap the earbuds on the 3D model, or these buttons, to try one."));
    out.push(card("Touch controls", "touch", { id: "card-touch", badge: spec.sides.length > 1 ? "Both earbuds" : "" }, ...kids));
  }

  if (supports(spec, "cycle")) {
    const modes = CYCLE_MODES.filter((m) => m.key === "off" || spec.cycle.bits[m.key]);
    const kids = [
      h("p.mode-text", {}, "Which modes a touch and hold steps through. Pick at least two."),
      ...modes.map((m) => toggle({
        label: m.label, sub: m.sub, iconName: m.iconName,
        get: (s) => (s.cycle || []).includes(m.key),
        set: (v) => {
          const cur = ctx.store.state.cycle || [];
          const next = v ? [...cur, m.key] : cur.filter((k) => k !== m.key);
          opo.cycle(modes.map((x) => x.key).filter((k) => next.includes(k)));
        },
        disabled: (s) => (s.cycle || []).includes(m.key) && (s.cycle || []).length <= 2,
      })),
    ];
    out.push(card("Noise control switching", "anc", { id: "card-cycle" }, ...kids));
  }

  const wearing = ["inEar", "autoAnswer"].filter((f) => supports(spec, f));
  if (wearing.length) out.push(card("Wearing and calls", "earbuds", { id: "card-wear" }, ...wearing.map(featureToggle)));
  if (!out.length) out.push(card("Touch controls", "touch", { id: "card-touch" }, note("The app can't change this model's controls. Nothing is sent to the earbuds.")));
  return h("div.panel", {}, ...out);
}

/* ------------------------------------------------------------------ Device */

export function opoDevicePanel(ctx) {
  const spec = specOf(ctx.store.model);
  const info = (label, fn) => {
    const v = h("span.kv-v");
    bind((s, store) => (v.textContent = fn(s, store) || "—"));
    return h("div.kv", {}, h("span.kv-k", {}, label), v);
  };
  const wear = (key) => (s, st) => (on(st) ? WEAR_TEXT[s[key]] || null : null);
  const rings = spec.battery === "one"
    ? [miniRing("Battery", "earbuds", (s) => ({ level: s.battery, charging: s.charging }))]
    : [
      miniRing("Left", "earbuds", (s) => ({ level: s.batteryL, charging: s.chargingL })),
      miniRing("Right", "earbuds", (s) => ({ level: s.batteryR, charging: s.chargingR })),
      miniRing("Case", "case", (s) => ({ level: s.batteryCase, charging: s.chargingCase })),
    ];
  const out = [
    card(null, null, { id: "card-battery", class: "hero" },
      h("div.batt-trio", {}, ...rings),
      h("div.batt-foot", {}, (() => { const t = h("span"); bind((s, st) => (t.textContent = on(st) ? "The earbuds report their own battery as it changes" : "Connect to read the battery levels")); return t; })()),
    ),
    card("Connection", "bt", { id: "card-conn" },
      h("div.kvs", {},
        info("Status", (s, st) => ({ connected: "Connected", connecting: "Connecting…", idle: "Not connected" })[st.conn.status]),
        info("Link", (s, st) => ({ native: "Native RFCOMM (Windows)", webserial: "Web Serial", demo: "Demo earbuds" })[st.conn.kind] || null),
        info("Model", (s, st) => (on(st) ? modelInfo(st.model).name : null)),
        info("Firmware", (s, st) => (on(st) ? s.firmware : null)),
        spec.sides.length > 1 ? info("Left earbud", wear("wearL")) : null,
        spec.sides.length > 1 ? info("Right earbud", wear("wearR")) : null,
        info("Address", (s, st) => (st.conn.address ? st.conn.address.toUpperCase().match(/../g).join(":") : null)),
      ),
    ),
  ];
  if (spec.generic) out.push(card("This model", "info", { id: "card-unknown" }, note("These earbuds are not one of the Realme or OnePlus models the app knows yet, so it can only show the battery and the firmware. Nothing is changed on the earbuds.")));
  if (supports(spec, "dualConnection")) out.push(card("Connection options", "link", { id: "card-link" }, featureToggle("dualConnection")));
  return h("div.panel", {}, ...out);
}
