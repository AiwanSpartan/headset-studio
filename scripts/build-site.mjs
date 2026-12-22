// Builds the website's live 3D viewer (src/site/viewer.js -> site/viewer.js), the worker that makes its
// earbud meshes (site/mesh-worker.js), and copies the Draco decoder.
// The rest of site/ is plain HTML/CSS/JS. Light model copies come from scripts/blender/web_lite.py.
import * as esbuild from "esbuild";
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { gunzipSync } from "node:zlib";
import { unpack } from "../src/renderer/scene/mesh-pack.js";
import { MODELS, canConnect, unsupportedModels } from "../src/renderer/models.js";
import { comparison, compareSupport, esc, previewHtml, settingsHtml } from "../src/site/comparison.js";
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

// Only group models with the same artwork, options, status and phone evidence.
// Keep every model ID for the brand counts, name search and 3D viewer.
// Models the app can't connect to are only named in a short list below the cards.
const models = Object.values(MODELS).filter((m) => !/generic/.test(m.id) && canConnect(m.id));
const cards = [];
for (const { brand, ids } of SHOWCASE) {
  const drivers = new Set(ids.map((id) => MODELS[id]?.driver));
  const groups = new Map();
  for (const m of models.filter((m) => drivers.has(m.driver))) {
    const review = comparison(m);
    const key = JSON.stringify([m.brand, m.kind, m.scene, review]);
    if (!groups.has(key)) groups.set(key, { brand, review, members: [] });
    groups.get(key).members.push(m);
  }
  cards.push(...[...groups.values()].sort((a, b) => compareSupport(a.review, b.review)));
}
const reviewed = cards.flatMap((card) => card.members);
if (reviewed.length !== models.length || new Set(reviewed).size !== models.length) throw new Error("Every model needs one brand group");

// Rank before filtering so searches spanning multiple brands use the same order.
const ranked = [...cards].sort((a, b) => compareSupport(a.review, b.review));
ranked.forEach((card, i) => { card.rank = i; });
const cardHtml = ({ brand, review, members, rank }) => {
  const m = members[0];
  const picture = `img/model-${m.scene}.webp`;
  if (!existsSync("site/" + picture)) throw new Error(`Missing ${picture}`);
  const badge = { Verified: "ok", "Read-only": "readonly" }[review.status] || "";
  const kind = m.kind === "earbuds" ? "Earbuds" : m.scene === "jbl-tune-on" ? "On-ear" : "Over-ear";
  const name = members.map((item) => item.name).join(" / ");
  const title = members.map((item) => `<span>${esc(item.name)}</span>`).join(" / ");
  const ids = members.map((item) => item.id).join(" ");
  return `          <figure class="device" data-brand="${esc(brand)}" data-id="${m.id}" data-ids="${ids}" data-kind="${m.kind}" data-rank="${rank}">` +
    `<div class="plinth"><img src="${picture}" alt="" loading="lazy" decoding="async"></div>` +
    `<figcaption><b>${title}</b><span>${esc(m.brand)} · ${kind}</span><em class="${badge}">${review.status}</em>` +
    previewHtml(review) + settingsHtml(name, review) + "</figcaption></figure>";
};
const page = readFileSync("site/index.html", "utf8");
const nl = page.includes("\r\n") ? "\r\n" : "\n";
const section = (id, title, list) => {
  const count = list.reduce((sum, item) => sum + item.members.length, 0);
  return [
    `      <section class="device-group" id="${id}" aria-labelledby="${id}-heading">`,
    `        <h3 id="${id}-heading">${title} <small>${count}</small></h3>`,
    '        <div class="device-brands" role="tablist" aria-label="Brand" hidden></div>',
    '        <div class="devices">',
    ...list.map(cardHtml),
    "        </div>",
    "      </section>",
  ];
};
const sections = [
  ...section("adjustable", "Adjustable settings", cards.filter((card) => card.review.total)),
  ...section("limited", "Read-only", cards.filter((card) => !card.review.total)),
];
const off = Map.groupBy(unsupportedModels(), (m) => m.brand);
sections.push('      <details class="not-supported" id="not-supported">',
  `        <summary>Not supported yet <small>${unsupportedModels().length}</small></summary>`,
  "        <p>Headset Studio can’t connect to these. Use their own app.</p>",
  "        <ul>",
  ...[...off].map(([brand, list]) => `          <li><b>${esc(brand)}</b> ${list.map((m) => `<span data-id="${m.id}">${esc(m.name.replace(`${brand} `, ""))}</span>`).join(", ")}</li>`),
  "        </ul>", "      </details>");
// Give updated scripts and styles new cache keys on GitHub Pages.
const filled = page.replace(/(<!-- cards -->)[\s\S]*?([ \t]*<!-- \/cards -->)/, (_, a, b) => [a, ...sections, b].join(nl))
  .replace(/"(style\.css|main\.js|viewer\.js)(?:\?v=[a-f0-9]+)?"/g, (_, file) => {
    const content = readFileSync("site/" + file, "utf8").replace(/\r\n/g, "\n");
    const version = createHash("sha256").update(content).digest("hex").slice(0, 12);
    return `"${file}?v=${version}"`;
  });
if (filled !== page) writeFileSync("site/index.html", filled);
console.log(`site/index.html: ${models.length} models in ${cards.length} comparisons`);

// Retain the compact catalogue for tools consuming the public JSON.
const catalogue = models.map((m) => ({ id: m.id, n: m.name, b: m.brand, k: m.kind, s: m.scene, v: m.status === "verified", d: false }));
writeFileSync("site/catalogue.json", JSON.stringify(catalogue));
console.log(`site/catalogue.json: ${catalogue.length} models`);
