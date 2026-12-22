// Sidebar tab contents for Samsung Galaxy Buds. Panels are built once per model and only contain the settings
// that model (and, for revision-gated ones, the connected earbuds) supports.
import { h, icon } from "./dom.js";
import { card, toggle, segmented, selectRow, select, slider, note, bind } from "./controls.js";
import { eqEditor } from "./eq-editor.js";
import { specOf, supports, ambientMax, ambientSideMax, EQ_PRESETS, EQ_CUSTOM, CUSTOM_BAND_HZ, DETECT_SECS, AMBIENT_TONES, CYCLES } from "../../protocol/samsung/commands.js";
import { modelInfo } from "../models.js";
import { actions } from "../store.js";

const sm = actions.sm;
const showIf = (el, fn) => { bind((s, st) => (el.style.display = fn(s, st) ? "" : "none")); return el; };
const on = (st) => st.conn.status === "connected";
const row = (iconName, title, sub, ...rest) => h("div.row", {}, h("div.row-icon", {}, icon(iconName, 17)), h("div.row-text", {}, h("span", {}, title), sub ? h("small", {}, sub) : null), ...rest);
const rowStack = (iconName, title, sub, control) => h("div.row.stack", {}, h("div.row-head", {}, h("div.row-icon", {}, icon(iconName, 17)), h("div.row-text", {}, h("span", {}, title), sub ? h("small", {}, sub) : null)), control);

const MODE_TEXT = {
  anc: "Blocks the sound around you.",
  ambient: "Lets the outside in through the earbud microphones.",
  off: "No noise control. The earbuds play as they are.",
};
const WEAR_TEXT = {
  wearing: "In ear",
  out: "Out of ear",
  case: "In the case",
  closedCase: "In the closed case",
  charging: "Charging",
  disconnected: "Not connected",
};
const HOLD_SUB = {
  voice: "Opens your phone's voice assistant",
  quickAmbient: "Hear your surroundings while you hold",
  ambient: "Turns ambient sound on or off",
  volume: "Left turns it down, right turns it up",
  anc: "Turns noise cancelling on or off",
  noise: "Steps through the noise control modes you pick below",
};
const sideText = (v) => (v === 16 ? "Centered" : `${Math.abs(v - 16)} toward ${v < 16 ? "left" : "right"}`);
const secs = (i) => `${DETECT_SECS[i] ?? DETECT_SECS[0]} seconds`;

function unknownModel() {
  return h("div.panel", {}, card("This model", "info", { id: "card-unknown" },
    note("This pair is not one of the Galaxy Buds models the app knows yet, so it can only show battery levels. Nothing is changed on the earbuds."),
  ));
}

/* ------------------------------------------------------------------ Sound */

