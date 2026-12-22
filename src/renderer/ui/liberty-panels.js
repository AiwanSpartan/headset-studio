// Sidebar tab contents for the soundcore Liberty 4 NC.
import { h, icon } from "./dom.js";
import { card, toggle, segmented, selectRow, select, slider, note, bind } from "./controls.js";
import { eqEditor } from "./eq-editor.js";
import { profilePicker, profileBands } from "./eq-profiles.js";
import { EQ_PRESETS, EQ_CUSTOM, BAND_HZ, NC_MODES, TRANSPORT, TRANSPARENCY, BUTTON_ACTIONS, BUTTONS, GESTURE_LABEL, AUTO_OFF, VOLUME_REFRESH } from "../../protocol/soundcore/commands.js";
import { actions } from "../store.js";
import { isWindows, soundcoreLdacNote } from "../ldac.js";
import { ldacGuideButton } from "./ldac-guide.js";
import { scHas, scSpecOf, NC_MODES_LEGACY } from "../../protocol/soundcore/models.js";
import { eqPresetsFor, autoOffFor } from "../../protocol/soundcore/layouts.js";

const sc = actions.sc;
const MODE_TEXT = {
  nc: "Noise cancelling is on. Pick how the earbuds decide how strong it is.",
  transparency: "Transparency lets the outside in through the earbud mics.",
  normal: "Normal mode: no noise cancelling and no transparency.",
};
// Which settings a panel shows depends on the model (protocol/soundcore/models.js lists them per model).
const hasCap = (ctx, cap) => scHas(ctx.store.model, cap);
const orNull = (cond, el) => (cond ? el : null);
const showIf = (el, fn) => { bind((s, st) => (el.style.display = fn(s, st) ? "" : "none")); return el; };

/* ------------------------------------------------------------------ Sound */

