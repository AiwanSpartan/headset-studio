// Which settings each Sony model has. The tables below are this project's own reading of the per-model
// capability lists in Gadgetbridge's Sony support (AGPL-3.0, read for facts only; nothing copied):
// codeberg.org/Freeyourgadget/Gadgetbridge, devices/sony/headphones/coordinators/*.
//
// A model with a `caps` list shows (and asks for) only those settings. A model without a spec, or without
// `caps` (the XM5 and XM6, which have been checked against real replies), keeps the old behaviour: ask for
// everything and show everything the headset answers.
//
// Capability names:
//   noise      noise control / ambient sound          nonc     ambient sound only, no noise cancelling
//   wind       wind noise reduction mode              eqFull   EQ with custom bands   eqSimple  presets only
//   dsee       DSEE / upsampling toggle               quality  LDAC "connection quality" toggle
//   s2c        Speak-to-Chat (+ its options)          pauseOff pause when taken off   autoOff  auto power off
//   touch      touch sensor on/off                    voiceGuide  voice guidance      quick    Quick Access
//   assistant  voice assistant choice                 multipoint  connect two devices captureVoice  hear own voice
//   ncButton   NC/AMB button (V2) or its function (V1) buttons  left / right earbud button modes
//   powerOff   switch off from the app                surround / position  virtual sound (older headphones)
//
// `dialect` says which message set the model is expected to speak ("v1" = the 4-byte init reply of the older
// MDR protocol, "v2" = the 8-byte one). The session decides from the real init reply; this only drives the
// demo device and the defaults. `battery` is "single", "dual" (type 0x09 on v2) or "dual2" (type 0x01), and
// `case` says whether the case reports its own level. `ncVariant` is the v2 noise-control message type.
//
// `readOnly: true` models have no per-model protocol source at all (only the shared Sony family format):
// the app reads battery and firmware and changes nothing.

const SINGLE = { battery: "single", case: false };

export const SONY_SPECS = {
  xm3: {
    dialect: "v1", ...SINGLE, source: "gadgetbridge",
    caps: ["noise", "wind", "eqFull", "dsee", "quality", "touch", "ncButton", "autoOff", "voiceGuide", "surround", "position"],
    autoOffOptions: [0x11, 0x00, 0x01, 0x02, 0x03],
  },
  xm2: {
    dialect: "v1", ...SINGLE, source: "gadgetbridge",
    caps: ["noise", "wind", "eqFull", "dsee", "surround", "position"],
  },
  wfxm3: {
    dialect: "v1", battery: "dual", case: true, source: "gadgetbridge",
    caps: ["noise", "wind", "eqFull", "dsee", "buttons", "pauseOff", "autoOff", "voiceGuide", "powerOff"],
    autoOffOptions: [0x11, 0x10],
  },
  xm4: {
    dialect: "v2", ...SINGLE, ncVariant: 0x17, source: "gadgetbridge",
    caps: ["noise", "wind", "eqFull", "dsee", "s2c", "pauseOff", "autoOff", "touch", "voiceGuide"],
  },
  wfxm4: {
    dialect: "v2", battery: "dual", case: true, ncVariant: 0x17, source: "gadgetbridge",
    caps: ["noise", "wind", "eqSimple", "dsee", "s2c", "buttons", "pauseOff", "autoOff", "voiceGuide"],
  },
  wfxm5: {
    dialect: "v2", battery: "dual", case: true, ncVariant: 0x15, source: "gadgetbridge",
    caps: ["noise", "eqFull", "dsee", "s2c", "buttons", "ncButton", "pauseOff", "autoOff", "powerOff"],
  },
  // The XM6-generation earbuds: the XM6's noise-control type (0x19) and 10-band EQ. Capabilities from BudsLink's
  // WF-1000XM6 profile (GPL-3.0, read for facts only).
  wfxm6: {
    dialect: "v2", battery: "dual", case: true, ncVariant: 0x19, eqTen: true, source: "budslink",
    caps: ["noise", "eqFull", "dsee", "s2c", "quick", "pauseOff", "autoOff", "voiceGuide", "powerOff"],
  },
  linkbudss: {
    dialect: "v2", battery: "dual", case: true, ncVariant: 0x15, source: "gadgetbridge",
    caps: ["noise", "eqFull", "dsee", "s2c", "buttons", "ncButton", "quick", "pauseOff", "autoOff", "voiceGuide", "powerOff"],
  },
  linkbuds: {
    dialect: "v2", battery: "dual", case: true, source: "gadgetbridge",
    caps: ["eqFull", "dsee", "s2c", "buttons", "pauseOff", "autoOff", "voiceGuide"],
  },
  ultwear: {
    dialect: "v2", ...SINGLE, ncVariant: 0x17, source: "gadgetbridge",
    caps: ["noise", "eqFull", "dsee", "quality", "ncButton", "pauseOff", "autoOff", "quick", "voiceGuide", "assistant", "touch", "multipoint", "captureVoice", "powerOff"],
  },
  ch720n: {
    dialect: "v2", ...SINGLE, ncVariant: 0x15, source: "gadgetbridge",
    caps: ["noise", "eqFull", "voiceGuide", "powerOff"],
  },
  wfc700n: {
    dialect: "v2", battery: "dual2", case: true, ncVariant: 0x17, source: "gadgetbridge",
    caps: ["noise", "eqFull", "dsee", "buttons", "ncButton", "powerOff"],
  },
  wfc710n: {
    dialect: "v2", battery: "dual2", case: true, ncVariant: 0x17, source: "gadgetbridge",
    caps: ["noise", "eqFull", "dsee", "buttons", "ncButton", "powerOff"],
  },
  wfc510: {
    dialect: "v2", battery: "dual2", case: true, ncVariant: 0x17, source: "gadgetbridge",
    caps: ["noise", "nonc", "eqFull", "dsee", "buttons", "powerOff"],
  },
  wfc500: {
    dialect: "v2", battery: "dual2", case: false, source: "gadgetbridge",
    caps: ["eqFull", "dsee", "voiceGuide", "powerOff"],
  },
  // No per-model source (not in Gadgetbridge's list): shared family format only, so read-only.
  xb910n: { dialect: "v2", ...SINGLE, source: "family", readOnly: true, caps: [] },
  linkbudsopen: { dialect: "v2", battery: "dual", case: true, source: "family", readOnly: true, caps: [] },
  linkbudsfit: { dialect: "v2", battery: "dual", case: true, source: "family", readOnly: true, caps: [] },
};

/** The spec for a models.js id, or null (XM5, XM6 and the generic entries keep the ask-everything behaviour). */
export const sonySpecOf = (id) => SONY_SPECS[id] || null;
// Settings only some models have: never shown on a model without a spec (the XM5 and XM6 have none of them).
const SPEC_ONLY = ["nonc", "wind", "buttons", "surround", "position"];
/** Does this model show a setting? A model without a spec shows everything except SPEC_ONLY. */
export const sonyHas = (id, cap) => { const s = SONY_SPECS[id]; return s && s.caps ? s.caps.includes(cap) : !SPEC_ONLY.includes(cap); };
