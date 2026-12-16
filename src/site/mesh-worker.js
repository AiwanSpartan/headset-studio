// Builds the earbud models' signed-distance meshes off the page's main thread, one scene per request,
// and sends the geometry back. Built into site/mesh-worker.js by scripts/build-site.mjs.
// To make a new earbud model here, add its scene id (the `scene` of its MODELS entry) and builder to JOBS;
// the page asks this worker which scenes it can build, so nothing else needs changing.
import "./worker-dom.js";
import { createEarbuds } from "../renderer/scene/earbuds.js";
import { createSonyBuds } from "../renderer/scene/sony-buds.js";
import { createGalaxyBudsClassic } from "../renderer/scene/galaxy-buds-classic.js";
import { createGalaxyBudsPro } from "../renderer/scene/galaxy-buds-pro.js";
import { createGalaxyBuds3 } from "../renderer/scene/galaxy-buds3.js";
import { createGalaxyBudsLive } from "../renderer/scene/galaxy-buds-live.js";
import { cachedKeys, exportGeometry } from "../renderer/scene/geo-cache.js";

const JOBS = {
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
};

self.postMessage({ jobs: Object.keys(JOBS) });

self.onmessage = ({ data: scene }) => {
  try {
    const before = new Set(cachedKeys());
    JOBS[scene]();
    const { data, transfer } = exportGeometry(cachedKeys().filter((k) => !before.has(k)));
    self.postMessage({ scene, data }, transfer);
  } catch (e) {
    self.postMessage({ scene, error: String(e) });
  }
};