export function libertySoundPanel(ctx) {
  const has = (cap) => hasCap(ctx, cap);
  const presets = eqPresetsFor(scSpecOf(ctx.store.model).layout);
  const eq = eqEditor({
    range: 6,
    unit: " dB",
    labels: BAND_HZ.map((f) => (f >= 1000 ? f / 1000 + "k" : String(f))),
    get: (s) => s.eqBands.map((v) => Math.round(v / 10)),
    set: (bands) => sc.eq(EQ_CUSTOM, bands.map((v) => v * 10)),
  });

  const profiles = profilePicker({
    bandsFor: (p) => profileBands(p, BAND_HZ, { range: 6, step: 0.1 }),
    current: (s) => s.eqBands.map((v) => v / 10),
    apply: (p, bands) => { sc.eq(EQ_CUSTOM, bands.map((v) => Math.round(v * 10))); ctx.toast(`${p.name} sound applied`); },
  });
  const presetRow = h("div.chips");
  const myRow = h("div.chips.mine");
  function renderPresets() {
    presetRow.innerHTML = "";
    for (const p of presets) {
      const b = h("button.chip", { type: "button", dataset: { code: p.id } }, p.name);
      b.addEventListener("click", () => sc.eq(p.id, p.v));
      presetRow.appendChild(b);
    }
    const custom = h("button.chip", { type: "button", dataset: { code: EQ_CUSTOM } }, "Custom");
    custom.addEventListener("click", () => sc.eq(EQ_CUSTOM, ctx.store.state.eqBands));
    if (hasCap(ctx, "eq")) presetRow.appendChild(custom);
    myRow.innerHTML = "";
    for (const p of hasCap(ctx, "eq") ? actions.myPresets() : []) {
      const del = h("span.chip-x", { title: "Delete" }, icon("x", 12));
      const b = h("button.chip.chip-mine", { type: "button" }, icon("sparkle", 12), p.name, del);
      b.addEventListener("click", (e) => {
        if (e.target.closest(".chip-x")) { actions.deletePreset(p.name); renderPresets(); return; }
        sc.eq(EQ_CUSTOM, p.bands);
        ctx.toast(`Applied “${p.name}”`);
      });
      myRow.appendChild(b);
    }
    myRow.style.display = myRow.children.length ? "" : "none";
  }
  renderPresets();
  bind((s) => presetRow.querySelectorAll(".chip").forEach((c) => c.classList.toggle("on", +c.dataset.code === s.eqPreset)));

  const saveInput = h("input.text-input", { type: "text", placeholder: "Name this sound…", maxlength: 24 });
  const saveBox = h("div.save-box", {}, saveInput,
    h("button.btn.primary.sm", { type: "button", onclick: doSave }, icon("check", 14), "Save"),
    h("button.btn.ghost.sm", { type: "button", onclick: () => saveBox.classList.remove("open") }, "Cancel"));
  function doSave() {
    const name = saveInput.value.trim();
    if (!name) { saveInput.focus(); return; }
    actions.savePreset(name);
    saveInput.value = "";
    saveBox.classList.remove("open");
    renderPresets();
    ctx.toast(`Saved “${name}” to this PC`);
  }
  saveInput.addEventListener("keydown", (e) => { if (e.key === "Enter") doSave(); if (e.key === "Escape") saveBox.classList.remove("open"); });

  const strength = h("div.nc-strength", {},
    h("div.row-head", {}, h("div.row-icon", {}, icon("anc", 17)), h("div.row-text", {}, h("span", {}, "Strength"), h("small", {}, "Manual noise cancelling level"))),
    slider({ min: 1, max: 5, get: (s) => Math.max(1, s.ncManual), set: (v) => sc.soundModes({ ncManual: v }), format: (v) => ["", "Light", "Low", "Medium", "High", "Max"][v] }),
  );
  const adaptive = h("div.nc-adaptive", {},
    toggle({ label: "Environment detection", sub: "Re-checks your surroundings as you move", iconName: "signal", get: (s) => s.envDetection, set: (v) => sc.soundModes({ envDetection: v }) }),
    (() => {
      const meter = h("div.level-meter", {}, ...[1, 2, 3, 4, 5].map((i) => h("span", { dataset: { i } })));
      bind((s) => meter.querySelectorAll("span").forEach((el) => el.classList.toggle("on", +el.dataset.i <= s.ncAdaptive)));
      return h("div.row", {}, h("div.row-icon", {}, icon("ear", 17)), h("div.row-text", {}, h("span", {}, "Current strength"), h("small", {}, "Chosen by the earbuds")), meter);
    })(),
  );
  const transport = h("div.row.stack", {},
    h("div.row-head", {}, h("div.row-icon", {}, icon("car", 17)), h("div.row-text", {}, h("span", {}, "Vehicle"), h("small", {}, "Tuned for engine and road noise"))),
    segmented({ options: TRANSPORT.map((t) => ({ value: t.code, label: t.label })), get: (s) => s.transport, set: (v) => sc.soundModes({ transport: v }) }),
  );

  return h("div.panel", {},
    !has("noise") ? card("Noise control", "anc", { id: "card-noise" }, note("This model has no noise cancelling or transparency mode.")) : card("Noise control", "anc", { id: "card-noise" },
      segmented({
        options: [
          { value: "nc", label: "Noise cancelling", icon: "anc" },
          { value: "transparency", label: "Transparency", icon: "ambient" },
          { value: "normal", label: "Normal", icon: "off" },
        ],
        get: (s) => s.ambient,
        set: (v) => sc.soundModes({ ambient: v }),
        size: "lg",
      }),
      (() => { const p = h("p.mode-text"); bind((s) => (p.textContent = MODE_TEXT[s.ambient] || "")); return p; })(),
      orNull(has("ncStrength"), showIf(h("div.sub-block", {},
        segmented({ options: NC_MODES.map((m) => ({ value: m.code, label: m.label })), get: (s) => s.ncMode, set: (v) => sc.soundModes({ ncMode: v }) }),
        showIf(adaptive, (s) => s.ncMode === 1),
        showIf(strength, (s) => s.ncMode === 0),
        showIf(transport, (s) => s.ncMode === 2),
      ), (s) => s.ambient === "nc")),
      orNull(has("ncLegacy"), showIf(h("div.sub-block", {},
        segmented({ options: NC_MODES_LEGACY.map((m) => ({ value: m.code, label: m.label })), get: (s) => Math.min(2, s.ncMode), set: (v) => sc.soundModes({ ncMode: v }) }),
      ), (s) => s.ambient === "nc")),
      orNull(has("transVocal"), showIf(h("div.sub-block", {},
        segmented({ options: TRANSPARENCY.map((m) => ({ value: m.code, label: m.label, icon: m.code ? "voice" : "ambient" })), get: (s) => s.transparency, set: (v) => sc.soundModes({ transparency: v }) }),
      ), (s) => s.ambient === "transparency")),
      orNull(has("wind"), showIf(toggle({ label: "Wind noise reduction", sub: "Cuts wind rumble on the outer mics", iconName: "wind", get: (s) => s.windNoise, set: (v) => sc.soundModes({ windNoise: v }) }), (s) => s.ambient !== "normal")),
    ),

    card("Equalizer", "sound", { id: "card-eq", action: h("button.icon-btn", { type: "button", title: "Back to Soundcore Signature", onclick: () => sc.eq(0, EQ_PRESETS[0].v) }, icon("refresh", 15)) },
      has("eq") ? profiles : null,
      h("div.pf-label", {}, "soundcore presets"),
      presetRow,
      myRow,
      has("eq") ? eq.el : null,
      orNull(has("hearId"), showIf(note("HearID is on. Picking a preset or drawing a curve replaces it."), (s) => !!(s.hearId && s.hearId.enabled))),
      !has("eq") ? null : h("div.eq-actions", {},
        h("button.btn.ghost.sm", { type: "button", onclick: () => { saveBox.classList.add("open"); saveInput.focus(); } }, icon("plus", 14), "Save as my preset"),
        h("span.eq-hint", {}, "Drag points · double-click to zero")),
      saveBox,
    ),

    orNull(has("ldac") || has("surround") || has("soundLeak") || has("gaming"), card("Sound", "sparkle", { id: "card-quality" },
      orNull(has("ldac"), toggle({ label: "LDAC", sub: (s) => (s.ldac ? "Hi-Res wireless. Dual connection is off while LDAC is on" : "Hi-Res wireless when your source supports it"), iconName: "sparkle", get: (s) => s.ldac, set: (v) => sc.flag("ldac", v) })),
      orNull(has("ldac") && isWindows(navigator.userAgent), note(soundcoreLdacNote({ model: ctx.store.model, windows: true }))),
      orNull(has("ldac"), ldacGuideButton(ctx.store.model)),
      orNull(has("surround"), toggle({ label: "3D surround", sub: "Wider, more spacious stage", iconName: "cube", get: (s) => s.surround, set: (v) => sc.flag("surround", v) })),
      orNull(has("soundLeak"), toggle({ label: "Sound leak compensation", sub: "Keeps the bass full when the fit isn't perfect", iconName: "ear", get: (s) => s.soundLeak, set: (v) => sc.flag("soundLeak", v) })),
      orNull(has("gaming"), toggle({ label: "Gaming mode", sub: "Lower latency for games and video", iconName: "game", get: (s) => s.gamingMode, set: (v) => sc.flag("gamingMode", v) })),
    )),
  );
}

