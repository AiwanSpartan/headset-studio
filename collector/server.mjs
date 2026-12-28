// Deploy separately from the desktop app. The only network operation is a write.
// The operator reads aggregate counts locally, never through an admin HTTP route.
import { createServer } from "node:http";
import { DatabaseSync } from "node:sqlite";
import { pathToFileURL } from "node:url";
import { createInterface } from "node:readline";
import { readFileSync } from "node:fs";
import schema from "../app/compatibility.cjs";
import { reportModels } from "../src/renderer/compatibility.js";

const release = JSON.parse(readFileSync(new URL("../package.json", import.meta.url))).version;
const limit = 1024;
const month = date => date.toISOString().slice(0, 7);

export function counters(file, versions = [release], clock = () => new Date()) {
  const db = new DatabaseSync(file);
  db.exec("PRAGMA busy_timeout = 3000; PRAGMA secure_delete = ON");
  db.exec("CREATE TABLE IF NOT EXISTS totals (" +
    "month TEXT, version TEXT, model TEXT, link TEXT, recognition TEXT, metric TEXT, n INTEGER NOT NULL," +
    "PRIMARY KEY(month, version, model, link, recognition, metric)) WITHOUT ROWID");
  const add = db.prepare("INSERT INTO totals VALUES(?, ?, ?, ?, ?, ?, 1) ON CONFLICT DO UPDATE SET n = n + 1");
  const remove = db.prepare("DELETE FROM totals WHERE month < ?");
  function prune() {
    const now = clock();
    remove.run(month(new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 2, 1))));
  }
  prune();
  function record(report) {
    if (!versions.includes(report?.version) || !schema.validReport(report, reportModels, report.version)) return false;
    // Count each dimension separately. Never save a row containing a whole feature combination.
    const metrics = ["result." + report.outcome, ...report.features.map(f => "feature." + f), ...report.unread.map(f => "unread." + f)];
    for (const key of ["protocol", "eqBands", "firmwareMajor"]) {
      if (report[key] !== null) metrics.push(key + "." + report[key]);
    }
    const group = [month(clock()), report.version, report.model, report.link, report.match];
    db.exec("BEGIN IMMEDIATE");
    try {
      for (const metric of metrics) add.run(...group, metric);
      db.exec("COMMIT");
    } catch (e) {
      db.exec("ROLLBACK");
      throw e;
    }
    return true;
  }
  return {
    record, prune, close: () => db.close(),
    rows: () => db.prepare("SELECT * FROM totals ORDER BY model, version, month, link, recognition, metric").all(),
  };
}

export function receiver(stats) {
  let minute = 0, requests = 0;
  return createServer({ requestTimeout: 10000, headersTimeout: 8000, maxHeaderSize: 8192 }, async (req, res) => {
    function finish(code) {
      res.writeHead(code, { "cache-control": "no-store", connection: "close" });
      res.end();
    }
    if (req.method !== "POST" || req.url !== "/v1/compatibility") return finish(404);
    if (req.headers["content-type"] !== "application/json" || req.headers["content-encoding"]) return finish(415);
    const current = Math.floor(Date.now() / 60000);
    if (minute !== current) { minute = current; requests = 0; }
    if (++requests > 300) return finish(429);
    if (Number(req.headers["content-length"]) > limit) return finish(413);
    let report;
    try {
      let size = 0;
      const chunks = [];
      for await (const chunk of req) {
        size += chunk.length;
        if (size > limit) return finish(413);
        chunks.push(chunk);
      }
      report = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch { return finish(400); }
    try { finish(stats.record(report) ? 204 : 400); }
    catch { finish(503); }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const versions = process.env.COMPAT_VERSIONS?.split(",") || [release];
  const stats = counters(process.env.COMPAT_DB || "compatibility.sqlite", versions);
  if (process.argv[2] === "--summary") {
    console.log(JSON.stringify(stats.rows(), null, 2));
    stats.close();
  } else if (process.argv[2] === "--import") {
    // Accept one exact, reviewed JSON summary per line from manual GitHub issues.
    let accepted = 0, rejected = 0;
    for await (const line of createInterface({ input: process.stdin })) {
      if (!line.trim()) continue;
      try { if (Buffer.byteLength(line) <= limit && stats.record(JSON.parse(line))) { accepted++; continue; } }
      catch (e) { if (!(e instanceof SyntaxError)) throw e; }
      rejected++;
    }
    console.log({ accepted, rejected });
    stats.close();
  } else if (!process.argv[2]) {
    setInterval(stats.prune, 3600000).unref();
    receiver(stats).listen(Number(process.env.PORT || 8787), "127.0.0.1");
  } else {
    stats.close();
    throw new Error("Use --summary, --import or no arguments to start the receiver.");
  }
}
