// Protocol self-test: framing round trips and a full session against the simulated headset.
import "./virtual-clock.mjs"; // first: the sessions and simulators below run on a simulated clock
import { testNewBrands } from "./test-new-brands.mjs";
import { testHid } from "./test-hid.mjs";
import assert from "node:assert/strict";
import { isWindows, sonyLdacNote, soundcoreLdacNote } from "../src/renderer/ldac.js";
import { LINKS, NO_FORMAT, TWO_DEVICES, checkStep, choices, formatLine, hasLdac, headphoneStep, spotTransmitter } from "../src/renderer/ldac-guide.js";
import { encodeFrame, FrameParser, MT, hex } from "../src/protocol/framing.js";
import { Set, decode, gsSlotFor } from "../src/protocol/commands.js";
import { Session } from "../src/protocol/session.js";
import { createDemoTransport } from "../src/protocol/fake-device.js";
import * as SC from "../src/protocol/soundcore/commands.js";
import { encode as scEncode, Parser as ScParser, hex as scHex } from "../src/protocol/soundcore/framing.js";
import { SoundcoreSession } from "../src/protocol/soundcore/session.js";
import { createLibertyDemoTransport, SAMPLE_STATE, SAMPLE_A3953, SAMPLE_A3028, SAMPLE_A3027 } from "../src/protocol/soundcore/fake-device.js";
import { SC_SPECS, scSpecOf, scHas } from "../src/protocol/soundcore/models.js";
import { decodeA3953, decodeA3028, modes6Body, modes4Body, eqBody8, eqBodyA3953, setters as scSetters, A3953_OFF, A3028_OFF } from "../src/protocol/soundcore/layouts.js";
import * as SM from "../src/protocol/samsung/commands.js";
import * as SMF from "../src/protocol/samsung/framing.js";
import * as SMD from "../src/protocol/samsung/fake-device.js";
import { createSamsungDemoTransport } from "../src/protocol/samsung/fake-device.js";
import { SamsungSession, DEFAULT_STATE as SM_DEFAULT } from "../src/protocol/samsung/session.js";
import * as JB from "../src/protocol/jbl/commands.js";
import * as JBF from "../src/protocol/jbl/framing.js";
import { JblSession, guard as jblGuard, DEFAULT_STATE as JB_DEFAULT } from "../src/protocol/jbl/session.js";
import { createJblDemoTransport } from "../src/protocol/jbl/fake-device.js";
import * as BW from "../src/protocol/bw/commands.js";
import * as BWF from "../src/protocol/bw/framing.js";
import { createBwDemoTransport } from "../src/protocol/bw/fake-device.js";
import { BwSession } from "../src/protocol/bw/session.js";
import * as HW from "../src/protocol/huawei/commands.js";
import * as HWF from "../src/protocol/huawei/framing.js";
import { createHuaweiDemoTransport } from "../src/protocol/huawei/fake-device.js";
import { HuaweiSession } from "../src/protocol/huawei/session.js";
import * as NT from "../src/protocol/nothing/commands.js";
import * as NTF from "../src/protocol/nothing/framing.js";
import { createNothingDemoTransport } from "../src/protocol/nothing/fake-device.js";
import { NothingSession } from "../src/protocol/nothing/session.js";
import * as GF from "../src/protocol/google/framing.js";
import * as GC from "../src/protocol/google/commands.js";
import { GoogleSession } from "../src/protocol/google/session.js";
import { createGoogleDemoTransport } from "../src/protocol/google/fake-device.js";
import * as BF from "../src/protocol/bose/framing.js";
import * as BO from "../src/protocol/bose/commands.js";
import { BoseSession } from "../src/protocol/bose/session.js";
import { createBoseDemoTransport } from "../src/protocol/bose/fake-device.js";
import * as XM from "../src/protocol/xiaomi/commands.js";
import * as XMF from "../src/protocol/xiaomi/framing.js";
import { XiaomiSession } from "../src/protocol/xiaomi/session.js";
import { createXiaomiDemoTransport } from "../src/protocol/xiaomi/fake-device.js";
import * as OP from "../src/protocol/opo/commands.js";
import * as OPF from "../src/protocol/opo/framing.js";
import { OpoSession } from "../src/protocol/opo/session.js";
import { createOpoDemoTransport } from "../src/protocol/opo/fake-device.js";
import { SONY_SPECS, sonySpecOf, sonyHas } from "../src/protocol/sony-models.js";
import * as V1 from "../src/protocol/commands-v1.js";
import { Get as SonyGet, BUTTON_MODES } from "../src/protocol/commands.js";
import { BRAND_GROUPS, brandGroup, searchModels, previewModels, MODELS, DRIVERS, modelForName, matchScore, fallbackSceneFor, fallbackScene, batteryOf, noiseOf } from "../src/renderer/models.js";
import { PROFILE_GROUPS, profileBands } from "../src/renderer/ui/eq-profiles.js";

let passed = 0;
const smHex = (b) => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join(" ");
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
  assert.equal(s.state.codec, "AAC", "the demo does not pretend the PC sends LDAC");
  assert.equal(decode(MT.CMD1, [0x13, 0x02, 0x10]).patch.codec, "LDAC");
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
  assert.equal(st.firmwareL, "05.88"); assert.equal(st.serial, "3947000000000000");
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

// ---------------------------------------------------------------- Samsung Galaxy Buds
// Real extended-status captures from GalaxyBudsClient's test data (GPL-3.0), as full packets.
const SM_VECTORS = {
  galaxybuds: "fe0112610300465f0100000000020107002201a575ee",
  galaxybudsplus: "fd1b10610d00575401001165000000030022010401040100000003001e55dd",
  galaxybudslive: "fd1c106109010f610100116400000022010017011701000003001000000281dd",
  galaxybudspro: "fd290c610a02595e010113640001002200002a012a0101000355000201000002001000010000220200009d24dd",
  galaxybuds2: "fd2810610a0364640101113300033f2201003c013c0102000366000100100000000011020101000000bea3dd",
  galaxybuds2pro: "fd3100610d046464010033580001bf220001460146010000033500030010010101013203010101000cae0100030001000101b637dd",
  galaxybudsfe: "fd31106102063a590100110000008f3300004a014a01030004650001001000000101110300000000e80300009d0e1d005000c2cfdd",
};
const fromHex = (t) => Uint8Array.from(t.match(/../g).map((x) => parseInt(x, 16)));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// 10. Samsung framing and CRC: the captures parse, and re-encoding them gives the same bytes.
{
  // The fe/ee legacy vector and the fd/dd ones all carry a CRC-16/XMODEM over id + payload, low byte first.
  assert.equal(SMF.crc16([0x61, 0x0d]).toString(16).length <= 4, true);
  for (const [id, text] of Object.entries(SM_VECTORS)) {
    const spec = SM.specOf(id);
    const [m] = new SMF.Parser({ legacy: spec.legacy }).push(fromHex(text));
    assert.ok(!m.error, `${id}: ${m.error}`);
    assert.equal(m.id, SM.MSG.EXTENDED_STATUS_UPDATED, id);
    // The Buds Pro sets two unused header bits (0x0c00) that GalaxyBudsClient ignores; compare without them.
    const want = fromHex(text);
    if (!spec.legacy) want[2] &= 0x33;
    assert.equal(smHex(SMF.encode(m.id, m.payload, { legacy: spec.legacy, response: m.response })), smHex(want), `${id} re-encodes to the capture`);
  }
  // Buds+ capture: payload ends 1e 55 = CRC 0x551e
  assert.equal(SMF.crc16(Array.from(new SMF.Parser().push(fromHex(SM_VECTORS.galaxybudsplus))[0].raw.slice(3, -3))), 0x551e);
  // Chunked and glued delivery, bad CRC and noise between frames.
  const a = fromHex(SM_VECTORS.galaxybudsplus), b2 = fromHex(SM_VECTORS.galaxybudslive);
  const glued = Uint8Array.from([...a, 0x00, ...b2]);
  const p = new SMF.Parser();
  const got = [...p.push(glued.slice(0, 7)), ...p.push(glued.slice(7, 30)), ...p.push(glued.slice(30))].filter((m) => !m.error);
  assert.equal(got.length, 2);
  const bad = Uint8Array.from(a); bad[10] ^= 0xff;
  assert.ok(new SMF.Parser().push(bad).some((m) => m.error), "a corrupted frame is rejected");
  ok(`Samsung framing + CRC (${Object.keys(SM_VECTORS).length} real captures re-encode byte for byte)`);
}

// 11. Samsung status decoding against GalaxyBudsClient's expected values.
{
  const dec = (id) => {
    const spec = SM.specOf(id);
    const [m] = new SMF.Parser({ legacy: spec.legacy }).push(fromHex(SM_VECTORS[id]));
    return SM.decode(spec, m.id, m.payload).patch;
  };
  let s = dec("galaxybuds");
  assert.equal(s.revision, 3); assert.equal(s.batteryL, 70); assert.equal(s.batteryR, 95);
  assert.equal(s.ambientVolume, 2); assert.equal(s.eqOn, true); assert.equal(s.eqPreset, 2);
  assert.equal(s.touchL, "volume"); assert.equal(s.touchR, "volume"); assert.equal(s.seamless, false); assert.equal(s.touchLock, false);

  s = dec("galaxybudsplus");
  assert.equal(s.batteryL, 87); assert.equal(s.batteryR, 84); assert.equal(s.batteryCase, 101);
  assert.equal(s.touchL, "ambient"); assert.equal(s.doubleTapVolume, true); assert.equal(s.seamless, true); assert.equal(s.noise, "off");
  assert.equal(s.wearL, "wearing");

  s = dec("galaxybudslive");
  assert.equal(s.batteryL, 15); assert.equal(s.batteryR, 97); assert.equal(s.batteryCase, 100);
  assert.equal(s.ancOn, true); assert.equal(s.noise, "anc"); assert.equal(s.touchL, "anc");

  s = dec("galaxybudspro");
  assert.equal(s.batteryL, 89); assert.equal(s.batteryR, 94); assert.equal(s.mainSide, "L");
  assert.equal(s.wearR, "case"); assert.equal(s.ambientVolume, 2); assert.equal(s.ancLevel, 1); assert.equal(s.detectSecs, 2);
  assert.equal(s.cycleL, "ancOff"); assert.equal(s.doubleTapVolume, true); assert.equal(s.noise, "off");

  s = dec("galaxybuds2");
  assert.equal(s.revision, 10); assert.equal(s.batteryCase, 51); assert.equal(s.noise, "anc"); assert.equal(s.touchLock, true);
  assert.equal(s.cycleR, "ancAmb"); assert.equal(s.sidetone, true); assert.equal(s.doubleTapVolume, true); assert.equal(s.mainSide, "L");

  s = dec("galaxybuds2pro");
  assert.equal(s.revision, 13); assert.equal(s.batteryCase, 88); assert.equal(s.wearL, "case");
  assert.equal(s.detectConv, true); assert.equal(s.ancOneBud, true); assert.equal(s.ambientCustom, true);
  assert.equal(s.ambientL, 3); assert.equal(s.ambientR, 2); assert.equal(s.ambientTone, 3);
  assert.equal(s.extraLoud, true); assert.equal(s.extraClearCall, true); assert.equal(s.sidetone, true);
  assert.equal(s.cycleL, "ambOff"); assert.equal(s.cycleR, "ancOff"); assert.equal(s.eqPreset, 0);

  s = dec("galaxybudsfe");
  assert.equal(s.batteryL, 58); assert.equal(s.batteryR, 89); assert.equal(s.touchL, "volume"); assert.equal(s.ancOneBud, true);
  assert.equal(s.ambientTone, 3); assert.equal(s.eqOn, false);

  // Buds3 Pro: GalaxyBudsClient only has a synthetic 57-byte unit-test payload, no real capture.
  const p3 = new Array(57).fill(0);
  Object.assign(p3, { 0: 2, 2: 100, 3: 100, 4: 1, 6: 0x11, 7: 80, 26: 1, 41: 1, 43: 1, 44: 1, 45: 1, 46: 1, 47: 7, 48: 3, 49: 1, 50: 5, 51: 6, 52: 1, 53: 1, 54: 1, 55: 2, 56: 3 });
  s = SM.decode(SM.specOf("galaxybuds3pro"), SM.MSG.EXTENDED_STATUS_UPDATED, p3).patch;
  assert.equal(s.batteryL, 100); assert.equal(s.batteryCase, 80); assert.equal(s.wearL, "wearing"); assert.equal(s.detectConv, true);
  assert.throws(() => SM.decode(SM.specOf("galaxybuds3pro"), SM.MSG.EXTENDED_STATUS_UPDATED, [1, 2, 3]));
  ok("Samsung status decode: Buds, Buds+, Live, Pro, Buds2, Buds2 Pro, FE captures + Buds3 Pro layout");
}

// 12. The simulator's status encoder is the inverse of the decoder, for every model.
{
  for (const id of Object.keys(SM.SPECS).filter((k) => k !== "samsung-generic")) {
    const spec = SM.specOf(id);
    const st = SMD.initialState(spec);
    st.touchLock = false; st.balance = 20; st.seamless = false;
    const back = SM.decodeExtended(spec, SMD.encodeExtended(spec, st));
    for (const [k, v] of Object.entries(back)) {
      if (k in st && !(k === "batteryCase" && v == null)) assert.deepEqual(v, st[k], `${id}.${k}`);
    }
  }
  ok("Samsung status encode/decode round trip (all nine models)");
}

// 13. Settings never include firmware, reset, reboot, power off or find-my-earbuds.
{
  const t = createSamsungDemoTransport("galaxybuds2pro");
  const s = new SamsungSession(t, "galaxybuds2pro");
  const sent = [];
  s.on("frame", (f) => f.dir === "tx" && sent.push(f.bytes[3]));
  for (const id of [80, 82, 83, 160, 161, 166, 176, 180, 190]) s.sendRaw(id, []);
  await sleep(600);
  assert.deepEqual(sent.filter((id) => id !== SM.MSG.MANAGER_INFO), [], "blocked message ids are not written");
  s.close(); t.close();
  const used = new globalThis.Set();
  const specs = Object.values(SM.SPECS);
  for (const spec of specs) {
    const st = { ...SM_DEFAULT, revision: 99 };
    for (const r of [SM.Set.noise(spec, "anc"), SM.Set.noise(spec, "ambient"), SM.Set.eq(spec, true, 1), SM.Set.touch(spec, st), SM.Set.touchAction(spec, "voice", "voice"),
      SM.Set.cycle(spec, "ancOff", "ancAmb", true), SM.Set.ambientCustom(st), ...SM.Set.customEq([0, 0, 0, 0, 0, 0, 0, 0, 0])]) used.add(r.id);
  }
  for (const id of used) assert.ok(!(id === 80 || id === 82 || id === 83 || (id >= 160 && id <= 166) || (id >= 176 && id <= 190)), `command ${id} is safe`);
  ok("Samsung: firmware / reset / reboot / find-my-earbuds ids are refused");
}

// 14. Full session against the simulator, every setting round-tripped, for every model.
{
  const settle = async (s) => { while (s.queue.length || s.timer) await sleep(40); await sleep(260); };
  async function exercise(id) {
    const spec = SM.specOf(id);
    const t = createSamsungDemoTransport(id);
    const s = new SamsungSession(t, id);
    const logs = [];
    s.on("log", (l) => logs.push(l));
    s.start();
    for (let i = 0; i < 100 && !s.state.ready; i++) await sleep(30);
    assert.equal(s.state.ready, true, `${id} ready`);
    assert.ok(s.state.batteryL > 0 && s.state.batteryR > 0, `${id} reports batteries`);
    const has = (f) => SM.supports(spec, f, s.state.revision);
    const done = [];
    const check = async (label, reqs, expected) => {
      s.send(reqs);
      await settle(s);
      for (const [k, v] of Object.entries(expected)) assert.deepEqual(s.state[k], v, `${id}: ${label} -> ${k}`);
      done.push(label);
    };

    // noise control: every mode the model has
    const modes = MODELS[id].noise.map((n) => n.value);
    for (const m of modes) await check(`noise ${m}`, SM.Set.noise(spec, m), { noise: m });
    if (has("ambientVolume")) await check("ambient level", SM.Set.ambientVolume(2), { ambientVolume: 2 });
    if (has("voiceFocus")) await check("voice focus", SM.Set.voiceFocus(true), { voiceFocus: true });
    if (has("extraLoud")) await check("extra loud", SM.Set.extraLoud(true), { extraLoud: true });
    if (has("ambientCustom")) await check("custom ambient", SM.Set.ambientCustom({ ...s.state, ambientCustom: true, ambientL: 2, ambientR: 1, ambientTone: 4 }), { ambientCustom: true, ambientL: 2, ambientR: 1, ambientTone: 4 });
    if (has("ancLevels")) await check("anc level", SM.Set.ancLevel(false), { ancLevel: 0 });
    if (has("ancLevels")) await check("anc level high", SM.Set.ancLevel(true), { ancLevel: 1 });
    if (has("ancOneBud")) await check("one earbud", SM.Set.ancOneBud(!s.state.ancOneBud), { ancOneBud: !s.state.ancOneBud });
    if (has("detectConv")) {
      await check("voice detect", SM.Set.detectConv(true), { detectConv: true });
      await check("voice detect time", SM.Set.detectSecs(2), { detectSecs: 2 });
    }
    if (has("eq")) {
      await check("eq preset", SM.Set.eq(spec, true, 3), { eqOn: true, eqPreset: 3 });
      await check("eq off", SM.Set.eq(spec, false, 3), { eqOn: false });
    }
    if (has("customEq")) await check("custom eq", SM.Set.customEq([-10, -5, 0, 3, 5, 7, 0, -2, 10]), { eqOn: true, eqPreset: SM.EQ_CUSTOM });
    if (has("touchLock")) {
      if (has("advTouch")) {
        await check("gestures", SM.Set.touch(spec, { ...s.state, touchLock: false, gestureSingle: false, gestureDouble: true, gestureTriple: false, gestureHold: true, gestureDoubleCall: false, gestureHoldCall: true }),
          { touchLock: false, gestureSingle: false, gestureDouble: true, gestureTriple: false, gestureHold: true, ...(has("advTouchCalls") ? { gestureDoubleCall: false, gestureHoldCall: true } : {}) });
      }
      await check("touch lock", SM.Set.touch(spec, { ...s.state, touchLock: true }), { touchLock: true });
      await check("touch unlock", SM.Set.touch(spec, { ...s.state, touchLock: false }), { touchLock: false });
      const [a0, a1, a2] = spec.touchActions.map((a) => a.key);
      await check("touch and hold", SM.Set.touchAction(spec, a1, a2 || a0), { touchL: a1, touchR: a2 || a0 });
    }
    if (has("cycle")) {
      const dual = has("cycleDual");
      await check("noise cycle", SM.Set.cycle(spec, "ambOff", "ancAmb", dual), { cycleR: "ancAmb", cycleL: dual ? "ambOff" : "ancAmb" });
    }
    if (has("seamless")) {
      await check("seamless off", SM.Set.seamless(false), { seamless: false });
      await check("seamless on", SM.Set.seamless(true), { seamless: true });
    }
    for (const f of ["gameMode", "sidetone", "doubleTapVolume", "extraClearCall"]) {
      if (has(f)) await check(f, SM.Set[f](true), { [f]: true });
    }
    if (has("stereoBalance")) await check("balance", SM.Set.balance(24), { balance: 24 });

    assert.ok(!logs.some((l) => l.kind === "warn" || l.kind === "err"), `${id}: ${logs.filter((l) => l.kind === "warn" || l.kind === "err").map((l) => l.text).join("; ")}`);
    s.close(); t.close();
    return done.length;
  }
  const ids = Object.keys(SM.SPECS).filter((k) => k !== "samsung-generic");
  const counts = await Promise.all(ids.map(exercise));
  ok(`simulated Galaxy Buds sessions: ${ids.length} models, ${counts.reduce((a, b) => a + b, 0)} settings round-tripped`);

  // An unknown Galaxy model only reads batteries and wearing state and changes nothing.
  const t = createSamsungDemoTransport("galaxybuds2pro");
  const s = new SamsungSession(t, "samsung-generic");
  s.start();
  await sleep(900);
  assert.equal(s.state.ready, true);
  assert.ok(s.state.batteryL > 0 && s.state.batteryCase > 0);
  assert.equal(s.state.noise, SM_DEFAULT.noise);
  s.close(); t.close();
  ok("unknown Galaxy model: battery only, nothing else decoded");
}

// 15. Samsung catalogue: names, scenes, wording.
{
  const expect = {
    "Galaxy Buds (1A2B)": "galaxybuds", "Galaxy Buds+ (C3D4)": "galaxybudsplus", "Galaxy Buds Live (AAAA)": "galaxybudslive", "Galaxy Buds Pro": "galaxybudspro",
    "Galaxy Buds2 (11FF)": "galaxybuds2", "Galaxy Buds2 Pro (11FF)": "galaxybuds2pro", "Galaxy Buds FE (BEEF)": "galaxybudsfe",
    "Galaxy Buds3 (0001)": "galaxybuds3", "Galaxy Buds3 Pro (0001)": "galaxybuds3pro",
    "Galaxy Buds3 FE": "galaxybuds3fe", "Galaxy Buds Core": "galaxybudscore",
    "Galaxy Buds4 (0001)": "galaxybuds4", "Galaxy Buds4 Pro (0001)": "galaxybuds4pro", "Galaxy Buds5 (0001)": "samsung-generic",
  };
  for (const [name, id] of Object.entries(expect)) assert.equal(modelForName(name), id, name);
  const scenes = { galaxybuds: "galaxy-buds", galaxybudsplus: "galaxy-budsplus", galaxybudslive: "galaxy-buds-live", galaxybudspro: "galaxy-buds-pro", galaxybuds2: "galaxy-buds2",
    galaxybuds2pro: "galaxy-buds2-pro", galaxybudsfe: "galaxy-buds-fe", galaxybuds3: "galaxy-buds3", galaxybuds3pro: "galaxy-buds3-pro",
    galaxybudscore: "galaxy-buds-fe", galaxybuds3fe: "galaxy-buds3-pro", galaxybuds4: "galaxy-buds4", galaxybuds4pro: "galaxy-buds4-pro" };
  for (const [id, scene] of Object.entries(scenes)) {
    const m = MODELS[id];
    assert.equal(m.scene, scene); assert.equal(m.driver, "samsung"); assert.equal(m.status, "experimental"); assert.equal(m.preview, true);
    assert.equal(m.kind, "earbuds"); assert.equal(m.brand, "Samsung");
    assert.equal(m.noise.find((n) => n.value === "anc")?.label ?? "Active noise canceling", "Active noise canceling");
  }
  assert.equal(MODELS["samsung-generic"].scene, "galaxy-buds2");
  assert.ok(matchScore("Galaxy Buds2 Pro") >= 2);
  assert.deepEqual(MODELS.galaxybudslive.noise.map((n) => n.value), ["anc", "off"]);
  assert.deepEqual(MODELS.galaxybuds.noise.map((n) => n.value), ["ambient", "off"]);
  assert.deepEqual(MODELS.galaxybuds2pro.uuids[0], SM.UUID.modern);
  assert.deepEqual(MODELS.galaxybuds.uuids[0], SM.UUID.legacy);
  ok("Samsung catalogue (9 models + generic, scenes, noise wording, RFCOMM services)");
}

