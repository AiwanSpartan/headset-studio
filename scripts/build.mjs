// Bundles the renderer (JS + CSS) into dist/ with esbuild.
import * as esbuild from "esbuild";
import { bakedScenes } from "./bake-meshes.mjs";

const watch = process.argv.includes("--watch");
const baked = watch ? [] : await bakedScenes(); // ready-made meshes that match this code (npm run bake)
if (!watch) console.log(baked.length ? `using ${baked.length} baked meshes` : "no baked meshes: the app builds them itself");
const options = {
  entryPoints: { renderer: "src/renderer/main.js", "mesh-worker": "src/site/mesh-worker.js" },
  bundle: true,
  outdir: "dist",
  format: "iife",
  target: "chrome130",
  sourcemap: true,
  minify: !watch,
  legalComments: "none",
  logLevel: "info",
  loader: { ".css": "css" },
  // three's DRACOLoader resolves a default decoder path from import.meta.url at load time; give it a real URL.
  define: { "import.meta.url": "document.baseURI", __BUILD_ID__: JSON.stringify(String(Date.now())), __BAKED__: JSON.stringify(baked) },
};

if (watch) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
} else {
  await esbuild.build(options);
}
