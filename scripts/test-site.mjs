// Run after npm run build:site, or against the checked-in site on a clean checkout.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { gunzipSync } from "node:zlib";
import { MODELS } from "../src/renderer/models.js";
import { comparison, settingsHtml } from "../src/site/comparison.js";
import { SHOWCASE } from "../src/site/showcase.js";
import { JOBS } from "../src/site/mesh-bake-entry.js";
import { unpack } from "../src/renderer/scene/mesh-pack.js";
import { cachedKeys, exportGeometry, importGeometry } from "../src/renderer/scene/geo-cache.js";

const page = readFileSync("site/index.html", "utf8");
const catalogue = JSON.parse(readFileSync("site/catalogue.json"));
const cards = [...page.matchAll(/<figure class="device" [^>]*data-id="([^"]+)"[^>]*>.*?<\/figure>/g)];
const ids = Object.keys(MODELS).filter((id) => !id.includes("generic")).sort();
assert.deepEqual(cards.map(([, id]) => id).sort(), ids);
assert.deepEqual(catalogue.map((m) => m.id).sort(), ids);
let scored = 0;
for (const [html, id] of cards) {
  const model = MODELS[id];
  const r = comparison(model);
  assert(html.includes(settingsHtml(model, r)), `Rebuild the site for ${id}`);
  assert(!/undefined|NaN|Infinity/.test(html), id);
  assert(r.phone.links.length && r.phone.links.every((link) => new URL(link).protocol === "https:"), id);
  assert.deepEqual([...r.shared, ...r.missing].sort(), [...r.phone.features].sort(), id);
  assert.deepEqual([...r.shared, ...r.studio, ...r.other].sort(), Object.keys(r.desktop).sort(), id);
  assert.equal(!r.total, ["Demo only", "Read-only"].includes(r.status), id);
  if (r.phone.features.length) {
    assert.equal(r.gap, Math.round(100 * r.missing.length / r.phone.features.length), id);
    if (!r.total) assert.equal(r.gap, 100, id);
    scored++;
  } else {
    assert.equal(r.gap, null);
    assert(!html.includes("% phone only"));
  }
}
const check = (id) => comparison(MODELS[id]);
assert.match(check("xm6").desktop.custom, /10-band/);
assert(check("xm6").studio.includes("profiles"));
assert(check("wfxm4").missing.includes("custom"));
assert(!check("wfxm4").studio.length);
assert(check("liberty").missing.includes("hearid"));
assert(check("liberty").missing.includes("dual"));
assert.equal(check("tune-760nc").gap, null);
assert(check("tune-770nc").missing.includes("custom"));
assert.equal(check("px7s2").status, "Read-only");
assert.equal(check("px7s3").total, 2);
assert.equal(check("redmi-buds-6").status, "Demo only");
console.log(`${cards.length} device comparisons, ${scored} scored`);

// Build against the shipped geometry. Any missed cache key would force a
// procedural rebuild on the UI thread after the download.
const viewer = readFileSync("site/viewer.js", "utf8");
const scenes = new Set(SHOWCASE.flatMap(({ ids }) => ids.map((id) => MODELS[id].scene)));
let files = 0;
for (const scene of scenes) {
  if (!JOBS[scene]) continue;
  let keys = [];
  if (viewer.includes(`meshes/${scene}.bin`)) {
    const bytes = readFileSync(`site/meshes/${scene}.bin`);
    const hash = createHash("sha256").update(bytes).digest("hex").slice(0, 12);
    assert(viewer.includes(`meshes/${scene}.bin?v=${hash}`), scene);
    const data = unpack(gunzipSync(bytes));
    keys = Object.keys(data);
    assert(keys.length, scene);
    importGeometry(data);
    files++;
  }
  JOBS[scene]();
  assert.deepEqual(cachedKeys().sort(), keys.sort(), scene);
  exportGeometry(cachedKeys());
}
console.log(`${files} compressed meshes validated across ${scenes.size} viewer scenes`);
