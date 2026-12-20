// The mesh builders without the worker around them, for scripts/bake-meshes.mjs (Node).
import "./bake-dom.js";
import { JOBS } from "./mesh-jobs.js";
import { cachedKeys, exportGeometry } from "../renderer/scene/geo-cache.js";
import { pack } from "../renderer/scene/mesh-pack.js";
export { JOBS };
export function bake(scene) {
  JOBS[scene]();
  return pack(exportGeometry(cachedKeys()).data);
}
