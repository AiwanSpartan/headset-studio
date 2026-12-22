// WebHID link to a USB gaming headset's dongle. Only devices in app/hid-allow.cjs are ever asked for or opened.
import allow from "../../../app/hid-allow.cjs";

const reportsOf = (collections, kind) => (collections || []).flatMap((c) => [...(c[kind] || []), ...reportsOf(c.children, kind)]);
const sizeOf = (report) => Math.ceil((report.items || []).reduce((n, i) => n + i.reportSize * i.reportCount, 0) / 8);
const reportIn = (device, kind, id) => reportsOf(device.collections, kind).find((r) => r.reportId === id);

/** Fit the data to the report the device declares (zero padding only is ever added or dropped). */
export function fit(data, size) {
  if (!size || data.length === size) return Uint8Array.from(data);
  if (data.length > size && data.slice(size).some((b) => b)) return Uint8Array.from(data);
  const out = new Uint8Array(size);
  out.set(data.slice(0, size));
  return out;
}

/** Which listed headset is plugged in (asked for from the connect dialog). Returns its model id, or null. */
export async function detectHid(hid = typeof navigator !== "undefined" ? navigator.hid : null) {
  if (!hid) return null;
  const find = (devices) => Object.keys(allow.ALLOW).find((id) => devices.some((d) => allow.matches(d, allow.ALLOW[id]) && allow.hasUsage(d, allow.ALLOW[id])));
  return find(await hid.getDevices()) || find(await hid.requestDevice({ filters: allow.filtersFor(Object.values(allow.ALLOW)) })) || null;
}

export async function openHid(model, hid = typeof navigator !== "undefined" ? navigator.hid : null) {
  const entry = allow.ALLOW[model];
  if (!entry) throw new Error("This headset can only be tried as a demo.");
  if (!hid) throw new Error("USB headsets need the desktop app.");
  const ours = (d) => allow.matches(d, entry);
  let devices = (await hid.getDevices()).filter(ours);
  if (!devices.length) devices = (await hid.requestDevice({ filters: allow.filtersFor([entry]) })).filter(ours);
  const primary = devices.find((d) => allow.hasUsage(d, entry));
  if (!primary) throw new Error("No USB dongle found for this model. Plug in the headset's USB dongle, then connect.");
  const used = [primary, ...devices.filter((d) => d !== primary && d.productId === primary.productId && (entry.extra || []).some((u) => allow.hasUsage(d, u)))];

  let dataCb = () => {};
  let closeCb = null;
  const onReport = (e) => {
    const data = new Uint8Array(e.data.buffer, e.data.byteOffset, e.data.byteLength);
    dataCb(e.reportId ? [e.reportId, ...data] : [...data]);
  };
  const onGone = (e) => { if (e.device === primary && closeCb) { const cb = closeCb; closeCb = null; cb("USB dongle removed"); } };
  for (const d of used) {
    if (!d.opened) await d.open();
    d.addEventListener("inputreport", onReport);
  }
  hid.addEventListener?.("disconnect", onGone);
  const send = (kind, method) => async (bytes) => {
    const [id, ...data] = bytes;
    const device = used.find((d) => reportIn(d, kind, id)) || primary;
    const report = reportIn(device, kind, id);
    await device[method](id, fit(data, report ? sizeOf(report) : 0));
  };
  return {
    kind: "hid",
    productId: primary.productId,
    write: send("outputReports", "sendReport"),
    feature: send("featureReports", "sendFeatureReport"),
    onData: (cb) => (dataCb = cb),
    onClose: (cb) => (closeCb = cb),
    close: async () => {
      closeCb = null;
      hid.removeEventListener?.("disconnect", onGone);
      for (const d of used) { d.removeEventListener("inputreport", onReport); try { await d.close(); } catch {} }
    },
  };
}
