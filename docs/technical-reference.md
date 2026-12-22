# Headset Studio technical reference

[Windows setup](../README.md#install) · [Supported devices](#supported-devices) · [Website](#website) · [Connection](#connection) · [Bluetooth LE](#bluetooth-le-transport) · [Code map](#code-map) · [Credits](#credits)

## Protocols by brand

- [Sony](#sony-protocol-wh-1000xm6) · [soundcore](#soundcore-protocol-liberty-4-nc) · [Samsung](#samsung-protocol-galaxy-buds) · [JBL](#jbl-protocol-headphones-and-earbuds)
- [Bowers & Wilkins](#bw-protocol) · [Huawei](#huawei-protocol-freebuds) · [Nothing and CMF](#nothing-and-cmf-protocol-ear-ear-a-cmf-buds-and-others)
- [Google Pixel Buds](#google-pixel-buds-protocol-pixel-buds-pro-and-pro-2) · [Bose](#bose-protocol-quietcomfort-35-and-noise-cancelling-headphones-700) · [realme and OnePlus](#realme-and-oneplus-protocol-buds-air-t-series-wireless-oneplus-buds-4) · [Xiaomi and Redmi](#xiaomi-and-redmi-protocol-redmi-buds)

## Supported devices

| Device | Driver | Status |
| --- | --- | --- |
| Sony WH-1000XM6 | Sony | Verified |
| soundcore Liberty 4 NC | soundcore | Verified |
| Samsung Galaxy Buds, Buds+, Buds Live, Buds Pro, Buds2, Buds2 Pro, Buds FE, Buds3, Buds3 Pro | Samsung | Experimental: built from GalaxyBudsClient and real captures, not yet confirmed on hardware |
| Other Samsung Galaxy earbuds | Samsung | Experimental: battery only |
| JBL Tour One M3, Tune 780NC / 785NC / 680NC / 770NC / 670NC and more, Live 780NC / 680NC, Live Beam / Buds / Flex 4, Tune / Vibe / Wave Beam / Buds / Flex 3, Tour Pro 3 | JBL | Experimental: control built from open-source protocol notes, not yet confirmed on hardware ([details](#jbl-protocol-headphones-and-earbuds)) |
| JBL Tour One M2, Live 770NC / 670NC, Tune 760NC / 720BT / 520BT / 510BT, Live Buds 3, Live Beam 3, Live Flex 3 | JBL | Not supported: no documented control protocol, nothing is sent to the real device |
| Bowers & Wilkins Px7 S3, Px8 (original), Pi5 S2 | Bowers & Wilkins | Experimental: noise control, bass and treble (Px) or pass-through and wear sensor (Pi) from Gadgetbridge and HeadBridge. Over Bluetooth LE; not yet confirmed on real headphones |
| Bowers & Wilkins Px7 S2, Px7 S2e, Px8 S2, Pi6, Pi7 S2, Pi8 | Bowers & Wilkins | Experimental: demo, and read-only (name, firmware, battery) once connected |
| Huawei FreeBuds Pro, Pro 2, Pro 3, Pro 4, 4i, 5i, 6i, 7, SE 2, FreeClip, FreeClip 2, Studio | Huawei | Experimental: noise control, equalizer presets, gestures and more (per model) from OpenFreebuds; not yet confirmed on hardware ([details](#huawei-protocol-freebuds)) |
| Huawei FreeBuds 6 | Huawei | Experimental: noise control, wear detection and sound quality (Gadgetbridge) |
| Huawei FreeBuds 5 and other FreeBuds | Huawei | Read-only: no documented control protocol, the app reads only the battery and name |
| Nothing Ear (1), Ear (2), Ear (a), Ear (stick), Ear (open), CMF Buds 2 / 2 Plus / 2a, CMF Buds Pro 2 | Nothing | Experimental: noise control, equalizer, bass, gestures and more where the model has them, from Gadgetbridge and EarA. Not yet confirmed on hardware ([details](#nothing-and-cmf-protocol-ear-ear-a-cmf-buds-and-others)) |
| Nothing Ear (2024), CMF Buds, CMF Buds Pro, other Nothing and CMF earbuds | Nothing | Experimental: demo, and read-only (battery, firmware, current mode) once connected |
| Google Pixel Buds Pro, Pixel Buds Pro 2 | Google | Experimental: noise control, equaliser, balance, gestures and more from pbpctrl, not yet confirmed on hardware ([details](#google-pixel-buds-protocol-pixel-buds-pro-and-pro-2)). The Pro 2 is untested even upstream |
| Other Google Pixel Buds | Google | Demo, and read-only (battery, software versions) once connected |
| Bose QuietComfort 35 / 35 II | Bose | Experimental: noise cancelling, self voice, voice prompts and auto-off from based-connect and bosectl, not yet confirmed on hardware ([details](#bose-protocol-quietcomfort-35-and-noise-cancelling-headphones-700)) |
| Bose Noise Cancelling Headphones 700 | Bose | Experimental: noise cancelling level from bosectl, not yet confirmed on hardware |
| Other Bose headphones (QC45, QC Ultra and newer) | Bose | Demo, and read-only (name, firmware, battery) once connected |
| realme Buds Air 7, Air 7 Pro, Air 8, Wireless 5 ANC, Wireless 3, OnePlus Buds 4 | Realme / OnePlus | Experimental: noise control, equalizer, switches and touch controls from BudsLink and Gadgetbridge, over RFCOMM; not yet confirmed on hardware ([details](#realme-and-oneplus-protocol-buds-air-t-series-wireless-oneplus-buds-4)) |
| realme Buds Air 6, Air 6 Pro, T200, T500 Pro | Realme / OnePlus | Experimental: noise control, switches and touch controls from Gadgetbridge |
| realme Buds Air 5 Pro, T100, T110, T300 and other Realme / OnePlus earbuds | Realme / OnePlus | Experimental: touch controls and battery, or battery only |
| Redmi Buds 3 Pro, 5 Pro, 6, 6 Pro, 6 Lite, 6 Active, 8 Active, 8 Lite, 4 Active | Xiaomi / Redmi | Not supported: control built from Gadgetbridge and BudsLink, but the earbuds need a security handshake this app does not have, so nothing is sent ([details](#xiaomi-and-redmi-protocol-redmi-buds)) |
| Xiaomi Buds 3T Pro, 4 Pro, 5 Pro | Xiaomi / Redmi | Not supported: no verified settings |
| Sony WH-1000XM5, WF-1000XM5, WF-1000XM4, LinkBuds S | Sony | Experimental: same protocol family, not yet confirmed on hardware |
| Sony WH-1000XM3, WH-1000XM2, WF-1000XM3 | Sony | Experimental: Sony's older message set (`commands-v1.js`) with per-model setting lists; not confirmed on hardware |
| Sony LinkBuds (WF-L900), ULT WEAR (WH-ULT900N), WH-CH720N, WF-C700N, WF-C710N, WF-C510, WF-C500 | Sony | Experimental: per-model setting lists from Gadgetbridge; not confirmed on hardware |
| Sony WH-XB910N, LinkBuds Open (WF-L910), LinkBuds Fit (WF-LS910N) | Sony | Experimental, **read-only**: name, firmware, codec and battery; no per-model source for settings |
| soundcore Liberty 4, Life Q30, Life Q35 | soundcore | Experimental: layouts decoded from OpenSCQ30's captures; see [other soundcore models](#other-soundcore-models); not confirmed on hardware |
| soundcore Liberty 4 Pro, Liberty 3 Pro, Space One, Space One Pro, Space Q45 | soundcore | **Not supported**: no usable protocol evidence, nothing is sent to a real device |
| Sony WH-1000XM4 and older | Sony | Experimental: older models may use Sony's v1 protocol; the app warns when it detects it, and many settings may not respond |
| Other Sony headsets | Sony | Experimental: matched by name; settings the headset doesn't report stay hidden |
| AirPods Pro 3, AirPods Pro 2, AirPods 5, AirPods 4 (with and without ANC), AirPods Max | Apple | **Not supported**: settings need a kernel driver on Windows, so nothing is sent ([notes](apple-airpods.md)) |
| Sennheiser MOMENTUM 4, MOMENTUM True Wireless 4 | Sennheiser | Experimental: noise control, equalizer and switches from open-source protocol notes; not tried on hardware ([details](#sennheiser-and-earfun-protocols)) |
| EarFun Air Pro 4, Free Pro 3, Air S | EarFun | Experimental: noise control, equalizer and switches from Gadgetbridge; not tried on hardware |
| Other Sennheiser and EarFun headsets | Sennheiser / EarFun | Experimental: battery and firmware only |
| USB gaming headsets: SteelSeries Arctis, Logitech G and ASTRO A50, HyperX Cloud, Corsair Void and Virtuoso, Sony INZONE H5 and H9 II | Gaming (USB HID) | Experimental: ported from HeadsetControl, not tried on hardware. Needs the USB dongle. Arctis Nova Pro Wireless, Cloud Alpha Wireless, Audeze Maxwell and Razer BlackShark V2 Pro are not supported |

[Send a device report](../README.md#troubleshooting) or [add a device in code](../CONTRIBUTING.md).

## Website

Run `npm run build:site` to refresh the static files in `site/` and `npm run test:site` to check the
comparisons and meshes. Serve that folder over HTTP to preview the viewer. The build reuses the app’s
incremental mesh bake. The viewer fetches compressed meshes on demand, with local generation as a fallback.

The device grid and viewer use the same comparisons. `src/site/desktop-settings.js` maps each model’s
capabilities to adjustable controls. `src/site/phone-settings.js` lists the reviewed phone features and
sources separately. Add a phone profile when adding a model. Mark shared family evidence as an estimate
and leave the phone list empty when there is no compatible companion app.

The phone-only percentage counts missing features divided by the phone checklist size. Studio-only
percentages use the Windows list as their denominator. Each setting or tool counts once. Undocumented
controls, firmware differences and read-only information don’t establish exclusivity.

## Connection

| Path | How it works | Status |
| --- | --- | --- |
| Native (default) | `bridge/SonyBridge.cs`, precompiled to `HeadsetBridge.exe` by `npm run build:bridge` (the .NET Framework compiler built into Windows; a source checkout without the exe falls back to compiling it through PowerShell), opens an RFCOMM socket to the device's service UUID with Winsock (`AF_BTH`). Needs no extra installs. | Verified on a real XM6 (reads) |
| Bluetooth LE (GATT) | The same bridge, built with the Windows Runtime Bluetooth LE API when the build machine has it (see [Bluetooth LE transport](#bluetooth-le-transport)). Used by JBL's Protocol4 models. | Experimental, untested on hardware |
| Web Serial | Chromium's Bluetooth RFCOMM serial support, inside Electron | Fallback, untested |
| Demo | Byte-level simulated devices (`src/protocol/fake-device.js`, `src/protocol/soundcore/fake-device.js`) | Works |

Service UUIDs:

- XM6: V2 `956c7b26-d49a-4ba8-b03f-b17d393cb6e2`, then V1 `96cc203e-5068-46ad-b32d-e316f5e069ba`.
- Liberty 4 NC: `0cf12d31-fac3-4553-bd80-d6832e7b3947`, then SPP `00001101-0000-1000-8000-00805f9b34fb`.

## Bluetooth LE transport

Some headphones (JBL's 2024 and later models, and others) are controlled over Bluetooth LE GATT instead of
an RFCOMM serial port. The bridge speaks both, with one line protocol, so a driver only has to say which
UUIDs to use. Nothing in it is specific to a brand.

Bridge lines (one per line, stdin and stdout of `HeadsetBridge.exe`, bytes as hex):

| Line | Direction | Meaning |
| --- | --- | --- |
| `BLECONNECT <12-hex-address> <service-uuid> <notify-uuid> <write-uuid> [utf8-name-as-hex]` | app to bridge | Open a GATT link: find the device, hold the connection, subscribe to the notify characteristic. The optional name lets the bridge find a dual-mode device by its advertisement when the address alone has no LE record. |
| `INFO mtu <n>` , `INFO ...` | bridge to app | Progress while connecting. `mtu` is the ATT payload size, the most bytes one write can carry. |
| `CONNECTED <address> <service-uuid>` | bridge to app | The link is up. |
| `ERR connect: UNREACHABLE <reason>` , `ERR connect: BUSY ...` | bridge to app | The device was not found or would not connect (out of range, not paired, or another app holds it). |
| `TX <hex>` | app to bridge | One GATT write **with** response. |
| `TXNR <hex>` | app to bridge | One GATT write **without** response. |
| `RX <hex>` | bridge to app | One notification from the device, as sent (one notification, one line). |
| `CLOSE` / `CLOSED <reason>` | both | Close the link / the link closed. |

`TX`, `RX`, `CLOSE` and `CLOSED` are the same lines the RFCOMM link uses, so the existing code paths are shared;
only one link (RFCOMM or LE) is open at a time. The PowerShell fallback (a source checkout without the exe) cannot
do Bluetooth LE and answers `BLECONNECT` with an error; run `npm run build:bridge` to get it.

Renderer side, `src/renderer/transports.js`:

```js
const t = await openBle(address, onInfo, { service, notify, write, name });
// t = { kind: "native", link: "ble", service, mtu, send(bytes, { noResponse }), onData(cb), onClose(cb), close() }
```

`address` is the 12 hex digits of the Bluetooth address (colons are ignored), `onInfo` receives the `INFO` text, `name`
is optional. `t.send` is one write (with response unless `noResponse`); `onData` gets one callback per notification, with
no reassembly (the driver's parser does that). It rejects with the bridge's error text.
A model opts in by listing `ble: { service, notify, write }` in its `models.js` entry (see the JBL ones); the
connect code in `store.js` then calls `openBle` instead of `openNative`.

Build requirements: **no Windows SDK and no newer .NET are needed.** `npm run build:bridge` uses the .NET Framework
`csc.exe` that ships with Windows and adds Bluetooth LE when these files exist: `Windows.Devices.winmd`,
`Windows.Foundation.winmd` and `Windows.Storage.winmd` in `%WINDIR%\System32\WinMetadata` (present on Windows 10 and 11),
and `System.Runtime.dll` and `System.Runtime.InteropServices.WindowsRuntime.dll` in the .NET Framework 4 directory. If any is missing
it prints a warning and builds RFCOMM only. Pairing: the headphones must be paired in Windows Bluetooth settings (a
dual-mode device's classic pairing also covers LE).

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

### More Sony models

Sony models differ in two ways, and the app handles both from per-model tables (`src/protocol/sony-models.js`):

- **Which settings a model has.** Each entry lists what that model supports (noise control and its variant, wind-noise mode,
  EQ, DSEE, Speak-to-Chat, touch panel, button functions, ...), so the panels only show what the model has. These lists are
  Gadgetbridge's per-model facts (read, not copied). XM5, XM6 and unknown Sony headsets keep the "ask the headset
  everything" behaviour.
- **Which message set it speaks.** WH-1000XM2, WH-1000XM3 and WF-1000XM3 answer Sony's init request with 4 bytes
  instead of 8 and use the older message layout (`src/protocol/commands-v1.js`: battery `10`, codec `18`, noise `66/68 02`,
  EQ `56/58 01`, DSEE `E8 02`, touch `D8 D2 01`, NC/AMB button `D8 D1 02`, ...). The layouts follow Gadgetbridge's V1
  implementation and the MIT-licensed SonyHeadphonesClient.

WH-XB910N, LinkBuds Open and LinkBuds Fit have no per-model source: they connect read-only (handshake, firmware,
codec, battery). Nothing about these models has been tested on hardware.

**Messages the app never sends** (they are not in any builder, and the tests check that no sent payload starts with them):
reboot / system control (`98`, `96`, `B8` families), factory reset (`F8 09`), firmware update and anything that writes device identity.
The older-dialect session only sends from an allow-list of command families (`SENDABLE_V1`).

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

### Other soundcore models

soundcore models do not share one state packet: each has its own byte layout (`src/protocol/soundcore/models.js`,
`layouts.js`). The layouts, command ids and byte-exact examples come from OpenSCQ30 and are checked in `npm test`.

| Model | Layout | What the app does |
| --- | --- | --- |
| Liberty 4 NC (A3947) | `a3947` | Full control (verified on hardware) |
| Liberty 4 (A3953) | `a3953` | Noise mode and wind noise (`06 81`, 6 bytes), EQ (`03 87`), noise-control cycle (`06 82`), LDAC (`01 FF`), auto power off (`01 86`); battery, firmware and serial are read. Decoded and tested against OpenSCQ30's real capture; not tried on hardware |
| Life Q30 (A3028), Life Q35 (A3027) | `a3028` | Noise mode and sub-mode (`06 81`, 4 bytes), EQ (`02 81`), auto power off (Q30 only). Sound-mode and EQ packets match OpenSCQ30's byte-exact tests; not tried on hardware |
| Liberty 4 Pro, Liberty 3 Pro, Space One, Space One Pro, Space Q45 | none | **Not supported.** The app refuses to open a real connection to these and sends nothing |
| Any other soundcore name | none | **Not supported** (generic entry), nothing sent |

**Messages the soundcore driver never sends:** firmware update, factory reset / reset button configuration, and
anything that writes the serial number or other identity. The driver only sends the command ids listed above and in the table
for the Liberty 4 NC; the tests check that a Liberty 4 or Life Q session sends nothing else.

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

## JBL protocol (headphones and earbuds)

Two protocols, chosen per model in `src/protocol/jbl/commands.js` (every model there says which one has evidence):

- **Protocol4** over Bluetooth LE GATT (JBL's 2024 to 2026 models). Service `65786365-6c70-6f69-6e74-2e636f6d0000`, notifications on `...0001`,
  writes on `...0002`. Frames are `00 DD | command u16 | packet count | index | payload length u16 | payload` (little endian, no checksum);
  GET sends a list of tag ids, SET sends tag / length / value entries, and every SET is answered with a notification carrying the
  resulting state, then an acknowledgement. Learned from NeoHBz/JBLProtocol4 (verified there on a Tune 780NC), with the model table and the
  2025 noise-control form from SoundCtrl's notes and the Tune 680NC checks in JblTray.
- **Airoha RACE** over RFCOMM (`00000000-0000-0000-0099-aabbccddeeff`), JBL's 2023 Airoha models. Frames are `05 | type | length | race id | payload`.
  Learned from Wayn-Git/JBL-Headphones-Linux (verified there on a Tune 770NC), and, for the Tour Pro 3 earbuds, from SoundCtrl's notes.

What the app changes, where the model has it: noise control (noise cancelling, Ambient Aware, TalkThru, off), the ambient level (RACE headsets),
VoiceAware and its level, spatial sound and its mode (Protocol4), left / right balance, auto power off, voice prompts, the volume limiter and
wear detection (RACE), the button actions (Tune 680NC, 780NC, 785NC), and battery (each bud and the case on earbuds). A model shows only what it reports.

| Control | Models |
| --- | --- |
| Real control, Protocol4 (Bluetooth LE) | Tour One M3; Tune 780NC, 785NC, 680NC, 730BT, 735BT, 530BT, 535BT, 520BT2; Live 780NC, Live 680NC; Live Beam 4, Live Buds 4, Live Flex 4; Tune / Vibe / Wave Beam 3, Buds 3, Flex 3 |
| Real control, Airoha RACE (RFCOMM) | Tune 770NC, Tune 670NC (headset variant); Tour Pro 3 (earbud variant) |
| Not supported (no control protocol documented; the app sends such a model nothing) | Tour One M2, Live 770NC, Live 670NC, Tune 760NC, 720BT, 520BT, 510BT, Live Buds 3, Live Beam 3, Live Flex 3, and any other JBL |

Honest limits: this is all built from other people's reverse engineering and not yet checked on any JBL hardware by this project. Everything is
"experimental". The older "AA" protocol (Live 770NC, Live 670NC, Live Beam 3, Live Flex 3, Tour One M2, Tune 520BT and 720BT) is not implemented, and Tune 760NC and 510BT have
no public evidence at all. Live Buds 3 uses Airoha but nobody published its noise-control mapping, so it is not supported either. The equalizer is not supported: Protocol4's
curve format is not decoded and on RACE it needs non-volatile writes.

JBL headphones accept **one controller at a time**. When the phone app holds the control channel the headphones do not answer; the app then says
"Close the JBL Headphones app on your phone, then try again."

Deliberately not sent (the session checks every outgoing frame against an allow-list, so even the raw-send path cannot): firmware update (Protocol4
commands `0x0101` to `0x0104` and feature `0x1F00`, Airoha FOTA `0x1Cxx`, flash `0x0300` to `0x05FF`), factory reset (`0x00FF`, feature `0x000F`),
power off (`0x0011`, RACE key events `0x1101`), analytics clean-up (`0x02FF`), anything that writes a non-volatile key (RACE `0x0A00` / `0x0A01`: equalizer curves and voice assistant),
live and saved equalizer curves (`0x0E01`, `0x0E02`, RACE `0x0E03`, `0x09FD`), LE Audio and Auracast (`0x0BA0`, `0x0B81`, `0x0B86`, RACE `0x0093`), pairing mode (`0x0BA5`), "Find my buds"
(RACE `0x2C00`, `0x2C01`), Smart Audio and Video (`0x100F`), the authentication tags, and serial number, address, name and other identity tags.

<a name="bw-protocol"></a>

## Bowers & Wilkins protocol (Px and Pi series)

These headphones do not use RFCOMM. They speak a small request/reply protocol ("RPC") over **Bluetooth LE (GATT)**.
Message layout and command ids come from [Gadgetbridge](https://codeberg.org/Freeyourgadget/Gadgetbridge)'s B&W P-series
support (AGPL-3.0, tested there on a Pi5 S2) and [HeadBridge](https://github.com/herenickname/HeadBridge)'s protocol notes
(MIT; Px7 S3 and the original Px8), and the framing is cross-checked against the Px7 S2e USB write-up on
[imkarthikk.com](https://imkarthikk.com/blog/unbrick-bowers-wilkins-px7-s2e). The code in `src/protocol/bw/` is written from
scratch; `npm test` checks the request bytes against that write-up.

- Request: `size | 0B 12 | cmd | ns` or, with a payload, `size | 0B 92 | cmd | ns | len u16 LE | MessagePack`. Replies start
  `0C 12` / `0C 92` and carry an error code (0 = success); notifications start `0D 12` / `0D 92`. The command byte comes
  before the namespace byte, and there is no transaction id: a reply is matched by its command and namespace.
- BLE descriptor (`BLE` in `src/protocol/bw/commands.js`, used by the shared BLE transport): service
  `85ba93a5-09ac-439a-8cc4-1c3f0cb4f29f` (as declared by Gadgetbridge; HeadBridge instead picks the characteristics by UUID
  from whatever services the headphones offer); write every message to `ada50ce9-67b8-4a97-9d8e-37e1d083156c`; subscribe to
  `cb909093-3559-4b0c-9a7f-3f1773122fdc` (replies, required) and `df55d475-9a32-457a-9e20-38cf14e853fb` (notifications,
  optional). One GATT value is one whole message in both directions. The original Px8 advertises the generic name `LE_BWHP`.
- The connection uses the shared Bluetooth LE transport (see "Bluetooth LE transport"): requests go to the `ada50ce9...`
  characteristic and replies arrive on `cb909093...`. The optional notification characteristic isn't opened yet (the
  driver reads each setting back after a write instead).

| Setting | Namespace:command | Models |
| --- | --- | --- |
| Firmware (`main(sub)`), name, battery (array left, right, case; or one number) | read `02:01`, `05:01`, `08:17` | every model (reads only) |
| Noise control: Pi5 S2 on `3` / off `1`; Px7 S3 off `0`, noise cancelling `1`, pass-through `2`; original Px8 `1` / `2` / `3` | read `03:01`, write `03:02` | Pi5 S2, Px7 S3, Px8 |
| Pass-through switch and level 0-2 | read `03:05`, `03:03`, write `03:06`, `03:04` | Pi5 S2 |
| Wear sensor (on/off) | read `0A:01`, write `0A:02` | Pi5 S2 |
| Bass and treble, -60 to +60 | read `04:18`, `04:1A`, write `04:17`, `04:19` | Px7 S3, Px8 |

Only those three models are changed. For every other model (Px7 S2, Px7 S2e, Px8 S2, Pi6, Pi7 S2, Pi8 and unrecognised
B&W names) nothing is known about their values, so the app only reads name, firmware and battery. The driver keeps an
explicit allow-list of reads and writes per model, and refuses everything else, even through `sendRaw`.
Deliberately not sent: firmware update or DFU, factory reset, the boot-mode command (`02:0C`, which can leave the
headphones in a factory radio-test mode), renaming, pairing-list changes, standby timer, quick-action button and
spatial-audio settings. Not confirmed on any real headphones by this app.

## Huawei protocol (FreeBuds)

Huawei FreeBuds speak one frame format over Bluetooth RFCOMM ("Huawei SPP"). It was learned from
[OpenFreebuds](https://github.com/melianmiko/OpenFreebuds) (GPL-3.0: the per-model feature lists, the handler for each setting and its real traffic
dumps, which `npm test` uses as vectors) and cross-checked against [Gadgetbridge](https://codeberg.org/Freeyourgadget/Gadgetbridge)'s Huawei earphone
support (AGPL-3.0: device names, the SDP service id, the noise-control and in-ear messages). Both were read for facts only; the code in
`src/protocol/huawei/` is written from scratch.

- Frame: `5A | length u16 BE | 00 | service | command | TLV... | crc16 u16 BE`, where a TLV is `tag | length | value`, the length is everything between the
  length field and the checksum plus one, and the checksum is CRC-16/XMODEM over every byte before it. A reply carries the same command as its request.
  Most settings are in service `2B`; a write is confirmed with tag `7F` = `000186A0` (success) or tag 3.
- RFCOMM service `82ff3820-8411-400c-b85a-55bdb32cf060` (Huawei's own, as Gadgetbridge declares it), then the Serial Port Profile `00001101-...`.
  OpenFreebuds connects by channel number (1 on most models, 16 on the 5i); the bridge here connects by service id, so this part is untested on hardware.

| Setting | Command (read / write) |
| --- | --- |
| Device info, battery (left, right, case, charging), battery push | `01 07`, `01 08`, `01 27` |
| Noise control (off, cancelling, awareness), strength (comfortable, general, ultra, dynamic), voice boost | `2B 2A` / `2B 04`, payload `mode, 00 or FF` or `mode, level` |
| Equalizer built-in presets (the id list differs per model) | `2B 4A` / `2B 49` with one tag |
| Pause when removed, in-ear state | `2B 11` / `2B 10`, push `2B 25` (older `2B 03`) |
| Double tap, triple tap | `01 20` / `01 1F`, `01 26` / `01 25` |
| Touch and hold, and the modes it cycles through | `2B 17` / `2B 16`, `2B 19` / `2B 18` |
| Swipe along the stem | `2B 1F` / `2B 1E` |
| Sound quality preference, low latency | `2B A3` / `2B A2`, `2B 6C` (tag 2 reads, tag 1 writes) |

| Control | Models |
| --- | --- |
| Real control (settings OpenFreebuds documents) | FreeBuds Pro, Pro 2, Pro 3, Pro 4, 4i, 5i, 6i, 7, SE 2, FreeClip, FreeClip 2, Studio. Each model shows only its own list (for example noise control and its strength on the Pro 3, 4, 5i and 6i; touch gestures but no noise control on the SE 2 and the FreeClips). |
| Noise control, wear and sound quality only (Gadgetbridge) | FreeBuds 6 |
| Read-only (no documented control; the app sends such a model only reads of the battery and name) | FreeBuds 5 and any other FreeBuds (for example 7i, SE) |

Honest limits: nothing here has been confirmed on Huawei hardware by this project, so every Huawei model is "experimental". OpenFreebuds marks several of
these models "untested" itself (for example Pro 2 and Pro 3; the Pro 4 and 5i are confirmed there). Custom equalizer curves are not supported, and the
FreeBuds 5 and 6 have no OpenFreebuds driver. The FreeBuds 6 shows noise control without strength levels because the level values for its open-fit modes
are not documented.

Huawei earbuds accept **one controller at a time**; when Huawei AI Life on your phone holds the link the earbuds may not answer.

Deliberately not sent (the session checks every outgoing frame against an allow-list, so even the raw-send path cannot): dual-connection changes
(`2B 2E`, `2B 32`, `2B 33`, which can unpair a device), find my earbuds (`2B 5D`, a loud beep), voice-language packs (`0C 01`), pinch gestures (`2B 92`,
not readable), custom equalizer curves and deleting them (`2B 49` with more than one tag), firmware update, factory reset, debug and anything else not on the
list above, and anything that writes the earbuds' identity.

## Nothing and CMF protocol (Ear, Ear (a), CMF Buds and others)

Nothing's earbuds speak one family of messages over RFCOMM, on the vendor service `aeac4a03-dff5-498f-843a-34487cf133eb`. The layout and values
come from [Gadgetbridge](https://codeberg.org/Freeyourgadget/Gadgetbridge)'s Nothing support (AGPL-3.0), [EarA](https://github.com/oneydef/EarA) (GPL-3.0-or-later; tested
on an Ear (a)) and the Ear (2) captures in [bharadwaj-raju's write-up](https://bharadwaj-raju.github.io/posts/nothing-ear-2-on-linux). The code in `src/protocol/nothing/` is written from those
facts; `npm test` checks the request bytes (checksum included) against the Ear (2) captures and decodes a captured gesture reply.

- Frame: `55 | control u16 LE | command | direction | length u16 LE | sequence | payload | crc16 LE`. Control `60 01` (counting sequence) or `20 01` (fixed sequence) depending on the model; direction `C0`
  read, `F0` write; the earbuds answer `40` (read), `70` (write acknowledged) or push `E0` (battery, noise mode; no checksum). CRC-16/MODBUS over every byte before it.
- Settings: noise control (`F0 0F`: `01 value 00`, 1 high, 2 mid, 3 low, 4 adaptive, 5 off, 7 transparency), in-ear detection, low latency, equalizer presets (two command forms), a three-band custom equalizer,
  ultra bass, spatial audio and the pinch gestures, where the model has them. Battery (each bud and the case) and firmware are read.
- Each model lists the settings it has, with the source of each in `SPECS` (`src/protocol/nothing/commands.js`).

| Control | Models |
| --- | --- |
| Real control (Gadgetbridge or EarA documents the values) | Ear (1), Ear (2), Ear (a), Ear (stick), Ear (open), CMF Buds 2, CMF Buds 2 Plus, CMF Buds 2a, CMF Buds Pro 2 |
| Read-only (battery, firmware, current mode; the app writes nothing) | Ear (2024) "Ear", CMF Buds, CMF Buds Pro, and any other Nothing or CMF earbuds (Ear (3) and later) |

Honest limits: nothing here has been run against real Nothing hardware by this project. Ear (open) and CMF Buds 2a are marked experimental by Gadgetbridge itself (its developers have no such earbuds);
EarA could not confirm the protocol on a CMF Buds 2 Plus. Where the two projects differ (the Ear (1) and Ear (2) headers, the CMF Buds 2 preset list) the model follows the one that tested it.
Nothing's phone app (Nothing X) holds the control channel: close it first.

Deliberately not sent (the session checks every outgoing message against an allow-list, so even the raw-send path cannot): Find my earbuds (`F0 02`, `F0 44`, a loud tone in the ear), the ear-tip fit
test (`F0 14`, `C0 0A`), the LDAC and codec switches (`F0 1C`, `F0 29`; the earbuds reconnect), personalised noise cancelling (`F0 11`), the device info read (`C0 06`, it carries the serial number),
and anything else not on the list, which includes every firmware, reset, reboot and debug message.

## Google Pixel Buds protocol (Pixel Buds Pro and Pro 2)

The Pixel Buds Pro speak "Maestro", a [Pigweed](https://pigweed.dev) `pw_rpc` service, over RFCOMM. The message layout, setting ids and
the HDLC details come from [pbpctrl](https://github.com/qzed/pbpctrl) (MIT / Apache-2.0, tested there on the Pixel Buds Pro). The
code in `src/protocol/google/` is written from scratch; `npm test` checks the CRC, the HDLC address, the escaping and the name
hashes against pbpctrl's test vectors.

- RFCOMM service UUID `25e97ff7-24ce-4c4c-8951-f764a708f7b5`.
- Frame: `7E | address (varint) | 03 | data | CRC-32 (LE) | 7E`, with `7D` / `7E` escaped as `7D, byte ^ 20`. The data is a pw_rpc
  `RpcPacket` protobuf (type, channel, service id, method id, payload, status, call id); ids are the 65599 hash of the names.
- The earbuds announce themselves on their own channel (`GetSoftwareInfo`, call id `0xffffffff`). The app waits for that, then asks on
  every candidate channel (18, 19, 21, 23, 24, 26) and settles on the first one that answers.
- One call at a time: after the channel is known it subscribes to runtime info (battery, wear state) and to setting changes, reads each
  setting the model supports, and reads a setting back after every write.

| Setting | Setting id | Models |
| --- | --- | --- |
| Battery (left, right, case) and in-case state | runtime-info stream | every model (reads only) |
| Software versions | `GetSoftwareInfo` | every model (reads only) |
| Noise control: off, active, transparency (Pro 2 also adaptive) | `13` | Pro, Pro 2 |
| Conversation detection (speech detection) | `22` | Pro, Pro 2 |
| Five-band equaliser, -6 to +6 dB | `16` | Pro, Pro 2 |
| Volume EQ | `15` | Pro, Pro 2 |
| Balance | `17` | Pro, Pro 2 |
| Mono audio | `19` | Pro, Pro 2 |
| Touch gestures; hold gesture per bud (noise control or assistant); noise-control cycle | `4`, `7`, `12` | Pro, Pro 2 |
| On-head detection, multipoint | `2`, `11` | Pro, Pro 2 |

Only the Pixel Buds Pro and Pro 2 are changed (pbpctrl lists the Pro 2 as recognised but it is not confirmed there). Pixel Buds
A-Series and any other Pixel Buds are matched by name and only read battery and software versions. The driver keeps an explicit
allow-list of calls and setting ids and refuses everything else, even through `sendRaw`.
Deliberately not sent: automatic-update (OTA) and diagnostics settings (`1`, `5`), the setup / out-of-box settings (`3`, `6`),
the other undocumented settings (`14`, `21`), `GetHardwareInfo` (it returns serial numbers), `SetWallClock`, the out-of-box stream and the
multipoint, eartip and dosimeter services. Not confirmed on any real earbuds by this app.

## Bose protocol (QuietComfort 35 and Noise Cancelling Headphones 700)

Bose headphones speak BMAP, a small binary protocol, over RFCOMM. The QC35 and the 700 use the standard serial-port record
(channel 8); newer models announce a Bose-specific service (`00000000-deca-fade-deca-deafdecacaff`, channel 2). Message bytes come from
[based-connect](https://github.com/Denton-L/based-connect) (GPL-3.0, read for facts only; tested there on the QC35) and
[bosectl](https://github.com/aaronsb/bosectl) (MIT; tested there on the 700). The code in `src/protocol/bose/` is written from scratch;
`npm test` checks the bytes against those two projects, including the real 700 replies.

- Packet: `function block | function | operator (low 4 bits) | length | payload`. Operators: get `1`, set-get `2`, status `3`, error `4`,
  start `5`, result `6`. The parser skips bytes until it finds a plausible header.
- The app tries the serial-port record first and the BMAP service second (Windows picks the RFCOMM channel from the service UUID).
- One request at a time, 2.5 s to answer. The QC35 stays silent until a `00 01` handshake read; the 700 answers writes only after it is
  sent the notification set-up (`09 02`).

| Setting | Block.function | Models |
| --- | --- | --- |
| Firmware, name, battery (`02 02`) | `00.05`, `01.02`, `02.02` | every model (reads only) |
| Noise cancelling: high `1`, low `3`, off `0` | `01.06` | QC35, QC35 II |
| Noise cancelling level 0-10 (0 is strongest) | `01.05` | Noise Cancelling Headphones 700 |
| Self voice (sidetone) off / low / medium / high | `01.0B` | QC35, QC35 II |
| Voice prompts on / off | `01.03` | QC35, QC35 II |
| Auto-off 5 / 20 / 40 / 60 / 180 minutes or never | `01.04` | QC35, QC35 II |

Only those models are changed. Newer QuietComfort and other Bose names are matched by name and only read name, firmware and battery;
their values are undocumented. The driver keeps an explicit allow-list and refuses everything else, even through `sendRaw`.
The QC35's "wind" noise-cancelling value (`2`) is never written. Deliberately not sent: renaming, the paired-device list and pairing mode
(`04.xx`), firmware update (`05.xx`), the start operator, and button or equaliser writes. Auto-off comes from based-connect alone. A Bose headset
talks to one app at a time, so close the Bose Music app first. Not confirmed on any real headphones by this app.

## Realme and OnePlus protocol (Buds Air, T series, Wireless, OnePlus Buds 4)

These earbuds speak one RFCOMM protocol (Realme Link and HeyMelody use it). Framing, command ids and the per-model values come
from [Gadgetbridge](https://codeberg.org/Freeyourgadget/Gadgetbridge)'s OPPO and Realme support (AGPL-3.0: Realme Buds T100, T110,
T200, T300, T500 Pro, Air 5 Pro, Air 6, Air 6 Pro) and from [BudsLink](https://github.com/maniacx/BudsLink)'s `opoBuds` tables
(GPL-3.0: Realme Buds Air 7, Air 7 Pro, Air 8, Wireless 3, Wireless 5 ANC and OnePlus Buds 4, with product ids, equalizer presets
and switch ids). The packets in the ["Cracking OPOv1"](https://aasheesh.vercel.app/blog/oneplus-buds) write-up (a OnePlus Nord Buds 3 Pro,
no licence) are used only as test vectors: `npm test` re-encodes them byte for byte. The code in `src/protocol/opo/` is written
from scratch.

- Packet: `AA | length (LEB128) | 00 00 | command u16 LE | sequence | payload length u16 LE | payload`; a reply carries the command
  with the high bit set and the request's sequence number. No checksum.
- RFCOMM service `0000079a-d102-11e1-9b23-00025b00a5a5`; a few models (Air 6, Air 6 Pro, T200, T500 Pro) expose plain Serial Port
  instead, so each model lists the services to try in order.
- Per model: noise control (off, transparency, noise cancelling, with strengths where the model has them), the touch-and-hold
  noise-control cycle, equalizer presets, switches (in-ear detection, game mode, answer calls automatically, volume enhancer,
  connect to two devices, high-resolution audio, wind noise, spatial audio, dynamic bass) and the touch gestures each model
  accepts. Models with only Gadgetbridge evidence (Air 5 Pro, T100, T110, T300) get touch controls and battery only.
- The OnePlus Nord Buds 3 Pro and OPPO Enco earbuds are not included: the first uses Bluetooth LE with other noise values, and
  neither has per-model evidence the app can rely on.
- The driver keeps an explicit allow-list per model and refuses everything else, even through `sendRaw`. Deliberately not sent:
  "find my earbuds" (a loud tone, `0x0400`), bulk button changes (`0x0402`), the ear fit test (`0x0405`), the connected-device
  actions that can disconnect or forget a paired phone (`0x040B`), custom equalizer edits (`0x0418`), and every other id.
  The app knows of no firmware-update message in this family and refuses unknown ids. Not confirmed on any real earbuds by this app.

## Xiaomi and Redmi protocol (Redmi Buds)

RFCOMM service `0000fd2d-0000-1000-8000-00805f9b34fb`. Message layout, configuration ids and the per-model settings come from
[Gadgetbridge](https://codeberg.org/Freeyourgadget/Gadgetbridge)'s Redmi Buds support (AGPL-3.0: Redmi Buds 3 Pro, 4 Active, 5 Pro,
6, 6 Pro, 6 Active, 6 Lite, 8 Active, 8 Lite) and [BudsLink](https://github.com/maniacx/BudsLink)'s `redmiBuds` code (GPL-3.0).
The code in `src/protocol/xiaomi/` is written from scratch; `npm test` round-trips every setting on the simulated models.

- Message: `FE DC BA | type | opcode | length u16 BE | [00 for a response] | sequence | payload | EF`. Noise control is opcode
  `0x08` (`02 04 mode`: 0 off, 1 noise cancelling, 2 transparency; `02 06 v` wear detection, stored inverted); everything else is
  a configuration message (`0xF2` set, `0xF3` get, `0xF4` notification) with an id: strengths `0x0B`, gestures `0x02`,
  noise-control switching `0x0A`, equalizer preset `0x07`, ten-band custom equalizer `0x37`, switches `0x03`, `0x04`, `0x25`, `0x29`.
- **The real link is switched off.** The earbuds only answer a client that first passes a challenge-response handshake
  (opcodes `0x50` and `0x51`), and this app does not implement it, so `REAL_LINK` in `src/protocol/xiaomi/commands.js` is `false`:
  every Xiaomi and Redmi model is not supported, and the app shows a message instead of opening a Bluetooth link. The
  session, panels and simulator are complete and take the handshake as an `auth` object, so switching the link on later needs
  only that one piece.
- Per model (from Gadgetbridge): Redmi Buds 5 Pro, 6 and 6 Pro have noise control with strengths, adaptive noise cancelling,
  transparency types, adaptive sound, equalizer with a ten-band custom curve, gestures, switching, wear detection, answer
  calls and two-device connection; Redmi Buds 3 Pro a smaller set with the adaptive strength; the Lite and Active models and
  the 8 series fewer, and Redmi Buds 4 Active only battery and firmware. Xiaomi Buds 3T Pro, 4 Pro and 5 Pro appear in BudsLink with
  every setting still unverified, so they are not supported.
- Deliberately not sent: "find my earbuds" (a loud tone, configuration `0x09`), the handshake messages (only the session's own
  handshake hook sends them), and every configuration id that is not listed. Custom equalizer levels are limited to +-6 dB,
  which is an assumption: the open-source projects do not state the range.

## Sennheiser and EarFun protocols

Both use GAIA framing over an RFCOMM serial port (`src/protocol/gaia.js`), with one request on the line at a time and an
allow-list of commands (`commands.js` in each driver). Nothing here has been run against real hardware.

- Sennheiser: service `a2129ff3-081b-4c45-8afe-469d9c4842ec` (serial port profile as a fallback), GAIA v3, vendor `0x0495`.
  A write is followed by a read. The MOMENTUM 4 also gets its sound mode written after an equalizer change.
- EarFun: serial port profile, vendor `0x000A` (equalizer: `0x001D`). The equalizer is a set of fixed filters that can be
  written but not read back.
- Never sent: factory reset, reboot, renaming, paired-device changes and anything to do with firmware updates.

## LDAC setup guide

The app never sends LDAC: Windows encodes the audio and only offers SBC, AAC and aptX. A guide next to the LDAC notes
(Sony models with the connection choice and soundcore models with the LDAC switch, on Windows) walks through three
steps: allow LDAC on the headphones, set up the PC (Alternative A2DP Driver, or a USB transmitter such as the FiiO
BT11), and check the reported format. Only Sony reports one; on step 3 the guide re-reads it every few seconds.
Words and decisions are in `src/renderer/ldac-guide.js` (with the sources and check date for prices and links), the
dialog in `ui/ldac-guide.js`. `app/ldac.cjs` looks, read-only, at the sound output names and Windows' installed apps.
Nothing is downloaded or installed. The simulated Sony headphones report AAC; the guide's demo shows LDAC as "Simulated".

## Code map

```text
app/                    Electron main (main.cjs), preload, index.html
bridge/                 Native RFCOMM bridge (C#, precompiled to HeadsetBridge.exe)
src/protocol/           Sony framing, commands (v2), commands-v1 (older models), sony-models (per-model tables), session, simulated XM6 and older models
src/protocol/soundcore/ soundcore framing, commands, per-model layouts (models.js, layouts.js), session, simulator
src/protocol/samsung/   Galaxy Buds framing (CRC), commands, session, simulated Galaxy Buds (nine models)
src/protocol/huawei/    Huawei FreeBuds framing (CRC), allow-listed commands, session, simulated earbuds (fifteen models)
src/protocol/nothing/   Nothing / CMF RFCOMM framing (CRC-16), commands per model, allow-listed session, simulated earbuds (13 models)
src/protocol/jbl/       JBL Protocol4 (BLE) and Airoha RACE framing, commands, allow-listed session, simulated headphones
src/protocol/bw/        Bowers & Wilkins RPC over Bluetooth LE: MessagePack framing, allow-listed commands, session, simulated Px/Pi (nine models)
src/protocol/google/    Pixel Buds: HDLC + Pigweed RPC framing, Maestro commands, allow-listed session, simulated Pixel Buds Pro / Pro 2
src/protocol/bose/      Bose BMAP framing, allow-listed commands (QC35, Noise Cancelling Headphones 700), session, simulated headphones
src/protocol/opo/       Realme / OnePlus earbuds: packet framing, per-model command tables, allow-listed session, simulator
src/protocol/xiaomi/    Xiaomi / Redmi Buds: framing, configuration messages, allow-listed session (handshake hook), simulator
src/protocol/sennheiser/ Sennheiser MOMENTUM 4 / True Wireless 4: commands, session, simulator
src/protocol/earfun/    EarFun: commands, session, simulator
src/protocol/apple/     AirPods simulator (no protocol; not offered in the app)
src/renderer/           store, transports, UI (ui/), 3D scene (scene/)
  models.js             device catalogue: drivers (protocol families) and models (products)
  ui/jbl-panels.js      JBL Sound / Controls / Device panels
  ui/huawei-panels.js   Huawei FreeBuds Sound / Controls / Device panels
  ui/nothing-panels.js  Nothing / CMF Sound / Controls / Device panels
  ui/google-panels.js   Pixel Buds Sound / Controls / Device panels
  ui/bose-panels.js     Bose Sound / Controls / Device panels
  ui/opo-panels.js      Realme / OnePlus panels; ui/xiaomi-panels.js Xiaomi / Redmi panels
  ui/report.js          "Report my device" (capability report → clipboard → GitHub issue)
  report-privacy.js     what a report may contain: hides names, serial numbers and addresses, also as raw bytes
  ui/support-badge.js   the Verified / Experimental / Read-only / Not supported label (levels: supportOf in models.js)
  ui/eq-profiles.js     "Sound for" EQ profiles
  scene/xm-glb.js       glTF over-ear model: recolouring, part grouping, explode, touch overlay
  scene/headphones.js   procedural XM6 (shown until the glTF model has loaded)
  scene/earbuds.js      procedural Liberty 4 NC (stem buds, ear tips, drivers, flip-lid case, case LEDs)
  scene/sony-buds.js    procedural Sony WF-1000XM5 / WF-1000XM4 / LinkBuds S
  scene/galaxy-*.js     procedural Galaxy Buds, Buds+, Live, Pro, Buds2, Buds2 Pro, FE, Buds3, Buds3 Pro
  scene/mesh-worker-client.js  unpacks (or builds) earbud meshes in web workers
  scene/mesh-pack.js     the compact file format of the meshes baked by scripts/bake-meshes.mjs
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

## Credits

These projects helped us understand the Bluetooth protocols. Headset Studio implements the protocols independently.
We used GPL-licensed projects as references for protocol facts and wrote our own code.

| Project | Used for | Licence |
| --- | --- | --- |
| [Gadgetbridge](https://codeberg.org/Freeyourgadget/Gadgetbridge) | Sony framing and per-model capability lists (read as facts only); Bowers & Wilkins P-series messages (Pi5 S2); Huawei FreeBuds service id, names and noise-control messages; Redmi Buds and Realme / OPPO earbuds | AGPL-3.0 |
| [Gadgetbridge](https://codeberg.org/Freeyourgadget/Gadgetbridge) Sennheiser and EarFun support | MOMENTUM True Wireless 4 and EarFun commands, byte examples used as test vectors (facts only) | AGPL-3.0 |
| [seg6/momentum](https://github.com/seg6/momentum), [mislavperi/momentum-control](https://github.com/mislavperi/momentum-control), [glaucomaa/hushd](https://github.com/glaucomaa/hushd) | MOMENTUM 4 commands and replies | MIT |
| [HeadsetControl](https://github.com/Sapd/HeadsetControl) | USB gaming headsets: USB ids, HID messages and replies, battery curves, EQ preset values | GPL-3.0 |
| [OpenSCQ30](https://github.com/Oppzippy/OpenSCQ30) | soundcore (Liberty 4 NC, Liberty 4, Life Q30/Q35 layouts, command ids and test vectors) | GPL-3.0 |
| [SonyHeadphonesClient](https://github.com/mos9527/SonyHeadphonesClient) | Sony older-dialect message layouts, cross-check of the XM6 noise-control layout | MIT |
| [GalaxyBudsClient](https://github.com/timschneeb/GalaxyBudsClient) | Samsung Galaxy Buds | GPL-3.0 |
| [NeoHBz/JBLProtocol4](https://github.com/NeoHBz/JBLProtocol4) | JBL Protocol4 framing, tags and captures | MIT |
| [mahmutorhan/JblTray](https://github.com/mahmutorhan/JblTray) | JBL Protocol4 cross-check (Tune 680NC) | MIT |
| [edsuuu/OpenHeadphones](https://github.com/edsuuu/OpenHeadphones) | JBL model and protocol table | MIT |
| [Wayn-Git/JBL-Headphones-Linux](https://github.com/Wayn-Git/JBL-Headphones-Linux) | JBL Airoha RACE commands (Tune 770NC) | MIT |
| [VoidedKN0X/SoundCtrl](https://github.com/VoidedKN0X/SoundCtrl) | JBL model-to-protocol mapping, 2025 noise-control form, Tour Pro 3 (read as notes only) | GPL-3.0 |
| [melianmiko/OpenFreebuds](https://github.com/melianmiko/OpenFreebuds) | Huawei FreeBuds frame format, commands, per-model features and test vectors | GPL-3.0 |
| [Gadgetbridge](https://codeberg.org/Freeyourgadget/Gadgetbridge) Nothing support | Nothing / CMF message ids, layouts, per-model features | AGPL-3.0 |
| [oneydef/EarA](https://github.com/oneydef/EarA) | Nothing / CMF commands, equalizer forms, model names (tested on an Ear (a)) | GPL-3.0-or-later |
| [bharadwaj-raju: Nothing Ear (2) on Linux](https://bharadwaj-raju.github.io/posts/nothing-ear-2-on-linux) | Ear (2) frame captures used as test vectors (no licence stated: facts only, no code used) | article |
| [herenickname/HeadBridge](https://github.com/herenickname/HeadBridge) | Bowers & Wilkins Px7 S3 and Px8 values (notes) | MIT |
| [pbpctrl](https://github.com/qzed/pbpctrl) | Google Pixel Buds: Maestro service, HDLC framing, setting ids | MIT / Apache-2.0 |
| [bosectl](https://github.com/aaronsb/bosectl) | Bose 700 noise cancelling and notification handshake | MIT |
| [based-connect](https://github.com/Denton-L/based-connect) | Bose QC35 BMAP framing, noise cancelling, auto-off (read for facts only) | GPL-3.0 |
| [BudsLink](https://github.com/maniacx/BudsLink) | Realme / OnePlus per-model tables; Redmi / Xiaomi message layout and configuration ids | GPL-3.0 |
| [Cracking OPOv1](https://aasheesh.vercel.app/blog/oneplus-buds) | Realme / OnePlus packet layout (test vectors only) | blog post, no licence |
| [imkarthikk.com Px7 S2e write-up](https://imkarthikk.com/blog/unbrick-bowers-wilkins-px7-s2e) | Bowers & Wilkins framing cross-check | article |
