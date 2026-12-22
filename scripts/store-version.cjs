// The Microsoft Store refuses package versions that start with 0, so the Store package is numbered one major version
// ahead of the app: 0.4.1 -> 1.4.1.0, and later 1.0.0 -> 2.0.0.0. Always adding one keeps every new package higher than
// the last. Only the package manifest changes; the app itself still shows its own version. electron-builder runs this
// (`appxManifestCreated` in package.json) just before it makes the .appx.
const { readFileSync, writeFileSync } = require("node:fs");

const storeVersion = (version) => {
  const [major, minor, patch] = version.split(/[.-]/).map(Number);
  return `${major + 1}.${minor}.${patch}.0`; // the fourth part belongs to the Store and must be 0
};

module.exports = function setStoreVersion(manifest) {
  const { version } = require("../package.json");
  const xml = readFileSync(manifest, "utf8");
  const next = xml.replace(/(<Identity\b[^>]*?\sVersion=")[^"]*"/, `$1${storeVersion(version)}"`);
  if (next === xml) throw new Error("No version found in the Store package manifest");
  writeFileSync(manifest, next);
};
module.exports.storeVersion = storeVersion;
