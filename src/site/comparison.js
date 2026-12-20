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
  // Include model-specific detail in the comparison so different options never share a card.
  const sharedText = shared.map((key) => key === "eq" && m.id === "huawei-pro4" ? `${desktop[key]} on PC, 8 on phone` : desktop[key]);
  const missingText = missing.map((key) => key === "custom" ? customEQ[m.id] || labels.custom : labels[key]);
  return { desktop, phone, total, status, shared, missing, studio, other, gap, sharedText, missingText };
}

export const esc = (t) => t.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const list = (title, items, cls = "") => !items.length ? "" :
  `<section class="${cls}${items.length > 12 ? " long-list" : ""}"><h4>${esc(title)}</h4><ul>${items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul></section>`;

const customEQ = {
  "huawei-pro3": "10-band EQ", "huawei-pro4": "10-band EQ", "oneplus-buds4": "6-band EQ", "realme-t200": "6-band EQ",
  px7s3: "5-band EQ", px8s2: "5-band EQ", pi8: "5-band EQ",
};

// Use the original fractions for sorting. Keep unscored models after scored ones.
export function compareSupport(a, b) {
  const coverage = (r) => r.gap === null ? -1 : r.shared.length / r.phone.features.length;
  return coverage(b) - coverage(a) || (b.status === "Verified") - (a.status === "Verified") ||
    b.total - a.total || (b.status === "Read-only") - (a.status === "Read-only");
}

export function previewHtml({ desktop, total, status }) {
  if (!total) return `<p class="feature-preview">${status === "Demo only" ? "Explore simulated settings in the demo." : "View device information without changing settings."}</p>`;
  const choices = ["noise", desktop.custom ? "custom" : "eq", "conversation", "spatial", "gestures", "tone", "ambient", "side", "wear"];
  const keys = [...new Set([...choices, ...Object.keys(desktop)])].filter((key) => key in desktop).slice(0, 3);
  const short = {
    noise: "Noise control", custom: desktop.custom?.match(/^\d+-band EQ/)?.[0] || "Custom EQ",
    conversation: desktop.conversation?.startsWith("Speak-to-Chat") ? "Speak-to-Chat" : labels.conversation,
    gestures: /button/i.test(desktop.gestures) ? desktop.gestures : "Gesture assignments",
    side: desktop.side?.startsWith("VoiceAware") ? "VoiceAware" : labels.side,
    wear: "Wear detection",
  };
  return `<ul class="feature-preview" aria-label="Headset Studio features">${keys.map((key) => `<li>${esc(short[key] || labels[key])}</li>`).join("")}</ul>`;
}

export function settingsHtml(name, review) {
  const { desktop, phone, total, status, shared, missing, studio, other, gap, sharedText, missingText } = review;
  const count = phone.features.length;
  const guides = phone.links.map((link, i) =>
    `<a href="${esc(link)}" target="_blank" rel="noopener" aria-label="${esc(name)} source ${i + 1}">Source${phone.links.length > 1 ? " " + (i + 1) : ""}</a>`).join(" · ");
  const controlCount = total ? `${total} Headset Studio feature${total === 1 ? "" : "s"}` : "View support details";
  const headline = gap === null ? "No companion app · N/A" :
    `<span>${shared.length}/${count} shared</span><strong>${gap}% features limited to phone app</strong>`;
  const meter = gap === null ? "" : `<span class="coverage-track" aria-hidden="true" style="--coverage:${100 - gap}%"></span>`;
  const note = status === "Demo only" ? "The demo simulates settings. It cannot change your headset." :
    status === "Read-only" ? "Headset Studio can read device information but cannot change settings." :
    status === "Experimental" ? "Experimental controls depend on firmware and still need hardware testing." :
    "Tested on hardware. Some controls depend on firmware and how the headset is worn.";
  const basis = gap === null ? "This model isn’t listed as compatible, so there’s no phone comparison." :
    `${phone.family ? "Family estimate" : "Estimate"} based on ${count} phone features. ${missing.length} ${missing.length === 1 ? "requires" : "require"} the phone.`;
  const extras = studio.length ? `Studio only · ${studio.length} of ${total} (${Math.round(100 * studio.length / total)}%)` : "";
  return `<details class="comparison"><summary><span class="control-count">${controlCount}</span>${meter}<span class="coverage-label">${headline}</span></summary>` +
    `<div class="comparison-body"><header><h3>${esc(name)}</h3><p>${esc(phone.name)} · ${basis}</p><p>${note}</p></header>` +
    list("In Headset Studio and the phone app", sharedText) +
    list("Features limited to phone app", missingText, "phone-list") +
    list(extras, studio.map((key) => desktop[key])) +
    list(gap === null ? "In Headset Studio" : "Other Headset Studio features", other.map((key) => desktop[key])) +
    `<footer>${total && !studio.length && gap !== null ? `<small>0% of these features are confirmed as exclusive to Headset Studio.</small>` : ""}${guides}</footer></div></details>`;
}