// 16. JBL Protocol4 framing, byte for byte against the captures in NeoHBz/JBLProtocol4 (MIT).
{
  const f = (b) => JBF.hex(b).replace(/ /g, "");
  const spec = JB.specOf("tune-780nc");
  assert.equal(f(JBF.p4Set([[0x18, [0xff]]])), "00dd02000100050018000100ff", "ANC on");
  assert.equal(f(JBF.p4Get([0x0c])), "00dd0100010002000c00", "GET one tag");
  assert.equal(f(JBF.p4Set(JB.P4Set.voiceAware(true, 3))), "00dd0200010005002300010083", "VoiceAware high");
  assert.equal(f(JBF.p4Set(JB.P4Set.voiceAware(true, 1))), "00dd0200010005002300010081", "VoiceAware low");
  assert.equal(f(JBF.p4Set(JB.P4Set.voiceAware(false, 3))), "00dd0200010005002300010003", "VoiceAware off");
  assert.equal(JB.P4Set.balance(true, 0)[0][1][0], 0xb2); assert.equal(JB.P4Set.balance(true, -16)[0][1][0], 0xa2);
  assert.equal(JB.P4Set.balance(true, 16)[0][1][0], 0xc2); assert.equal(JB.P4Set.balance(false, 0)[0][1][0], 0x32);
  assert.equal(JB.P4Set.balance(true, 99)[0][1][0], 0xc2, "balance is clamped");
  assert.deepEqual([JB.P4Set.spatial(true, "music"), JB.P4Set.spatial(true, "movie"), JB.P4Set.spatial(true, "game")].map((e) => e[0][1][0]), [0x82, 0x81, 0x83]);
  assert.deepEqual([[true, 30], [true, 60], [true, 120], [false, 30]].map(([o, m]) => JB.P4Set.autoOff(o, m)[0][1].map((b) => b.toString(16).padStart(2, "0")).join("")), ["0887", "108e", "209c", "0807"]);
  assert.equal(f(JBF.p4Set(JB.P4Set.prompts(true))), "00dd020001000a00400c0100ff410c010001", "voice prompts on");
  assert.equal(f(JBF.p4Set(JB.P4Set.button(JB.TAG.BTN_SINGLE, 0xc8))), "00dd020001000500820f0100c8", "button action");
  assert.equal(f(JBF.p4Set(JB.P4Set.noise(spec, {}, "anc"))), "00dd02000100050018000100ff");
  assert.equal(JB.P4Set.noise(spec, {}, "off")[0][1][0], 0x7f, "ANC tag 7f = all off");
  // 2025 form: the switch plus the mode tag with its level.
  assert.deepEqual(JB.P4Set.noise(JB.specOf("live-beam-4"), { levels: { talk: 0x40 } }, "talk"), [[JB.TAG.ASC, [0xff]], [JB.TAG.TALKTHRU, [0xc0]]]);
  // Parser: frames glued together, split across chunks, and noise before the sync bytes.
  const a = JBF.p4Set([[0x18, [0xff]]]), b = JBF.p4Get([0x0d]);
  const p = new JBF.P4Parser();
  const glued = Uint8Array.from([0x99, ...a, ...b]);
  assert.equal(p.push(glued).filter((m) => !m.error).length, 2);
  const q = new JBF.P4Parser(); assert.equal(q.push(a.slice(0, 5)).length, 0); assert.equal(q.push(a.slice(5)).length, 1);
  const reply = JBF.fromHex("00dd0300010011000000180001007f190001007f1a0001007f");
  const [m] = new JBF.P4Parser().push(reply);
  assert.equal(m.status, 0); assert.deepEqual(m.tlvs.map((t) => t.tag), [0x18, 0x19, 0x1a]);
  const st = JB.decodeP4(spec, m, { caps: {}, levels: {} });
  assert.equal(st.noise, "off");
  ok("JBL Protocol4 frames match the published captures; parser handles glued and split frames");
}

// 17. JBL RACE (Airoha) frames and decoding.
{
  const f = (b) => JBF.hex(b).replace(/ /g, "");
  assert.equal(f(JBF.encodeRace(JB.OP.GET_CONFIG, [5, 0])), "055a04000109" + "0500");
  const [r] = new JBF.RaceParser().push(JBF.fromHex("055b07000109050000" + "01" + "00"));
  assert.equal(r.type, JBF.RACE.RESPONSE); assert.equal(r.id, JB.OP.GET_CONFIG);
  const head = JB.specOf("tune-770nc"), buds = JB.specOf("tour-pro-3");
  assert.deepEqual(JB.RaceSet.noise(head, "anc"), [JB.OP.SET_ANC, [0, 0x0a, 1]]);
  assert.deepEqual(JB.RaceSet.noise(head, "talk"), [JB.OP.SET_ANC, [0, 0x0a, 0x0b]]);
  assert.deepEqual(JB.RaceSet.noise(buds, "ambient"), [JB.OP.SET_ANC, [0, 0x0a, 0x0a, 4]]);
  assert.deepEqual(JB.RaceSet.noise(buds, "off"), [JB.OP.SET_ANC, [0, 0x0b]]);
  assert.deepEqual(JB.RaceSet.ambientLevel(-3), [JB.OP.SET_ANC, [0, 0x1e, 0xfd, 0xff]]);
  assert.equal(JB.raceNoiseFrom(0), "off"); assert.equal(JB.raceNoiseFrom(3), "anc"); assert.equal(JB.raceNoiseFrom(0x0a), "ambient"); assert.equal(JB.raceNoiseFrom(0x09), "talk");
  assert.deepEqual(JB.RaceSet.balance(true, -10), [JB.OP.SET_BALANCE, [1, 90]]);
  const dec = JB.decodeRace(head, { type: JBF.RACE.RESPONSE, id: JB.OP.GET_CONFIG, payload: [5, 0, 0, 0x0a, 0, 0] }, { caps: {} });
  assert.equal(dec.noise, "ambient");
  ok("JBL RACE frames, noise-control payloads (headset and earbud forms) and decoding");
}

// 18. JBL allow-list: what the driver may send, and what it refuses whatever calls it.
{
  const raw = (b) => JBF.fromHex(b);
  const p4 = (cmd, payload) => JBF.encodeP4(cmd, payload);
  // Protocol4 refusals: factory reset, OTA, analytics clean-up, power off, EQ, LE Audio, pairing mode, Auracast, auth, identity writes.
  for (const cmd of [0x00ff, 0x0101, 0x0102, 0x0103, 0x0104, 0x02ff, 0x0004, 0x0000]) assert.ok(jblGuard("p4", p4(cmd, [])), `command 0x${cmd.toString(16)}`);
  for (const tag of [0x000f, 0x1f00, 0x0011, 0x0e01, 0x0e02, 0x100f, 0x0ba0, 0x0ba5, 0x0b81, 0x0b86, 0x003e, 0x004a, 0x004b, 0x0053, 0x0054, 0x0004, 0x0008, 0x0006, 0x0f90]) {
    assert.ok(jblGuard("p4", JBF.p4Set([[tag, [1]]])), `SET tag 0x${tag.toString(16)} is refused`);
  }
  for (const tag of [0x0008, 0x000a, 0x003e, 0x0e01]) assert.ok(jblGuard("p4", JBF.p4Get([tag])), `GET tag 0x${tag.toString(16)} is refused`);
  assert.ok(jblGuard("p4", JBF.p4Set([[JB.TAG.BTN_SINGLE, [0x55]]])), "unknown button action");
  assert.ok(jblGuard("p4", raw("0102030405")), "not a frame");
  for (const [tags] of [[JB.P4_READ_TAGS], [JB.P4_BUTTON_TAGS]]) assert.equal(jblGuard("p4", JBF.p4Get(tags)), null);
  for (const e of [JB.P4Set.noise(JB.specOf("tune-780nc"), {}, "talk"), JB.P4Set.autoOff(true, 30), JB.P4Set.prompts(false), JB.P4Set.button(JB.TAG.BTN_ANC, 0x0b)]) assert.equal(jblGuard("p4", JBF.p4Set(e)), null);
  // RACE refusals: non-volatile keys, equalizer, firmware update, flash, key events (power off), find-me, serial number.
  for (const id of [0x0a00, 0x0a01, 0x0e03, 0x09fd, 0x0093, 0x1101, 0x2c00, 0x2c01, 0x0a0c, 0x0d01, 0x1c00, 0x1c0a, 0x0300, 0x0500, 0x0b00]) {
    assert.ok(jblGuard("race", JBF.encodeRace(id, [0, 0])), `RACE 0x${id.toString(16)} is refused`);
  }
  assert.ok(jblGuard("race", JBF.encodeRace(JB.OP.GET_CONFIG, [0x20, 0])), "config module not on the list");
  assert.ok(jblGuard("race", JBF.encodeRace(JB.OP.SET_CONFIG, [5, 0, 0])), "config write only for prompts");
  assert.ok(jblGuard("race", JBF.encodeRace(JB.OP.SET_CONFIG, [1, 0, 1])), "prompts write only turns them off");
  assert.ok(jblGuard("race", JBF.encodeRace(JB.OP.SET_ANC, [0], JBF.RACE.RESPONSE)), "only requests go out");
  for (const [id, payload] of [JB.RaceSet.noise(JB.specOf("tune-770nc"), "anc"), JB.RaceSet.autoOff(true, 60), JB.RaceSet.prompts("off"), JB.RaceSet.prompts("tone"), JB.RaceSet.volumeLimit(true), JB.RaceSet.inEar(true), ...JB.raceReads(JB.specOf("tour-pro-3")), ...JB.raceReads(JB.specOf("tune-770nc"))]) {
    assert.equal(jblGuard("race", JBF.encodeRace(id, payload)), null, `RACE 0x${id.toString(16)} ${payload}`);
  }
  // The session applies the same check to sendRaw.
  const t = createJblDemoTransport("tune-780nc"); const sent = [];
  const realSend = t.send; t.send = (b) => { sent.push(b); return realSend(b); };
  const s = new JblSession(t, "tune-780nc");
  s.sendRaw(JBF.encodeP4(0x00ff, []));
  s.sendRaw(JBF.p4Set([[0x1f00, [1]]]));
  s.sendRaw(JBF.p4Set([[0x000f, [1]]]));
  assert.equal(s.queue.length, 0); assert.equal(sent.length, 0);
  s.close(); t.close();
  ok("JBL allow-list: factory reset, OTA, power off, EQ, LE Audio, identity and RACE flash/NV writes are refused");
}

// 19. JBL sessions against the simulated headphones: every setting round trips, tags the model lacks stay hidden.
{
  const run = async (id, fn, ms = 800) => {
    const t = createJblDemoTransport(id);
    const s = new JblSession(t, id);
    s.start();
    await sleep(ms);
    await fn(s, t);
    s.close(); t.close();
  };
  const set = async (s, req, ms = 450) => { s.send(req); await sleep(ms); };
  // Protocol4 headphones with buttons (Tune 780NC)
  await run("tune-780nc", async (s) => {
    assert.equal(s.state.ready, true); assert.equal(s.state.productId, 0x215f); assert.equal(s.state.firmware, "19.2b.a");
    for (const c of ["battery", "voiceAware", "spatial", "balance", "autoOff", "prompts", "buttons", "ancButton", "noise"]) assert.ok(s.state.caps[c], c);
    assert.equal(s.state.noise, "anc");
    for (const mode of ["ambient", "talk", "off", "anc"]) { await set(s, { p4: JB.P4Set.noise(s.spec, s.state, mode) }); assert.equal(s.state.noise, mode, mode); }
    await set(s, { p4: JB.P4Set.voiceAware(true, 3) }); assert.equal(s.state.voiceAware, true); assert.equal(s.state.voiceAwareLevel, 3);
    await set(s, { p4: JB.P4Set.voiceAware(false, 3) }); assert.equal(s.state.voiceAware, false);
    await set(s, { p4: JB.P4Set.spatial(true, "game") }); assert.equal(s.state.spatial, true); assert.equal(s.state.spatialMode, "game");
    await set(s, { p4: JB.P4Set.balance(true, -7) }); assert.equal(s.state.balanceOn, true); assert.equal(s.state.balance, -7);
    await set(s, { p4: JB.P4Set.autoOff(true, 120) }); assert.equal(s.state.autoOff, true); assert.equal(s.state.autoOffMinutes, 120);
    await set(s, { p4: JB.P4Set.autoOff(false, 30) }); assert.equal(s.state.autoOff, false);
    await set(s, { p4: JB.P4Set.prompts(false) }); assert.equal(s.state.prompts, "tone");
    await set(s, { p4: JB.P4Set.prompts(true) }); assert.equal(s.state.prompts, "voice");
    await set(s, { p4: JB.P4Set.button(JB.TAG.BTN_DOUBLE, 0xa1) }); assert.equal(s.state.btnDouble, 0xa1);
    await set(s, { p4: JB.P4Set.button(JB.TAG.BTN_ANC, 0x0c) }); assert.equal(s.state.btnAnc, 0x0c);
  }, 1100);
  // Protocol4 earbuds, 2025 noise-control form (Live Beam 4): no balance, no buttons, battery for both buds and the case
  await run("live-beam-4", async (s) => {
    assert.equal(s.state.caps.balance, undefined); assert.equal(s.state.caps.buttons, undefined); assert.equal(s.state.caps.prompts, undefined);
    assert.ok(s.state.batteryL > 0 && s.state.batteryR > 0 && s.state.batteryCase > 0);
    for (const mode of ["ambient", "talk", "off", "anc"]) { await set(s, { p4: JB.P4Set.noise(s.spec, s.state, mode) }); assert.equal(s.state.noise, mode, "asc " + mode); }
  });
  // A Protocol4 model with no noise control (Tune 530BT)
  await run("tune-530bt", async (s) => { assert.equal(s.state.caps.noise, undefined); assert.ok(s.state.caps.battery); assert.ok(s.state.caps.autoOff); });
  // RACE headset (Tune 770NC)
  await run("tune-770nc", async (s) => {
    for (const c of ["noise", "ambientLevel", "battery", "autoOff", "voiceAware", "balance", "prompts", "volumeLimit"]) assert.ok(s.state.caps[c], c);
    assert.equal(s.state.caps.inEar, undefined);
    for (const mode of ["ambient", "talk", "off", "anc"]) { await set(s, { race: JB.RaceSet.noise(s.spec, mode) }); assert.equal(s.state.noise, mode, "race " + mode); }
    await set(s, { race: JB.RaceSet.ambientLevel(-4) }); assert.equal(s.state.ambientLevel, -4);
    await set(s, { race: JB.RaceSet.autoOff(true, 60) }); assert.equal(s.state.autoOff, true); assert.equal(s.state.autoOffMinutes, 60);
    await set(s, { race: JB.RaceSet.voiceAwareLevel(3) }); await set(s, { race: JB.RaceSet.voiceAwareOn(true) }); assert.equal(s.state.voiceAware, true); assert.equal(s.state.voiceAwareLevel, 3);
    await set(s, { race: JB.RaceSet.balance(true, 5) }); assert.equal(s.state.balanceOn, true); assert.equal(s.state.balance, 5);
    await set(s, { race: JB.RaceSet.prompts("tone") }); assert.equal(s.state.prompts, "tone");
    await set(s, { race: JB.RaceSet.prompts("off") }); assert.equal(s.state.prompts, "off");
    await set(s, { race: JB.RaceSet.volumeLimit(true) }); assert.equal(s.state.volumeLimit, true);
  }, 1400);
  // RACE earbuds (Tour Pro 3)
  await run("tour-pro-3", async (s) => {
    assert.ok(s.state.caps.noise && s.state.caps.inEar && s.state.caps.autoOff);
    assert.equal(s.state.caps.voiceAware, undefined); assert.equal(s.state.caps.balance, undefined);
    assert.equal(s.state.batteryL, 82); assert.equal(s.state.batteryR, 79); assert.equal(s.state.batteryCase, 64);
    for (const mode of ["ambient", "talk", "off", "anc"]) { await set(s, { race: JB.RaceSet.noise(s.spec, mode) }); assert.equal(s.state.noise, mode, "buds " + mode); }
    await set(s, { race: JB.RaceSet.inEar(false) }); assert.equal(s.state.inEar, false);
  }, 1200);
  // A demo-only model behaves like Protocol4 in the demo and is marked so; the generic entries too.
  for (const id of ["live-buds-3", "tourone-m2", "jbl-generic", "jbl-generic-buds"]) {
    await run(id, async (s) => { assert.equal(s.state.ready, true); assert.ok(s.state.caps.battery, id); assert.equal(s.protocol, "p4"); assert.equal(s.spec.demoOnly, true); });
  }
  // Nothing answering for a while is reported as "busy" (another controller holds the headphones).
  {
    const dead = { kind: "native", service: "x", mtu: 100, send() {}, onData() {}, close() {} };
    const s = new JblSession(dead, "tune-780nc");
    let busy = 0; s.on("busy", () => busy++);
    s.start(); await sleep(9300);
    assert.equal(busy, 1); assert.equal(s.state.noReply, true);
    s.close();
  }
  ok("JBL sessions: Protocol4 and RACE headphones and earbuds round-trip every setting; silent device reports busy");
}

// 20. JBL catalogue: names, scenes, status, protocol and link per model.
{
  const expect = {
    "JBL Tour One M3": "tourone-m3", "JBL Tour One M2": "tourone-m2", "JBL Tune 780NC": "tune-780nc", "JBL Tune 770NC": "tune-770nc", "JBL Tune 760NC": "tune-760nc", "JBL Tune 520BT": "tune-520bt", "JBL Tune 520BT2": "tune-520bt2",
    "JBL Live 780NC": "live-780nc", "JBL Live 770NC": "live-770nc", "JBL Tour Pro 3": "tour-pro-3", "JBL Live Buds 3": "live-buds-3", "JBL Live Buds 4": "live-buds-4",
    "JBL Wave Beam 3": "wave-beam-3", "JBL Vibe Flex 3": "vibe-flex-3", "JBL Tune Buds 3": "tune-buds-3", "JBL Endurance Peak 3": "jbl-generic-buds", "JBL Club One": "jbl-generic",
    "WH-1000XM6": "xm6", "Galaxy Buds2 Pro (1234)": "galaxybuds2pro",
  };
  for (const [name, id] of Object.entries(expect)) assert.equal(modelForName(name), id, name);
  const jbls = Object.values(MODELS).filter((m) => m.driver === "jbl");
  assert.equal(jbls.length, JB.JBL_MODELS.length);
  const scenes = new globalThis.Set(["jbl-tour-one", "jbl-live-over", "jbl-tune-over", "jbl-tune-on", "jbl-tour-pro", "jbl-live-beam", "jbl-live-buds", "jbl-live-flex", "jbl-tune-beam", "jbl-tune-buds", "jbl-tune-flex"]);
  for (const m of jbls) {
    assert.equal(m.brand, "JBL"); assert.equal(m.status, "experimental"); assert.ok(m.preview, m.id + " has a demo");
    assert.ok(scenes.has(m.scene), m.id + " scene " + m.scene);
    assert.equal(m.kind === "earbuds", ["jbl-tour-pro", "jbl-live-beam", "jbl-live-buds", "jbl-live-flex", "jbl-tune-beam", "jbl-tune-buds", "jbl-tune-flex"].includes(m.scene), m.id + " kind matches scene");
    assert.equal(fallbackSceneFor(m.id), m.kind === "earbuds" ? "sony-wfxm5" : "overear");
    const spec = JB.SPECS[m.id];
    assert.equal(m.link, JB.linkOf(spec));
    if (spec.protocol === "p4") assert.deepEqual(m.ble, { service: JB.UUID.service, notify: JB.UUID.notify, write: JB.UUID.write });
    if (spec.protocol === "race") assert.deepEqual(m.uuids, [JB.UUID.airoha]);
  }
  // Which models get real control: every one with a documented protocol; the rest are demo only.
  const demoOnly = jbls.filter((m) => !m.link).map((m) => m.id).sort();
  assert.deepEqual(demoOnly, ["jbl-generic", "jbl-generic-buds", "live-670nc", "live-770nc", "live-beam-3", "live-buds-3", "live-flex-3", "tourone-m2", "tune-510bt", "tune-520bt", "tune-720bt", "tune-760nc", "tune-buds-2", "tune-flex-2"]);
  assert.deepEqual(MODELS["tune-530bt"].noise, []);
  assert.deepEqual(MODELS["tune-780nc"].noise.map((n) => n.value), ["anc", "ambient", "talk", "off"]);
  assert.equal(batteryOf("tune-780nc", { batteryL: 80, chargingL: true }).pct, 80);
  assert.deepEqual(batteryOf("live-beam-4", { batteryL: 70, batteryR: 60, batteryCase: 90 }).parts, { L: 70, R: 60, C: 90 });
  assert.equal(noiseOf("tune-780nc", { noise: "talk" }), "talk");
  assert.equal(JB_DEFAULT.noise, "off");
  ok(`JBL catalogue (${jbls.length} entries, names, scenes, links, demo-only models)`);
}


// 16. Bowers & Wilkins framing: MessagePack, request layout, replies.
{
  const bytes = (a) => Array.from(a);
  // MessagePack: the smallest form for each integer, and a round trip.
  for (const v of [0, 1, 3, 127, 128, 255, 256, 65535, 65536, -1, -32, -33, -60, -128, -129, 60, true, false, "NORMAL", "1.2.3(4.5)", [88, 84, 255], ["a", 1]]) {
    const [back, next] = BWF.unpack(BWF.pack(v));
    assert.deepEqual(back, v, `msgpack round trip of ${JSON.stringify(v)}`);
    assert.equal(next, BWF.pack(v).length);
  }
  assert.deepEqual(BWF.pack(-60), [0xd0, 0xc4]);
  assert.deepEqual(BWF.pack(true), [0xc3]);
  // The Px7 S2e USB write-up: read boot mode is [7, 4, 0b 12, 0b, 02] (7 = the HID report id) and set boot mode NORMAL is
  // [7, 0d, 0b 92, 0c, 02, 07 00, a6 "NORMAL"]. The app's own encoder must produce exactly those message bytes.
  assert.deepEqual(bytes(BWF.encodeRequest(0x02, 0x0b)), [0x04, 0x0b, 0x12, 0x0b, 0x02]);
  assert.deepEqual(bytes(BWF.encodeRequest(0x02, 0x0c, ["NORMAL"])), [0x0d, 0x0b, 0x92, 0x0c, 0x02, 0x07, 0x00, 0xa6, ...Array.from("NORMAL", (c) => c.charCodeAt(0))]);
  // Layout from Gadgetbridge / HeadBridge: command byte before namespace, size counts what follows it.
  assert.deepEqual(bytes(BWF.encodeRequest(0x03, 0x01)), [0x04, 0x0b, 0x12, 0x01, 0x03], "read noise mode");
  assert.deepEqual(bytes(BWF.encodeRequest(0x03, 0x02, [3])), [0x07, 0x0b, 0x92, 0x02, 0x03, 0x01, 0x00, 0x03], "noise cancelling on (Pi5 S2: 3)");
  assert.deepEqual(bytes(BWF.encodeRequest(0x04, 0x17, [-60])), [0x08, 0x0b, 0x92, 0x17, 0x04, 0x02, 0x00, 0xd0, 0xc4], "bass -60");
  assert.deepEqual(BWF.decodeRequest(BWF.encodeRequest(0x0a, 0x02, [true])), { cmd: 0x02, ns: 0x0a, values: [true] });
  // Replies and notifications, including several in one value and a failed reply.
  const P = new BWF.Parser();
  const [r1] = P.push([0x0c, 0x92, 0x17, 0x08, 0x00, 0x00, 0x05, 0x00, 0x93, 88, 84, 0xcc, 0xff]);
  assert.deepEqual([r1.kind, r1.ns, r1.cmd, r1.error, r1.values], ["response", 8, 0x17, 0, [[88, 84, 255]]]);
  const [n1, n2] = P.push([...BWF.encodeNotification(3, 1, [2]), ...BWF.encodeResponse(3, 2, 0, [0])]);
  assert.deepEqual([n1.kind, n1.values, n2.kind, n2.ns, n2.cmd], ["notification", [2], "response", 3, 2]);
  const [f1] = P.push(BWF.encodeResponse(3, 2, 6));
  assert.deepEqual([f1.error, f1.values], [6, []]);
  assert.ok(P.push([0x0c, 0x92, 1, 2]).some((m) => m.error), "a cut-off reply is reported, not guessed");
  // Decoders
  const sp = BW.SPECS.pi5s2;
  const dec = (ns, cmd, values, error = 0, kind = "response") => BW.decode(sp, { ns, cmd, values, error, kind });
  assert.deepEqual(dec(8, 0x17, [[88, 84, 61]]).patch, { batteryL: 88, batteryR: 84, batteryCase: 61, battery: 84 });
  assert.equal(dec(8, 0x17, [[88, 255, 255]]).patch.batteryR, null, "255 means unknown");
  assert.deepEqual(dec(2, 1, ["1.2.2(8.5.0)"]).patch, { firmware: "1.2.2(8.5.0)", firmwareSub: "8.5.0" });
  assert.equal(dec(3, 2, [0]).ack, "anc");
  assert.equal(dec(9, 9, [0]), null);
  ok("Bowers & Wilkins framing: MessagePack, request layout matches the Px7 S2e USB bytes, replies, decoders");
}

// 17. Bowers & Wilkins allow-list: nothing outside the known reads and writes is ever sent.
{
  const t = createBwDemoTransport("px7s3");
  const s = new BwSession(t, "px7s3");
  const logs = [];
  s.on("log", (l) => logs.push(l));
  s.start();
  await sleep(500);
  const before = t.device.received.length;
  // boot mode, an unknown namespace, a firmware/reset-like id, a write on a read-only id and a read with a payload
  for (const [ns, cmd, v] of [[2, 0x0c, ["NORMAL"]], [2, 0x0b, []], [0x01, 0x01, [1]], [0x0f, 0x01, []], [3, 1, [1]], [2, 1, ["x"]], [5, 2, ["name"]], [0x0a, 2, [false]], [3, 3, []], [3, 4, [1]]]) s.sendRaw(ns, cmd, v);
  await sleep(300);
  assert.equal(t.device.received.length, before, "the simulated headphones received nothing from the refused messages");
  assert.equal(logs.filter((l) => l.kind === "err").length, 10);
  assert.deepEqual(t.device.unexpected, []);
  s.close(); t.close();
  ok("Bowers & Wilkins: boot mode, unknown ids and writes the model has no evidence for are refused");
}

