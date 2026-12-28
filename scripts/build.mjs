// Bundles the renderer (JS + CSS) into dist/ with esbuild.
import * as esbuild from "esbuild";
import { copyFileSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { bakedScenes } from "./bake-meshes.mjs";
import { reportModels } from "../src/renderer/compatibility.js";
import schema from "../app/compatibility.cjs";

const watch = process.argv.includes("--watch");
const baked = watch ? [] : await bakedScenes(); // ready-made meshes that match this code (npm run bake)
if (!watch) console.log(baked.length ? `using ${baked.length} baked meshes` : "no baked meshes: the app builds them itself");
// The carousel pictures are the website's cut-outs of the same 3D models.
const thumbs = readdirSync("site/img").map((f) => /^model-(.+)\.webp$/.exec(f)?.[1]).filter(Boolean);
rmSync("dist/thumbs", { recursive: true, force: true });
mkdirSync("dist/thumbs", { recursive: true });
copyFileSync("build/icon.ico", "dist/tray.ico");
const origin = schema.collectorOrigin(process.env.HEADSET_COMPATIBILITY_ORIGIN);
writeFileSync("dist/compatibility.json", JSON.stringify({ origin, models: reportModels }));
for (const scene of thumbs) copyFileSync(`site/img/model-${scene}.webp`, `dist/thumbs/${scene}.webp`);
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
  define: { "import.meta.url": "document.baseURI", __BUILD_ID__: JSON.stringify(String(Date.now())), __BAKED__: JSON.stringify(baked), __THUMBS__: JSON.stringify(thumbs) },
};

if (watch) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
} else {
  await esbuild.build(options);
}
