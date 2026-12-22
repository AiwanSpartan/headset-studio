// Apple, Sennheiser and EarFun entries for the catalogue in models.js (which merges them in).
//   Apple: demo only. AirPods settings use an L2CAP channel a Windows app cannot open (docs/apple-airpods.md).
//   Sennheiser and EarFun: experimental drivers over RFCOMM, written from open-source protocol notes, not tried on hardware.
import { UUIDS as SENNHEISER_UUIDS } from "../protocol/sennheiser/commands.js";
import { UUIDS as EARFUN_UUIDS } from "../protocol/earfun/commands.js";

const NOISE = [
  { value: "anc", label: "Noise cancelling", icon: "anc", hint: "Blocking outside sound" },
  { value: "ambient", label: "Transparency", icon: "ambient", hint: "Hearing your surroundings" },
  { value: "off", label: "Off", icon: "off", hint: "No processing" },
];

export const EXTRA_DRIVERS = {
  // The UUID is a placeholder the catalogue needs: a real connection is refused before anything is opened.
  apple: { id: "apple", label: "Apple", uuids: ["00001101-0000-1000-8000-00805f9b34fb"], family: /AirPods/i, noise: NOISE },
  // The older MOMENTUM 3 and M2 speak a different protocol, so they are not claimed.
  sennheiser: { id: "sennheiser", label: "Sennheiser", uuids: SENNHEISER_UUIDS, family: /^(?!.*\b(MOMENTUM\s*(3|M2)|(TW|True Wireless)\s*[123])\b).*(Sennheiser|MOMENTUM|ACCENTUM)/i, noise: NOISE },
  earfun: { id: "earfun", label: "EarFun", uuids: EARFUN_UUIDS, family: /EarFun/i, noise: NOISE },
};

export const EXTRA_BRANDS = ["Apple", "Sennheiser", "EarFun"];

export function extraModels(model) {
  const make = (brand, driver) => (id, name, kind, scene, match, more) => [id, model({ id, name, brand, kind, driver, scene, match, status: "experimental", preview: true, ...more })];
  const apple = make("Apple", "apple");
  const senn = make("Sennheiser", "sennheiser");
  const earfun = make("EarFun", "earfun");
  const demo = { link: null };
  const generic = { generic: true, preview: false, noise: [] };
  return Object.fromEntries([
    apple("airpodspro3", "AirPods Pro 3", "earbuds", "apple-airpods-pro", /AirPods Pro 3/i, demo),
    apple("airpodspro2", "AirPods Pro 2", "earbuds", "apple-airpods-pro", /AirPods Pro 2/i, demo),
    apple("airpods5", "AirPods 5", "earbuds", "apple-airpods", /AirPods 5/i, demo),
    apple("airpods4anc", "AirPods 4 (ANC)", "earbuds", "apple-airpods", /AirPods 4.*(ANC|Noise)/i, demo),
    apple("airpods4", "AirPods 4", "earbuds", "apple-airpods", /AirPods 4/i, { ...demo, noise: [] }),
    apple("airpodsmax", "AirPods Max", "headphones", "apple-airpods-max", /AirPods Max/i, demo),
    // Other AirPods names do not say which model they are.
    apple("apple-generic", "AirPods", "earbuds", "apple-airpods", null, { ...demo, ...generic }),
    senn("momentum4", "MOMENTUM 4", "headphones", "sennheiser-momentum-4", /MOMENTUM\s*4(?![0-9])/i),
    senn("momentumtw4", "MOMENTUM True Wireless 4", "earbuds", "sennheiser-momentum-tw", /MOMENTUM\s*(TW|True Wireless)\s*4/i),
    senn("sennheiser-generic", "Sennheiser headphones", "headphones", "sennheiser-momentum-4", null, generic),
    earfun("earfun-airpro4", "Air Pro 4", "earbuds", "earfun-air", /EarFun Air Pro 4(?![0-9+i])/i),
    earfun("earfun-freepro3", "Free Pro 3", "earbuds", "earfun-air", /EarFun Free Pro 3/i),
    earfun("earfun-airs", "Air S", "earbuds", "earfun-air", /EarFun Air S(?![A-Za-z0-9])/i),
    earfun("earfun-generic", "EarFun earbuds", "earbuds", "earfun-air", null, generic),
  ]);
}

/** The read-only or demo entry for a name that matches one of these brands but no exact model. */
export function extraFamily(name) {
  const driver = Object.values(EXTRA_DRIVERS).find((d) => d.family.test(name));
  return driver ? `${driver.id}-generic` : null;
}