// 18. Bowers & Wilkins: a full session per model, round-tripping every setting the model may change.
{
  const settle = async (s) => { while (s.queue.length || s.timer) await sleep(40); await sleep(420); };
  async function exercise(id) {
    const spec = BW.SPECS[id];
    const t = createBwDemoTransport(id);
    const s = new BwSession(t, id);
    const logs = [];
    s.on("log", (l) => logs.push(l));
    s.start();
    for (let i = 0; i < 100 && !s.state.ready; i++) await sleep(30);
    assert.equal(s.state.ready, true, `${id} ready`);
    assert.ok(s.state.firmware && s.state.deviceName && s.state.battery > 0, `${id} reports firmware, name and battery`);
    if (spec.kind === "earbuds") assert.ok(s.state.batteryL > 0 && s.state.batteryR > 0 && s.state.batteryCase > 0, `${id} reports both buds and the case`);
    let n = 0;
    const check = async (label, reqs, expected) => {
      s.send(reqs); await settle(s);
      for (const [k, v] of Object.entries(expected)) assert.deepEqual(s.state[k], v, `${id}: ${label} -> ${k}`);
      n++;
    };
    if (BW.supports(spec, "noise")) {
      for (const m of ["ambient", "off", "anc"]) await check(`noise ${m}`, BW.Set.noise(spec, m), { noise: m });
      assert.deepEqual(BW.Set.noise(spec, "anc").length, spec.ancStyle === "toggle" ? 2 : 1);
    } else {
      assert.deepEqual(BW.Set.noise(spec, "anc"), [], `${id}: no noise writes`);
    }
    if (BW.supports(spec, "passthrough")) {
      for (const l of [0, 2, 1]) await check(`pass-through level ${l}`, BW.Set.vptLevel(l), { vptLevel: l });
    }
    if (BW.supports(spec, "wear")) {
      await check("wear sensor off", BW.Set.wear(false), { wearSensor: false });
      await check("wear sensor on", BW.Set.wear(true), { wearSensor: true });
    }
    if (BW.supports(spec, "tone")) {
      await check("bass", BW.Set.bass(-40), { bass: -40 });
      await check("treble", BW.Set.treble(60), { treble: 60 });
      await check("bass clamps", BW.Set.bass(500), { bass: 60 });
    }
    // A model with no evidence changes nothing even when asked.
    if (!spec.writes.size) {
      s.send(BW.Set.bass(10)); s.send({ ns: 3, cmd: 2, values: [1], label: "forced" });
      await sleep(200);
      assert.equal(s.state.bass, 0);
      assert.ok(logs.filter((l) => l.kind === "err").length >= 2, `${id}: writes refused`);
    } else {
      assert.ok(!logs.some((l) => l.kind === "warn" || l.kind === "err"), `${id}: ${logs.filter((l) => l.kind === "warn" || l.kind === "err").map((l) => l.text).join("; ")}`);
    }
    assert.deepEqual(t.device.unexpected, [], `${id}: only allow-listed messages were sent`);
    s.close(); t.close();
    return n;
  }
  const ids = Object.keys(BW.SPECS).filter((k) => k !== "bw-generic");
  const counts = await Promise.all(ids.map(exercise));
  ok(`simulated Bowers & Wilkins sessions: ${ids.length} models, ${counts.reduce((a, b) => a + b, 0)} settings round-tripped`);

  // The noise values per family: the Px8 refuses 0, and a button press on the headphones (notification) updates the app.
  const t = createBwDemoTransport("px8");
  const s = new BwSession(t, "px8");
  s.start(); await sleep(500);
  assert.equal(s.state.ancRaw, 2); assert.equal(s.state.noise, "anc");
  const logs = []; s.on("log", (l) => logs.push(l));
  s.send({ ns: 3, cmd: 2, values: [0], label: "invalid on a Px8" }); await sleep(500);
  assert.ok(logs.some((l) => l.kind === "warn" && /error 6/.test(l.text)), "the refused value is reported");
  t.device.send(BWF.encodeNotification(3, 1, [3])); await sleep(150);
  assert.equal(s.state.noise, "ambient");
  s.close(); t.close();
  ok("Bowers & Wilkins: the headphones' refusals are reported and their own notifications update the state");
}

// 19. Bowers & Wilkins catalogue: names, scenes, fallbacks, the BLE descriptor.
{
  const expect = {
    "Bowers & Wilkins Px7 S3": "px7s3", "B&W Px7 S2e": "px7s2e", "Px7 S2": "px7s2", "Px8": "px8", "LE_BWHP": "px8", "Px8 S2": "px8s2",
    "Bowers & Wilkins Pi5 S2": "pi5s2", "Pi7 S2": "pi7s2", "Pi6": "pi6", "B&W Pi8": "pi8", "Bowers & Wilkins Px9": "bw-generic",
  };
  for (const [name, id] of Object.entries(expect)) assert.equal(modelForName(name), id, name);
  const scenes = { px7s2: "bw-px7-s2", px7s2e: "bw-px7-s2", px7s3: "bw-px7-s3", px8: "bw-px8", px8s2: "bw-px8", pi5s2: "bw-pi5-s2", pi7s2: "bw-pi7-s2", pi6: "bw-pi6", pi8: "bw-pi8" };
  for (const [id, scene] of Object.entries(scenes)) {
    const m = MODELS[id];
    assert.equal(m.scene, scene); assert.equal(m.driver, "bw"); assert.equal(m.status, "experimental"); assert.equal(m.preview, true);
    assert.equal(m.brand, "Bowers & Wilkins"); assert.equal(m.kind, BW.SPECS[id].kind);
    assert.equal(m.transport, "ble"); assert.equal(m.ble.request, BW.BLE.request);
  }
  assert.equal(MODELS["bw-generic"].driver, "bw");
  assert.ok(matchScore("Px7 S3") >= 2 && matchScore("Pi5 S2") === 3);
  assert.equal(modelForName("Pixel Buds Pro"), "pixelbudspro", "Pixel Buds are not Pi earbuds");
  // Real control only where there is evidence.
  assert.deepEqual(Object.keys(BW.SPECS).filter((k) => BW.SPECS[k].writes.size).sort(), ["pi5s2", "px7s3", "px8"]);
  // Stand-ins while a scene is not built: earbuds get an earbud scene, headphones an over-ear one.
  assert.equal(fallbackScene("pi5s2"), "sony-wfxm5");
  assert.equal(fallbackScene("px8"), "overear");
  assert.equal(fallbackScene("galaxybuds2"), "sony-wfxm5");
  // State shape for the shared UI
  assert.deepEqual(batteryOf("pi5s2", { batteryL: 80, batteryR: 70, batteryCase: 50 }), { pct: 70, charging: false, parts: { L: 80, R: 70, C: 50 } });
  assert.deepEqual(batteryOf("px7s3", { battery: 76 }), { pct: 76, charging: false, parts: null });
  assert.equal(noiseOf("px7s3", { noise: "ambient" }), "ambient");
  assert.deepEqual(BW.BLE.names, ["LE_BWHP"]);
  ok("Bowers & Wilkins catalogue (9 models + generic, scenes, per-kind fallback, BLE descriptor)");
}

// 21. Google Pixel Buds: framing against pbpctrl's own test vectors, then the RPC layer.
{
  // pbpctrl libmaestro hdlc tests: CRC-32, address varint, frames with escaping.
  assert.equal(GF.crc32(Buffer.from("test test test")), 0x235b6a02);
  assert.equal(GF.crc32(Buffer.from("1234321")), 0xd981751c);
  assert.deepEqual(GF.encodeAddress(0x01234), [0x68, 0x49]);
  assert.deepEqual(GF.encodeAddress(0x87654), [0xa8, 0xd8, 0x43]);
  assert.deepEqual(GF.encodeAddress(0), [0x01]);
  assert.deepEqual(GF.encodeAddress(0x80), [0x00, 0x03]);
  assert.deepEqual(GF.encodeAddress(0xffffffff), [0xfe, 0xfe, 0xfe, 0xfe, 0x1f]);
  assert.deepEqual(GF.decodeAddress([0x10, 0x21]), [0x0808, 2]);
  assert.deepEqual(Array.from(GF.encodeFrame(0x010203, [])), [0x7e, 0x06, 0x08, 0x09, 0x03, 0x8b, 0x3b, 0xf7, 0x42, 0x7e]);
  const withData = [0x7e, 0x06, 0x08, 0x09, 0x03, 0x05, 0x06, 0x07, 0x7d, 0x5d, 0x7d, 0x5e, 0x7f, 0xff, 0xe6, 0x2d, 0x17, 0xc6, 0x7e];
  assert.deepEqual(Array.from(GF.encodeFrame(0x010203, [0x05, 0x06, 0x07, 0x7d, 0x7e, 0x7f, 0xff])), withData);
  // Decoding: whole, split anywhere, glued together, damaged.
  const p = new GF.HdlcParser();
  const want = { address: 0x010203, control: 3, data: Uint8Array.from([0x05, 0x06, 0x07, 0x7d, 0x7e, 0x7f, 0xff]) };
  assert.deepEqual(p.push(withData), [want]);
  const got = [];
  for (let i = 0; i < withData.length; i++) got.push(...p.push([withData[i]]));
  assert.deepEqual(got, [want], "one byte at a time");
  assert.deepEqual(p.push([...withData, ...withData]), [want, want], "two frames in one read");
  const bad = withData.slice(); bad[12] ^= 0x01;
  assert.equal(p.push(bad)[0].error, "bad checksum");
  assert.deepEqual(p.push(withData), [want], "recovers after a damaged frame");
  // Pigweed's name hashes (pbpctrl's id tests).
  assert.equal(GF.idHash("maestro_pw.Maestro"), 0x7ede71ea);
  assert.equal(GF.idHash("GetSoftwareInfo"), 0x7199fa44);
  assert.equal(GF.idHash("SubscribeToSettingsChanges"), 0x2821adf5);
  assert.equal(GF.addressFor(18), 2688); // peers MaestroA (10) -> case (2): (10 << 6) | (2 << 10)
  assert.equal(GF.addressFor(19), (10 << 6) | (3 << 10));
  // RpcPacket: zero fields are left out; round trip.
  const pkt = { type: 0, channel: 19, service: GC.SERVICE_ID, method: GC.METHOD.getSoftwareInfo, payload: new Uint8Array(0), status: 0, call: 0 };
  const enc = GF.encodePacket(pkt);
  assert.deepEqual(Array.from(enc.slice(0, 2)), [0x10, 19], "channel_id is field 2 (tag 0x10); the zero type is not written");
  assert.deepEqual(GF.decodePacket(enc), pkt);
  assert.deepEqual(GF.decodePacket(GF.encodePacket({ ...pkt, type: 1, status: 5, call: 0xffffffff, payload: Uint8Array.from([1, 2, 3]) })), { ...pkt, type: 1, status: 5, call: 0xffffffff, payload: Uint8Array.from([1, 2, 3]) });
  ok("Google framing: pbpctrl's CRC, address, escape and name-hash vectors; chunked and damaged frames");
}

// 22. Google messages: byte-exact settings, allow-list.
{
  const nums = (r) => Array.from(r.payload);
  // WriteSettingMsg { setting = 4: SettingValue { current_ancr_state = 13: Aware (3) } }
  assert.deepEqual(nums(GC.Set.noise("ambient")), [0x22, 0x02, 0x68, 0x03]);
  assert.deepEqual(nums(GC.Set.noise("off")), [0x22, 0x02, 0x68, 0x01]);
  assert.deepEqual(nums(GC.Set.noise("adaptive")), [0x22, 0x02, 0x68, 0x04]);
  // multipoint (field 11, bool) on and off: oneof members are written even when false
  assert.deepEqual(nums(GC.Set.bool("multipoint", true)), [0x22, 0x02, 0x58, 0x01]);
  assert.deepEqual(nums(GC.Set.bool("multipoint", false)), [0x22, 0x02, 0x58, 0x00]);
  // ReadSettingMsg { settings_id = 4: CURRENT_ANCR_STATE (13) }
  assert.deepEqual(nums(GC.Get.setting(13)), [0x20, 0x0d]);
  // 5-band EQ: floats, zero bands left out
  assert.deepEqual(nums(GC.Set.eq({ lowBass: 0, bass: 2.5, mid: 0, treble: -1.5, upperTreble: 0 })), [0x22, 0x0d, 0x82, 0x01, 0x0a, 0x15, 0x00, 0x00, 0x20, 0x40, 0x25, 0x00, 0x00, 0xc0, 0xbf]);
  assert.deepEqual(nums(GC.Set.eq({ bass: 99 })).slice(-4), [0x00, 0x00, 0xc0, 0x40], "clamped to +6 dB");
  // balance: pbpctrl's VolumeAsymmetry conversion
  for (let i = 0; i <= 200; i++) assert.equal(GC.balanceToRaw(GC.rawToBalance(i)), i);
  assert.equal(GC.balanceToRaw(0), 0); assert.equal(GC.balanceToRaw(1), 1); assert.equal(GC.balanceToRaw(-1), 2); assert.equal(GC.balanceToRaw(100), 199);
  // hold gestures: left -> assistant (6), right -> noise control (5)
  const hold = GC.Set.holdGesture("assistant", "anc");
  assert.deepEqual(nums(hold), [0x22, 0x0e, 0x3a, 0x0c, 0x0a, 0x04, 0x22, 0x02, 0x08, 0x06, 0x12, 0x04, 0x22, 0x02, 0x08, 0x05]);
  assert.deepEqual(GC.decodeSetting(hold.payload).patch, { holdLeft: "assistant", holdRight: "anc" }, "a write and a reply share one layout");
  assert.deepEqual(GC.decodeSetting(GC.Set.noise("adaptive").payload).patch, { noise: "adaptive" });
  assert.deepEqual(GC.decodeSetting(GC.Set.balance(-35).payload).patch, { balance: -35 });
  assert.deepEqual(GC.decodeSetting(GC.Set.ancLoop({ active: true, off: false, aware: true, adaptive: false }).payload).patch, { loopActive: true, loopOff: false, loopAware: true, loopAdaptive: false });
  assert.throws(() => GC.Set.ancLoop({ active: true, off: false, aware: false, adaptive: false }), /two modes/);
  // Decoding a runtime packet and a software info packet
  const rt = GF.pbBytes(6, [...GF.pbBytes(1, [...GF.pbVarint(1, 72), ...GF.pbVarint(2, 1)]), ...GF.pbBytes(2, [...GF.pbVarint(1, 88), ...GF.pbVarint(2, 2)]), ...GF.pbBytes(3, GF.pbVarint(1, 85))]);
  assert.deepEqual(GC.decodeRuntime(Uint8Array.from(rt)), { batteryCase: 72, chargingCase: false, batteryL: 88, chargingL: true, batteryR: 85, chargingR: false });
  // Allow-list
  const spec = GC.SPECS["pixel-buds-pro"];
  const pk = (r) => ({ ...r, status: 0 });
  assert.equal(GC.guard(pk(GC.Get.software()), spec), null);
  assert.equal(GC.guard(pk(GC.Set.noise("anc")), spec), null);
  assert.equal(GC.guard(pk(GC.cancel("subscribeSettings")), spec), null);
  assert.match(GC.guard(pk(GC.cancel("writeSetting")), spec), /subscriptions/);
  const raw = (method, payload) => ({ type: 0, service: GC.SERVICE_ID, method: GC.METHOD[method], payload: Uint8Array.from(payload) });
  assert.match(GC.guard(raw("getHardwareInfo", []), spec), /never sent/);
  assert.match(GC.guard(raw("setWallClock", []), spec), /never sent/);
  assert.match(GC.guard(raw("subscribeOobe", []), spec), /never sent/);
  assert.match(GC.guard(raw("writeSetting", [0x22, 0x02, 0x08, 0x01]), spec), /firmware updates/, "auto OTA is refused");
  assert.match(GC.guard(raw("writeSetting", [0x22, 0x02, 0x28, 0x01]), spec), /diagnostics/, "diagnostics is refused");
  assert.match(GC.guard(raw("writeSetting", [0x22, 0x02, 0x18, 0x01]), spec), /setup/, "the setup flag is refused");
  assert.match(GC.guard(raw("readSetting", [0x20, 0x01]), spec), /firmware updates/);
  assert.match(GC.guard(raw("writeSetting", [0x22, 0x04, 0x58, 0x01, 0x20, 0x01]), spec), /exactly one/);
  assert.match(GC.guard({ ...pk(GC.Set.noise("anc")), service: 1234 }, spec), /not the Maestro/);
  assert.match(GC.guard(pk(GC.Set.noise("anc")), GC.SPECS["google-generic"]), /read-only/);
  assert.match(GC.guard({ ...pk(GC.Get.software()), method: 0x1234 }, spec), /unknown call/);
  ok("Google messages: byte-exact settings, balance and EQ encodings, update / diagnostics / identity calls refused");
}

// 23. Google sessions against the simulated earbuds: channel search, every setting round-trips, refusals.
{
  const settle = async (s) => { while (s.queue.length || s.timer || s.inflight) await sleep(30); await sleep(380); };
  async function exercise(id) {
    const spec = GC.SPECS[id];
    const t = createGoogleDemoTransport(id);
    const s = new GoogleSession(t, id);
    const logs = [];
    s.on("log", (l) => logs.push(l));
    s.start();
    for (let i = 0; i < 150 && !s.state.ready; i++) await sleep(30);
    assert.equal(s.state.ready, true, `${id} ready`);
    assert.equal(s.channel, 19, "found the channel the earbuds announced on");
    assert.ok(s.state.firmware && s.state.batteryL > 0 && s.state.batteryR > 0 && s.state.batteryCase > 0, `${id} reports firmware and all three batteries`);
    assert.equal(s.state.chargingR, true);
    let n = 0;
    const check = async (label, reqs, expected) => {
      s.send(reqs); await settle(s);
      for (const [k, v] of Object.entries(expected)) assert.deepEqual(s.state[k], v, `${id}: ${label} -> ${k}`);
      n++;
    };
    for (const m of spec.modes) await check(`noise ${m}`, GC.Set.noise(m), { noise: m });
    for (const k of ["ohd", "gestures", "multipoint", "volumeEq", "mono", "speech"]) {
      await check(`${k} off`, GC.Set.bool(k, false), { [k]: false });
      await check(`${k} on`, GC.Set.bool(k, true), { [k]: true });
    }
    await check("hold gestures", GC.Set.holdGesture("assistant", "anc"), { holdLeft: "assistant", holdRight: "anc" });
    await check("hold gestures back", GC.Set.holdGesture("anc", "assistant"), { holdLeft: "anc", holdRight: "assistant" });
    await check("noise loop", GC.Set.ancLoop({ active: true, off: false, aware: true, adaptive: false }), { loopActive: true, loopOff: false, loopAware: true, loopAdaptive: false });
    await check("equalizer", GC.Set.eq({ lowBass: -6, bass: 2.5, mid: 0, treble: -1.5, upperTreble: 6 }), { eq: { lowBass: -6, bass: 2.5, mid: 0, treble: -1.5, upperTreble: 6 } });
    await check("balance left", GC.Set.balance(-35), { balance: -35 });
    await check("balance right", GC.Set.balance(100), { balance: 100 });
    await check("balance centre", GC.Set.balance(0), { balance: 0 });
    if (!spec.modes.includes("adaptive")) {
      // The earbuds refuse a noise mode they do not have (the app never offers it, but the device is the judge).
      s.send(GC.Set.noise("adaptive")); await settle(s);
      assert.equal(s.state.noise, "off", "the refused mode is read back as it really is");
      assert.ok(logs.some((l) => l.kind === "warn" && /refused/.test(l.text)));
    }
    // A battery notification from the earbuds updates the app
    t.device.setBattery("left", 41, true); await sleep(120);
    assert.equal(s.state.batteryL, 41); assert.equal(s.state.chargingL, true);
    // Things the app must never send, even when asked
    for (const bad of [GC.Get.software(), { type: 0, service: GC.SERVICE_ID, method: GC.METHOD.getHardwareInfo, payload: new Uint8Array(0), label: "hw" }, { type: 0, service: GC.SERVICE_ID, method: GC.METHOD.writeSetting, payload: Uint8Array.from([0x22, 0x02, 0x08, 0x01]), label: "ota" }]) s.send(bad);
    s.sendRaw("writeSetting", [0x22, 0x02, 0x28, 0x01]);
    await settle(s);
    assert.ok(logs.filter((l) => l.kind === "err").length >= 3, `${id}: forbidden messages refused`);
    assert.deepEqual(t.device.unexpected, [], `${id}: only allow-listed calls were sent`);
    assert.ok(!t.device.received.includes("getHardwareInfo"));
    s.close(); t.close();
    return n;
  }
  const ids = ["pixel-buds-pro", "pixel-buds-pro2"];
  const counts = await Promise.all(ids.map(exercise));
  ok(`simulated Google sessions: ${ids.length} models, ${counts.reduce((a, b) => a + b, 0)} settings round-tripped`);

  // The generic model only reads battery and versions: a write never leaves the app.
  const t = createGoogleDemoTransport("google-generic");
  const s = new GoogleSession(t, "google-generic");
  const logs = []; s.on("log", (l) => logs.push(l));
  s.start(); for (let i = 0; i < 100 && !s.state.ready; i++) await sleep(30);
  assert.equal(s.state.ready, true);
  for (let i = 0; i < 50 && !(s.state.batteryL > 0); i++) await sleep(30);
  assert.ok(s.state.batteryL > 0 && s.state.firmware, JSON.stringify(s.state));
  s.send(GC.Set.noise("off")); await sleep(300);
  assert.ok(logs.some((l) => l.kind === "err" && /read-only/.test(l.text)));
  assert.deepEqual(t.device.received.filter((m) => m !== "getSoftwareInfo" && m !== "subscribeRuntimeInfo" && m !== "subscribeSettings" && !m.startsWith("cancel")), [], "generic sends no settings reads or writes");
  s.close(); t.close();

  // Channel search: the earbuds stay silent at first (a late announcement is lost); the session then asks on each candidate channel
  // and only channel 24 answers.
  const t3 = createGoogleDemoTransport("pixel-buds-pro", { channel: 24 });
  t3.device.close(); // drop the announcement
  const s3 = new GoogleSession(t3, "pixel-buds-pro");
  const sent = []; s3.on("frame", (f) => f.dir === "tx" && sent.push(f.bytes));
  s3.start();
  await sleep(2700);
  assert.ok(sent.length >= GF.PROBE_CHANNELS.length, "one read per candidate channel");
  const back = [];
  const rp = new GF.RpcParser();
  for (const b of sent.slice(0, GF.PROBE_CHANNELS.length)) back.push(...rp.push(b));
  assert.equal(s3.channel, 24, "channel 24 answered, so the session settled on it");
  assert.deepEqual(back.map((m) => m.packet.channel), GF.PROBE_CHANNELS);
  assert.ok(back.every((m) => m.packet.method === GC.METHOD.getSoftwareInfo && m.packet.type === 0));
  s3.close();
  ok("Google: gives up waiting for the announcement and asks on every candidate channel; generic model never changes anything");
}

// 24. Google catalogue
{
  const names = { "Pixel Buds Pro": "pixelbudspro", "Pixel Buds Pro 2": "pixelbudspro2", "Google Pixel Buds Pro (Aiwan)": "pixelbudspro", "Pixel Buds A-Series": "google-generic", "Pixel Buds": "google-generic" };
  for (const [n, id] of Object.entries(names)) assert.equal(modelForName(n), id, n);
  assert.equal(MODELS.pixelbudspro.scene, "google-pixel-buds-pro"); assert.equal(MODELS.pixelbudspro2.scene, "google-pixel-buds-pro2");
  for (const id of ["pixelbudspro", "pixelbudspro2", "google-generic"]) {
    const m = MODELS[id];
    assert.equal(m.driver, "google"); assert.equal(m.status, "experimental"); assert.equal(m.kind, "earbuds"); assert.equal(m.brand, "Google");
    assert.deepEqual(m.uuids, [GC.UUID.maestro]);
  }
  assert.deepEqual(MODELS.pixelbudspro2.noise.map((n) => n.value), ["anc", "ambient", "adaptive", "off"]);
  assert.deepEqual(MODELS.pixelbudspro.noise.map((n) => n.value), ["anc", "ambient", "off"]);
  assert.deepEqual(MODELS["google-generic"].noise, []);
  assert.equal(fallbackScene("pixelbudspro"), "sony-wfxm5", "earbud stand-in while the Pixel Buds scenes are not built");
  assert.deepEqual(batteryOf("pixelbudspro", { batteryL: 80, batteryR: 70, batteryCase: 50, chargingR: true }), { pct: 70, charging: true, parts: { L: 80, R: 70, C: 50 } });
  assert.equal(noiseOf("pixelbudspro2", { noise: "adaptive" }), "adaptive");
  assert.ok(matchScore("Pixel Buds Pro") === 3 && matchScore("Pixel Buds A-Series") === 2);
  assert.equal(modelForName("Px7 S3"), "px7s3");
  ok("Google catalogue (Pro, Pro 2, generic; scenes, service, noise modes)");
}

