// The live viewer's picks per brand. Both the viewer and the catalogue use the site's compatibility order.
// A model whose 3D scene or cut-out picture isn't there yet is left out, so this list may run ahead of them.
import { HID_SPECS } from "../protocol/hid/specs.js";

export const SHOWCASE = [
  {
    brand: "Sony",
    ids: ["xm6", "xm5", "xm4", "xm3", "ultwear", "ch720n", "xb910n", "wfxm6", "wfxm5", "wfxm4", "wfxm3", "linkbudss", "linkbudsfit", "linkbudsopen", "linkbuds", "wfc700n"],
  },
  { brand: "soundcore", ids: ["liberty", "liberty4", "liberty4pro", "liberty3pro", "spaceone", "spaceq45", "lifeq30", "p20i"] },
  {
    brand: "Samsung",
    ids: ["galaxybuds", "galaxybudsplus", "galaxybudslive", "galaxybudspro", "galaxybuds2", "galaxybuds2pro", "galaxybudsfe", "galaxybuds3", "galaxybuds3pro", "galaxybuds4", "galaxybuds4pro"],
  },
  {
    brand: "JBL",
    ids: ["tourone-m3", "live-780nc", "tune-780nc", "tune-680nc", "tour-pro-3", "live-beam-4", "live-buds-4", "live-flex-4", "tune-beam-3", "tune-buds-3", "tune-flex-3"],
  },
  { brand: "Bowers & Wilkins", ids: ["px7s2", "px7s3", "px8", "pi5s2", "pi7s2", "pi6", "pi8"] },
  { brand: "Bose", ids: ["qc35ii", "nc700", "qcultra"] },
  { brand: "Google", ids: ["pixelbudspro2", "pixelbudspro"] },
  { brand: "Nothing & CMF", ids: ["nothingear2024", "nothingear1", "nothingeara", "nothingstick", "nothingopen", "cmfbudspro2", "cmfbuds"] },
  { brand: "Huawei", ids: ["huawei-pro4", "huawei-freebuds6", "huawei-freebuds6i", "huawei-freeclip", "huawei-freebudsstudio"] },
  { brand: "Xiaomi & Redmi", ids: ["xiaomi-buds-5-pro", "redmi-buds-5-pro", "redmi-buds-6-active"] },
  { brand: "realme & OnePlus", ids: ["realme-air7", "realme-t200", "realme-wireless5", "oneplus-buds4"] },
  { brand: "Apple", ids: ["airpodspro3", "airpods4anc", "airpodsmax"] },
  { brand: "Sennheiser", ids: ["momentum4", "momentumtw4"] },
  { brand: "EarFun", ids: ["earfun-airpro4", "earfun-freepro3", "earfun-airs"] },
  // USB gaming headsets of every brand, in one group.
  { brand: "Gaming", ids: Object.keys(HID_SPECS) },
];
