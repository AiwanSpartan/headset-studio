// Byte-level Galaxy Buds simulator for demo mode and tests, for every supported model. It speaks the real
// framing, pushes a status message when the link opens (the real earbuds do), and answers settings the
// way the earbuds do: an acknowledgement (id + the value it applied) followed by a fresh status message.
// The status payload is laid out exactly like the captures in GalaxyBudsClient's test data; the unit
// tests decode those captures and this simulator's output with the same decoder.

import { Parser, encode } from "./framing.js";
import { MSG, GEN, EQ_CUSTOM, CYCLES, SPECS, specOf, supports, isFeTail } from "./commands.js";
import { DEFAULT_STATE } from "./session.js";

/** Status message revision each model's simulator reports (the revisions of GalaxyBudsClient's captures where there is one). */
export const REVISION = { galaxybuds: 3, galaxybudsplus: 13, galaxybudslive: 9, galaxybudspro: 10, galaxybuds2: 10, galaxybuds2pro: 13, galaxybudsfe: 2, galaxybuds3: 2, galaxybuds3pro: 2 };

const PLACEMENT = { disconnected: 0, wearing: 1, out: 2, case: 3, closedCase: 4, charging: 3 };
const b = (v) => (v ? 1 : 0);
const nib = (l, r) => ((l & 15) << 4) | (r & 15);
const BYTES_OF = (id) => CYCLES.find((c) => c.id === id).bytes;

/** The state a freshly powered simulated pair starts from. */
export function initialState(spec) {
  const s = structuredClone({ ...DEFAULT_STATE });
  Object.assign(s, {
    batteryL: 87, batteryR: 84, batteryCase: spec.legacy ? null : 62,
    wearL: "wearing", wearR: "wearing", twsConnected: true, mainSide: "R", revision: REVISION[spec.id] ?? 1,
    eqOn: false, eqPreset: 2, touchL: spec.touchActions[0].key, touchR: spec.touchActions[0].key,
    ambientVolume: Math.min(1, spec.maxAmbient), ambientL: 1, ambientR: 1, ambientTone: 2,
    noise: supports(spec, "noiseControl") || supports(spec, "anc") ? "anc" : "off",
    gestureDoubleCall: true, gestureHoldCall: true,
  });
  if (supports(spec, "noiseControl")) {
    s.touchL = s.touchR = "noise";
    s.cycleL = "ancOff"; s.cycleR = supports(spec, "cycleDual", s.revision) ? "ancAmb" : "ancOff";
  }
  if (supports(spec, "ambient") && !supports(spec, "noiseControl")) { s.ambientOn = false; s.noise = "off"; }
  if (spec.id === "galaxybudsplus") s.touchL = s.touchR = "ambient";
  if (spec.id === "galaxybudslive") { s.touchL = s.touchR = "anc"; s.ancOn = true; }
  s.noiseMode = { off: 0, anc: 1, ambient: 2 }[s.noise] ?? 0;
  s.ancOn = s.noise === "anc";
  return s;
}

