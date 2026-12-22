// Sidebar tab contents for Bose headphones. Built once per model and only containing what the model supports: noise
// cancelling (High / Low / Off on the QC35, a 0 to 10 level on the Noise Cancelling Headphones 700), voice prompts, self voice
// and auto-off on the QC35, and the battery. Models without evidence for their values (see protocol/bose/commands.js) get a
// clear "read only" note, and their controls only preview. Nothing is sent on its own: every control goes through actions.bose.
import { h, icon } from "./dom.js";
import { card, toggle, segmented, selectRow, slider, note, bind } from "./controls.js";
import { miniRing } from "./samsung-panels.js";
import { specOf, supports, SIDETONE, AUTO_OFF, CNC_STEPS } from "../../protocol/bose/commands.js";
import { modelInfo } from "../models.js";
import { actions } from "../store.js";

const bose = actions.bose;
const on = (st) => st.conn.status === "connected";
const showIf = (el, fn) => { bind((s, st) => (el.style.display = fn(s, st) ? "" : "none")); return el; };
const QUIET_TEXT = "Quiet mode: full noise cancelling.";
const MODE_TEXT = {
  anc: "Full noise cancelling.",
  low: "Some noise cancelling. You still hear a little of what is around you.",
  off: "No noise cancelling. The headphones play as they are.",
  ambient: "Aware mode: the microphones let your surroundings in.",
  custom: "A mode you made in the Bose app.",
};

const READ_ONLY = "The app has no confirmed settings for this model yet, so it only reads the battery, name and firmware. Changes you make here only move the 3D preview; nothing is sent to the headphones.";

/* ------------------------------------------------------------------ Sound */

export function boseSoundPanel(ctx) {
  const M = modelInfo(ctx.store.model);
  const spec = specOf(ctx.store.model);
  const cards = [];

  if (M.noise.length) {
    const modeText = h("p.mode-text");
    bind((s) => (modeText.textContent = (s.noise === "anc" && spec.noiseStyle === "mode" ? QUIET_TEXT : MODE_TEXT[s.noise]) || ""));
    const kids = [
      segmented({ options: M.noise.map((n) => ({ value: n.value, label: n.label, icon: n.icon })), get: (s) => s.noise, set: (v) => bose.noise(v), size: "lg" }),
      modeText,
    ];
    if (supports(spec, "cnc")) {
      // The 700 counts its level from 0 (strongest) to 10 (weakest). The slider shows strength, so more is more.
      kids.push(h("div.sub-block", {},
        h("div.row.stack", {},
          h("div.row-head", {}, h("div.row-icon", {}, icon("anc", 17)), h("div.row-text", {}, h("span", {}, "Noise cancelling level"), h("small", {}, "10 is the strongest"))),
          slider({ min: 0, max: CNC_STEPS, step: 1, get: (s) => CNC_STEPS - (s.cnc ?? 0), set: (v) => bose.cnc(CNC_STEPS - v), format: (v) => `${v} of ${CNC_STEPS}` }),
        ),
      ));
    }
    if (!supports(spec, "noise")) kids.push(note(READ_ONLY));
    cards.push(card("Noise cancelling", "anc", { id: "card-noise" }, ...kids));
  } else {
    cards.push(card("Noise cancelling", "anc", { id: "card-noise" }, note(READ_ONLY)));
  }

  if (supports(spec, "sidetone")) {
    cards.push(card("Self voice", "voice", { id: "card-sidetone" },
      segmented({ options: SIDETONE.map((o) => ({ value: o.value, label: o.label })), get: (s) => s.sidetone, set: (v) => bose.sidetone(v) }),
      note("How much of your own voice you hear during calls."),
    ));
  }
  return h("div.panel", {}, ...cards);
}

/* ------------------------------------------------------------------ Controls */

export function boseControlsPanel(ctx) {
  const spec = specOf(ctx.store.model);
  const kids = [];
  if (supports(spec, "prompts")) {
    kids.push(toggle({ label: "Voice prompts", sub: "Spoken battery level, connection and mode announcements", iconName: "guide", get: (s) => s.promptsOn, set: (v) => bose.prompts(v) }));
  }
  if (supports(spec, "autoOff")) {
    kids.push(selectRow({
      label: "Auto-off", sub: "Turns the headphones off after this long without use", iconName: "timer",
      options: AUTO_OFF.map((o) => ({ value: o.value, label: o.label })), get: (s) => s.autoOff, set: (v) => bose.autoOff(v),
    }));
  }
  if (!kids.length) kids.push(note("Buttons, voice prompts and the other settings can't be changed from here yet. Use the Bose Music app on your phone for those."));
  return h("div.panel", {}, card("Controls", "touch", { id: "card-controls" }, ...kids));
}

/* ------------------------------------------------------------------ Device */

export function boseDevicePanel(ctx) {
  const spec = specOf(ctx.store.model);
  const info = (label, fn) => {
    const v = h("span.kv-v");
    bind((s, st) => (v.textContent = fn(s, st) || "—"));
    return h("div.kv", {}, h("span.kv-k", {}, label), v);
  };
  return h("div.panel", {},
    card(null, null, { id: "card-battery", class: "hero" },
      h("div.batt-trio", {}, miniRing("Battery", "battery", (s) => ({ level: s.battery }))),
      h("div.batt-foot", {}, (() => { const t = h("span"); bind((s, st) => (t.textContent = on(st) ? "Battery as the headphones report it" : "Connect to read the battery level")); return t; })()),
    ),
    card("Connection", "bt", { id: "card-conn" },
      h("div.kvs", {},
        info("Status", (s, st) => ({ connected: "Connected", connecting: "Connecting…", idle: "Not connected" })[st.conn.status]),
        info("Link", (s, st) => ({ native: "Bluetooth", demo: "Demo headphones" })[st.conn.kind] || null),
        info("Name", (s, st) => (on(st) ? s.deviceName : null)),
        info("Firmware", (s, st) => (on(st) ? s.firmware : null)),
      ),
    ),
    card("About this model", "info", { id: "card-support" },
      note(spec.source
        ? `Settings for this model come from ${spec.source}. It is experimental: it has not been confirmed on a real pair by this app yet. The app never renames the headphones, changes the paired-device list or starts a firmware update. A Bose headset talks to one app at a time, so close the Bose Music app on your phone first.`
        : READ_ONLY),
    ),
  );
}