// 25. Bose messages: byte-exact against based-connect and bosectl, allow-list.
{
  const nums = (arr) => arr.map((r) => Array.from(BF.encode(r.fblock, r.func, r.op, r.payload)));
  const qc35 = BO.SPECS.qc35, nc700 = BO.SPECS.nc700, gen = BO.SPECS["bose-generic"];
  // based-connect: set_noise_cancelling = 01 06 02 01 xx (high 01, low 03, off 00); get firmware = 00 05 01 00; battery 02 02 01 00
  assert.deepEqual(nums(BO.Set.noise(qc35, "anc")), [[0x01, 0x06, 0x02, 0x01, 0x01]]);
  assert.deepEqual(nums(BO.Set.noise(qc35, "low")), [[0x01, 0x06, 0x02, 0x01, 0x03]]);
  assert.deepEqual(nums(BO.Set.noise(qc35, "off")), [[0x01, 0x06, 0x02, 0x01, 0x00]]);
  assert.deepEqual(nums([BO.Get.one("firmware")]), [[0x00, 0x05, 0x01, 0x00]]);
  assert.deepEqual(nums([BO.Get.one("battery")]), [[0x02, 0x02, 0x01, 0x00]]);
  assert.deepEqual(nums([BO.Get.one("init")]), [[0x00, 0x01, 0x01, 0x00]]);
  // based-connect: auto-off 01 04 02 01 xx (minutes); prompts 01 03 02 01 xx with 0x20 = prompts on, low bits = language
  assert.deepEqual(nums(BO.Set.autoOff(40)), [[0x01, 0x04, 0x02, 0x01, 40]]);
  assert.deepEqual(nums(BO.Set.prompts(true, 1)), [[0x01, 0x03, 0x02, 0x01, 0x21]]);
  assert.deepEqual(nums(BO.Set.prompts(false, 4)), [[0x01, 0x03, 0x02, 0x01, 0x04]]);
  // bosectl test_nc700: [1.5] SETGET payload [level, 1]; notifications [9.2] 01 00 05 02 37
  assert.deepEqual(nums(BO.Set.cnc(5)), [[0x01, 0x05, 0x02, 0x02, 0x05, 0x01]]);
  assert.deepEqual(nums(BO.Set.noise(nc700, "off")), [[0x01, 0x05, 0x02, 0x02, 0x0a, 0x01]]);
  assert.deepEqual(nums(BO.Set.noise(nc700, "anc")), [[0x01, 0x05, 0x02, 0x02, 0x00, 0x01]]);
  assert.deepEqual(nums(BO.Set.notifications()), [[0x09, 0x02, 0x02, 0x05, 0x01, 0x00, 0x05, 0x02, 0x37]]);
  assert.deepEqual(BO.Set.noise(gen, "anc"), [], "a model with no evidence gets no write");
  assert.throws(() => BO.Set.autoOff(7), /auto-off/);
  // Real replies (bosectl test_nc700 on firmware 1.8.2, based-connect's acks)
  const dec = (b, f, hex) => BO.decode({ fblock: b, func: f, payload: Uint8Array.from(Buffer.from(hex, "hex")) });
  assert.deepEqual(dec(2, 2, "4202d800").patch, { battery: 66 });
  assert.deepEqual(dec(1, 2, "004e4320373030").patch, { deviceName: "NC 700" });
  assert.deepEqual(dec(1, 5, "0b0001").patch, { cnc: 0, cncMax: 10, noise: "anc" });
  assert.deepEqual(dec(1, 5, "0b0501").patch, { cnc: 5, cncMax: 10, noise: "low" });
  assert.deepEqual(dec(1, 5, "0b0a01").patch, { cnc: 10, cncMax: 10, noise: "off" });
  assert.equal(dec(0, 5, Buffer.from("1.8.2-11524+e0f7590").toString("hex")).patch.firmware, "1.8.2-11524+e0f7590");
  assert.deepEqual(dec(1, 6, "030b").patch, { anrRaw: 3, noise: "low" });
  assert.deepEqual(dec(1, 3, "21").patch, { promptsOn: true, promptLang: 1 });
  assert.deepEqual(dec(1, 11, "0f0203").patch, { sidetone: 2 });
  assert.deepEqual(dec(1, 4, "14").patch, { autoOff: 20 });
  assert.equal(BO.decode({ fblock: 31, func: 9, payload: new Uint8Array(0) }), null);
  // Framing: a stream with two packets glued together and a stray byte
  const P = new BF.Parser();
  const out = P.push([0x02, 0x02, 0x03, 0x01, 0x52, 0x01, 0x06, 0x03, 0x02, 0x01, 0x0b]);
  assert.equal(out.length, 2); assert.deepEqual(Array.from(out[1].payload), [1, 0x0b]);
  assert.equal(P.push([0xff, 0x55, 0x02]).length, 0, "an unfinished packet waits");
  // Allow-list
  const g = (b, f, op, payload = []) => BO.guard({ fblock: b, func: f, op, payload }, qc35);
  assert.equal(g(1, 6, 2, [1]), null);
  assert.match(g(1, 6, 2, [2]), /bad noise/, "wind is never written");
  assert.match(g(1, 2, 2, [0, 0x41]), /renaming/);
  assert.match(g(4, 8, 2, [1]), /pairing mode/);
  assert.match(g(4, 1, 5, [1, 2, 3, 4, 5, 6]), /paired-device/);
  assert.match(g(4, 2, 2, []), /paired-device/);
  assert.match(g(5, 1, 2, [0]), /firmware update/);
  assert.match(g(31, 3, 5, [1, 0]), /not a message this app sends/, "the QC35 gets no START");
  assert.equal(BO.guard({ fblock: 31, func: 3, op: 5, payload: [1, 0] }, BO.SPECS.qcultra), null, "the mode switch");
  assert.match(BO.guard({ fblock: 31, func: 3, op: 5, payload: [4, 0] }, BO.SPECS.qcultra), /bad listening mode/);
  assert.match(BO.guard({ fblock: 31, func: 3, op: 2, payload: [1, 0] }, BO.SPECS.qcultra), /not a message this app sends/, "the mode is never SETGET");
  assert.match(BO.guard({ fblock: 1, func: 11, op: 2, payload: [1, 1] }, BO.SPECS.qcultra), /not changed on this model/);
  assert.deepEqual(BO.Set.noise(BO.SPECS.qc45, "ambient").map((r) => [r.fblock, r.func, r.op, ...r.payload]), [[31, 3, 5, 1, 0]]);
  assert.deepEqual(BO.decode({ fblock: 31, func: 3, payload: Uint8Array.from([0]) }).patch, { modeIndex: 0, noise: "anc" });
  assert.match(g(1, 5, 2, [1, 1]), /not changed on this model/, "the QC35 has no CNC level");
  assert.match(g(1, 4, 2, [7]), /bad auto-off/);
  assert.match(g(3, 3, 1), /not a message this app sends/);
  assert.match(BO.guard({ fblock: 1, func: 3, op: 2, payload: [0x21] }, nc700), /not changed on this model/);
  assert.match(BO.guard({ fblock: 1, func: 5, op: 2, payload: [11, 1] }, nc700), /bad noise cancelling level/);
  assert.match(BO.guard({ fblock: 9, func: 2, op: 2, payload: [1, 2, 3] }, nc700), /notification/);
  assert.match(BO.guard({ fblock: 1, func: 6, op: 1, payload: [] }, nc700), /not read on this model/);
  assert.match(BO.guard({ fblock: 1, func: 6, op: 2, payload: [1] }, gen), /not changed/);
  ok("Bose messages: based-connect and bosectl bytes, real 700 replies, writes the model has no evidence for refused");
}

// 26. Bose sessions against the simulated headphones.
{
  const settle = async (s) => { while (s.queue.length || s.timer || s.inflight) await sleep(30); await sleep(150); };
  async function exercise(id) {
    const spec = BO.SPECS[id];
    const t = createBoseDemoTransport(id);
    const s = new BoseSession(t, id);
    const logs = [];
    s.on("log", (l) => logs.push(l));
    s.start();
    for (let i = 0; i < 150 && !s.state.ready; i++) await sleep(30);
    assert.equal(s.state.ready, true, `${id} ready`);
    assert.ok(s.state.firmware && s.state.deviceName && s.state.battery > 0, `${id} reports firmware, name and battery`);
    let n = 0;
    const check = async (label, reqs, expected) => {
      s.send(reqs); await settle(s);
      for (const [k, v] of Object.entries(expected)) assert.deepEqual(s.state[k], v, `${id}: ${label} -> ${k}`);
      n++;
    };
    if (BO.supports(spec, "noise")) for (const m of [...spec.modes.slice(1), spec.modes[0]]) await check(`noise ${m}`, BO.Set.noise(spec, m), { noise: m });
    if (id === "nc700") {
      assert.equal(t.device.s.notify, true, "the 700's notification set-up was sent first");
      for (const step of [3, 10, 0]) await check(`level ${step}`, BO.Set.cnc(step), { cnc: step });
      await check("level clamps", BO.Set.cnc(99), { cnc: 10 });
    }
    if (id === "qc35") {
      assert.equal(t.device.s.inited, true, "the QC35 handshake was sent first");
      await check("prompts off", BO.Set.prompts(false, s.state.promptLang), { promptsOn: false });
      await check("prompts on", BO.Set.prompts(true, s.state.promptLang), { promptsOn: true });
      for (const v of [3, 2, 1, 0]) await check(`self voice ${v}`, BO.Set.sidetone(v), { sidetone: v });
      for (const o of BO.AUTO_OFF) await check(`auto-off ${o.value}`, BO.Set.autoOff(o.value), { autoOff: o.value });
    }
    // Forbidden messages never leave the app
    s.sendRaw(1, 2, 2, [0, 0x41, 0x42]); s.sendRaw(4, 8, 2, [1]); s.sendRaw(5, 1, 2, [1]); s.sendRaw(31, 3, 5, [1]);
    await sleep(150);
    assert.equal(logs.filter((l) => l.kind === "err").length, 4);
    assert.ok(!logs.some((l) => l.kind === "warn"), `${id}: ${logs.filter((l) => l.kind === "warn").map((l) => l.text).join("; ")}`);
    assert.deepEqual(t.device.unexpected, [], `${id}: only allow-listed messages were sent`);
    s.close(); t.close();
    return n;
  }
  const ids = ["qc35", "nc700", "qc45", "qcheadphones", "qcultra"];
  const counts = await Promise.all(ids.map(exercise));
  ok(`simulated Bose sessions: ${ids.length} models, ${counts.reduce((a, b) => a + b, 0)} settings round-tripped`);

  // A model with no evidence reads and changes nothing
  const t = createBoseDemoTransport("bose-generic");
  const s = new BoseSession(t, "bose-generic");
  const logs = []; s.on("log", (l) => logs.push(l));
  s.start(); for (let i = 0; i < 100 && !s.state.ready; i++) await sleep(30);
  assert.ok(s.state.battery > 0 && s.state.firmware);
  s.send(BO.Set.cnc(5)); s.send({ fblock: 1, func: 6, op: 2, payload: [1], label: "forced" }); await sleep(150);
  assert.equal(logs.filter((l) => l.kind === "err").length, 2);
  assert.deepEqual(t.device.received.sort(), ["0.5", "1.2", "2.2"], "generic only reads firmware, name and battery");
  s.close(); t.close();

  // The QC35 says nothing until its handshake; a session that skipped it would hear silence (the fake enforces this).
  const quiet = createBoseDemoTransport("qc35");
  const heard = []; quiet.onData((b) => heard.push(b));
  quiet.send(BF.encode(0, 5, 1)); await sleep(100);
  assert.equal(heard.length, 0, "silent before the handshake");
  quiet.send(BF.encode(0, 1, 1)); await sleep(100);
  assert.equal(heard.length, 1, "answers after the handshake");
  quiet.close();

  // A device that answers nothing: the session says so and carries on
  const mute = { kind: "demo", send() {}, onData() {}, close() {} };
  const s2 = new BoseSession(mute, "nc700");
  const l2 = []; s2.on("log", (l) => l2.push(l));
  s2.start(); await sleep(2700 * 6);
  assert.ok(l2.some((l) => /No reply/.test(l.text)), "timeouts are reported");
  s2.close();
  ok("Bose: unsupported models read only; silence before the QC35 handshake; unanswered requests time out");
}

// 27. Bose catalogue
{
  const names = {
    "Bose QC35 II": "qc35ii", "Bose QuietComfort 35 II": "qc35ii", "LE-Bose QuietComfort 35": "qc35", "Bose QC35": "qc35",
    "Bose NC 700": "nc700", "LE-NC 700": "nc700", "Bose Noise Cancelling Headphones 700": "nc700",
    "Bose QC Ultra HP": "qcultra", "Bose QuietComfort Ultra Headphones": "qcultra", "Bose QuietComfort 45": "qc45", "Bose QC45": "qc45",
    "Bose QC Headphones": "qcheadphones", "Bose QuietComfort Headphones": "qcheadphones", "Bose QuietComfort Ultra Earbuds": "bose-generic", "Bose": "bose-generic",
  };
  for (const [n, id] of Object.entries(names)) assert.equal(modelForName(n), id, n);
  for (const id of ["qc35", "qc35ii"]) assert.equal(MODELS[id].scene, "bose-qc35");
  assert.equal(MODELS.nc700.scene, "bose-nc700");
  for (const id of ["qc35", "qc35ii", "nc700", "bose-generic"]) {
    const m = MODELS[id];
    assert.equal(m.driver, "bose"); assert.equal(m.status, "experimental"); assert.equal(m.kind, "headphones"); assert.equal(m.brand, "Bose");
    assert.ok(m.uuids.includes(BO.UUID.spp) && m.uuids.includes(BO.UUID.bmap));
  }
  assert.deepEqual(MODELS["bose-generic"].uuids, [BO.UUID.bmap, BO.UUID.spp], "newer models use the BMAP record first");
  assert.deepEqual(MODELS.qc35.noise.map((n) => n.value), ["anc", "low", "off"]);
  assert.deepEqual(MODELS["bose-generic"].noise, []);
  assert.deepEqual(Object.keys(BO.SPECS).filter((k) => BO.SPECS[k].writes.size).sort(), ["nc700", "qc35", "qc45", "qcheadphones", "qcultra"], "real control only where there is evidence");
  assert.equal(fallbackScene("nc700"), "overear");
  assert.deepEqual(batteryOf("nc700", { battery: 66 }), { pct: 66, charging: false, parts: null });
  assert.equal(noiseOf("qc35", { noise: "low" }), "low");
  assert.ok(matchScore("Bose QC35 II") === 3 && matchScore("Bose QuietComfort Ultra Headphones") === 3);
  for (const id of ["qc45", "qcheadphones", "qcultra"]) assert.deepEqual(MODELS[id].noise.map((n) => n.value), ["anc", "ambient"], id);
  ok("Bose catalogue (QC35, QC35 II, 700, QC45, QC Headphones, QC Ultra, generic; scenes, services, noise modes)");
}

// 21. Nothing / CMF framing: the Ear (2) captures from bharadwaj-raju's write-up, the checksum, resynchronising.
{
  const hx = (str) => str.split(/[: ]/).map((x) => parseInt(x, 16));
  const enc = (cmd, dir, payload, seq) => NTF.hex(NTF.encode(cmd, dir, payload, { seq })).replace(/ /g, ":");
  // Requests the official app sent to an Ear (2), byte for byte (checksum included).
  assert.equal(enc(0x0f, 0xf0, [1, 7, 0], 0xcb), "55:60:01:0f:f0:03:00:cb:01:07:00:c5:af", "noise: transparency");
  assert.equal(enc(0x0f, 0xf0, [1, 5, 0], 0xcd), "55:60:01:0f:f0:03:00:cd:01:05:00:c4:47", "noise: off");
  // (The write-up lists the strength frames with other sequence bytes, but their checksums are those of sequence 0x63: its sequence bytes are stale.)
  assert.equal(enc(0x0f, 0xf0, [1, 1, 0], 0x63).slice(-5), "e6:6f", "noise: high");
  assert.equal(enc(0x0f, 0xf0, [1, 2, 0], 0x63).slice(-5), "e6:9f", "noise: mid");
  assert.equal(enc(0x0f, 0xf0, [1, 3, 0], 0x63).slice(-5), "e7:0f", "noise: low");
  assert.equal(enc(0x0f, 0xf0, [1, 4, 0], 0x63).slice(-5), "e5:3f", "noise: adaptive");
  assert.equal(enc(0x04, 0xf0, [1, 1, 0], 0x25), "55:60:01:04:f0:03:00:25:01:01:00:b2:94", "in-ear off");
  assert.equal(enc(0x04, 0xf0, [1, 1, 1], 0x26), "55:60:01:04:f0:03:00:26:01:01:01:73:10", "in-ear on");
  assert.equal(enc(0x40, 0xf0, [2, 0], 0x28), "55:60:01:40:f0:02:00:28:02:00:a7:04", "low latency off");
  assert.equal(enc(0x40, 0xf0, [1, 0], 0x27), "55:60:01:40:f0:02:00:27:01:00:97:f7", "low latency on");
  assert.equal(enc(0x03, 0xf0, [1, 2, 1, 3, 9], 0x59), "55:60:01:03:f0:05:00:59:01:02:01:03:09:de:71", "left triple pinch: next track");
  assert.equal(enc(0x1e, 0xc0, [3], 0x0c), "55:60:01:1e:c0:01:00:0c:03:98:19");
  assert.equal(enc(0x42, 0xc0, [], 0x03), "55:60:01:42:c0:00:00:03:e0:d1", "firmware read");
  // The same layout the app builds for itself: the session's builders produce those frames.
  const sp2 = NT.SPECS.nothingear2;
  const frameOf = (r, seq) => NTF.hex(NTF.encode(r.cmd, r.dir, r.payload, { control: NTF.CTRL_COUNTER, seq })).replace(/ /g, ":");
  assert.equal(frameOf(NT.Set.noise(sp2, "ambient"), 0xcb), "55:60:01:0f:f0:03:00:cb:01:07:00:c5:af");
  assert.equal(frameOf(NT.Set.noise(sp2, "anc", "adaptive"), 0x63), "55:60:01:0f:f0:03:00:63:01:04:00:e5:3f");
  assert.equal(frameOf(NT.Set.inEar(sp2, true), 0x26), "55:60:01:04:f0:03:00:26:01:01:01:73:10");
  assert.equal(frameOf(NT.Set.latency(sp2, false), 0x28), "55:60:01:40:f0:02:00:28:02:00:a7:04");
  assert.equal(frameOf(NT.Set.gesture(sp2, "L", "tap3", "next"), 0x59), "55:60:01:03:f0:05:00:59:01:02:01:03:09:de:71");
  // Replies from the same earbuds. A checksum over the whole frame; chunked and glued.
  const reply = hx("55:60:01:1e:40:06:00:0c:01:07:00:02:04:00:10:7a");
  const fw = hx("55:60:01:42:40:09:00:03:31:2e:30:2e:31:2e:31:30:31:fa:36");
  const gest = hx("55:60:01:18:40:21:00:51:08:02:01:02:08:03:01:02:09:02:01:03:08:03:01:03:08:02:01:07:16:03:01:07:16:02:01:09:01:03:01:09:01:e0:30");
  const P = new NTF.Parser();
  const got = [...P.push(reply.slice(0, 5)), ...P.push([...reply.slice(5), ...fw.slice(0, 7)]), ...P.push([...fw.slice(7), ...gest])];
  assert.equal(got.length, 3);
  assert.deepEqual(got.map((m) => [m.cmd, m.dir]), [[0x1e, 0x40], [0x42, 0x40], [0x18, 0x40]]);
  assert.equal(NT.decode(sp2, got[0]).patch.noise, "ambient");
  assert.equal(NT.decode(sp2, got[1]).patch.firmware, "1.0.1.101");
  // The gesture reply is a real capture: left double pinch = previous, triple = previous, hold = noise control (transparency / noise cancelling), ...
  assert.deepEqual(NT.decode(sp2, got[2]).patch, { gLtap2: "previous", gRtap2: "next", gLtap3: "previous", gRtap3: "previous", gLhold: "noiseAncTrans", gRhold: "noiseAncTrans", gLhold2: "off", gRhold2: "off" });
  // The ear-tip result the earbuds push has no checksum (control 0x0100): it parses too (and nothing in the app reads it).
  const [tip] = new NTF.Parser().push(hx("55:00:01:0d:e0:02:00:00:01:00"));
  assert.deepEqual([tip.cmd, tip.dir, tip.payload], [0x0d, 0xe0, [1, 0]]);
  // A bad checksum is reported and the parser finds the next frame; garbage before a frame is skipped.
  const bad = [...reply]; bad[10] ^= 0xff;
  const res = new NTF.Parser().push([0x00, 0x13, ...bad, ...fw]);
  assert.ok(res.some((m) => m.error === "bad checksum") && res.some((m) => m.cmd === 0x42), "resynchronises after a bad frame");
  // The CMF Buds Pro 2 can checksum only the payload of an answer.
  const pay = [0x01, 0x07, 0x00];
  const c = NTF.crc16(pay);
  const odd = [0x55, 0x60, 0x01, 0x1e, 0x40, 0x03, 0x00, 0x04, ...pay, c & 0xff, c >> 8];
  assert.ok(new NTF.Parser().push(odd).some((m) => m.error), "refused by default");
  assert.equal(new NTF.Parser({ payloadCrc: true }).push(odd)[0].cmd, 0x1e);
  // Fixed-sequence models (Ear (1), Ear (2), CMF Buds 2, Pro 2) use control 0x0120 and sequence 0.
  const fixed = NTF.encode(0x07, 0xc0, [], { control: NTF.CTRL_FIXED, seq: 0 });
  assert.deepEqual(Array.from(fixed.slice(0, 8)), [0x55, 0x20, 0x01, 0x07, 0xc0, 0, 0, 0]);
  ok("Nothing framing: Ear (2) captures byte for byte, checksum, chunked parsing, resynchronising, payload-only checksum");
}

// 22. Nothing decoders and builders: battery, custom equaliser, ultra bass, gestures.
{
  const sp = NT.SPECS.nothingeara;
  const F = (dir, cmd, payload) => ({ dir, cmd, payload, seq: 0 });
  // Battery: count, then (id, value) pairs; 0x80 is charging; left 2, right 3, case 4. Only the parts reported change.
  assert.deepEqual(NT.decode(sp, F(0x40, 0x07, [3, 2, 87, 3, 0x80 | 60, 4, 62])).patch, { batteryL: 87, chargingL: false, batteryR: 60, chargingR: true, batteryCase: 62, chargingCase: false });
  assert.deepEqual(NT.decode(sp, F(0xe0, 0x01, [2, 2, 80, 3, 79])).patch, { batteryL: 80, chargingL: false, batteryR: 79, chargingR: false }, "no case in the message: the case level is not touched");
  assert.deepEqual(NT.decode(sp, F(0x40, 0x07, [1, 2, 0x7f])).patch, {}, "an impossible level is ignored");
  // Noise control: values 1 high, 2 mid, 3 low, 4 adaptive, 5 off, 7 transparency; the notification has the same payload.
  const nz = (b) => NT.decode(sp, F(0xe0, 0x03, [1, b, 0])).patch;
  assert.deepEqual(nz(1), { noise: "anc", ancLevel: "high" }); assert.deepEqual(nz(4), { noise: "anc", ancLevel: "adaptive" });
  assert.deepEqual(nz(5), { noise: "off" }); assert.deepEqual(nz(7), { noise: "ambient" }); assert.deepEqual(nz(9), {});
  // Custom equaliser: 53 bytes, pre-gain = minus the highest boost, bands sent mid, treble, bass with their frequencies and Q.
  const ce = NT.Set.customEq(sp, [4, -2, 6]);
  assert.equal(ce.length, 2); assert.deepEqual(ce[0].payload, [4, 0], "the Custom preset is selected first (legacy code 4)");
  assert.equal(ce[1].payload.length, 53);
  const dv = new DataView(Uint8Array.from(ce[1].payload).buffer);
  assert.equal(ce[1].payload[0], 3); assert.equal(dv.getFloat32(1, true), -6);
  assert.deepEqual([ce[1].payload[5], dv.getFloat32(6, true), dv.getFloat32(10, true)], [1, -2, 980]);
  assert.deepEqual([ce[1].payload[18], dv.getFloat32(19, true), dv.getFloat32(23, true)], [2, 6, 6900]);
  assert.deepEqual([ce[1].payload[31], dv.getFloat32(32, true), dv.getFloat32(36, true)], [0, 4, 140]);
  assert.ok(ce[1].payload.slice(44).every((b) => b === 0), "the last nine bytes are zero");
  assert.deepEqual(NT.decode(sp, F(0x40, 0x44, ce[1].payload)).patch, { customEq: [4, -2, 6] });
  assert.deepEqual(NT.Set.customEq(sp, [99, -99, 0])[1].payload.slice(0, 5), [3, 0x00, 0x00, 0xc0, 0xc0], "values clamp to 6 dB (pre-gain -6)");
  // Ultra bass: [on, level * 2], level 1 to 5.
  assert.deepEqual(NT.Set.bass(sp, true, 5).payload, [1, 10]); assert.deepEqual(NT.Set.bass(sp, false, 0).payload, [0, 2]);
  assert.deepEqual(NT.decode(sp, F(0x40, 0x4e, [1, 6])).patch, { bassOn: true, bassLevel: 3 });
  // Equaliser: the legacy form (codes 0 to 4) and the styles form (0 to 7), only the codes a model lists.
  assert.deepEqual(NT.Set.eqPreset(sp, 2), { cmd: 0x10, dir: 0xf0, payload: [2, 0], label: "equaliser", key: "eq" });
  assert.deepEqual(NT.Set.eqPreset(NT.SPECS.cmfbuds2, 3), { cmd: 0x1d, dir: 0xf0, payload: [3, 0], label: "equaliser", key: "eq" });
  assert.deepEqual(NT.Set.eqPreset(sp, 9), [], "a code the model does not list is not built");
  assert.deepEqual(NT.Set.eqPreset(NT.SPECS.nothingear2, 1), [], "a model without an equaliser has no builder");
  // Gestures: a slot, an allowed action; Ear (1) only allows two actions per slot.
  assert.deepEqual(NT.Set.gesture(sp, "R", "hold", "assistant").payload, [1, 3, 1, 7, 0x0b]);
  assert.deepEqual(NT.Set.gesture(NT.SPECS.nothingear1, "L", "tap2", "next"), [], "the Ear (1) has no double-pinch setting");
  assert.deepEqual(NT.Set.gesture(NT.SPECS.nothingear1, "L", "tap3", "next"), [], "...and its left triple pinch only takes none or previous");
  assert.ok(NT.Set.gesture(NT.SPECS.nothingear1, "L", "tap3", "previous").payload);
  assert.deepEqual(NT.Set.noise(NT.SPECS.cmfbuds2, "anc", "adaptive").payload, [1, 1, 0], "a level the model lacks falls back to its first");
  assert.deepEqual(NT.Set.noise(NT.SPECS.cmfbuds2a, "off").payload, [1, 5, 0]);
  assert.deepEqual(NT.Set.noise(NT.SPECS.nothingstick, "anc"), [], "no noise control on the Ear (stick)");
  assert.deepEqual(NT.Set.noise(NT.SPECS.cmfbuds, "anc"), [], "read-only models build no writes");
  ok("Nothing decoders and builders: battery, noise values, custom equaliser, ultra bass, equaliser forms, gestures");
}