/** Encode an extended status payload for a model from a decoded-shape state. Mirrors decodeExtended. */
export function encodeExtended(spec, s) {
  const rev = s.revision;
  const g = spec.gen;
  const code = (key) => (spec.touchActions.find((a) => a.key === key) || spec.touchActions[0]).code;
  const place = (st) => PLACEMENT[st] ?? 0;
  const p = [];
  const put = (i, v) => { p[i] = v & 0xff; };
  put(0, rev); put(1, 0); put(2, s.batteryL ?? 0); put(3, s.batteryR ?? 0); put(4, b(s.twsConnected)); put(5, s.mainSide === "L" ? 1 : 0);

  if (g === GEN.buds) {
    put(6, (s.wearL === "wearing" ? 16 : 0) | (s.wearR === "wearing" ? 1 : 0));
    put(7, b(s.ambientOn)); put(8, b(s.voiceFocus)); put(9, s.ambientVolume); put(10, b(s.eqOn)); put(11, s.eqPreset + 5);
    put(12, b(s.touchLock)); put(13, nib(code(s.touchL), code(s.touchR))); put(14, b(!s.seamless));
    return p;
  }

  put(6, nib(place(s.wearL), place(s.wearR))); put(7, s.batteryCase ?? 0);
  const eqByte = s.eqOn ? (s.eqPreset === EQ_CUSTOM ? EQ_CUSTOM + 2 : s.eqPreset + 1) : 0;

  if (g === GEN.plus) {
    put(8, b(s.ambientOn)); put(9, s.ambientVolume); put(10, b(s.gameMode)); put(11, eqByte); put(12, b(s.touchLock));
    put(13, nib(code(s.touchL), code(s.touchR))); put(14, b(s.doubleTapVolume));
    put(15, 4); put(16, 1); put(17, 4); put(18, 1); // device colour ids (black)
    put(19, b(s.sidetone)); put(20, b(s.extraLoud)); put(21, b(!s.seamless)); put(22, 3); put(23, 0);
    return p;
  }

  put(8, b(s.gameMode)); put(9, eqByte);
  if (supports(spec, "advTouch", rev)) {
    put(10, (s.touchLock ? 0 : 128) | (s.gestureHold ? 1 : 0) | (s.gestureTriple ? 2 : 0) | (s.gestureDouble ? 4 : 0) | (s.gestureSingle ? 8 : 0)
      | (supports(spec, "advTouchCalls", rev) ? (s.gestureDoubleCall ? 16 : 0) | (s.gestureHoldCall ? 32 : 0) : 0));
  } else put(10, b(s.touchLock));
  put(11, nib(code(s.touchL), code(s.touchR)));
  put(12, g === GEN.live ? b(s.ancOn) : s.noiseMode);
  put(13, 0); put(14, 0); put(15, 0); put(16, 0); put(17, 0); put(18, 0); // voice wake-up, colours, language
  put(19, b(!s.seamless)); put(20, 3);

  if (g === GEN.live) {
    put(21, 0); put(22, s.balance); put(23, 0); put(24, 0);
    return p;
  }

  // touch-and-hold noise cycle bits: bit0 off, bit1 ambient, bit2 noise cancelling (right); bits 4-6 the same for the left earbud
  const cycleBits = (id) => { const [anc, amb, off] = id ? BYTES_OF(id) : [0, 0, 0]; return (off ? 1 : 0) | (amb ? 2 : 0) | (anc ? 4 : 0); };
  put(21, cycleBits(s.cycleR) | (cycleBits(s.cycleL) << 4));
  put(22, 0); put(23, s.ambientVolume); put(24, s.ancLevel);

  if (g === GEN.pro) {
    put(25, 0); put(26, b(s.detectConv)); put(27, s.detectSecs); put(28, 0); put(29, s.balance); put(30, 0); put(31, b(s.doubleTapVolume));
    put(32, b(s.ancOneBud)); put(33, b(s.ambientCustom)); put(34, nib(s.ambientL, s.ambientR)); put(35, s.ambientTone); put(36, b(s.sidetone)); put(37, 0);
    return p;
  }
  put(25, s.balance);
  if (g === GEN.buds2) {
    put(26, b(s.extraLoud)); put(27, 0); put(28, b(s.ancOneBud));
    put(29, b(s.ambientCustom)); put(30, nib(s.ambientL, s.ambientR)); put(31, s.ambientTone); put(32, b(s.doubleTapVolume));
    put(33, b(s.sidetone)); put(34, 0); put(35, 0);
    put(36, (s.chargingL ? 16 : 0) | (s.chargingR ? 4 : 0) | (s.chargingCase ? 1 : 0));
    return p;
  }
  put(26, b(s.detectConv)); put(27, s.detectSecs); put(28, b(s.ancOneBud));
  put(29, b(s.ambientCustom)); put(30, nib(s.ambientL, s.ambientR)); put(31, s.ambientTone); put(32, b(s.doubleTapVolume)); put(33, b(s.sidetone));
  for (let i = 34; i <= 40; i++) put(i, 0); // call path, spatial audio, conversation boost, NR level, neck stretch, Bixby keyword, hearing test
  const chargeByte = (s.chargingL ? 16 : 0) | (s.chargingR ? 4 : 0) | (s.chargingCase ? 1 : 0);
  if (g === GEN.buds2pro) {
    put(41, 0); put(42, 1); put(43, chargeByte); put(44, b(s.extraClearCall)); put(45, b(s.extraLoud));
  } else if (isFeTail(g)) {
    put(41, 0); put(42, 1); put(43, chargeByte); put(44, 0); put(45, 0);
  } else if (g >= GEN.buds4) {
    put(41, 1); put(42, 1); put(43, chargeByte); put(44, 0); put(45, b(s.extraLoud));
    for (let i = 46; i <= 56; i++) put(i, 0);
  } else {
    put(41, 1); put(42, chargeByte); put(43, 0); put(44, b(s.extraLoud)); put(45, 0); put(46, 0); put(47, 0); put(48, 0); put(49, 0);
    if (g === GEN.buds3) { put(50, 0); put(51, 1); put(52, 2); put(53, 3); } // adapt sound, hot-command version
    else { put(50, 0); put(51, 0); put(52, 0); put(53, 0); put(54, 1); put(55, 2); put(56, 3); } // lighting, pinch, siren, adapt sound, version
  }
  return p;
}

