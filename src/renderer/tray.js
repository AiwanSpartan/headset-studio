import { confirmedBattery } from "./devices.js";
import { modelInfo, noiseOf, supportOf, SUPPORT } from "./models.js";
import { desktopSettings } from "../site/desktop-settings.js";

const percent = n => Number.isFinite(n) && n >= 0 && n <= 100 ? Math.round(n) : null;

export function batteryStatus(model, session) {
  const { pct, charging, parts } = confirmedBattery(model, session);
  const buds = parts ? ["L", "R"].filter(side => percent(parts[side]) != null) : [];
  if (!buds.length) return { battery: percent(pct), charging, remaining: charging ? null : percent(pct) };
  // A charging bud should neither trigger a warning nor hide one for the other ear.
  const isCharging = key => session.known.has(key) && session.state[key];
  const inUse = buds.filter(side => !isCharging("charging" + side) && !isCharging("charging"));
  return { battery: percent(pct), charging: !inUse.length,
    remaining: inUse.length ? percent(Math.min(...inUse.map(side => parts[side]))) : null };
}

function noiseModes(model, session) {
  const m = modelInfo(model);
  if (supportOf(model) === SUPPORT.readonly || !desktopSettings(m).noise ||
      !["noise", "noiseMode", "ambient"].some(k => session.known.has(k) && session.state[k] != null)) return [];
  return m.noise.map(n => n.value);
}

export function startTray({ store, subscribe, actions, native, toast }) {
  let threshold = store.ui.lowBattery;
  let current = null, sequence = 0, last;
  const warned = new Set(); // in-memory only, survives a brief link drop
  const active = () => store.conn.status === "connected" && store.conn.kind !== "demo" ? store.session : null;
  function refresh() {
    if (threshold !== store.ui.lowBattery) {
      threshold = store.ui.lowBattery;
      warned.clear();
    }
    const session = active();
    if (current !== session) { current = session; sequence++; }
    const state = { threshold, session: session ? sequence : 0 };
    let alert = null;
    if (session) {
      const { battery, charging, remaining } = batteryStatus(store.model, session);
      const modes = noiseModes(store.model, session);
      const mode = modes.length ? noiseOf(store.model, store.state) : null;
      Object.assign(state, { battery, charging, modes, mode });
      const id = store.conn.deviceId;
      if (battery != null && battery >= threshold + 5) warned.delete(id);
      if (threshold && remaining != null && remaining <= threshold && !warned.has(id)) {
        warned.add(id);
        alert = remaining;
      }
    }
    const key = JSON.stringify(state);
    if (key === last && alert == null) return;
    last = key;
    native.trayState({ ...state, alert }).catch(() => false).then(ok => {
      if (!ok && alert != null && session === active()) toast("Low headset battery (" + alert + "%)", "warn", 7000);
    });
  }
  const off = native.onTrayAction(action => {
    if (action.threshold != null) {
      actions.setLowBattery(action.threshold);
    } else if (current && current === active() && action.session === sequence) {
      if (action.disconnect) actions.disconnect();
      else if (noiseModes(store.model, current).includes(action.mode)) {
        last = null;
        actions.setNoiseMode(action.mode);
        refresh();
      }
    }
  });
  const unsubscribe = subscribe((_store, keys) => {
    if (keys.some(k => /^(conn$|ui\.lowBattery$|noise|ambient$|battery|caseBattery|charging)/.test(k))) refresh();
  });
  refresh();
  return () => { off(); unsubscribe(); };
}
