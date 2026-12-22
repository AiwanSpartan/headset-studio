// Clickable points on the Apple, Sennheiser and EarFun 3D models (merged into HOTSPOTS_BY_SCENE in chrome.js).
const spot = (label, sub, tab, card, more) => ({ label, sub, tab, card, ...more });
const noise = (sub) => spot("Microphones", sub, "sound", "card-noise");
const battery = spot("Charging case", "Battery levels", "device", "card-battery");

const buds = (card) => ({
  touch: spot("Touch area", "Controls", "controls", "card-touch"),
  mics: noise("Noise cancelling & transparency"),
  tips: spot("Ear tips", "Noise control", "sound", "card-noise"),
  case: battery,
  driver: spot("Driver", card === "card-eq" ? "Equalizer" : "Sound", "sound", card, { explodeOnly: true }),
});
const overEar = (card) => ({
  controls: spot("Controls", "Keys and touch", "controls", "card-touch"),
  mics: noise("Noise cancelling & transparency"),
  cushion: spot("Ear cushion", "Battery", "device", "card-battery"),
  headband: spot("Headband", "About this model", "device", "card-support"),
  driver: spot("Driver", card === "card-eq" ? "Equalizer" : "Sound", "sound", card, { explodeOnly: true }),
});

export const EXTRA_HOTSPOTS = {
  "apple-airpods-pro": buds("card-noise"),
  "apple-airpods": buds("card-noise"),
  "apple-airpods-max": overEar("card-noise"),
  "sennheiser-momentum-4": overEar("card-eq"),
  "sennheiser-momentum-tw": buds("card-eq"),
  "earfun-air": buds("card-eq"),
};