// 23. Nothing allow-list: nothing outside the known reads and writes is ever sent.
{
  const t = createNothingDemoTransport("nothingeara");
  const s = new NothingSession(t, "nothingeara");
  const logs = [];
  s.on("log", (l) => logs.push(l));
  s.start();
  await sleep(700);
  const before = t.device.received.length;
  const refused = [
    [0x02, 0xf0, [1]], [0x44, 0xf0, [1, 3]], [0x14, 0xf0, [1]], [0x0a, 0xc0, []], [0x1c, 0xf0, [2]], [0x29, 0xf0, [2]], [0x11, 0xf0, [1]], [0x06, 0xc0, []],
    [0xaa, 0xf0, [1]], [0x00, 0xf0, []], [0x07, 0xc0, [1]], [0x4f, 0xc0, []], [0x52, 0xf0, [1]], [0x01, 0x40, []], [0x0f, 0xe0, [1, 5, 0]],
  ];
  for (const [cmd, dir, payload] of refused) s.sendRaw(cmd, dir, payload);
  await sleep(300);
  assert.equal(t.device.received.length, before, "the simulated earbuds received nothing from the refused messages");
  assert.equal(logs.filter((l) => l.kind === "err").length, refused.length);
  assert.deepEqual(t.device.unexpected, []);
  s.close(); t.close();
  // A read-only model also refuses every write, even a documented one.
  const t2 = createNothingDemoTransport("cmfbuds");
  const s2 = new NothingSession(t2, "cmfbuds");
  const logs2 = [];
  s2.on("log", (l) => logs2.push(l));
  s2.start(); await sleep(700);
  const n2 = t2.device.received.length;
  s2.send(NT.Set.noise(NT.SPECS.nothingear2, "off")); s2.send(NT.Set.inEar(NT.SPECS.nothingear2, false)); s2.send(NT.Set.latency(NT.SPECS.nothingear2, true));
  s2.sendRaw(0x0f, 0xf0, [1, 5, 0]); s2.sendRaw(0x04, 0xf0, [1, 1, 0]); s2.sendRaw(0x1f, 0xc0, []);
  await sleep(300);
  assert.equal(t2.device.received.length, n2); assert.equal(logs2.filter((l) => l.kind === "err").length, 6, "all six refused: three writes built for another model, two raw writes, one read the model does not have");
  assert.deepEqual(t2.device.unexpected, []);
  s2.close(); t2.close();
  ok("Nothing: find my earbuds, fit test, codec, device info, unknown ids and every write on a read-only model are refused");
}

// 24. Nothing: a full session per model, round-tripping every setting the model may change.
{
  const settle = async (s) => { while (s.queue.length || s.timer) await sleep(30); await sleep(380); };
  async function exercise(id) {
    const spec = NT.SPECS[id];
    const t = createNothingDemoTransport(id);
    const s = new NothingSession(t, id);
    const logs = [];
    s.on("log", (l) => logs.push(l));
    s.start();
    for (let i = 0; i < 120 && !s.state.ready; i++) await sleep(30);
    assert.equal(s.state.ready, true, `${id} ready`);
    assert.ok(s.state.firmware && s.state.batteryL > 0 && s.state.batteryR > 0, `${id} reports firmware and both buds`);
    assert.equal(s.state.batteryCase, 62, `${id} reports the case`);
    let n = 0;
    const check = async (label, reqs, expected) => {
      s.send(reqs); await settle(s);
      for (const [k, v] of Object.entries(expected)) assert.deepEqual(s.state[k], v, `${id}: ${label} -> ${k}`);
      n++;
    };
    if (NT.canWrite(spec, "noise")) {
      for (const lv of spec.levels) await check(`noise cancelling ${lv}`, NT.Set.noise(spec, "anc", lv), { noise: "anc", ancLevel: lv });
      if (spec.transparency) await check("transparency", NT.Set.noise(spec, "ambient"), { noise: "ambient" });
      await check("off", NT.Set.noise(spec, "off"), { noise: "off" });
    }
    if (NT.canWrite(spec, "inEar")) { await check("in-ear off", NT.Set.inEar(spec, false), { inEar: false }); await check("in-ear on", NT.Set.inEar(spec, true), { inEar: true }); }
    if (NT.canWrite(spec, "latency")) { await check("low latency on", NT.Set.latency(spec, true), { latency: true }); await check("low latency off", NT.Set.latency(spec, false), { latency: false }); }
    if (NT.canWrite(spec, "eq")) for (const p of spec.presets.filter((x) => !x.custom)) await check(`preset ${p.label}`, NT.Set.eqPreset(spec, p.code), { eqPreset: p.code });
    if (NT.canWrite(spec, "customEq")) await check("custom equaliser", NT.Set.customEq(spec, [3, -1, 5]), { customEq: [3, -1, 5], eqPreset: NT.customPreset(spec) });
    if (NT.canWrite(spec, "bass")) { await check("ultra bass on", NT.Set.bass(spec, true, 4), { bassOn: true, bassLevel: 4 }); await check("ultra bass off", NT.Set.bass(spec, false, 4), { bassOn: false }); }
    if (NT.canWrite(spec, "spatial")) { await check("spatial on", NT.Set.spatial(spec, true), { spatial: true }); await check("spatial off", NT.Set.spatial(spec, false), { spatial: false }); }
    if (NT.canWrite(spec, "gestures")) {
      for (const g of spec.gestures) {
        const acts = NT.actionsFor(spec, g.side, g.type);
        const pick = acts[acts.length - 1].key;
        await check(`gesture ${g.side}${g.type} -> ${pick}`, NT.Set.gesture(spec, g.side, g.type, pick), { [NT.gestureKey(g.side, g.type)]: pick });
      }
    }
    if (spec.readOnly) {
      s.send(NT.Set.noise(NT.SPECS.nothingeara, "anc")); s.sendRaw(0x0f, 0xf0, [1, 5, 0]);
      await sleep(200);
      assert.ok(logs.filter((l) => l.kind === "err").length >= 1, `${id}: writes refused`);
    } else {
      assert.ok(!logs.some((l) => l.kind === "warn" || l.kind === "err"), `${id}: ${logs.filter((l) => l.kind === "warn" || l.kind === "err").map((l) => l.text).join("; ")}`);
      assert.ok(n >= 2, `${id}: exercised ${n}`);
    }
    // a notification from the earbuds (a button press, the case opening) updates the app
    t.device.s.noiseCode = 7; t.device.notify(0x03, [1, 7, 0]);
    t.device.s.battery[2] = 55; t.device.notify(0x01, [1, 2, 55]);
    await sleep(120);
    if (NT.hasNoise(spec)) assert.equal(s.state.noise, "ambient", `${id}: noise notification`);
    assert.equal(s.state.batteryL, 55, `${id}: battery notification`);
    assert.deepEqual(t.device.unexpected, [], `${id}: only allow-listed messages were sent`);
    s.close(); t.close();
    return n;
  }
  const ids = Object.keys(NT.SPECS);
  const counts = await Promise.all(ids.map(exercise));
  ok(`simulated Nothing / CMF sessions: ${ids.length} models, ${counts.reduce((a, b) => a + b, 0)} settings round-tripped`);
}

// 25. Nothing catalogue: names, scenes, fallbacks, which models get real control.
{
  const expect = {
    "Nothing ear (1)": "nothingear1", "Nothing Ear (2)": "nothingear2", "Nothing ear (a)": "nothingeara", "Nothing Ear": "nothingear2024", "Ear (2024)": "nothingear2024",
    "Nothing Ear (stick)": "nothingstick", "Nothing Ear (open)": "nothingopen", "CMF Buds Pro 2": "cmfbudspro2", "CMF Buds Pro": "cmfbudspro", "CMF Buds 2 Plus": "cmfbuds2plus",
    "CMF Buds 2a": "cmfbuds2a", "CMF Buds 2": "cmfbuds2", "CMF Buds": "cmfbuds", "Nothing Ear (3)": "nothingear3", "Nothing Ear (3a)": "nothingear3a", "CMF Neckband Pro": "nothing-generic",
    "Galaxy Buds2 Pro (1234)": "galaxybuds2pro", "Pixel Buds Pro": "pixelbudspro",
  };
  for (const [name, id] of Object.entries(expect)) assert.equal(modelForName(name), id, name);
  const nts = Object.values(MODELS).filter((m) => m.driver === "nothing");
  assert.equal(nts.length, Object.keys(NT.SPECS).length);
  for (const m of nts) {
    assert.equal(m.status, "experimental"); assert.equal(m.preview, true); assert.equal(m.kind, "earbuds");
    assert.deepEqual(m.uuids, [NT.UUID]); assert.ok(NT.SCENES.includes(m.scene), m.id + " scene " + m.scene);
    assert.equal(fallbackSceneFor(m.id), "sony-wfxm5");
    assert.equal(m.name, NT.SPECS[m.id].name); assert.equal(m.readOnly, NT.SPECS[m.id].readOnly || undefined);
    assert.equal(m.noise.length > 0, NT.hasNoise(NT.SPECS[m.id]), m.id + " noise options");
  }
  assert.deepEqual(nts.filter((m) => m.readOnly).map((m) => m.id).sort(), ["cmfbuds", "cmfbudspro", "nothing-generic", "nothingear2024"]);
  assert.deepEqual(MODELS.nothingstick.noise, []); assert.deepEqual(MODELS.nothingopen.noise, []);
  assert.deepEqual(MODELS.cmfbuds2.noise.map((n) => n.value), ["anc", "ambient", "off"]);
  assert.equal(MODELS.nothingear1.brand, "Nothing"); assert.equal(MODELS.cmfbuds2.brand, "CMF");
  assert.equal(matchScore("Nothing Ear (2)"), 3); assert.equal(matchScore("Nothing Ear (3)"), 3); assert.equal(matchScore("CMF Neckband Pro"), 2);
  assert.deepEqual(batteryOf("nothingeara", { batteryL: 80, batteryR: 70, batteryCase: 50, chargingR: true }), { pct: 70, charging: true, parts: { L: 80, R: 70, C: 50 } });
  assert.equal(noiseOf("nothingeara", { noise: "ambient" }), "ambient");
  assert.equal(NT.UUID, DRIVERS.nothing.uuids[0]);
  ok(`Nothing / CMF catalogue (${nts.length} entries, names, scenes, read-only models)`);
}


// 21. More Sony models: the older MDR dialect (v1), per-model capability lists, and the "never send" rules.
{
  // v1 builders, checked against the layouts Gadgetbridge's SonyProtocolImplV1 sends.
  assert.deepEqual(V1.SetV1.noise({ mode: "anc", level: 10, voice: false, wind: true }).payload, [0x68, 0x02, 0x11, 0x02, 0x02, 0x01, 0x00, 0x00]);
  assert.deepEqual(V1.SetV1.noise({ mode: "wind", level: 10, voice: false, wind: true }).payload, [0x68, 0x02, 0x11, 0x02, 0x01, 0x01, 0x00, 0x00]);
  assert.deepEqual(V1.SetV1.noise({ mode: "ambient", level: 14, voice: true, wind: true }).payload, [0x68, 0x02, 0x11, 0x02, 0x00, 0x01, 0x01, 0x0e]);
  assert.deepEqual(V1.SetV1.noise({ mode: "anc", level: 3, voice: false, wind: false }).payload, [0x68, 0x02, 0x11, 0x00, 0x01, 0x01, 0x00, 0x00]);
  assert.deepEqual(V1.SetV1.noise({ mode: "off", level: 5, voice: false, wind: false }).payload, [0x68, 0x02, 0x00, 0x00, 0x00, 0x01, 0x00, 0x05]);
  assert.deepEqual(V1.SetV1.eqPreset(0x16).payload, [0x58, 0x01, 0x16, 0x00]);
  assert.deepEqual(V1.SetV1.eqBands(2, [0, 1, -1, 10, -10]).payload, [0x58, 0x01, 0xff, 0x06, 12, 10, 11, 9, 20, 0]);
  assert.deepEqual(V1.SetV1.touch(true).payload, [0xd8, 0xd2, 0x01, 0x01]);
  assert.deepEqual(V1.SetV1.dsee(true).payload, [0xe8, 0x02, 0x00, 0x01]);
  assert.deepEqual(V1.SetV1.quality(true).payload, [0xe8, 0x01, 0x00, 0x00]);
  assert.deepEqual(V1.SetV1.autoOff(V1.autoOffCodeV1("1h")).payload, [0xf8, 0x04, 0x01, 0x02, 0x02]);
  assert.deepEqual(V1.SetV1.buttons(0x00, 0x20).payload, [0xf8, 0x06, 0x02, 0x00, 0x20]);
  assert.deepEqual(V1.SetV1.voiceGuide(true).payload, [0x48, 0x01, 0x01, 0x01]);
  assert.deepEqual(V1.GetV1.battery(1).payload, [0x10, 0x01]);
  // v1 decoders
  assert.deepEqual(decode(MT.CMD1, [0x11, 0x00, 0x50, 0x01], { protocol: "v1" }).patch, { battery: 80, charging: true });
  assert.deepEqual(decode(MT.CMD1, [0x11, 0x01, 0x64, 0x00, 0x5a, 0x01], { protocol: "v1" }).patch, { batteryL: 100, batteryR: 90, chargingL: false, chargingR: true, battery: 90, charging: true });
  assert.equal(decode(MT.CMD1, [0x19, 0x00, 0x10], { protocol: "v1" }).patch.codec, "LDAC");
  const n1 = decode(MT.CMD1, [0x67, 0x02, 0x01, 0x02, 0x01, 0x01, 0x01, 0x0c], { protocol: "v1" }).patch;
  assert.equal(n1.noiseMode, "wind"); assert.equal(n1.focusVoice, true); assert.equal(n1.ambientLevel, 12);
  assert.equal(decode(MT.CMD1, [0x67, 0x02, 0x01, 0x00, 0x01, 0x01, 0x00, 0x00], { protocol: "v1" }).patch.noiseMode, "anc");
  assert.equal(decode(MT.CMD1, [0x69, 0x02, 0x00, 0x02, 0x00, 0x01, 0x00, 0x00], { protocol: "v1" }).patch.noiseMode, "off");
  const e1 = decode(MT.CMD1, [0x57, 0x01, 0xa0, 0x06, 12, 10, 11, 9, 20, 0], { protocol: "v1" }).patch;
  assert.equal(e1.eqPreset, 0xa0); assert.equal(e1.eqBass, 2); assert.deepEqual(e1.eqBands, [0, 1, -1, 10, -10]);
  assert.deepEqual(decode(MT.CMD1, [0xd7, 0xd2, 0x01, 0x01], { protocol: "v1" }).patch, { touchPanel: true });
  assert.deepEqual(decode(MT.CMD1, [0xe7, 0x02, 0x00, 0x01], { protocol: "v1" }).patch, { dsee: true });
  assert.deepEqual(decode(MT.CMD1, [0xe7, 0x01, 0x00, 0x01], { protocol: "v1" }).patch, { preferQuality: false });
  assert.deepEqual(decode(MT.CMD1, [0xf7, 0x04, 0x01, 0x10, 0x00], { protocol: "v1" }).patch, { autoOff: "takenOff" });
  assert.deepEqual(decode(MT.CMD2, [0x47, 0x01, 0x01, 0x00], { protocol: "v1" }).patch, { voiceGuide: false });
  assert.equal(decode(MT.CMD1, [0x01, 0x00, 0x40, 0x10]).patch.protocol, "v1"); // 4-byte init reply
  // v2 earbud battery (each bud, case) and button modes
  assert.deepEqual(decode(MT.CMD1, [0x23, 0x09, 0x50, 0x00, 0x4b, 0x01]).patch, { batteryL: 80, batteryR: 75, chargingL: false, chargingR: true, battery: 75, charging: true });
  assert.deepEqual(decode(MT.CMD1, [0x23, 0x0a, 0x28, 0x00]).patch, { batteryCase: 40, chargingCase: false });
  assert.deepEqual(decode(MT.CMD1, [0xf7, 0x03, 0x02, 0x35, 0x20]).patch, { buttonL: 0x00, buttonR: 0x20 });
  assert.deepEqual(Set.buttons(0x35, 0x20).payload, [0xf8, 0x03, 0x02, 0x35, 0x20]);
  assert.deepEqual(Set.noise({ mode: "wind", level: 0, voice: false, variant: 0x17, wind: true }).payload, [0x68, 0x17, 0x01, 0x01, 0x00, 0x03, 0x00, 0x00]);
  assert.deepEqual(Set.noise({ mode: "anc", level: 0, voice: false, variant: 0x17, wind: false }).payload, [0x68, 0x17, 0x01, 0x01, 0x00, 0x00, 0x00]);

  // Every spec names a model in the catalogue, with a consistent shape.
  for (const [id, sp] of Object.entries(SONY_SPECS)) {
    assert.ok(MODELS[id], id + " is in the catalogue");
    assert.equal(MODELS[id].driver, "sony"); assert.equal(MODELS[id].status, "experimental");
    assert.ok(["v1", "v2"].includes(sp.dialect)); assert.ok(["single", "dual", "dual2"].includes(sp.battery));
    assert.equal(MODELS[id].kind === "earbuds", sp.battery !== "single", id + " kind matches battery");
    assert.equal(!!MODELS[id].readOnly, !!sp.readOnly);
    assert.ok(sp.readOnly ? sp.caps.length === 0 : sp.caps.length > 0);
  }
  assert.equal(sonyHas("xm6", "s2c"), true, "models without a spec keep every setting");
  for (const id of ["xm6", "xm5", "sony-generic"]) for (const c of ["nonc", "wind", "buttons", "surround", "position"]) assert.equal(sonyHas(id, c), false, `${id} must not show ${c}`);
  assert.equal(sonyHas("xm3", "s2c"), false); assert.equal(sonyHas("wfc510", "noise"), true); assert.equal(sonyHas("wfc510", "nonc"), true);
  assert.deepEqual(MODELS.wfc510.noise.map((n) => n.value), ["ambient", "off"]);
  assert.deepEqual(MODELS.wfc500.noise, []);
  assert.equal(sonySpecOf("sony-generic"), null);

  // Runs a session against a simulated model; returns the session, the bytes sent and the log.
  const run = async (id, drive = () => {}, ms = 2200) => {
    const t = createDemoTransport(id);
    const s = new Session(t, id);
    const logs = [], sent = [];
    s.on("log", (l) => logs.push(l));
    s.on("frame", (f) => { if (f.dir === "tx" && f.bytes) sent.push(Array.from(new FrameParser().push(f.bytes)[0].payload)); });
    await s.start();
    await new Promise((r) => setTimeout(r, ms));
    await drive(s);
    return { s, t, logs, sent };
  };
  const quiet = (logs) => assert.ok(!logs.some((l) => l.kind === "warn" || l.kind === "err" || l.kind === "rx-unknown"), logs.filter((l) => !["rx", "tx"].includes(l.kind)).map((l) => l.text).join("\n"));
  // Never sent, whatever the dialect: reboot / system control (0x98), factory reset (0xf8 0x09), firmware and anything outside the lists.
  const NEVER = (p) => p[0] === 0x98 || (p[0] === 0xf8 && p[1] === 0x09) || p[0] === 0x96 || p[0] === 0xb8;

  // WH-1000XM3 (v1): every setting its table lists, read back from the simulated headset.
  {
    const { s, t, logs, sent } = await run("xm3", async (s) => {
      s.send(V1.SetV1.noise({ mode: "ambient", level: 7, voice: true, wind: true }));
      s.send(V1.SetV1.eqPreset(0x16));
      s.send(V1.SetV1.touch(false));
      s.send(V1.SetV1.dsee(false));
      s.send(V1.SetV1.quality(false));
      s.send(V1.SetV1.ncButton(0x01));
      s.send(V1.SetV1.surround(0x02));
      s.send(V1.SetV1.position(0x03));
      s.send(V1.SetV1.autoOff(V1.autoOffCodeV1("30m")));
      s.send(V1.SetV1.voiceGuide(false));
      await new Promise((r) => setTimeout(r, 1400));
      s.send(V1.GetV1.eq());
      await new Promise((r) => setTimeout(r, 300));
    });
    assert.equal(s.state.protocol, "v1"); assert.equal(s.state.firmware, "4.5.2"); assert.equal(s.state.codec, "AAC"); assert.equal(s.state.battery, 88);
    assert.equal(s.state.noiseMode, "ambient"); assert.equal(s.state.ambientLevel, 7); assert.equal(s.state.focusVoice, true); assert.equal(s.state.noiseWind, true);
    assert.equal(s.state.eqPreset, 0x16); assert.equal(s.state.touchPanel, false); assert.equal(s.state.dsee, false); assert.equal(s.state.preferQuality, false);
    assert.equal(s.state.ncButtonFn, 1); assert.equal(s.state.surround, 2); assert.equal(s.state.soundPosition, 3); assert.equal(s.state.autoOff, "30m"); assert.equal(s.state.voiceGuide, false);
    assert.deepEqual(s.state.autoOffOptions, [0x11, 0x00, 0x01, 0x02, 0x03]);
    s.send(V1.SetV1.eqBands(3, [1, 2, 3, 4, 5]));
    await new Promise((r) => setTimeout(r, 500));
    assert.equal(s.state.eqBass, 3); assert.deepEqual(s.state.eqBands, [1, 2, 3, 4, 5]);
    quiet(logs);
    assert.ok(sent.every((p) => V1.SENDABLE_V1.includes(p[0]) || p[0] === 0x0e), "only allow-listed v1 messages: " + sent.map((p) => p[0].toString(16)).join(","));
    assert.ok(!sent.some(NEVER));
    // asked only for what the XM3 has: no Speak-to-Chat, quick access, multipoint or case battery
    assert.ok(!sent.some((p) => p[0] === 0xf6 && p[1] === 0x05) && !sent.some((p) => p[0] === 0x10 && p[1] === 0x02));
    t.close();
  }
  // WF-1000XM3 (v1 earbuds): each bud, the case, button modes, pause when taken off.
  {
    const { s, t, logs } = await run("wfxm3", async (s) => {
      s.send(V1.SetV1.buttons(0x20, 0x10));
      s.send(V1.SetV1.pauseOff(false));
      s.send(V1.SetV1.autoOff(V1.autoOffCodeV1("takenOff")));
      await new Promise((r) => setTimeout(r, 900));
    });
    assert.equal(s.state.protocol, "v1"); assert.equal(s.state.batteryL, 91); assert.equal(s.state.batteryR, 90); assert.equal(s.state.batteryCase, 70); assert.equal(s.state.battery, 90);
    assert.equal(s.state.buttonL, 0x20); assert.equal(s.state.buttonR, 0x10); assert.equal(s.state.pauseOff, false); assert.equal(s.state.autoOff, "takenOff");
    assert.deepEqual(batteryOf("wfxm3", s.state).parts, { L: 91, R: 90, C: 70 });
    quiet(logs); t.close();
  }
  // v2 models: each asks only for what its table lists, and answers in its own layout.
  for (const id of ["xm4", "wfxm4", "wfxm5", "linkbudss", "linkbuds", "ultwear", "ch720n", "wfc700n", "wfc710n", "wfc510", "wfc500"]) {
    const sp = sonySpecOf(id);
    const { s, t, logs, sent } = await run(id, async (s) => {
      if (sp.caps.includes("noise")) s.send(Set.noise({ mode: sp.caps.includes("nonc") ? "ambient" : "anc", level: 9, voice: true, variant: s.state.noiseVariant, wind: s.state.noiseWind }));
      if (sp.caps.includes("eqFull")) s.send(Set.eqBands(1, [1, 2, 3, 4, 5], 0xa0, s.state.eqStep));
      if (sp.caps.includes("buttons")) s.send(Set.buttons(0x20, 0x10));
      await new Promise((r) => setTimeout(r, 900));
    });
    assert.equal(s.state.protocol, "v2", id); assert.equal(s.state.firmware, "3.1.5");
    if (sp.battery !== "single") { assert.equal(s.state.batteryL, 82, id); assert.equal(s.state.batteryR, 79, id); if (sp.case) assert.equal(s.state.batteryCase, 64, id); }
    else assert.equal(s.state.battery, 84, id);
    if (sp.caps.includes("noise")) { assert.equal(s.state.noiseVariant, sp.ncVariant || 0x19, id); assert.equal(s.state.noiseMode, sp.caps.includes("nonc") ? "ambient" : "anc", id); assert.equal(s.state.ambientLevel, 9, id); assert.equal(s.state.focusVoice, true, id); }
    if (sp.caps.includes("eqFull")) { assert.equal(s.state.eqBass, 1, id); assert.deepEqual(s.state.eqBands, [1, 2, 3, 4, 5], id); }
    if (sp.caps.includes("buttons")) { assert.equal(s.state.buttonL, 0x20, id); assert.equal(s.state.buttonR, 0x10, id); }
    quiet(logs);
    assert.ok(!sent.some(NEVER), id);
    // only the queries the model's table has: nothing for Speak-to-Chat, touch slots or quick access unless listed
    assert.equal(sent.some((p) => p[0] === 0xf6 && p[1] === 0x0c), sp.caps.includes("s2c"), id + " speak-to-chat query");
    assert.equal(sent.some((p) => p[0] === 0xd0), sp.caps.includes("touch") || sp.caps.includes("multipoint") || sp.caps.includes("captureVoice"), id + " setting slot query");
    assert.equal(sent.some((p) => p[0] === 0xf6 && p[1] === 0x0d), sp.caps.includes("quick"), id + " quick access query");
    t.close();
  }
  // Wind noise reduction round-trips on the models that have it.
  {
    const { s, t } = await run("xm4", async (s) => { s.send(Set.noise({ mode: "wind", level: 0, voice: false, variant: s.state.noiseVariant, wind: s.state.noiseWind })); await new Promise((r) => setTimeout(r, 500)); });
    assert.equal(s.state.noiseMode, "wind"); assert.equal(s.state.noiseWind, true); t.close();
  }
  // Read-only models: handshake, firmware, codec and battery. Nothing else is ever sent.
  for (const id of ["xb910n", "linkbudsopen", "linkbudsfit"]) {
    const { s, t, logs, sent } = await run(id, async () => {}, 1200);
    assert.equal(s.state.protocol, "v2");
    assert.ok(s.state.battery != null || s.state.batteryL != null, id + " reads its battery");
    assert.ok(sent.every((p) => [0x00, 0x04, 0x12, 0x22].includes(p[0])), id + ": " + sent.map((p) => p[0].toString(16)).join(","));
    quiet(logs); t.close();
    assert.ok(MODELS[id].readOnly);
  }
  // A v1 headset that is not in the table (or has no model id) is only read, never written.
  {
    const t = createDemoTransport("xm3"); const s = new Session(t); const sent = [];
    s.on("frame", (f) => { if (f.dir === "tx" && f.bytes) sent.push(Array.from(new FrameParser().push(f.bytes)[0].payload)); });
    await s.start(); await new Promise((r) => setTimeout(r, 1500));
    assert.equal(s.state.protocol, "v1"); assert.ok(sent.every((p) => p[0] === 0x00 || p[0] === 0x04), "no settings queries without a table");
    t.close();
  }
  assert.ok(![0x98, 0x96, 0xb8].some((b) => V1.SENDABLE_V1.includes(b)), "the v1 allow-list has no system-control, reboot or reset message");
  ok(`Sony: v1 dialect (XM3, WF-XM3), ${Object.keys(SONY_SPECS).length} model tables, read-only models and the never-send rules`);
}

