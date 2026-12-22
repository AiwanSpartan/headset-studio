// What a device report may contain. Reports are public, so everything that points to a person or to one particular
// headset is taken out: the headset's own name (often "Sam's WH-1000XM6"), serial numbers and Bluetooth addresses,
// both as text and as the raw bytes of the protocol log. Pure functions, covered by scripts/test-safety.mjs.

const PRIVATE_KEY = /name$|serial|address|^mac$/i;
export const HIDDEN = "[hidden]";
const plain = (text) => String(text).normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "");

/** Is this just what the maker calls the headset ("LE_WH-1000XM6"), and not a name somebody chose? */
export function isFactoryName(name, model) {
  const maker = [model.brand, "sony", "soundcore", "bose", "jbl", "samsung", "galaxy"].map((b) => plain(b || "")).filter(Boolean);
  const bare = (t) => maker.reduce((s, b) => (s.startsWith(b) ? s.slice(b.length) : s), plain(t).replace(/^le(?=[a-z])/, ""));
  return !!name && !model.generic && bare(name) !== "" && bare(name) === bare(model.name);
}

/** Every private text the app knows about this headset, longest first. */
export function secretsOf({ conn = {}, state = {}, model = {} }) {
  const found = new Set();
  const add = (v) => { const t = typeof v === "string" ? v.trim() : ""; if (t.length >= 3 && !isFactoryName(t, model)) found.add(t); };
  add(conn.name);
  add(conn.address);
  (function walk(o, inside) {
    for (const [k, v] of Object.entries(o || {})) {
      const mine = inside || PRIVATE_KEY.test(k);
      if (v && typeof v === "object") walk(v, mine);
      else if (mine) add(v);
    }
  })(state, false);
  return [...found].sort((a, b) => b.length - a.length);
}

/** The state without the private entries. */
export function publicState(state) {
  const out = {};
  for (const [k, v] of Object.entries(state)) {
    if (v == null || typeof v === "function" || PRIVATE_KEY.test(k)) continue;
    if (Array.isArray(v)) out[k] = v.length > 24 ? `[${v.length} values]` : v.map((x) => (x && typeof x === "object" ? publicState(x) : x));
    else out[k] = typeof v === "object" ? publicState(v) : v;
  }
  return out;
}

const escape = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const pairs = (bytes) => [...bytes].map((b) => b.toString(16).padStart(2, "0"));
/** The ways a text can appear among raw bytes: UTF-8, UTF-16 in both byte orders, and an address forwards or backwards. */
function byteForms(text) {
  const wide = [...text].flatMap((c) => Array.from({ length: c.length }, (_, i) => c.charCodeAt(i)));
  const forms = [pairs(new TextEncoder().encode(text)), pairs(wide.flatMap((u) => [u & 255, u >> 8])), pairs(wide.flatMap((u) => [u >> 8, u & 255]))];
  const address = text.replace(/[:-]/g, "").toLowerCase();
  if (/^[0-9a-f]{12}$/.test(address)) forms.push(address.match(/../g), address.match(/../g).reverse());
  return forms;
}

/** Hide the known private texts, and anything shaped like a Bluetooth address. */
export function redact(text, secrets = []) {
  let out = String(text);
  for (const s of secrets) {
    out = out.replace(new RegExp(`(?<![\\p{L}\\p{N}])${escape(s)}(?![\\p{L}\\p{N}])`, "giu"), HIDDEN);
    for (const form of byteForms(s)) out = out.replace(new RegExp(`(?<![0-9a-f])${form.join("[ :-]?")}(?![0-9a-f])`, "gi"), HIDDEN);
  }
  return out
    .replace(/(?<![0-9a-f])(?:[0-9a-f]{2}:){5}[0-9a-f]{2}(?![0-9a-f])/gi, HIDDEN)
    .replace(/(?<![0-9a-f-])(?:[0-9a-f]{2}-){5}[0-9a-f]{2}(?![0-9a-f-])/gi, HIDDEN)
    .replace(/(?<![0-9a-f-])[0-9a-f]{12}(?![0-9a-f-])/gi, HIDDEN);
}

/** How many bytes at `i` make one readable character (1-4), or 0. A character cut off by the end of the line counts. */
function charAt(b, i) {
  if (b[i] >= 0x20 && b[i] < 0x7f) return 1;
  const n = b[i] >= 0xc2 && b[i] < 0xe0 ? 2 : b[i] >= 0xe0 && b[i] < 0xf0 ? 3 : b[i] >= 0xf0 && b[i] < 0xf5 ? 4 : 0;
  const end = Math.min(n, b.length - i);
  for (let k = 1; k < end; k++) if ((b[i + k] & 0xc0) !== 0x80) return 0;
  return end;
}

/**
 * Raw bytes of a log line with every readable text blanked ("··"): names the app doesn't know about, such as the other
 * phone a headset is connected to, travel as plain text. Four letters or more count as text; a flat run of one
 * value (an untouched equalizer) doesn't.
 */
export function blankText(line) {
  return String(line).replace(/(?<![0-9a-f])[0-9a-f]{2}(?: [0-9a-f]{2}){3,}(?![0-9a-f])/gi, (run) => {
    const hex = run.split(" "), b = hex.map((h) => parseInt(h, 16));
    const blank = (from, to) => { if (new Set(b.slice(from, to).filter(Boolean)).size > 1) hex.fill("··", from, to); };
    for (let i = 0; i < b.length;) {
      let end = i, chars = 0;
      for (let n; (n = charAt(b, end)); end += n) chars += n > 1 ? 2 : 1; // two Japanese characters already make a name
      if (chars >= 4) { blank(i, end); i = end; continue; }
      let wide = i;
      while (wide + 1 < b.length && charAt(b, wide) === 1 && b[wide + 1] === 0) wide += 2;
      if (wide - i >= 8) { blank(i, wide); i = wide; continue; }
      i++;
    }
    return hex.join(" ");
  });
}

/** The technical log for a report: private texts hidden and times counted from the first line, not from the clock. */
export function publicLog(entries, secrets) {
  const start = entries.length ? entries[0].time : 0;
  return entries.map((l) => `+${((l.time - start) / 1000).toFixed(2)}s ${l.kind.padEnd(4)} ${blankText(redact(l.text, secrets))}`);
}
