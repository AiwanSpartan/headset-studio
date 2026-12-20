// Builds every earbud mesh once and saves it to assets/meshes/<scene>.bin, which ships with the app: users' PCs then
// only unpack them. Skipped when nothing that shapes the meshes has changed (the bundled code's hash is the key).
// Run by "npm run dist" and "npm run release"; `node scripts/bake-meshes.mjs` by hand. Without baked files the app
// still works: its workers build the meshes themselves.
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";
import { gzipSync } from "node:zlib";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "assets", "meshes");
const manifestFile = path.join(outDir, "manifest.json");

/** The mesh code as one bundle, and its hash. */
export async function meshBundle() {
  const esbuild = await import("esbuild");
  const { outputFiles } = await esbuild.build({
    entryPoints: [path.join(root, "src/site/mesh-bake-entry.js")], bundle: true, write: false, format: "esm", platform: "node",
    minify: true, legalComments: "none", logLevel: "error", absWorkingDir: root,
  });
  const code = outputFiles[0].text;
  return { code, hash: createHash("sha256").update(code).digest("hex").slice(0, 16) };
}
/** Scenes with an up-to-date baked mesh ([] when there are none, or the code has changed since). */
export async function bakedScenes() {
  if (!existsSync(manifestFile)) return [];
  const m = JSON.parse(readFileSync(manifestFile, "utf8"));
  return m.hash === (await meshBundle()).hash ? m.scenes : [];
}

if (!isMainThread) {
  const { JOBS, bake } = await import(workerData.url);
  parentPort.postMessage({ jobs: Object.keys(JOBS) });
  parentPort.on("message", (scene) => {
    const t = performance.now();
    try {
      const raw = bake(scene), bytes = gzipSync(raw, { level: 9 });
      writeFileSync(path.join(workerData.outDir, `${scene}.bin`), bytes);
      parentPort.postMessage({ scene, raw: raw.length, size: bytes.length, ms: Math.round(performance.now() - t) });
    } catch (e) { parentPort.postMessage({ scene, error: e.stack }); }
  });
} else if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { code, hash } = await meshBundle();
  const old = existsSync(manifestFile) ? JSON.parse(readFileSync(manifestFile, "utf8")) : null;
  if (old && old.hash === hash && old.scenes.every((s) => existsSync(path.join(outDir, `${s}.bin`)))) {
    console.log(`meshes: ${old.scenes.length} already baked, nothing changed`);
  } else {
    const started = performance.now();
    mkdirSync(outDir, { recursive: true });
    for (const f of readdirSync(outDir)) if (/\.bin$|^manifest\.json$/.test(f)) rmSync(path.join(outDir, f));
    const bundleFile = path.join(outDir, "bake.mjs");
    writeFileSync(bundleFile, code);
    const pool = process.env.CI ? availableParallelism() : Math.max(1, Math.floor(availableParallelism() / 2));
    const done = [];
    let queue = null;
    try {
      await Promise.all(Array.from({ length: pool }, () => new Promise((resolve, reject) => {
        const w = new Worker(fileURLToPath(import.meta.url), { workerData: { url: pathToFileURL(bundleFile).href, outDir } });
        const next = () => { const s = queue.shift(); if (s) w.postMessage(s); else w.terminate().then(resolve); };
        w.on("error", reject);
        w.on("message", (m) => {
          if (m.jobs) queue ||= [...m.jobs];
          else if (m.error) return reject(new Error(`${m.scene}: ${m.error}`));
          else { done.push(m); console.log(`  ${m.scene.padEnd(26)} ${String(m.ms).padStart(6)} ms  ${(m.raw / 1024).toFixed(0)} KB -> ${(m.size / 1024).toFixed(0)} KB`); }
          next();
        });
      })));
    } catch (e) { console.error("meshes: baking failed: " + e.message); process.exit(1); } finally { rmSync(bundleFile, { force: true }); }
    const scenes = done.map((d) => d.scene).sort();
    writeFileSync(manifestFile, JSON.stringify({ hash, scenes }));
    const total = scenes.reduce((n, s) => n + statSync(path.join(outDir, `${s}.bin`)).size, 0);
    console.log(`meshes: baked ${scenes.length} in ${((performance.now() - started) / 1000).toFixed(0)} s, ${(total / 1e6).toFixed(1)} MB`);
  }
}