// soundcore: per-model layouts (Liberty 4, Life Q30/Q35), demo-only models and the never-send rules.
{
  // A3953 (Liberty 4): OpenSCQ30's real capture decodes to the values its own test asserts.
  const a = decodeA3953(SAMPLE_A3953);
  assert.equal(a.firmwareL, "03.23"); assert.equal(a.firmwareR, "03.23"); assert.equal(a.serial, "3953000000000000");
  assert.equal(a.ambient, "normal"); assert.equal(a.windNoise, true);
  assert.deepEqual(a.cycle, { nc: true, transparency: true, normal: false });
  assert.equal(a.wearingDetection, true); assert.equal(a.caseBattery, 5); assert.equal(a.batteryL, 5);
  assert.equal(a.ldac, false); assert.equal(a.autoOff, true); assert.equal(a.autoOffCode, 2);
  assert.equal(a.wearingTone, true); assert.equal(a.lowBatteryPrompt, true); assert.equal(a.ambientPrompt, true);
  assert.equal(a.dualConnections, false); assert.equal(a.hearIdInit, false);
  assert.deepEqual(a.eqBands, Array(8).fill(0)); assert.equal(a.eqBandsR, null); assert.equal(a.eqPreset, 0);
  // the same capture with byte 121 = 0 / 1 is noise cancelling / transparency (OpenSCQ30's other two tests)
  for (const [v, mode] of [[0, "nc"], [1, "transparency"]]) {
    const b = [...SAMPLE_A3953]; b[A3953_OFF.modes] = v;
    assert.equal(decodeA3953(b).ambient, mode);
  }
  assert.throws(() => decodeA3953(SAMPLE_A3953.slice(0, 50)), /too short/);
  // sound-mode write: 6 bytes, unexposed bytes preserved, mode and wind rewritten
  assert.deepEqual(modes6Body({ ...a, ambient: "transparency", windNoise: false }), [1, 0x30, 0, 0, 0, 1]);
  // EQ write: [03 87], 113 bytes, "Hear ID not set up" marker 255 255, custom id fe fe, DRC copy at the end
  const eq = eqBodyA3953(0xfefe, [60, -60, 60, -60, 60, -60, 60, -60], a.hearId, a.hearIdInit);
  assert.equal(eq.length, 2 + 2 + 20 + 2 + 1 + 20 + 4 + 1 + 20 + 20 + 1);
  assert.deepEqual(eq.slice(0, 2), [0xfe, 0xfe]); assert.deepEqual(eq.slice(4, 14), [180, 60, 180, 60, 180, 60, 180, 60, 120, 120]);
  assert.deepEqual(eq.slice(24, 26), [255, 255]); assert.equal(eq[26], 0);
  assert.deepEqual(eqBodyA3953(0xfefe, Array(8).fill(0), a.hearId, true).slice(24, 26), [0, 0]);
  // A3028 (Life Q30): the packet from OpenSCQ30's a3028 tests
  const q = decodeA3028(SAMPLE_A3028);
  assert.equal(SAMPLE_A3028.length, 67);
  assert.equal(q.ambient, "normal"); assert.equal(q.ncMode, 0); assert.equal(q.transparency, 1);
  assert.deepEqual(q.eqBands, [-60, 60, 23, 40, 22, 60, -4, 16]); assert.equal(q.eqPreset, 0xfefe);
  assert.equal(q.batteryL, 5); assert.equal(q.firmwareL, "02.30"); assert.equal(q.serial, "0290000000000000");
  assert.equal(q.autoOff, true); assert.equal(q.autoOffCode, 2); assert.equal(q.touchLock, false);
  assert.equal(decodeA3028(SAMPLE_A3028.slice(0, 60)).autoOff, undefined); // the trailing block is optional
  const q35 = decodeA3028(SAMPLE_A3027, { wearing: true });
  assert.equal(q35.wearingDetection, true); assert.equal(q35.firmwareL, "02.30");
  // Q30 writes, byte-exact against OpenSCQ30's packet tests
  const sm = scSetters("a3028").soundModes({ ambient: "normal", ncMode: 0, transparency: 1, ncCustom: 0 });
  assert.equal(scHex(scEncode(sm.cmd, sm.body)), "08 ee 00 00 00 06 81 0e 00 02 00 01 00 8e");
  const nc = scSetters("a3028").soundModes({ ambient: "nc", ncMode: 1, transparency: 1, ncCustom: 0 });
  assert.equal(scHex(scEncode(nc.cmd, nc.body)), "08 ee 00 00 00 06 81 0e 00 00 01 01 00 8d");
  const e8 = scSetters("a3028").eq(0xfefe, [-60, 60, 23, 40, 22, 60, -4, 16]);
  assert.equal(scHex(scEncode(e8.cmd, e8.body)), "08 ee 00 00 00 02 81 14 00 fe fe 3c b4 8f a0 8e b4 74 88 e6");
  assert.deepEqual(eqBody8(3, [0, 0, 0, 0, 0, 0, 0, 0, 0]).slice(0, 2), [3, 0]);
  assert.deepEqual(modes4Body({ ambient: "nc", ncMode: 9, transparency: 5, ncCustom: 99 }), [0, 3, 1, 10]); // clamped

  // model table
  assert.equal(scSpecOf("liberty").layout, "a3947"); assert.equal(scSpecOf("liberty4").layout, "a3953"); assert.equal(scSpecOf("lifeq30").layout, "a3028");
  for (const id of ["liberty4pro", "liberty3pro", "spaceone", "spaceonepro", "spaceq45", "soundcore-generic"]) assert.ok(SC_SPECS[id].demoOnly, `${id} is demo only`);
  for (const id of ["liberty", "liberty4", "lifeq30", "lifeq35"]) assert.ok(!SC_SPECS[id].demoOnly, `${id} has a parsed protocol`);
  assert.ok(scHas("liberty", "buttons") && !scHas("liberty4", "buttons") && !scHas("lifeq35", "autoOff") && scHas("lifeq30", "autoOff"));
  for (const id of Object.keys(SC_SPECS)) assert.ok(MODELS[id] && MODELS[id].driver === "soundcore", `${id} is in the catalogue`);
  assert.equal(MODELS.liberty.demoOnly, undefined);
  assert.equal(modelForName("soundcore Liberty 4 NC"), "liberty"); assert.equal(modelForName("soundcore Liberty 4"), "liberty4");
  assert.equal(modelForName("Liberty 4 Pro"), "liberty4pro"); assert.equal(modelForName("Liberty 3 Pro"), "liberty3pro");
  assert.equal(modelForName("Space One"), "spaceone"); assert.equal(modelForName("soundcore Space One Pro"), "spaceonepro");
  assert.equal(modelForName("Soundcore Space Q45"), "spaceq45"); assert.equal(modelForName("soundcore Life Q30"), "lifeq30");
  assert.equal(modelForName("Life Q35"), "lifeq35"); assert.equal(modelForName("soundcore Motion+"), "soundcore-generic");
  assert.equal(MODELS.lifeq30.kind, "headphones"); assert.equal(MODELS.liberty4.scene, "sc-liberty4"); assert.equal(MODELS.lifeq35.scene, "sc-life-q30");

  // simulated sessions: each parsed layout reads, then round-trips its settings
  for (const id of ["liberty4", "lifeq30", "lifeq35", "liberty4pro", "spaceq45"]) {
    const t = createLibertyDemoTransport(id); const s = new SoundcoreSession(t, id); const sent = [];
    s.on("frame", (f) => { if (f.dir === "tx") sent.push(Array.from(f.bytes)); });
    s.start(); await new Promise((r) => setTimeout(r, 400));
    assert.ok(s.state.ready, `${id} became ready`); assert.ok(s.known.has("firmwareL"), `${id} reported firmware`);
    s.send(scSetters(scSpecOf(id).layout).soundModes({ ...s.state, ambient: "nc" }));
    s.send(scSetters(scSpecOf(id).layout).eq(0xfefe, [10, 20, 30, 40, 50, 60, 70, 80], s.state.hearId, s.state));
    await new Promise((r) => setTimeout(r, 500));
    s.send(SC.Get.state()); // re-read what the device now holds
    await new Promise((r) => setTimeout(r, 500));
    assert.equal(s.state.ambient, "nc", `${id} mode changed`);
    assert.deepEqual(s.state.eqBands, [10, 20, 30, 40, 50, 60, 70, 80], `${id} EQ read back`);
    assert.equal(s.state.eqPreset, 0xfefe);
    // only the allow-listed commands go out
    const ok_ = ["0101", "017f", "0681", "0387", "0281"];
    for (const pkt of sent) assert.ok(ok_.includes(scHex([pkt[5], pkt[6]]).replace(/ /g, "")), `${id} sent only allow-listed ${scHex([pkt[5], pkt[6]])}`);
    if (!scHas(id, "ldac")) assert.ok(!sent.some((p) => p[5] === 0x01 && p[6] === 0x7f), `${id} does not ask for LDAC`);
    s.close(); t.close();
  }
  { // auto power off and cycle on the Liberty 4
    const t = createLibertyDemoTransport("liberty4"); const s = new SoundcoreSession(t, "liberty4");
    s.start(); await new Promise((r) => setTimeout(r, 300));
    s.send(SC.Set.autoOff(true, 3)); s.send(SC.Set.cycle({ nc: true, transparency: false, normal: true })); s.send(SC.Set.flag("ldac", true));
    await new Promise((r) => setTimeout(r, 300)); s.send(SC.Get.state()); s.send(SC.Get.ldac());
    await new Promise((r) => setTimeout(r, 400));
    assert.equal(s.state.autoOffCode, 3); assert.deepEqual(s.state.cycle, { nc: true, transparency: false, normal: true }); assert.equal(s.state.ldac, true);
    s.close(); t.close();
  }
  { // wrong-layout packets never throw out of the session
    const t = createLibertyDemoTransport("liberty4"); const s = new SoundcoreSession(t, "lifeq30");
    s.start(); await new Promise((r) => setTimeout(r, 300)); assert.ok(s.state.ready); s.close(); t.close();
  }
  ok("soundcore: Liberty 4 and Life Q30/Q35 layouts match OpenSCQ30's captures and packets; 6 demo-only models; catalogue names");
}

// Device catalogue: names map to the right model and driver.
{
  assert.equal(modelForName("WH-1000XM6"), "xm6");
  assert.equal(modelForName("soundcore Liberty 4 NC"), "liberty");
  assert.equal(modelForName("LE_WH-1000XM3"), "xm3");
  assert.equal(modelForName("WF-C700N"), "wfc700n");
  assert.equal(modelForName("WH-1000XM7"), "sony-generic");
  assert.equal(modelForName("WF-C999N"), "sony-generic-buds");
  assert.equal(modelForName("WH-1000XM5"), "xm5");
  assert.equal(modelForName("LE_WF-1000XM5"), "wfxm5");
  assert.equal(modelForName("LinkBuds S"), "linkbudss");
  assert.equal(modelForName("LinkBuds"), "linkbuds");
  assert.equal(modelForName("LinkBuds Open"), "linkbudsopen");
  assert.equal(modelForName("LinkBuds Fit"), "linkbudsfit");
  assert.equal(modelForName("LinkBuds S"), "linkbudss");
  assert.equal(matchScore("WH-1000XM6"), 3);
  assert.equal(matchScore("LinkBuds S"), 3);
  assert.equal(matchScore("LinkBuds"), 3);
  assert.equal(matchScore("LinkBuds Speaker"), 2);
  assert.equal(matchScore("Xbox Wireless Controller"), 0);
  for (const m of Object.values(MODELS)) {
    assert.ok(DRIVERS[m.driver], `${m.id} has a driver`);
    assert.ok(["overear", "overear-xm4", "earbuds", "sony-wfxm5", "sony-wfxm4", "sony-linkbuds", "galaxy-buds", "galaxy-budsplus", "galaxy-buds-live", "galaxy-buds-pro", "galaxy-buds2", "galaxy-buds2-pro", "galaxy-buds-fe", "galaxy-buds3", "galaxy-buds3-pro", "jbl-tour-one", "jbl-live-over", "jbl-tune-over", "jbl-tune-on", "jbl-tour-pro", "jbl-live-beam", "jbl-live-buds", "jbl-live-flex", "jbl-tune-beam", "jbl-tune-buds", "jbl-tune-flex", "bw-px7-s2", "bw-px7-s3", "bw-px8", "bw-pi5-s2", "bw-pi7-s2", "bw-pi6", "bw-pi8", "huawei-freebuds-pro", "huawei-freebuds5", "huawei-freebuds-i", "huawei-freeclip", "huawei-studio", ...NT.SCENES, "google-pixel-buds-pro", "google-pixel-buds-pro2", "bose-qc35", "bose-nc700", "realme-air", "realme-t-series", "realme-neckband", "oneplus-buds4", "xiaomi-redmi-buds-pro", "xiaomi-redmi-buds-lite", "xiaomi-buds-pro", "sony-xm3", "sony-ult-wear", "sony-ch720n", "sony-xb910n", "sony-wfxm3", "sony-linkbuds-ring", "sony-linkbuds-open", "sony-linkbuds-fit", "sony-wfc700n", "sc-liberty4", "sc-liberty4-pro", "sc-liberty3-pro", "sc-space-one", "sc-space-q45", "sc-life-q30", "sony-wfxm6", "galaxy-buds4", "galaxy-buds4-pro", "bose-qc-ultra", "sc-p20i", "apple-airpods-pro", "apple-airpods", "apple-airpods-max", "sennheiser-momentum-4", "sennheiser-momentum-tw", "earfun-air", "gaming-arctis", "gaming-gpro", "gaming-g733", "gaming-hyperx", "gaming-astro", "gaming-maxwell"].includes(m.scene), `${m.id} has a known scene`);
    assert.ok(["verified", "experimental"].includes(m.status), `${m.id} has a status`);
    assert.ok(Array.isArray(m.uuids) && m.uuids.length, `${m.id} inherits its driver's UUIDs`);
  }
  for (const m of previewModels()) assert.ok(BRAND_GROUPS.includes(brandGroup(m.id)), `${m.id}: ${m.brand} is in a brand group`);
  const found = (q) => searchModels(q, previewModels()).map((m) => m.id);
  assert.equal(found("xm6")[0], "xm6"); assert.equal(found("wh1000 xm4")[0], "xm4"); assert.equal(found("galaxy buds2 pro")[0], "galaxybuds2pro");
  assert.equal(found("pixel buds").length, 2); assert.ok(found("bose").length >= 3); assert.deepEqual(found("zzz"), []); assert.deepEqual(found("  "), []);
  ok(`device catalogue (${Object.keys(MODELS).length} models, ${Object.keys(DRIVERS).length} drivers)`);
}


// 21. Huawei FreeBuds framing: captured frames parse, the checksum holds, and re-encoding gives the same bytes.
const hwHex = (b) => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
const hwBytes = (h) => Uint8Array.from(h.match(/../g).map((x) => parseInt(x, 16)));
const HW_FRAMES = {
  // Captures from OpenFreebuds' own test suite (real earbuds). request, then the reply.
  batteryRq: "5a0009000108010002000300fbb9",
  batteryRsp: "5a0014000108010140020310203003030001000402140a1461",
  batteryLegacy: "5a0009000108010140030100ed2e",
  swipeRq: "5a0007002b1f01000200328a",
  swipeRsp: "5a000a002b1f010100030200ff9e79",
  swipeOff: "5a0009002b1e0101ff0201ff9d9b",
  swipeOffRsp: "5a000600 2b1e030100754d".replace(" ", ""),
  doubleRq: "5a000700012001000200e897",
  doubleRsp: "5a0017000120010101020102030501070200ff0401ff060200ffcf60",
  doubleLeftNext: "5a000600011f01010203c1",
  doubleLeftNextRsp: "5a000600011f0301004de3",
  holdRq: "5a0007002b170100020030a7",
  holdRsp: "5a001f002b1701010a02010a030d000102030405060708090a0e0f040100060200ff520c",
  cycleRq: "5a0007002b1901000200ff0f",
  cycleRsp: "5a0015002b19010102020102030a0102030405060708090a7d45",
  cycleSet: "5a0006002b180201042560",
  holdOff: "5a0006002b160101ff801e",
  pauseRq: "5a0005002b110100772a",
  pauseRsp: "5a0006002b11010100cfc3",
  pauseOn: "5a0006002b10010101a956",
  pauseOnRsp: "5a0009002b107f04000186a0729d",
  latencyRq: "5a0005002b6c0200b820",
  latencyRsp: "5a0006002b6c020100ed60",
  latencyOn: "5a0006002b6c010101a411",
  latencyOnRsp: "5a0009002b6c7f04000186a0a497",
  qualityRq: "5a0005002ba30100e7b5",
  qualityRsp: "5a0006002ba30201008a2a",
  qualityOn: "5a0006002ba2010101b5ef",
  eqCustom: "5a001d002b490101c902010a050101030afb141e0a0000e7f60a000403323031c367",
};
{
  for (const [name, h] of Object.entries(HW_FRAMES)) {
    const [m, extra] = new HWF.Parser().push(hwBytes(h));
    assert.ok(m && !m.error && !extra, `${name} parses`);
    const params = [...m.params].map(([t, v]) => [t, v]);
    assert.equal(hwHex(HWF.encode(m.cmd, params)), h, `${name} re-encodes byte for byte`);
  }
  // Split delivery, junk before a frame and a flipped bit.
  const P = new HWF.Parser();
  const f = hwBytes(HW_FRAMES.batteryRsp);
  assert.deepEqual(P.push(f.slice(0, 5)), []);
  const [whole] = P.push(f.slice(5)); assert.equal(whole.cmd[1], 0x08, "a frame split across two reads is joined");
  const good = new HWF.Parser().push([0x11, ...f]);
  assert.equal(good.length, 2); assert.equal(good[1].cmd[1], 0x08);
  const flipped = Uint8Array.from(f); flipped[8] ^= 1;
  assert.equal(new HWF.Parser().push(flipped)[0].error, "bad checksum");
  ok(`Huawei framing + CRC (${Object.keys(HW_FRAMES).length} real captures parse and re-encode byte for byte)`);
}

// 22. Huawei requests: every request the app builds matches a frame captured from a real FreeBuds.
{
  const frame = (r) => hwHex(HWF.encode(r.cmd, r.params));
  assert.equal(frame(HW.Get.battery()), HW_FRAMES.batteryRq);
  assert.equal(frame(HW.Get.swipe()), HW_FRAMES.swipeRq);
  assert.equal(frame(HW.Get.double()), HW_FRAMES.doubleRq);
  assert.equal(frame(HW.Get.hold()), HW_FRAMES.holdRq);
  assert.equal(frame(HW.Get.cycle()), HW_FRAMES.cycleRq);
  assert.equal(frame(HW.Get.autoPause()), HW_FRAMES.pauseRq);
  assert.equal(frame(HW.Get.latency()), HW_FRAMES.latencyRq);
  assert.equal(frame(HW.Get.quality()), HW_FRAMES.qualityRq);
  assert.equal(frame(HW.Set.autoPause(true)), HW_FRAMES.pauseOn);
  assert.equal(frame(HW.Set.latency(true)), HW_FRAMES.latencyOn);
  assert.equal(frame(HW.Set.quality(true)), HW_FRAMES.qualityOn);
  assert.equal(frame(HW.Set.swipe(-1)), HW_FRAMES.swipeOff);
  assert.equal(frame(HW.Set.tap("double", "L", 2)), HW_FRAMES.doubleLeftNext);
  assert.equal(frame(HW.Set.cycle("R", 4)), HW_FRAMES.cycleSet);
  assert.equal(frame(HW.Set.hold("L", -1)), HW_FRAMES.holdOff);
  // Noise control: mode then strength, as OpenFreebuds and Gadgetbridge write it.
  assert.deepEqual(HW.Set.noise("anc").params, [[1, [1, 0xff]]]);
  assert.deepEqual(HW.Set.noise("ambient").params, [[1, [2, 0xff]]]);
  assert.deepEqual(HW.Set.noise("off").params, [[1, [0, 0]]]);
  assert.deepEqual(HW.Set.noiseLevel("anc", 3).params, [[1, [1, 3]]]);
  assert.deepEqual(HW.Set.eq(5).params, [[1, [5]]]);
  ok("Huawei requests: 15 request frames equal the OpenFreebuds captures (the touch-and-hold one is its surrogate); noise control and equalizer layouts");
}

