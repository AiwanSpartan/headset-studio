// Clickable points on the gaming headset 3D models (merged into HOTSPOTS_BY_SCENE in chrome.js).
import { GAMING_SCENES } from "../scene/gaming-headphones.js";

const spot = (label, sub, tab, card, more) => ({ label, sub, tab, card, ...more });
const GAMING = {
  controls: spot("Controls", "Wheel, mute and power keys", "controls", "card-controls"),
  mics: spot("Boom microphone", "Sidetone", "sound", "card-sidetone"),
  cushion: spot("Ear pads", "Battery", "device", "card-battery"),
  headband: spot("Headband", "USB connection", "device", "card-conn"),
  driver: spot("Driver", "Sound", "sound", "card-eq", { explodeOnly: true }),
};
export const GAMING_HOTSPOTS = Object.fromEntries(GAMING_SCENES.map((id) => [id, GAMING]));