export class FakeGalaxyBuds {
  constructor(emit, modelId = "galaxybuds2pro") {
    this.spec = specOf(modelId) === SPECS["samsung-generic"] ? SPECS.galaxybuds2pro : specOf(modelId);
    this.emit = emit;
    this.parser = new Parser({ legacy: this.spec.legacy });
    this.s = initialState(this.spec);
    this.pending = new Set(); // timers of replies still on their way
    this.later(() => this.pushStatus(), 300);
    this.drain = setInterval(() => {
      const st = this.s;
      if (st.batteryL > 1 && Math.random() < 0.35) st.batteryL -= 1;
      if (st.batteryR > 1 && Math.random() < 0.35) st.batteryR -= 1;
      this.send(MSG.STATUS_UPDATED, this.spec.legacy
        ? [0, st.batteryL, st.batteryR, 1, st.mainSide === "L" ? 1 : 0, (st.wearL === "wearing" ? 16 : 0) | (st.wearR === "wearing" ? 1 : 0)]
        : [st.revision, st.batteryL, st.batteryR, 1, st.mainSide === "L" ? 1 : 0, nib(PLACEMENT[st.wearL], PLACEMENT[st.wearR]), st.batteryCase ?? 0]);
    }, 120000);
  }

  later(fn, ms) { const t = setTimeout(() => { this.pending.delete(t); fn(); }, ms); this.pending.add(t); }
  send(id, payload, response = false) {
    this.later(() => this.emit(encode(id, payload, { legacy: this.spec.legacy, response })), 20 + Math.random() * 30);
  }
  pushStatus() { this.send(MSG.EXTENDED_STATUS_UPDATED, encodeExtended(this.spec, this.s)); }

  receive(bytes) {
    for (const m of this.parser.push(bytes)) {
      if (m.error) continue;
      this.handle(m.id, m.payload);
    }
  }

