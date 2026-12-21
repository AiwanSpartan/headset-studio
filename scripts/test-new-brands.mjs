// Apple, Sennheiser and EarFun: called from test-protocol.mjs (so it runs on the same simulated clock).
// The byte examples are the ones the open-source projects document (Gadgetbridge's tests; momentum-control and hushd
// for the MOMENTUM 4). None of this has been run against real hardware.
import assert from "node:assert/strict";
import { encode, Parser, hex } from "../src/protocol/gaia.js";
import * as SN from "../src/protocol/sennheiser/commands.js";
import { SennheiserSession, DEFAULT_STATE as SN_STATE } from "../src/protocol/sennheiser/session.js";
import { createSennheiserDemoTransport } from "../src/protocol/sennheiser/fake-device.js";
import * as EF from "../src/protocol/earfun/commands.js";
import { EarFunSession } from "../src/protocol/earfun/session.js";
import { createEarFunDemoTransport } from "../src/protocol/earfun/fake-device.js";
import { AppleSession, createAppleDemoTransport } from "../src/protocol/apple/session.js";
import { MODELS, BRAND_GROUPS, modelForName, brandGroup, batteryOf, noiseOf } from "../src/renderer/models.js";

const bytes = (h) => Uint8Array.from(h.replace(/\s/g, "").match(/../g).map((x) => parseInt(x, 16)));
const plain = (b) => hex(b).replace(/ /g, "");

