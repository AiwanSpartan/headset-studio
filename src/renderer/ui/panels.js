// Sidebar tab contents.
import { h, icon } from "./dom.js";
import { profilePicker, profileBands } from "./eq-profiles.js";
import { bandLabels } from "./eq-editor.js";
import { card, toggle, segmented, selectRow, slider, radioCards, stepper, note, bind } from "./controls.js";
import { ambientDial } from "./dial.js";
import { eqEditor } from "./eq-editor.js";
import { eqPresetsFor, eqRangeOf, XM6_EQ_PRESETS, XM6_AUTO_OFF, AUTO_OFF, NC_BUTTON_MODES, QUICK_ACCESS, VOICE_ASSISTANT, S2C_SENSITIVITY, S2C_TIMEOUT } from "../../protocol/commands.js";
import { actions } from "../store.js";

const NOISE_TEXT = {
  anc: "Noise cancelling is on. The field around the cups blocks incoming sound.",
  ambient: "Ambient Sound lets the outside in. Turn up the level to hear more of your surroundings.",
  off: "Noise control is off. Sound passes through untouched.",
  wind: "Wind noise reduction is on.",
};

const hzOf = (label) => (label.endsWith("k") ? parseFloat(label) * 1000 : parseFloat(label));

export const GESTURES = {
  "swipe-up": { label: "Swipe up", action: "Volume up", icon: "▲" },
  "swipe-down": { label: "Swipe down", action: "Volume down", icon: "▼" },
  "swipe-forward": { label: "Swipe forward", action: "Next track", icon: "▶" },
  "swipe-back": { label: "Swipe backward", action: "Previous track", icon: "◀" },
  "double-tap": { label: "Double tap", action: "Play / pause · answer call", icon: "◉" },
  tap: { label: "Tap", action: "No action on its own", icon: "•" },
  hold: { label: "Cover with palm", action: "Quick Attention", icon: "✋" },
};

/* ------------------------------------------------------------------ Sound */

