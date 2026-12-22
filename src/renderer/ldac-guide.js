// What the LDAC setup guide says (the dialog is ui/ldac-guide.js). Plain data in, plain text out, so it can be tested.
import { modelInfo } from "./models.js";
import { sonyHas } from "../protocol/sony-models.js";
import { scHas } from "../protocol/soundcore/models.js";

export function hasLdac(model) {
  const driver = modelInfo(model).driver;
  return driver === "sony" ? sonyHas(model, "quality") : driver === "soundcore" && scHas(model, "ldac");
}

// Facts below were read on the makers' own pages on 2026-12-22. Re-check them before changing the wording.
//   bluetoothgoodies.com/a2dp/purchase/ : $9.99, or $5.99 if bought before the trial expires (limited-time offer)
//   bluetoothgoodies.com/a2dp/download/ : 7-day trial, starts on install; afterwards headphones connect but play nothing
//   bluetoothgoodies.com/a2dp/faq/      : Windows 10/11 with its own Bluetooth stack and boot loader; admin rights;
//                                         listed in Windows' installed apps as "Alternative A2DP Driver"
//   fiio.com/bt11                       : LDAC, USB-C with USB-A adapter in the box, pairing through FIIO Control; no price given
//   fiio.com/bt11_parameters            : the light pulses white on LDAC
export const LINKS = { driver: "https://www.bluetoothgoodies.com/a2dp/", usb: "https://fiio.com/bt11" };

export const NO_FORMAT = "This model doesn't tell the app which format it's using.";
export const TWO_DEVICES = "With two devices connected, this can be the other device's audio.";
export const EXPECT = "Don't expect a big change: the difference from AAC can be small, especially with ordinary streaming.";

export function choices(driver) {
  const catchUsb = driver === "soundcore"
    ? "With LDAC on, these earbuds connect to only one device. While they play through the transmitter, this app can't control them. Not tested."
    : "For this app's controls to work, the headphones must also stay connected to your PC's own Bluetooth. We haven't tested this combination.";
  return [
    { id: "driver", title: "Use your PC's Bluetooth", what: "Add a driver called Alternative A2DP Driver.",
      cost: "$9.99, or $5.99 if bought during the 7-day trial (a limited offer).",
      need: "Windows 10 or 11, its normal Bluetooth driver, and admin rights.",
      catch: "It replaces Windows' audio driver. The trial starts on install. When it ends, there's no sound until you pay or uninstall.",
      after: "Then, in its app: pick your headphones, choose the driver, click Install, choose LDAC." },
    { id: "usb", title: "Use a USB transmitter", what: "For example the FiiO BT11. Not every transmitter does LDAC.",
      cost: "You buy it once. Check a shop for the price.",
      need: "A USB port. The BT11 comes with a USB-A adapter and pairs through the FIIO Control app.",
      catch: catchUsb,
      after: "Then choose it as the sound output in Windows." },
  ];
}

const known = (codec) => (codec && codec !== "Unknown" ? codec : null);

/** The line at the top: what the headphones report now. `simulated` is the demo's pretend result, or null. */
export function formatLine({ connected, driver, codec, demo, simulated }) {
  if (!connected) return "Not connected, so there's no format to show.";
  const now = driver === "sony" ? (demo && simulated) || known(codec) : null;
  if (!now) return NO_FORMAT;
  return demo ? `Simulated format: ${now}. This is a demo: no sound is sent.` : `Your headphones report ${now} right now.`;
}

/** Step 1. `allowed` is Sony's "Prioritize sound quality" or soundcore's LDAC switch; `reported` = the headphones told us. */
export function headphoneStep({ connected, driver, model, allowed, reported }) {
  const extra = model === "liberty" ? "If LDAC never starts, turn it on once in the soundcore phone app. It may update the earbuds first." : "";
  const state = !connected ? "disconnected" : !reported ? "checking" : allowed ? "on" : "off";
  // Said before the switch is pressed. soundcore's limit stays on screen afterwards: it lasts while LDAC is on.
  const before = driver !== "sony" ? "While LDAC is on, they connect to only one device at a time."
    : state === "on" ? "" : "The headphones reconnect for a few seconds when you switch this.";
  const text = {
    disconnected: "Connect your headphones first.",
    checking: "Asking your headphones…",
    on: "LDAC is allowed on your headphones. Nothing to do here.",
    off: "LDAC is switched off on your headphones.",
  }[state];
  return { state, text, before, extra, canTurnOn: state === "off" };
}

/** Step 3. `path` is the choice the user ticked in step 2: "driver", "usb" or "". */
export function checkStep({ connected, driver, codec, allowed, demo, simulated, path }) {
  const out = (state, title, lead = "", fixes = [], caveat = "") => ({ state, title, lead, fixes, caveat });
  if (!connected) return out("disconnected", "Connect your headphones to check.");
  const allow = allowed ? [] : ["Allow LDAC in step 1."];
  if (driver !== "sony") {
    const look = [];
    if (path !== "usb") look.push("In the driver's app, check LDAC is chosen for these earbuds.");
    if (path !== "driver") look.push("A FiiO BT11's light pulses white when it sends LDAC.");
    return out("unreported", "The app can't check this one for you.", "Play something, then check it yourself:", [...allow, ...look]);
  }
  if (demo && !simulated) return out("waiting", "Demo: press the button to pretend you're playing music.");
  const now = demo ? simulated : known(codec);
  if (now === "LDAC") {
    return demo ? out("ldac", "Simulated: the format is now LDAC.", "On a real PC, this is where you'd see it working.")
      : out("ldac", "It's working: your headphones report LDAC.", "", [], TWO_DEVICES);
  }
  const other = "Disconnect your phone or other devices. With two connected, the format shown can be the other one's.";
  const fixes = {
    driver: ["In the driver's app, pick your headphones, choose Alternative A2DP Driver, click Install, then choose LDAC.",
      "Turn the headphones off and on. New settings apply when they reconnect.",
      "No sound at all? The 7-day trial may have ended.", other],
    usb: ["In Windows sound settings, choose the transmitter as the output.",
      "Put the headphones in pairing mode and pair them with the transmitter.",
      "Check LDAC is on for it in the maker's app. A BT11's light pulses white on LDAC.", other],
  }[path] || ["Finish step 2. Windows can't send LDAC on its own.", "Check music is really playing through these headphones.",
    "Turn the headphones off and on.", other];
  return out("other", now ? `Still ${now}, not LDAC yet.` : "No format reported yet.", "Play something. If it stays like this, try:",
    [...allow, ...fixes].slice(0, 4));
}

/** Names of the Windows sound outputs → the known LDAC transmitter among them, or null. */
export const spotTransmitter = (names) => (names || []).find((n) => /\bBT11\b/i.test(n)) || null;
