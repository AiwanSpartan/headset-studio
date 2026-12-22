// Run after npm run build:site, or against the checked-in site on a clean checkout.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { gunzipSync } from "node:zlib";
import { MODELS, canConnect, unsupportedModels } from "../src/renderer/models.js";
import { comparison, esc, previewHtml, settingsHtml } from "../src/site/comparison.js";
import { SHOWCASE } from "../src/site/showcase.js";
import { JOBS } from "../src/site/mesh-bake-entry.js";
import { unpack } from "../src/renderer/scene/mesh-pack.js";
import { cachedKeys, exportGeometry, importGeometry } from "../src/renderer/scene/geo-cache.js";

const page = readFileSync("site/index.html", "utf8");
const catalogue = JSON.parse(readFileSync("site/catalogue.json"));
const ids = Object.keys(MODELS).filter((id) => !id.includes("generic") && canConnect(id)).sort();
assert.deepEqual(catalogue.map((m) => m.id).sort(), ids);
assert.doesNotMatch(page, /≈|phone only|windows controls?/i);
const sections = page.split('<section class="device-group" id="').slice(1);
assert.deepEqual(sections.map((s) => s.split('"')[0]), ["adjustable", "limited"]);
// Models the app can't connect to have no card, only a line in the closing list.
const off = [...page.split('id="not-supported"')[1].split("</details>")[0].matchAll(/<span data-id="([^"]+)">/g)].map((m) => m[1]);
assert.deepEqual(off.sort(), unsupportedModels().map((m) => m.id).sort());
assert.doesNotMatch(page, /demo only/i);
const seen = [];
const grouped = [];
let scored = 0;
for (const section of sections) {
  const adjustable = section.startsWith("adjustable");
  const cards = [...section.matchAll(/<figure class="device" data-brand="([^"]+)" [^>]*data-ids="([^"]+)"[^>]*>.*?<\/figure>/g)];
  const prev = new Map();
  let count = 0;
  for (const [html, brand, members] of cards) {
    const models = members.split(" ").map((id) => MODELS[id]);
    const name = models.map((m) => m.name).join(" / ");
    const review = comparison(models[0]);
    const coverage = review.gap === null ? -1 : review.shared.length / review.phone.features.length;
    const before = prev.get(brand);
    if (before) {
      assert(before.coverage >= coverage, `Compatibility order for ${name}`);
      if (before.coverage === coverage && before.status === review.status) assert(before.total >= review.total, name);
    }
    prev.set(brand, { ...review, coverage });
    if (models.length > 1) grouped.push(members);
    assert(html.includes(settingsHtml(name, review)) && html.includes(previewHtml(review)), name);
    assert(!/undefined|NaN|Infinity/.test(html), name);
    assert.equal(Boolean(review.total), adjustable, name);
    assert.equal(html.includes("Headset Studio feature"), adjustable, name);
    for (const model of models) {
      const { id } = model;
      seen.push(id);
      count++;
      const r = comparison(model);
      assert.deepEqual(r, review, `Different comparisons on one card for ${id}`);
      assert.equal(model.scene, models[0].scene, id);
      assert(html.includes(`<span>${esc(model.name)}</span>`), id);
      assert(r.phone.links.length && r.phone.links.every((link) => new URL(link).protocol === "https:"), id);
      assert.deepEqual([...r.shared, ...r.missing].sort(), [...r.phone.features].sort(), id);
      assert.deepEqual([...r.shared, ...r.studio, ...r.other].sort(), Object.keys(r.desktop).sort(), id);
      assert.equal(!r.total, r.status === "Read-only", id);
      if (r.phone.features.length) {
        assert.equal(r.gap, Math.round(100 * r.missing.length / r.phone.features.length), id);
        assert(html.includes(`${r.gap}% features limited to phone app`), id);
        if (!r.total) assert.equal(r.gap, 100, id);
        scored++;
      } else {
        assert.equal(r.gap, null);
        assert(!html.includes("% features limited to phone app"));
      }
    }
  }
  assert(section.includes(`<small>${count}</small></h3>`));
  console.log(`${adjustable ? "Adjustable" : "Limited"}: ${count} models on ${cards.length} cards`);
}
assert.deepEqual(seen.sort(), ids);
assert(grouped.some((group) => group.includes("tune-785nc") && group.includes("tune-780nc")));
assert(!grouped.some((group) => group.includes("huawei-pro4") && group.includes("huawei-pro3")));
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
assert.equal(check("redmi-buds-6").status, "Not supported");
assert(!ids.includes("redmi-buds-6"));
console.log(`${ids.length} models, ${grouped.length} groups of matching models, ${scored} scored`);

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

// Download choices: installer links keep the fixed file name; the portable file is only linked once a
// release has it, and both names must match what electron-builder publishes.
const main = readFileSync("site/main.js", "utf8");
const { build } = JSON.parse(readFileSync("package.json"));
const installers = [...page.matchAll(/<a [^>]*js-download[^>]*href="([^"]+)"/g)];
assert.equal(page.split('href="https://apps.microsoft.com/detail/9NZ8M0B74FG2"').length - 1, 3, "Store links");
assert(installers.length >= 1 && installers.every(([, href]) => href.endsWith("/releases/latest/download/Headset-Studio-Setup.exe")));
for (const target of [build.nsis, build.portable]) assert(main.includes(target.artifactName.replace("${ext}", "exe")), target.artifactName);
assert.match(page, /<article class="choice choice-portable" hidden>/);
assert.doesNotMatch(page, /href="[^"]*Portable\.exe/);
for (const [, id] of page.matchAll(/href="#([^"]+)"/g)) assert(page.includes(`id="${id}"`), `Missing #${id}`);
console.log("Download choices checked");
