// USB gaming headsets: the bytes each model sends, written out from HeadsetControl (https://github.com/Sapd/HeadsetControl,
// lib/devices/*.hpp) independently of src/protocol/hid; the write allow-list; and that no other USB device is ever opened.
// Run as part of `npm test`. No hardware is touched.
import assert from "node:assert/strict";
import { HidSession } from "../src/protocol/hid/session.js";
import { HID_SPECS } from "../src/protocol/hid/specs.js";
import { createHidDemoTransport } from "../src/protocol/hid/fake-device.js";
import { openHid, detectHid, fit } from "../src/protocol/hid/transport.js";
import hidAllow from "../app/hid-allow.cjs";
import { MODELS, BRAND_GROUPS, brandGroup, searchModels, previewModels } from "../src/renderer/models.js";

const { ALLOW, hidAllowed, filtersFor } = hidAllow;
const hex = (s) => s.trim().split(/\s+/).map((x) => parseInt(x, 16));
const pad = (size, s) => { const b = hex(s); return [...b, ...new Array(size - b.length).fill(0)]; };
const out = (size, s) => ({ kind: "output", bytes: pad(size, s) });
const feat = (size, s) => ({ kind: "feature", bytes: pad(size, s) });

/** Run `steps` on a demo headset and return what was sent for each. */
async function record(model, steps, productId) {
  const t = createHidDemoTransport(model, { productId });
  const s = new HidSession(t, model, { debounce: 0 });
  const warnings = [];
  s.on("log", (l) => l.kind === "warn" && warnings.push(l.text));
  const sent = [];
  for (const [key, value] of steps) {
    const from = t.sent.length;
    if (key === "read") await s.refresh();
    else { s.set(key, value); await s.flush(); }
    sent.push(t.sent.slice(from));
  }
  s.close();
  assert.deepEqual(warnings, [], `${model}: no warnings`);
  return { sent, session: s, transport: t };
}

/* ------------------------------------------------------------------ one case per connectable model */

/** [model, [[step, value, expected writes]], product id] */
const save9 = (size) => out(size, "00 09");
const SS10_BASS = "00 33 17 19 18 15 12 12 13 13 13 13";
const hidpp = (s) => out(20, "11 ff " + s);
const lights733 = (on) => [hidpp(`04 3c 01 ${on} 00 b6 ff 0f a0 00 64`), hidpp(`04 3c 00 ${on} 00 b6 ff 0f a0 00 64`)];
// Sony frames: 02, 0c+n, 01 00 fc, 08+n, 96 c3 41, event, type, transaction, 00, payload, sum from byte 6.
const sony = (event, type, tid, payload = []) => {
  const b = [0x02, 12 + payload.length, 0x01, 0x00, 0xfc, 8 + payload.length, 0x96, 0xc3, 0x41, event, type, tid, 0x00, ...payload];
  b.push(b.slice(6).reduce((a, v) => a + v, 0) & 0xff);
  return { kind: "output", bytes: [...b, ...new Array(64 - b.length).fill(0)] };
};
const virt = (s) => out(64, "02 09 " + s);
const g733Case = [["read", null, [hidpp("08 0a")]], ["sidetone", 50, [hidpp("07 1a 32")]], ["lights", true, lights733("02")], ["lights", false, lights733("00")]];