/* ------------------------------------------------------------------ Controls */

export function libertyControlsPanel(ctx) {
  const actionOpts = BUTTON_ACTIONS.map((a) => ({ value: a.code, label: a.label }));
  const grid = h("div.btn-grid", {},
    h("span.bg-head"), h("span.bg-head", {}, "Left"), h("span.bg-head", {}, "Right"),
    ...["single", "double", "triple", "long"].flatMap((g) => {
      const slotL = BUTTONS.findIndex((b) => b.gesture === g && b.side === 0);
      const slotR = BUTTONS.findIndex((b) => b.gesture === g && b.side === 1);
      const try_ = h("button.bg-gesture", { type: "button", title: "Show on the 3D model" }, GESTURE_LABEL[g]);
      try_.addEventListener("click", () => ctx.tryGesture(g, 1));
      return [
        try_,
        select({ options: actionOpts, get: (s) => s.buttons[slotL], set: (v) => sc.button(slotL, v) }),
        select({ options: actionOpts, get: (s) => s.buttons[slotR], set: (v) => sc.button(slotR, v) }),
      ];
    }),
  );

  const cycle = (key, label, ic) => toggle({
    label, iconName: ic, get: (s) => s.cycle[key],
    set: (v) => {
      const c = { ...ctx.store.state.cycle, [key]: v };
      if (!c.nc && !c.transparency && !c.normal) { ctx.toast("Keep at least one mode in the cycle", "warn"); ctx.refresh(); return; }
      sc.cycle({ [key]: v });
    },
  });

  const has = (cap) => hasCap(ctx, cap);
  return h("div.panel", {},
    orNull(has("buttons"), card("Touch controls", "touch", { id: "card-touch", badge: "Both stems" },
      grid,
      note("Tap the stems on the 3D model to try a gesture."),
      toggle({ label: "Touch lock", sub: "Ignore taps on the stems", iconName: "lock", get: (s) => s.touchLock, set: (v) => sc.flag("touchLock", v) }),
      toggle({ label: "Touch tone", sub: "A soft click when a tap is recognised", iconName: "volume", get: (s) => s.touchTone, set: (v) => sc.flag("touchTone", v) }),
    )),
    orNull(has("cycle"), card("Noise control cycle", "anc", { id: "card-cycle" },
      h("p.mode-text", {}, "Modes the “Noise control” gesture steps through."),
      cycle("nc", "Noise cancelling", "anc"),
      cycle("transparency", "Transparency", "ambient"),
      cycle("normal", "Normal", "off"),
    )),
    orNull(!has("buttons") && !has("cycle"), card("Controls", "touch", { id: "card-touch" },
      orNull(has("touchTone"), toggle({ label: "Touch tone", sub: "A soft click when a tap is recognised", iconName: "volume", get: (s) => s.touchTone, set: (v) => sc.flag("touchTone", v) })),
      note("No button or gesture settings are known for this model. Sound and device settings are on the other tabs."))),
  );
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
    const has = p.level != null && st.conn.status === "connected";
    fill.setAttribute("stroke-dashoffset", has ? CIRC * (1 - p.level / 5) : CIRC);
    el.classList.toggle("low", has && p.level <= 1);
    el.classList.toggle("charging", has && !!p.charging);
    val.textContent = has ? `${p.level * 20}%${p.charging ? " ⚡" : ""}` : "––";
  });
  return el;
}

