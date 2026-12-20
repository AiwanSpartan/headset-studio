// Builds the website's live 3D viewer (src/site/viewer.js -> site/viewer.js), the worker that makes its
// earbud meshes (site/mesh-worker.js), and copies the Draco decoder.
// The rest of site/ is plain HTML/CSS/JS. Light model copies come from scripts/blender/web_lite.py.
import * as esbuild from "esbuild";
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { MODELS } from "../src/renderer/models.js";
import { SHOWCASE } from "../src/site/showcase.js";

await esbuild.build({
  entryPoints: { viewer: "src/site/viewer.js", "mesh-worker": "src/site/mesh-worker.js" },
  bundle: true,
  outdir: "site",
  format: "iife",
  target: ["chrome110", "firefox115", "safari16"],
  minify: true,
  legalComments: "none",
  // three's DRACOLoader resolves a default decoder path from import.meta.url at load time; give it a real URL.
  define: { "import.meta.url": "document.baseURI" },
  logLevel: "info",
});
mkdirSync("site/draco", { recursive: true });
for (const f of ["draco_decoder.wasm", "draco_wasm_wrapper.js", "draco_decoder.js"]) {
  cpSync(`node_modules/three/examples/jsm/libs/draco/gltf/${f}`, `site/draco/${f}`);
}

// Models the app can only show in its demo, because there is no documented way to control the real ones.
const demoOnly = (m) => !!m.demoOnly || m.link === null;
const picture = (m) => `img/model-${m.scene}.webp`;

// The device cards, between the two "cards" comments of the page.
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const KIND = (m) => (m.kind === "earbuds" ? "Earbuds" : m.scene === "jbl-tune-on" ? "On-ear" : "Over-ear");
const missing = [];
const cards = SHOWCASE.flatMap(({ brand, ids }) => ids.map((id) => {
  const m = MODELS[id];
  if (!m || !existsSync("site/" + picture(m))) { missing.push(id); return null; }
  const badge = m.status === "verified" ? '<em class="ok">Verified</em>' : demoOnly(m) ? '<em class="demo">Demo only</em>' : "<em>Experimental</em>";
  return `        <figure class="device reveal" data-brand="${esc(brand)}"><div class="plinth"><img src="${picture(m)}" alt="" loading="lazy"></div><figcaption><b>${esc(m.name)}</b><span>${esc(m.brand)} · ${KIND(m)}</span>${badge}</figcaption></figure>`;
})).filter(Boolean);
const page = readFileSync("site/index.html", "utf8");
const nl = page.includes("\r\n") ? "\r\n" : "\n";
const filled = page.replace(/(<!-- cards -->)[\s\S]*?([ \t]*<!-- \/cards -->)/, (_, a, b) => [a, ...cards, b].join(nl));
if (filled !== page) writeFileSync("site/index.html", filled);
console.log(`site/index.html: ${cards.length} device cards${missing.length ? `; no picture yet: ${missing.join(", ")}` : ""}`);

// The device search on the page reads this: every catalogue model (not the generic fallbacks), with the
// picture of the 3D model it uses.
const catalogue = Object.values(MODELS)
  .filter((m) => !/generic/.test(m.id))
  .map((m) => ({ id: m.id, n: m.name, b: m.brand, k: m.kind, s: m.scene, v: m.status === "verified", d: demoOnly(m) }));
writeFileSync("site/catalogue.json", JSON.stringify(catalogue));
const noPicture = new Set(Object.values(MODELS).filter((m) => !existsSync("site/" + picture(m))).map((m) => m.scene));
console.log(`site/catalogue.json: ${catalogue.length} models${noPicture.size ? `; scenes without a picture: ${[...noPicture].join(", ")}` : ""}`);
