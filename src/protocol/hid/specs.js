// USB gaming headsets: what each model can do, exactly as its HeadsetControl source (https://github.com/Sapd/HeadsetControl,
// GPL-3.0) implements it. `family` picks the protocol in families.js; which USB device it is lives in app/hid-allow.cjs.
// Nothing here has been tried on real hardware by this project.

// Presets as dB per band (HeadsetControl's values).
const SS10 = [["Flat", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], ["Bass", [3.5, 5.5, 4, 1, -1.5, -1.5, -1, -1, -1, -1]], ["Focus", [-5, -3.5, -1, -3.5, -2.5, 4, 6, -3.5, 0, 0]], ["Smiley", [3, 3.5, 1.5, -1.5, -4, -4, -2.5, 1.5, 3, 4]]];
// Arctis 7+: HeadsetControl sends fixed byte rows for its presets; these are those bytes as dB ((byte - 0x18) / 2).
const SS7P = [["Flat", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], ["Bass boost", [3.5, 4, 1, -1.5, -1.5, -1, -1, -1, -1, 5.5]], ["Smiley", [3, 1.5, -1.5, -4, -4, -2.5, 1.5, 3, 4, 3.5]], ["Focus", [-5, -1, -3.5, -2.5, 4, 6, 3.5, -3.5, 0, -3.5]]];
const NOVA3 = [["Flat", [0, 0, 0, 0, 0, 0]], ["Bass", [4, 2.5, -1.5, 0, 0, 0]], ["Smiley", [3, 1.5, -2.5, -1, 1.5, 3]], ["Focus", [-4, -3.5, -1.5, 2, 4, 0]]];

const HZ = (list) => list.map((f) => (f >= 1000 ? `${f / 1000}k` : String(f)));
const F10 = HZ([32, 64, 125, 250, 500, 1000, 2000, 4000, 8000, 16000]);
const numbered = (n) => Array.from({ length: n }, (_, i) => `Band ${i + 1}`);
const names = (list) => list.map((name) => ({ name }));
const presets = (list) => list.map(([name, bands]) => ({ name, bands }));
const eq = (bands, min, max, step, list = []) => ({ bands, min, max, step, presets: list });

// sidetone: highest device step (0 = off). labels name the steps when there are only a few; percent shows a 0-100 bar.
const steps = (max, labels) => ({ max, labels });
const FOUR = steps(3, ["Off", "Low", "Medium", "High"]);
const ONOFF = steps(1, ["Off", "On"]);
const AFTER = [0, 1, 5, 10, 15, 30, 45, 60, 90];

const NO_INTERFACE = "HeadsetControl identifies this headset only by its USB interface number, which the app can't see, so it can't be picked safely.";
const NO_INPUT_REPORT = "Its protocol needs a USB request (get input report) that the app's browser engine doesn't have.";

