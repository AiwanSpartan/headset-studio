# Publishing Headset Studio

## GitHub Releases (automatic)

1. Bump the version and tag it: `npm version patch` (or `minor`), then `git push --follow-tags`.
2. The **Release** workflow builds the installer on GitHub's Windows runner and publishes
   `Headset-Studio-Setup-<version>.exe`, its `.blockmap` and `latest.yml` as a release.
3. Installed copies find the new version within a few hours (or on next launch), download it in the
   background and show **Restart to update**.

The installer is not code-signed yet, so Windows SmartScreen warns on first install
("More info → Run anyway"). Signing options: Azure Trusted Signing, SignPath (free for open source) or an
OV certificate. electron-builder signs automatically once one is configured.

## Microsoft Store

The Store signs the package itself, so no certificate is needed, and the Store handles updates.

**One-time setup (you):**
1. Create an individual developer account in [Partner Center](https://partner.microsoft.com/dashboard)
   (Apps and games).
2. **Create a new app** and reserve the name, e.g. "Headset Studio".
3. Open the app → **Product management → Product identity**. Copy these three values into `package.json`
   under `build.appx`:
   - `Package/Identity/Name` → `identityName`
   - `Package/Identity/Publisher` (starts with `CN=`) → `publisher`
   - `Package/Properties/PublisherDisplayName` → `publisherDisplayName`

**Each release:**
1. `npm run store` → `release/Headset-Studio-<version>.appx`.
2. Partner Center → your app → **Start your submission**:
   - **Packages:** upload the `.appx`.
   - **Properties:** category Utilities & tools. Privacy policy URL:
     `https://github.com/AiwanSpartan/headset-studio/blob/main/PRIVACY.md`
   - **Age ratings:** complete the questionnaire (no user interaction, no data sharing).
   - **Store listing:** text from `docs/store-listing.md`, plus at least one screenshot (1366×768 or larger).
   - **Submission options → restricted capabilities:** explain `runFullTrust`: "Desktop (Electron) app; needs
     full trust to open Bluetooth RFCOMM connections to the user's headphones."
3. Submit. Certification usually takes 1–3 business days.

Store packages use the version from `package.json`; each submission needs a higher version than the last.
