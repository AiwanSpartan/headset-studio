// Reusable controls. Each returns an element and registers an updater that syncs it with the store.
import { h, icon } from "./dom.js";

const updaters = new Set();
let scopeSet = null;
export function bind(fn) { updaters.add(fn); if (scopeSet) scopeSet.add(fn); return fn; }
export function runUpdaters(store) { for (const fn of updaters) fn(store.state, store); }
/** Build UI inside a scope; dispose() unregisters every updater created while building. */
export function scoped(build) {
  const prev = scopeSet;
  const set = (scopeSet = new Set());
  try {
    return { result: build(), dispose: () => { for (const f of set) updaters.delete(f); set.clear(); } };
  } finally { scopeSet = prev; }
}

/** Glass card with a pointer-following sheen and subtle 3D tilt. */
export function card(title, iconName, opts = {}, ...children) {
  const head = title ? h("header.card-head", {},
    iconName ? icon(iconName, 16) : null,
    h("h3", {}, title),
    opts.badge ? h("span.badge" + (opts.badgeKind ? "." + opts.badgeKind : ""), { title: opts.badgeTitle || "" }, opts.badge) : null,
    opts.action || null,
  ) : null;
  const el = h("section.card" + (opts.class ? "." + opts.class : ""), { id: opts.id }, head, ...children);
  tilt(el, opts.tilt ?? 3);
  return el;
}

export function tilt(el, max = 3) {
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
    el.style.setProperty("--my", (y * 100).toFixed(1) + "%");
    el.style.setProperty("--rx", ((0.5 - y) * max).toFixed(2) + "deg");
    el.style.setProperty("--ry", ((x - 0.5) * max).toFixed(2) + "deg");
  });
  el.addEventListener("pointerleave", () => {
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  });
}

export function toggle({ label, sub, iconName, get, set, disabled }) {
  const input = h("input", { type: "checkbox", role: "switch" });
  const sw = h("label.switch", {}, input, h("span.track", {}, h("span.knob")));
  const subEl = sub ? h("small", {}, typeof sub === "function" ? "" : sub) : null;
  const row = h("div.row.toggle-row", {},
    iconName ? h("div.row-icon", {}, icon(iconName, 17)) : null,
    h("div.row-text", {}, h("span", {}, label), subEl),
    sw,
  );
  input.addEventListener("change", () => set(input.checked));
  row.addEventListener("click", (e) => { if (e.target === row || e.target.closest(".row-text") || e.target.closest(".row-icon")) { if (!input.disabled) { input.checked = !input.checked; set(input.checked); } } });
  bind((s, store) => {
    input.checked = !!get(s);
    const dis = disabled ? disabled(s, store) : false;
    input.disabled = !!dis;
    row.classList.toggle("is-disabled", !!dis);
    if (subEl && typeof sub === "function") subEl.textContent = sub(s);
  });
  return row;
}

/** Segmented control with a sliding highlight. */
export function segmented({ options, get, set, size = "", disabled }) {
  const pill = h("span.seg-pill");
  const btns = options.map((o) => {
    const b = h("button.seg-btn", { type: "button", title: o.title || "" }, o.icon ? icon(o.icon, 16) : null, o.label ? h("span", {}, o.label) : null);
    b.addEventListener("click", () => { if (!b.disabled) set(o.value); });
    return b;
  });
  const el = h("div.seg" + (size ? "." + size : ""), {}, pill, ...btns);
  const place = () => {
    const i = options.findIndex((o) => o.value === current);
    const b = btns[i];
    if (!b || !b.offsetWidth) { pill.style.opacity = 0; return; }
    pill.style.opacity = 1;
    pill.style.width = b.offsetWidth + "px";
    pill.style.transform = `translateX(${b.offsetLeft - 4}px)`;
  };
  let current;
  bind((s, store) => {
    current = get(s);
    btns.forEach((b, i) => b.classList.toggle("on", options[i].value === current));
    const dis = disabled ? disabled(s, store) : false;
    btns.forEach((b) => (b.disabled = !!dis));
    el.classList.toggle("is-disabled", !!dis);
    requestAnimationFrame(place);
  });
  new ResizeObserver(place).observe(el);
  return el;
}

