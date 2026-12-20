// Builds the website's live 3D viewer (src/site/viewer.js -> site/viewer.js), the worker that makes its
// earbud meshes (site/mesh-worker.js), and copies the Draco decoder.
// The rest of site/ is plain HTML/CSS/JS. Light model copies come from scripts/blender/web_lite.py.
import * as esbuild from "esbuild";
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { gunzipSync } from "node:zlib";
import { unpack } from "../src/renderer/scene/mesh-pack.js";
import { MODELS } from "../src/renderer/models.js";
import { comparison, esc, settingsHtml } from "../src/site/comparison.js";
import { demoOnly } from "../src/site/desktop-settings.js";
import { SHOWCASE } from "../src/site/showcase.js";

// Reuse the app's incremental bake, including its source hash check. Only
// changed meshes need a fresh download when a new viewer version ships.
execFileSync(process.execPath, ["scripts/bake-meshes.mjs"], { stdio: "inherit" });
const scenes = new Set(SHOWCASE.flatMap(({ ids }) => ids.map((id) => MODELS[id]?.scene)));
const files = {};
mkdirSync("site/meshes", { recursive: true });
for (const scene of JSON.parse(readFileSync("assets/meshes/manifest.json")).scenes) {
  if (!scenes.has(scene)) continue;
  const bytes = readFileSync(`assets/meshes/${scene}.bin`);
  if (!Object.keys(unpack(gunzipSync(bytes))).length) continue;
  const hash = createHash("sha256").update(bytes).digest("hex").slice(0, 12);
  const name = `meshes/${scene}.bin`;
  writeFileSync("site/" + name, bytes);
  files[scene] = `${name}?v=${hash}`;
}

await esbuild.build({
  entryPoints: { viewer: "src/site/viewer.js", "mesh-worker": "src/site/mesh-worker.js", "unpack-worker": "src/site/unpack-worker.js" },
  bundle: true,
  outdir: "site",
  format: "iife",
  target: ["chrome110", "firefox115", "safari16"],
  minify: true,
  legalComments: "none",
  // three's DRACOLoader resolves a default decoder path from import.meta.url at load time; give it a real URL.
  define: { "import.meta.url": "document.baseURI", WEB_MESHES: JSON.stringify(files) },
  logLevel: "info",
});
mkdirSync("site/draco", { recursive: true });
for (const f of ["draco_decoder.wasm", "draco_wasm_wrapper.js", "draco_decoder.js"]) {
  cpSync(`node_modules/three/examples/jsm/libs/draco/gltf/${f}`, `site/draco/${f}`);
}

// All catalogue entries get their own comparison even if they share a picture.
// Keep the showcase order first and append the remaining siblings within each brand.
const models = Object.values(MODELS).filter((m) => !/generic/.test(m.id));
const KIND = (m) => (m.kind === "earbuds" ? "Earbuds" : m.scene === "jbl-tune-on" ? "On-ear" : "Over-ear");
const cards = SHOWCASE.flatMap(({ brand, ids }) => {
  const drivers = new Set(ids.map((id) => MODELS[id]?.driver));
  const group = models.filter((m) => drivers.has(m.driver));
  const rank = (m) => ids.includes(m.id) ? ids.indexOf(m.id) : ids.length;
  return group.sort((a, b) => rank(a) - rank(b)).map((m) => {
    const picture = `img/model-${m.scene}.webp`;
    if (!existsSync("site/" + picture)) throw new Error(`Missing ${picture}`);
    const review = comparison(m);
    const badge = { Verified: "ok", "Demo only": "demo", "Read-only": "readonly" }[review.status] || "";
    return `        <figure class="device" data-brand="${esc(brand)}" data-id="${m.id}" data-kind="${m.kind}">` +
      `<div class="plinth"><img src="${picture}" alt="" loading="lazy" decoding="async"></div>` +
      `<figcaption><b>${esc(m.name)}</b><span>${esc(m.brand)} · ${KIND(m)}</span><em class="${badge}">${review.status}</em>` +
      settingsHtml(m, review) + "</figcaption></figure>";
  });
});
if (cards.length !== models.length) throw new Error("Every catalogue model needs one brand group");
const page = readFileSync("site/index.html", "utf8");
const nl = page.includes("\r\n") ? "\r\n" : "\n";
const filled = page.replace(/(<!-- cards -->)[\s\S]*?([ \t]*<!-- \/cards -->)/, (_, a, b) => [a, ...cards, b].join(nl));
if (filled !== page) writeFileSync("site/index.html", filled);
console.log(`site/index.html: ${cards.length} device comparisons`);

// Retain the compact catalogue for tools consuming the public JSON.
const catalogue = models.map((m) => ({ id: m.id, n: m.name, b: m.brand, k: m.kind, s: m.scene, v: m.status === "verified", d: demoOnly(m) }));
writeFileSync("site/catalogue.json", JSON.stringify(catalogue));
console.log(`site/catalogue.json: ${catalogue.length} models`);
