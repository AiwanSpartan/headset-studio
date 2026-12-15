// Procedural textures drawn on canvases, so the app ships without image assets.
import * as THREE from "three";

function canvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  return [c, c.getContext("2d")];
}

/** Fine grain used as a bump map for soft-touch plastic and protein leather. */
export function grainTexture(size = 512, strength = 1) {
  const [c, g] = canvas(size, size);
  const img = g.createImageData(size, size);
  let seed = 1337;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < size * size; i++) {
    const v = 128 + (rnd() - 0.5) * 90 * strength;
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
    img.data[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  g.filter = "blur(0.6px)";
  g.drawImage(c, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 3);
  t.colorSpace = THREE.NoColorSpace;
  return t;
}

/** Leather wrinkles: soft cellular blobs. */
export function leatherTexture(size = 512) {
  const [c, g] = canvas(size, size);
  g.fillStyle = "#808080";
  g.fillRect(0, 0, size, size);
  let seed = 99;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 2600; i++) {
    const x = rnd() * size, y = rnd() * size, r = 2 + rnd() * 7;
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    const v = rnd() > 0.5 ? 255 : 0;
    grd.addColorStop(0, `rgba(${v},${v},${v},0.16)`);
    grd.addColorStop(1, `rgba(${v},${v},${v},0)`);
    g.fillStyle = grd;
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(4, 1);
  t.colorSpace = THREE.NoColorSpace;
  return t;
}

/** Acoustic fabric inside the cushion, with a small L / R marking. */
export function fabricTexture(letter) {
  const size = 512;
  const [c, g] = canvas(size, size);
  g.fillStyle = "#0c0c0e";
  g.fillRect(0, 0, size, size);
  g.strokeStyle = "rgba(255,255,255,0.035)";
  g.lineWidth = 1;
  for (let i = -size; i < size * 2; i += 6) {
    g.beginPath(); g.moveTo(i, 0); g.lineTo(i + size, size); g.stroke();
    g.beginPath(); g.moveTo(i, size); g.lineTo(i + size, 0); g.stroke();
  }
  if (letter) {
    g.fillStyle = "rgba(180,184,194,0.55)";
    g.font = "600 64px 'Segoe UI', sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(letter, size / 2, size * 0.24);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** Soft round shadow blob for under the headset. */
export function shadowTexture() {
  const [c, g] = canvas(256, 256);
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, "rgba(0,0,0,0.75)");
  grd.addColorStop(0.45, "rgba(0,0,0,0.35)");
  grd.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Round sprite for particles and glints. */
export function dotTexture() {
  const [c, g] = canvas(64, 64);
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.25, "rgba(255,255,255,0.65)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Studio backdrop: dark radial gradient with a little vignette. */
export function backdropTexture() {
  const [c, g] = canvas(1024, 1024);
  const grd = g.createRadialGradient(512, 430, 40, 512, 520, 720);
  grd.addColorStop(0, "#1a1e27");
  grd.addColorStop(0.45, "#0c0e13");
  grd.addColorStop(1, "#040506");
  g.fillStyle = grd;
  g.fillRect(0, 0, 1024, 1024);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
