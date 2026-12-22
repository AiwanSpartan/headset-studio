// Sidebar tabs for USB gaming headsets. Built once per model, with only the settings HeadsetControl implements for it.
import { h } from "./dom.js";
import { card, toggle, segmented, selectRow, slider, note, bind } from "./controls.js";
import { eqEditor } from "./eq-editor.js";
import { miniRing } from "./samsung-panels.js";
import { HID_SPECS } from "../../protocol/hid/specs.js";
import { modelInfo } from "../models.js";
import { actions } from "../store.js";

const set = (key, value) => actions.hid.set(key, value);
const specOf = (ctx) => HID_SPECS[ctx.store.model];
/** Hide a card the connected variant turns out not to have (some product ids of a model have fewer features). */
const onlyIf = (el, feature) => { bind((s, st) => (el.style.display = st.session?.spec && !st.session.spec[feature] ? "none" : "")); return el; };
const live = (text) => { const span = h("span"); bind((s, st) => (span.textContent = text(s, st))); return span; };

function dongleNote(spec) {
  if (spec.demoOnly) return note(`Shown in the demo only. ${spec.demoOnly} Nothing is ever sent to a real headset.`);
  return note("Plug in the headset's USB dongle (or base station) before connecting. Bluetooth is not used.");
}
const UNREAD = "Most of these settings can't be read from the headset, so a control shows nothing until you choose a value here.";

/* ------------------------------------------------------------------ Sound */

export function hidSoundPanel(ctx) {
  const spec = specOf(ctx);
  const M = modelInfo(ctx.store.model);
  const cards = [];

  if (spec.noise) {
    cards.push(card("Noise cancelling", "anc", { id: "card-noise" },
      segmented({ options: M.noise.map((n) => ({ value: n.value, label: n.label, icon: n.icon })), get: (s) => s.noiseMode, set: (v) => actions.hid.noise(v), size: "lg" }),
    ));
  }
  if (spec.eq) {
    const { bands, presets, min, max } = spec.eq;
    const kids = [];
    if (presets.length) {
      const options = presets.map((p, i) => ({ value: i, label: p.name }));
      kids.push(options.length <= 4
        ? segmented({ options, get: (s) => s.eqPreset, set: (v) => set("eqPreset", v) })
        : selectRow({ label: "Preset", iconName: "sound", options, get: (s) => s.eqPreset, set: (v) => set("eqPreset", v) }));
    }
    if (bands.length) {
      const zeros = bands.map(() => 0);
      const editor = eqEditor({ get: (s) => (s.eqBands?.length === bands.length ? s.eqBands : zeros), set: (v) => set("eqBands", v), range: Math.max(-min, max), labels: bands, unit: " dB" });
      editor.el.querySelector("canvas").style.height = "210px"; // the editor's own height, set up front so it doesn't resize mid-layout
      kids.push(editor.el);
      kids.push(note("Drag a point to shape the sound."));
    } else kids.push(note("The presets are stored in the headset; this app can't draw or edit their curves."));
    cards.push(onlyIf(card("Equalizer", "sound", { id: "card-eq" }, ...kids), "eq"));
  }
  if (spec.sidetone) {
    const { max, labels } = spec.sidetone;
    const control = labels
      ? segmented({ options: labels.map((label, value) => ({ value, label })), get: (s) => s.sidetone, set: (v) => set("sidetone", v) })
      : slider({ min: 0, max, step: 1, get: (s) => s.sidetone ?? 0, set: (v) => set("sidetone", v), format: (v) => (v === 0 ? "Off" : max === 100 ? `${v}%` : `${v} of ${max}`) });
    cards.push(onlyIf(card("Sidetone", "voice", { id: "card-sidetone" }, control, note("How much of your own voice you hear from the microphone.")), "sidetone"));
  }
  if (!cards.length) cards.push(card("Sound", "sound", { id: "card-eq" }, note("This headset has no sound settings the app can change.")));
  return h("div.panel", {}, card("USB headset", "info", { id: "card-dongle" }, dongleNote(spec), note(UNREAD)), ...cards);
}

