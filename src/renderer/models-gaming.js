// USB gaming headsets for the catalogue (models.js). They are controlled over USB HID through their dongle, not Bluetooth,
// so none of them match a Bluetooth name. What each can do is in protocol/hid/specs.js.
import { HID_SPECS } from "../protocol/hid/specs.js";

const NOISE = [
  { value: "anc", label: "Noise cancelling", icon: "anc", hint: "Blocking outside sound" },
  { value: "ambient", label: "Ambient", icon: "ambient", hint: "Letting the world in" },
  { value: "off", label: "Off", icon: "off", hint: "No processing" },
];

export const GAMING_DRIVER = { id: "hid", label: "Gaming (USB)", uuids: ["usb-hid"], family: /(?!)/, noise: [] };

/** Brands only gaming headsets bring (Sony INZONE stays under Sony). */
export const GAMING_BRANDS = ["SteelSeries", "Logitech", "HyperX", "Corsair", "Audeze", "Razer"];

/** `model` is models.js's entry helper. */
export const gamingModels = (model) => Object.fromEntries(Object.entries(HID_SPECS).map(([id, s]) => [id, model({
  id, name: s.name, brand: s.brand, kind: "headphones", driver: "hid", scene: s.scene, match: null, status: "experimental", preview: true,
  demoOnly: !!s.demoOnly, noise: s.noise ? NOISE : [], tags: "gaming headset usb dongle wireless",
})]));
