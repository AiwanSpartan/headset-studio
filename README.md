# Headset Studio

Control your Bluetooth headphones and earbuds from Windows. Adjust noise cancellation, tune the equalizer and check battery levels alongside an interactive 3D model of your headset.

**[Download for Windows (x64)](https://github.com/AiwanSpartan/headset-studio/releases/latest/download/Headset-Studio-Setup.exe)** · [Check your model](https://aiwanspartan.github.io/headset-studio/?v=features2#devices) · [Try the 3D viewer](https://aiwanspartan.github.io/headset-studio/?v=features2#try) · [Troubleshooting](#troubleshooting)

## Install

Headset Studio is free and open source. You’ll need **Windows 10 or 11 (64-bit)** and Bluetooth to connect a headset. You can try the demo without headphones.

1. **Run the installer.** [Download `Headset-Studio-Setup.exe`](https://github.com/AiwanSpartan/headset-studio/releases/latest/download/Headset-Studio-Setup.exe), open it and follow the prompts. You can also find it under **Assets** on the [latest release](https://github.com/AiwanSpartan/headset-studio/releases/latest).
2. **Pair your headset in Windows.** If it’s already paired with this PC, skip this step. Otherwise, put it in pairing mode, search for **Bluetooth** in the Start menu, open Bluetooth settings and add your device.
3. **Connect in Headset Studio.** Open the app, select **Add your headset** and choose your headphones or earbuds under **Paired devices**.
4. **Check the connection.** The title bar shows **Live** when you’re connected. Open **Sound** and try a noise mode, such as **Ambient** on the Sony WH-1000XM6 or **Transparency** on the soundcore Liberty 4 NC.

Next time, select your headset under **Yours** on the home screen and click **Connect**. Choose **Add a device** to connect another pair. You can always return home with **Devices** in the title bar.

> [!TIP]
> Want to explore first? Search for a model on the home screen and select **Start demo**. In **Demo mode**, you can try the controls without changing anything on a real headset.

![Headset Studio in demo mode with a 3D Sony WH-1000XM6, battery level and noise controls](site/img/shot-studio.webp)

## Supported devices

[Search for your model](https://aiwanspartan.github.io/headset-studio/?v=features2#devices) to compare Headset Studio features with your phone app. **Adjustable settings** lists models you can control. **Limited support** covers read-only and demo models. Search checks both sections, including names that share a card.

See the [device table](docs/technical-reference.md#supported-devices) for model and firmware limitations.

| Support | What to expect |
| --- | --- |
| **Verified** | We’ve tested the **Sony WH-1000XM6** and **soundcore Liberty 4 NC** on real hardware. |
| **Experimental** | Some controls may work. The model still needs testing on real hardware. |
| **Read-only** | You can check information such as battery level or firmware version. Settings stay unchanged. |
| **Demo only** | You can explore a simulated headset. Changes stay in the demo. |

## Things to try

- **Hear dialogue more clearly.** On either verified headset, open **Sound → Equalizer → Sound for → TV shows** and choose **Clear dialogue**. This changes the headset’s equalizer. On the XM6, **Custom 1** and **Custom 2** stay intact.
- **Check a gesture.** In the Liberty 4 NC demo, open **Controls** and tap a stem on the 3D model to see what the tap does.
- **Explore the hardware.** Press `E` to spread the 3D model into its parts. Press `E` again to put it back together and `R` to reset the camera.

## Troubleshooting

| Problem | What to try |
| --- | --- |
| Windows shows a SmartScreen warning | The installer is unsigned. Check that you downloaded `Headset-Studio-Setup.exe` from [this project’s releases](https://github.com/AiwanSpartan/headset-studio/releases). If you’re unsure, cancel the installation. |
| My headset is missing | Turn it on or take the earbuds out of their case. Check that Windows lists it as paired, then click **Refresh** beside **Paired devices**. Expand **Other paired devices** if needed. |
| The connection is busy or times out | Close other headset apps on your PC and phone, including any second copy of Headset Studio. Keep the headset nearby and reconnect. |
| Changing a setting does nothing | Check for **Live** in the title bar. If you see **Demo mode** or **Preview**, return to **Devices** and choose your paired headset. Check [model support](#supported-devices) for limitations. |
| I’m connected but hear no audio | Open **Windows Settings → System → Sound** and select your headset under **Output**. Windows handles audio playback separately. |

Still stuck? Open **Device → Report my device** in the app. Remove any personal details from the report, then select **Open GitHub issue**. Check the title and description before posting publicly.

If you can’t connect, [open an issue](https://github.com/AiwanSpartan/headset-studio/issues/new/choose) with your model, Windows version and the error message.

## Run from source

This section is for developers. The Windows installer includes everything you need to use the app.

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
| `npm run dist` | Builds the Windows installer at `release/Headset-Studio-Setup.exe`. |
| `node scripts/probe.mjs` | Reads information from a paired WH-1000XM6. Disconnect it from Headset Studio first. |
| `npm run build:site` | Rebuilds the website in `site/`. |
| `npm run test:site` | Checks the website’s device comparisons and 3D meshes. |

[Contributing](CONTRIBUTING.md) · [Adding a headset](docs/ADDING-DEVICES.md) · [Bluetooth protocols](docs/technical-reference.md#protocols-by-brand) · [Code map](docs/technical-reference.md#code-map) · [Website guide](docs/technical-reference.md#website)

## Privacy

No account or telemetry. Your device history, saved equalizer presets and appearance settings stay on your PC. The GitHub version checks GitHub Releases for updates. [Read the privacy policy](PRIVACY.md).

## Credits

Thanks to [Gadgetbridge](https://codeberg.org/Freeyourgadget/Gadgetbridge), [OpenSCQ30](https://github.com/Oppzippy/OpenSCQ30), [GalaxyBudsClient](https://github.com/timschneeb/GalaxyBudsClient) and the other projects in the [protocol credits](docs/technical-reference.md#credits).

The app adapts two [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) models, the [WH-1000XM4 by La_Grekula](assets/models/sony-wh-1000xm4-black-and-brown/CREDITS.md) and the [WH-1000XM5 by Angelica_Andreasson](assets/models/sony-wh-1000xm5/CREDITS.md). Each credit page includes the original model and a list of changes.

## License and trademarks

Headset Studio is licensed under the [GNU GPL v3.0 or later](LICENSE). It uses reverse-engineered Bluetooth commands to change headset settings and never updates headset firmware. Use it at your own risk.

Headset Studio is unofficial. No headset manufacturer sponsors or endorses it. All brand and product names are trademarks of their respective owners.
