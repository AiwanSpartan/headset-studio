import { h, icon } from "./dom.js";
import { store, subscribe } from "../store.js";
import { modelInfo } from "../models.js";
import { issueUrl } from "./report.js";
import { observeConnections, summary } from "../compatibility.js";

let stopWatching;
function apply(status) {
  if (!status.enabled) {
    stopWatching?.();
    stopWatching = null;
  } else if (!stopWatching) {
    stopWatching = observeConnections(store, subscribe, status.version, report => window.native.shareSummary(report));
  }
  for (const button of document.querySelectorAll(".compat-button")) {
    button.classList.toggle("sharing", status.enabled);
    button.title = status.enabled ? "Compatibility sharing is on" : "Review compatibility and sharing";
  }
}

export function initCompatibility() {
  window.native?.sharingStatus?.().then(apply).catch(() => {});
}

export function compatibilityButton() {
  return h("button.btn.ghost.sm.compat-button", {
    type: "button", title: stopWatching ? "Compatibility sharing is on" : "Review compatibility and sharing", onclick: openCompatibility,
    class: stopWatching ? "sharing" : "",
  }, icon("lock", 14), "Compatibility");
}

async function openCompatibility() {
  const body = h("div");
  const panel = h("dialog.compat-panel.glass", { "aria-labelledby": "compat-heading" },
    h("header.cd-head", {},
      h("div", {}, h("h2", { id: "compat-heading" }, "Headset compatibility"),
        h("p", {}, "Help improve connections and controls for your model.")),
      h("button.icon-btn", { type: "button", "aria-label": "Close", onclick: () => panel.close() }, icon("x", 16))),
    body);
  panel.addEventListener("keydown", e => e.stopPropagation());
  panel.addEventListener("close", () => panel.remove());
  document.body.appendChild(panel);
  panel.showModal();

  async function refresh(on) {
    try {
      const status = await (on === undefined ? window.native.sharingStatus() : window.native.changeSharing(on));
      apply(status);
      if (!panel.open) return;
      const { enabled, version, origin, last, error } = status;
      const result = h("p.compat-status", { role: "status" });
      const action = h("button.btn.ghost.sm", { type: "button", onclick: () => {
        action.disabled = true;
        refresh(error === "forget" ? false : !enabled);
      } }, error === "forget" ? "Retry" : enabled ? "Turn off" : "Turn on…");
      body.replaceChildren(
        h("section", {},
          h("div.compat-row", {},
            h("b", {}, origin ? "Automatic sharing is " + (enabled ? "on" : "off") : "Manual sharing only"),
            origin && action),
          origin ? h("p", {}, "If you opt in, the app sends summaries of current and future connections to ", h("strong", {}, origin),
            " once per model, connection type and result per launch. The server sees your IP during delivery and keeps only counts for up to three calendar months. Turn sharing off here anytime.")
            : h("p", {}, "You can copy a summary to share with the developer. This version never uploads summaries automatically."),
          error && h("p.compat-error", { role: "alert" }, error === "forget"
            ? "Sharing stopped for this session. Couldn’t remove the saved preference. Check folder permissions and try again."
            : "Couldn’t save your choice. Sharing is off."),
          last && h("p", {}, { sending: "Sending…", sent: "Last summary received.", failed: "Last summary couldn’t be sent. Nothing was queued." }[last])),
        h("p", {}, "Summaries show the catalogue match, app version, connection and result, firmware major version, protocol, EQ band count and which features the app could or couldn’t read. They exclude personal device names, addresses, serial numbers, audio, setting values and logs."),
        h("div.compat-row", {}, h("b", {}, "Summary preview"), h("button.home-link", { type: "button", onclick: () => refresh() }, "Refresh")));

      const report = summary(store, version);
      if (report) {
        const model = modelInfo(report.model);
        const text = JSON.stringify(report);
        const copy = async (github) => {
          try {
            await navigator.clipboard.writeText(text);
            result.textContent = github ? "Copied. Paste into the Report box on GitHub." : "Summary copied.";
            if (github) window.open(issueUrl(model), "_blank");
          } catch { result.textContent = "Select the preview and press Ctrl+C to copy."; }
        };
        body.append(h("pre", { tabindex: "0" }, text),
          h("p", {}, "GitHub issues are public and show your GitHub profile. Only post if you want to share this summary publicly."),
          h("div.btn-row", {},
            h("button.btn.ghost.sm", { type: "button", onclick: () => copy(false) }, icon("copy", 14), "Copy summary"),
            h("button.btn.ghost.sm", { type: "button", onclick: () => copy(true) }, "Copy and open GitHub")));
      } else {
        body.append(h("p", {}, store.conn.status === "connected" && store.conn.kind !== "demo"
          ? "Waiting for a headset reply. Refresh to check again."
          : "Connect a real headset to preview its summary. Demo sessions are excluded."));
      }
      body.append(result, h("button.home-link", { type: "button", onclick: () => window.open("https://github.com/AiwanSpartan/headset-studio/blob/main/PRIVACY.md", "_blank") }, "Privacy policy"));
      if (on !== undefined && origin) action.focus();
    } catch {
      body.replaceChildren(h("p", { role: "alert" }, "Couldn’t load the sharing controls. Close this window and try again."));
    }
  }
  await refresh();
}
