// A worker has no document: the earbud models only need it for canvas textures, which OffscreenCanvas covers.
// Imported first by mesh-worker.js, before any module that builds a texture at load time.
self.document = { createElement: () => new OffscreenCanvas(1, 1), createElementNS: () => new OffscreenCanvas(1, 1) };