export async function testNewBrands({ ok, sleep }) {
  const sn = (cmd, payload) => plain(encode(cmd, payload, { vendor: SN.VENDOR }));
  assert.equal(sn(0x1201), "ff03000004951201");
  assert.equal(sn(SN.CMD.register, [3]), "ff0300010495000703");
  assert.equal(sn(SN.CMD.transparentSet, [1]), "ff0300010495180401");
  assert.equal(sn(SN.CMD.ancModeSet, [SN.WIND, 0]), "ff03000204951a000100");
  assert.equal(sn(SN.CMD.ancGet), "ff03000004951a05");
  assert.equal(sn(SN.CMD.battery), "ff03000004950603");

  // Three replies in one stream, split in the middle of a frame.
  const stream = bytes("ff03000604951301000500060003 ff04000304950683505064 ff04000004951b04");
  const parser = new Parser();
  const frames = [...parser.push(stream.slice(0, 17)), ...parser.push(stream.slice(17))];
  assert.deepEqual(frames.map((f) => [f.command, plain(f.payload)]), [[0x1301, "000500060003"], [0x0683, "505064"], [0x1b04, ""]]);
  const one = (h) => new Parser().push(bytes(h)).map((f) => [f.command, plain(f.payload)]);
  assert.deepEqual(one("ff0400010495278100"), [[0x2781, "00"]]);
  assert.deepEqual(one("0012ff7fff04000104951a8501"), [[0x1a85, "01"]], "resynchronises after rubbish");
  assert.deepEqual(one("ff030101049518850100"), [], "a wrong checksum is dropped");
  assert.deepEqual(one("ff03010104951a8501f3"), [[0x1a85, "01"]]);
  ok("GAIA framing matches the documented Sennheiser byte examples");

  const settle = async (s) => { while (s.queue.length || s.timer || s.inflight) await sleep(30); await sleep(60); };
  const connect = async (Session, link, id) => {
    const t = link(id), s = new Session(t, id), sent = [];
    s.on("frame", (f) => f.dir === "tx" && sent.push(plain(f.bytes)));
    s.start();
    await settle(s);
    return { s, dev: t.device, sent, t };
  };

  // The MOMENTUM 4's documented reply to "is noise cancelling on?".
  {
    let data;
    const s = new SennheiserSession({ send() {}, onData: (cb) => (data = cb) }, "momentum4");
    data(bytes("ff 03 00 01 04 95 1b 05 01"));
    assert.equal(s.state.noiseMode, "anc");
    data(bytes("ff04000304950683505064")); // a battery notification from the earbuds
    assert.deepEqual([s.state.batteryL, s.state.batteryR, s.state.batteryCase], [80, 80, 100]);
    s.close();
  }

  for (const id of ["momentum4", "momentumtw4"]) {
    const { s, dev } = await connect(SennheiserSession, createSennheiserDemoTransport, id);
    assert.ok(s.state.ready, `${id} ready`);
    assert.equal(s.state.firmware, "2.13.8");
    assert.equal(s.state.noiseMode, "anc");
    assert.deepEqual(s.state.eq, [15, 0, -5, 10, 20]);
    assert.equal(batteryOf(id, s.state).pct, id === "momentum4" ? 72 : 80);
    assert.equal(noiseOf(id, s.state), "anc");
    for (const mode of ["ambient", "off", "anc"]) {
      s.send(SN.Set.noise(mode));
      await settle(s);
      assert.equal(s.state.noiseMode, mode, `${id} ${mode}`);
    }
    s.send(SN.Set.eq(SN.specOf(id), [-80, -10, 0, 10, 80]));
    await settle(s);
    assert.deepEqual(dev.s.eq, [-60, -10, 0, 10, 60], "gains are limited to 6 dB");
    s.send(SN.Set.level(SN.specOf(id), 60));
    await settle(s);
    assert.equal(s.state.transparencyLevel, id === "momentum4" ? 60 : 50, "the earbuds step in quarters");
    assert.deepEqual(dev.unexpected, []);
    s.close();
  }
  assert.ok(SN.Set.eq(SN.SPECS.momentum4, [0, 0, 0, 0, 0]).some((r) => r.cmd === SN.CMD.soundModeSet), "the MOMENTUM 4 applies its equalizer");
  for (const bad of [0x0040, 0x1405, 0x1406, 0x0200, 0x0642]) assert.ok(SN.guard({ cmd: bad }, SN.SPECS.momentum4), `refuses ${bad.toString(16)}`);
  {
    const { s, dev, sent } = await connect(SennheiserSession, createSennheiserDemoTransport, "sennheiser-generic");
    const before = sent.length;
    s.send([...SN.Set.noise("anc").slice(0, 2), ...SN.Set.bass(true), { cmd: 0x0040, payload: [], label: "factory reset" }]);
    await settle(s);
    assert.equal(sent.length, before, "an unknown Sennheiser is only read");
    assert.deepEqual(dev.unexpected, []);
    s.close();
  }
  assert.deepEqual(SN_STATE.caps, {});
  ok("Sennheiser MOMENTUM 4 and True Wireless 4 against the simulator (allow-list, unknown models read only)");

  assert.deepEqual(new Parser().push(bytes("ff030002000a03070064")).map((f) => [f.vendor, f.command, plain(f.payload)]), [[0x000a, 0x0307, "0064"]]);
  assert.deepEqual(EF.decode(EF.CMD.batteryR, bytes("0064")), { batteryR: 100 });
  assert.deepEqual(EF.decode(EF.CMD.batteryCase, bytes("0000")), { batteryCase: null });
  for (const id of ["earfun-airpro4", "earfun-freepro3", "earfun-airs"]) {
    const spec = EF.specOf(id);
    const { s, dev, sent } = await connect(EarFunSession, createEarFunDemoTransport, id);
    assert.ok(s.state.ready, `${id} ready`);
    assert.equal(sent[0], "ff040000000a0309");
    assert.equal(s.state.firmware, "1.3.0");
    assert.equal(batteryOf(id, s.state).pct, 90);
    for (const mode of ["ambient", "off", "anc"]) {
      s.send(EF.Set.noise(mode));
      await settle(s);
      assert.equal(s.state.noiseMode, mode, `${id} ${mode}`);
    }
    s.send(EF.Set.game(true));
    await settle(s);
    assert.equal(s.state.gameMode, true);
    const from = sent.length;
    s.send(EF.Set.eq(spec, spec.bands.map(() => 9)));
    await settle(s);
    const packets = sent.slice(from);
    assert.equal(packets.length, 10, "ten filters each");
    assert.ok(packets.every((p) => p.length === 34 && p.startsWith("ff040009001d0e01")));
    assert.equal(packets[0].slice(16), id === "earfun-airs" ? "a1ff9800bd01680b33" : "a1ff98005e01680b33", "+6 dB at most, as 360");
    assert.equal(dev.filters.length, 10);
    assert.deepEqual(dev.unexpected, []);
    s.close();
  }
  for (const bad of [0x0305, 0x0308, 0x0302]) assert.ok(EF.guard({ cmd: bad }, EF.SPECS["earfun-airpro4"]), `refuses ${bad.toString(16)}`);
  assert.ok(EF.guard({ cmd: EF.CMD.ambientSet }, EF.SPECS["earfun-generic"]));
  assert.ok(EF.guard({ cmd: EF.CMD.eqSet }, EF.SPECS["earfun-airpro4"]), "the equalizer only goes out under its own vendor id");
  ok("EarFun Air Pro 4, Free Pro 3 and Air S against the simulator (equalizer filters, allow-list)");

  {
    const t = createAppleDemoTransport();
    let writes = 0;
    t.send = () => writes++;
    const s = new AppleSession(t, "airpodsmax");
    s.start(); s.noise("ambient"); s.send({}); s.sendRaw([1]);
    assert.equal(s.state.noiseMode, "ambient");
    assert.equal(writes, 0);
    s.close();
  }
  for (const id of ["airpodspro3", "airpodspro2", "airpods5", "airpods4anc", "airpods4", "airpodsmax", "apple-generic"]) assert.equal(MODELS[id].link, null, `${id} is demo only`);
  const names = { "AirPods Max": "airpodsmax", "AirPods Pro": "apple-generic", "AirPods": "apple-generic", "MOMENTUM 4": "momentum4", "MOMENTUM TW 4": "momentumtw4", "ACCENTUM Plus": "sennheiser-generic",
    "EarFun Air Pro 4": "earfun-airpro4", "EarFun Air Pro 4+": "earfun-generic", "EarFun Free Pro 3": "earfun-freepro3", "EarFun Air S": "earfun-airs" };
  for (const [name, id] of Object.entries(names)) assert.equal(modelForName(name), id, name);
  assert.ok(!modelForName("MOMENTUM 3").startsWith("sennheiser") && modelForName("MOMENTUM 3") !== "momentum4", "the MOMENTUM 3 is not claimed");
  for (const id of ["airpodspro3", "momentum4", "earfun-airs"]) assert.ok(BRAND_GROUPS.includes(brandGroup(id)), id);
  ok("Apple (demo only, nothing sent), Sennheiser and EarFun catalogue entries");
}
