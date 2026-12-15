// Protocol self-test: framing round trips and a full session against the simulated headset.
import assert from "node:assert/strict";
import { encodeFrame, FrameParser, MT, hex } from "../src/protocol/framing.js";
import { Set, decode, gsSlotFor } from "../src/protocol/commands.js";
import { Session } from "../src/protocol/session.js";
import { createDemoTransport } from "../src/protocol/fake-device.js";
import * as SC from "../src/protocol/soundcore/commands.js";
import { encode as scEncode, Parser as ScParser, hex as scHex } from "../src/protocol/soundcore/framing.js";
import { SoundcoreSession } from "../src/protocol/soundcore/session.js";
import { createLibertyDemoTransport, SAMPLE_STATE } from "../src/protocol/soundcore/fake-device.js";
import { MODELS, DRIVERS, modelForName, matchScore } from "../src/renderer/models.js";
import { PROFILE_GROUPS, profileBands } from "../src/renderer/ui/eq-profiles.js";

let passed = 0;
const ok = (name) => { passed++; console.log("  ✓ " + name); };

// 1. Known-good frame from Gadgetbridge's init: 3e 0c 00 00 00 00 02 00 00 0e 3c
assert.equal(hex(encodeFrame(MT.CMD1, 0, [0x00, 0x00])), "3e 0c 00 00 00 00 02 00 00 0e 3c");
ok("init frame matches reference bytes");

// 2. Escaping: payload containing 3c/3d/3e must round trip.
{
  const payload = [0x3c, 0x3d, 0x3e, 0x00, 0xff];
  const f = encodeFrame(MT.CMD1, 1, payload);
  assert.ok(!Array.from(f.slice(1, -1)).some((b) => b === 0x3c || b === 0x3e), "no raw delimiters inside");
  const [d] = new FrameParser().push(f);
  assert.deepEqual(d.payload, payload);
  assert.equal(d.seq, 1);
  ok("escape / unescape round trip");
}

// 3. Parser handles frames split across chunks and glued together.
{
  const a = encodeFrame(MT.CMD1, 0, [0x23, 0x00, 0x50, 0x00]);
  const b = encodeFrame(MT.ACK, 1, []);
  const all = Uint8Array.from([...a, ...b]);
  const p = new FrameParser();
  const got = [...p.push(all.slice(0, 5)), ...p.push(all.slice(5, 14)), ...p.push(all.slice(14))];
  assert.equal(got.length, 2);
  assert.equal(got[1].type, MT.ACK);
  ok("chunked stream parsing");
}

// 4. Decoders.
assert.deepEqual(decode(MT.CMD1, [0x23, 0x00, 0x46, 0x01]).patch, { battery: 70, charging: true });
assert.equal(decode(MT.CMD1, [0x67, 0x15, 0x01, 0x01, 0x01, 0x00, 0x0d]).patch.noiseMode, "ambient");
assert.equal(decode(MT.CMD1, [0x69, 0x17, 0x01, 0x01, 0x00, 0x02, 0x00, 0x05]).patch.noiseMode, "anc");
assert.equal(decode(MT.CMD1, [0x05, 0x02, 0x03, 0x31, 0x2e, 0x30]).patch.firmware, "1.0");
assert.deepEqual(decode(MT.CMD1, [0x57, 0x00, 0xa0, 0x06, 10, 11, 12, 13, 14, 15]).patch.eqBands, [1, 2, 3, 4, 5]);
ok("decoders");

