import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdtempSync, rmSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { mock } from "node:test";
import { reportModels, summary, connectionFailure, observeConnections } from "../src/renderer/compatibility.js";
import schema from "../app/compatibility.cjs";
import sharing from "../app/sharing.cjs";
import { counters, receiver } from "../collector/server.mjs";

const version = JSON.parse(readFileSync("package.json")).version;
const real = () => ({
  model: "xm6", conn: { kind: "native", status: "connected", name: "WH-1000XM6", address: "112233445566" },
  state: { eqBands: [1, 2, 3], sidetone: 15 },
  session: {
    known: new Set(["deviceName", "serial", "battery", "protocol", "eqBands", "firmware", "touchPanel", "PRIVATE"]),
    state: { deviceName: "PRIVATE", serial: "PRIVATE", firmware: "2.3.74", protocol: "v2", battery: 83, touchPanel: false,
      eqBands: [1, 2, 3, 4, 5], noise: "anc", PRIVATE: true },
  },
});
const report = summary(real(), version);
assert.deepEqual(report, {
  schema: 1, version, model: "xm6", link: "bluetooth", match: "recognized", outcome: "reply",
  features: ["battery", "controls", "equalizer"], unread: [], firmwareMajor: 2, protocol: "v2", eqBands: 5,
});
const failedReads = real();
failedReads.session.known = new Set(["caps"]);
failedReads.session.state.caps = { anc: false, eq: false, PRIVATE: false };
assert.equal(summary(failedReads, version).outcome, "no-data");
assert.deepEqual(summary(failedReads, version).unread, ["equalizer", "noise"]);
failedReads.session.known.add("eqBands");
assert.deepEqual(summary(failedReads, version).unread, ["noise"]);
const renamed = real();
renamed.conn.name = "PRIVATE";
renamed.session.state.firmware = "PRIVATE-2.0.1";
assert.deepEqual(summary(renamed, version), { ...report, match: "selected", firmwareMajor: null });
assert.equal(summary({ ...real(), model: "sony-generic" }, version).match, "family");
assert.equal(summary({ ...real(), model: "tourone-m3" }, version).link, "ble");
assert.equal(summary({ ...real(), model: "arctisnova7", conn: { kind: "hid", status: "connected" } }, version).link, "usb");
assert.equal(summary({ ...real(), conn: { kind: "webserial", status: "connected" } }, version).link, "webserial");
for (const model of ["PRIVATE", "constructor", "toString", "__proto__"]) assert.equal(summary({ ...real(), model }, version), null);
for (const kind of ["demo", "unknown", null]) assert.equal(summary({ ...real(), conn: { kind, status: "connected" } }, version), null);
const failure = { ...real(), conn: { kind: "native", status: "idle", failure: connectionFailure("timed out PRIVATE 112233445566") } };
const timeout = summary(failure, version);
assert.deepEqual(timeout, { ...report, match: "selected", outcome: "timeout", features: [], firmwareMajor: null, protocol: null, eqBands: null });
for (const msg of ["No port selected", "NotFoundError", "UNSUPPORTED:x", "JBL-NEEDS-NATIVE", "cancelled"]) assert.equal(connectionFailure(msg), null);
const invalid = [null, [], {}, ...[
  { address: "PRIVATE" }, { schema: 2 }, { version: "999.1.0" }, { model: "__proto__" }, { model: "PRIVATE" },
  { match: "PRIVATE" }, { link: "usb" }, { outcome: "timeout" }, { protocol: "PRIVATE" }, { firmwareMajor: "2.3" },
  { firmwareMajor: 100 }, { eqBands: -1 }, { features: ["battery", "battery"] }, { features: ["serial"] },
  { features: ["toString"] }, { features: ["battery", "noise"], eqBands: 99 }, { unread: ["serial"] }, { unread: ["battery"] },
].map(patch => ({ ...report, ...patch }))];
for (const r of invalid) assert.equal(schema.validReport(r, reportModels, version), false);
for (const o of ["http://host", "https://a@host", "https://host/path", "https://host?x=1", "https://host:111"]) assert.throws(() => schema.collectorOrigin(o));
console.log("Compatibility: model and feature allow-lists, no names, settings, demo or raw errors");

