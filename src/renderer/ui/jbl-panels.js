// Sidebar tab contents for JBL headphones and earbuds. Panels are built once per model. A setting shows when the connected
// headphones reported it (state.caps), and before connecting when the protocol table says the model has it, so the preview
// looks like the real thing. Nothing here is sent on its own: every control goes through actions.jbl (src/renderer/store.js).
import { h, icon } from "./dom.js";
import { card, toggle, segmented, selectRow, slider, note, bind } from "./controls.js";
import { specOf, demoSpec, SPATIAL_MODES, AUTO_OFF_MINUTES, BUTTONS, BUTTON_ACTIONS, ANC_BUTTON_ACTIONS, TAG, BALANCE_P4, BALANCE_RACE, AMBIENT_LEVEL_RANGE } from "../../protocol/jbl/commands.js";
import { modelInfo } from "../models.js";
import { actions } from "../store.js";

const jbl = actions.jbl;
const showIf = (el, fn) => { bind((s, st) => (el.style.display = fn(s, st) ? "" : "none")); return el; };
const on = (st) => st.conn.status === "connected";
const row = (iconName, title, sub, ...rest) => h("div.row", {}, h("div.row-icon", {}, icon(iconName, 17)), h("div.row-text", {}, h("span", {}, title), sub ? h("small", {}, sub) : null), ...rest);
const rowStack = (iconName, title, sub, control) => h("div.row.stack", {}, h("div.row-head", {}, h("div.row-icon", {}, icon(iconName, 17)), h("div.row-text", {}, h("span", {}, title), sub ? h("small", {}, sub) : null)), control);
const modeText = (el) => { bind((s) => (el.textContent = MODE_TEXT[s.noise] || "")); return el; };

const MODE_TEXT = {
  anc: "Blocks the sound around you.",
  ambient: "Lets the outside in through the microphones (Ambient Aware).",
  talk: "Lowers the music and lets voices through (TalkThru).",
  off: "No noise control. The headphones play as they are.",
};

/** Which settings a model has before it has said so itself (the protocol table, for the preview and the demo). */
function staticHas(spec, feature) {
  const race = spec.protocol === "race", earbuds = spec.kind === "earbuds", hasNoise = spec.modes.length > 0;
  switch (feature) {
    case "noise": return hasNoise;
    case "ambientLevel": return race && !earbuds && hasNoise;
    case "voiceAware": return race ? !earbuds : true;
    case "spatial": return !race && hasNoise && !/^(vibe|wave)/.test(spec.id);
    case "balance": return !earbuds;
    case "prompts": return !earbuds;
    case "autoOff": return true;
    case "volumeLimit": return race && !earbuds;
    case "inEar": return race && earbuds;
    case "buttons": return !!spec.buttons;
    case "ancButton": return !!spec.buttons;
    default: return false;
  }
}

function setup(ctx) {
  const M = modelInfo(ctx.store.model);
  const spec = demoSpec(specOf(ctx.store.model));
  // Visible when the headphones reported it; before that, when the model is known to have it.
  const has = (f) => (s, st) => (on(st) && s.ready ? !!s.caps[f] : staticHas(spec, f));
  return { M, spec, has, race: spec.protocol === "race" };
}

const noControl = (M) => note(M.link === null
  ? "Control for this model isn't supported yet: no open-source project documents how it is controlled, so the app sends it nothing. The demo shows what its settings would look like."
  : "");

/* ------------------------------------------------------------------ Sound */

