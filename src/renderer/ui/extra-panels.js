// The Apple, Sennheiser and EarFun settings tabs, for main.js to register.
import { appleSoundPanel, appleControlsPanel, appleDevicePanel } from "./apple-panels.js";
import { sennheiserSoundPanel, sennheiserControlsPanel, sennheiserDevicePanel } from "./sennheiser-panels.js";
import { earfunSoundPanel, earfunControlsPanel, earfunDevicePanel } from "./earfun-panels.js";

export const EXTRA_PANELS = {
  apple: { sound: appleSoundPanel, controls: appleControlsPanel, device: appleDevicePanel },
  sennheiser: { sound: sennheiserSoundPanel, controls: sennheiserControlsPanel, device: sennheiserDevicePanel },
  earfun: { sound: earfunSoundPanel, controls: earfunControlsPanel, device: earfunDevicePanel },
};