// 4b. Replies captured from a real WH-1000XM6 (firmware 3.1.5).
{
  const n = decode(MT.CMD1, [0x67, 0x19, 0x01, 0x00, 0x00, 0x00, 0x0a, 0x00, 0x00]).patch;
  assert.equal(n.noiseMode, "off"); assert.equal(n.ambientLevel, 10); assert.equal(n.noiseVariant, 0x19);
  // EQ capability: 10 bands, 13 steps (-6..+6), presets Off/Heavy/Clear/Hard/Soft/Gaming/Manual/Custom 1-2.
  const cap = decode(MT.CMD1, [0x51, 0x04, 0x0a, 0x0d, 0x09, 0x00, 0x00, 0x30, 0x00, 0x31, 0x00, 0x32, 0x00, 0x33, 0x00, 0x20, 0x00, 0xa0, 0x00, 0xa1, 0x00, 0xa2, 0x00]).patch;
  assert.equal(cap.eqStep, 13);
  assert.deepEqual(cap.eqPresetIds, [0x00, 0x30, 0x31, 0x32, 0x33, 0x20, 0xa0, 0xa1, 0xa2]);
  assert.deepEqual(decode(MT.CMD1, [0x21, 0x05, 0x02, 0x10, 0x11]).patch.autoOffOptions, [0x10, 0x11]);
  const tp = [..."TOUCH_PANEL_SETTING"].map((c) => c.charCodeAt(0));
  assert.deepEqual(decode(MT.CMD1, [0xd1, 0xd3, 0x00, 0x01, tp.length, ...tp, 0x00]).patch.gsMap, { 0xd3: "touchPanel" });
  assert.deepEqual(decode(MT.CMD1, [0xd7, 0xd3, 0x00, 0x01], { gsMap: { 0xd3: "touchPanel" } }).patch, { touchPanel: false });
  const e = decode(MT.CMD1, [0x57, 0x00, 0xa2, 0x0a, 0x0a, 0x0a, 0x05, 0x05, 0x06, 0x06, 0x06, 0x08, 0x08, 0x09], cap).patch;
  assert.equal(e.eqPreset, 0xa2); assert.equal(e.eqBass, null);
  assert.deepEqual(e.eqBands, [4, 4, -1, -1, 0, 0, 0, 2, 2, 3]);
  // The Gaming preset reaches the bottom of the scale (raw 0 = -6).
  assert.equal(decode(MT.CMD1, [0x59, 0x04, 0x20, 0x0a, 0x00, 0x04, 0x08, 0x09, 0x07, 0x05, 0x07, 0x09, 0x06, 0x04], cap).patch.eqBands[0], -6);
  assert.equal(decode(MT.CMD1, [0x05, 0x02, 0x05, 0x33, 0x2e, 0x31, 0x2e, 0x35]).patch.firmware, "3.1.5");
  assert.deepEqual(Set.noise({ mode: "ambient", level: 14, voice: true, variant: 0x19 }).payload, [0x68, 0x19, 0x01, 0x01, 0x01, 0x01, 0x0e, 0x00, 0x00]);
  assert.deepEqual(Set.eqBands(null, [4, 4, -1, -1, 0, 0, 0, 2, 2, 3], 0xa2, 13).payload, [0x58, 0x00, 0xa2, 0x0a, 10, 10, 5, 5, 6, 6, 6, 8, 8, 9]);
  assert.deepEqual(Set.eqBands(null, [9, -9, 0, 0, 0, 0, 0, 0, 0, 0], 0xa0, 13).payload.slice(4, 6), [12, 0]); // clamped to +-6
  ok("real XM6 replies decode, 0x19 noise + 10-band EQ builders");
}

// 5. Builders.
assert.deepEqual(Set.noise({ mode: "ambient", level: 20, voice: true }).payload, [0x68, 0x15, 0x01, 0x01, 0x01, 0x01, 0x14]);
assert.deepEqual(Set.eqBands(2, [0, 1, -1, 10, -10]).payload, [0x58, 0x00, 0xa0, 0x06, 12, 10, 11, 9, 20, 0]);
ok("builders");

// 6. Full session against the simulated headset.
{
  const t = createDemoTransport();
  const s = new Session(t);
  const logs = [];
  s.on("log", (l) => logs.push(l));
  await s.start();
  await new Promise((r) => setTimeout(r, 2500));
  assert.equal(s.state.protocol, "v2");
  assert.equal(s.state.firmware, "3.1.5");
  assert.equal(s.state.noiseVariant, 0x19);
  assert.equal(s.state.codec, "LDAC");
  assert.equal(s.state.battery, 84);
  assert.equal(s.state.eqBands.length, 10);
  assert.equal(s.state.eqStep, 13);
  assert.equal(s.state.eqPresetIds.length, 9);
  assert.deepEqual(s.state.autoOffOptions, [0x10, 0x11]);
  // The XM6's own slot names: D1 sidetone, D2 multipoint, D3 touch panel.
  assert.deepEqual(s.state.gsMap, { 0xd1: "captureVoice", 0xd2: "multipoint", 0xd3: "touchPanel" });
  assert.equal(gsSlotFor("touchPanel", s.state.gsMap), 0xd3);
  assert.equal(gsSlotFor("multipoint", s.state.gsMap), 0xd2);
  assert.ok(!logs.some((l) => l.kind === "warn" || l.kind === "err"), logs.filter((l) => l.kind !== "rx" && l.kind !== "tx").map((l) => l.text).join("\n"));

  s.send(Set.noise({ mode: "ambient", level: 7, voice: true, variant: 0x19 }));
  s.send(Set.eqPreset(0x30));
  s.send(Set.multipoint(false, gsSlotFor("multipoint", s.state.gsMap)));
  s.send(Set.touchPanel(false, gsSlotFor("touchPanel", s.state.gsMap)));
  s.send(Set.voiceGuideVolume(-2));
  await new Promise((r) => setTimeout(r, 1200));
  assert.equal(s.state.noiseMode, "ambient");
  assert.equal(s.state.ambientLevel, 7);
  assert.equal(s.state.focusVoice, true);
  assert.equal(s.state.eqPreset, 0x30);
  assert.deepEqual(s.state.eqBands, [4, 4, -1, -1, 0, 0, 0, 0, 0, 0]);
  s.send(Set.eqBands(null, [1, 2, 3, 4, 5, 6, -1, -2, -3, -6], 0xa0, s.state.eqStep));
  s.send(Set.autoOff("off"));
  await new Promise((r) => setTimeout(r, 600));
  assert.deepEqual(s.state.eqBands, [1, 2, 3, 4, 5, 6, -1, -2, -3, -6]);
  assert.equal(s.state.autoOff, "off");
  assert.equal(s.state.multipoint, false);
  assert.equal(s.state.touchPanel, false);
  assert.equal(s.state.captureVoice, true); // a different slot, untouched
  assert.equal(s.state.voiceGuideVolume, -2);
  t.close();
  ok(`simulated session (${logs.length} log lines, ${s.known.size} settings reported)`);
}