export function jblSoundPanel(ctx) {
  const { M, spec, has, race } = setup(ctx);
  const cards = [];

  if (M.noise.length) {
    const kids = [
      segmented({
        options: M.noise.map((n) => ({ value: n.value, label: n.label, icon: n.icon })),
        get: (s) => s.noise, set: (v) => jbl.noise(v), size: M.noise.length > 2 ? "lg" : "",
      }),
      modeText(h("p.mode-text")),
    ];
    if (race && spec.kind === "headphones") {
      kids.push(showIf(h("div.sub-block", {},
        rowStack("ambient", "Ambient level", "How much of the outside you hear (Ambient Aware)",
          slider({ min: -AMBIENT_LEVEL_RANGE, max: AMBIENT_LEVEL_RANGE, center: true, get: (s) => s.ambientLevel, set: (v) => jbl.ambientLevel(v), format: (v) => (v > 0 ? "+" + v : String(v)) })),
      ), (s, st) => has("ambientLevel")(s, st) && s.noise === "ambient"));
    }
    cards.push(card("Noise control", "anc", { id: "card-noise" }, ...kids));
  } else {
    cards.push(card("Noise control", "anc", { id: "card-noise" }, note("This model has no noise control. Its settings are under Device.")));
  }

  if (staticHas(spec, "voiceAware") || race) {
    cards.push(showIf(card("VoiceAware", "voice", { id: "card-voiceaware" },
      toggle({ label: "VoiceAware", sub: "Lets your own voice through while you talk, so you hear yourself naturally", iconName: "voice", get: (s) => s.voiceAware, set: (v) => jbl.voiceAware(v) }),
      selectRow({
        label: "Level", sub: "How much of your own voice you hear", iconName: "volume",
        options: [{ value: 1, label: "Low" }, { value: 2, label: "Medium" }, { value: 3, label: "High" }],
        get: (s) => s.voiceAwareLevel, set: (v) => jbl.voiceAware(true, v), disabled: (s) => !s.voiceAware,
      }),
    ), has("voiceAware")));
  }

  if (staticHas(spec, "spatial")) {
    cards.push(showIf(card("Spatial sound", "cinema", { id: "card-spatial" },
      toggle({ label: "Spatial sound", sub: "Wider, more surrounding sound", iconName: "cinema", get: (s) => s.spatial, set: (v) => jbl.spatial(v) }),
      selectRow({
        label: "Mode", iconName: "music", options: SPATIAL_MODES.map((m) => ({ value: m.key, label: m.label })),
        get: (s) => s.spatialMode, set: (v) => jbl.spatial(true, v), disabled: (s) => !s.spatial,
      }),
    ), has("spatial")));
  }

  if (staticHas(spec, "balance")) {
    const max = race ? BALANCE_RACE : BALANCE_P4;
    cards.push(showIf(card("Balance", "sound", { id: "card-balance" },
      toggle({ label: "Adjust left / right balance", sub: "Shift the sound toward one side", iconName: "sound", get: (s) => s.balanceOn, set: (v) => jbl.balance(v) }),
      slider({
        min: -max, max, center: true, get: (s) => s.balance, set: (v) => jbl.balance(true, v), disabled: (s) => !s.balanceOn,
        format: (v) => (v === 0 ? "Centered" : `${Math.abs(v)} ${v < 0 ? "left" : "right"}`),
      }),
    ), has("balance")));
  }

  cards.push(card("Equalizer", "sound", { id: "card-eq" },
    note("The equalizer isn't supported yet. The format of the curves isn't documented well enough to write them safely, so the app leaves them alone.")));

  return h("div.panel", {}, ...cards);
}

/* ------------------------------------------------------------------ Controls */

export function jblControlsPanel(ctx) {
  const { M, spec, has } = setup(ctx);
  const actionOpts = BUTTON_ACTIONS.map((a) => ({ value: a.code, label: a.label }));
  const kids = [];
  if (staticHas(spec, "buttons")) {
    kids.push(h("div.pf-label", {}, "Multi-function button"));
    for (const b of BUTTONS) {
      kids.push(selectRow({ label: b.label, iconName: "touch", options: actionOpts, get: (s) => s[b.key], set: (v) => jbl.button(b.key, b.tag, v) }));
    }
    kids.push(h("div.pf-label", {}, "Noise control button"));
    kids.push(selectRow({
      label: "Press", sub: "What the noise control button steps through", iconName: "anc",
      options: ANC_BUTTON_ACTIONS.map((a) => ({ value: a.code, label: a.label })), get: (s) => s.btnAnc, set: (v) => jbl.button("btnAnc", TAG.BTN_ANC, v),
    }));
    kids.push(note("These are the actions the JBL app offers for each press."));
  } else {
    kids.push(note(M.kind === "earbuds"
      ? "The touch controls of these earbuds can't be changed from here yet. Use the JBL Headphones app on your phone."
      : "The buttons of these headphones can't be changed from here yet. Use the JBL Headphones app on your phone."));
  }
  kids.push(h("div.btn-row", {},
    ...[["single", "Press"], ["double", "Press twice"], ["long", "Hold"]].map(([k, label]) =>
      h("button.btn.ghost.sm", { type: "button", title: "Show on the 3D model", onclick: () => ctx.tryGesture(k, 1) }, label))));
  return h("div.panel", {}, card("Buttons", "touch", { id: "card-buttons" }, ...kids));
}

/* ------------------------------------------------------------------ Device */

function miniRing(label, iconName, pick) {
  const R = 30, CIRC = 2 * Math.PI * R;
  const el = h("div.mini-ring", { html: `<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="${R}" class="batt-track"/><circle cx="40" cy="40" r="${R}" class="batt-fill" stroke-dasharray="${CIRC}" stroke-dashoffset="${CIRC}"/></svg>` });
  const fill = el.querySelector(".batt-fill");
  const val = h("b");
  el.append(h("div.mr-center", {}, icon(iconName, 16)), h("div.mr-text", {}, h("span", {}, label), val));
  bind((s, st) => {
    const p = pick(s);
    const ok = p.level != null && p.level >= 0 && p.level <= 100 && st.conn.status === "connected";
    fill.setAttribute("stroke-dashoffset", ok ? CIRC * (1 - p.level / 100) : CIRC);
    el.classList.toggle("low", ok && p.level <= 15);
    el.classList.toggle("charging", ok && !!p.charging);
    val.textContent = ok ? `${p.level}%${p.charging ? " ⚡" : ""}` : "––";
  });
  return el;
}