/** Custom dropdown. */
/** visible(option, state): hide options the connected device does not support. */
export function select({ options, get, set, disabled, visible }) {
  const label = h("span.select-label");
  const btn = h("button.select-btn", { type: "button" }, label, icon("play", 10));
  const menu = h("div.select-menu");
  const el = h("div.select", {}, btn, menu);
  const items = options.map((o) => {
    const it = h("button.select-item", { type: "button" }, o.icon ? icon(o.icon, 15) : null, h("span", {}, o.label), h("span.select-check", {}, icon("check", 14)));
    it.addEventListener("click", () => { set(o.value); el.classList.remove("open"); });
    menu.appendChild(it);
    return it;
  });
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    document.querySelectorAll(".select.open").forEach((s) => s !== el && s.classList.remove("open"));
    el.classList.toggle("open");
  });
  document.addEventListener("click", () => el.classList.remove("open"));
  bind((s, store) => {
    const v = get(s);
    const o = options.find((x) => x.value === v);
    label.textContent = o ? o.label : "—";
    items.forEach((it, i) => {
      it.classList.toggle("on", options[i].value === v);
      it.style.display = visible && !visible(options[i], s, store) && options[i].value !== v ? "none" : "";
    });
    const dis = disabled ? disabled(s, store) : false;
    btn.disabled = !!dis;
  });
  return el;
}

export function selectRow({ label, sub, iconName, ...rest }) {
  return h("div.row", {}, iconName ? h("div.row-icon", {}, icon(iconName, 17)) : null, h("div.row-text", {}, h("span", {}, label), sub ? h("small", {}, sub) : null), select(rest));
}

/** Horizontal slider with fill, ticks and live value; onInput fires while dragging, set on release too. */
export function slider({ min, max, step = 1, get, set, format = (v) => v, disabled, center = false }) {
  const fill = h("span.slider-fill");
  const thumb = h("span.slider-thumb");
  const val = h("span.slider-val");
  const track = h("div.slider-track", {}, fill, thumb);
  const el = h("div.slider" + (center ? ".centered" : ""), { tabindex: 0 }, track, val);
  let value = min, dragging = false;
  const pct = (v) => ((v - min) / (max - min)) * 100;
  function paint(v) {
    const p = pct(v);
    thumb.style.left = p + "%";
    if (center) {
      const c = pct(0);
      fill.style.left = Math.min(p, c) + "%";
      fill.style.width = Math.abs(p - c) + "%";
    } else {
      fill.style.left = "0";
      fill.style.width = p + "%";
    }
    val.textContent = format(v);
  }
  function fromEvent(e) {
    const r = track.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    return Math.round((min + x * (max - min)) / step) * step;
  }
  track.addEventListener("pointerdown", (e) => {
    if (el.classList.contains("is-disabled")) return;
    dragging = true;
    el.classList.add("dragging");
    track.setPointerCapture(e.pointerId);
    const v = fromEvent(e);
    if (v !== value) { value = v; paint(v); set(v); }
  });
  track.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const v = fromEvent(e);
    if (v !== value) { value = v; paint(v); set(v); }
  });
  const end = () => { dragging = false; el.classList.remove("dragging"); };
  track.addEventListener("pointerup", end);
  track.addEventListener("pointercancel", end);
  el.addEventListener("keydown", (e) => {
    if (el.classList.contains("is-disabled")) return;
    const d = e.key === "ArrowRight" || e.key === "ArrowUp" ? step : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -step : 0;
    if (d) { e.preventDefault(); value = Math.max(min, Math.min(max, value + d)); paint(value); set(value); }
  });
  bind((s, store) => {
    if (!dragging) { value = get(s); paint(value); }
    el.classList.toggle("is-disabled", !!(disabled && disabled(s, store)));
  });
  return el;
}

/** Vertical list of selectable cards. */
export function radioCards({ options, get, set, columns = 1 }) {
  const el = h("div.radio-cards", { style: { gridTemplateColumns: `repeat(${columns}, 1fr)` } });
  const cards = options.map((o) => {
    const c = h("button.radio-card", { type: "button" },
      o.icon ? h("div.rc-icon", {}, icon(o.icon, 18)) : null,
      h("div.rc-text", {}, h("span", {}, o.label), o.sub ? h("small", {}, o.sub) : null),
      h("span.rc-dot"),
    );
    c.addEventListener("click", () => set(o.value));
    el.appendChild(c);
    return c;
  });
  bind((s) => { const v = get(s); cards.forEach((c, i) => c.classList.toggle("on", options[i].value === v)); });
  return el;
}

export function stepper({ min, max, get, set, format = (v) => v }) {
  const val = h("span.stepper-val");
  const minus = h("button.stepper-btn", { type: "button", "aria-label": "decrease" }, "−");
  const plus = h("button.stepper-btn", { type: "button", "aria-label": "increase" }, "+");
  let v = 0;
  minus.addEventListener("click", () => v > min && set(v - 1));
  plus.addEventListener("click", () => v < max && set(v + 1));
  bind((s) => { v = get(s); val.textContent = format(v); minus.disabled = v <= min; plus.disabled = v >= max; });
  return h("div.stepper", {}, minus, val, plus);
}

export function note(text, kind = "") {
  return h("p.note" + (kind ? "." + kind : ""), {}, icon("info", 14), h("span", {}, text));
}
