# Headset Studio

Control your Bluetooth headphones, earbuds and USB gaming headsets from Windows. Adjust noise cancellation, tune the equalizer and check battery levels alongside an interactive 3D model of your headset.

**[Get it from the Microsoft Store](https://apps.microsoft.com/detail/9NZ8M0B74FG2)** · [Other ways to get it](#install) · [Check your model](https://aiwanspartan.github.io/headset-studio/?v=features2#devices) · [Try the 3D viewer](https://aiwanspartan.github.io/headset-studio/?v=features2#try) · [Troubleshooting](#troubleshooting)

## Install

Headset Studio is free, open source and unofficial. It runs on **Windows 10 or 11 (64-bit)**. [Check that your headphones are listed](https://aiwanspartan.github.io/headset-studio/?v=features2#devices) first: some popular models aren’t supported yet.

| Choice | Who it’s for | Updates itself | What happens |
| --- | --- | --- | --- |
| **Microsoft Store** (recommended) | Most people | Yes, through the Store | [Open the Store page](https://apps.microsoft.com/detail/9NZ8M0B74FG2) and choose **Install**. Microsoft signs this version, so there’s no download warning. |
| **Installer**, about 210 MB | PCs without the Store | Yes | [Download `Headset-Studio-Setup.exe`](https://github.com/AiwanSpartan/headset-studio/releases/latest/download/Headset-Studio-Setup.exe), open it and install. No admin needed with **Only for me**. |
| **Portable app**, similar size | Trying it without installing | No | If `Headset-Studio-Portable.exe` is listed on the [latest release](https://github.com/AiwanSpartan/headset-studio/releases/latest), download it and double-click. It takes longer to open, and settings are still saved on the PC. |
| **In your browser** | Looking first | Nothing to install | [Open the 3D viewer](https://aiwanspartan.github.io/headset-studio/?v=features2#try). It can’t connect to your headphones. |

There’s no version for Mac, Linux, phones, tablets or 32-bit Windows. Use your headphone maker’s app there.

### After you download

1. **From the Store:** choose **Open** when it has installed, then go to step 3. **From GitHub:** open the file from your Downloads folder.
2. **Read any Windows warning** ([see below](#windows-protected-your-pc)). In the installer, accept the licence, keep **Only for me**, then choose **Install** and **Finish**.
3. **Pair your headset in Windows.** Put it in pairing mode, search for **Bluetooth** in the Start menu, open the settings and add your device. Skip this if it’s already paired. For a gaming headset, plug in its USB dongle or base station instead.
4. **Connect.** In the app, choose **Add your headset** and pick yours under **Paired devices**. **Live** in the title bar means you’re connected. Next time, select it under **Yours** and click **Connect**.

### “Windows protected your PC”

The Microsoft Store version doesn’t show this warning. The downloads on GitHub aren’t code-signed, so Windows can’t confirm who made them, and Microsoft Defender SmartScreen may show this warning. It doesn’t mean a virus was found, and it doesn’t prove the file is safe either.

To continue, check you got the file from [this project’s releases](https://github.com/AiwanSpartan/headset-studio/releases/latest), choose **More info**, check the file name, then **Run anyway**. **If you’re unsure, choose Don’t run.** If there’s no **Run anyway** button (Smart App Control, or a work or school PC, can block the app), leave that protection on.

To check your copy, run this in PowerShell and compare the result with the SHA-256 shown for the file on the release page. A match means your copy is the published one.

```powershell
Get-FileHash "$HOME\Downloads\Headset-Studio-Setup.exe"
```

> [!TIP]
> Want to explore first? Search for a model on the app’s home screen and select **Start demo**. In **Demo mode**, you can try the controls without changing anything on a real headset.

![Headset Studio in demo mode with a 3D Sony WH-1000XM6, battery level and noise controls](site/img/shot-studio.webp)

## Supported devices

[Search for your model](https://aiwanspartan.github.io/headset-studio/?v=features2#devices) to compare Headset Studio features with your phone app. **Adjustable settings** lists models you can control. **Read-only** lists models that only show information. Models the app can’t connect to are named under **Not supported yet**.

See the [device table](docs/technical-reference.md#supported-devices) for model and firmware limitations.

| Support | What to expect |
| --- | --- |
| **Verified** | We’ve tested the **Sony WH-1000XM6** and **soundcore Liberty 4 NC** on real hardware. |
| **Experimental** | Some controls may work. The model still needs testing on real hardware. |
| **Read-only** | You can check information such as battery level or firmware version. Settings stay unchanged. |
| **Not supported** | The app recognises the name but can’t connect. These models have no demo. |

### Does yours work? Tell us

Most models are **Experimental**: built from other people’s research and not yet tried on the real headset. If yours works, that’s worth reporting too. It’s how a model becomes **Verified**.

1. Connect your headset and try a few settings.
2. Open **Device → Report my device** in the app and select **Copy and open GitHub**.
3. Paste the report and choose how it went. You need a free GitHub account, and the page is public.

[Report a headset](https://github.com/AiwanSpartan/headset-studio/issues/new?template=device-report.yml)

## Things to try

- **Use the Windows system tray.** Right-click the headset icon to check battery, change supported noise modes, disconnect or hide the window. Click the icon to bring it back. Closing the window quits the app.
- **Set a low battery alert.** Open **Device → Low battery alert** or use the tray menu. Choose Off, 10%, 20% (default) or 30%. The app uses the lower active earbud and ignores the charging case. Alerts work while the app is running and a real headset reports battery levels.
- **Connect a renamed headset.** Under **Other paired devices**, choose the exact model and then **Connect**. Use **Forget** on the home screen to remove its saved entry.

- **Hear dialogue more clearly.** On either verified headset, open **Sound → Equalizer → Sound for → TV shows** and choose **Clear dialogue**. This changes the headset’s equalizer. On the XM6, **Custom 1** and **Custom 2** stay intact.
- **Check a gesture.** In the Liberty 4 NC demo, open **Controls** and tap a stem on the 3D model to see what the tap does.
- **Explore the hardware.** Press `E` to spread the 3D model into its parts. Press `E` again to put it back together and `R` to reset the camera.

## Troubleshooting

| Problem | What to try |
| --- | --- |
| Windows shows a SmartScreen warning | The GitHub download is unsigned; the Microsoft Store version isn’t affected. [Read what it means and how to check the file](#windows-protected-your-pc). If you’re unsure, don’t run it. |
| My headset is missing | Turn it on or take the earbuds out of their case. Check that Windows lists it as paired, then click **Refresh** beside **Paired devices**. Expand **Other paired devices** if needed. |
| The connection is busy or times out | Close other headset apps on your PC and phone, including any second copy of Headset Studio. Keep the headset nearby and reconnect. |
| Changing a setting does nothing | Check for **Live** in the title bar. If you see **Demo mode** or **Preview**, return to **Devices** and choose your paired headset. Check [model support](#supported-devices) for limitations. |
| I’m connected but hear no audio | Open **Windows Settings → System → Sound** and select your headset under **Output**. Windows handles audio playback separately. |

Still stuck? Open **Device → Report my device** in the app. The report leaves out your headset’s name, serial number and Bluetooth address. Read it through, select **Copy and open GitHub**, then paste it into the **Report** box with `Ctrl+V`. Anything you post there is public.

If you can’t connect, [open an issue](https://github.com/AiwanSpartan/headset-studio/issues/new/choose) with your model, Windows version and the error message.

## Run from source

This section is for developers. The Windows downloads include everything you need to use the app.

Install [Git for Windows](https://git-scm.com/downloads/win) and [Node.js](https://nodejs.org/en/download) with npm. The project’s Windows builds use Node.js 22. Open PowerShell in the folder where you want to keep the project.

```powershell
git clone https://github.com/AiwanSpartan/headset-studio.git
Set-Location headset-studio
npm ci
npm run build:bridge
npm start
```

`npm run build:bridge` uses the .NET Framework compiler included with Windows to build the Bluetooth component. `npm start` builds the interface and opens the desktop app. Select **Start demo** to check the setup without hardware.

| Command | What it does |
| --- | --- |
| `npm test` | Runs protocol and simulated device tests without headphones. |
| `npm run bake` | Prepares the 3D meshes for faster startup. The installer build includes this step. |
| `npm run dist` | Builds `Headset-Studio-Setup.exe` and `Headset-Studio-Portable.exe` in `release/`. |
| `node scripts/probe.mjs` | Reads information from a paired WH-1000XM6. Disconnect it from Headset Studio first. |
| `npm run build:site` | Rebuilds the website in `site/`. |
| `npm run test:site` | Checks the website’s device comparisons and 3D meshes. |

[Contributing](CONTRIBUTING.md) · [Adding a headset](docs/ADDING-DEVICES.md) · [Bluetooth protocols](docs/technical-reference.md#protocols-by-brand) · [Code map](docs/technical-reference.md#code-map) · [Website guide](docs/technical-reference.md#website)

## Privacy

No account required. Device history, saved equalizer presets and appearance settings stay on your PC. The installed GitHub version checks GitHub Releases for updates.

Open **Compatibility** on the home screen or under **Device** to review a short, model-specific summary. You can copy it for a public GitHub issue. Builds with a [reporting server](docs/COMPATIBILITY.md) also offer automatic sharing, off by default. You can turn it off at any time. [Read the privacy policy](PRIVACY.md).

## Credits

Thanks to [Gadgetbridge](https://codeberg.org/Freeyourgadget/Gadgetbridge), [OpenSCQ30](https://github.com/Oppzippy/OpenSCQ30), [GalaxyBudsClient](https://github.com/timschneeb/GalaxyBudsClient) and the other projects in the [protocol credits](docs/technical-reference.md#credits).

The app adapts two [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) models, the [WH-1000XM4 by La_Grekula](assets/models/sony-wh-1000xm4-black-and-brown/CREDITS.md) and the [WH-1000XM5 by Angelica_Andreasson](assets/models/sony-wh-1000xm5/CREDITS.md). Each credit page includes the original model and a list of changes.

## License and trademarks

Headset Studio is licensed under the [GNU GPL v3.0 or later](LICENSE). It uses reverse-engineered Bluetooth commands to change headset settings and never updates headset firmware. Use it at your own risk.

Headset Studio is unofficial. No headset manufacturer sponsors or endorses it. All brand and product names are trademarks of their respective owners.