// 23. Huawei decoding against the captured replies.
{
  const dec = (id, h, state) => HW.decode(HW.SPECS[id], new HWF.Parser().push(hwBytes(h))[0], state);
  const bat = dec("huawei-freebuds5i", HW_FRAMES.batteryRsp).patch;
  assert.deepEqual(bat, { battery: 0x40, batteryL: 0x10, batteryR: 0x20, batteryCase: 0x30, chargingL: false, chargingR: true, chargingCase: false });
  const legacy = dec("huawei-freebuds5i", HW_FRAMES.batteryLegacy).patch;
  assert.deepEqual(legacy, { battery: 0x40, chargingL: false, chargingR: false, chargingCase: false });
  assert.deepEqual(dec("huawei-freebuds5i", HW_FRAMES.doubleRsp).patch, { doubleL: "pause", doubleR: "next", doubleOptions: ["pause", "prev", "next", "assistant", "off"] });
  assert.deepEqual(dec("huawei-freebuds5i", HW_FRAMES.swipeRsp).patch, { swipe: "volume" });
  assert.deepEqual(dec("huawei-freebuds5i", HW_FRAMES.holdRsp).patch, { holdL: "anc", holdR: "anc" });
  assert.deepEqual(dec("huawei-freebuds5i", HW_FRAMES.cycleRsp).patch, { cycleL: "offOnAware", cycleR: "offOnAware" });
  assert.deepEqual(dec("huawei-freebuds5i", HW_FRAMES.pauseRsp).patch, { autoPause: false });
  assert.deepEqual(dec("huawei-freebuds5i", HW_FRAMES.latencyRsp).patch, { latency: false });
  assert.deepEqual(dec("huawei-freebuds5i", HW_FRAMES.qualityRsp).patch, { preferQuality: false });
  // Write confirmations: the success code, tag 3, and an error code.
  assert.equal(dec("huawei-freebuds5i", HW_FRAMES.pauseOnRsp).ack, "autoPause");
  assert.equal(dec("huawei-freebuds5i", HW_FRAMES.pauseOnRsp).error, undefined);
  assert.equal(dec("huawei-freebuds5i", HW_FRAMES.doubleLeftNextRsp).ack, "double");
  assert.equal(dec("huawei-freebuds5i", HW_FRAMES.latencyOnRsp).ack, "latency");
  const err = HWF.encode(HW.CMD.pauseWrite, [[0x7f, [0, 1, 0x86, 0xa1]]]);
  assert.match(HW.decode(HW.SPECS["huawei-freebuds5i"], new HWF.Parser().push(err)[0]).error, /error/);
  // Noise control replies: [strength, mode].
  const noise = (a, b) => HW.decode(HW.SPECS["huawei-pro3"], new HWF.Parser().push(HWF.encode(HW.CMD.noiseRead, [[1, [a, b]]]))[0], {}).patch;
  assert.deepEqual(noise(0, 0), { noise: "off", noiseRaw: [0, 0] });
  assert.deepEqual(noise(1, 1), { noise: "anc", noiseRaw: [1, 1], ancLevel: "comfort" });
  assert.equal(noise(3, 1).ancLevel, "dynamic");
  assert.equal(noise(2, 1).ancLevel, "ultra");
  assert.deepEqual(noise(1, 2), { noise: "ambient", noiseRaw: [1, 2], awareLevel: "voice" });
  assert.equal(noise(2, 2).awareLevel, "normal");
  // Equalizer: the preset id means different things on different models.
  const eq = (id, spec) => HW.decode(HW.SPECS[spec], new HWF.Parser().push(HWF.encode(HW.CMD.eqRead, [[2, [id]]]))[0]).patch;
  assert.equal(eq(5, "huawei-pro3").eqPreset, "default");
  assert.equal(eq(1, "huawei-pro3").eqPreset, "hardbass");
  assert.equal(eq(1, "huawei-freebuds5i").eqPreset, "default");
  assert.equal(eq(0x65, "huawei-freebuds5i").eqPreset, "custom");
  // In-ear: both formats, and a button press on the buds asks the app to read the mode again.
  const ear = (cmd, params) => HW.decode(HW.SPECS["huawei-pro3"], new HWF.Parser().push(HWF.encode(cmd, params))[0]);
  assert.deepEqual(ear(HW.CMD.inEar, [[1, 1], [2, 0]]).patch, { wearL: true, wearR: false });
  assert.deepEqual(ear(HW.CMD.noiseButton, [[8, 1], [9, 1]]).patch, { wearL: true, wearR: true });
  assert.equal(ear(HW.CMD.noiseButton, [[1, 2]]).ack, "noise");
  assert.equal(HW.decode(HW.SPECS["huawei-pro3"], { cmd: [0x77, 0x77], params: new Map() }), null);
  ok("Huawei decoding: battery, noise control, equalizer, gestures, wear, confirmations, captured replies");
}

// 24. Huawei allow-list: only the known reads and writes, only the model's own features, custom EQ curves and dual-connection changes never.
{
  const pro3 = HW.SPECS["huawei-pro3"], se2 = HW.SPECS["huawei-freebudsse2"], preview = HW.SPECS["huawei-freebuds5"], generic = HW.SPECS["huawei-generic"], fb6 = HW.SPECS["huawei-freebuds6"];
  for (const r of [HW.Set.noise("anc"), HW.Set.noiseLevel("anc", 3), HW.Set.eq(5), HW.Set.autoPause(true), HW.Set.tap("double", "R", 2), HW.Set.hold("L", 10), HW.Set.cycle("R", 2), HW.Set.swipe(0), HW.Set.latency(true), HW.Set.quality(true), ...HW.Get.all(pro3)]) {
    assert.equal(HW.refusal(pro3, r), null, `${r.label} is allowed on a Pro 3`);
  }
  // Features a model does not have.
  assert.match(HW.refusal(se2, HW.Set.noise("anc")), /not a setting/);
  assert.match(HW.refusal(se2, HW.Set.swipe(0)), /not a setting/);
  assert.match(HW.refusal(HW.SPECS["huawei-pro2"], HW.Set.latency(true)), /not a setting/);
  assert.match(HW.refusal(pro3, HW.Set.eq(99)), /built-in presets/);
  assert.equal(HW.refusal(se2, HW.Set.eq(3)), null);
  assert.equal(HW.refusal(fb6, HW.Set.noise("ambient")), null);
  assert.match(HW.refusal(fb6, HW.Set.eq(1)), /not a setting/);
  // Preview-only and unknown models change nothing; they may read the battery and name.
  assert.match(HW.refusal(preview, HW.Set.noise("anc")), /not a setting/);
  assert.match(HW.refusal(generic, HW.Set.autoPause(true)), /not a setting/);
  assert.equal(HW.refusal(generic, HW.Get.battery()), null);
  assert.equal(HW.refusal(generic, HW.Get.info()), null);
  assert.deepEqual(HW.Get.all(generic).map((r) => HW.key(r.cmd)), ["0107", "0108"]);
  // A custom curve (the frame Huawei AI Life writes), dual connection, find my earbuds, voice language, pinch gestures.
  const custom = { cmd: HW.CMD.eqWrite, params: [[1, [0xc9]], [2, [10]], [5, [1]], [3, [1, 2, 3]], [4, "201"]] };
  assert.match(HW.refusal(pro3, custom), /unexpected|not one of/);
  assert.match(HW.refusal(pro3, { cmd: HW.CMD.eqWrite, params: [[1, [1]], [5, [2]]] }), /unexpected/, "deleting a custom preset");
  for (const [cmd, why] of [[[0x2b, 0x33], /unpairing/], [[0x2b, 0x32], /preferred/], [[0x2b, 0x2e], /dual/], [[0x2b, 0x5d], /find my earbuds/], [[0x0c, 0x01], /language/], [[0x2b, 0x92], /pinch/]]) {
    assert.match(HW.refusal(pro3, { cmd, params: [[1, [1]]] }), why, HW.key(cmd));
  }
  // Anything else, such as firmware, reset, debug or a mistyped value, is not on the list.
  for (const cmd of [[0x09, 0x01], [0x01, 0x01], [0x0a, 0x0a], [0x2b, 0x00], [0x2b, 0xff], [0x01, 0x0b]]) {
    assert.match(HW.refusal(pro3, { cmd, params: [[1, [1]]] }), /not a write this app sends/, HW.key(cmd));
    assert.match(HW.refusal(pro3, { cmd, params: [[1, []]] }), /not a read this app sends/, HW.key(cmd));
  }
  assert.match(HW.refusal(pro3, { cmd: HW.CMD.noiseWrite, params: [[1, [1, 9]]] }), /unexpected/);
  assert.match(HW.refusal(pro3, { cmd: HW.CMD.noiseWrite, params: [[1, [7, 0xff]]] }), /unexpected/);
  assert.match(HW.refusal(pro3, { cmd: HW.CMD.pauseWrite, params: [[1, [1]], [2, [1]]] }), /unexpected/);
  // The same through a running session: nothing reaches the earbuds.
  const t = createHuaweiDemoTransport("huawei-pro3");
  const s = new HuaweiSession(t, "huawei-pro3");
  const logs = [];
  s.on("log", (l) => logs.push(l));
  s.start();
  await sleep(2200);
  const before = t.device.received.length;
  for (const [sv, c, p] of [[0x2b, 0x33, [[1, [1]]]], [0x09, 0x01, [[1, [1]]]], [0x2b, 0x5d, [[1, [1]]]], [0x01, 0x01, []], [0x2b, 0x49, [[1, [0xc9]], [5, [1]]]], [0x0c, 0x01, [[1, "en"]]]]) s.sendRaw(sv, c, p);
  await sleep(300);
  assert.equal(t.device.received.length, before, "the simulated earbuds received nothing from the refused messages");
  assert.equal(logs.filter((l) => l.kind === "err").length, 6);
  assert.deepEqual(t.device.unexpected, []);
  s.close(); t.close();
  ok("Huawei allow-list: per-model features, custom equalizer curves, dual connection, find my earbuds, language and unknown ids are refused");
}

// 25. Huawei: a full session per model, round-tripping every setting the model may change.
{
  const settle = async (s) => { while (s.queue.length || s.timer) await sleep(40); await sleep(1250); };
  async function exercise(id) {
    const spec = HW.SPECS[id];
    const t = createHuaweiDemoTransport(id);
    const s = new HuaweiSession(t, id);
    const logs = [];
    s.on("log", (l) => logs.push(l));
    s.start();
    for (let i = 0; i < 200 && !s.state.ready; i++) await sleep(30);
    assert.equal(s.state.ready, true, `${id} ready`);
    assert.ok(s.state.battery > 0 && s.state.deviceName && s.state.firmware, `${id} reports battery, name and firmware`);
    if (spec.tws) assert.ok(s.state.batteryL > 0 && s.state.batteryR > 0 && s.state.batteryCase > 0, `${id} reports both buds and the case`);
    let n = 0;
    const check = async (label, reqs, expected) => {
      s.send(reqs); await settle(s);
      for (const [k, v] of Object.entries(expected)) assert.deepEqual(s.state[k], v, `${id}: ${label} -> ${k}`);
      n++;
    };
    const f = (x) => HW.supports(spec, x);
    if (f("anc")) {
      for (const m of ["ambient", "off", "anc"]) await check(`noise ${m}`, HW.Set.noise(m), { noise: m });
      if (f("ancLevels")) {
        for (const l of HW.CANCEL_LEVELS.filter((l) => l.key !== "dynamic" || f("ancDynamic"))) await check(`cancelling ${l.key}`, HW.Set.noiseLevel("anc", l.code), { noise: "anc", ancLevel: l.key });
      }
      if (f("voiceBoost")) {
        await check("awareness voice boost", [HW.Set.noise("ambient"), HW.Set.noiseLevel("ambient", 1)], { noise: "ambient", awareLevel: "voice" });
        await check("awareness normal", HW.Set.noiseLevel("ambient", 2), { awareLevel: "normal" });
      }
    }
    if (f("eq")) for (const [pid, k] of [...spec.presets].reverse()) await check(`equalizer ${k}`, HW.Set.eq(pid), { eqPreset: k, eqId: pid });
    if (f("autoPause")) { await check("pause when removed off", HW.Set.autoPause(false), { autoPause: false }); await check("on", HW.Set.autoPause(true), { autoPause: true }); }
    if (f("quality")) { await check("quality", HW.Set.quality(true), { preferQuality: true }); await check("connectivity", HW.Set.quality(false), { preferQuality: false }); }
    if (f("latency")) { await check("low latency", HW.Set.latency(true), { latency: true }); await check("low latency off", HW.Set.latency(false), { latency: false }); }
    for (const kind of ["double", "triple"]) if (f(kind)) {
      await check(`${kind} tap left`, HW.Set.tap(kind, "L", 7), { [kind + "L"]: "prev" });
      await check(`${kind} tap right`, HW.Set.tap(kind, "R", -1), { [kind + "R"]: "off" });
    }
    if (f("hold")) {
      for (const side of HW.holdSides(spec)) await check(`hold ${side}`, HW.Set.hold(side, -1), { ["hold" + side]: "off" });
      await check("hold back on", HW.Set.hold("L", 10), { holdL: "anc" });
    }
    if (f("cycle")) for (const side of HW.holdSides(spec)) await check(`cycle ${side}`, HW.Set.cycle(side, 4), { ["cycle" + side]: "offAware" });
    if (f("swipe")) { await check("swipe off", HW.Set.swipe(-1), { swipe: "off" }); await check("swipe volume", HW.Set.swipe(0), { swipe: "volume" }); }
    // Something the model lacks is refused, never sent.
    if (!f("anc")) { s.send(HW.Set.noise("anc")); await sleep(120); assert.equal(s.state.noise, "off"); assert.ok(logs.some((l) => l.kind === "err")); }
    assert.ok(!logs.some((l) => l.kind === "warn"), `${id}: ${logs.filter((l) => l.kind === "warn").map((l) => l.text).join("; ")}`);
    assert.deepEqual(t.device.unexpected, [], `${id}: only allow-listed messages were sent`);
    s.close(); t.close();
    return n;
  }
  const ids = Object.keys(HW.SPECS);
  const counts = await Promise.all(ids.map(exercise));
  ok(`simulated Huawei sessions: ${ids.length} models, ${counts.reduce((a, b) => a + b, 0)} settings round-tripped`);

  // The earbuds' own pushes: a button press changes the mode, battery arrives unprompted, in-ear events arrive as sent.
  const t = createHuaweiDemoTransport("huawei-freebuds5i");
  const s = new HuaweiSession(t, "huawei-freebuds5i");
  s.start(); await sleep(1700);
  assert.equal(s.state.noise, "off");
  t.device.buttonPress("ambient"); await sleep(700);
  assert.equal(s.state.noise, "ambient");
  t.device.pushBattery(41, 40, 12); await sleep(150);
  assert.deepEqual([s.state.batteryL, s.state.batteryR, s.state.batteryCase], [41, 40, 12]);
  t.device.send(HW.CMD.inEar, [[1, 1], [2, 1]]); await sleep(120);
  assert.deepEqual([s.state.wearL, s.state.wearR], [true, true]);
  // An error answer is reported and the old value read back.
  const logs = []; s.on("log", (l) => logs.push(l));
  t.device.send(HW.CMD.pauseWrite, [[0x7f, [0, 1, 0x86, 0xa1]]]); await sleep(150);
  assert.ok(logs.some((l) => l.kind === "warn" && /error/.test(l.text)));
  s.close(); t.close();
  ok("Huawei: button presses, battery pushes, in-ear events and error replies");
}

