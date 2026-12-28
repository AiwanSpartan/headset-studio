// Only fixed commands, percentages and a per-connection sequence number cross this boundary.
const labels = { anc: "Noise cancelling", ambient: "Ambient sound", off: "Off", talk: "TalkThru", adaptive: "Adaptive" };
const thresholds = [0, 10, 20, 30];
const percent = n => Number.isInteger(n) && n >= 0 && n <= 100;

function installTray({ Tray, Menu, win, icon, handle, quit }) {
  let tray;
  try { tray = new Tray(icon); }
  catch { handle("tray:state", () => false); return; }
  const show = () => {
    if (win.isMinimized()) win.restore();
    win.show();
    win.focus();
  };
  tray.on("click", show);
  tray.on("balloon-click", show);
  win.once("closed", () => tray.destroy());

  function render(data = {}) {
    const active = Number.isSafeInteger(data.session) && data.session > 0;
    const send = action => {
      if (!win.isDestroyed()) win.webContents.send("tray:action", { session: data.session, ...action });
    };
    const status = !active ? "No headset connected" : !percent(data.battery) ? "Headset connected"
      : "Battery " + data.battery + "%" + (data.charging === true ? " (charging)" : "");
    const modes = Object.keys(labels).filter(k => active && Array.isArray(data.modes) && data.modes.includes(k));
    const threshold = thresholds.includes(data.threshold) ? data.threshold : 20;
    const menu = [
      { label: status, enabled: false },
      { label: "Open Headset Studio", click: show },
      { label: "Hide to tray", click: () => win.hide() },
      { type: "separator" },
    ];
    if (modes.length) menu.push({ label: "Noise control", submenu: modes.map(mode => ({
      label: labels[mode], type: "checkbox", checked: data.mode === mode, click: () => send({ mode }),
    })) });
    menu.push({ label: "Low battery alert", submenu: thresholds.map(value => ({
      label: value ? value + "%" : "Off", type: "radio", checked: value === threshold, click: () => send({ threshold: value }),
    })) });
    if (active) menu.push({ label: "Disconnect headset", click: () => send({ disconnect: true }) });
    menu.push({ type: "separator" }, { label: "Quit Headset Studio", click: quit });
    tray.setToolTip("Headset Studio - " + status);
    tray.setContextMenu(Menu.buildFromTemplate(menu));
    if (active && threshold && percent(data.alert) && data.alert <= threshold) {
      tray.displayBalloon({ title: "Low headset battery", content: data.alert + "% remaining. Charge your headset soon.", noSound: true });
    }
    return true;
  }
  render();
  handle("tray:state", (_event, data) => render(data || {}));
}

module.exports = { installTray };
