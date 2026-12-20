// Node has no canvas. The models only draw textures on it, never shapes, so a canvas that draws nothing will do.
class Canvas {
  constructor(w = 1, h = 1) { this.width = w; this.height = h; this.style = {}; }
  getContext() {
    const blank = (w, h) => ({ width: w, height: h, data: new Uint8ClampedArray(Math.max(1, w * h * 4)) });
    const known = {
      canvas: this,
      createImageData: (w, h) => blank(w, h), getImageData: (_x, _y, w, h) => blank(w, h),
      createLinearGradient: () => ({ addColorStop() {} }), createRadialGradient: () => ({ addColorStop() {} }), createConicGradient: () => ({ addColorStop() {} }),
      createPattern: () => ({}), measureText: (t) => ({ width: String(t).length * 8 }),
    };
    return (this.context ||= new Proxy(known, { get: (o, k) => (k in o ? o[k] : () => {}), set: (o, k, v) => { o[k] = v; return true; } }));
  }
  addEventListener() {}
  removeEventListener() {}
}
globalThis.self ||= globalThis;
globalThis.OffscreenCanvas ||= Canvas;
globalThis.document ||= { createElement: () => new Canvas(), createElementNS: () => new Canvas() };