export function samsungSoundPanel(ctx) {
  const M = modelInfo(ctx.store.model);
  const spec = specOf(ctx.store.model);
  if (spec.generic) return unknownModel();
  const has = (f) => supports(spec, f);
  const gated = (f) => (s) => supports(spec, f, s.revision);
  const hasAmbient = M.noise.some((n) => n.value === "ambient");
  const hasAnc = M.noise.some((n) => n.value === "anc");
  const cards = [];

  /* Noise control */
  const noiseChildren = [
    segmented({
      options: M.noise.map((n) => ({ value: n.value, label: n.label.replace("Active noise canceling", "Noise canceling"), icon: n.icon })),
      get: (s) => (s.noise === "adaptive" ? "anc" : s.noise),
      set: (v) => sm.noise(v),
      size: M.noise.length > 2 ? "lg" : "",
    }),
    (() => { const p = h("p.mode-text"); bind((s) => (p.textContent = MODE_TEXT[s.noise === "adaptive" ? "anc" : s.noise] || "")); return p; })(),
  ];
  if (has("ancLevels")) {
    noiseChildren.push(showIf(h("div.sub-block", {},
      row("anc", "Noise canceling strength", "High blocks more, but you may notice a little more pressure"),
      segmented({ options: [{ value: 0, label: "Low" }, { value: 1, label: "High" }], get: (s) => s.ancLevel, set: (v) => sm.ancLevel(v === 1) }),
    ), (s) => s.noise === "anc"));
  }
  if (has("ancOneBud")) {
    noiseChildren.push(showIf(toggle({
      label: "Noise control with one earbud", sub: "Normally needs both earbuds in. Turn on to allow it with just one",
      iconName: "earbuds", get: (s) => s.ancOneBud, set: (v) => sm.ancOneBud(v),
    }), gated("ancOneBud")));
  }
  if (has("detectConv")) {
    noiseChildren.push(
      toggle({
        label: "Voice detect", sub: "When you start talking, ambient sound turns on and the music gets quieter",
        iconName: "voice", get: (s) => s.detectConv, set: (v) => sm.detectConv(v),
      }),
      selectRow({
        label: "Go back after", sub: "How long without your voice before things return to normal", iconName: "timer",
        options: DETECT_SECS.map((_, i) => ({ value: i, label: secs(i) })), get: (s) => s.detectSecs, set: (v) => sm.detectSecs(v),
        disabled: (s) => !s.detectConv,
      }),
    );
  }
  cards.push(card(hasAnc ? "Noise control" : "Ambient sound", "anc", { id: "card-noise" }, ...noiseChildren));

  /* Ambient sound details */
  if (hasAmbient && (has("ambientVolume") || has("ambientCustom") || has("voiceFocus") || has("extraLoud"))) {
    const kids = [];
    if (has("ambientVolume")) {
      kids.push(rowStack("ambient", "Ambient sound level", "How much of the outside you hear",
        slider({
          min: 0, max: spec.maxAmbient + (has("extraLoud") ? 1 : 0),
          get: (s) => s.ambientVolume, set: (v) => sm.ambientVolume(Math.min(v, ambientMax(spec, ctx.store.state))),
          format: (v) => (v === 0 ? "Quietest" : String(v)),
          disabled: (s) => s.ambientCustom,
        })));
    }
    if (has("voiceFocus")) {
      kids.push(toggle({ label: "Focus on voices", sub: "Lets voices through more clearly", iconName: "voice", get: (s) => s.voiceFocus, set: (v) => sm.voiceFocus(v) }));
    }
    if (has("extraLoud")) {
      kids.push(showIf(toggle({
        label: "Extra loud ambient sound", sub: "One more step of ambient sound, for quiet places",
        iconName: "volume", get: (s) => s.extraLoud, set: (v) => sm.extraLoud(v),
      }), gated("extraLoud")));
    }
    if (has("ambientCustom")) {
      const sideMax = spec.id === "galaxybudspro" || has("extraLoud") ? 4 : 2;
      const custom = h("div.sub-block", {},
        rowStack("earbuds", "Left earbud", null, slider({ min: 0, max: sideMax, get: (s) => s.ambientL, set: (v) => sm.ambientCustom({ ambientL: Math.min(v, ambientSideMax(spec, ctx.store.state)) }), format: (v) => String(v), disabled: (s) => !s.ambientCustom })),
        rowStack("earbuds", "Right earbud", null, slider({ min: 0, max: sideMax, get: (s) => s.ambientR, set: (v) => sm.ambientCustom({ ambientR: Math.min(v, ambientSideMax(spec, ctx.store.state)) }), format: (v) => String(v), disabled: (s) => !s.ambientCustom })),
        rowStack("sound", "Tone", "Softer voices or clearer detail", slider({ min: 0, max: 4, get: (s) => s.ambientTone, set: (v) => sm.ambientCustom({ ambientTone: v }), format: (v) => AMBIENT_TONES[v] || String(v), disabled: (s) => !s.ambientCustom })),
      );
      kids.push(
        showIf(toggle({
          label: "Adjust each earbud", sub: "Set the ambient sound for the left and right earbud, and its tone",
          iconName: "ambient", get: (s) => s.ambientCustom, set: (v) => sm.ambientCustom({ ambientCustom: v }),
        }), gated("ambientCustom")),
        showIf(custom, (s) => supports(spec, "ambientCustom", s.revision) && s.ambientCustom),
      );
    }
    cards.push(card("Ambient sound", "ambient", { id: "card-ambient" }, ...kids));
  }

  /* Equalizer */
  if (has("eq")) {
    const chips = h("div.chips");
    const addChip = (code, label) => {
      const b = h("button.chip", { type: "button", dataset: { code } }, label);
      b.addEventListener("click", () => (code === "off" ? sm.eq(false) : code === "custom" ? sm.customEq(ctx.store.state.customEq) : sm.eq(true, +code)));
      chips.appendChild(b);
    };
    addChip("off", "Off");
    for (const p of EQ_PRESETS) addChip(String(p.id), p.name);
    if (has("customEq")) addChip("custom", "Custom");
    bind((s) => chips.querySelectorAll(".chip").forEach((c) => {
      const code = c.dataset.code;
      c.classList.toggle("on", code === "off" ? !s.eqOn : s.eqOn && (code === "custom" ? s.eqPreset === EQ_CUSTOM : +code === s.eqPreset));
    }));
    const kids = [chips];
    if (has("customEq")) {
      const ed = eqEditor({
        range: 10, unit: " dB",
        labels: CUSTOM_BAND_HZ.map((f) => (f >= 1000 ? f / 1000 + "k" : String(f))),
        get: (s) => s.customEq,
        set: (bands) => sm.customEq(bands),
      });
      kids.push(showIf(ed.el, (s) => s.eqOn && s.eqPreset === EQ_CUSTOM));
      kids.push(h("p.mode-text", {}, "Pick Custom, then drag the points to shape the sound."));
    }
    if (has("stereoBalance")) {
      kids.push(rowStack("sound", "Left and right balance", "Shift the sound toward one ear",
        slider({ min: 0, max: 32, get: (s) => s.balance, set: (v) => sm.balance(v), format: sideText, center: false })));
    }
    cards.push(card("Equalizer", "sound", { id: "card-eq" }, ...kids));
  } else if (has("stereoBalance")) {
    cards.push(card("Balance", "sound", { id: "card-eq" }, rowStack("sound", "Left and right balance", "Shift the sound toward one ear",
      slider({ min: 0, max: 32, get: (s) => s.balance, set: (v) => sm.balance(v), format: sideText }))));
  }

  /* Calls and games */
  const extras = [];
  if (has("sidetone")) {
    extras.push(showIf(toggle({
      label: "Use ambient sound during calls", sub: "Hear your own voice more clearly while on the phone",
      iconName: "voice", get: (s) => s.sidetone, set: (v) => sm.flag("sidetone", v),
    }), gated("sidetone")));
  }
  if (has("extraClearCall")) {
    extras.push(showIf(toggle({
      label: "Extra clear call sound", sub: "Makes the other person's voice easier to hear in noisy places",
      iconName: "sparkle", get: (s) => s.extraClearCall, set: (v) => sm.flag("extraClearCall", v),
    }), gated("extraClearCall")));
  }
  if (has("gameMode")) {
    extras.push(toggle({
      label: "Game mode", sub: "Less delay between a game and what you hear. Needs Samsung's own audio mode on the phone",
      iconName: "game", get: (s) => s.gameMode, set: (v) => sm.flag("gameMode", v),
    }));
  }
  if (extras.length) cards.push(card("Calls and games", "game", { id: "card-calls" }, ...extras));

  return h("div.panel", {}, ...cards);
}

