// Builds the website's live 3D viewer (src/site/viewer.js -> site/viewer.js), the worker that makes its
// earbud meshes (site/mesh-worker.js), and copies the Draco decoder.
// The rest of site/ is plain HTML/CSS/JS. Light model copies come from scripts/blender/web_lite.py.
import * as esbuild from "esbuild";
import { cpSync, mkdirSync } from "node:fs";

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