export function soundPanel(ctx) {
  const eq = eqEditor({
    get: (s) => s.eqBands,
    set: (bands) => actions.setEqBands(ctx.store.state.eqBass, bands),
    range: () => eqRangeOf(ctx.store.state.eqStep),
  });

  const profiles = profilePicker({
    bandsFor: (p) => {
      const s = ctx.store.state;
      return profileBands(p, bandLabels(s.eqBands.length || 10).map(hzOf), { range: eqRangeOf(s.eqStep), step: 1 });
    },
    current: (s) => s.eqBands,
    apply: (p, bands) => {
      actions.setEqBands(ctx.store.state.eqBass === null ? null : 0, bands, { preset: 0xa0 });
      ctx.toast(`${p.name} sound applied`);
    },
  });
  const presetRow = h("div.chips");
  const myRow = h("div.chips.mine");
  function renderPresets() {
    presetRow.innerHTML = "";
    for (const p of eqPresetsFor(ctx.store.state.eqPresetIds || (ctx.store.conn.status === "connected" ? null : XM6_EQ_PRESETS))) {
      const b = h("button.chip", { type: "button", dataset: { code: p.code } }, p.name);
      b.addEventListener("click", () => actions.setEqPreset(p.code));
      presetRow.appendChild(b);
    }
    myRow.innerHTML = "";
    for (const p of actions.myPresets()) {
      const del = h("span.chip-x", { title: "Delete" }, icon("x", 12));
      const b = h("button.chip.chip-mine", { type: "button" }, icon("sparkle", 12), p.name, del);
      b.addEventListener("click", (e) => {
        if (e.target.closest(".chip-x")) { actions.deletePreset(p.name); renderPresets(); return; }
        const n = ctx.store.state.eqBands.length;
        const bands = Array.from({ length: n }, (_, i) => p.bands[Math.round((i / Math.max(1, n - 1)) * (p.bands.length - 1))] ?? 0);
        actions.setEqBands(ctx.store.state.eqBass === null ? null : p.bass ?? 0, bands);
        ctx.toast(`Applied “${p.name}”`);
      });
      myRow.appendChild(b);
    }
    myRow.style.display = myRow.children.length ? "" : "none";
  }
  renderPresets();
  let presetKey = "";
  bind((s, store) => {
    // The headset reports its own preset list after connecting: rebuild the chips when it does.
    const key = String(s.eqPresetIds) + store.conn.status;
    if (key !== presetKey) { presetKey = key; renderPresets(); }
    presetRow.querySelectorAll(".chip").forEach((c) => c.classList.toggle("on", +c.dataset.code === s.eqPreset));
  });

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

  return h("div.panel", {},
    card("Noise control", "anc", { id: "card-noise" },
      segmented({
        options: [
          { value: "anc", label: "Noise cancelling", icon: "anc" },
          { value: "ambient", label: "Ambient", icon: "ambient" },
          { value: "off", label: "Off", icon: "off" },
        ],
        get: (s) => (s.noiseMode === "wind" ? "anc" : s.noiseMode),
        set: (v) => actions.setNoise({ noiseMode: v }),
        size: "lg",
      }),
      (() => { const p = h("p.mode-text"); bind((s) => (p.textContent = NOISE_TEXT[s.noiseMode] || "")); return p; })(),
      h("div.dial-wrap", {},
        ambientDial({ get: (s) => s.ambientLevel, set: (v) => actions.setNoise({ ambientLevel: v }), disabled: (s) => s.noiseMode !== "ambient" }),
        h("div.dial-side", {},
          toggle({ label: "Focus on voice", sub: "Lets voices through more clearly", iconName: "voice", get: (s) => s.focusVoice, set: (v) => actions.setNoise({ focusVoice: v }), disabled: (s) => s.noiseMode !== "ambient" }),
          (() => {
            // Only on headsets that report noise control type 0x19 (the XM6 does).
            const wrap = h("div.auto-amb", {},
              toggle({ label: "Auto Ambient Sound", sub: "Adjusts the level to how loud it is around you", iconName: "sparkle", get: (s) => s.autoAmbient, set: (v) => actions.setNoise({ autoAmbient: v }), disabled: (s) => s.noiseMode !== "ambient" }),
              segmented({ options: [{ value: 0, label: "Standard" }, { value: 1, label: "High" }, { value: 2, label: "Low" }], get: (s) => s.ambientSensitivity, set: (v) => actions.setNoise({ ambientSensitivity: v }), disabled: (s) => s.noiseMode !== "ambient" || !s.autoAmbient }),
            );
            bind((s) => (wrap.style.display = s.noiseVariant === 0x19 ? "" : "none"));
            return wrap;
          })(),
          (() => { const n = h("p.hint"); bind((s) => { n.textContent = s.noiseMode === "ambient" ? "Drag the ring, scroll, or use arrow keys." : "Switch to Ambient to adjust the level."; }); return n; })(),
        ),
      ),
    ),

    card("Equalizer", "sound", { id: "card-eq", action: h("button.icon-btn", { type: "button", title: "Reset to flat", onclick: () => actions.setEqBands(ctx.store.state.eqBass === null ? null : 0, ctx.store.state.eqBands.map(() => 0)) }, icon("refresh", 15)) },
      profiles,
      h("div.pf-label", {}, "Headset presets"),
      presetRow,
      myRow,
      eq.el,
      (() => {
        // Clear Bass exists on 5-band headsets; the XM6 reports a plain 10-band curve instead.
        const row = h("div.row.slim", {}, h("div.row-icon", {}, icon("signal", 17)), h("div.row-text", {}, h("span", {}, "Clear Bass")),
          slider({ min: -10, max: 10, get: (s) => s.eqBass ?? 0, set: (v) => actions.setEqBands(v, ctx.store.state.eqBands), format: (v) => (v > 0 ? "+" : "") + v, center: true }));
        bind((s) => (row.style.display = s.eqBass === null ? "none" : ""));
        return row;
      })(),
      h("div.eq-actions", {},
        h("button.btn.ghost.sm", { type: "button", onclick: () => { saveBox.classList.add("open"); saveInput.focus(); } }, icon("plus", 14), "Save as my preset"),
        h("span.eq-hint", {}, "Drag points · double-click to zero")),
      saveBox,
    ),

    card("Sound quality", "sparkle", { id: "card-quality" },
      toggle({ label: "DSEE Extreme", sub: "AI upscaling for compressed music", iconName: "sparkle", get: (s) => s.dsee, set: (v) => actions.toggle("dsee", v) }),
      h("div.row.stack", {},
        h("div.row-head", {}, h("div.row-icon", {}, icon("bt", 17)), h("div.row-text", {}, h("span", {}, "Bluetooth connection"), h("small", {}, "Quality uses LDAC when the source supports it. The headphones reconnect for a few seconds when you switch."))),
        segmented({ options: [{ value: true, label: "Prioritize sound quality" }, { value: false, label: "Prioritize stable connection" }], get: (s) => s.preferQuality, set: (v) => actions.toggle("preferQuality", v) }),
      ),
    ),
  );
}

