// What to tell the user about LDAC. The switches in this app only change the headphones: the PC (or phone)
// that sends the audio has to encode LDAC itself, and Windows' own Bluetooth audio driver can't
// (learn.microsoft.com/windows-hardware/drivers/bluetooth/bluetooth-classic-audio lists SBC, AAC and aptX).

export const isWindows = (userAgent) => /Windows/.test(userAgent || "");

const NEEDS = "Windows' own Bluetooth audio has no LDAC, so this PC also needs an LDAC driver (such as Alternative A2DP Driver, third-party and paid) or an LDAC USB transmitter.";

/** Under the Sony "Bluetooth connection" choice. `codec` is what the headphones report, or null. */
export function sonyLdacNote({ connected, codec, preferQuality, windows }) {
  const known = connected && codec && codec !== "Unknown" ? codec : null;
  if (known === "LDAC") return "The headphones report LDAC. With two devices connected, this can be the other device's audio.";
  const now = known ? `The headphones report ${known}. ` : "";
  if (!windows) return now.trim();
  const first = connected && preferQuality === false ? "LDAC needs Prioritize sound quality. " : "";
  return now + first + NEEDS;
}

/** Under the soundcore LDAC switch. */
export function soundcoreLdacNote({ model, windows }) {
  if (!windows) return "";
  // soundcore's support page: the Liberty 4 NC's factory firmware has no LDAC; their phone app installs it.
  const update = model === "liberty" ? " If LDAC never starts, turn it on once in the soundcore phone app, which may update the earbuds first." : "";
  return "This switch only sets the earbuds. " + NEEDS + update;
}
