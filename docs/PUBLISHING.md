# Publishing Headset Studio

## GitHub Releases (automatic)

1. Bump the version and tag it: `npm version patch` (or `minor`), then `git push --follow-tags`.
2. The **Release** workflow builds the installer on GitHub's Windows runner and publishes
   `Headset-Studio-Setup.exe`, `Headset-Studio-Portable.exe`, the `.blockmap` and `latest.yml` as a release.
3. Installed copies find the new version within a few hours (or on next launch), download it in the
   background and show **Restart to update**.

The installer is not code-signed yet, so Windows SmartScreen warns on first install
("More info → Run anyway"). Signing options: Azure Trusted Signing, SignPath (free for open source) or an
OV certificate. electron-builder signs automatically once one is configured. The Microsoft Store signs only the Store
package, so these downloads still need their own signature.

When a signature is added:

- **Sign during the build, not after it.** `latest.yml` holds a checksum of the installer. Signing the finished file changes
  it, and every installed copy then refuses the update. A service that signs outside electron-builder needs `latest.yml` and the
  `.blockmap` made again from the signed file.
- **Keep the publisher name the same.** electron-builder stores it in the app, and from then on installed copies accept only updates
  signed with that name. To change it, first release a version whose `win.signtoolOptions.publisherName` lists both names.
- `build.electronFuses` and the check on `app.asar` are applied before signing, so they need no extra step.

## Microsoft Store

The Store signs the package itself, so no certificate is needed, and the Store handles updates.

**One-time setup (you; already done, the values are in `package.json`):**
1. Create an individual developer account in [Partner Center](https://partner.microsoft.com/dashboard)
   (Apps and games).
2. **Create a new app** and reserve the name, e.g. "Headset Studio".
3. Open the app → **Product management → Product identity**. Copy these three values into `package.json`
   under `build.appx`:
   - `Package/Identity/Name` → `identityName`
   - `Package/Identity/Publisher` (starts with `CN=`) → `publisher`
   - `Package/Properties/PublisherDisplayName` → `publisherDisplayName`

**Each release:**
1. `npm run store` → `release/Headset-Studio-<version>.appx`. "AppX is not signed" is expected: the Store signs it.
2. Partner Center → your app → **Start your submission**:
   - **Packages:** upload the `.appx`.
   - **Properties:** category Utilities & tools. Privacy policy URL:
     `https://github.com/AiwanSpartan/headset-studio/blob/main/PRIVACY.md`
   - **Age ratings:** complete the questionnaire (no user interaction, no data sharing; reports are posted by the person on GitHub, outside the app).
   - **Store listing:** text from `docs/store-listing.md`, plus at least one screenshot (1366×768 or larger).
   - **Submission options → restricted capabilities:** explain `runFullTrust`: "Desktop (Electron) app; needs
     full trust to open Bluetooth RFCOMM connections to the user's headphones, through a helper program in the package."
3. Submit. Certification usually takes 1–3 business days.

**When the Store page is live** (<https://apps.microsoft.com/detail/9NZ8M0B74FG2> opens and shows the app): merge the branch
`store-live`, which puts the Microsoft Store first on the website and in the README, then publish the website.

The Store refuses versions that start with 0, so `scripts/store-version.cjs` numbers the package one major version ahead of
`package.json`: for example, app 0.4.2 is Store package 1.4.2.0. The app still shows its own version. Each submission needs a higher version
than the last.