/* ------------------------------------------------------------------ Controls */

export function controlsPanel(ctx) {
  const gestureList = h("div.gestures",
    {},
    ...["swipe-up", "swipe-down", "swipe-forward", "swipe-back", "double-tap", "hold"].map((k) => {
      const g = GESTURES[k];
      const b = h("button.gesture", { type: "button", title: "Show on the 3D model" }, h("span.g-glyph", {}, g.icon), h("span.g-label", {}, g.label), h("span.g-action", {}, g.action));
      b.addEventListener("click", () => ctx.tryGesture(k));
      return b;
    }),
  );

  return h("div.panel", {},
    card("Touch sensor panel", "touch", { id: "card-touch", badge: "Right cup" },
      toggle({ label: "Touch sensor control panel", sub: "Gestures on the right cup's outer surface", iconName: "touch", get: (s) => s.touchPanel, set: (v) => actions.toggle("touchPanel", v) }),
      gestureList,
      note("Try it: drag across or tap the right cup on the 3D model."),
    ),
    card("NC/AMB button", "anc", { id: "card-ncbutton", badge: "Left cup" },
      radioCards({ options: NC_BUTTON_MODES.map((m) => ({ value: m.code, label: m.label })), get: (s) => s.ncButton, set: (v) => actions.setNcButton(v), columns: 2 }),
    ),
    card("Quick Access", "spotify", { id: "card-quick" },
      selectRow({ label: "Double tap", sub: "Two taps on the power button", options: QUICK_ACCESS.map((q) => ({ value: q.code, label: q.label })), get: (s) => s.quickDouble, set: (v) => actions.setQuickAccess(v, ctx.store.state.quickTriple) }),
      selectRow({ label: "Triple tap", sub: "Three taps on the power button", options: QUICK_ACCESS.map((q) => ({ value: q.code, label: q.label })), get: (s) => s.quickTriple, set: (v) => actions.setQuickAccess(ctx.store.state.quickDouble, v) }),
    ),
    card("Voice assistant", "assistant", { id: "card-assistant" },
      radioCards({ options: VOICE_ASSISTANT.map((v) => ({ value: v.code, label: v.label, icon: v.code === 0xff ? "x" : "assistant" })), get: (s) => s.assistant, set: (v) => actions.setAssistant(v), columns: 2 }),
    ),
    card("Speak-to-Chat", "chat", { id: "card-s2c" },
      toggle({ label: "Speak-to-Chat", sub: "Pauses music and lets sound in when you talk", iconName: "chat", get: (s) => s.s2c, set: (v) => actions.toggle("s2c", v) }),
      h("div.row.stack", {},
        h("div.row-head", {}, h("div.row-text", {}, h("span", {}, "Voice detection sensitivity"))),
        segmented({ options: S2C_SENSITIVITY.map((x) => ({ value: x.code, label: x.label })), get: (s) => s.s2cSensitivity, set: (v) => actions.setS2CConfig(v, ctx.store.state.s2cTimeout), disabled: (s) => !s.s2c }),
      ),
      selectRow({ label: "End Speak-to-Chat", options: S2C_TIMEOUT.map((x) => ({ value: x.code, label: x.label })), get: (s) => s.s2cTimeout, set: (v) => actions.setS2CConfig(ctx.store.state.s2cSensitivity, v), disabled: (s) => !s.s2c }),
    ),
    card("Calls", "voice", { id: "card-calls" },
      toggle({ label: "Hear your own voice on calls", sub: "Plays your voice back so you don't talk too loudly", iconName: "voice", get: (s) => s.captureVoice, set: (v) => actions.toggle("captureVoice", v) }),
    ),
  );
}