const CASES = [
  ["arctisnova7", [
    ["read", null, [out(2, "00 b0")]],
    ["sidetone", 2, [out(64, "00 39 02")]],
    ["inactive", 30, [out(64, "00 a3 1e")]],
    ["micLed", 3, [out(64, "00 ae 03")]],
    ["eqPreset", 1, [out(64, SS10_BASS)]],
    ["eqBands", [-10, 0, 0, 0, 0, 0, 0, 0, 0, 10], [out(64, "00 33 0a 14 14 14 14 14 14 14 14 1e")]],
  ]],
  ["arctisnova5", [
    ["read", null, [out(2, "00 b0"), out(64, "00 20")]],
    ["sidetone", 7, [out(64, "00 39 07"), save9(64), out(64, "00 35 01")]],
    ["inactive", 15, [out(64, "00 a3 0f")]],
    ["micLed", 2, [out(64, "00 ae 04"), save9(64), out(64, "00 35 01")]],
    ["eqBands", [3, 0, 0, 0, 0, 0, 0, 0, 0, -1], [out(64, "00 33 20 00 04 1a 86 05 40 00 01 14 86 05 7d 00 01 14 86 05 fa 00 01 14 86 05 f4 01 01 14 86 05 e8 03 01 14 86 05 d0 07 01 14 86 05 a0 0f 01 14 86 05 40 1f 01 14 86 05 80 3e 05 12 86 05"), save9(64), out(64, "00 35 01")]],
  ]],
  ["arctisnova3", [
    ["read", null, []],
    ["sidetone", 2, [feat(64, "06 39 02"), feat(64, "06 09")]],
    ["micLed", 1, [feat(64, "06 ae 01"), feat(64, "06 09")]],
    ["eqPreset", 1, [feat(64, "06 33 1c 19 11 14 14 14"), feat(64, "06 09")]],
    ["eqBands", [1, 0, 0, 0, 0, -1], [feat(64, "06 33 16 14 14 14 14 12")]],
  ]],
  ["arctis7", [
    ["read", null, [out(2, "06 18"), out(2, "06 24")]],
    ["sidetone", 5, [out(31, "06 35 01 00 05"), out(31, "06 09")]],
    ["sidetone", 0, [out(31, "06 35"), out(31, "06 09")]],
    ["inactive", 90, [out(31, "06 51 5a"), out(31, "06 09")]],
    ["lights", true, [out(31, "06 55 01 02"), out(31, "06 09")]],
  ]],
  ["arctis7plus", [
    ["read", null, [out(2, "00 b0")]],
    ["sidetone", 3, [out(64, "00 39 03"), save9(64)]],
    ["inactive", 45, [out(64, "00 a3 2d"), save9(64)]],
    ["eqPreset", 1, [out(64, "00 33 1f 20 1a 15 15 16 16 16 16 23"), save9(64)]],
  ]],
  ["gprox2", [
    ["read", null, [out(64, "51 05 00 00 01 00 03"), out(64, "51 0a 00 02 11 00 05 00 00 01 01 04"), out(64, "51 08 00 02 11 00 03 00 05 01")]],
    ["sidetone", 40, [out(64, "51 0a 00 02 11 00 05 00 00 01 06 04"), out(64, "51 08 00 02 11 00 03 00 07 01"), out(64, "51 0b 00 02 11 00 06 00 07 11 01 ff 28")]],
    ["inactive", 30, [out(64, "51 0a 00 02 11 00 05 00 00 01 01 08"), out(64, "51 09 00 02 11 00 04 00 06 11 1e")]],
  ]],
  ["g733", g733Case],
  ["g935", g733Case],
  ["g535", [
    ["read", null, [hidpp("05 0d")]],
    ["sidetone", 50, [hidpp("04 1d 32")]],
    ["inactive", 10, [hidpp("05 2d 0a")]],
  ]],
  ["astroa50gen4", [
    ["read", null, [out(64, "02 54"), out(64, "02 7c"), out(64, "02 72"), out(64, "02 68 01 05"), out(64, "02 6c")]],
    ["sidetone", 30, [out(64, "02 62 02 05 1e")]],
    ["eqPreset", 1, [out(64, "02 67 01 02")]],
    ["eqBands", [1, 2, 0, -1, -7], [out(64, "02 6c"), out(64, "02 63 06 02 0d 0e 0c 0b 05")]],
  ]],
  ["astroa50gen5", [
    ["read", null, [out(64, "02 0c 03 00 06 0c"), out(64, "02 0c 03 00 0a 0c")]],
    ["sidetone", 4, [out(64, "02 0c 06 00 09 1c 01 ff 04")]],
    ["lights", false, [out(64, "02 0c 04 00 0f 1c")]],
    ["eqBands", [6, 0, 0, 0, 0, 0, 0, 0, 0, -6], [out(64, "02 0c 38 00 0d 2c 01 03 00 00 14 16 00 f0 00 32 16 00 78 00 7d 16 00 78 00 fa 16 00 78 01 f4 16 00 78 03 e8 16 00 78 09 c4 16 00 78 13 88 16 00 78 27 10 16 00 78 4e 20 16")]],
  ]],
  ["cloud2wireless", [
    ["read", null, [out(52, "06 ff bb 02"), out(52, "06 ff bb 03")]],
    ["inactive", 15, [out(52, "06 ff bb 22 0f")]],
  ]],
  ["cloud3swireless", [
    ["read", null, [out(64, "0c 02 03 01 00 02"), out(64, "0c 02 03 01 00 06"), out(64, "0c 02 03 01 00 48")]],
    ["sidetone", 1, [out(64, "0c 02 03 00 00 0d 01")]],
    ["inactive", 0, [out(64, "0c 02 03 00 00 4a 7a c0")]],
    ["inactive", 5, [out(64, "0c 02 03 00 00 4a 01 2c")]],
    ["eqBands", [12, 0.5, 0, 0, 0, 0, 0, 0, 0, -12], [out(64, "0c 02 03 00 00 5f 00 04 b0"), out(64, "0c 02 03 00 00 5f 01 00 32"), ...[2, 3, 4, 5, 6, 7, 8].map((b) => out(64, `0c 02 03 00 00 5f 0${b}`)), out(64, "0c 02 03 00 00 5f 09 fb 50 01")]],
  ]],
  ["corsairvoid", [
    ["read", null, [out(2, "c9 64")]],
    ["sidetone", 128, [feat(64, "ff 0b 00 ff 04 0e ff 05 01 04 00 ff")]],
    ["sidetone", 0, [feat(64, "ff 0b 00 ff 04 0e ff 05 01 04 00 c8")]],
    ["lights", true, [out(2, "c9 65"), out(20, "cb 01 05 ff")]],
    ["lights", false, [out(2, "c9 65"), out(20, "cb 01 05 30")]],
  ]],
  ["virtuoso", [
    ["read", null, [virt("02 0f"), virt("02 10")]],
    ["sidetone", 50, [virt("02 0f"), virt("01 03 00 02"), virt("01 46 00 01"), virt("01 47 00 f4 01"), virt("01 03 00 01")]],
    ["inactive", 10, [virt("02 0f"), virt("01 03 00 02"), virt("01 0d 00 01"), virt("01 0e 00 c0 27 09"), virt("01 03 00 01")]],
    ["lights", false, [virt("02 0f"), virt("01 03 00 02"), virt("01 02"), virt("01 03 00 01")]],
  ]],
  ["inzoneh5", [
    ["read", null, [sony(0x04, 1, 2), sony(0x22, 1, 3)]],
    ["sidetone", 25, [sony(0x23, 2, 4, [25, 0xff])]],
  ]],
  ["inzoneh9ii", [
    ["read", null, [sony(0x04, 1, 2), sony(0x22, 1, 3), sony(0x41, 1, 4)]],
    ["sidetone", 10, [sony(0x23, 2, 5, [10, 0xff])]],
    ["inactive", 30, [sony(0x81, 2, 6, [30, 30])]],
    ["voicePrompts", true, [sony(0x84, 2, 7, [1])]],
    ["noise", "ambient", [sony(0x41, 1, 8), sony(0x41, 2, 9, [2, 0, 10, 0])]],
  ]],
];

