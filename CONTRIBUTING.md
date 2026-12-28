# Contributing

Thanks for helping! Device reports from people with real hardware are the most useful contribution:
in the app, connect your headset and press **Device → Report my device**.

## Setup

Follow the [Windows setup for developers](README.md#run-from-source) to install dependencies,
build the Bluetooth bridge and run the app. Run `npm test` before submitting changes.

`node scripts/probe.mjs <address>` talks to a Sony headset directly and prints what it replies; handy when
working out a new model's commands.

## How devices are organised

The full step-by-step procedure, including the checks that caught past mistakes, is in
[docs/ADDING-DEVICES.md](docs/ADDING-DEVICES.md).

`src/renderer/models.js` is the catalogue.

- A **driver** is a protocol family (`sony`, `soundcore`): service UUIDs, the Bluetooth-name pattern of the
  family, and the noise modes it offers. Its code lives in `src/protocol/<family>/` (framing, commands,
  session, simulated device) and its settings panels in `src/renderer/ui/`.
- A **model** is a product: its name, a name pattern, the driver it uses, the 3D scene (a key of
  `builders` in `src/renderer/scene/stage.js`) and a status (`verified` once tested on real hardware, otherwise `experimental`).

### Adding a headset that uses an existing protocol

1. Add an entry to `MODELS` in `models.js` with `status: "experimental"`.
2. Run `npm test` (it checks every entry has a driver, scene and status).
3. Connect the real headset and check each setting. The Sony driver reads the EQ layout, auto power off
   options and general-setting slots from the headset itself, so many models need no code changes.
4. When everything works, change the status to `verified` and update the [device table](docs/technical-reference.md#supported-devices) and [README](README.md#supported-devices).

### Adding a new protocol family

1. `src/protocol/<family>/`: framing, commands with a `decode`, a session with the same surface as the Sony
   `Session` (`on`, `state`, `known`, `send`, `sendRaw`, `start`, `close`), and a simulated device for the demo.
2. Register it in `DRIVERS` (`models.js`), `DRIVER_SESSION` / `DRIVER_STATE` (`store.js`), `DRIVER_DEMO`
   (`transports.js`) and `PANEL_BUILDERS` (`main.js`).
3. Add tests to `scripts/test-protocol.mjs` against the simulated device, and byte-for-byte against known
   captures where you have them.

## Ground rules

- Never send firmware-update commands, and keep anything that could misconfigure a headset behind a clear
  confirmation.
- Credit protocol sources in the [technical reference](docs/technical-reference.md#credits).
  This GPL-3.0-or-later project accepts GPL and AGPL sources. Avoid code under incompatible licenses.
- Keep compatibility sharing optional and off by default. Never include identifiers, raw logs or user settings.
  Changes to the reporting fields require a schema bump, fresh consent, updated disclosures and [tests](scripts/test-compatibility.mjs).
