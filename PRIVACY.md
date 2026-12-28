# Privacy policy

_Last updated 27 December 2026_

Headset Studio works without an account or sharing compatibility data. There are no ads or tracking IDs.
We do not sell your data.

- **Bluetooth and USB.** The app talks only to the headset you choose, over a direct Bluetooth connection on your PC
  (or, for gaming headsets, through their USB dongle or base station), to read and change its settings (noise
  control, equalizer, battery level and so on). Other USB devices, such as mice and keyboards, are refused.
- **LDAC guide.** If you open it, the app reads the names of this PC's sound outputs and checks whether an LDAC driver
  is installed. This stays on your PC.
- **Stored on your PC only.** The app remembers up to 12 headsets, including model, name, Bluetooth address,
  last battery level, firmware and last connection time. **Forget** on the home screen removes that record from
  the app. It leaves Windows pairing, equalizer presets, appearance and your alert threshold in place.
  Low battery alerts are calculated on the PC. The Windows notification shows a percentage without a device name.
- **Network.** The version installed from GitHub checks GitHub Releases for updates (the portable version does not). That request contains no
  personal data beyond what any web request carries (such as your IP address, seen by GitHub), and no ID for your copy of the app.
  (Version 0.4.0 and earlier sent GitHub a random number that stayed the same for each installation.) The Microsoft
  Store version is updated by the Store and makes no update requests of its own.
- **Detailed reports you choose to post.** **Report my device** prepares a report on your PC. You can copy it to your clipboard. Nothing from this report is shared
  until you paste it into a public GitHub issue and post it. The app leaves out the headset's name, serial number and Bluetooth
  address, and never puts the report in a web link. The technical log is only added if you tick its box. The app blanks readable
  text in it, but unknown data from a headset could still identify it, so read a report before you post it.
- **Websites.** Links open in your browser only when you click them, and that website's own privacy policy applies.

## Optional compatibility summaries

Starting in version 0.4.3, open **Compatibility** on the home screen or in **Device** to preview a short summary.
Earlier versions do not send these summaries. When the panel says **Manual sharing only**, the app has no reporting
server. Copying a summary puts it on your clipboard. Posting it on GitHub makes it public under your GitHub profile.
GitHub posts are separate from automatic sharing and remain public until edited or removed.

**Automatic sharing is off by default.** In builds with a reporting server, the app shows its address and asks you to
confirm before sending anything. You can turn sharing off in the same panel at any time without losing any features.
The app stores your choice on this PC. A change to the recipient or report format requires fresh consent.

If you opt in, Headset Studio sends short summaries of current and future real connection attempts to the project
to help fix connection failures and improve support for specific models. It skips demos. It samples the initial
connection once, with at most one upload attempt per combination of model, connection type and result per launch.
It does not keep an upload queue.

- A summary contains the app and report versions, catalogue model or family, how it was matched, connection type
  and result. Errors use fixed categories, such as a timeout.
- Where available, it includes only the major firmware number, Sony protocol generation, EQ band count and the
  names of feature groups the driver read or explicitly failed to read.
- It excludes your device name, serial number, Bluetooth address, audio, battery levels, chosen settings, logs,
  raw packets, exact times, account details and installation identifiers.

The server sees your IP address while receiving an HTTPS request. The project collector stores only monthly counts,
without IP addresses or individual reports. It keeps the current UTC month and the two preceding months.
Turning sharing off stops future uploads and cancels pending requests. Counts already received cannot be traced
back to an installation for individual removal.

For questions, [contact the project on GitHub](https://github.com/AiwanSpartan/headset-studio/issues). Avoid posting personal details.