export async function testHid({ ok }) {
  const connectable = Object.keys(HID_SPECS).filter((id) => !HID_SPECS[id].demoOnly);
  assert.deepEqual(CASES.map((c) => c[0]).sort(), [...connectable].sort(), "every connectable model has a byte test");
  assert.deepEqual(Object.keys(ALLOW).sort(), [...connectable].sort(), "USB ids exist for exactly the connectable models");
  for (const [model, steps, productId] of CASES) {
    const { sent } = await record(model, steps, productId);
    steps.forEach(([key, value, expected], i) => {
      // Two-byte reads are checked by their start: the report is padded to the device's size by the transport.
      const got = sent[i].map((w, j) => (expected[j] && expected[j].bytes.length <= 2 ? { kind: w.kind, bytes: w.bytes.slice(0, 2) } : w));
      assert.deepEqual(got, expected, `${model} ${key} ${value ?? ""}`);
    });
  }
  ok(`USB headsets send HeadsetControl's bytes (${CASES.length} models)`);

  // What comes back is understood.
  for (const [model] of CASES) {
    const { session } = await record(model, [["read"]]);
    if (HID_SPECS[model].battery) assert.ok(session.state.battery >= 60 && session.state.battery <= 100, `${model} battery ${session.state.battery}`);
    if (HID_SPECS[model].chatmix) assert.equal(session.state.chatmix, 64, `${model} balanced ChatMix`);
  }
  // Variants with fewer features send nothing for them.
  const p = await record("arctisnova7", [["sidetone", 2], ["read"]], 0x220a);
  assert.deepEqual(p.sent[0], []);
  assert.ok(!p.session.known.has("chatmix"), "Nova 7P has no ChatMix");
  assert.deepEqual((await record("virtuoso", [["sidetone", 50]], 0x0a3e)).sent[0], []);
  ok("USB headset replies, and product-id variants");

  // Only the listed writes can leave, for every family.
  for (const [model] of CASES) {
    const t = createHidDemoTransport(model);
    const s = new HidSession(t, model);
    for (const bytes of ["00 00", "00 f0 01", "06 ff bb ff", "02 0c 03 00 77 0c", "0c 02 03 00 00 ff", "51 05 00 00 01 00 05", "ff 00 01"]) await s.sendRaw(hex(bytes));
    assert.deepEqual(t.sent, [], `${model}: unknown writes are blocked`);
    s.close();
  }
  ok("USB headset write allow-list");

  /* ---------------- no other USB device ---------------- */
  const dev = (vendorId, productId, usagePage, usage) => ({ vendorId, productId, collections: [{ usagePage, usage }] });
  const others = [
    dev(0x046d, 0xc547, 0x0001, 0x0002), // Logitech receiver: mouse
    dev(0x046d, 0xc547, 0xff00, 0x0001), // the same receiver's vendor collection
    dev(0x046d, 0xc33f, 0x0001, 0x0006), // Logitech keyboard
    dev(0x1532, 0x0084, 0x0001, 0x0002), // Razer mouse
    dev(0x1b1c, 0x1b2d, 0xffc2, 0x0004), // Corsair keyboard
    dev(0x046d, 0x0ab5, 0x000c, 0x0001), // a listed headset, but not its control collection
    dev(0x046d, 0xc547, 0xff43, 0x0202), // a listed usage, but another product
    dev(0x1038, 0x0ab5, 0xff43, 0x0202), // a listed product id, but another vendor
    { vendorId: 0x046d, productId: 0x0ab5 }, // no collections at all
    null,
  ];
  for (const d of others) assert.equal(hidAllowed(d), false, `refused: ${JSON.stringify(d)}`);
  for (const [id, e] of Object.entries(ALLOW)) for (const productId of e.productIds) assert.ok(hidAllowed(dev(e.vendorId, productId, e.usagePage, e.usage)), id);
  const filters = filtersFor(Object.values(ALLOW));
  assert.ok(filters.every((f) => f.vendorId && f.productId && f.usagePage && f.usage), "every picker filter is exact");

  // openHid never touches a device that isn't the chosen model's, even if the browser hands it over.
  const opened = [];
  const fake = (d) => ({ ...d, opened: false, open: async () => opened.push(d), close: async () => {}, addEventListener() {}, removeEventListener() {} });
  const mouse = fake(others[0]);
  const hidOf = (list) => ({ getDevices: async () => list, requestDevice: async () => list });
  await assert.rejects(openHid("g733", hidOf([mouse, fake(dev(0x1038, 0x2202, 0xffc0, 1))])), /dongle/);
  assert.deepEqual(opened, []);
  const writes = [];
  const g733 = { ...fake(dev(0x046d, 0x0ab5, 0xff43, 0x0202)), sendReport: async (id, data) => writes.push([id, ...data]) };
  g733.collections[0].outputReports = [{ reportId: 0x11, items: [{ reportSize: 8, reportCount: 19 }] }];
  const link = await openHid("g733", hidOf([mouse, g733]));
  await link.write(pad(20, "11 ff 08 0a"));
  assert.equal(writes[0].length, 20);
  assert.deepEqual(opened.map((d) => d.productId), [0x0ab5]);
  assert.equal(await detectHid(hidOf([mouse])), null);
  assert.equal(await detectHid(hidOf([mouse, g733])), "g733");
  assert.deepEqual([...fit([1, 2], 4)], [1, 2, 0, 0]);
  assert.deepEqual([...fit([1, 2, 0, 0], 2)], [1, 2]);
  await assert.rejects(openHid("maxwell", hidOf([mouse])), /demo/);
  ok("USB: every other HID device (mice, keyboards) is refused");

  /* ---------------- catalogue ---------------- */
  const hidModels = Object.values(MODELS).filter((m) => m.driver === "hid");
  assert.equal(hidModels.length, Object.keys(HID_SPECS).length);
  const found = searchModels("gaming", previewModels()).map((m) => m.id);
  for (const m of hidModels) {
    assert.equal(found.includes(m.id), !m.demoOnly, `${m.id} is found by "gaming" if the app can connect to it`);
    assert.ok(BRAND_GROUPS.includes(brandGroup(m.id)), m.id);
    assert.equal(m.status, "experimental");
    assert.equal(!!m.noise.length, m.id === "inzoneh9ii", `${m.id}: noise cancelling only where it can be controlled`);
  }
  ok(`USB headset catalogue (${hidModels.length} models)`);
}