export function libertyDevicePanel(ctx) {
  const has = (cap) => hasCap(ctx, cap);
  const autoOffOpts = autoOffFor(scSpecOf(ctx.store.model).layout);
  const info = (label, fn) => {
    const v = h("span.kv-v");
    bind((s, store) => (v.textContent = fn(s, store) || "—"));
    return h("div.kv", {}, h("span.kv-k", {}, label), v);
  };
  const on = (st) => st.conn.status === "connected";

  return h("div.panel", {},
    card(null, null, { id: "card-battery", class: "hero" },
      has("buds")
        ? h("div.batt-trio", {},
          miniRing("Left", "earbuds", (s) => ({ level: s.batteryL, charging: s.chargingL })),
          miniRing("Right", "earbuds", (s) => ({ level: s.batteryR, charging: s.chargingR })),
          orNull(has("case"), miniRing("Case", "case", (s) => ({ level: s.caseBattery }))),
        )
        : h("div.batt-trio", {}, miniRing("Battery", "battery", (s) => ({ level: s.batteryL, charging: s.chargingL }))),
      h("div.batt-foot", {},
        (() => { const t = h("span"); bind((s, st) => (t.textContent = on(st) ? "Battery is reported in 20% steps" : "Connect to read the battery levels")); return t; })(),
        h("button.btn.ghost.sm", { type: "button", onclick: () => actions.refreshBattery() }, icon("refresh", 14), "Refresh")),
    ),
    card("Connection", "bt", { id: "card-conn" },
      h("div.kvs", {},
        info("Status", (s, st) => ({ connected: "Connected", connecting: "Connecting…", idle: "Not connected" })[st.conn.status]),
        info("Link", (s, st) => ({ native: "Native RFCOMM (Windows)", webserial: "Web Serial", demo: has("buds") ? "Demo earbuds" : "Demo headphones" })[st.conn.kind] || null),
        info("Firmware", (s, st) => (on(st) && s.firmwareL ? (s.firmwareR && s.firmwareR !== s.firmwareL ? `L ${s.firmwareL} · R ${s.firmwareR}` : s.firmwareL) : null)),
        info("Serial", (s, st) => (on(st) ? s.serial : null)),
        has("buds") ? info("Earbuds", (s, st) => (on(st) ? (s.twsConnected ? "Both connected" : "One earbud") : null)) : null,
        has("dual") ? info("Dual connection", (s, st) => (on(st) ? (s.dualConnections ? "On" : "Off") : null)) : null,
        info("Address", (s, st) => (st.conn.address ? st.conn.address.toUpperCase().match(/../g).join(":") : null)),
      ),
    ),
    orNull(has("wearing") || has("autoOff"), card("Wearing & power", "timer", { id: "card-power" },
      orNull(has("wearing"), toggle({ label: "Auto play / pause", sub: "Wear detection pauses when you take a bud out", iconName: "pause", get: (s) => s.autoPlayPause, set: (v) => sc.flag("autoPlayPause", v) })),
      orNull(has("wearingTone"), toggle({ label: "Wearing tone", sub: "Chime when you put the earbuds in", iconName: "guide", get: (s) => s.wearingTone, set: (v) => sc.flag("wearingTone", v) })),
      orNull(has("lowBattery"), toggle({ label: "Low battery prompt", sub: "Voice warning when the battery is low", iconName: "battery", get: (s) => s.lowBatteryPrompt, set: (v) => sc.flag("lowBatteryPrompt", v) })),
      orNull(has("autoOff"), toggle({ label: "Auto power off", sub: "When it is idle", iconName: "timer", get: (s) => s.autoOff, set: (v) => sc.autoOff(v, ctx.store.state.autoOffCode) })),
      orNull(has("autoOff"), selectRow({ label: "Turn off after", options: autoOffOpts.map((a) => ({ value: a.code, label: a.label })), get: (s) => s.autoOffCode, set: (v) => sc.autoOff(true, v), disabled: (s) => !s.autoOff })),
    )),
    orNull(has("volumeLimit"), card("Hearing protection", "volume", { id: "card-volume" },
      toggle({ label: "Limit high volume", sub: "Caps loudness to protect your hearing", iconName: "volume", get: (s) => s.volumeLimit, set: (v) => sc.volumeLimit(v, ctx.store.state.volumeLimitDb) }),
      h("div.row.slim", {}, h("div.row-icon", {}, icon("signal", 17)), h("div.row-text", {}, h("span", {}, "Limit")),
        slider({ min: 75, max: 100, get: (s) => s.volumeLimitDb, set: (v) => sc.volumeLimit(true, v), format: (v) => v + " dB", disabled: (s) => !s.volumeLimit })),
      selectRow({ label: "Volume reading", sub: "How often the level is measured", options: VOLUME_REFRESH.map((a) => ({ value: a.code, label: a.label })), get: (s) => s.volumeRefresh, set: (v) => sc.volumeRefresh(v), disabled: (s) => !s.volumeLimit }),
    )),
  );
}
