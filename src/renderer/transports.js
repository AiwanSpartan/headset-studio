// Byte transports the Session can run on: the native Windows RFCOMM bridge, Web Serial, or the demo headset.
import { hex } from "../protocol/framing.js";
import { createDemoTransport } from "../protocol/fake-device.js";
import { createLibertyDemoTransport } from "../protocol/soundcore/fake-device.js";
import { createSamsungDemoTransport } from "../protocol/samsung/fake-device.js";
import { driverOf } from "./models.js";

const SONY_UUIDS = ["956c7b26-d49a-4ba8-b03f-b17d393cb6e2", "96cc203e-5068-46ad-b32d-e316f5e069ba"];
const native = typeof window !== "undefined" ? window.native : undefined;

/* ------------------------------------------------------------------ native bridge */

class Bridge {
  constructor() {
    this.ready = null;
    this.handlers = new Set();
    this.dataCb = null;
    this.closeCb = null;
    if (native) native.onBridgeLine((line) => this._line(line));
  }

  get available() { return !!native; }

  start() {
    if (!native) return Promise.reject(new Error("Native bridge needs the desktop app"));
    if (!this.ready) {
      this.ready = new Promise((resolve, reject) => {
        const off = this._wait((cmd, rest) => {
          if (cmd === "READY") { off(); resolve(); }
          if (cmd === "ERR" && rest.startsWith("compile")) { off(); this.ready = null; reject(new Error(rest)); }
          if (cmd === "EXIT") { off(); this.ready = null; reject(new Error("Bridge exited (" + rest + ")")); }
        });
        native.bridgeStart().then((ok) => { if (!ok) { off(); this.ready = null; reject(new Error("Native bridge is Windows-only")); } });
        setTimeout(() => { off(); reject(new Error("Bridge did not start in time")); }, 20000);
      });
    }
    return this.ready;
  }

  _wait(fn) { this.handlers.add(fn); return () => this.handlers.delete(fn); }

  _line(line) {
    const sp = line.indexOf(" ");
    const cmd = sp < 0 ? line : line.slice(0, sp);
    const rest = sp < 0 ? "" : line.slice(sp + 1);
    if (cmd === "RX" && this.dataCb) this.dataCb(Uint8Array.from(rest.split(" ").map((h) => parseInt(h, 16))));
    if ((cmd === "CLOSED" || cmd === "EXIT") && this.closeCb) { const cb = this.closeCb; this.closeCb = null; cb(rest); }
    if (cmd === "EXIT") this.ready = null;
    for (const h of [...this.handlers]) h(cmd, rest);
  }

  async list() {
    await this.start();
    return new Promise((resolve) => {
      const out = [];
      const off = this._wait((cmd, rest) => {
        if (cmd === "DEV") {
          const [addr, nameHex = ""] = rest.split(" ");
          const bytes = Uint8Array.from((nameHex.match(/../g) || []).map((h) => parseInt(h, 16)));
          out.push({ address: addr, name: new TextDecoder().decode(bytes) || addr });
        }
        if (cmd === "LISTED") { off(); resolve(out); }
      });
      native.bridgeSend("LIST");
    });
  }

  async connect(address, onInfo, uuids = null) {
    await this.start();
    return new Promise((resolve, reject) => {
      const off = this._wait((cmd, rest) => {
        if (cmd === "INFO") onInfo && onInfo(rest);
        if (cmd === "CONNECTED") { off(); resolve(rest.split(" ")[1]); }
        if (cmd === "ERR" && rest.startsWith("connect")) { off(); reject(new Error(rest.replace(/^connect:\s*/, ""))); }
        if (cmd === "EXIT") { off(); reject(new Error("Bridge stopped")); }
      });
      native.bridgeSend("CONNECT " + address + (uuids && uuids.length ? " " + uuids.join(",") : ""));
    });
  }
}

export const bridge = new Bridge();

export async function openNative(address, onInfo, uuids) {
  const service = await bridge.connect(address, onInfo, uuids);
  return {
    kind: "native",
    service,
    send: (bytes) => native.bridgeSend("TX " + hex(bytes)),
    onData: (cb) => (bridge.dataCb = cb),
    onClose: (cb) => (bridge.closeCb = cb),
    close: () => { bridge.closeCb = null; return native.bridgeSend("CLOSE"); },
  };
}

/* ------------------------------------------------------------------ Web Serial */

export const webSerialAvailable = () => typeof navigator !== "undefined" && "serial" in navigator;

export async function openWebSerial(uuids = SONY_UUIDS) {
  if (!webSerialAvailable()) throw new Error("Web Serial isn't available");
  const port = await navigator.serial.requestPort({
    allowedBluetoothServiceClassIds: uuids,
    filters: uuids.map((u) => ({ bluetoothServiceClassId: u })),
  });
  await port.open({ baudRate: 9600 });
  const writer = port.writable.getWriter();
  const reader = port.readable.getReader();
  let dataCb = () => {};
  let closeCb = null;
  let closing = false;
  (async () => {
    try {
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        if (value) dataCb(value);
      }
    } catch (e) { /* port lost */ }
    if (!closing && closeCb) closeCb("port closed");
  })();
  return {
    kind: "webserial",
    send: (bytes) => writer.write(bytes),
    onData: (cb) => (dataCb = cb),
    onClose: (cb) => (closeCb = cb),
    close: async () => {
      closing = true;
      try { await reader.cancel(); } catch {}
      try { reader.releaseLock(); writer.releaseLock(); await port.close(); } catch {}
    },
  };
}

/* ------------------------------------------------------------------ demo */

// Each demo device is built with the model id (the Samsung simulator speaks a different layout per model).
const DRIVER_DEMO = { sony: createDemoTransport, soundcore: createLibertyDemoTransport, samsung: createSamsungDemoTransport };
export function openDemo(model = "xm6") {
  const t = DRIVER_DEMO[driverOf(model)](model);
  t.onClose = () => {};
  return t;
}
