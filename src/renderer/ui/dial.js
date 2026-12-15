// 270° arc dial for the ambient sound level (0..20).
import { h } from "./dom.js";
import { bind } from "./controls.js";

const NS = "http://www.w3.org/2000/svg";
const S = (tag, attrs = {}) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); return e; };

export function ambientDial({ get, set, disabled }) {
  const SIZE = 210, R = 82, C = SIZE / 2, START = 135, SWEEP = 270, MAX = 20;
  const polar = (deg, r = R) => { const a = (deg * Math.PI) / 180; return [C + r * Math.cos(a), C + r * Math.sin(a)]; };
  const arcPath = (from, to, r = R) => {
    const [x1, y1] = polar(from, r), [x2, y2] = polar(to, r);
    return `M ${x1} ${y1} A ${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${x2} ${y2}`;
  };

  const svg = S("svg", { viewBox: `0 0 ${SIZE} ${SIZE}`, class: "dial-svg" });
  const defs = S("defs");
  defs.innerHTML = `
    <linearGradient id="dialGrad" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="var(--accent)" stop-opacity=".55"/>
      <stop offset="1" stop-color="var(--accent-2)"/>
    </linearGradient>
    <filter id="dialGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>`;
  svg.appendChild(defs);
  for (let i = 0; i <= MAX; i++) {
    const deg = START + (i / MAX) * SWEEP;
    const [x1, y1] = polar(deg, R + 14), [x2, y2] = polar(deg, R + (i % 5 === 0 ? 21 : 18));
    svg.appendChild(S("line", { x1, y1, x2, y2, class: "dial-tick" + (i % 5 === 0 ? " major" : ""), "data-i": i }));
  }
  const track = S("path", { d: arcPath(START, START + SWEEP), class: "dial-track" });
  const glow = S("path", { d: "", class: "dial-glow", filter: "url(#dialGlow)" });
  const value = S("path", { d: "", class: "dial-value" });
  const knob = S("circle", { r: 9, class: "dial-knob" });
  const knobDot = S("circle", { r: 3, class: "dial-knob-dot" });
  svg.append(track, glow, value, knob, knobDot);

  const num = h("div.dial-num");
  const cap = h("div.dial-cap", {}, "Ambient level");
  const el = h("div.dial", { tabindex: 0, role: "slider", "aria-label": "Ambient level", "aria-valuemin": 0, "aria-valuemax": MAX }, svg, h("div.dial-center", {}, num, cap));

  let v = 0, shown = 0, dragging = false, raf = 0;
  const ticks = [...svg.querySelectorAll(".dial-tick")];

  function paint(x) {
    const deg = START + (x / MAX) * SWEEP;
    const d = x > 0.01 ? arcPath(START, deg) : "";
    value.setAttribute("d", d);
    glow.setAttribute("d", d);
    const [kx, ky] = polar(deg);
    knob.setAttribute("cx", kx); knob.setAttribute("cy", ky);
    knobDot.setAttribute("cx", kx); knobDot.setAttribute("cy", ky);
    num.textContent = Math.round(x);
    ticks.forEach((t, i) => t.classList.toggle("lit", i <= x + 0.01));
  }
  function animate() {
    shown += (v - shown) * 0.22;
    if (Math.abs(v - shown) < 0.02) shown = v;
    paint(shown);
    raf = shown !== v ? requestAnimationFrame(animate) : 0;
  }
  const go = (nv) => { v = nv; el.setAttribute("aria-valuenow", v); if (!raf) raf = requestAnimationFrame(animate); };

  function fromEvent(e) {
    const r = svg.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
    let deg = (Math.atan2(y, x) * 180) / Math.PI;
    if (deg < 0) deg += 360;
    let rel = deg - START;
    if (rel < 0) rel += 360;
    if (rel > SWEEP) rel = rel > SWEEP + (360 - SWEEP) / 2 ? 0 : SWEEP;
    return Math.round((rel / SWEEP) * MAX);
  }
  svg.addEventListener("pointerdown", (e) => {
    if (el.classList.contains("is-disabled")) return;
    dragging = true;
    el.classList.add("dragging");
    svg.setPointerCapture(e.pointerId);
    const nv = fromEvent(e);
    if (nv !== v) { go(nv); set(nv); }
  });
  svg.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const nv = fromEvent(e);
    if (nv !== v) { go(nv); set(nv); }
  });
  const end = () => { dragging = false; el.classList.remove("dragging"); };
  svg.addEventListener("pointerup", end);
  svg.addEventListener("pointercancel", end);
  el.addEventListener("wheel", (e) => {
    if (el.classList.contains("is-disabled")) return;
    e.preventDefault();
    const nv = Math.max(0, Math.min(MAX, v + (e.deltaY < 0 ? 1 : -1)));
    if (nv !== v) { go(nv); set(nv); }
  }, { passive: false });
  el.addEventListener("keydown", (e) => {
    if (el.classList.contains("is-disabled")) return;
    const d = ["ArrowUp", "ArrowRight"].includes(e.key) ? 1 : ["ArrowDown", "ArrowLeft"].includes(e.key) ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const nv = Math.max(0, Math.min(MAX, v + d));
    if (nv !== v) { go(nv); set(nv); }
  });

  bind((s, store) => {
    if (!dragging) go(get(s));
    el.classList.toggle("is-disabled", !!(disabled && disabled(s, store)));
  });
  paint(0);
  return el;
}
