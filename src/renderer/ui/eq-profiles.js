// "Sound for…" profiles: EQ curves tuned for what you're listening to. They live in the app, not the
// headset, and are written to the headset's manual / custom EQ, so they work on both supported models.
import { h, icon } from "./dom.js";
import { bind } from "./controls.js";

// Curves are dB at these anchor frequencies; each headset resamples them onto its own bands.
const F = [31, 63, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];

export const PROFILE_GROUPS = [
  {
    id: "music", label: "Music", icon: "music",
    profiles: [
      { id: "balanced", name: "Balanced", hint: "A gentle lift at both ends for everyday listening", db: [2, 2, 1, 0, -0.5, 0, 0.5, 1, 1.5, 1] },
      { id: "bass", name: "Bass boost", hint: "Deep, punchy low end for hip-hop, R&B and EDM", db: [5, 5, 3, 1, 0, 0, 0, 0.5, 0.5, 0] },
      { id: "vocal", name: "Vocals", hint: "Brings singers and acoustic instruments forward", db: [-1, -1, -0.5, 0, 1, 2, 2.5, 1.5, 0.5, 0] },
      { id: "rock", name: "Rock", hint: "Kick drum and guitar bite, slightly scooped mids", db: [3, 3, 2, 0, -1, -0.5, 1, 2.5, 2.5, 1.5] },
      { id: "chill", name: "Chill", hint: "Warm and smooth, easy for long sessions", db: [2, 2, 1.5, 1, 0, -0.5, -1, -1.5, -2, -2] },
    ],
  },
  {
    id: "tv", label: "TV shows", icon: "laptop",
    profiles: [
      { id: "dialogue", name: "Clear dialogue", hint: "Lifts voices above the soundtrack", db: [-2, -2, -1, 0, 1, 2.5, 3, 2, 0, -1] },
      { id: "binge", name: "Binge", hint: "Clear speech with a little warmth, comfy for hours", db: [1, 1, 0.5, 0, 0.5, 1.5, 2, 1, -0.5, -1] },
    ],
  },
  {
    id: "movies", label: "Movies", icon: "cinema",
    profiles: [
      { id: "cinema", name: "Cinema", hint: "Big rumble for explosions, detail on top, dialogue kept clear", db: [5, 4, 2, 0, 0, 0.5, 1.5, 2, 2.5, 2] },
      { id: "night", name: "Night mode", hint: "Tames the bass and lifts dialogue for quiet late-night watching", db: [-3, -3, -2, -1, 0.5, 2, 2.5, 1.5, 0, -1] },
    ],
  },
  {
    id: "youtube", label: "YouTube", icon: "play",
    profiles: [
      { id: "creator", name: "Videos & podcasts", hint: "Crisp voices, less boominess from cheap mics", db: [-3, -2, -1, 0, 1, 2, 3, 2, 0, -1] },
      { id: "musicvid", name: "Music videos", hint: "Fuller sound for compressed streaming audio", db: [3, 3, 1.5, 0, 0, 0.5, 1, 2, 2, 1] },
    ],
  },
  {
    id: "games", label: "Games", icon: "game",
    profiles: [
      { id: "footsteps", name: "Footsteps", hint: "Competitive shooters: hear footsteps and reloads, less boom", db: [-3, -3, -2, -1, 0, 1, 3, 4, 2.5, 0] },
      { id: "immersive", name: "Immersive", hint: "Story and open-world games: big world, full effects", db: [4, 3.5, 2, 0.5, 0, 0, 1, 2, 2.5, 2] },
      { id: "chat", name: "Team chat", hint: "Teammates' voices cut through the action", db: [-1, -1, 0, 0, 1.5, 2.5, 2.5, 1, 0, -0.5] },
    ],
  },
];
const ALL = PROFILE_GROUPS.flatMap((g) => g.profiles.map((p) => ({ ...p, group: g.id })));

