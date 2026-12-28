const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("native", {
  isElectron: true,
  info: () => ipcRenderer.invoke("app:info"),
  trayState: (data) => ipcRenderer.invoke("tray:state", data),
  onTrayAction: (cb) => {
    const fn = (_e, action) => cb(action);
    ipcRenderer.on("tray:action", fn);
    return () => ipcRenderer.removeListener("tray:action", fn);
  },
  sharingStatus: () => ipcRenderer.invoke("sharing:status"),
  changeSharing: (on) => ipcRenderer.invoke("sharing:change", on),
  shareSummary: (report) => ipcRenderer.invoke("sharing:send", report),
  readAsset: (rel) => ipcRenderer.invoke("asset:read", rel),
  bridgeStart: () => ipcRenderer.invoke("bridge:start"),
  bridgeSend: (line) => ipcRenderer.invoke("bridge:send", line),
  onBridgeLine: (cb) => {
    const fn = (_e, line) => cb(line);
    ipcRenderer.on("bridge:line", fn);
    return () => ipcRenderer.removeListener("bridge:line", fn);
  },
  ldacDetect: () => ipcRenderer.invoke("ldac:detect"),
  onUpdate: (cb) => {
    const fn = (_e, info) => cb(info);
    ipcRenderer.on("update:state", fn);
    return () => ipcRenderer.removeListener("update:state", fn);
  },
  installUpdate: () => ipcRenderer.invoke("update:install"),
  onSerialPorts: (cb) => {
    const fn = (_e, ports) => cb(ports);
    ipcRenderer.on("serial:ports", fn);
    return () => ipcRenderer.removeListener("serial:ports", fn);
  },
});