mock.timers.enable({ apis: ["setTimeout"] });
try {
  const store = real(), submitted = [];
  let notify;
  const stop = observeConnections(store, fn => { notify = () => fn(store, ["conn"]); return () => { notify = null; }; },
    version, async r => submitted.push(r));
  notify();
  mock.timers.tick(20000);
  assert.deepEqual(submitted, [report]);
  Object.assign(store, real());
  store.conn.kind = "demo";
  notify();
  mock.timers.tick(20000);
  Object.assign(store, real());
  notify();
  Object.assign(store, { session: null, conn: { status: "idle" } });
  notify();
  mock.timers.tick(20000);
  assert.equal(submitted.length, 1, "demo and voluntary disconnect excluded");
  Object.assign(store, real());
  store.session.known.clear();
  notify();
  mock.timers.tick(20000);
  assert.equal(submitted.at(-1).outcome, "no-reply");
  Object.assign(store, real());
  notify();
  Object.assign(store, { session: null, conn: { status: "idle", dropped: true } });
  notify();
  assert.equal(submitted.at(-1).outcome, "dropped");
  Object.assign(store, failure);
  notify();
  assert.deepEqual(submitted.at(-1), timeout);
  Object.assign(store, real());
  notify();
  stop();
  mock.timers.tick(21000);
  assert.equal(notify, null);
  assert.equal(submitted.length, 4, "opting out cancels pending sample");
} finally { mock.timers.reset(); }

const dir = mkdtempSync(join(tmpdir(), "headset-test-"));
let date = new Date("2026-12-26T10:00:00Z");
const stats = counters(":memory:", [version], () => date);
const server = receiver(stats);
try {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const local = "http://127.0.0.1:" + server.address().port + "/v1/compatibility";
  const origin = "https://reports.example.org";
  const file = join(dir, "consent");
  let calls = 0;
  const options = { file, version, origin, models: reportModels, confirm: async () => true,
    post: async (url, opts) => {
      calls++;
      assert.equal(url, origin + "/v1/compatibility");
      assert.equal(opts.redirect, "error");
      assert.equal(opts.credentials, "omit");
      assert.deepEqual(JSON.parse(opts.body), report);
      return fetch(local, opts);
    },
  };
  const off = sharing.createSharing({ ...options, origin: null });
  assert.equal((await off.change(true)).enabled, false);
  const declined = sharing.createSharing({ ...options, confirm: async () => false });
  assert.equal((await declined.change(true)).enabled, false);
  const client = sharing.createSharing(options);
  assert.equal(await client.send(report), false);
  assert.equal((await client.change(true)).enabled, true);
  assert.equal(sharing.createSharing(options).status().enabled, true);
  assert.equal(sharing.createSharing({ ...options, origin: "https://other.example.org" }).status().enabled, false);
  for (const r of invalid) assert.equal(await client.send(r), false);
  assert.equal(calls, 0);
  assert.equal(await client.send(report), true);
  assert.equal(await client.send(report), false, "no duplicate after reconnect");
  assert.equal(calls, 1);
  assert.equal(client.status().last, "sent");
  assert.equal((await client.change(false)).enabled, false);
  assert.equal(await client.send(report), false);
  assert.equal(sharing.createSharing(options).status().enabled, false);
  writeFileSync(file, "bad");
  const stalled = sharing.createSharing({ ...options, post: (_, { signal }) => new Promise((_, reject) => {
    signal.addEventListener("abort", () => reject(new Error("aborted")));
  }) });
  assert.equal(stalled.status().enabled, false);
  await stalled.change(true);
  const sending = stalled.send(report);
  await stalled.change(false);
  assert.equal(await sending, false);
  assert.equal(stalled.status().last, null);
  const offline = sharing.createSharing({ ...options, post: async () => { throw new Error("offline"); } });
  await offline.change(true);
  assert.equal(await offline.send(report), false);
  assert.equal(offline.status().last, "failed");
  console.log("Compatibility: consent, revocation, deduplication, destination changes, offline and cancellation");

  const post = (body, type = "application/json") => fetch(local, { method: "POST", headers: { "content-type": type }, body });
  for (const r of invalid) assert.equal((await post(JSON.stringify(r))).status, 400);
  assert.equal((await post("x".repeat(1025))).status, 413);
  assert.equal((await post("broken")).status, 400);
  assert.equal((await post("{}", "text/plain")).status, 415);
  assert.equal((await fetch(local)).status, 404);
  assert.equal((await post(JSON.stringify(report))).status, 204);
  const rows = stats.rows();
  assert.equal(rows.length, 7);
  assert.ok(rows.every(row => row.n === 2));
  assert.deepEqual(Object.keys(rows[0]), ["month", "version", "model", "link", "recognition", "metric", "n"]);
  date = new Date("2027-03-01T00:00:00Z");
  stats.prune();
  assert.deepEqual(stats.rows(), []);
  console.log("Compatibility: loopback delivery, malformed payloads, aggregate-only storage and expiry");
} finally {
  server.close();
  stats.close();
  rmSync(dir, { recursive: true, force: true });
}