export function jblDevicePanel(ctx) {
  const { M, spec, has, race } = setup(ctx);
  const info = (label, fn) => {
    const v = h("span.kv-v");
    bind((s, st) => (v.textContent = fn(s, st) || "—"));
    return h("div.kv", {}, h("span.kv-k", {}, label), v);
  };
  const buds = M.kind === "earbuds";
  const out = [];

  // A phone app (or another PC) holding the headphones is the usual reason for silence.
  out.push(showIf(card("No answer", "info", { id: "card-busy" },
    note("The headphones aren't answering. JBL headphones talk to one app at a time: close the JBL Headphones app on your phone, then reconnect.", "warn")),
    (s, st) => on(st) && s.noReply));
  if (M.link === null) out.push(card("Demo only", "info", { id: "card-unsupported" }, noControl(M)));

  out.push(card(null, null, { id: "card-battery", class: "hero" },
    buds
      ? h("div.batt-trio", {},
        miniRing("Left", "earbuds", (s) => ({ level: s.batteryL, charging: s.chargingL })),
        miniRing("Right", "earbuds", (s) => ({ level: s.batteryR, charging: s.chargingR })),
        miniRing("Case", "case", (s) => ({ level: s.batteryCase, charging: s.chargingCase })))
      : h("div.batt-trio", {}, miniRing("Battery", "device", (s) => ({ level: s.batteryL, charging: s.chargingL }))),
    h("div.batt-foot", {}, (() => { const t = h("span"); bind((s, st) => (t.textContent = on(st) ? "The headphones report their battery as it changes" : "Connect to read the battery level")); return t; })()),
  ));

  out.push(card("Connection", "bt", { id: "card-conn" }, h("div.kvs", {},
    info("Status", (s, st) => ({ connected: "Connected", connecting: "Connecting…", idle: "Not connected" })[st.conn.status]),
    info("Link", (s, st) => ({ native: race ? "Bluetooth serial (RFCOMM)" : "Bluetooth LE", webserial: "Web Serial", demo: "Demo" })[st.conn.kind] || null),
    info("Protocol", () => (race ? "Airoha RACE" : spec.demoOnly ? "None documented" : "JBL Protocol4")),
    info("Firmware", (s, st) => (on(st) ? s.firmware : null)),
    info("Product id", (s, st) => (on(st) && s.productId != null ? "0x" + s.productId.toString(16).padStart(4, "0") : null)),
    info("Address", (s, st) => (st.conn.address ? "••:••:••:••:" + st.conn.address.replace(/[^0-9a-f]/gi, "").slice(-4).toUpperCase().match(/../g).join(":") : null)),
  )));

  const power = [];
  if (staticHas(spec, "autoOff")) {
    power.push(showIf(selectRow({
      label: "Auto power off", sub: "Turn the headphones off after they have been idle", iconName: "timer",
      options: [{ value: 0, label: "Off" }, ...AUTO_OFF_MINUTES.map((m) => ({ value: m, label: m < 60 ? `${m} minutes` : m === 60 ? "1 hour" : `${m / 60} hours` }))],
      get: (s) => (s.autoOff ? s.autoOffMinutes : 0), set: (v) => (v ? jbl.autoOff(true, v) : jbl.autoOff(false)),
    }), has("autoOff")));
  }
  if (staticHas(spec, "prompts")) {
    power.push(showIf(selectRow({
      label: "Voice prompts", sub: race ? "Spoken messages, a tone, or nothing" : "Spoken messages on or off", iconName: "guide",
      options: race ? [{ value: "voice", label: "Voice" }, { value: "tone", label: "Tone" }, { value: "off", label: "Off" }] : [{ value: "voice", label: "On" }, { value: "tone", label: "Off" }],
      get: (s) => (race || s.prompts === "voice" ? s.prompts : "tone"), set: (v) => jbl.prompts(v),
    }), has("prompts")));
  }
  if (staticHas(spec, "volumeLimit")) {
    power.push(showIf(toggle({ label: "Volume limiter", sub: "Keeps the sound at a safer level", iconName: "volume", get: (s) => s.volumeLimit, set: (v) => jbl.volumeLimit(v) }), has("volumeLimit")));
  }
  if (staticHas(spec, "inEar")) {
    power.push(showIf(toggle({ label: "Wear detection", sub: "Pause when you take an earbud out", iconName: "ear", get: (s) => s.inEar, set: (v) => jbl.inEar(v) }), has("inEar")));
  }
  if (power.length) out.push(card("Power and sound", "power", { id: "card-power" }, ...power));

  out.push(card("Good to know", "info", { id: "card-note" },
    note("JBL headphones talk to one app at a time. If this app can't connect, close the JBL Headphones app on your phone first."),
    note("Experimental: written from other people's notes on the protocol and not yet checked on every model. Firmware updates and factory reset are never sent by this app.")));
  return h("div.panel", {}, ...out);
}
