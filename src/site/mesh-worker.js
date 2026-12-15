// Builds the earbud models' signed-distance meshes off the page's main thread, one scene per request,
// and sends the geometry back. Built into site/mesh-worker.js by scripts/build-site.mjs.
import "./worker-dom.js";
import { createEarbuds } from "../renderer/scene/earbuds.js";
import { createSonyBuds } from "../renderer/scene/sony-buds.js";
import { cachedKeys, exportGeometry } from "../renderer/scene/geo-cache.js";

const JOBS = {
  earbuds: createEarbuds,
  "sony-wfxm5": () => createSonyBuds("wfxm5"),
  "sony-wfxm4": () => createSonyBuds("wfxm4"),
  "sony-linkbuds": () => createSonyBuds("linkbuds"),
};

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
