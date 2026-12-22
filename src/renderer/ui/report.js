// "Report my device": gathers what the app learned about the connected headset (model match, what it
// reported, recent protocol traffic) into a report people can review, edit and post as a GitHub issue.
// Bluetooth addresses are removed; nothing is sent anywhere unless the person posts it themselves.
import { h, icon } from "./dom.js";
import { tilt } from "./controls.js";
import { store } from "../store.js";
import { modelInfo } from "../models.js";

const REPO = "https://github.com/AiwanSpartan/headset-studio";
const MAX_URL = 7000; // browsers and GitHub start refusing much longer issue URLs

const scrub = (text) => String(text)
  .replace(/\b([0-9a-f]{2}[:-]){5}[0-9a-f]{2}\b/gi, "xx:xx:xx:xx:xx:xx")
  .replace(/\b[0-9a-f]{12}\b/gi, "xxxxxxxxxxxx");
const hexList = (a) => (Array.isArray(a) ? a.map((v) => (typeof v === "number" ? v.toString(16).padStart(2, "0") : String(v))).join(" ") : String(a));

function stateSummary(s) {
  const out = {};
  for (const [k, v] of Object.entries(s)) {
    if (v == null || typeof v === "function") continue;
    if (Array.isArray(v)) out[k] = v.length > 24 ? `[${v.length} values]` : v;
    else if (typeof v === "object") out[k] = v;
    else out[k] = v;
  }
  return JSON.stringify(out, null, 1).replace(/\n\s*/g, " ").slice(0, 2400);
}

export async function buildReport() {
  const c = store.conn;
  const M = modelInfo(store.model);
  const s = store.state;
  let app = {};
  try { app = (await window.native?.info?.()) || {}; } catch {}
  const lines = [
    "### Device",
    `- ${M.driver === "hid" ? "USB headset" : "Bluetooth name"}: ${c.name || "(not connected)"}`,
    `- Matched as: ${M.name} (\`${M.id}\`, ${M.driverLabel} protocol, ${M.status})`,
    `- Connection: ${c.status}${c.kind ? " via " + c.kind : ""}${c.service ? ", service " + c.service : ""}`,
    `- Firmware: ${s.firmware || "unknown"}`,
    "",
    "### What it reported",
  ];
  if (M.driver === "sony") {
    lines.push(
      `- EQ: ${s.eqBands ? s.eqBands.length : "?"} bands, ${s.eqStep ?? "?"} steps, presets ${s.eqPresetIds ? hexList(s.eqPresetIds) : "not reported"}`,
      `- Auto power off options: ${s.autoOffOptions ? hexList(s.autoOffOptions) : "not reported"}`,
      `- General settings: ${s.gsMap ? Object.entries(s.gsMap).map(([k, v]) => `${(+k).toString(16)}=${v}`).join(", ") : "not reported"}`,
      `- Noise control type: ${s.noiseVariant != null ? "0x" + s.noiseVariant.toString(16) : "unknown"}, codec ${s.codec || "?"}`,
    );
  }
  lines.push(`- Settings it reported: ${store.known && store.known.size ? [...store.known].map((k) => (typeof k === "number" ? "0x" + k.toString(16) : k)).join(", ") : "none"}`);
  lines.push("", "<details><summary>State</summary>", "", "```json", stateSummary(s), "```", "</details>");
  const log = store.logs.slice(-120).map((l) => `${l.time.toISOString().slice(11, 23)} ${l.kind.padEnd(4)} ${l.text}`);
  lines.push("", "<details><summary>Protocol log (last " + log.length + " lines)</summary>", "", "```", ...log, "```", "</details>");
  lines.push("", `App ${app.version || "?"} · Electron ${app.electron || "?"} · ${navigator.userAgent.match(/Windows NT [\d.]+/)?.[0] || app.platform || ""}`);
  return scrub(lines.join("\n"));
}

/** A dialog to review the report, then copy it and open a pre-filled GitHub issue. */
export function openReportDialog(toast) {
  const area = h("textarea.rp-text", { spellcheck: "false" });
  const what = h("textarea.rp-what", { placeholder: "What works and what doesn't? (e.g. \"EQ works, noise cancelling switch does nothing\")", rows: 3 });
  const box = h("div.cd.rp.glass", {},
    h("header.cd-head", {},
      h("div", {}, h("h2", {}, "Report my device"),
        h("p", {}, "Help add or fix support for your headset. Review the report below: it will be public on GitHub. Bluetooth addresses are already removed; if your headset's name includes your own name, edit it out.")),
      h("button.icon-btn", { type: "button", title: "Close", onclick: () => close() }, icon("x", 16))),
    what,
    area,
    h("div.rp-actions", {},
      h("button.btn.ghost.sm", { type: "button", onclick: () => copy() }, icon("copy", 14), "Copy report"),
      h("button.btn.primary.sm", { type: "button", onclick: () => post() }, icon("send", 14), "Open GitHub issue")),
  );
  const overlay = h("div.modal", { onclick: (e) => { if (e.target === overlay) close(); } }, box);
  tilt(box, 1);

  const body = () => (what.value.trim() ? `### What works / what doesn't\n${what.value.trim()}\n\n` : "") + area.value;
  async function copy(quiet = false) {
    try { await navigator.clipboard.writeText(body()); if (!quiet) toast("Report copied"); return true; } catch { if (!quiet) toast("Couldn't copy the report", "err"); return false; }
  }
  async function post() {
    const copied = await copy(true);
    const M = modelInfo(store.model);
    const title = `Device report: ${store.conn.name || M.name}`;
    let url = `${REPO}/issues/new?template=device-report.yml&title=${encodeURIComponent(title)}&report=${encodeURIComponent(body())}`;
    if (url.length > MAX_URL) {
      url = `${REPO}/issues/new?template=device-report.yml&title=${encodeURIComponent(title)}&report=${encodeURIComponent("(The report was too long for the link: paste it here from your clipboard.)")}`;
      toast(copied ? "Report copied. Paste it into the issue." : "Copy the report and paste it into the issue.", "info", 5000);
    }
    window.open(url, "_blank");
  }
  function close() { overlay.classList.remove("in"); setTimeout(() => overlay.remove(), 250); }

  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add("in"));
  area.value = "Building report…";
  buildReport().then((t) => (area.value = t));
}