/** Models in order of popularity: [id, spec]. */
export const HID_SPECS = {
  arctisnova7: { name: "Arctis Nova 7", brand: "SteelSeries", scene: "gaming-arctis", family: "nova7", battery: true, chatmix: true, sidetone: FOUR, inactive: AFTER, micLed: 3, eq: eq(F10, -10, 10, 1, presets(SS10)) },
  arctisnova5: { name: "Arctis Nova 5 / 5X", brand: "SteelSeries", scene: "gaming-arctis", family: "nova5", battery: true, chatmix: true, sidetone: steps(10), inactive: AFTER, micLed: 3, eq: eq(F10, -10, 10, 0.5, presets(SS10)) },
  arctisnovapro: { name: "Arctis Nova Pro Wireless", brand: "SteelSeries", scene: "gaming-arctis", family: "sim", demoOnly: NO_INTERFACE, battery: true, sidetone: FOUR, inactive: [0, 1, 5, 10, 15, 30, 60], lights: true, eq: eq(F10, -10, 10, 0.5, names(["Preset 1", "Preset 2", "Preset 3", "Preset 4"])) },
  arctisnova3: { name: "Arctis Nova 3", brand: "SteelSeries", scene: "gaming-arctis", family: "nova3", sidetone: FOUR, micLed: 3, eq: eq(numbered(6), -6, 6, 0.5, presets(NOVA3)) },
  arctis7: { name: "Arctis 7 / Pro", brand: "SteelSeries", scene: "gaming-arctis", family: "arctis7", battery: true, chatmix: true, sidetone: steps(18), inactive: AFTER, lights: true },
  arctis7plus: { name: "Arctis 7+", brand: "SteelSeries", scene: "gaming-arctis", family: "arctis7plus", battery: true, chatmix: true, sidetone: FOUR, inactive: AFTER, eq: eq(F10, -12, 12, 0.5, presets(SS7P)) },
  gprox2: { name: "G PRO X 2 LIGHTSPEED", brand: "Logitech", scene: "gaming-gpro", family: "centurion", battery: true, sidetone: steps(100), inactive: AFTER },
  g733: { name: "G733 LIGHTSPEED", brand: "Logitech", scene: "gaming-g733", family: "g733", battery: true, sidetone: steps(100), lights: true },
  g935: { name: "G935 / G933", brand: "Logitech", scene: "gaming-maxwell", family: "g733", battery: true, sidetone: steps(100), lights: true },
  g535: { name: "G535 LIGHTSPEED", brand: "Logitech", scene: "gaming-g733", family: "g535", battery: true, sidetone: steps(100), inactive: [0, 1, 2, 5, 10, 15, 30] },
  astroa50gen4: { name: "ASTRO A50 (Gen 4)", brand: "Logitech", scene: "gaming-astro", family: "a50gen4", battery: true, chatmix: true, sidetone: steps(100), eq: eq(["Low", "Low mid", "Mid", "High mid", "High"], -7, 7, 1, names(["Preset 1", "Preset 2", "Preset 3"])) },
  astroa50gen5: { name: "ASTRO A50 (Gen 5)", brand: "Logitech", scene: "gaming-astro", family: "a50gen5", battery: true, chatmix: true, sidetone: steps(6), lights: true, eq: eq(HZ([20, 50, 125, 250, 500, 1000, 2500, 5000, 10000, 20000]), -6, 6, 0.5) },
  cloudalphawireless: { name: "Cloud Alpha Wireless", brand: "HyperX", scene: "gaming-hyperx", family: "sim", demoOnly: NO_INTERFACE, battery: true, sidetone: ONOFF, inactive: [0, 10, 20, 30], voicePrompts: true },
  cloud2wireless: { name: "Cloud II Wireless", brand: "HyperX", scene: "gaming-hyperx", family: "cloud2", battery: true, inactive: [1, 5, 10, 15, 30, 60] },
  cloud3swireless: { name: "Cloud III S Wireless", brand: "HyperX", scene: "gaming-hyperx", family: "cloud3s", battery: true, sidetone: ONOFF, inactive: AFTER, eq: eq(numbered(10), -12, 12, 0.5) },
  corsairvoid: { name: "Void / HS70 Wireless", brand: "Corsair", scene: "gaming-maxwell", family: "void", battery: true, sidetone: steps(128), lights: true },
  virtuoso: { name: "Virtuoso XT / SE", brand: "Corsair", scene: "gaming-maxwell", family: "virtuoso", battery: true, sidetone: steps(100), inactive: AFTER, lights: true },
  maxwell: { name: "Maxwell", brand: "Audeze", scene: "gaming-maxwell", family: "sim", demoOnly: NO_INPUT_REPORT, battery: true, chatmix: true, sidetone: steps(31), inactive: [0, 5, 10, 15, 30, 45, 60, 90, 120], voicePrompts: true, eq: eq([], 0, 0, 1, names(Array.from({ length: 10 }, (_, i) => `Preset ${i + 1}`))) },
  inzoneh5: { name: "INZONE H5", brand: "Sony", scene: "gaming-gpro", family: "inzone", battery: true, chatmix: true, sidetone: steps(50) },
  inzoneh9ii: { name: "INZONE H9 II", brand: "Sony", scene: "gaming-gpro", family: "inzone", battery: true, chatmix: true, sidetone: steps(50), inactive: [0, 5, 15, 30, 60, 180], voicePrompts: true, noise: true },
  blacksharkv2pro: { name: "BlackShark V2 Pro (PlayStation)", brand: "Razer", scene: "gaming-hyperx", family: "sim", demoOnly: NO_INPUT_REPORT, battery: true },
};