/* ------------------------------------------------------------------ Device */

export function devicePanel(ctx) {
  const R = 54, CIRC = 2 * Math.PI * R;
  const ringFill = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  const ring = h("div.batt-ring", { html: `<svg viewBox="0 0 140 140"><circle cx="70" cy="70" r="${R}" class="batt-track"/></svg>` });
  ring.querySelector("svg").appendChild(ringFill);
  Object.entries({ cx: 70, cy: 70, r: R, class: "batt-fill", "stroke-dasharray": CIRC, "stroke-dashoffset": CIRC }).forEach(([k, v]) => ringFill.setAttribute(k, v));
  const pct = h("div.batt-pct");
  const sub = h("div.batt-sub");
  ring.appendChild(h("div.batt-center", {}, pct, sub));
  const hours = h("div.batt-hours");
  bind((s, store) => {
    const b = s.battery;
    const has = b != null && store.conn.status === "connected";
    ringFill.setAttribute("stroke-dashoffset", has ? CIRC * (1 - b / 100) : CIRC);
    ring.classList.toggle("low", has && b <= 20);
    ring.classList.toggle("charging", has && s.charging);
    pct.textContent = has ? b + "%" : "––";
    sub.textContent = has ? (s.charging ? "Charging" : "Battery") : "Not connected";
    hours.textContent = has ? `About ${Math.round((b / 100) * (s.noiseMode === "off" ? 40 : 30))} h left with noise control ${s.noiseMode === "off" ? "off" : "on"}` : "Connect to read the battery level";
  });

  const info = (label, fn) => {
    const v = h("span.kv-v");
    bind((s, store) => (v.textContent = fn(s, store) || "—"));
    return h("div.kv", {}, h("span.kv-k", {}, label), v);
  };

  const slots = h("div.mp-slots", {},
    h("div.mp-slot.on", {}, icon("laptop", 20), h("span", {}, "This PC"), h("small", {}, "Connected")),
    (() => {
      const el = h("div.mp-slot", {}, icon("phone", 20), h("span", {}, "Second device"), h("small"));
      bind((s) => { el.classList.toggle("on", !!s.multipoint); el.querySelector("small").textContent = s.multipoint ? "Allowed" : "Multipoint off"; });
      return el;
    })(),
  );

  let armed = 0;
  const powerBtn = h("button.btn.danger", { type: "button" }, icon("power", 15), h("span", {}, "Power off headphones"));
  powerBtn.addEventListener("click", () => {
    if (ctx.store.conn.status !== "connected") { ctx.toast("Connect first", "warn"); return; }
    if (Date.now() - armed < 3000) { actions.powerOff(); armed = 0; powerBtn.classList.remove("armed"); powerBtn.querySelector("span").textContent = "Power off headphones"; ctx.toast("Turning the headphones off"); return; }
    armed = Date.now();
    powerBtn.classList.add("armed");
    powerBtn.querySelector("span").textContent = "Click again to confirm";
    setTimeout(() => { if (Date.now() - armed >= 2900) { powerBtn.classList.remove("armed"); powerBtn.querySelector("span").textContent = "Power off headphones"; } }, 3000);
  });

  return h("div.panel", {},
    card(null, null, { id: "card-battery", class: "hero" },
      h("div.batt", {}, ring, h("div.batt-info", {},
        h("h3", {}, "Battery"), hours,
        h("button.btn.ghost.sm", { type: "button", onclick: () => actions.refreshBattery() }, icon("refresh", 14), "Refresh"))),
    ),
    card("Connection", "bt", { id: "card-conn" },
      h("div.kvs", {},
        info("Status", (s, st) => ({ connected: "Connected", connecting: "Connecting…", idle: "Not connected" })[st.conn.status]),
        info("Link", (s, st) => ({ native: "Native RFCOMM (Windows)", webserial: "Web Serial", demo: "Demo headset" })[st.conn.kind] || null),
        info("Codec", (s, st) => (st.conn.status === "connected" ? s.codec : null)),
        info("Firmware", (s, st) => (st.conn.status === "connected" ? s.firmware : null)),
        info("Protocol", (s, st) => (st.conn.status === "connected" && s.protocol ? s.protocol.toUpperCase() : null)),
        info("Address", (s, st) => (st.conn.address ? st.conn.address.toUpperCase().match(/../g).join(":") : null)),
      ),
    ),
    card("Multipoint", "link", { id: "card-multipoint" },
      toggle({ label: "Connect to 2 devices", sub: "Switch between this PC and your phone", iconName: "link", get: (s) => s.multipoint, set: (v) => actions.toggle("multipoint", v) }),
      slots,
      note("The headset doesn't report the names of other connected devices over this protocol yet."),
    ),
    card("Wearing & power", "timer", { id: "card-power" },
      toggle({ label: "Pause when taken off", sub: "Wearing detection", iconName: "pause", get: (s) => s.pauseOff, set: (v) => actions.toggle("pauseOff", v) }),
      selectRow({ label: "Auto power off", iconName: "timer", options: AUTO_OFF.map((a) => ({ value: a.key, label: a.label, element: a.code[0] })), get: (s) => s.autoOff, set: (v) => actions.setAutoOff(v),
        visible: (o, s, store) => (s.autoOffOptions || (store.conn.status === "connected" ? null : XM6_AUTO_OFF) || [o.element]).includes(o.element) }),
      toggle({ label: "Voice guidance", sub: "Spoken prompts for status changes", iconName: "guide", get: (s) => s.voiceGuide, set: (v) => actions.toggle("voiceGuide", v) }),
      h("div.row", {}, h("div.row-icon", {}, icon("guide", 17)), h("div.row-text", {}, h("span", {}, "Guidance volume")),
        stepper({ min: -2, max: 2, get: (s) => s.voiceGuideVolume, set: (v) => actions.setVoiceGuideVolume(v), format: (v) => (v > 0 ? "+" : "") + v })),
      h("div.power-row", {}, powerBtn),
    ),

    // Colour of the 3D headset (only once the detailed model has loaded).
    (() => {
      const credit = h("small.model-credit");
      const el = card("Appearance", "sparkle", { id: "card-appearance" },
        h("div.row.stack", {},
          h("div.row-head", {}, h("div.row-icon", {}, icon("device", 17)), h("div.row-text", {}, h("span", {}, "3D model colour"), h("small", {}, "Changes the model on screen, not your headphones"))),
          segmented({ options: [{ value: "black", label: "Black" }, { value: "silver", label: "Platinum Silver" }, { value: "blue", label: "Midnight Blue" }], get: () => ctx.store.ui.finish || "black", set: (v) => ctx.setFinish(v) }),
        ),
        credit);
      const colourRow = el.querySelector(".row.stack");
      bind((s, store) => {
        el.style.display = store.ui.modelCredit ? "" : "none";
        const c = store.ui.modelCredit;
        if (colourRow) colourRow.style.display = c && c.recolour ? "" : "none";
        if (c) credit.innerHTML = `3D model: <a href="${c.url}" target="_blank" rel="noopener">“${c.title}” by ${c.author}</a>, ${c.license}. ${c.recolour ? "Recoloured." : "Converted to glTF."}`;
      });
      return el;
    })(),
  );
}
