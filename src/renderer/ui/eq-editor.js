// Interactive EQ curve: drag the nodes, the curve animates between presets.
import { h } from "./dom.js";
import { bind } from "./controls.js";

const LABELS = {
  5: ["400", "1k", "2.5k", "6.3k", "16k"],
  9: ["63", "125", "250", "500", "1k", "2k", "4k", "8k", "16k"],
  10: ["31", "63", "125", "250", "500", "1k", "2k", "4k", "8k", "16k"],
};
export function bandLabels(n) {
  if (LABELS[n]) return LABELS[n];
  return Array.from({ length: n }, (_, i) => {
    const f = 31 * Math.pow(16000 / 31, n === 1 ? 0 : i / (n - 1));
    return f >= 1000 ? (f / 1000).toFixed(f >= 10000 ? 0 : 1).replace(".0", "") + "k" : String(Math.round(f));
  });
}

/**
 * range: max boost/cut in steps, or a function returning it (the XM6 reports +-6, older Sony sets +-10,
 * soundcore uses 6 dB). labels: optional band captions.
 */
export function eqEditor({ get, set, range = 10, labels: fixedLabels = null, unit = "" }) {
  const rangeFn = typeof range === "function" ? range : () => range;
  let R = rangeFn();
  const canvas = h("canvas.eq-canvas");
  const tip = h("div.eq-tip");
  const el = h("div.eq-editor", {}, canvas, tip);
  const ctx = canvas.getContext("2d");

  let target = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  let shown = [...target];
  let hover = -1, drag = -1, raf = 0;
  let W = 0, H = 0;
  const PAD = { l: 34, r: 14, t: 16, b: 28 };

  const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "#5aa9ff";

  function size() {
    const r = el.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    W = r.width; H = 210;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }
  new ResizeObserver(size).observe(el);

  const xOf = (i, n) => PAD.l + (n === 1 ? 0.5 : i / (n - 1)) * (W - PAD.l - PAD.r);
  const yOf = (v) => PAD.t + ((R - v) / (2 * R)) * (H - PAD.t - PAD.b);
  const vOf = (y) => Math.max(-R, Math.min(R, Math.round(R - ((y - PAD.t) / (H - PAD.t - PAD.b)) * 2 * R)));

  function curvePoints(vals) {
    const n = vals.length, pts = [];
    const P = (i) => [xOf(Math.max(0, Math.min(n - 1, i)), n), yOf(vals[Math.max(0, Math.min(n - 1, i))])];
    pts.push([PAD.l - 2, yOf(vals[0])]);
    for (let i = 0; i < n - 1; i++) {
      const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
      for (let k = 0; k < 16; k++) {
        const t = k / 16, t2 = t * t, t3 = t2 * t;
        const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
        pts.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
      }
    }
    pts.push(P(n - 1));
    pts.push([W - PAD.r + 2, yOf(vals[n - 1])]);
    return pts;
  }

  function draw() {
    if (!W) return;
    R = rangeFn();
    const accent = css("--accent"), accent2 = css("--accent-2");
    ctx.clearRect(0, 0, W, H);
    const n = shown.length;
    const labels = fixedLabels && fixedLabels.length === n ? fixedLabels : bandLabels(n);

    // Grid.
    ctx.font = "500 10px 'Segoe UI Variable Text', 'Segoe UI', sans-serif";
    ctx.textBaseline = "middle";
    for (const db of [R, Math.round(R / 2), 0, -Math.round(R / 2), -R]) {
      const y = yOf(db);
      ctx.strokeStyle = db === 0 ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.055)";
      ctx.setLineDash(db === 0 ? [] : [2, 4]);
      ctx.beginPath(); ctx.moveTo(PAD.l, y); ctx.lineTo(W - PAD.r, y); ctx.stroke();
      ctx.fillStyle = "rgba(200,206,220,0.4)";
      ctx.textAlign = "right";
      ctx.fillText((db > 0 ? "+" : "") + db, PAD.l - 8, y);
    }
    ctx.setLineDash([]);
    ctx.textAlign = "center";
    for (let i = 0; i < n; i++) {
      const x = xOf(i, n);
      ctx.strokeStyle = "rgba(255,255,255,0.035)";
      ctx.beginPath(); ctx.moveTo(x, PAD.t); ctx.lineTo(x, H - PAD.b); ctx.stroke();
      ctx.fillStyle = i === hover || i === drag ? accent : "rgba(200,206,220,0.45)";
      ctx.fillText(labels[i], x, H - PAD.b + 15);
    }

    // Fill and curve.
    const pts = curvePoints(shown);
    const zero = yOf(0);
    const grad = ctx.createLinearGradient(0, PAD.t, 0, H - PAD.b);
    grad.addColorStop(0, hexA(accent2, 0.38));
    grad.addColorStop(0.5, hexA(accent, 0.12));
    grad.addColorStop(1, hexA(accent, 0.3));
    ctx.beginPath();
    ctx.moveTo(pts[0][0], zero);
    for (const [x, y] of pts) ctx.lineTo(x, y);
    ctx.lineTo(pts[pts.length - 1][0], zero);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.save();
    ctx.shadowColor = accent;
    ctx.shadowBlur = 14;
    ctx.lineWidth = 2.4;
    const lg = ctx.createLinearGradient(PAD.l, 0, W - PAD.r, 0);
    lg.addColorStop(0, accent); lg.addColorStop(1, accent2);
    ctx.strokeStyle = lg;
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
    ctx.restore();

    // Nodes.
    for (let i = 0; i < n; i++) {
      const x = xOf(i, n), y = yOf(shown[i]);
      const active = i === hover || i === drag;
      if (active) {
        ctx.fillStyle = hexA(accent, 0.18);
        ctx.beginPath(); ctx.arc(x, y, 14, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#0b0d12";
      ctx.strokeStyle = active ? "#fff" : accent;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x, y, active ? 6.5 : 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Tooltip.
    const ti = drag >= 0 ? drag : hover;
    if (ti >= 0) {
      tip.style.opacity = 1;
      tip.style.transform = `translate(${xOf(ti, n)}px, ${yOf(shown[ti]) - 30}px) translateX(-50%)`;
      tip.textContent = `${labels[ti]} Hz  ${target[ti] > 0 ? "+" : ""}${target[ti]}${unit}`;
    } else tip.style.opacity = 0;
  }

  function animate() {
    let moving = false;
    if (shown.length !== target.length) shown = target.map((v, i) => shown[i] ?? v);
    for (let i = 0; i < target.length; i++) {
      const d = target[i] - shown[i];
      if (Math.abs(d) > 0.01) { shown[i] += d * 0.2; moving = true; } else shown[i] = target[i];
    }
    draw();
    raf = moving ? requestAnimationFrame(animate) : 0;
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(animate); };

  function nearest(e) {
    const r = canvas.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    let best = -1, bd = 22;
    for (let i = 0; i < target.length; i++) {
      const d = Math.hypot(xOf(i, target.length) - x, yOf(shown[i]) - y);
      const dx = Math.abs(xOf(i, target.length) - x);
      if (d < bd || (dx < 14 && best < 0)) { bd = Math.min(d, bd); best = i; }
    }
    return { i: best, y };
  }
  canvas.addEventListener("pointermove", (e) => {
    if (drag >= 0) {
      const r = canvas.getBoundingClientRect();
      const v = vOf(e.clientY - r.top);
      if (v !== target[drag]) { target[drag] = v; set([...target]); }
      kick();
      return;
    }
    const { i } = nearest(e);
    if (i !== hover) { hover = i; canvas.style.cursor = i >= 0 ? "ns-resize" : "default"; kick(); draw(); }
  });
  canvas.addEventListener("pointerdown", (e) => {
    const { i, y } = nearest(e);
    if (i < 0) return;
    drag = i;
    canvas.setPointerCapture(e.pointerId);
    const v = vOf(y);
    if (v !== target[i]) { target[i] = v; set([...target]); }
    kick();
  });
  const end = () => { drag = -1; kick(); draw(); };
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);
  canvas.addEventListener("pointerleave", () => { if (drag < 0) { hover = -1; draw(); } });
  canvas.addEventListener("dblclick", (e) => {
    const { i } = nearest(e);
    if (i >= 0) { target[i] = 0; set([...target]); kick(); }
  });

  bind((s) => {
    const vals = get(s);
    if (drag >= 0) return;
    if (vals.length !== target.length || vals.some((v, i) => v !== target[i])) { target = [...vals]; kick(); }
  });
  return { el, redraw: draw };
}

function hexA(color, a) {
  const c = color.trim();
  if (c.startsWith("#")) {
    const n = c.length === 4 ? c.slice(1).split("").map((x) => x + x).join("") : c.slice(1, 7);
    const v = parseInt(n, 16);
    return `rgba(${(v >> 16) & 255},${(v >> 8) & 255},${v & 255},${a})`;
  }
  return c;
}
