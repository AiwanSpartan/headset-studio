import schema from "../../app/compatibility.cjs";
import { MODELS, canConnect } from "./models.js";

// Generate the same allow-list for the packaged app and collector from the real drivers.
export const reportModels = Object.fromEntries(Object.values(MODELS).filter(m => canConnect(m.id)).map(m => {
  const usb = m.driver === "hid";
  const ble = m.driver === "bw" || (m.driver === "jbl" && m.link === "ble");
  return [m.id, {
    links: usb ? ["usb"] : ble ? ["ble"] : ["bluetooth", "webserial"],
    matches: m.generic ? ["family"] : usb ? ["selected"] : ["recognized", "selected"],
    sony: m.driver === "sony",
  }];
}));

export function connectionFailure(message) {
  const text = String(message || "");
  if (/^UNSUPPORTED:|NEEDS-NATIVE|No port selected|NotFoundError|cancelled|canceled|AbortError/i.test(text)) return null;
  if (/No USB dongle/i.test(text)) return "no-dongle";
  if (/timed? out|timeout|10060|failed to respond/i.test(text)) return "timeout";
  if (/busy/i.test(text)) return "busy";
  if (/refused|denied|10061/i.test(text)) return "refused";
  if (/unreachable/i.test(text)) return "unreachable";
  return "failed";
}

// Read the driver's confirmed fields only. UI defaults and optimistic edits in store.state
// are not evidence that the headset understands a command.
export function summary({ model, conn, session }, version, outcome = null) {
  if (!Object.hasOwn(reportModels, model)) return null;
  const m = reportModels[model];
  const link = { native: m.links[0] === "ble" ? "ble" : "bluetooth", hid: "usb", webserial: "webserial" }[conn.kind];
  if (!m.links.includes(link)) return null;
  const match = MODELS[model].generic ? "family" :
    conn.kind === "native" && conn.name && MODELS[model].match?.test(conn.name) ? "recognized" : "selected";
  const report = { schema: schema.SCHEMA, version, model, match, link, outcome, features: [], unread: [], firmwareMajor: null, protocol: null, eqBands: null };
  if (!outcome && conn.status === "idle") report.outcome = conn.failure;
  if (!outcome && conn.status === "connected" && session?.known?.size) {
    const { known, state } = session;
    const read = k => known.has(k) ? state[k] : null;
    // Some drivers mark a failed read in caps even if the device never replied.
    const caps = read("caps");
    report.outcome = known.size === 1 && known.has("caps") ? "no-data" : "reply";
    for (const feature of Object.keys(schema.FEATURES).sort()) {
      const keys = schema.FEATURES[feature];
      if (keys.some(k => read(k) != null)) report.features.push(feature);
      else if (keys.some(k => caps?.[k] === false)) report.unread.push(feature);
    }
    const firmware = read("firmware");
    const major = typeof firmware === "string" && /^v?(\d{1,2})(?:\.\d{1,3}){1,3}$/i.exec(firmware);
    if (major) report.firmwareMajor = Number(major[1]);
    if (m.sony && ["v1", "v2"].includes(read("protocol"))) report.protocol = read("protocol");
    const bands = read("eqBands") ?? read("customEq") ?? read("eq");
    if (Array.isArray(bands) && bands.length > 0 && bands.length <= 32) report.eqBands = bands.length;
  }
  return schema.validReport(report, reportModels, version) ? report : null;
}

// Only subscribed while sharing is on. Sample once after initial reads settle. Never poll
// hardware, follow setting changes, or assign a silent failure to a voluntary disconnect.
export function observeConnections(store, subscribe, version, send) {
  let active, timer;
  function publish(report) {
    if (report) void send(report).catch(() => {}); // optional diagnostics must never interrupt a connection
  }
  function stop() {
    clearTimeout(timer);
    active = null;
  }
  function observe() {
    const { conn, session, model } = store;
    if (active && active.session === session && conn.status === "connected") return;
    if (active && conn.dropped) publish(active.dropped);
    stop();
    if (conn.kind === "demo") return;
    if (conn.status === "connected" && session) {
      active = { session, dropped: summary(store, version, "dropped") };
      timer = setTimeout(() => {
        if (store.session === session && store.model === model && store.conn.status === "connected") {
          publish(summary(store, version, session.known.size ? null : "no-reply"));
        }
        active = null;
      }, 20000);
    } else if (conn.status === "idle" && conn.failure) publish(summary(store, version));
  }
  const unsubscribe = subscribe((_store, keys) => { if (keys.includes("conn")) observe(); });
  if (store.conn.status === "connected") observe();
  return () => { unsubscribe(); stop(); };
}
