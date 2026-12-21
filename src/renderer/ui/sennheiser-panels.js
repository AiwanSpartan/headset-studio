// Sidebar tabs for Sennheiser headphones (MOMENTUM 4 and MOMENTUM True Wireless 4). A control whose read the headset
// refused is hidden. Also exports the battery and connection cards the other brands added with it use.
import { h } from "./dom.js";
import { card, toggle, segmented, slider, note, bind } from "./controls.js";
import { miniRing } from "./samsung-panels.js";
import { eqEditor } from "./eq-editor.js";
import { specOf, EQ_LABELS } from "../../protocol/sennheiser/commands.js";
import { modelInfo } from "../models.js";
import { actions } from "../store.js";

export const isOn = (st) => st.conn.status === "connected";
export const showIf = (el, fn) => { bind((s, st) => (el.style.display = fn(s, st) ? "" : "none")); return el; };
/** Shown until the connected headset has refused the matching read. */
export const ifCap = (el, cap) => showIf(el, (s, st) => !isOn(st) || s.caps[cap] !== false);

export function batteryCard(ctx) {
  const buds = modelInfo(ctx.store.model).kind === "earbuds";
  const foot = h("span");
  bind((s, st) => (foot.textContent = isOn(st) ? "Battery as the device reports it" : "Connect to read the battery level"));
  return card(null, null, { id: "card-battery", class: "hero" },
    h("div.batt-trio", {}, ...(buds
      ? [miniRing("Left", "earbuds", (s) => ({ level: s.batteryL, charging: s.chargingL })), miniRing("Right", "earbuds", (s) => ({ level: s.batteryR, charging: s.chargingR })), miniRing("Case", "case", (s) => ({ level: s.batteryCase }))]
      : [miniRing("Battery", "battery", (s) => ({ level: s.battery, charging: s.charging }))])),
    h("div.batt-foot", {}, foot),
  );
}

export function connectionCard() {
  const info = (label, fn) => {
    const v = h("span.kv-v");
    bind((s, st) => (v.textContent = fn(s, st) || "—"));
    return h("div.kv", {}, h("span.kv-k", {}, label), v);
  };
  return card("Connection", "bt", { id: "card-conn" },
    h("div.kvs", {},
      info("Status", (s, st) => ({ connected: "Connected", connecting: "Connecting…", idle: "Not connected" })[st.conn.status]),
      info("Link", (s, st) => ({ native: "Bluetooth", webserial: "Serial port", demo: "Demo headphones" })[st.conn.kind] || null),
      info("Name", (s, st) => (isOn(st) ? s.deviceName : null)),
      info("Firmware", (s, st) => (isOn(st) ? s.firmware : null)),
    ),
  );
}

const READ_ONLY = "The app does not know this model, so it only reads the battery and firmware. Nothing is changed on the headphones.";

export function sennheiserSoundPanel(ctx) {
  const M = modelInfo(ctx.store.model);
  const spec = specOf(ctx.store.model);
  const senn = actions.senn;
  if (spec.readOnly) return h("div.panel", {}, card("Sound", "sound", { id: "card-noise" }, note(READ_ONLY)));
  const adaptive = spec.extras.includes("adaptive");
  const m4 = !spec.buds;
  const level = h("div.sub-block", {},
    h("div.row.stack", {},
      h("div.row-head", {}, h("div.row-text", {}, h("span", {}, "Transparency level"), h("small", {}, m4 ? "0 is full noise cancelling, 100 lets the most sound in" : "How much of the outside you hear"))),
      slider({ min: 0, max: 100, step: spec.levelStep, get: (s) => s.transparencyLevel, set: (v) => senn.level(v), format: (v) => `${v}%` }),
    ),
  );
  // The MOMENTUM 4's level is part of noise cancelling and unused while it adapts; the earbuds' belongs to transparency.
  showIf(level, (s, st) => (!isOn(st) || s.caps.level !== false) && (m4 ? !s.adaptive && s.noiseMode !== "off" : s.noiseMode === "ambient"));
  const noise = [segmented({ options: M.noise.map((n) => ({ value: n.value, label: n.label, icon: n.icon })), get: (s) => s.noiseMode, set: (v) => senn.noise(v), size: "lg" }), level];
  if (adaptive) noise.push(ifCap(toggle({ label: "Adaptive noise cancelling", sub: "Follows the noise around you", iconName: "anc", get: (s) => s.adaptive, set: (v) => senn.adaptive(v) }), "ancModes"));
  noise.push(ifCap(h("div.sub-block", {},
    h("div.row-text", {}, h("span", {}, "Wind noise reduction")),
    segmented({ options: spec.windModes, get: (s) => s.windMode, set: (v) => senn.wind(v) }),
  ), "ancModes"));

  const eq = eqEditor({ range: 6, unit: " dB", labels: EQ_LABELS, get: (s) => s.eq.map((v) => v / 10), set: (bands) => senn.eq(bands.map((v) => Math.round(v * 10))) });
  return h("div.panel", {},
    card("Noise control", "anc", { id: "card-noise" }, ...noise),
    ifCap(card("Equalizer", "eq", { id: "card-eq" },
      eq.el,
      ifCap(toggle({ label: "Bass boost", iconName: "sound", get: (s) => s.bassBoost, set: (v) => senn.bass(v) }), "bass"),
    ), "eq"),
  );
}

export function sennheiserControlsPanel(ctx) {
  const spec = specOf(ctx.store.model);
  const senn = actions.senn;
  if (spec.readOnly) return h("div.panel", {}, card("Controls", "touch", { id: "card-touch" }, note(READ_ONLY)));
  const row = (cap, label, sub, iconName, get, set) => ifCap(toggle({ label, sub, iconName, get, set }), cap);
  const kids = [
    row("touchLock", "Touch controls", spec.buds ? "Off until the earbuds are switched off" : "Taps and swipes on the right ear cup", "touch", (s) => !s.touchLock, (v) => senn.touch(v)),
    row("smartPause", "Smart pause", "Pauses when you take them off", "guide", (s) => s.smartPause, (v) => senn.smartPause(v)),
    row("autoAnswer", "Auto answer calls", "Answers when you put them on", "voice", (s) => s.autoAnswer, (v) => senn.autoAnswer(v)),
  ];
  if (spec.extras.includes("comfortCall")) kids.push(row("comfortCall", "Comfort call", "Makes call audio easier to listen to", "voice", (s) => s.comfortCall, (v) => senn.comfortCall(v)));
  if (spec.extras.includes("onHead")) kids.push(row("onHead", "On-head detection", "Notices when you wear them", "guide", (s) => s.onHead, (v) => senn.onHead(v)));
  return h("div.panel", {}, card("Controls", "touch", { id: "card-touch" }, ...kids));
}

export function sennheiserDevicePanel(ctx) {
  const spec = specOf(ctx.store.model);
  return h("div.panel", {},
    batteryCard(ctx),
    connectionCard(),
    card("About this model", "info", { id: "card-support" },
      note(spec.readOnly ? READ_ONLY : "These settings come from open-source protocol projects (Gadgetbridge, momentum, hushd). They are experimental: this app has not been tried on a real pair. It never resets the headphones, changes paired devices or starts a firmware update. Close Sennheiser Smart Control on your phone first."),
    ),
  );
}
