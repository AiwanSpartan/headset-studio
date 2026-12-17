// Builds the website's live 3D viewer (src/site/viewer.js -> site/viewer.js), the worker that makes its
// earbud meshes (site/mesh-worker.js), and copies the Draco decoder.
// The rest of site/ is plain HTML/CSS/JS. Light model copies come from scripts/blender/web_lite.py.
import * as esbuild from "esbuild";
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { MODELS } from "../src/renderer/models.js";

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

// The device search on the page reads this: every catalogue model (not the generic fallbacks), with the
// picture of the 3D model it uses. "demo" marks models the app can only show in its demo (no documented protocol).
const catalogue = Object.values(MODELS)
  .filter((m) => !/generic/.test(m.id))
  .map((m) => ({ id: m.id, n: m.name, b: m.brand, k: m.kind, s: m.scene, v: m.status === "verified", d: m.driver === "jbl" && !m.link }));
writeFileSync("site/catalogue.json", JSON.stringify(catalogue));
console.log(`site/catalogue.json: ${catalogue.length} models`);
