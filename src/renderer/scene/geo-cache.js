// Shared cache for the generated (signed-distance) earbud meshes, keyed by name. Each mesh is built on
// first use; the website instead builds them in a worker and primes this cache, so the page never freezes.
import * as THREE from "three";

const cache = {};

/** The cached geometry for key, building it with fn the first time. */
export const cached = (key, fn) => cache[key] || (cache[key] = fn());

export const cachedKeys = () => Object.keys(cache);

/** Plain arrays for the geometries named, plus the buffers to transfer to another thread. */
export function exportGeometry(keys) {
  const out = {}, transfer = [];
  for (const key of keys) {
    const g = cache[key];
    const attrs = {};
    for (const [name, a] of Object.entries(g.attributes)) {
      attrs[name] = { array: a.array, itemSize: a.itemSize, normalized: a.normalized };
      transfer.push(a.array.buffer);
    }
    if (g.index) transfer.push(g.index.array.buffer);
    out[key] = { attrs, index: g.index ? g.index.array : null, groups: g.groups };
    delete cache[key]; // its buffers are about to be handed over
  }
  return { data: out, transfer };
}

/** Put geometries made by exportGeometry (in a worker) into this thread's cache. */
export function importGeometry(data) {
  for (const [key, d] of Object.entries(data)) {
    if (cache[key]) continue;
    const g = new THREE.BufferGeometry();
    for (const [name, a] of Object.entries(d.attrs)) g.setAttribute(name, new THREE.BufferAttribute(a.array, a.itemSize, a.normalized));
    if (d.index) g.setIndex(new THREE.BufferAttribute(d.index, 1));
    for (const gr of d.groups) g.addGroup(gr.start, gr.count, gr.materialIndex);
    g.computeBoundingSphere();
    g.computeBoundingBox();
    cache[key] = g;
  }
}