// 7. Soundcore framing: the well-known "request state" packet.
assert.equal(scHex(scEncode([0x01, 0x01], [])), "08 ee 00 00 00 01 01 0a 00 02");
{
  const p = new ScParser([0x08, 0xee, 0x00, 0x00, 0x00]);
  const a = scEncode([0x06, 0x81], [2, 80, 1, 0, 1, 1, 3]);
  const got = [...p.push(a.slice(0, 4)), ...p.push(Uint8Array.from([...a.slice(4), ...scEncode([0x01, 0x01], [])]))];
  assert.equal(got.length, 2); assert.deepEqual(got[0].body, [2, 80, 1, 0, 1, 1, 3]);
  ok("soundcore framing + chunked parsing");
}

// 8. Liberty 4 NC state packet (OpenSCQ30 known-good capture, hear ID on, case 2/5).
{
  const body = [...SAMPLE_STATE]; body[2] = 2; body[60] = 1; body[139] = 2;
  const st = SC.decodeState(body);
  assert.equal(st.batteryL, 2); assert.equal(st.batteryR, 4); assert.equal(st.caseBattery, 2);
  assert.equal(st.firmwareL, "05.88"); assert.equal(st.serial, "3947B662FDCCEEE8");
  assert.equal(st.ambient, "nc"); assert.equal(st.ncMode, 0); assert.equal(st.ncManual, 5);
  assert.equal(st.envDetection, true); assert.equal(st.transport, 3); assert.equal(st.transparency, 1);
  assert.equal(st.volumeLimit, true); assert.equal(st.volumeLimitDb, 80); assert.equal(st.volumeRefresh, 1);
  assert.deepEqual(st.buttons, [6, 5, 2, 3, 4, 4, 1, 0]); // L/R single, double, long, triple
  assert.equal(st.touchTone, true); assert.equal(st.gamingMode, false);
  assert.equal(st.autoOff, true); assert.equal(st.autoOffCode, 1);
  assert.equal(st.hearId.enabled, true); assert.equal(st.eqPreset, 0xfefe);
  // "Normal" sound mode from that state -> OpenSCQ30 expects 06 81 [2, 80, 1, 0, 1, 1, 3]
  assert.deepEqual(SC.Set.soundModes({ ...st, ambient: "normal" }).body, [2, 80, 1, 0, 1, 1, 3]);
  // Setting custom EQ [0..7] with hear ID turned off (OpenSCQ30 "it_turns_off_hear_id")
  const eq = SC.Set.eq(SC.EQ_CUSTOM, [0, 1, 2, 3, 4, 5, 6, 7], { ...st.hearId, enabled: false });
  assert.deepEqual(eq.cmd, [0x03, 0x87]);
  assert.deepEqual(eq.body, [254, 254, 0, 0, 120, 121, 122, 123, 124, 125, 126, 127, 120, 120, 120, 121, 122, 123, 124, 125,
    126, 127, 120, 120, 0, 0, 0, 112, 117, 140, 148, 150, 142, 134, 131, 60, 60, 112, 117, 140, 148, 150, 142, 134, 131, 60,
    60, 104, 100, 34, 64, 0, 112, 117, 140, 148, 150, 142, 134, 131, 60, 60, 112, 117, 140, 148, 150, 142, 134, 131, 60, 60,
    120, 120, 120, 120, 120, 120, 120, 121, 120, 0, 120, 120, 120, 120, 120, 120, 120, 121, 120, 0, 0]);
  assert.deepEqual(SC.Set.flag("gamingMode", true).cmd, [0x10, 0x85]);
  assert.deepEqual(SC.Set.button(6, 5, 0x21).body, [0, 5, 0x25]);
  ok("Liberty 4 NC state decode + OpenSCQ30 set-packet vectors");
}

