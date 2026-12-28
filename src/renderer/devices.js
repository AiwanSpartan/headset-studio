// Headsets this PC has connected to before, newest first. Kept in localStorage so the home screen can
// list them with when they were last used and their last known battery.
import { batteryOf } from "./models.js";

const KEY = "studio.devices";
const LEGACY_LAST = "xm6.lastDevice";
export const HOME_SELECTION = "studio.homeSel";

export const deviceId = (t) => (t.address ? String(t.address).toLowerCase() : `${t.kind}:${t.model || "xm6"}`);

function read() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || "null");
    if (Array.isArray(list)) {
      if (localStorage.getItem(LEGACY_LAST) !== null) localStorage.removeItem(LEGACY_LAST);
      return list;
    }
  } catch {}
  // First run with this version: carry over the single "last device" from before.
  try {
    const last = JSON.parse(localStorage.getItem(LEGACY_LAST) || "null");
    if (last && last.kind && last.kind !== "demo") {
      const seeded = [{ ...last, id: deviceId(last), lastConnected: null, battery: null }];
      localStorage.setItem(KEY, JSON.stringify(seeded));
      localStorage.removeItem(LEGACY_LAST);
      return seeded;
    }
  } catch {}
  return [];
}
const write = (list) => localStorage.setItem(KEY, JSON.stringify(list));

export function knownDevices() {
  return read().sort((a, b) => (b.lastConnected || 0) - (a.lastConnected || 0));
}

/** Record a successful connection (demo connections are not remembered). */
export function rememberDevice(target, model) {
  if (!target || target.kind === "demo") return;
  const id = deviceId(target);
  const saved = read();
  const list = saved.filter((d) => d.id !== id);
  const prev = saved.find((d) => d.id === id && d.model === model) || {};
  list.unshift({ ...prev, id, kind: target.kind, address: target.address || null, name: target.name || prev.name || null,
    model, manualModel: target.manualModel === true, lastConnected: Date.now() });
  write(list.slice(0, 12));
}

export function updateDevice(id, patch) {
  const list = read();
  const d = list.find((x) => x.id === id);
  if (!d) return;
  if (Object.entries(patch).every(([k, v]) => JSON.stringify(d[k]) === JSON.stringify(v))) return;
  Object.assign(d, patch);
  write(list);
}

// Exclude preview defaults, including the other bud when only one has reported.
export function confirmedBattery(model, session) {
  const fields = {};
  for (const key of ["battery", "batteryL", "batteryR", "batteryCase", "caseBattery", "charging", "chargingL", "chargingR"]) {
    if (session.known.has(key)) fields[key] = session.state[key];
  }
  return batteryOf(model, fields);
}

export function rememberReadings(id, model, session, patch) {
  const record = {};
  if (patch.firmware && session.known.has("firmware")) record.firmware = patch.firmware;
  if (Object.keys(patch).some(k => /^(battery|caseBattery)/.test(k))) {
    const b = confirmedBattery(model, session);
    if (b.parts && Object.values(b.parts).some(Number.isFinite)) record.battery = { L: b.parts.L, R: b.parts.R, case: b.parts.C };
    else if (Number.isFinite(b.pct)) record.battery = { pct: b.pct };
  }
  if (Object.keys(record).length) updateDevice(id, record);
}

export function forgetDevice(id) {
  write(read().filter((d) => d.id !== id));
  localStorage.removeItem(LEGACY_LAST);
  if (localStorage.getItem(HOME_SELECTION) === "dev:" + id) localStorage.removeItem(HOME_SELECTION);
}

/** "just now", "5 min ago", "yesterday", "3 days ago"… */
export function ago(ts) {
  if (!ts) return "Connected before";
  const s = Math.max(0, (Date.now() - ts) / 1000);
  if (s < 60) return "Just now";
  if (s < 3600) return `${Math.round(s / 60)} min ago`;
  if (s < 86400) return `${Math.round(s / 3600)} h ago`;
  const days = Math.round(s / 86400);
  return days === 1 ? "Yesterday" : days < 30 ? `${days} days ago` : new Date(ts).toLocaleDateString();
}
