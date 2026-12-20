// Builds the earbud models' signed-distance meshes off the page's main thread, one scene per request,
// and sends the geometry back. Built into site/mesh-worker.js by scripts/build-site.mjs.
// To make a new earbud model here, add its scene id (the `scene` of its MODELS entry) and builder to JOBS;
// the page asks this worker which scenes it can build, so nothing else needs changing.
import "./worker-dom.js";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { JOBS } from "./mesh-jobs.js";
import { cachedKeys, exportGeometry, importGeometry } from "../renderer/scene/geo-cache.js";
import { gunzip, unpack } from "../renderer/scene/mesh-pack.js";

// Draw the home-screen picture here too, so the page never compiles these materials on its own thread.
// Matches stage.snapshot(): same size, environment, exposure, lights and framing.
let thumbR = null;
function thumbnail(api) {
  const width = 560, height = 400;
  if (!thumbR) {
    const canvas = new OffscreenCanvas(width, height);
    const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    r.setPixelRatio(1);
    r.setSize(width, height, false);
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.15;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.setClearColor(0x000000, 0);
    const sc = new THREE.Scene();
    sc.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture;
    sc.environmentIntensity = 0.6;
    sc.add(new THREE.HemisphereLight(0xb9c8ff, 0x08080a, 0.5));
    const k = new THREE.DirectionalLight(0xffffff, 2.0); k.position.set(3, 5, 4.5);
    const f = new THREE.DirectionalLight(0xdfe6ff, 0.5); f.position.set(-4, 1, 3);
    const rl = new THREE.SpotLight(0x5aa9ff, 60, 14, 0.6, 0.8, 1.6); rl.position.set(-4.2, 2.4, -3.6);
    const rr = new THREE.SpotLight(0x9ad8ff, 50, 14, 0.6, 0.8, 1.6); rr.position.set(4.4, 3.0, -3.2);
    sc.add(k, f, rl, rr, rl.target, rr.target);
    thumbR = { canvas, r, sc };
  }
  const { canvas, r, sc } = thumbR;
  const root = api.root;
  sc.add(root);
  root.visible = true;
  root.position.set(0, 0, 0);
  root.rotation.set(0, 0, 0);
  root.updateMatrixWorld(true);
  const box = new THREE.Box3();
  root.traverseVisible((o) => {
    if (!o.isMesh || !o.geometry) return;
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    box.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld));
  });
  const center = box.getCenter(new THREE.Vector3());
  const radius = box.getSize(new THREE.Vector3()).length() / 2;
  const v = api.views?.home || { az: 0.62, polar: 1.3 };
  const cam = new THREE.PerspectiveCamera(26, width / height, 0.05, 100);
  const fitV = radius / Math.sin(THREE.MathUtils.degToRad(cam.fov / 2));
  const fitH = fitV / Math.min(1, cam.aspect);
  cam.position.copy(center).add(new THREE.Vector3().setFromSphericalCoords(Math.max(fitV, fitH) * 0.92, Math.min(v.polar, 1.25), v.az));
  cam.lookAt(center);
  r.render(sc, cam);
  sc.remove(root);
  return canvas.transferToImageBitmap();
}

self.postMessage({ jobs: Object.keys(JOBS) });

// Built meshes are kept in IndexedDB between launches, keyed by the app build, so later launches skip the
// expensive signed-distance meshing. Entries from other builds are dropped.
const DB_NAME = "headset-meshes", STORE = "scenes";
let dbPromise = null, pruned = false;
function db() {
  return (dbPromise ||= new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  }));
}
const request = (req) => new Promise((resolve, reject) => { req.onsuccess = () => resolve(req.result); req.onerror = () => reject(req.error); });
async function readCached(build, scene) {
  const d = await db();
  if (!pruned) {
    pruned = true;
    const tx = d.transaction(STORE, "readwrite"), st = tx.objectStore(STORE);
    for (const key of await request(st.getAllKeys())) if (!String(key).startsWith(build + "|")) st.delete(key);
  }
  return request(d.transaction(STORE).objectStore(STORE).get(`${build}|${scene}`));
}
async function writeCached(build, scene, data) {
  const d = await db();
  const tx = d.transaction(STORE, "readwrite");
  tx.objectStore(STORE).put(data, `${build}|${scene}`); // cloned now, before the buffers are transferred
  return tx;
}
const buffersOf = (data) => Object.values(data).flatMap((g) => [...Object.values(g.attrs).map((a) => a.array.buffer), ...(g.index ? [g.index.buffer] : [])]);

self.onmessage = async ({ data }) => {
  const { scene, thumbnail: wantThumbnail, cache, packed } = typeof data === "string" ? { scene: data, thumbnail: false } : data;
  try {
    // Shipped ready made (scripts/bake-meshes.mjs): unpack it; only a picture still needs the model put together.
    const ready = packed ? await gunzip(packed).then(unpack).catch((e) => { console.warn("packed mesh:", scene, e); return null; }) : null;
    if (ready && !wantThumbnail) { self.postMessage({ scene, data: ready, image: null }, buffersOf(ready)); return; }
    if (!ready && cache && !wantThumbnail && "indexedDB" in self) {
      const hit = await readCached(cache, scene).catch(() => null);
      if (hit && Object.keys(hit).length) { self.postMessage({ scene, data: hit, image: null }, buffersOf(hit)); return; }
    }
    const before = new Set(cachedKeys());
    if (ready) importGeometry(ready);
    const api = JOBS[scene]();
    let image = null;
    if (wantThumbnail) try { image = thumbnail(api); } catch (e) { console.warn("thumbnail worker:", e); }
    const { data, transfer } = exportGeometry(cachedKeys().filter((k) => !before.has(k)));
    if (!ready && cache && "indexedDB" in self) await writeCached(cache, scene, data).catch((e) => console.warn("mesh cache:", e));
    if (image) transfer.push(image);
    self.postMessage({ scene, data, image }, transfer);
  } catch (e) {
    self.postMessage({ scene, error: String(e) });
  }
};