/* ------------------------------------------------------------------ Controls */

export function samsungControlsPanel(ctx) {
  const spec = specOf(ctx.store.model);
  if (spec.generic) return unknownModel();
  const has = (f) => supports(spec, f);
  const gated = (f) => (s) => supports(spec, f, s.revision);
  const holdOpts = spec.touchActions.map((a) => ({ value: a.key, label: a.label }));
  const holdSub = (s, side) => HOLD_SUB[s[side === "L" ? "touchL" : "touchR"]] || "";

  const kids = [];
  if (has("touchLock")) {
    kids.push(toggle({
      label: has("advTouch") ? "Turn off all touch controls" : "Lock the touch pads", sub: "Ignore taps and holds on the earbuds",
      iconName: "lock", get: (s) => s.touchLock, set: (v) => sm.touch({ touchLock: v }),
    }));
  }
  if (has("advTouch")) {
    const g = (key, label, sub, iconName, feature = "advTouch") => showIf(toggle({
      label, sub, iconName, get: (s) => s[key], set: (v) => sm.touch({ [key]: v }), disabled: (s) => s.touchLock,
    }), gated(feature));
    kids.push(
      h("div.pf-label", {}, "Gestures"),
      g("gestureSingle", "Tap", "Play or pause", "play"),
      g("gestureDouble", "Double tap", "Next track", "play"),
      g("gestureTriple", "Triple tap", "Previous track", "play"),
      g("gestureHold", "Touch and hold", "Runs the action chosen below", "touch"),
      g("gestureDoubleCall", "Double tap during a call", "Answer or end the call", "voice", "advTouchCalls"),
      g("gestureHoldCall", "Touch and hold during a call", "Decline the call", "voice", "advTouchCalls"),
    );
  } else if (has("touchLock")) {
    kids.push(note("Tap plays or pauses, double tap skips ahead, triple tap goes back."));
  }
  // The Buds4 pair lays its touch settings out differently and the app doesn't write them, so it shows none.
  if (!has("touchLock")) kids.push(note("Pinch and swipe settings can't be changed from here for this model. Use the Galaxy Wearable app."));
  else kids.push(
    h("div.pf-label", {}, "Touch and hold"),
    selectRow({ label: "Left earbud", iconName: "earbuds", options: holdOpts, get: (s) => s.touchL, set: (v) => sm.touchAction("L", v), disabled: (s) => s.touchLock }),
    (() => { const p = h("p.mode-text"); bind((s) => (p.textContent = holdSub(s, "L"))); return p; })(),
    selectRow({ label: "Right earbud", iconName: "earbuds", options: holdOpts, get: (s) => s.touchR, set: (v) => sm.touchAction("R", v), disabled: (s) => s.touchLock }),
    (() => { const p = h("p.mode-text"); bind((s) => (p.textContent = holdSub(s, "R"))); return p; })(),
  );
  if (has("doubleTapVolume")) {
    kids.push(showIf(toggle({
      label: "Double-tap the earbud edge for volume", sub: "Left edge turns it down, right edge turns it up",
      iconName: "volume", get: (s) => s.doubleTapVolume, set: (v) => sm.flag("doubleTapVolume", v),
    }), gated("doubleTapVolume")));
  }
  kids.push(h("div.btn-row", {},
    ...[["single", "Tap"], ["double", "Double tap"], ["triple", "Triple tap"], ["long", "Hold"]].map(([k, label]) =>
      h("button.btn.ghost.sm", { type: "button", title: "Show on the 3D model", onclick: () => ctx.tryGesture(k, 1) }, label)),
  ));
  kids.push(note("Tap the earbuds on the 3D model, or these buttons, to try a gesture."));

  const out = [card("Touch controls", "touch", { id: "card-touch", badge: "Both earbuds" }, ...kids)];

  if (has("cycle")) {
    const cycleOpts = CYCLES.map((c) => ({ value: c.id, label: c.label }));
    const dual = (s) => supports(spec, "cycleDual", s.revision);
    const leftRow = showIf(selectRow({ label: "Left earbud", iconName: "earbuds", options: cycleOpts, get: (s) => s.cycleL, set: (v) => sm.cycle("L", v) }), dual);
    const rightLabel = h("span", {}, "Both earbuds");
    const rightRow = h("div.row", {}, h("div.row-icon", {}, icon("earbuds", 17)), h("div.row-text", {}, rightLabel),
      select({ options: cycleOpts, get: (s) => s.cycleR, set: (v) => sm.cycle("R", v) }));
    bind((s) => (rightLabel.textContent = dual(s) ? "Right earbud" : "Both earbuds"));
    const usesCycle = (s) => s.touchL === "noise" || s.touchR === "noise";
    out.push(card("Noise control switching", "anc", { id: "card-cycle" },
      (() => { const p = h("p.mode-text"); bind((s) => (p.textContent = usesCycle(s) ? "Which modes a touch and hold steps through." : "Used when a touch and hold is set to “Switch noise control”.")); return p; })(),
      leftRow, rightRow,
    ));
  }
  return h("div.panel", {}, ...out);
}

