# Headset Studio

Unofficial Windows desktop app for controlling a **Sony WH-1000XM6** and a **soundcore Liberty 4 NC**,
with an interactive 3D model of each. Not affiliated with Sony or Anker. Use at your own risk.

## Install

Download `Headset-Studio-Setup.exe` from the [website](https://aiwanspartan.github.io/headset-studio/) or [the latest release](https://github.com/AiwanSpartan/headset-studio/releases/latest) and run it. It installs for your Windows account
only (no admin needed) and adds Start menu and desktop shortcuts. The installer is not code-signed, so
Windows SmartScreen may ask you to confirm ("More info" → "Run anyway").

To build the installer yourself:

```sh
npm install
npm run dist       # → release/Headset-Studio-Setup.exe
```

## Run from source

```sh
npm install
npm start          # builds the renderer, then opens the Electron app
npm test           # protocol self-test (both protocols, plus sessions against simulated devices)
node scripts/probe.mjs   # command-line check: connects to your XM6 and prints what it reports (read-only)
```

Pair the device in Windows Bluetooth settings first. Then click **Connect** and pick it from the list.
The app chooses the right protocol and 3D model from the device name, and reads every setting from it.
Without a device, use the model switcher on the device card or the **Demo** buttons in the connect
dialog to try every control.

The app opens on **Your devices**, which lists every headset this PC has connected to. Each card
shows when you last used it, its last battery level and whether it is still paired in Windows; click a
card to connect. Use **Devices** in the title bar, or the home button at the bottom left, to come back to it.

The equalizer has **Sound for** profiles grouped by what you're doing (Music, TV shows, Movies, YouTube,
Games), such as Footsteps for shooters, Night mode for late films and Clear dialogue for TV. They are
curves kept in the app and written to the headset's manual EQ (the XM6 switches to Manual, so Custom 1
and 2 are left alone), so they work on both headsets.

Only one app at a time can hold a device's control channel. If Sony's or soundcore's own Windows app
(or a second copy of this one) is connected, the app reports that the channel is busy.

## Connection

| Path | How it works | Status |
| --- | --- | --- |
| Native (default) | `bridge/SonyBridge.cs`, precompiled to `HeadsetBridge.exe` by `npm run build:bridge` (the .NET Framework compiler built into Windows; a source checkout without the exe falls back to compiling it through PowerShell), opens an RFCOMM socket to the device's service UUID with Winsock (`AF_BTH`). Needs no extra installs. | Verified on a real XM6 (reads) |
| Web Serial | Chromium's Bluetooth RFCOMM serial support, inside Electron | Fallback, untested |
| Demo | Byte-level simulated devices (`src/protocol/fake-device.js`, `src/protocol/soundcore/fake-device.js`) | Works |

Service UUIDs:

- XM6: V2 `956c7b26-d49a-4ba8-b03f-b17d393cb6e2`, then V1 `96cc203e-5068-46ad-b32d-e316f5e069ba`.
- Liberty 4 NC: `0cf12d31-fac3-4553-bd80-d6832e7b3947`, then SPP `00001101-0000-1000-8000-00805f9b34fb`.

## Sony protocol (WH-1000XM6)

Framing, ACK and sequence rules come from Gadgetbridge (`SonyProtocolImplV2`). The XM6-specific
noise-control layout comes from the mos9527/SonyHeadphonesClient headers. All of it was confirmed
against replies from a real XM6 on firmware 3.1.5.

- Frame: `3E | type | seq | len(u32 BE) | payload | checksum | 3C`, with 3C/3D/3E escaped as `3D, b & EF`.
- One command in flight at a time. The headset's ACK carries the next sequence number. Each data frame is ACKed with `1 - seq`.

