// Every scene whose geometry is generated from a signed-distance model. To add an earbud model, add its scene id
// (the `scene` of its MODELS entry) and builder here: the app, the website and the mesh baking all read this list.
import { createEarbuds } from "../renderer/scene/earbuds.js";
import { createSonyBuds } from "../renderer/scene/sony-buds.js";
import { createGalaxyBudsClassic } from "../renderer/scene/galaxy-buds-classic.js";
import { createGalaxyBudsPro } from "../renderer/scene/galaxy-buds-pro.js";
import { createGalaxyBuds3 } from "../renderer/scene/galaxy-buds3.js";
import { createGalaxyBudsLive } from "../renderer/scene/galaxy-buds-live.js";
import { createJblBudsLive } from "../renderer/scene/jbl-buds-live.js";
import { createJblBudsTune } from "../renderer/scene/jbl-buds-tune.js";
import { createBwBuds } from "../renderer/scene/bw-buds.js";
import { createPixelBuds } from "../renderer/scene/pixel-buds.js";
import { createHuaweiBuds } from "../renderer/scene/huawei-buds.js";
import { createXiaomiBuds } from "../renderer/scene/xiaomi-buds.js";
import { createRealmeBuds } from "../renderer/scene/realme-buds.js";
import { createSoundcoreBudsMore } from "../renderer/scene/soundcore-buds-more.js";
import { createSonyBudsMore } from "../renderer/scene/sony-buds-more.js";
import { createNothingBuds } from "../renderer/scene/nothing-buds.js";
import { EXTRA_BUD_JOBS } from "../renderer/scene/extra-buds.js";

export const JOBS = {
  ...EXTRA_BUD_JOBS,
  earbuds: createEarbuds,
  "sony-wfxm5": () => createSonyBuds("wfxm5"),
  "sony-wfxm4": () => createSonyBuds("wfxm4"),
  "sony-linkbuds": () => createSonyBuds("linkbuds"),
  "galaxy-buds": () => createGalaxyBudsClassic("buds"),
  "galaxy-budsplus": () => createGalaxyBudsClassic("budsplus"),
  "galaxy-buds-live": createGalaxyBudsLive,
  "galaxy-buds-pro": () => createGalaxyBudsPro("pro"),
  "galaxy-buds2": () => createGalaxyBudsPro("buds2"),
  "galaxy-buds2-pro": () => createGalaxyBudsPro("buds2pro"),
  "galaxy-buds-fe": () => createGalaxyBudsPro("fe"),
  "galaxy-buds3": () => createGalaxyBuds3("buds3"),
  "galaxy-buds3-pro": () => createGalaxyBuds3("buds3pro"),
  "jbl-tour-pro": () => createJblBudsLive("jbl-tour-pro"),
  "jbl-live-beam": () => createJblBudsLive("jbl-live-beam"),
  "jbl-live-buds": () => createJblBudsLive("jbl-live-buds"),
  "jbl-live-flex": () => createJblBudsLive("jbl-live-flex"),
  "jbl-tune-beam": () => createJblBudsTune("jbl-tune-beam"),
  "jbl-tune-buds": () => createJblBudsTune("jbl-tune-buds"),
  "jbl-tune-flex": () => createJblBudsTune("jbl-tune-flex"),
  "bw-pi5-s2": () => createBwBuds("bw-pi5-s2"),
  "bw-pi7-s2": () => createBwBuds("bw-pi7-s2"),
  "bw-pi6": () => createBwBuds("bw-pi6"),
  "bw-pi8": () => createBwBuds("bw-pi8"),
  "sony-wfxm3": () => createSonyBudsMore("sony-wfxm3"),
  "sony-linkbuds-ring": () => createSonyBudsMore("sony-linkbuds-ring"),
  "sony-linkbuds-open": () => createSonyBudsMore("sony-linkbuds-open"),
  "sony-linkbuds-fit": () => createSonyBudsMore("sony-linkbuds-fit"),
  "sony-wfc700n": () => createSonyBudsMore("sony-wfc700n"),
  "google-pixel-buds-pro": () => createPixelBuds("google-pixel-buds-pro"),
  "google-pixel-buds-pro2": () => createPixelBuds("google-pixel-buds-pro2"),
  "huawei-freebuds-pro": () => createHuaweiBuds("huawei-freebuds-pro"),
  "huawei-freebuds5": () => createHuaweiBuds("huawei-freebuds5"),
  "huawei-freebuds-i": () => createHuaweiBuds("huawei-freebuds-i"),
  "huawei-freeclip": () => createHuaweiBuds("huawei-freeclip"),
  "xiaomi-redmi-buds-pro": () => createXiaomiBuds("xiaomi-redmi-buds-pro"),
  "xiaomi-redmi-buds-lite": () => createXiaomiBuds("xiaomi-redmi-buds-lite"),
  "xiaomi-buds-pro": () => createXiaomiBuds("xiaomi-buds-pro"),
  "realme-air": () => createRealmeBuds("realme-air"),
  "realme-t-series": () => createRealmeBuds("realme-t-series"),
  "oneplus-buds4": () => createRealmeBuds("oneplus-buds4"),
  "realme-neckband": () => createRealmeBuds("realme-neckband"),
  "sc-liberty4": () => createSoundcoreBudsMore("sc-liberty4"),
  "sc-liberty4-pro": () => createSoundcoreBudsMore("sc-liberty4-pro"),
  "sc-liberty3-pro": () => createSoundcoreBudsMore("sc-liberty3-pro"),
  "nothing-ear1": () => createNothingBuds("nothing-ear1"),
  "nothing-ear": () => createNothingBuds("nothing-ear"),
  "nothing-ear-a": () => createNothingBuds("nothing-ear-a"),
  "nothing-ear-stick": () => createNothingBuds("nothing-ear-stick"),
  "nothing-ear-open": () => createNothingBuds("nothing-ear-open"),
  "cmf-buds": () => createNothingBuds("cmf-buds"),
  "cmf-buds-pro": () => createNothingBuds("cmf-buds-pro"),
  "sony-wfxm6": () => createSonyBuds("wfxm6"),
  "galaxy-buds4": () => createGalaxyBuds3("buds4"),
  "galaxy-buds4-pro": () => createGalaxyBuds3("buds4pro"),
  "sc-p20i": () => createSoundcoreBudsMore("sc-p20i"),
};
