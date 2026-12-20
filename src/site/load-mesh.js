import { importGeometry } from "../renderer/scene/geo-cache.js";
import { createMeshWorker } from "../renderer/scene/mesh-worker-client.js";

// Injected by build-site.mjs. Headbands and other procedural models don't
// need a worker or a network round trip.
const files = WEB_MESHES;

function decode(bytes) {
  return new Promise((resolve, reject) => {
    const worker = new Worker("unpack-worker.js");
    worker.onmessage = ({ data }) => {
      worker.terminate();
      if (data) resolve(data);
      else reject(new Error("Invalid mesh"));
    };
    worker.onerror = (error) => { worker.terminate(); reject(error); };
    worker.postMessage(bytes, [bytes]);
  });
}

export async function loadMesh(scene) {
  if (!files[scene]) return;
  const connection = navigator.connection;
  // On very slow connections a local build can beat a megabyte download.
  const local = (connection?.saveData || /2g/.test(connection?.effectiveType)) && typeof OffscreenCanvas !== "undefined";
  if (!local) {
    try {
      const response = await fetch(files[scene], { signal: AbortSignal.timeout(12000) });
      if (!response.ok) throw new Error(response.status);
      importGeometry(await decode(await response.arrayBuffer()));
      return;
    } catch (error) {
      console.warn("Building mesh locally", scene, error);
    }
  }
  const fallback = createMeshWorker([scene], "mesh-worker.js", { pool: 1 });
  try { await fallback.get(scene); } finally { fallback.terminate(); }
}