| Feature | Payload (SET) | Source |
| --- | --- | --- |
| Noise control, ambient level, voice focus, auto ambient, adaptive sensitivity | `68 19 01 on amb voice level auto sens` (GET `66 19`) | libmdr, real XM6 (see note) |
| Battery | GET `22 00`, reply `23 00 level charging` | Gadgetbridge, real XM6 reply |
| EQ capability: bands, steps, preset list | GET `50 00`, reply `51 04 0A 0D n [id 00]…` | real XM6 reply |
| EQ preset and 10 bands, 13 steps (−6…+6, no Clear Bass) | `58 00 code 00`, `58 00 preset 0A bands+6…` | tested on a real XM6 |
| Auto power off choices | GET `20 05`, reply `21 05 n elements…` (XM6: when taken off, never) | real XM6 reply |
| General-setting slot names | GET `D0 slot`, reply `D1 slot … NAME` (XM6: D1 sidetone, D2 multipoint, D3 touch panel) | real XM6 reply |
| Speak-to-Chat | `F8 0C`, `FC 0C sens timeout` | Gadgetbridge |
| Pause when taken off, auto power off | `F8 01 x`, `28 05 a b` | Gadgetbridge |
| DSEE Extreme, connection quality | `E8 01 x`, `E8 02 x` | Gadgetbridge v2 |
| Touch panel, sidetone, multipoint | `D8 slot 00 x`, slot from the names above | tested on a real XM6 (see note) |
| NC/AMB button, Quick Access, voice assistant | `FC 03 …`, `F8 0D 02 d t`, `F8 04 x` | Gadgetbridge v2, real XM6 reply |
| Voice guidance on/off and volume | `0E: 48 01 x`, `0E: 48 20 v 00` | Gadgetbridge v2 |

XM6 presets are Off, Heavy, Clear, Hard, Soft and Gaming, plus Manual and Custom 1–2; the app shows
whatever list the headset reports. Settings verified by writing them on a real XM6 and reading them back:
EQ presets and bands, DSEE, connection priority (the headset reconnects to switch codec; the app follows
it back), auto power off, pause when taken off, sidetone, Speak-to-Chat and its options, NC/AMB button,
Quick Access, voice guidance and its volume.

Note: with the headset lying on a desk, it accepted noise-control and touch-panel changes but then
reported noise control off and refused to turn the touch panel off. This is probably wear-detection
behaviour; it still needs checking with the headset on.

## soundcore protocol (Liberty 4 NC)

From the OpenSCQ30 project (device A3947). The EQ packet, including its DRC curve, is checked
byte-for-byte against OpenSCQ30's test vector in `npm test`.

- Outbound: `08 EE 00 00 00 | cmd(2) | total length u16 LE | body | sum8`. Inbound header `09 FF 00 00 01`.
- `01 01` returns the full state: batteries, firmware, serial, EQ, buttons, sound modes and all toggles.

| Feature | Command |
| --- | --- |
| Noise cancelling / transparency / normal, adaptive / manual / transport, wind noise | `06 81` |
| Noise-control cycle for the button | `06 82` |
| EQ (22 presets + custom 8-band) | `03 87` |
| Button actions (single / double / long / triple tap, per bud) | `04 81` |
| LDAC, 3D surround, sound leak, gaming mode | `01 FF`, `02 86`, `10 86`, `10 85` |
| Touch lock, touch tone, wearing tone, auto play/pause, low battery prompt | `04 86`, `01 83`, `01 8C`, `01 81`, `10 82` |
| Auto power off, volume limit | `01 86`, `20 82` / `20 81` |

## Samsung protocol (Galaxy Buds)

