# Apple AirPods: what's possible on Windows

_Research notes, December 2026. Not implemented yet._

## Summary

| Feature | How | Possible in Headset Studio? |
| --- | --- | --- |
| Battery (left, right, case), charging, in-ear / in-case | Read from the BLE advertisements AirPods broadcast (Apple manufacturer data, "proximity pairing" message type `0x07`) | **Yes.** Read-only, no pairing changes, user-mode WinRT `BluetoothLEAdvertisementWatcher`. |
| Noise control (ANC / transparency / adaptive), conversation awareness, ear detection, press-and-hold, rename | Apple's AAP protocol over Bluetooth Classic **L2CAP** (PSM `0x1001`) | **Not without a kernel driver.** Windows exposes RFCOMM to apps (Winsock `AF_BTH`) but not classic L2CAP channels. |

## Battery via BLE advertisements

- Message layout (community reverse engineering): type `0x07`, then length, device model (2 bytes, e.g. AirPods
  Pro), status (which bud is in the ear or the case), battery nibbles for right and left in steps of 10%, case
  battery with charging flags, lid state and colour.
  Reference: https://github.com/furiousMAC/continuity/blob/master/messages/proximity_pairing.md
- Prior art on Windows: AirPodsDesktop (C++/Qt, GPL-3.0): https://github.com/SpriteOvO/AirPodsDesktop
- Implementation sketch: add a `BLE SCAN` command to the bridge using WinRT's advertisement watcher (reachable
  from the .NET Framework compiler by referencing `Windows.winmd`), filter Apple company ID `0x004C` with
  type `0x07`, and stream the raw bytes to the renderer. An `apple` driver decodes them. It is read-only, so
  the panels show battery, charging and ear status; settings stay disabled with an explanation.
- Caveats: advertisements are not authenticated, and nearby AirPods that belong to someone else broadcast too.
  Match on model plus signal strength, and let the user confirm which one is theirs.

## Settings via AAP

- The protocol is documented by LibrePods (GPL-3.0-or-later; Linux and Android, some features need root on
  Android): https://github.com/kavishdevar/librepods, based on https://github.com/tyalie/AAP-Protocol-Definition
- On Windows, MagicPods controls these settings using its own "MagicAAP" kernel driver, which is unsigned and
  needs Windows test mode. That is not acceptable for a public, Store-distributed app.
- Until Windows gives apps access to classic L2CAP (or a signed driver exists that we could depend on), AirPods
  settings are out of reach; battery and status are not.

## Recommendation

1. Ship read-only AirPods support (battery, case, charging, in-ear) as an `experimental` driver.
2. Revisit settings if a user-mode L2CAP route appears.
