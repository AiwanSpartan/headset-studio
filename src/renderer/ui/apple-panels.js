// Sidebar tabs for AirPods. They are demo only, and every tab says so.
import { h } from "./dom.js";
import { card, segmented, note } from "./controls.js";
import { batteryCard, connectionCard } from "./sennheiser-panels.js";
import { modelInfo } from "../models.js";
import { actions } from "../store.js";

const DEMO_ONLY = "Demo only. AirPods settings travel over a channel a Windows app can't open, so nothing here reaches real AirPods. Change them on an iPhone, iPad or Mac.";

export function appleSoundPanel(ctx) {
  const M = modelInfo(ctx.store.model);
  const kids = M.noise.length
    ? [segmented({ options: M.noise.map((n) => ({ value: n.value, label: n.label, icon: n.icon })), get: (s) => s.noiseMode, set: (v) => actions.apple.noise(v), size: "lg" })]
    : [];
  return h("div.panel", {}, card("Noise control", "anc", { id: "card-noise" }, ...kids, note(DEMO_ONLY)));
}

export function appleControlsPanel() {
  return h("div.panel", {}, card("Controls", "touch", { id: "card-touch" }, note(DEMO_ONLY)));
}

export function appleDevicePanel(ctx) {
  return h("div.panel", {},
    batteryCard(ctx),
    connectionCard(),
    card("About this model", "info", { id: "card-support" }, note(DEMO_ONLY)),
  );
}
