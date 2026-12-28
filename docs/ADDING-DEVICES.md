# Adding a new device

This is the procedure used to add the Sony WH-1000XM6 and the soundcore Liberty 4 NC, written up so the
next headset goes the same way. Every rule in [Lessons from past corrections](#lessons-from-past-corrections)
comes from a mistake that was caught and fixed while building those two, so follow it even when it feels
like overkill.

For a quick overview of drivers and models, see [CONTRIBUTING.md](../CONTRIBUTING.md). For what's possible
with AirPods, see [apple-airpods.md](apple-airpods.md).

## Contents

1. [Decide what kind of addition it is](#1-decide-what-kind-of-addition-it-is)
2. [Research the protocol](#2-research-the-protocol)
3. [Probe the real device, read-only](#3-probe-the-real-device-read-only)
4. [Write the protocol code](#4-write-the-protocol-code)
5. [Wire it into the app](#5-wire-it-into-the-app)
6. [Make the 3D model](#6-make-the-3d-model)
7. [Test on the real device](#7-test-on-the-real-device)
8. [Check the UI the way a person uses it](#8-check-the-ui-the-way-a-person-uses-it)
9. [Add it to the website](#9-add-it-to-the-website)
10. [Release and update the installed app](#10-release-and-update-the-installed-app)
11. [Lessons from past corrections](#lessons-from-past-corrections)
12. [Checklist](#checklist)

---

## 1. Decide what kind of addition it is

| Case | Example | Work involved |
| --- | --- | --- |
| **Same protocol, new product** | WH-1000XM5, WF-1000XM4 (Sony family) | A `MODELS` entry, a 3D model, testing. Often no protocol code. |
| **New protocol family** | Liberty 4 NC (soundcore) was this | Framing, commands, session, simulated device, panels, then everything above. |
| **Read-only device** | AirPods battery over BLE | A driver whose panels show status and explain why settings are disabled. |

If no open-source project has worked out the device's protocol, stop and say so. Guessing at bytes risks
misconfiguring someone's headset.

## 2. Research the protocol

Read the source of an existing open-source client. Don't rely on forum posts or search snippets: search
results didn't settle anything for either device, and reading the code did.

| Family | Source used | Licence |
| --- | --- | --- |
| Sony | [Gadgetbridge](https://codeberg.org/Freeyourgadget/Gadgetbridge) `SonyProtocolImplV1` / `V2` and the setting enums | AGPL-3.0 |
| Sony (XM6 noise control) | mos9527/SonyHeadphonesClient `libmdr` headers | check before copying code |
| soundcore | [OpenSCQ30](https://github.com/Oppzippy/OpenSCQ30), the per-device module (Liberty 4 NC = `A3947`) | GPL-3.0 |
| Samsung Galaxy Buds | GalaxyBudsClient | GPL-3.0 |
| Bowers & Wilkins Px / Pi | Gadgetbridge (`bandwpseries`), HeadBridge notes | AGPL-3.0, MIT |
| Google Pixel Buds Pro / Pro 2 | pbpctrl (Maestro over RFCOMM) | MIT, Apache-2.0 |
| Bose QC35 / Noise Cancelling Headphones 700 | based-connect (BMAP), bosectl | GPL-3.0, MIT |
| JBL (Protocol4, Bluetooth LE) | NeoHBz/JBLProtocol4, JblTray, OpenHeadphones | MIT |
| JBL (Airoha RACE) | Wayn-Git/JBL-Headphones-Linux | MIT |
| JBL (model table, 2025 noise control) | VoidedKN0X/SoundCtrl (notes only, no code copied) | GPL-3.0 |
| Realme / OnePlus | Gadgetbridge (`oppo`, `realme`), [BudsLink](https://github.com/maniacx/BudsLink) `opoBuds`, "Cracking OPOv1" write-up (test vectors only) | AGPL-3.0, GPL-3.0, no licence |
| Xiaomi / Redmi Buds | Gadgetbridge (`redmibuds`), BudsLink `redmiBuds` (link off: needs the vendor handshake) | AGPL-3.0, GPL-3.0 |
| Nothing, CMF | Gadgetbridge | AGPL-3.0 |
| Huawei FreeBuds | OpenFreebuds | GPL-3.0 |
| USB gaming headsets | HeadsetControl | GPL-3.0 |

How it went for the two existing devices:

- **Sony:** fetch only the protocol files from a sparse clone. The V2 implementation covers the XM5
  generation and later. Its V1 base class and the setting enums give the command bytes.
- **soundcore:** OpenSCQ30 has one module per device. From it, write down the framing
  (`08 ee 00 00 00 | cmd(2) | len u16 LE | body | sum8`, inbound `09 ff 00 00 01`), the command IDs and the
  state-packet layout. Then parse its sample state packet by hand, byte by byte, to confirm your reading.
- **Expect the open-source version to differ from your device.** The XM6 used noise-control variant `0x19`,
  not the `0x15`/`0x17` that Gadgetbridge had. Only the real headset settled it (step 3).
- **Licences:** this project is GPL-3.0-or-later, so GPL and AGPL sources are fine. Credit every source in
  the [protocol credits](technical-reference.md#credits). Never use code under an incompatible licence.

## 3. Probe the real device, read-only

Before writing UI, prove the bytes against real hardware with **read-only** queries.

1. Pair the device with Windows.
2. Find the RFCOMM service it exposes. The Liberty 4 NC uses Anker's vendor service
   `0cf12d31-fac3-4553-bd80-d6832e7b3947`, not the generic serial-port UUID. The bridge takes a list of
   service UUIDs per driver (`CONNECT <addr> [uuid,uuid…]`).
3. Run `node scripts/probe.mjs <address>` (Sony) or an equivalent read-only probe for the new family. It
   runs the handshake and the GET queries and prints the replies. **It must send no settings changes.**
4. Save the replies. They become test vectors in step 4.

If the probe hangs or times out:

- **Something else holds the link.** A leftover bridge or Electron process from an earlier run, or the
  Sony or soundcore phone app, will block the channel. Close the phone app and stop
  **only processes you started**, by PID.
- **The device is off, asleep or out of range.** Ask the owner to check. Don't keep retrying.
- **Write probe output to a file.** Console output from the bridge can get lost.

Never print or commit a full Bluetooth address. Mask it (`AA:BB:…:EE:FF`) in logs, screenshots and commits.

## 4. Write the protocol code

New families live in `src/protocol/<family>/`:

| File | What it does |
| --- | --- |
| `framing.js` | Packets in and out: headers, lengths, escaping, checksums |
| `commands.js` | Builders for each command, plus a `decode` for every reply |
| `session.js` | Handshake, ACKs, sequence numbers and request queue. Same surface as the Sony `Session`: `on`, `state`, `known`, `send`, `sendRaw`, `start`, `close` |
| `fake-device.js` | A byte-level simulated device for demo mode and tests. It must answer **exactly** like the real one |

Rules learned the hard way:

- **Read capabilities from the device. Don't assume them.** The XM6 reports its EQ band count and scale,
  its auto-power-off options and its general-setting slot map. Assuming the touch-panel slot was wrong;
  asking the headset fixed it. Older Sony models that don't answer the capability query send 6 EQ values
  (Clear Bass plus 5 bands) on a ±10 scale, so guard the default.
- **Decoders need state.** The EQ decoder needs the device's EQ scale, so pass the current state in.
- **Handle the link dropping on its own.** Some changes, such as connection priority, make the headset
  reconnect. Warn before sending them, then reconnect automatically.
- **Older protocol versions:** Sony's handshake reply says v1 or v2. The app warns on v1 instead of
  pretending it works.
- **Never send firmware-update commands.** Put anything that could misconfigure a headset behind a clear
  confirmation.

Tests go in `scripts/test-protocol.mjs`:

- A full session against the simulated device, round-tripping every setting.
- **Byte-for-byte checks against real captures** from step 3, and against the source project's test
  vectors. The Liberty EQ packet, including its DRC curve, is checked against OpenSCQ30's vector.
- `npm test` must pass before every commit.

## 5. Wire it into the app

For a model in an existing family, step 1 below may be all the code you need. For a new family, do all of it.

1. **Catalogue** (`src/renderer/models.js`):
   - Add the model to `MODELS` with `name`, `brand`, `kind` (`headphones` or `earbuds`), `driver`, `scene`,
     a `match` regex for its Bluetooth name, and `status: "experimental"`.
   - Add `preview: true` once it has its own detailed 3D model, so it appears in the home carousel and demo.
   - A model the app can't really connect to (`demoOnly`, or `link: null`) is never listed or offered as a demo. Its simulator and
     tests can stay in the project, and the app says "Not supported" when it sees the name.
   - For a new family, add a `DRIVERS` entry with its service `uuids`, a `family` name regex and its `noise`
     modes. Use the brand's own wording, for example Transparency and Normal for soundcore.
2. **Driver maps** (new family only):
   - `DRIVER_SESSION` and `DRIVER_STATE` in `src/renderer/store.js`
   - `DRIVER_DEMO` in `src/renderer/transports.js`
   - `PANEL_BUILDERS` in `src/renderer/main.js`
3. **Panels** (new family only): `src/renderer/ui/<family>-panels.js`, with Sound, Controls and Device,
   following `liberty-panels.js`. Show only settings the device actually has. Hide settings it doesn't
   report instead of showing dead controls.
4. **3D scene:**
   - Register the builder in `builders` in `src/renderer/scene/stage.js`.
   - Add hotspot labels to `HOTSPOTS_BY_SCENE` in `src/renderer/ui/chrome.js`.
   - Add the scene to the allowed list in `scripts/test-protocol.mjs`.
5. **Home screen:** tiles show a render of the 3D model, cached per scene. Check the new device gets a real
   picture, not the fallback icon.
6. **Report my device** works for every driver. Make sure the new driver's state shows up in the report.

## 6. Make the 3D model

People use the 3D model to recognise their own headset, so it has to look like the real one. "It looks
nothing like my headphone" was the first correction on this project.

### Always start from references

- **Look on Pinterest for photo references every time you make or change a model.** Collect several
  angles: front, side, back, the case open and closed, and close-ups of seams, grilles, buttons and
  materials.
- Note the real proportions, materials (glossy, matte, satin, leather) and colours before building.
- **If no detailed model can be found online, Pinterest is the main source.** Gather enough photos to build
  the highest-detail model you can from them: every angle, plus close-ups of each seam, grille, button, mic
  hole, LED, hinge and material change. Keep them open beside your renders the whole time.

### Over-ear headbands follow a smooth curve

Modern over-ear headphones (XM5, XM6, and the XM4 too) have a headband that runs in **one smooth,
continuous arc** from cup to cup, like an upside-down U. It has no flat top, no corners and no straight
segments joined at angles. The XM4 shipped with an angular, segmented band, and the owner had to ask for it
to "follow a curved shape like the xm5 and the xm6".

- Build or reshape the band along a single smooth curve (a spline or arc). Keep its thickness and width
  even along the curve, except where the real band tapers or the padding sits.
- The sliders and arms continue that same curve down to the cups, with no kink where they meet.
- **The arc curves inward into the cups.** The band is widest a little above the hinges and narrows again
  below that, so the cups tuck in towards the head (a horseshoe, not a ∩ with vertical legs). A first XM4
  fix had a round top but straight-down legs, and the owner pointed out it still wasn't "curving inwards
  like the xm6". `src/renderer/scene/headband-arc.js` builds this arc for every hand-built over-ear model.
  The hinge and cup assembly swings in by the arc's angle at its foot, so the curve flows into the cups.
- Check it from the front view and in the devices-section render. A row of straight segments shows up as
  visible corners there.
- If a source model has a faceted band, smooth or rebuild it (in Blender, a curve-deformed band with
  subdivision) instead of shipping it as is.

### Where the model comes from, best first

1. **A freely licensed model** (Sketchfab CC BY or CC0). Check it's downloadable and licensed: the first
   XM5 link found had downloads turned off and no licence, so it couldn't be used.
   - Put the files in `assets/models/<device>/source/` with a `CREDITS.md` (author, licence, link, what
     you changed). Credit CC BY authors in the README, the app and the website footer.
   - **GLB:** load it through `src/renderer/scene/xm-glb.js` (`createGlbHeadphones`). Tag each part's role
     (cup, pad, band, slider, touch area) so hotspots, explode and recolouring work.
   - **Fixing a model's shape:** `scripts/blender/refine_xm4.py` is the example. It keeps the original's pads, leather
     and cup shape, and redraws the headband, arms and yokes from measurements taken off front and side photos. Its input is the first conversion, `xm4.glb` in tag `v0.4.3`.
   - **FBX or other formats:** convert headless with Blender. Tag each part's role **before** splitting
     objects, because Blender renames parts when it splits them and two XM4 parts ended up
     mislabelled.
   - **Recolouring** (the white XM5 became black): change material colours. If the colour is baked into a
     texture, darken the texture so the leather grain and seams survive. Don't just tint it.
2. **A hand-built model**, when nothing free exists. The Sony earbuds and the Liberty 4 NC are built in
   code with signed-distance shapes (`src/renderer/scene/sdf.js`, `sony-buds.js`, `earbuds.js`). Over-ear
   headphones are swept along one arc (`headband-arc.js`, `sony-headphones-more.js`).
   Shape every part from the references, and add detail: seams, grilles, mic holes, LEDs, pins, light bars.
   - **No flat trays.** The floor of a charging case rises around the earbuds and curves up to the rim. Use
     `moulded()` for the tray and `domedCeiling()` for the inside of the lid, both in `sdf.js`.
3. **Paid models** (CGTrader and similar): only if the owner buys one. Don't download them otherwise.

### Problems that already happened, so check for them

| Problem | Seen on | Fix |
| --- | --- | --- |
| Cups stuck in the folded position from the source file | XM4 | Rotate each cup into wearing position. Then tilt it about its hinge so the cup centre lies on the arm line (it hung about 18° off). |
| A normal map that didn't match its mesh printed squares and blotches | XM4 cloth and plastic | Drop the mismatched map and use plain materials. |
| Lumpy shapes where parts blend | Liberty heads | The approximate ellipsoid SDF bulges when blended. Use an exact sphere. |
| Ear tips flared like a goblet | Liberty | Use a dome profile closed at the back. |
| A white ring at the tip edge | Liberty | Make the silicone material double-sided and close the back. |
| Glossy insides blowing out to white under bloom | Liberty case lid | Lower clearcoat and environment intensity on inner materials. |
| Earbuds looked like glossy spheres, and the case picked up too much blue | first Liberty | Use matte materials, a bean shape and a charcoal case. |
| The noise-cancelling bubble didn't fit the model | XM6 | The bubble is measured from each cup's bounds (cup, pad and baffle). Check it hugs the cups on both sides. |

### Review the model properly

- Render it from **at least six angles** (front, back, both sides, top, three-quarter) with the stage's
  `snapshot(id, { view: { az, polar } })`, and compare each with the references.
- Check the **exploded view**, **both noise modes** (the bubble and the field) and the **home showroom**.
- Wait for the splash screen to go before capturing, or remove it in the capture script
  (`document.getElementById('splash')?.remove()`). One review screenshot showed only the splash.

### Web copies

The website can't ship 20–40 MB models. Make light copies with `scripts/blender/web_lite.py`: fewer
polygons, smaller textures, WEBP and Draco compression. The XM5 went from 39 MB to 1.4 MB.

## 7. Test on the real device

Passing against the simulated device is not enough. "Does all this work when I actually use my headphone"
and "make sure the equaliser and all the settings work" both came from testing only the simulation.

1. Connect the real device from the app.
2. Check that every value the app shows matches the phone app: battery, codec, firmware, EQ, buttons,
   auto-off.
3. **Change every setting one at a time** and confirm the headset reacts: hear the noise mode change, read
   the setting back, check the phone app. Cover noise control, ambient level, EQ presets and the custom
   curve, touch and buttons, Speak-to-Chat, wear detection, auto-off and voice guidance.
4. **Note the owner's settings before testing, and put them back afterwards.**
5. Log anything that doesn't confirm, and capture the raw replies to find out why.
6. Only after all that, change the model's `status` to `"verified"` and update the [device table](technical-reference.md#supported-devices) and [README](../README.md#supported-devices).

If you can't reach the hardware, say exactly what's untested. Never call it working.

## 8. Check the UI the way a person uses it

Several bugs got through because the check didn't match what a person actually does.

- **Click with the real pointer, not `element.click()`.** For every button, check that
  `document.elementFromPoint(centre)` is the button itself. A hidden home screen once sat invisibly on top
  of the toolbar and swallowed every real click, while the scripted `.click()` tests passed. The toolbar
  had to be fixed twice for this reason.
- **Toolbar:**
  - Home opens the device list (it used to reset the view).
  - Cube resets the camera. Reset respects exploded and showroom views.
  - Rotate starts immediately, not after an idle delay.
  - The crosshair button toggles explode, and explode survives switching models.
  - Upload loads a `.glb` and can switch back.
- **Try narrow windows too.** In a narrower window the noise dock slid under the toolbar. It now moves
  aside, but check new controls don't overlap at small sizes.
- **Don't add features nobody asked for without explaining them.** A "Lab" tab with a raw packet console
  confused the owner ("idk what that is") and was removed. Use plain names, and keep developer tools out of
  the main UI.
- **Check performance.** Switching to an earbud model in the website viewer froze the page for 1.5–2.5 s
  while its mesh was generated, so the site builds those meshes in a worker (`src/site/mesh-worker.js`).
  Measure frame times when switching models and while rotating.

## 9. Add it to the website

The site is meant for everyone, so show the range of devices people actually wear, not just the owner's.

1. **Live viewer and cards:** add the model id to its brand in `src/site/showcase.js`; the viewer, the device cards
   in `site/index.html` and the search all follow from it and the catalogue. Add hand-built earbud scenes to `JOBS`
   in `src/site/mesh-jobs.js` (the app and `npm run bake` read the same list). Load web-lite GLBs with `dracoPath: "draco/"`. Rebuild with
   `node scripts/build-site.mjs`.
2. **Picture:** the card, the search result and the app's carousel tile all use one transparent cut-out (the site build
   writes the cards and lists models whose picture is missing). To make one, render the model on
   black and on white, then compute alpha = 1 − (white − black) / 255 and colour = black / alpha. Save it as
   `site/img/model-<scene>.webp`.
3. **Screenshots:** capture from the real app with the capture harness (`XM6_STEPS_FILE`). Keep aspect
   ratios: images need `height: auto`, or they get squashed. Check nothing overlaps in the capture itself.
4. Add a credit line in the footer for any CC BY model.
5. Test the page in a browser at desktop and narrow widths, with no console errors. Then publish:
   ```bash
   git subtree split --prefix site -b gh-pages && git push origin gh-pages --force
   ```
   (Delete the local `gh-pages` branch first if it exists.)

## 10. Release and update the installed app

1. `npm test`, then commit.
2. Bump `version` in `package.json` and commit.
3. Tag the commit and push the tag (`git tag vX.Y.Z && git push origin vX.Y.Z`). The release workflow
   builds the installer, uploads it to a draft release, checks `Headset-Studio-Setup.exe` and `latest.yml`
   are both there, and only then publishes.
4. Wait for the workflow to finish and confirm both files are on the release.
5. Confirm `releases/latest/download/Headset-Studio-Setup.exe` redirects to the new version. The website's
   Download button uses that fixed name, so visitors get the `.exe` straight away.
6. **Update the installed copy on the owner's PC when the work is done.** Download the installer, check its
   SHA-512 against `latest.yml`, run it with `/S`, and relaunch the app.

---

## Lessons from past corrections

Each line is something the owner had to point out. Don't make them point it out again.

| What was said | What went wrong | The rule now |
| --- | --- | --- |
| "does all this work when i actually use my headphone" | Everything had been tested only against the simulated device | Test on real hardware, and state plainly what's untested ([step 7](#7-test-on-the-real-device)) |
| "my headphones are connected" / "my sonys r connected" | Connections timed out because leftover processes from test runs held the link, and the app wasn't shown reconnecting | Stop your own leftover processes, close the phone app, then confirm the live connection on screen |
| "change the 3d model it looks nothing like my headphone" | The first XM6 model was made without real references | Build from photo references, and prefer a licensed real model ([step 6](#6-make-the-3d-model)) |
| "remove labs idk what that is" | A developer console was shipped as a main tab | No unexplained features in the main UI |
| "add my other headset … follow the same procedure" | — | Every device goes through this whole guide |
| "make sure equaliser and all the settings work" | Settings had only been read, never changed on the real headset | Change every setting on real hardware and confirm it took |
| "make sure the blue thing is matched w the models size" | The noise-cancelling bubble was a fixed size | Effects are fitted to each model's measured bounds |
| "make sure this takes u to the list of devices" / "make sure the home icon … takes u to your list of devices" | The home button reset the view | Buttons do what their icon says |
| "instead of this photo it shows a photo of ur headset" | Home tiles showed generic icons | Tiles show renders of the device's own 3D model |
| "find models … use photo references to ensure it looks like the real thing" | Several devices borrowed another device's model | Every device gets its own accurate model |
| "everytime u make models look pinterest for references" | References weren't always gathered first | Pinterest references first, every time |
| "improve the models … as much detail as possible, consider using blender" | Models were too simple | Add real detail. Use Blender when converting or refining |
| "xm4 looks a little wonky" | Cups tilted off the arm, plus blotchy textures | Review from six angles and fix the source geometry |
| "make sure these buttons work" (twice) | Tests clicked with code, so an invisible overlay went unnoticed | Hit-test with `elementFromPoint` like a real click ([step 8](#8-check-the-ui-the-way-a-person-uses-it)) |
| "dont just showcase xm5 and xm4 … this is for everyone's use" | The site showed only the owner's devices | Show a range of devices people actually own |
| "why cant you just give them an exe file" | Download links went to the releases page | Use the direct `latest/download/Headset-Studio-Setup.exe` link |
| "fix this screenshot" | The dock overlapped the toolbar, and images were squashed without `height: auto` | Check captures at several window sizes, and keep image aspect ratios |
| "its lagging every time i switch between models" | Earbud meshes were generated on the page's main thread | Heavy work goes to a worker. Measure frame times |
| "update app when ur all done" | — | Finish every batch by installing the new release on the owner's PC |
| "xm4 does not look like this look at references" | A rework smoothed the cups into domes and thinned the band without checking photos | Open front and side photos first, measure them, and compare the render at the same angles |
| "flat thin rims at the eartips" | Tips were one-sided shells, so they looked paper-thin or hollow | Every silicone tip uses `solidEarTip()` in `ear-tip.js`: a closed shape with a thick rim and lip |
| "make sure there's no flat surfaces like this" | Case trays were a flat sheet with holes cut in it, and the XM4 still had its source file's stiff shape | Moulded trays and domed lids in `sdf.js`; the XM4 model was refined against photos in `scripts/blender/refine_xm4.py` |
| "ensure the xm4000 follows a curved shape like the xm5 and the xm6" | The XM4 headband was angular and segmented | Over-ear headbands are one smooth arc ([step 6](#over-ear-headbands-follow-a-smooth-curve)) |
| "using pinterest for references to ensure highest detail … if none are found online" | — | With no model online, build from Pinterest photos at the highest detail you can |
| "ensure smooth interaction with this part of the website" | The viewer stuck on "Building model…" and stuttered | Test the viewer by switching models quickly and rotating. Measure frame times |

## Checklist

Copy this into the pull request or the task list for each new device.

```text
Research
[ ] Protocol source found and read (not just searched), with a compatible licence
[ ] Source credited in docs/technical-reference.md

Hardware (read-only first)
[ ] Device paired; service UUID found
[ ] Read-only probe done; replies saved as test vectors; addresses masked

Code
[ ] MODELS entry (status "experimental"), plus DRIVERS and driver maps for a new family
[ ] Panels show only the settings the device has
[ ] Capabilities read from the device, not assumed
[ ] Simulated device answers like the real one
[ ] Tests: full simulated session + byte-for-byte vectors; npm test passes

3D model
[ ] Pinterest references gathered (all angles, close-ups)
[ ] Licensed model with CREDITS.md, or built from the references at the highest detail
[ ] Over-ear: headband is one smooth arc like the XM5/XM6 (no corners or flat segments), curving inward so the cups tuck in
[ ] New scene id added to STAGE_SCENES, the stage builders, JOBS in src/site/mesh-jobs.js and src/site/showcase.js
[ ] Reviewed from 6 angles, exploded view, noise effects, home showroom
[ ] Noise bubble and other effects fit the model
[ ] Home tile shows its render

Real-device test
[ ] Every displayed value matches the phone app
[ ] Every setting changed and confirmed; owner's settings restored
[ ] Status set to "verified" and device table and README updated (or untested parts listed)

UI
[ ] Every toolbar button hit-tested with a real click position
[ ] No overlaps at narrow window sizes
[ ] Switching models is smooth

Website
[ ] Added to the live viewer (and the mesh worker if hand-built)
[ ] Device card with a cut-out render; footer credit for CC BY models
[ ] Checked in a browser; gh-pages published

Release
[ ] Version bumped, tag pushed, release workflow passed
[ ] Installer and latest.yml on the release; latest/download link works
[ ] Installed on the owner's PC (hash checked) and relaunched
```
