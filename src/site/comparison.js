import { demoOnly, desktopSettings, labels } from "./desktop-settings.js";
import { phoneSettings } from "./phone-settings.js";

export function comparison(m) {
  const desktop = desktopSettings(m);
  const phone = phoneSettings(m.id);
  const total = Object.keys(desktop).length;
  const status = demoOnly(m) ? "Demo only" : !total ? "Read-only" : m.status === "verified" ? "Verified" : "Experimental";
  const shared = phone.features.filter((key) => key in desktop);
  const missing = phone.features.filter((key) => !(key in desktop));
  // Absence from a guide doesn't establish exclusivity. Only count the
  // app's own tools as confirmed extras, never an undocumented headset flag.
  const studio = Object.keys(desktop).filter((key) => key === "profiles");
  const other = Object.keys(desktop).filter((key) => !shared.includes(key) && !studio.includes(key));
  const gap = phone.features.length ? Math.round(100 * missing.length / phone.features.length) : null;
  return { desktop, phone, total, status, shared, missing, studio, other, gap };
}

export const esc = (t) => t.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const list = (title, items, cls = "") => !items.length ? "" :
  `<section class="${cls}${items.length > 12 ? " long-list" : ""}"><h4>${esc(title)}</h4><ul>${items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul></section>`;

const customEQ = {
  "huawei-pro3": "10-band EQ", "huawei-pro4": "10-band EQ", "oneplus-buds4": "6-band EQ", "realme-t200": "6-band EQ",
  px7s3: "5-band EQ", px8s2: "5-band EQ", pi8: "5-band EQ",
};

export function settingsHtml(m, review) {
  const { desktop, phone, total, status, shared, missing, studio, other, gap } = review;
  const count = phone.features.length;
  const pc = (key) => key === "eq" && m.id === "huawei-pro4" ? `${desktop[key]} on PC, 8 on phone` : desktop[key];
  const guides = phone.links.map((link, i) =>
    `<a href="${esc(link)}" target="_blank" rel="noopener" aria-label="${esc(m.name)} source ${i + 1}">Source${phone.links.length > 1 ? " " + (i + 1) : ""}</a>`).join(" · ");
  const controlCount = total ? `${total} Windows control${total === 1 ? "" : "s"}` : "No Windows controls";
  const headline = gap === null ? "No companion app · N/A" :
    `<span>${shared.length}/${count} shared</span><strong>${gap === 100 ? "" : "≈"}${gap}% phone only</strong>`;
  const meter = gap === null ? "" : `<span class="coverage-track" aria-hidden="true" style="--coverage:${100 - gap}%"></span>`;
  const note = status === "Demo only" ? "The demo simulates settings. It cannot change your headset." :
    status === "Read-only" ? "Headset Studio can read device information but cannot change settings." :
    status === "Experimental" ? "Experimental controls depend on firmware and still need hardware testing." :
    "Tested on hardware. Some controls depend on firmware and how the headset is worn.";
  const basis = gap === null ? "This model isn’t listed as compatible, so there’s no phone comparison." :
    `${phone.family ? "Family estimate" : "Estimate"} based on ${count} phone features. ${missing.length} ${missing.length === 1 ? "requires" : "require"} the phone.`;
  const extras = studio.length ? `Studio only · ${studio.length} of ${total} (${Math.round(100 * studio.length / total)}%)` : "";
  return `<details class="comparison"><summary><span class="control-count">${controlCount}</span>${meter}<span class="coverage-label">${headline}</span></summary>` +
    `<div class="comparison-body"><header><h3>${esc(m.name)}</h3><p>${esc(phone.name)} · ${basis}</p><p>${note}</p></header>` +
    list("On Windows and phone", shared.map(pc)) +
    list("Phone only", missing.map((k) => k === "custom" ? customEQ[m.id] || labels.custom : labels[k]), "phone-list") +
    list(extras, studio.map(pc)) +
    list(gap === null ? "On Windows" : "Windows controls outside the phone checklist", other.map(pc)) +
    `<footer>${total && !studio.length && gap !== null ? `<small>0 of ${total} Windows controls (0%) confirmed as Studio-only.</small>` : ""}${guides}</footer></div></details>`;
}