// 26. Huawei catalogue: names, scenes, status, real control only with evidence.
{
  const expect = {
    "HUAWEI FreeBuds Pro 4": "huawei-pro4", "HUAWEI FreeBuds Pro 3": "huawei-pro3", "HUAWEI FreeBuds Pro 2": "huawei-pro2", "HUAWEI FreeBuds Pro": "huawei-pro",
    "HUAWEI FreeBuds 5i": "huawei-freebuds5i", "HUAWEI FreeBuds 6i": "huawei-freebuds6i", "HUAWEI FreeBuds 5": "huawei-freebuds5", "HUAWEI FreeBuds 6": "huawei-freebuds6",
    "HUAWEI FreeBuds 7": "huawei-freebuds7", "HUAWEI FreeBuds 4i": "huawei-freebuds4i", "HUAWEI FreeBuds SE 2": "huawei-freebudsse2", "HUAWEI FreeClip": "huawei-freeclip",
    "HUAWEI FreeClip 2": "huawei-freeclip2", "HUAWEI FreeBuds Studio": "huawei-freebudsstudio", "HUAWEI FreeBuds 7i": "huawei-generic", "HUAWEI FreeBuds SE": "huawei-generic",
    "HUAWEI FreeBuds Pro 5": "huawei-generic", "HUAWEI FreeArc": "huawei-generic", "FreeBuds Pro 3": "huawei-pro3",
  };
  for (const [name, id] of Object.entries(expect)) assert.equal(modelForName(name), id, name);
  for (const m of Object.values(MODELS).filter((x) => x.driver === "huawei")) {
    const sp = HW.SPECS[m.id];
    assert.ok(sp, `${m.id} has a protocol spec`);
    assert.equal(m.status, "experimental"); assert.equal(m.brand, "Huawei"); assert.equal(m.kind, sp.kind);
    assert.ok(m.uuids.includes(HW.UUID.huawei) && m.uuids.includes(HW.UUID.spp), `${m.id} RFCOMM services`);
    assert.equal(m.name, sp.name);
    assert.equal(m.noise.length > 0, !sp.control || sp.features.has("anc"), `${m.id} noise modes`);
  }
  assert.deepEqual(Object.values(MODELS).filter((m) => m.driver === "huawei" && m.scene === "huawei-freebuds5").map((m) => m.id).sort(), ["huawei-freebuds5", "huawei-freebuds6", "huawei-freebuds7"]);
  // Real control only with documented evidence.
  assert.deepEqual(Object.keys(HW.SPECS).filter((k) => !HW.SPECS[k].control).sort(), ["huawei-freebuds5", "huawei-generic"]);
  for (const [id, sp] of Object.entries(HW.SPECS)) assert.ok(sp.source || !sp.control, `${id} names its source`);
  assert.ok(matchScore("HUAWEI FreeBuds Pro 3") === 3 && matchScore("HUAWEI FreeBuds 7i") === 2);
  assert.equal(modelForName("Pixel Buds Pro"), "pixelbudspro", "Pixel Buds are not FreeBuds");
  assert.equal(fallbackScene("huawei-freebuds5i"), "sony-wfxm5");
  assert.equal(fallbackScene("huawei-freebudsstudio"), "overear");
  assert.deepEqual(batteryOf("huawei-pro3", { batteryL: 80, batteryR: 70, batteryCase: 50, chargingR: true }), { pct: 70, charging: true, parts: { L: 80, R: 70, C: 50 } });
  assert.deepEqual(batteryOf("huawei-freebudsstudio", { battery: 64 }), { pct: 64, charging: false, parts: null });
  assert.equal(noiseOf("huawei-pro3", { noise: "ambient" }), "ambient");
  ok(`Huawei catalogue (${Object.values(MODELS).filter((m) => m.driver === "huawei").length} entries, names, scenes, RFCOMM services, control only with evidence)`);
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

// ---------------------------------------------------------------- Realme / OnePlus earbuds
// 20. Framing: the packets captured in the "Cracking OPOv1" write-up (a OnePlus Nord Buds 3 Pro) encode byte for byte.
{
  assert.equal(OPF.hex(OPF.encode(0x0100, 0x23)), "aa 07 00 00 00 01 23 00 00");
  assert.equal(OPF.hex(OPF.encode(0x0103, 0x28)), "aa 07 00 00 03 01 28 00 00");
  assert.equal(OPF.hex(OPF.encode(0x0106, 0x25)), "aa 07 00 00 06 01 25 00 00");
  assert.equal(OPF.hex(OPF.encode(0x0404, 0x42, [1, 1, 2])), "aa 0a 00 00 04 04 42 03 00 01 01 02");
  const a = OPF.encode(0x0106 | 0x8000, 0x25, [0, 3, 1, 80, 2, 81, 3, 90]);
  const b = OPF.encode(0x0204, 9, [1, 1, 1, 70]);
  const all = Uint8Array.from([...a, ...b]);
  const p = new OPF.Parser();
  const got = [...p.push(all.slice(0, 4)), ...p.push(all.slice(4, 15)), ...p.push(all.slice(15))];
  assert.equal(got.length, 2);
  assert.equal(got[0].cmd, 0x8106); assert.equal(got[0].seq, 0x25); assert.equal(got[0].response, true);
  assert.deepEqual(got[0].payload, [0, 3, 1, 80, 2, 81, 3, 90]);
  assert.equal(got[1].response, false); assert.deepEqual(got[1].payload, [1, 1, 1, 70]);
  const junk = new OPF.Parser().push([1, 2, 3, ...a]);
  assert.ok(junk[0].error && junk[1].cmd === 0x8106, "bytes before a packet are skipped");
  assert.ok(new OPF.Parser().push(OPF.encode(0x0106, 1).slice(0, 6)).length === 0, "an incomplete packet waits");
  ok("Realme / OnePlus framing (4 captured packets re-encode byte for byte, chunked and glued streams)");
}

// 21. Every model of the table runs a full session against the simulator and every setting round-trips.
{
  const idle = async (s) => { while (s.queue.length || s.pending || s.timer) await sleep(5); };
  // A confirmed change is read back 150 ms later, and some are also announced in a message of their own: let both arrive.
  const settle = async (s) => { await idle(s); await sleep(600); await idle(s); };
  const ids = Object.keys(OP.SPECS).filter((k) => !OP.SPECS[k].generic);
  await Promise.all(ids.map(async (id) => {
    const spec = OP.specOf(id);
    const t = createOpoDemoTransport(id);
    const s = new OpoSession(t, id);
    s.start();
    for (let i = 0; i < 200 && !s.state.ready; i++) await sleep(30);
    assert.equal(s.state.ready, true, `${id} ready`);
    assert.equal(s.state.firmware, "1.0.36.6", `${id} firmware`);
    if (spec.battery === "one") assert.equal(s.state.battery, 78, `${id} battery`); else assert.ok(s.state.batteryL === 78 && s.state.batteryR === 74 && s.state.batteryCase === 91, `${id} batteries`);
    if (spec.anc) {
      for (const mode of ["ambient", "off", "anc"]) { s.send(OP.Set.noise(spec, mode)); await settle(s); assert.equal(s.state.noise, mode, `${id} noise ${mode}`); }
      for (const level of Object.keys(spec.anc.levels || {})) { s.send(OP.Set.noise(spec, "anc", level)); await settle(s); assert.equal(s.state.ancLevel, level, `${id} level ${level}`); assert.equal(s.state.noise, "anc"); }
    }
    if (spec.cycle) { s.send(OP.Set.cycle(spec, ["off", "anc"])); await settle(s); assert.deepEqual(s.state.cycle, ["off", "anc"], `${id} cycle`); }
    for (const p of spec.eq || []) { s.send(OP.Set.eq(spec, p.id)); await settle(s); assert.equal(s.state.eqPreset, p.id, `${id} eq ${p.name}`); }
    for (const f of spec.features) {
      for (const v of [true, false]) { s.send(OP.Set.feature(spec, f, v)); await settle(s); assert.equal(s.state[f], v, `${id} ${f} ${v}`); }
    }
    for (const g of spec.touch) for (const side of spec.sides) for (const a of [g.actions[0], g.actions[g.actions.length - 1]]) {
      s.send(OP.Set.gesture(spec, side.key, g.type, a)); await settle(s);
      assert.equal(s.state.gestures[`${side.key}.${g.type}`], a, `${id} ${side.key} ${g.type} ${a}`);
    }
    assert.deepEqual(t.device.unexpected, [], `${id} sent nothing outside the allow-list`);
    for (const c of t.device.received) assert.ok(OP.ALLOWED.has(c), `${id} sent 0x${c.toString(16)}`);
    s.close(); t.close();
  }));
  ok(`Realme / OnePlus: full session round trip for ${ids.length} models (noise, strengths, cycle, equalizer, switches, gestures)`);
}

// 22. Messages that are never sent: find my earbuds, custom equalizer edits, fit test, bulk keys, multi-connect actions, and
//     anything unknown (so no firmware or reset id can leave the app). Values a model does not have are refused too.
{
  const t = createOpoDemoTransport("realme-air7");
  const s = new OpoSession(t, "realme-air7");
  const logs = [];
  s.on("log", (l) => logs.push(l));
  s.start();
  for (let i = 0; i < 200 && !s.state.ready; i++) await sleep(30);
  const before = t.device.received.length;
  for (const c of [0x0400, 0x0402, 0x0405, 0x040b, 0x0418, 0x0001, 0x0300, 0x0f00, 0xffff]) s.sendRaw(c, [1, 2, 3]);
  s.sendRaw(OP.CMD.ANC_SET, [1, 1, 0x7f]); // a noise value the model does not have
  s.sendRaw(OP.CMD.FEATURE_SET, [0x26, 1]); // "find my phone" switch: not in the table
  s.sendRaw(OP.CMD.EQ_SET, [9]);
  s.sendRaw(OP.CMD.KEY_SET, [1, 9, 1, 2, 1]);
  await sleep(400);
  assert.equal(t.device.received.length, before, "nothing refused reached the earbuds");
  assert.ok(logs.filter((l) => /Refusing/.test(l.text)).length >= 13, "each refusal is logged");
  s.close(); t.close();
  // A read-only (generic) pair accepts reads and no writes at all.
  const gen = OP.specOf("opo-generic");
  assert.equal(OP.refusal(gen, OP.CMD.BATTERY, []), null);
  for (const [c, pl] of [[OP.CMD.ANC_SET, [1, 1, 1]], [OP.CMD.FEATURE_SET, [4, 1]], [OP.CMD.EQ_SET, [0]], [OP.CMD.KEY_SET, [1, 1, 1, 2, 1]]]) assert.ok(OP.refusal(gen, c, pl), `generic refuses 0x${c.toString(16)}`);
  assert.ok(OP.ALLOWED.size > 0 && ![0x0400, 0x0402, 0x0405, 0x040b, 0x0418].some((c) => OP.ALLOWED.has(c)));
  ok("Realme / OnePlus: find-my-earbuds, custom EQ, fit test, multi-connect and unknown ids are refused; generic pairs are read-only");
}

// 23. A pair that names its own model (product id) switches to that model's table.
{
  const t = createOpoDemoTransport("realme-air7-pro");
  const s = new OpoSession(t, "opo-generic");
  s.start();
  for (let i = 0; i < 200 && !s.state.ready; i++) await sleep(30);
  assert.equal(s.spec.id, "realme-air7-pro");
  assert.equal(s.state.modelName, "realme Buds Air 7 Pro");
  assert.equal(OP.specByProductId("065414").id, "oneplus-buds4");
  s.close(); t.close();
  ok("Realme / OnePlus: product id picks the model table");
}

// 24. Catalogue: names, scenes, link services, noise wording, fallbacks.
{
  const names = {
    "realme Buds Air 7 Pro": ["realme-air7-pro", "realme-air"], "realme Buds Air 7": ["realme-air7", "realme-air"], "realme Buds Air7": ["realme-air7", "realme-air"],
    "realme Buds Air 8": ["realme-air8", "realme-air"], "realme Buds Air 6 Pro": ["realme-air6-pro", "realme-air"], "realme Buds Air6": ["realme-air6", "realme-air"],
    "realme Buds Air 5 Pro": ["realme-air5-pro", "realme-air"], "realme Buds T500 Pro": ["realme-t500-pro", "realme-air"],
    "realme Buds T300": ["realme-t300", "realme-t-series"], "realme Buds T200": ["realme-t200", "realme-t-series"], "realme Buds T110": ["realme-t100", "realme-t-series"],
    "realme Buds Wireless 5 ANC": ["realme-wireless5", "realme-neckband"], "realme Buds Wireless 3": ["realme-wireless3", "realme-neckband"],
    "OnePlus Buds 4": ["oneplus-buds4", "oneplus-buds4"], "realme Buds Q2": ["opo-generic", "realme-air"],
  };
  for (const [name, [id, scene]] of Object.entries(names)) {
    assert.equal(modelForName(name), id, name);
    const m = MODELS[id];
    assert.equal(m.scene, scene); assert.equal(m.driver, "opo"); assert.equal(m.status, "experimental"); assert.equal(m.preview, true); assert.equal(m.kind, "earbuds");
    assert.equal(fallbackSceneFor(id), "sony-wfxm5");
    assert.ok(m.uuids.length >= 1);
  }
  assert.equal(matchScore("realme Buds Air 7 Pro"), 3);
  assert.equal(matchScore("realme Buds Q2"), 2);
  assert.deepEqual(MODELS["realme-t100"].noise, [], "T100 has no noise control");
  assert.deepEqual(MODELS["realme-air7"].noise.map((n) => n.value), ["anc", "ambient", "off"]);
  assert.equal(MODELS["realme-air6"].uuids[0], OP.UUID.spp, "Air 6 tries plain Serial Port first");
  assert.equal(MODELS["realme-air7"].uuids[0], OP.UUID.vendor);
  assert.equal(noiseOf("realme-air7", { noise: "ambient" }), "ambient");
  assert.equal(batteryOf("realme-air7", { batteryL: 80, batteryR: 70, batteryCase: 90 }).pct, 70);
  assert.equal(batteryOf("realme-wireless5", { battery: 64 }).pct, 64);
  assert.equal(modelForName("Galaxy Buds2 Pro"), "galaxybuds2pro", "other families are not taken over");
  ok("Realme / OnePlus catalogue (13 models + generic, scenes, services, fallbacks)");
}

// ---------------------------------------------------------------- Xiaomi / Redmi earbuds
// 25. Framing: request (one sequence byte) and response (a 00 byte first) layouts, glued and split streams, damaged messages.
{
  assert.equal(XMF.hex(XMF.encode(XMF.TYPE.PHONE_REQUEST, 0x08, 1, [0x02, 0x04, 0x01])), "fe dc ba c4 08 00 04 01 02 04 01 ef");
  assert.equal(XMF.hex(XMF.encode(XMF.TYPE.RESPONSE, 0xf4, 1, [])), "fe dc ba 04 f4 00 02 00 01 ef");
  const a = XMF.encode(XMF.TYPE.RESPONSE, 0x02, 7, [0x05, 0x01, 0x20, 0x31, 0x40, 0x12]);
  const b = XMF.encode(XMF.TYPE.EARBUDS_NOTIFY, 0xf4, 9, [0x04, 0x00, 0x0b, 0x01, 0x02]);
  const all = Uint8Array.from([...a, ...b]);
  const p = new XMF.Parser();
  const got = [...p.push(all.slice(0, 3)), ...p.push(all.slice(3, 13)), ...p.push(all.slice(13))];
  assert.equal(got.length, 2);
  assert.equal(got[0].response, true); assert.equal(got[0].seq, 7); assert.deepEqual(got[0].payload, [0x05, 0x01, 0x20, 0x31, 0x40, 0x12]);
  assert.equal(got[1].response, false); assert.equal(got[1].seq, 9); assert.deepEqual(got[1].payload, [0x04, 0x00, 0x0b, 0x01, 0x02]);
  const bad = Uint8Array.from(a); bad[bad.length - 1] = 0;
  assert.ok(new XMF.Parser().push([1, 2, ...bad])[0].error, "junk before a message is skipped");
  assert.ok(new XMF.Parser().push(bad).some((m) => m.error), "a message without its trailer is rejected");
  assert.equal(new XMF.Parser().push(a.slice(0, 6)).length, 0, "an incomplete message waits");
  ok("Xiaomi / Redmi framing (request and response layouts, chunked and glued streams)");
}

// 26. Builders and decoders: byte values as documented by Gadgetbridge and BudsLink.
{
  const pro = XM.specOf("redmi-buds-5-pro");
  assert.deepEqual(XM.Set.noise(pro, "ambient").payload, [0x02, 0x04, 0x02]);
  assert.deepEqual(XM.Set.wear(true).payload, [0x02, 0x06, 0x00]);
  assert.deepEqual(XM.Set.strength(pro, "anc", "deep").payload, [0x04, 0x00, 0x0b, 0x01, 0x02]);
  assert.deepEqual(XM.Set.strength(pro, "ambient", "voice").payload, [0x04, 0x00, 0x0b, 0x02, 0x01]);
  assert.deepEqual(XM.Set.flag("autoAnswer", true).payload, [0x03, 0x00, 0x03, 0x01]);
  assert.deepEqual(XM.Set.eqPreset("bass").payload, [0x03, 0x00, 0x07, 0x05]);
  assert.deepEqual(XM.Set.gesture(pro, "double", "L", "next").payload, [0x05, 0x00, 0x02, 0x01, 0x03, 0xff]);
  assert.deepEqual(XM.Set.gesture(pro, "long", "R", "noise").payload, [0x05, 0x00, 0x02, 0x03, 0xff, 0x06]);
  assert.deepEqual(XM.Set.cycle("R", "ancAmbient").payload, [0x04, 0x00, 0x0a, 0xff, 0x06]);
  const eq = XM.Set.customEq([1, 0, 0, 0, 0, 0, 0, 0, -3, 7]).payload;
  assert.deepEqual(eq.slice(0, 10), [0x24, 0x00, 0x37, 0x05, 0x01, 0x01, 0x0a, 0x00, 0x3e, 0x01]);
  assert.deepEqual(eq.slice(-6), [0x2e, 0xe0, 0x83, 0x3e, 0x80, 0x06], "negative levels set bit 7; values are clamped to the +-6 dB range");
  // device info (firmware, battery with a charging flag and an absent case), status report and notification
  const info = XM.decode(pro, { opcode: 0x02, payload: [0x05, 0x01, 0x20, 0x31, 0x40, 0x12, 0x04, 0x07, 0x50, 0xd2, 0xff] });
  assert.equal(info.patch.firmware, "2.0.3.1"); assert.equal(info.patch.batteryL, 80); assert.equal(info.patch.chargingR, true); assert.equal(info.patch.batteryR, 82); assert.equal(info.patch.batteryCase, null);
  const rep = XM.decode(pro, { opcode: 0x0e, response: false, payload: [0x04, 0x00, 0x40, 0x41, 0x42, 0x02, 0x04, 0x01] });
  assert.equal(rep.patch.batteryL, 0x40); assert.equal(rep.patch.noise, "anc"); assert.ok(rep.reply, "a status report from the earbuds is acknowledged");
  const note = XM.decode(pro, { opcode: 0xf4, response: false, payload: [0x04, 0x00, 0x0b, 0x01, 0x02] });
  assert.equal(note.patch.noise, "anc"); assert.equal(note.patch.ancStrength, "deep"); assert.ok(note.reply);
  const gest = XM.decode(pro, { opcode: 0xf3, payload: [0x0a, 0x00, 0x02, 0x01, 0x03, 0x02, 0x03, 0x06, 0x06] });
  assert.equal(gest.patch.gestures["double.L"], "next"); assert.equal(gest.patch.gestures["double.R"], "prev"); assert.equal(gest.patch.gestures["long.L"], "noise");
  ok("Xiaomi / Redmi builders and decoders (noise, strengths, gestures, equalizer, battery, notifications)");
}

// 27. Every model runs a full session against the simulator and every setting round-trips.
{
  const idle = async (s) => { while (s.queue.length || s.pending || s.timer) await sleep(5); };
  // A confirmed change is read back 150 ms later, and some are also announced in a message of their own: let both arrive.
  const settle = async (s) => { await idle(s); await sleep(600); await idle(s); };
  const ids = Object.keys(XM.SPECS).filter((k) => !XM.SPECS[k].generic);
  await Promise.all(ids.map(async (id) => {
    const spec = XM.specOf(id);
    const t = createXiaomiDemoTransport(id);
    const s = new XiaomiSession(t, id);
    s.start();
    for (let i = 0; i < 200 && !s.state.ready; i++) await sleep(30);
    assert.equal(s.state.ready, true, `${id} ready`);
    assert.equal(s.state.firmware, "2.0.3.1", `${id} firmware`);
    assert.ok(s.state.batteryL === 82 && s.state.batteryR === 79 && s.state.batteryCase === 94, `${id} batteries`);
    for (const mode of spec.modes) { s.send(XM.Set.noise(spec, mode)); await settle(s); assert.equal(s.state.noise, mode, `${id} noise ${mode}`); }
    if (spec.ancStrengths.length) for (const k of spec.ancStrengths) { s.send(XM.Set.strength(spec, "anc", k)); await settle(s); assert.equal(s.state.ancStrength, k, `${id} strength ${k}`); }
    if (spec.transStrengths.length) for (const k of spec.transStrengths) { s.send(XM.Set.strength(spec, "ambient", k)); await settle(s); assert.equal(s.state.transStrength, k, `${id} transparency ${k}`); }
    for (const f of ["adaptiveAnc", "adaptiveSound", "autoAnswer", "dualConnection"]) if (spec[f]) for (const v of [true, false]) { s.send(XM.Set.flag(f, v)); await settle(s); assert.equal(s.state[f], v, `${id} ${f} ${v}`); }
    if (spec.wear) for (const v of [false, true]) { s.send(XM.Set.wear(v)); await settle(s); assert.equal(s.state.wear, v, `${id} wear ${v}`); }
    for (const k of spec.eq) { s.send(XM.Set.eqPreset(k)); await settle(s); assert.equal(s.state.eqPreset, k, `${id} eq ${k}`); }
    if (spec.customEq) { const bands = [-6, -3, -1, 0, 1, 2, 3, 4, 5, 6]; s.send(XM.Set.customEq(bands)); await settle(s); assert.deepEqual(s.state.customEq, bands, `${id} custom eq`); }
    if (spec.cycle) for (const side of ["L", "R"]) { s.send(XM.Set.cycle(side, "ancAmbient")); await settle(s); assert.equal(s.state["cycle" + side], "ancAmbient", `${id} cycle ${side}`); }
    for (const g of spec.touch) for (const side of ["L", "R"]) for (const a of [g.actions[0], g.actions[g.actions.length - 1]]) {
      s.send(XM.Set.gesture(spec, g.type, side, a)); await settle(s);
      assert.equal(s.state.gestures[`${g.type}.${side}`], a, `${id} ${g.type} ${side} ${a}`);
    }
    assert.deepEqual(t.device.unexpected, [], `${id} sent nothing outside the allow-list`);
    assert.ok(![XM.OP.AUTH_CHALLENGE, XM.OP.AUTH_CONFIRM].some((o) => t.device.received.includes(o)), `${id} sent no handshake message`);
    s.close(); t.close();
  }));
  ok(`Xiaomi / Redmi: full session round trip for ${ids.length} models (noise, strengths, equalizer, gestures, switches)`);
}

// 28. Refusals: find my earbuds, handshake messages, unknown configuration ids, values a model does not have; the real link is off.
{
  const t = createXiaomiDemoTransport("redmi-buds-6-active");
  const s = new XiaomiSession(t, "redmi-buds-6-active");
  const logs = [];
  s.on("log", (l) => logs.push(l));
  s.start();
  for (let i = 0; i < 200 && !s.state.ready; i++) await sleep(30);
  const before = t.device.received.length;
  s.sendRaw(XM.OP.SET_CONFIG, [0x04, 0x00, 0x09, 0x01, 0x03]); // find my earbuds
  s.sendRaw(XM.OP.AUTH_CHALLENGE, [1, 2, 3]); s.sendRaw(XM.OP.AUTH_CONFIRM, [1, 0]);
  s.sendRaw(XM.OP.SET_CONFIG, [0x03, 0x00, 0x27, 0x01]); // an id the app does not change
  s.sendRaw(XM.OP.NOISE, [0x02, 0x04, 0x01]); // this model has no noise control
  s.sendRaw(XM.OP.SET_CONFIG, [0x04, 0x00, 0x0b, 0x01, 0x03]); // strength it does not have
  s.sendRaw(XM.OP.SET_CONFIG, [0x03, 0x00, 0x07, 0x0a]); // custom equalizer it does not have
  for (const op of [0x00, 0x01, 0x03, 0x10, 0x40, 0xf0, 0xff]) s.sendRaw(op, [0]);
  await sleep(400);
  assert.equal(t.device.received.length, before, "nothing refused reached the earbuds");
  assert.ok(logs.filter((l) => /Refusing/.test(l.text)).length >= 13, "each refusal is logged");
  s.close(); t.close();
  const gen = XM.specOf("xiaomi-generic");
  assert.equal(XM.refusal(gen, XM.OP.DEVICE_INFO, [0xff, 0xff, 0xff, 0xff]), null);
  for (const [op, pl] of [[XM.OP.NOISE, [2, 4, 1]], [XM.OP.SET_CONFIG, [3, 0, 7, 0]]]) assert.ok(XM.refusal(gen, op, pl), "a generic pair is read-only");
  assert.equal(XM.REAL_LINK, false, "the real link stays off until the handshake exists");
  // A session on a real link without a handshake sends nothing at all.
  const sent = [];
  const real = { kind: "native", send: (b) => sent.push(b), onData: () => {}, close: () => {} };
  const rs = new XiaomiSession(real, "redmi-buds-5-pro");
  rs.start(); rs.send(XM.Set.noise(XM.specOf("redmi-buds-5-pro"), "anc"));
  await sleep(100);
  assert.equal(sent.length, 0, "no handshake, no bytes");
  rs.close();
  ok("Xiaomi / Redmi: find-my-earbuds, handshake ids, unknown settings and missing values are refused; no handshake means nothing is sent");
}

// 29. Catalogue: names, scenes, demo-only models, fallbacks.
{
  const names = {
    "Redmi Buds 3 Pro": ["redmi-buds-3-pro", "xiaomi-redmi-buds-pro"], "Redmi Buds 5 Pro": ["redmi-buds-5-pro", "xiaomi-redmi-buds-pro"],
    "Redmi Buds 6 Pro": ["redmi-buds-6-pro", "xiaomi-redmi-buds-pro"], "Redmi Buds 6": ["redmi-buds-6", "xiaomi-redmi-buds-pro"],
    "Redmi Buds 6 Lite": ["redmi-buds-6-lite", "xiaomi-redmi-buds-lite"], "Redmi Buds 6 Active": ["redmi-buds-6-active", "xiaomi-redmi-buds-lite"],
    "REDMI Buds 8 Active": ["redmi-buds-8-active", "xiaomi-redmi-buds-lite"], "REDMI Buds 8 Lite": ["redmi-buds-8-lite", "xiaomi-redmi-buds-lite"],
    "Redmi Buds 4 Active": ["redmi-buds-4-active", "xiaomi-redmi-buds-lite"], "Xiaomi Buds 5 Pro": ["xiaomi-buds-5-pro", "xiaomi-buds-pro"],
    "Xiaomi Buds 4 Pro": ["xiaomi-buds-4-pro", "xiaomi-buds-pro"], "Xiaomi Buds 3T Pro": ["xiaomi-buds-3t-pro", "xiaomi-buds-pro"],
    "Redmi Buds 4 Pro": ["xiaomi-generic", "xiaomi-redmi-buds-lite"],
  };
  for (const [name, [id, scene]] of Object.entries(names)) {
    assert.equal(modelForName(name), id, name);
    const m = MODELS[id];
    assert.equal(m.scene, scene); assert.equal(m.driver, "xiaomi"); assert.equal(m.status, "experimental"); assert.equal(m.preview, true); assert.equal(m.kind, "earbuds");
    assert.equal(m.link, null, `${id} has no real link yet`);
    assert.equal(fallbackSceneFor(id), "sony-wfxm5");
    assert.deepEqual(m.uuids, [XM.UUID.service]);
  }
  assert.equal(matchScore("Redmi Buds 5 Pro"), 3);
  assert.equal(matchScore("Redmi Buds 4 Pro"), 2);
  assert.deepEqual(MODELS["redmi-buds-5-pro"].noise.map((n) => n.value), ["anc", "ambient", "off"]);
  assert.deepEqual(MODELS["redmi-buds-6-active"].noise, []);
  assert.equal(noiseOf("redmi-buds-5-pro", { noise: "anc" }), "anc");
  assert.equal(batteryOf("redmi-buds-5-pro", { batteryL: 80, batteryR: 60, batteryCase: 90 }).pct, 60);
  assert.equal(modelForName("Realme Buds Air 7"), "realme-air7", "other families are not taken over");
  ok("Xiaomi / Redmi catalogue (12 models + generic, scenes, demo only, fallbacks)");
}

{
  const win = isWindows("Mozilla/5.0 (Windows NT 10.0; Win64; x64)");
  assert.equal(win, true);
  assert.equal(isWindows("Mozilla/5.0 (X11; Linux x86_64)"), false);
  const sony = (o) => sonyLdacNote({ connected: true, preferQuality: true, windows: true, ...o });
  assert.match(sony({ codec: "AAC" }), /report AAC.*has no LDAC/);
  assert.match(sony({ codec: "AAC", preferQuality: false }), /needs Prioritize sound quality/);
  assert.doesNotMatch(sony({ codec: "LDAC" }), /has no LDAC/, "LDAC already in use: no how-to");
  assert.doesNotMatch(sony({ codec: "Unknown" }), /report/);
  assert.doesNotMatch(sony({ codec: "AAC", connected: false, preferQuality: false }), /report|Prioritize/, "nothing claimed while disconnected");
  assert.equal(sony({ codec: "SBC", windows: false }), "The headphones report SBC.");
  assert.match(soundcoreLdacNote({ model: "liberty", windows: true }), /has no LDAC.*soundcore phone app/);
  assert.doesNotMatch(soundcoreLdacNote({ model: "liberty4", windows: true }), /phone app/);
  assert.equal(soundcoreLdacNote({ model: "liberty", windows: false }), "");
  ok("LDAC notes (codec reported, Windows limit, soundcore)");
}
{
  assert.equal(hasLdac("xm6"), true);
  assert.equal(hasLdac("liberty"), true);
  for (const id of Object.keys(MODELS).filter((m) => !["sony", "soundcore"].includes(MODELS[m].driver))) assert.equal(hasLdac(id), false, id);
  const base = { connected: true, driver: "sony", model: "xm6", codec: "AAC", allowed: true, reported: true, demo: false, simulated: null, path: "" };
  assert.match(formatLine(base), /report AAC/);
  assert.match(formatLine({ ...base, connected: false }), /Not connected/);
  for (const codec of [null, "Unknown"]) assert.equal(formatLine({ ...base, codec }), NO_FORMAT);
  assert.equal(formatLine({ ...base, driver: "soundcore", model: "liberty", codec: "LDAC" }), NO_FORMAT);
  assert.match(formatLine({ ...base, demo: true }), /^Simulated format: AAC/);
  assert.match(formatLine({ ...base, demo: true, simulated: "LDAC" }), /^Simulated format: LDAC/);
  assert.equal(headphoneStep(base).state, "on");
  assert.equal(headphoneStep({ ...base, allowed: false }).canTurnOn, true);
  assert.equal(headphoneStep({ ...base, reported: false }).state, "checking");
  assert.equal(headphoneStep({ ...base, connected: false }).canTurnOn, false);
  assert.match(headphoneStep({ ...base, allowed: false }).before, /reconnect/);
  assert.equal(headphoneStep(base).before, "");
  assert.match(headphoneStep({ ...base, driver: "soundcore", model: "liberty" }).extra, /phone app/);
  assert.equal(checkStep({ ...base, connected: false }).state, "disconnected");
  assert.equal(checkStep({ ...base, codec: "LDAC" }).caveat, TWO_DEVICES);
  for (const path of ["", "driver", "usb"]) for (const allowed of [true, false]) {
    const r = checkStep({ ...base, path, allowed });
    assert.equal(r.state, "other");
    assert.ok(r.fixes.length >= 3 && r.fixes.length <= 4);
    assert.match(r.fixes.join(" "), allowed ? /two connected/ : /step 1/);
  }
  assert.equal(checkStep({ ...base, driver: "soundcore" }).state, "unreported");
  assert.equal(checkStep({ ...base, demo: true }).state, "waiting");
  assert.match(checkStep({ ...base, demo: true, simulated: "LDAC" }).title, /^Simulated/);
  assert.equal(checkStep({ ...base, demo: true, simulated: "AAC", allowed: false }).state, "other");
  assert.match(choices("sony")[1].catch, /own Bluetooth.*haven't tested/);
  assert.match(choices("soundcore")[1].catch, /only one device/);
  assert.equal(spotTransmitter(["Speakers (Realtek)", "Speakers (FIIO BT11)"]), "Speakers (FIIO BT11)");
  assert.equal(spotTransmitter(["Speakers (BT110)"]), null);
  for (const url of Object.values(LINKS)) assert.match(url, /^https:\/\//);
  ok("LDAC setup guide (statuses, unknown format, two devices, unsupported models, demo)");
}
{
  const shown = previewModels();
  for (const m of shown) assert.equal(searchModels(m.name, shown)[0]?.name, m.name, `searching "${m.name}" finds it first`);
  ok("search: a full model name always comes first");
}
await testNewBrands({ ok, sleep });
await testHid({ ok });

console.log(`\n${passed} checks passed`);
process.exit(0);