// 9. Soundcore session against the simulated Liberty 4 NC.
{
  const t = createLibertyDemoTransport();
  const s = new SoundcoreSession(t);
  const logs = [];
  s.on("log", (l) => logs.push(l));
  s.start();
  await new Promise((r) => setTimeout(r, 600));
  assert.equal(s.state.ready, true);
  assert.equal(s.state.firmwareL, "05.88");
  s.send(SC.Set.soundModes({ ...s.state, ambient: "transparency" }));
  s.send(SC.Set.flag("touchLock", true));
  s.send(SC.Set.eq(3, SC.EQ_PRESETS[3].v, s.state.hearId));
  s.send(SC.Get.state());
  await new Promise((r) => setTimeout(r, 900));
  assert.equal(s.state.ambient, "transparency");
  assert.equal(s.state.touchLock, true);
  assert.equal(s.state.eqPreset, 3);
  assert.deepEqual(s.state.eqBands, SC.EQ_PRESETS[3].v);
  assert.ok(!logs.some((l) => l.kind === "warn" || l.kind === "err"), logs.map((l) => l.text).join("\n"));
  t.close();
  ok(`simulated Liberty session (${logs.length} log lines)`);
}

// Device catalogue: names map to the right model and driver.
{
  assert.equal(modelForName("WH-1000XM6"), "xm6");
  assert.equal(modelForName("soundcore Liberty 4 NC"), "liberty");
  assert.equal(modelForName("LE_WH-1000XM3"), "sony-generic");
  assert.equal(modelForName("WF-C700N"), "sony-generic-buds");
  assert.equal(modelForName("WH-1000XM5"), "xm5");
  assert.equal(modelForName("LE_WF-1000XM5"), "wfxm5");
  assert.equal(modelForName("LinkBuds S"), "linkbudss");
  assert.equal(modelForName("LinkBuds"), "sony-generic-buds");
  assert.equal(matchScore("WH-1000XM6"), 3);
  assert.equal(matchScore("LinkBuds S"), 3);
  assert.equal(matchScore("LinkBuds"), 2);
  assert.equal(matchScore("Xbox Wireless Controller"), 0);
  for (const m of Object.values(MODELS)) {
    assert.ok(DRIVERS[m.driver], `${m.id} has a driver`);
    assert.ok(["overear", "overear-xm4", "earbuds", "sony-wfxm5", "sony-wfxm4", "sony-linkbuds"].includes(m.scene), `${m.id} has a known scene`);
    assert.ok(["verified", "experimental"].includes(m.status), `${m.id} has a status`);
    assert.ok(Array.isArray(m.uuids) && m.uuids.length, `${m.id} inherits its driver's UUIDs`);
  }
  ok(`device catalogue (${Object.keys(MODELS).length} models, ${Object.keys(DRIVERS).length} drivers)`);
}

// "Sound for" EQ profiles resample onto each headset's bands within its range.
{
  const xm6Hz = [31, 63, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
  const scHz = SC.BAND_HZ;
  for (const g of PROFILE_GROUPS) for (const p of g.profiles) {
    const a = profileBands(p, xm6Hz, { range: 6, step: 1 });
    assert.deepEqual(a, p.db.map((v) => Math.max(-6, Math.min(6, Math.round(v))) + 0), `${p.id} on the XM6 grid`);
    const b = profileBands(p, scHz, { range: 6, step: 0.1 });
    assert.equal(b.length, 8);
    assert.ok(b.every((v) => Math.abs(v) <= 6 && Math.abs(v * 10 - Math.round(v * 10)) < 1e-6), `${p.id} on the soundcore grid`);
  }
  ok(`EQ profiles (${PROFILE_GROUPS.reduce((n, g) => n + g.profiles.length, 0)} profiles on both band layouts)`);
}

console.log(`\n${passed} checks passed`);
process.exit(0);
