const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("native", {
  isElectron: true,
  info: () => ipcRenderer.invoke("app:info"),
  readAsset: (rel) => ipcRenderer.invoke("asset:read", rel),
  bridgeStart: () => ipcRenderer.invoke("bridge:start"),
  bridgeSend: (line) => ipcRenderer.invoke("bridge:send", line),
  onBridgeLine: (cb) => {
    const fn = (_e, line) => cb(line);
    ipcRenderer.on("bridge:line", fn);
    return () => ipcRenderer.removeListener("bridge:line", fn);
  },
  onSerialPorts: (cb) => {
    const fn = (_e, ports) => cb(ports);
    ipcRenderer.on("serial:ports", fn);
    return () => ipcRenderer.removeListener("serial:ports", fn);
  },
});
