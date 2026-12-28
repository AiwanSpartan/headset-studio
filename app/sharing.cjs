const fs = require("node:fs");
const { SCHEMA, collectorOrigin, validReport } = require("./compatibility.cjs");

// Consent is scoped to the exact recipient and disclosure version. There is no queue
// on disk. A disconnected machine never catches up on old reports.
function createSharing({ origin, models, version, file, confirm, post = fetch }) {
  origin = collectorOrigin(origin);
  const consent = JSON.stringify({ origin, schema: SCHEMA });
  let enabled = false, confirming = false, last = null, revision = 0;
  const sent = new Set(), pending = new Set();
  function optedIn() {
    try { return !!origin && fs.readFileSync(file, "utf8") === consent; }
    catch { return false; }
  }
  enabled = optedIn();
  const status = () => ({ origin, version, enabled, last });
  async function change(on) {
    if (on === false) {
      revision++;
      enabled = false;
      last = null;
      for (const request of pending) request.abort();
      sent.clear();
      try { fs.unlinkSync(file); }
      catch (e) { if (e.code !== "ENOENT") return { ...status(), error: "forget" }; }
    } else if (on === true && origin && !enabled && !confirming) {
      confirming = true;
      const current = revision;
      try {
        if (await confirm(origin) && current === revision) {
          fs.writeFileSync(file, consent, { mode: 0o600 });
          enabled = true;
        }
      } catch { return { ...status(), error: "save" }; }
      finally { confirming = false; }
    }
    return status();
  }
  async function send(report) {
    if (!enabled || !optedIn() || !validReport(report, models, version)) return false;
    const key = [report.model, report.link, report.outcome].join("/");
    if (sent.has(key) || sent.size >= 24) return false;
    sent.add(key);
    const request = new AbortController(), current = revision;
    pending.add(request);
    const timer = setTimeout(() => request.abort(), 8000);
    last = "sending";
    try {
      const response = await post(origin + "/v1/compatibility", {
        method: "POST", redirect: "error", credentials: "omit", referrerPolicy: "no-referrer",
        headers: { "content-type": "application/json", "user-agent": "Headset-Studio" },
        signal: request.signal, body: JSON.stringify(report),
      });
      await response.body?.cancel();
      if (current === revision && !request.signal.aborted) last = response.status === 204 ? "sent" : "failed";
      return response.status === 204;
    } catch { return false; }
    finally {
      clearTimeout(timer);
      pending.delete(request);
      if (current === revision && last === "sending" && !pending.size) last = "failed";
    }
  }
  return { status, change, send };
}

module.exports = { createSharing };