/* ------------------------------------------------------------------ Controls */

export function hidControlsPanel(ctx) {
  const spec = specOf(ctx);
  const kids = [];
  if (spec.micLed) {
    kids.push(h("div.sub-block", {}, h("div.pf-label", {}, "Mic mute light"),
      segmented({ options: ["Off", "Low", "Medium", "High"].map((label, value) => ({ value, label })), get: (s) => s.micLed, set: (v) => set("micLed", v) })));
  }
  if (spec.lights) kids.push(toggle({ label: "Lights", sub: "The lights on the headset", iconName: "info", get: (s) => s.lights, set: (v) => set("lights", v) }));
  if (spec.voicePrompts) kids.push(toggle({ label: "Voice prompts", sub: "Spoken announcements in the headset", iconName: "guide", get: (s) => s.voicePrompts, set: (v) => set("voicePrompts", v) }));
  if (spec.inactive) {
    kids.push(selectRow({
      label: "Turn off when idle", sub: "Switches the headset off after this long without sound", iconName: "timer",
      options: spec.inactive.map((m) => ({ value: m, label: m === 0 ? "Never" : m === 1 ? "1 minute" : `${m} minutes` })), get: (s) => s.inactive, set: (v) => set("inactive", v),
    }));
  }
  if (!kids.length) kids.push(note("This headset has no control settings the app can change. Use the buttons on the headset."));
  return h("div.panel", {}, card("Controls", "touch", { id: "card-controls" }, ...kids));
}

/* ------------------------------------------------------------------ Device */

/** ChatMix is 0 (all game) to 128 (all chat), 64 in the middle. */
export function chatmixText(v) {
  if (v == null) return "––";
  const pct = Math.round((Math.abs(v - 64) / 64) * 100);
  return pct === 0 ? "Balanced" : `${v < 64 ? "Game" : "Chat"} +${pct}%`;
}

export function hidDevicePanel(ctx) {
  const spec = specOf(ctx);
  const on = (st) => st.conn.status === "connected";
  const info = (label, fn) => h("div.kv", {}, h("span.kv-k", {}, label), h("span.kv-v", {}, live((s, st) => fn(s, st) || "—")));
  const battery = spec.battery
    ? card(null, null, { id: "card-battery", class: "hero" },
      h("div.batt-trio", {}, miniRing("Battery", "battery", (s) => ({ level: s.battery, charging: s.charging }))),
      h("div.batt-foot", {}, live((s, st) => (!on(st) ? "Connect to read the battery level" : !s.online ? "The headset is off or out of range" : s.battery == null ? "No battery level yet" : "Battery as the headset reports it"))))
    : card("Battery", "battery", { id: "card-battery" }, note("This headset doesn't report its battery level."));
  return h("div.panel", {},
    battery,
    spec.chatmix ? onlyIf(card("ChatMix", "voice", { id: "card-chatmix" },
      h("div.kvs", {}, info("Game / chat balance", (s, st) => (on(st) ? chatmixText(s.chatmix) : null))),
      note("Set with the dial or buttons on the headset; the app only shows it."),
    ), "chatmix") : null,
    card("Connection", "link", { id: "card-conn" },
      h("div.kvs", {},
        info("Status", (s, st) => ({ connected: "Connected", connecting: "Connecting…", idle: "Not connected" })[st.conn.status]),
        info("Link", (s, st) => ({ hid: "USB dongle", demo: "Demo headset" })[st.conn.kind] || null),
        info("Name", (s, st) => (on(st) ? st.conn.name : null)),
      ),
      dongleNote(spec),
    ),
    card("About this model", "info", { id: "card-support" },
      note("Experimental: the commands come from HeadsetControl, an open-source project, and have not been tried on a real headset by this app. The app only sends the settings shown here and never updates firmware. Close the maker's own software (SteelSeries GG, G HUB, NGENUITY, iCUE) if changes don't stick."),
    ),
  );
}
