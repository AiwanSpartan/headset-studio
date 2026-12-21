// Sidebar tabs for EarFun earbuds. A control whose read the earbuds refused is hidden; the equalizer can only be written.
import { h } from "./dom.js";
import { card, toggle, segmented, selectRow, note } from "./controls.js";
import { eqEditor } from "./eq-editor.js";
import { batteryCard, connectionCard, ifCap, showIf, isOn } from "./sennheiser-panels.js";
import { specOf, ANC_MODES, TRANSPARENCY_MODES, PROMPT_VOLUMES, EQ_LIMIT } from "../../protocol/earfun/commands.js";
import { modelInfo } from "../models.js";
import { actions } from "../store.js";

const READ_ONLY = "The app does not know this model, so it only reads the battery and firmware. Nothing is changed on the earbuds.";
const hz = (f) => (f >= 1000 ? f / 1000 + "k" : String(f));

export function earfunSoundPanel(ctx) {
  const M = modelInfo(ctx.store.model);
  const spec = specOf(ctx.store.model);
  const earfun = actions.earfun;
  if (spec.readOnly) return h("div.panel", {}, card("Sound", "sound", { id: "card-noise" }, note(READ_ONLY)));
  const noise = [segmented({ options: M.noise.map((n) => ({ value: n.value, label: n.label, icon: n.icon })), get: (s) => s.noiseMode, set: (v) => earfun.noise(v), size: "lg" })];
  if (spec.features.includes("modes")) {
    noise.push(
      showIf(selectRow({ label: "Noise cancelling type", iconName: "anc", options: ANC_MODES, get: (s) => s.ancMode, set: (v) => earfun.ancMode(v) }), (s, st) => (!isOn(st) || s.caps.ancMode !== false) && s.noiseMode === "anc"),
      showIf(h("div.sub-block", {}, segmented({ options: TRANSPARENCY_MODES, get: (s) => s.transMode, set: (v) => earfun.transMode(v) })), (s, st) => (!isOn(st) || s.caps.transMode !== false) && s.noiseMode === "ambient"),
    );
  }
  const eq = eqEditor({ range: EQ_LIMIT, unit: " dB", labels: spec.labels.map(hz), get: (s) => s.eq.slice(0, spec.bands.length), set: (bands) => earfun.eq(bands) });
  return h("div.panel", {},
    card("Noise control", "anc", { id: "card-noise" }, ...noise),
    card("Equalizer", "eq", { id: "card-eq" }, eq.el, note("The earbuds can't report their equalizer, so this shows what was last set from here.")),
  );
}

export function earfunControlsPanel(ctx) {
  const spec = specOf(ctx.store.model);
  const earfun = actions.earfun;
  if (spec.readOnly) return h("div.panel", {}, card("Controls", "touch", { id: "card-touch" }, note(READ_ONLY)));
  const row = (cap, label, sub, iconName, get, set) => ifCap(toggle({ label, sub, iconName, get, set }), cap);
  const kids = [row("game", "Game mode", "Less delay between picture and sound", "sound", (s) => s.gameMode, (v) => earfun.game(v))];
  if (spec.features.includes("touch")) kids.push(row("touch", "Touch controls", "Taps on the earbuds", "touch", (s) => s.touchOn, (v) => earfun.touch(v)));
  if (spec.features.includes("inEar")) kids.push(row("inEar", "In-ear detection", "Pauses when you take one out", "guide", (s) => s.inEar, (v) => earfun.inEar(v)));
  if (spec.features.includes("prompt")) kids.push(ifCap(selectRow({ label: "Voice prompt volume", iconName: "voice", options: PROMPT_VOLUMES, get: (s) => s.promptVolume, set: (v) => earfun.prompt(v) }), "prompt"));
  return h("div.panel", {}, card("Controls", "touch", { id: "card-touch" }, ...kids));
}

export function earfunDevicePanel(ctx) {
  const spec = specOf(ctx.store.model);
  return h("div.panel", {},
    batteryCard(ctx),
    connectionCard(),
    card("About this model", "info", { id: "card-support" },
      note(spec.readOnly ? READ_ONLY : "These settings come from the open-source Gadgetbridge project. They are experimental: this app has not been tried on a real pair. It never resets or renames the earbuds, changes pairing or starts a firmware update. Close the EarFun app on your phone first."),
    ),
  );
}
