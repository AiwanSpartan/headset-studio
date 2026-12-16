// Queue signed-distance mesh jobs outside the renderer thread.  Callers can use
// this in both Electron and the website; each host supplies its worker URL.
import { importGeometry } from "./geo-cache.js";

export function createMeshWorker(scenes, workerUrl, { thumbnails = false } = {}) {
  const wanted = [...new Set(scenes)];
  const queue = [];
  const done = new Set(), waiting = {};
  const images = new Map(), imageWaiting = {};
  let worker = null, busy = null, jobs = null;
  const finish = (scene) => {
    if (!scene || done.has(scene)) return;
    done.add(scene);
    (waiting[scene] || []).forEach((resolve) => resolve());
    delete waiting[scene];
    if (!images.has(scene)) {
      (imageWaiting[scene] || []).forEach((resolve) => resolve(null));
      delete imageWaiting[scene];
    }
  };
  const giveUp = () => {
    worker = null;
    jobs = new Set();
    for (const scene of [...queue, busy, ...Object.keys(waiting)]) finish(scene);
    queue.length = 0;
    busy = null;
  };
  const next = () => {
    busy = queue.shift() || null;
    if (busy && worker) worker.postMessage({ scene: busy, thumbnail: thumbnails });
  };

  try {
    if (typeof Worker === "undefined" || typeof OffscreenCanvas === "undefined") throw new Error("workers unavailable");
    worker = new Worker(workerUrl);
    worker.onmessage = ({ data }) => {
      if (data.jobs) {
        jobs = new Set(data.jobs);
        for (const scene of wanted) {
          if (jobs.has(scene)) queue.push(scene);
          else finish(scene);
        }
        if (!busy) next();
        return;
      }
      if (data.error) console.warn("mesh worker:", data.scene, data.error);
      else importGeometry(data.data);
      if (data.image) {
        images.set(data.scene, data.image);
        (imageWaiting[data.scene] || []).forEach((resolve) => resolve(data.image));
        delete imageWaiting[data.scene];
      }
      finish(data.scene);
      next();
    };
    worker.onerror = (event) => {
      console.warn("mesh worker failed", event.message);
      giveUp();
    };
  } catch (error) {
    console.warn("mesh worker unavailable", error);
    giveUp();
  }

  return {
    ready: (scene) => done.has(scene) || (jobs !== null && !jobs.has(scene)),
    // A requested scene moves ahead of background work (but never interrupts a running worker job).
    get(scene) {
      if (this.ready(scene)) return Promise.resolve();
      const index = queue.indexOf(scene);
      if (index > 0) { queue.splice(index, 1); queue.unshift(scene); }
      return new Promise((resolve) => (waiting[scene] ||= []).push(resolve));
    },
    thumbnail(scene) {
      if (images.has(scene)) return Promise.resolve(images.get(scene));
      if (done.has(scene)) return Promise.resolve(null);
      return this.get(scene).then(() => images.get(scene) || new Promise((resolve) => (imageWaiting[scene] ||= []).push(resolve)));
    },
    terminate() { worker?.terminate(); },
  };
}
