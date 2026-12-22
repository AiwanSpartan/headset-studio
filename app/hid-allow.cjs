// The only USB HID devices the app may ever open: exact vendor id, product id and usage page / usage, copied from
// HeadsetControl (lib/devices/*.hpp). The main process refuses every other HID device (mice, keyboards, ...), and the
// renderer asks for nothing else. Models HeadsetControl identifies only by USB interface number, or that need a
// "get input report", are deliberately not listed: they are demo only.
const u = (usagePage, usage, extra) => ({ usagePage, usage, extra });
const hid = (vendorId, productIds, use) => ({ vendorId, productIds, ...use });

const ALLOW = {
  arctisnova7: hid(0x1038, [0x2202, 0x22a1, 0x227e, 0x2206, 0x2258, 0x229e, 0x22ad, 0x223a, 0x22a9, 0x227a, 0x22a4, 0x22a5, 0x220a, 0x22a7, 0x2298], u(0xffc0, 0x1)),
  arctisnova5: hid(0x1038, [0x2232, 0x2253], u(0xffc0, 0x1)),
  arctisnova3: hid(0x1038, [0x12ec], u(0xffc0, 0x1)),
  arctis7: hid(0x1038, [0x1260, 0x12ad, 0x1252, 0x1280], u(0xff43, 0x0202)),
  arctis7plus: hid(0x1038, [0x220e, 0x2212, 0x2216, 0x2236], u(0xffc0, 0x1)),
  gprox2: hid(0x046d, [0x0af7], u(0xffa0, 0x0001)),
  g733: hid(0x046d, [0x0ab5, 0x0afe, 0x0b1f], u(0xff43, 0x0202)),
  g935: hid(0x046d, [0x0a87, 0x0a5b, 0x0a89, 0x0a5c], u(0xff43, 0x0202)),
  g535: hid(0x046d, [0x0ac4], u(0x000c, 0x1)),
  astroa50gen4: hid(0x9886, [0x002c], u(0xff32, 0x0074)),
  astroa50gen5: hid(0x046d, [0x0b1c], u(0xff32, 0x0074)),
  cloud2wireless: hid(0x03f0, [0x0696, 0x018b], u(0xff90, 0x0303)),
  cloud3swireless: hid(0x03f0, [0x02cc], u(0x01c0, 0x0001)),
  corsairvoid: hid(0x1b1c, [0x1b1c, 0x1b27, 0x0a14, 0x0a16, 0x0a17, 0x0a1d, 0x0a1a, 0x1b2a, 0x1b23, 0x1b29, 0x0a55, 0x0a51, 0x0a52, 0x0a38, 0x0a4f, 0x0a2b, 0x0a75, 0x0a56],
    u(0xffc5, 0x1, [{ usagePage: 0xff00, usage: 0x1 }])), // the second collection takes the sidetone feature report
  virtuoso: hid(0x1b1c, [0x0a64, 0x0a62, 0x0a3e, 0x0a3d], u(0xff42, 0x1)),
  inzoneh5: hid(0x054c, [0x0ebf], u(0xff04, 0x0002)),
  inzoneh9ii: hid(0x054c, [0x0fa8], u(0xff04, 0x0001)),
};

const usagesOf = (entry) => [entry, ...(entry.extra || [])];
const hasUsage = (device, use) => (device.collections || []).some((c) => c.usagePage === use.usagePage && c.usage === use.usage);
/** Is this HID device one of `entry`'s? */
const matches = (device, entry) => !!device && !!entry && device.vendorId === entry.vendorId && entry.productIds.includes(device.productId) && usagesOf(entry).some((use) => hasUsage(device, use));
const hidAllowed = (device) => Object.values(ALLOW).some((entry) => matches(device, entry));
/** navigator.hid.requestDevice filters for some entries. */
const filtersFor = (entries) => entries.flatMap((e) => e.productIds.flatMap((productId) => usagesOf(e).map((use) => ({ vendorId: e.vendorId, productId, usagePage: use.usagePage, usage: use.usage }))));

module.exports = { ALLOW, matches, hasUsage, hidAllowed, filtersFor };
