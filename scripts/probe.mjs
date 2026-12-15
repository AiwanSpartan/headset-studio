// Command-line probe: connects through the native bridge, runs the handshake and the read-only
// queries, and prints what the headset reports. Sends no settings changes.
//   node scripts/probe.mjs            -> lists paired devices, picks the first "WH-1000XM6"
//   node scripts/probe.mjs <address>  -> 12 hex digits, e.g. 001a7dda7113
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { Session } from "../src/protocol/session.js";
import { hex } from "../src/protocol/framing.js";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const ps = spawn("powershell.exe", ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-File", path.join(root, "bridge", "bridge.ps1")], { stdio: ["pipe", "pipe", "inherit"] });

let dataCb = () => {};
const transport = {
  send: (bytes) => ps.stdin.write("TX " + hex(bytes) + "\n"),
  onData: (cb) => (dataCb = cb),
};
const devices = [];
let session;
let buf = "";

ps.stdout.on("data", (chunk) => {
  buf += chunk.toString("ascii");
  let i;
  while ((i = buf.indexOf("\n")) >= 0) {
    const line = buf.slice(0, i).trim();
    buf = buf.slice(i + 1);
    if (line) handle(line);
  }
});

function handle(line) {
  const [cmd, ...rest] = line.split(" ");
  if (cmd === "READY") ps.stdin.write("LIST\n");
  else if (cmd === "DEV") devices.push({ addr: rest[0], name: Buffer.from(rest[1] || "", "hex").toString("utf8") });
  else if (cmd === "LISTED") {
    const want = process.argv[2];
    const dev = want ? { addr: want, name: "?" } : devices.find((d) => /WH-1000XM6/i.test(d.name));
    if (!dev) { console.log("No WH-1000XM6 paired. Devices:", devices); quit(); return; }
    console.log(`Connecting to ${dev.name} (${dev.addr})...`);
    ps.stdin.write(`CONNECT ${dev.addr}\n`);
  } else if (cmd === "CONNECTED") {
    console.log("RFCOMM connected, service", rest[1]);
    session = new Session(transport);
    session.on("log", (l) => console.log(`  [${l.kind}] ${l.text}`));
    session.start();
    setTimeout(() => {
      const s = { ...session.state };
      console.log("\nReported state:\n", JSON.stringify(s, null, 1));
      console.log("Keys reported by headset:", [...session.known].join(", "));
      quit();
    }, 9000);
  } else if (cmd === "RX") dataCb(Uint8Array.from(rest.map((h) => parseInt(h, 16))));
  else console.log(line);
}

function quit() {
  try { ps.stdin.write("QUIT\n"); } catch {}
  setTimeout(() => process.exit(0), 500);
}