  handle(id, p) {
    const s = this.s;
    const spec = this.spec;
    const flag = (key) => { s[key] = p[0] === 1; };
    const touchKey = (nibble) => (spec.touchActions.find((a) => a.code === nibble) || spec.touchActions[0]).key;
    switch (id) {
      case MSG.MANAGER_INFO: return; // nothing comes back
      case MSG.NOISE_CONTROLS: {
        s.noiseMode = p[0]; s.noise = ["off", "anc", "ambient", "adaptive"][p[0]] || "off";
        this.send(MSG.ACK, [id, p[0]]); this.send(MSG.NOISE_CONTROLS_UPDATE, [p[0]]);
        return this.pushStatus();
      }
      case MSG.SET_AMBIENT_MODE:
        flag("ambientOn"); s.noise = s.ambientOn ? "ambient" : "off";
        this.send(MSG.ACK, [id, p[0]]); this.send(MSG.AMBIENT_MODE_UPDATED, [p[0]]);
        return this.pushStatus();
      case MSG.SET_NOISE_REDUCTION:
        flag("ancOn"); s.noise = s.ancOn ? "anc" : "off";
        this.send(MSG.ACK, [id, p[0]]); this.send(MSG.NOISE_REDUCTION_MODE_UPDATE, [p[0]]);
        return this.pushStatus();
      case MSG.AMBIENT_VOLUME: s.ambientVolume = p[0]; break;
      case MSG.ADJUST_SOUND_SYNC: if (spec.legacy) flag("voiceFocus"); else flag("gameMode"); break;
      case MSG.EXTRA_HIGH_AMBIENT: flag("extraLoud"); break;
      case MSG.CUSTOMIZE_AMBIENT_SOUND: s.ambientCustom = p[0] === 1; s.ambientL = p[1]; s.ambientR = p[2]; s.ambientTone = p[3]; break;
      case MSG.NOISE_REDUCTION_LEVEL: s.ancLevel = p[0]; break;
      case MSG.SET_ANC_WITH_ONE_EARBUD: flag("ancOneBud"); break;
      case MSG.SET_DETECT_CONVERSATIONS: flag("detectConv"); break;
      case MSG.SET_DETECT_CONVERSATIONS_DURATION: s.detectSecs = p[0]; break;
      case MSG.EQUALIZER:
        if (spec.legacy) { s.eqOn = p[0] === 1; s.eqPreset = p[1] > 4 ? p[1] - 5 : p[1]; }
        else { s.eqOn = p[0] !== 0; if (p[0]) s.eqPreset = p[0] === EQ_CUSTOM + 2 ? EQ_CUSTOM : p[0] - 1; }
        break;
      case MSG.CUSTOM_EQUALIZE_SEND: s.customEq = p.slice(1, 1 + p[0]).map((v) => (v > 127 ? v - 256 : v)); break;
      case MSG.LOCK_TOUCHPAD:
        if (supports(spec, "advTouch", s.revision)) {
          s.touchLock = p[0] === 0; s.gestureSingle = !!p[1]; s.gestureDouble = !!p[2]; s.gestureTriple = !!p[3]; s.gestureHold = !!p[4];
          if (p.length > 5) { s.gestureDoubleCall = !!p[5]; s.gestureHoldCall = !!p[6]; }
        } else s.touchLock = p[0] === 1;
        this.send(MSG.ACK, [id, ...p]); this.send(MSG.TOUCH_UPDATED, [b(s.touchLock)]);
        return this.pushStatus();
      case MSG.SET_TOUCHPAD_OPTION: s.touchL = touchKey(p[0]); s.touchR = touchKey(p[1]); break;
      case MSG.SET_TOUCH_AND_HOLD_NOISE_CONTROLS: {
        const pick = (a) => CYCLES.find((c) => c.bytes.every((v, i) => v === a[i]))?.id ?? null;
        if (p.length >= 6) { s.cycleL = pick(p.slice(0, 3)); s.cycleR = pick(p.slice(3, 6)); } else { s.cycleR = s.cycleL = pick(p.slice(0, 3)); }
        break;
      }
      case MSG.SET_SEAMLESS_CONNECTION: s.seamless = p[0] === 0; break;
      case MSG.SET_SIDETONE: flag("sidetone"); break;
      case MSG.OUTSIDE_DOUBLE_TAP: flag("doubleTapVolume"); break;
      case MSG.EXTRA_CLEAR_SOUND_CALL: flag("extraClearCall"); break;
      case MSG.SET_HEARING_ENHANCEMENTS: s.balance = p[0]; break;
      default: return this.send(MSG.RESP, [id, 0]);
    }
    this.send(MSG.ACK, [id, ...p]);
    this.pushStatus();
  }

  close() { clearInterval(this.drain); for (const t of this.pending) clearTimeout(t); this.pending.clear(); }
}

export function createSamsungDemoTransport(modelId = "galaxybuds2pro") {
  let dataCb = () => {};
  const dev = new FakeGalaxyBuds((bytes) => dataCb(bytes), modelId);
  return {
    kind: "demo",
    service: "simulated",
    send: (bytes) => dev.receive(bytes),
    onData: (cb) => (dataCb = cb),
    close: () => dev.close(),
    device: dev,
  };
}
