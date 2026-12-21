// Queue signed-distance mesh jobs outside the renderer thread.  Callers can use
// this in both Electron and the website; each host supplies its worker URL.
// A small pool of workers builds several models at once, so everything is ready sooner.
import { importGeometry } from "./geo-cache.js";

export function createMeshWorker(scenes, workerUrl, { thumbnails = false, pool = 0, cache = null, packed = null } = {}) {
  const wanted = [...new Set(scenes)];
  const queue = [];
  const done = new Set(), waiting = {};
  const images = new Map(), imageWaiting = {};
  const listeners = new Set();
  const workers = []; // { worker, busy }
  const urgent = new Set(); // scenes someone is looking at or waiting to see
  let most = Infinity; // how many ordinary jobs may run at once
  let jobs = null;
  const finish = (scene) => {
    if (!scene || done.has(scene)) return;
    done.add(scene);
    (waiting[scene] || []).forEach((resolve) => resolve());
    delete waiting[scene];
    if (!images.has(scene)) {
      (imageWaiting[scene] || []).forEach((resolve) => resolve(null));
      delete imageWaiting[scene];
    }
    listeners.forEach((fn) => { try { fn(scene); } catch { /* listener errors stay local */ } });
  };
  const giveUp = () => {
    for (const w of workers) w.worker.terminate();
    const busy = workers.map((w) => w.busy);
    workers.length = 0;
    jobs = new Set();
    for (const scene of [...queue, ...busy, ...Object.keys(waiting)]) finish(scene);
    queue.length = 0;
  };
  // Urgent scenes go to the front of the queue, in the order they were asked for.
  const moveUp = (scene) => {
    const index = queue.indexOf(scene);
    if (index < 0) return;
    queue.splice(index, 1);
    let at = 0;
    if (!urgent.has(scene)) while (at < queue.length && urgent.has(queue[at])) at++;
    queue.splice(at, 0, scene);
  };
  const dispatch = () => {
    for (const w of workers) {
      if (w.busy || !queue.length) continue;
      // An urgent scene starts on any free worker; the rest wait their turn under the limit.
      if (!urgent.has(queue[0]) && workers.filter((x) => x.busy).length >= most) continue;
      w.busy = queue.shift();
      const scene = w.busy;
      const job = { scene, thumbnail: typeof thumbnails === "function" ? !!thumbnails(scene) : thumbnails, cache };
      // `packed(scene)` supplies a ready-made mesh file when there is one; otherwise the worker builds the mesh.
      Promise.resolve(packed ? packed(scene) : null).catch(() => null).then((bytes) => w.worker.postMessage(bytes ? { ...job, packed: bytes } : job));
    }
  };

  try {
    if (typeof Worker === "undefined" || typeof OffscreenCanvas === "undefined") throw new Error("workers unavailable");
    const cores = (typeof navigator !== "undefined" && navigator.hardwareConcurrency) || 4;
    const size = Math.max(1, pool || Math.min(4, cores - 2));
    for (let i = 0; i < size; i++) {
      const w = { worker: new Worker(workerUrl), busy: null, ready: false };
      workers.push(w);
      w.worker.onmessage = ({ data }) => {
        if (data.jobs) {
          w.ready = true;
          if (!jobs) {
            jobs = new Set(data.jobs);
            for (const scene of wanted) {
              if (jobs.has(scene)) queue.push(scene);
              else finish(scene);
            }
            [...urgent].reverse().forEach(moveUp); // asked for before the workers reported in
          }
          dispatch();
          return;
        }
        if (data.error) console.warn("mesh worker:", data.scene, data.error);
        else importGeometry(data.data);
        if (data.image) {
          images.set(data.scene, data.image);
          (imageWaiting[data.scene] || []).forEach((resolve) => resolve(data.image));
          delete imageWaiting[data.scene];
        }
        w.busy = null;
        finish(data.scene);
        dispatch();
      };
      w.worker.onerror = (event) => {
        console.warn("mesh worker failed", event.message);
        // One worker failing hands its job back to the others; with none left, build on this thread.
        const lost = w.busy;
        w.worker.terminate();
        workers.splice(workers.indexOf(w), 1);
        if (!workers.length) { if (lost) queue.unshift(lost); giveUp(); return; }
        if (lost) queue.unshift(lost);
        dispatch();
      };
    }
  } catch (error) {
    console.warn("mesh worker unavailable", error);
    giveUp();
  }

  return {
    ready: (scene) => done.has(scene) || (jobs !== null && !jobs.has(scene)),
    // A requested scene moves ahead of background work (but never interrupts a running worker job).
    get(scene, now = false) {
      if (this.ready(scene)) return Promise.resolve();
      if (now) urgent.add(scene);
      moveUp(scene);
      const landed = new Promise((resolve) => (waiting[scene] ||= []).push(resolve));
      dispatch();
      return landed;
    },
    /** Build at most `n` scenes at once from now on (urgent ones aside), to leave the processor to the page. */
    limit(n) { most = Math.max(1, n); dispatch(); },
    thumbnail(scene) {
      if (images.has(scene)) return Promise.resolve(images.get(scene));
      if (done.has(scene)) return Promise.resolve(null);
      return this.get(scene).then(() => images.get(scene) || new Promise((resolve) => (imageWaiting[scene] ||= []).push(resolve)));
    },
    /** Called with each scene id as its meshes land. */
    onReady(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    terminate() { for (const w of workers) w.worker.terminate(); workers.length = 0; },
  };
}