/** The profile's gain at any frequency (linear in log-frequency between anchors). */
function gainAt(db, f) {
  if (f <= F[0]) return db[0];
  if (f >= F[F.length - 1]) return db[db.length - 1];
  for (let i = 0; i < F.length - 1; i++) {
    if (f <= F[i + 1]) {
      const t = Math.log(f / F[i]) / Math.log(F[i + 1] / F[i]);
      return db[i] + (db[i + 1] - db[i]) * t;
    }
  }
  return 0;
}
/** Resample a profile onto a headset's band frequencies, rounded to `step` dB and clamped to ±range. */
export function profileBands(profile, freqs, { range = 6, step = 1 } = {}) {
  return freqs.map((f) => {
    const v = Math.round(gainAt(profile.db, f) / step) * step;
    return Math.max(-range, Math.min(range, +v.toFixed(2)));
  });
}

function sparkline(db) {
  const w = 64, hgt = 22, max = 6;
  const pts = db.map((v, i) => `${((i / (db.length - 1)) * w).toFixed(1)},${(hgt / 2 - (v / max) * (hgt / 2 - 2)).toFixed(1)}`);
  return `<svg viewBox="0 0 ${w} ${hgt}" width="${w}" height="${hgt}" preserveAspectRatio="none"><line x1="0" x2="${w}" y1="${hgt / 2}" y2="${hgt / 2}" stroke="currentColor" stroke-opacity=".18" stroke-dasharray="2 3"/><polyline points="${pts.join(" ")}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

/**
 * The "Sound for…" picker.
 * bandsFor(profile) → the band values this headset would get; current(state) → its bands now, in the
 * same units (used to highlight the profile in use); apply(profile, bands) writes them.
 */
export function profilePicker({ bandsFor, current, apply }) {
  let group = localStorage.getItem("studio.eqGroup") || "music";
  if (!PROFILE_GROUPS.some((g) => g.id === group)) group = "music";
  const tabs = h("div.pf-tabs");
  const list = h("div.pf-list");
  const hint = h("p.pf-hint");
  let lastState = null;

  function render() {
    tabs.innerHTML = "";
    for (const g of PROFILE_GROUPS) {
      const b = h("button.pf-tab" + (g.id === group ? ".on" : ""), { type: "button" }, icon(g.icon, 14), g.label);
      b.addEventListener("click", () => { group = g.id; localStorage.setItem("studio.eqGroup", group); render(); });
      tabs.appendChild(b);
    }
    list.innerHTML = "";
    const g = PROFILE_GROUPS.find((x) => x.id === group);
    for (const p of g.profiles) {
      const b = h("button.pf-item", { type: "button", dataset: { id: p.id }, title: p.hint },
        h("span.pf-curve", { html: sparkline(p.db) }),
        h("span.pf-name", {}, p.name));
      b.addEventListener("click", () => { apply(p, bandsFor(p)); hint.textContent = p.hint; });
      b.addEventListener("mouseenter", () => (hint.textContent = p.hint));
      b.addEventListener("mouseleave", () => (hint.textContent = activeHint()));
      list.appendChild(b);
    }
    hint.textContent = activeHint();
    if (lastState) mark(lastState);
  }
  const same = (a, b) => a && b && a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) < 0.05);
  let active = null;
  function mark(s) {
    lastState = s;
    const now = current(s);
    active = ALL.find((p) => same(bandsFor(p), now)) || null;
    list.querySelectorAll(".pf-item").forEach((el) => el.classList.toggle("on", !!active && el.dataset.id === active.id));
    tabs.querySelectorAll(".pf-tab").forEach((el, i) => el.classList.toggle("has", !!active && PROFILE_GROUPS[i].id === active.group && PROFILE_GROUPS[i].id !== group));
  }
  const activeHint = () => (active ? `Using ${active.name}: ${active.hint}` : "Pick what you're listening to. You can fine-tune the curve below.");
  render();
  bind((s) => { mark(s); if (!list.matches(":hover")) hint.textContent = activeHint(); });

  return h("div.pf", {}, h("div.pf-label", {}, "Sound for"), tabs, list, hint);
}
