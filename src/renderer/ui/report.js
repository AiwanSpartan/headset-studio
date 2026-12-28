// "Report my device": gathers what the app learned about the connected headset (model match, what it
// reported) into a report people can review, edit and post as a GitHub issue. The headset's name, serial number and
// Bluetooth address are left out (report-privacy.js), and the report travels by clipboard, never inside a link.
import { h, icon } from "./dom.js";
import { tilt } from "./controls.js";
import { store } from "../store.js";
import { modelInfo, supportOfDevice } from "../models.js";
import { isFactoryName, publicLog, publicState, redact, secretsOf } from "../report-privacy.js";

const REPO = "https://github.com/AiwanSpartan/headset-studio";

const hexList = (a) => (Array.isArray(a) ? a.map((v) => (typeof v === "number" ? v.toString(16).padStart(2, "0") : String(v))).join(" ") : String(a));
const secrets = () => secretsOf({ conn: store.conn, state: store.state, model: modelInfo(store.model) });
const nameLine = (c, M) => (c.kind === "demo" ? "demo" : !c.name ? "not connected" : isFactoryName(c.name, M) ? "the model's name" : "not the model's name, left out");

/** The GitHub page to post on. Its link only ever holds the catalogue's model name: links are kept in browser history. */
export const issueUrl = (M) => `${REPO}/issues/new?template=device-report.yml&title=${encodeURIComponent(`Device report: ${M.generic ? `unlisted ${M.brand} model` : M.name}`)}`;

export async function buildReport() {
  const c = { ...store.conn };
  const M = modelInfo(store.model);
  const s = structuredClone(store.state);
  const known = [...store.known];
  const hidden = secrets();
  let app = {};
  try { app = (await window.native?.info?.()) || {}; } catch {}
  const lines = [
    "### Device",
    `- Matched as: ${M.name} (\`${M.id}\`, ${M.driverLabel} protocol, ${supportOfDevice(M.id, c).label})`,
    `- Headset name: ${nameLine(c, M)}`,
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
  lines.push(`- Settings it reported: ${known.length ? known.map((k) => (typeof k === "number" ? "0x" + k.toString(16) : k)).join(", ") : "none"}`);
  lines.push("", "<details><summary>State</summary>", "", "```json", JSON.stringify(publicState(s)).slice(0, 2400), "```", "</details>");
  lines.push("", `App ${app.version || "?"} · Electron ${app.electron || "?"} · ${navigator.userAgent.match(/Windows NT [\d.]+/)?.[0] || app.platform || ""}`);
  return redact(lines.join("\n"), hidden);
}

/** What the headset and the app said to each other: only added when the person ticks the box. */
export function buildLog() {
  const log = publicLog(store.logs.slice(-120), secrets());
  return ["<details><summary>Technical log (last " + log.length + " lines)</summary>", "", "```", ...log, "```", "</details>"].join("\n");
}

/** A dialog to review the report, copy it and open a GitHub issue to paste it in. */
export function openReportDialog(toast) {
  const M = modelInfo(store.model);
  const area = h("textarea.rp-text", { spellcheck: "false", "aria-label": "Report" });
  const model = h("input.rp-model", { type: "text", spellcheck: "false", placeholder: "Exact model, for example Sony WH-1000XM5", "aria-label": "Exact model", value: M.generic ? "" : M.name });
  const what = h("textarea.rp-what", { placeholder: "What works and what doesn't? (e.g. \"EQ works, noise cancelling switch does nothing\")", "aria-label": "What works and what doesn't", rows: 3 });
  const log = h("textarea.rp-text.rp-log.hidden", { spellcheck: "false", "aria-label": "Technical log" });
  const withLog = h("input", { type: "checkbox" });
  const sessionLog = buildLog();
  withLog.addEventListener("change", () => {
    if (withLog.checked && !log.value) log.value = sessionLog;
    log.classList.toggle("hidden", !withLog.checked);
  });
  const box = h("div.cd.rp.glass", {},
    h("header.cd-head", {},
      h("div", {}, h("h2", {}, "Report my device"),
        h("p", {}, "Help add or fix support for your headset. Your headset's name, serial number and Bluetooth address are left out. Nothing is sent until you post it on GitHub, where everyone can read it.")),
      h("button.icon-btn", { type: "button", title: "Close", onclick: () => close() }, icon("x", 16))),
    model,
    what,
    area,
    h("label.rp-check", {}, withLog, h("span", {}, h("b", {}, "Add the technical log"), " Helps when a setting doesn't work. Readable text is blanked, but look it over first.")),
    log,
    h("div.rp-actions", {},
      h("button.btn.ghost.sm", { type: "button", onclick: () => copy() }, icon("copy", 14), "Copy report"),
      h("button.btn.primary.sm", { type: "button", onclick: () => post() }, icon("send", 14), "Copy and open GitHub")),
  );
  const overlay = h("div.modal", { onclick: (e) => { if (e.target === overlay) close(); } }, box);
  tilt(box, 1);

  const body = () => redact([
    model.value.trim() && `### Headset\n${model.value.trim()}`,
    what.value.trim() && `### What works / what doesn't\n${what.value.trim()}`,
    area.value,
    withLog.checked && log.value,
  ].filter(Boolean).join("\n\n"));
  async function copy(done = "Report copied") {
    try { await navigator.clipboard.writeText(body()); toast(done, "info", 6000); return true; } catch { toast("Couldn't copy the report. Select the text and press Ctrl+C.", "err", 6000); return false; }
  }
  async function post() {
    if (await copy("Report copied. On GitHub, click the Report box and press Ctrl+V.")) window.open(issueUrl(M), "_blank");
  }
  function close() { overlay.classList.remove("in"); setTimeout(() => overlay.remove(), 250); }

  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add("in"));
  area.value = "Building report…";
  buildReport().then((t) => (area.value = t));
}
