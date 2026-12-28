// Shared by the renderer, Electron main process and collector. Never serialize a device,
// its settings, or an error. Only these catalogue entries and bounded values can leave.
const SCHEMA = 1;
const FEATURES = {
  battery: ["battery", "batteryL", "batteryR", "batteryLeft", "batteryRight"],
  caseBattery: ["batteryCase", "caseBattery"],
  noise: ["noise", "noiseMode", "ambient", "ancOn", "ambientOn", "ancLevel", "anc", "transparent", "ancMode"],
  equalizer: ["eq", "eqBands", "customEq", "eqPreset", "eqOn", "eqPresetIds"],
  controls: ["buttons", "buttonL", "buttonR", "btnSingle", "touchPanel", "touchLock", "touchOn", "touch", "gestures", "touchL", "touchR", "gLtap2", "gRtap2", "doubleL", "doubleR"],
  multipoint: ["multipoint", "dualConnections", "dualConnection", "multiPoint"],
  autoOff: ["autoOff", "autoOffOptions", "inactive"],
  autoPause: ["autoPlayPause", "pauseOff", "wearingDetection", "autoPause", "smartPause", "wearSensor", "ohd"],
  codec: ["codec", "ldac", "preferQuality", "hiRes"],
  spatial: ["spatial", "surround", "spatialMode"],
  lowLatency: ["gameMode", "gamingMode", "latency", "game"],
  tone: ["bass", "treble", "bassBoost", "dynamicBass"],
  voicePrompts: ["voicePrompts", "voiceGuide", "prompts", "promptVolume", "prompt"],
  sidetone: ["sidetone"],
  chatMix: ["chatmix"],
  lighting: ["lights", "micLed"],
};
const FIELDS = ["schema", "version", "model", "match", "link", "outcome", "features", "unread", "firmwareMajor", "protocol", "eqBands"];
const OUTCOMES = ["reply", "no-data", "no-reply", "dropped", "timeout", "busy", "refused", "unreachable", "no-dongle", "failed"];

function validFeatures(list) {
  if (!Array.isArray(list) || list.length > Object.keys(FEATURES).length) return false;
  for (let i = 0; i < list.length; i++) {
    const key = list[i];
    if (typeof key !== "string" || !Object.hasOwn(FEATURES, key) || (i && key <= list[i - 1])) return false;
  }
  return true;
}

function validReport(r, models, version) {
  if (!r || typeof r !== "object" || Array.isArray(r) || Object.keys(r).length !== FIELDS.length ||
      !FIELDS.every(k => Object.hasOwn(r, k)) || r.schema !== SCHEMA || r.version !== version ||
      typeof version !== "string" || !/^\d{1,3}\.\d{1,3}\.\d{1,4}$/.test(version) ||
      typeof r.model !== "string" || !Object.hasOwn(models, r.model)) return false;
  const m = models[r.model];
  if (!m.links.includes(r.link) || !m.matches.includes(r.match) || !OUTCOMES.includes(r.outcome)) return false;
  if (!validFeatures(r.features) || !validFeatures(r.unread) || r.unread.some(f => r.features.includes(f))) return false;
  if (r.outcome !== "reply" && r.outcome !== "no-data" && r.unread.length) return false;
  if (r.outcome !== "reply" && (r.features.length || r.firmwareMajor !== null || r.protocol !== null || r.eqBands !== null)) return false;
  return (r.firmwareMajor === null || (Number.isInteger(r.firmwareMajor) && r.firmwareMajor >= 0 && r.firmwareMajor <= 99)) &&
    (r.protocol === null || (m.sony && ["v1", "v2"].includes(r.protocol))) &&
    (r.eqBands === null || (r.features.includes("equalizer") && Number.isInteger(r.eqBands) && r.eqBands >= 1 && r.eqBands <= 32));
}

// Only a fixed, build-time origin. The renderer cannot provide a URL, query, token or path.
function collectorOrigin(value) {
  if (!value) return null;
  const u = new URL(value);
  if (u.protocol !== "https:" || u.port || value !== u.origin) throw new Error("Expected an HTTPS origin without a trailing slash");
  return u.origin;
}

module.exports = { SCHEMA, FEATURES, validReport, collectorOrigin };