/* ------------------------------------------------------------------ Device */

export function miniRing(label, iconName, pick) {
  const R = 30, CIRC = 2 * Math.PI * R;
  const el = h("div.mini-ring", { html: `<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="${R}" class="batt-track"/><circle cx="40" cy="40" r="${R}" class="batt-fill" stroke-dasharray="${CIRC}" stroke-dashoffset="${CIRC}"/></svg>` });
  const fill = el.querySelector(".batt-fill");
  const val = h("b");
  el.append(h("div.mr-center", {}, icon(iconName, 16)), h("div.mr-text", {}, h("span", {}, label), val));
  bind((s, st) => {
    const p = pick(s);
    const has = p.level != null && p.level >= 0 && p.level <= 100 && st.conn.status === "connected";
    fill.setAttribute("stroke-dashoffset", has ? CIRC * (1 - p.level / 100) : CIRC);
    el.classList.toggle("low", has && p.level <= 15);
    el.classList.toggle("charging", has && !!p.charging);
    val.textContent = has ? `${p.level}%${p.charging ? " ⚡" : ""}` : "––";
  });
  return el;
}

export function samsungDevicePanel(ctx) {
  const spec = specOf(ctx.store.model);
  const has = (f) => supports(spec, f);
  const info = (label, fn) => {
    const v = h("span.kv-v");
    bind((s, store) => (v.textContent = fn(s, store) || "—"));
    return h("div.kv", {}, h("span.kv-k", {}, label), v);
  };
  const wear = (key) => (s, st) => (on(st) ? WEAR_TEXT[s[key]] || null : null);

  const out = [
    card(null, null, { id: "card-battery", class: "hero" },
      h("div.batt-trio", {},
        miniRing("Left", "earbuds", (s) => ({ level: s.batteryL, charging: s.chargingL })),
        miniRing("Right", "earbuds", (s) => ({ level: s.batteryR, charging: s.chargingR })),
        miniRing("Case", "case", (s) => ({ level: s.batteryCase, charging: s.chargingCase })),
      ),
      h("div.batt-foot", {},
        (() => { const t = h("span"); bind((s, st) => (t.textContent = on(st) ? "The earbuds report their own battery as it changes" : "Connect to read the battery levels")); return t; })()),
    ),
    card("Connection", "bt", { id: "card-conn" },
      h("div.kvs", {},
        info("Status", (s, st) => ({ connected: "Connected", connecting: "Connecting…", idle: "Not connected" })[st.conn.status]),
        info("Link", (s, st) => ({ native: "Native RFCOMM (Windows)", webserial: "Web Serial", demo: "Demo earbuds" })[st.conn.kind] || null),
        info("Left earbud", wear("wearL")),
        info("Right earbud", wear("wearR")),
        info("Earbuds", (s, st) => (on(st) && s.batteryL != null ? (s.twsConnected ? "Both connected" : "One earbud") : null)),
        info("Main earbud", (s, st) => (on(st) && s.twsConnected ? (s.mainSide === "L" ? "Left" : "Right") : null)),
        info("Address", (s, st) => (st.conn.address ? st.conn.address.toUpperCase().match(/../g).join(":") : null)),
      ),
    ),
  ];
  if (spec.generic) {
    out.push(card("This model", "info", { id: "card-unknown" },
      note("This pair is not one of the Galaxy Buds models the app knows yet, so it can only show battery levels. Nothing is changed on the earbuds.")));
  }
  if (has("seamless")) {
    out.push(card("Connection options", "link", { id: "card-link" },
      showIf(toggle({
        label: "Seamless earbud connection", sub: "Switch quickly to nearby devices without disconnecting your earbuds or turning on pairing mode",
        iconName: "link", get: (s) => s.seamless, set: (v) => sm.flag("seamless", v),
      }), (s) => supports(spec, "seamless", s.revision))));
  }
  return h("div.panel", {}, ...out);
}