From [GalaxyBudsClient](https://github.com/timschneeb/GalaxyBudsClient) (GPL-3.0): message ids, encoders,
the extended-status decoder and the per-model feature tables. `npm test` re-encodes real captures byte for
byte and round-trips every setting on all nine simulated models.

- RFCOMM service: `00001102-…-805f9b34fd` (Galaxy Buds 2019), Serial Port Profile `00001101-…` (Buds+, Live,
  Pro) or `2e73a4ad-332d-41fc-90e2-16bef06523f2` (Buds2 and later).
- Each model shows only the settings it has. These include noise control and ambient sound (with the levels
  a model supports, voice detect and focus on voices), equalizer presets, balance, touch controls, the
  noise-control switching cycle, calls and game mode, and connection options (such as seamless earbud
  connection). Battery is shown for each bud and the case.
- An unrecognised Galaxy model gets battery only.
- Deliberately not sent: firmware update, factory reset, reboot / power off, "Find my earbuds" (a loud beep),
  and debug or hidden-mode messages.

## Code map

```text
app/                    Electron main (main.cjs), preload, index.html
bridge/                 Native RFCOMM bridge (C#, precompiled to HeadsetBridge.exe)
src/protocol/           Sony framing, commands, session, simulated XM6
src/protocol/soundcore/ soundcore framing, commands, session, simulated Liberty 4 NC
src/protocol/samsung/   Galaxy Buds framing (CRC), commands, session, simulated Galaxy Buds (nine models)
src/renderer/           store, transports, UI (ui/), 3D scene (scene/)
  models.js             device catalogue: drivers (protocol families) and models (products)
  ui/report.js          "Report my device" (capability report → GitHub issue)
  ui/eq-profiles.js     "Sound for" EQ profiles
  scene/xm-glb.js       glTF over-ear model: recolouring, part grouping, explode, touch overlay
  scene/headphones.js   procedural XM6 (shown until the glTF model has loaded)
  scene/earbuds.js      procedural Liberty 4 NC (stem buds, ear tips, drivers, flip-lid case, case LEDs)
  scene/sony-buds.js    procedural Sony WF-1000XM5 / WF-1000XM4 / LinkBuds S
  scene/galaxy-*.js     procedural Galaxy Buds, Buds+, Live, Pro, Buds2, Buds2 Pro, FE, Buds3, Buds3 Pro
  scene/mesh-worker-client.js  builds earbud meshes (and home pictures) in a web worker
  scene/effects.js      noise field, incoming sound waves, EQ spectrum ring, sparkles, multipoint orbs
  scene/stage.js        renderer, bloom, camera moves, picking, touch gestures, model swap, .glb loader
scripts/                build, protocol test, hardware probe
```

The over-ear model is "Sony wh 1000xm5" by Angelica_Andreasson
([Sketchfab](https://sketchfab.com/3d-models/sony-wh-1000xm5-6012e71450874d7594968a607d9fffce), CC BY 4.0),
recoloured in the app (Device → Appearance: Black, Platinum Silver, Midnight Blue). The earbuds are built
in code. To use another model, drop a `.glb` onto
the window or use the upload button in the bottom-left toolbar.

Shortcuts: `1`–`3` switch tabs, `N` cycles noise mode, `E` toggles the exploded view, `R` resets the camera.
XM6: swipe or tap the right cup's touch panel, and double-click a pad to swivel the cups.
Liberty: tap, double-tap, triple-tap or long-press a stem to see what that gesture is set to, and
double-click the case to open or close the lid.

`sony-headphones-web.html` is the earlier single-file web prototype, kept for reference.

## Supported devices

| Device | Driver | Status |
| --- | --- | --- |
| Sony WH-1000XM6 | Sony | Verified |
| soundcore Liberty 4 NC | soundcore | Verified |
| Samsung Galaxy Buds, Buds+, Buds Live, Buds Pro, Buds2, Buds2 Pro, Buds FE, Buds3, Buds3 Pro | Samsung | Experimental: built from GalaxyBudsClient and real captures, not yet confirmed on hardware |
| Other Samsung Galaxy earbuds | Samsung | Experimental: battery only |
| Sony WH-1000XM5, WF-1000XM5, WF-1000XM4, LinkBuds S | Sony | Experimental: same protocol family, not yet confirmed on hardware |
| Sony WH-1000XM4 and older | Sony | Experimental: older models may use Sony's v1 protocol; the app warns when it detects it, and many settings may not respond |
| Other Sony headsets | Sony | Experimental: matched by name; settings the headset doesn't report stay hidden |
| Apple AirPods | | Not yet. Battery and status are possible; settings need a kernel driver on Windows ([notes](docs/apple-airpods.md)) |

Have another headset? Connect it, open **Device → Report my device** and post the report. See
[CONTRIBUTING.md](CONTRIBUTING.md) for adding a device in code.

## License and trademarks

Headset Studio is free software under the [GNU General Public License v3.0 or later](LICENSE). It builds on
protocol research from [Gadgetbridge](https://codeberg.org/Freeyourgadget/Gadgetbridge) (AGPL-3.0) and
[OpenSCQ30](https://github.com/Oppzippy/OpenSCQ30) (GPL-3.0) and
[GalaxyBudsClient](https://github.com/timschneeb/GalaxyBudsClient) (GPL-3.0); thanks to all three projects.

Headset Studio is an independent project. It is not affiliated with, endorsed by or sponsored by Sony
Group Corporation, Anker Innovations (soundcore), Samsung Electronics or Apple Inc. Sony, WH-1000XM6, soundcore,
Liberty, Samsung and Galaxy Buds are
trademarks of their owners and are used here only to say which devices the app works with.
The app changes headset settings over Bluetooth using reverse-engineered protocols; it never touches
firmware. Use it at your own risk.
