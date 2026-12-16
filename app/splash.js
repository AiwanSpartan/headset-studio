// Loading screen: runs before the app bundle so it is alive from the very first frame.
// The rings and equalizer are CSS transform animations, which keep moving on the compositor
// even while the main thread is busy preparing 3D models. The particle field is a canvas
// that reacts to the cursor; clicks send out a sound wave. main.js drives it via window.splashUI.
(function () {
  const root = document.getElementById("splash");
  if (!root) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (sel) => root.querySelector(sel);

  // Equalizer: bars around the logo, each with its own rhythm.
  const eq = $(".sp-eq");
  const BARS = 56;
  for (let i = 0; i < BARS; i++) {
    const b = document.createElement("span");
    const a = (i / BARS) * 360;
    const wave = 0.5 + 0.5 * Math.sin(i * 0.9) * Math.cos(i * 0.37);
    b.style.setProperty("--a", a + "deg");
    b.style.setProperty("--d", (-(i * 0.071) % 1.3).toFixed(3) + "s");
    b.style.setProperty("--t", (0.7 + wave * 0.8).toFixed(3) + "s");
    b.style.setProperty("--h", (0.45 + wave * 0.55).toFixed(3));
    b.style.setProperty("--hue", Math.round(200 + 40 * Math.sin((i / BARS) * Math.PI * 2)));
    b.appendChild(document.createElement("i"));
    eq.appendChild(b);
  }

  // Progress ring and percentage.
  const ring = $(".sp-ring-fg");
  const RING = 2 * Math.PI * 70;
  ring.style.strokeDasharray = RING;
  const pctEl = $(".sp-pct b");
  const statusEl = $(".sp-status");
  let target = 4, shown = 0;
  function drawProgress() {
    shown += (target - shown) * 0.12;
    if (Math.abs(target - shown) < 0.05) shown = target;
    ring.style.strokeDashoffset = RING * (1 - shown / 100);
    pctEl.textContent = Math.round(shown);
  }

  // Device chips light up as each model is ready.
  const chipsEl = $(".sp-chips");
  const chips = {};
  function devices(list) {
    chipsEl.textContent = "";
    list.forEach((d, i) => {
      const c = document.createElement("span");
      c.className = "sp-chip";
      c.style.setProperty("--i", i);
      c.textContent = d.label;
      chipsEl.appendChild(c);
      chips[d.id] = c;
    });
  }
  function item(id, state) {
    const c = chips[id];
    if (!c) return;
    c.classList.toggle("built", state === "built" || state === "ready");
    if (state === "ready") { c.classList.add("ready"); burst(c); }
  }

  // Rotating tips.
  const TIPS = [
    "Click anywhere to send out a sound wave",
    "Drag a 3D model to turn it around",
    "Scroll the device row with your mouse wheel",
    "Every model loads now, so switching later is instant",
    "Device pictures are drawn from the 3D models themselves",
  ];
  const tipEl = $(".sp-tip");
  let tip = 0;
  const tipTimer = setInterval(() => {
    tipEl.classList.add("swap");
    setTimeout(() => { tip = (tip + 1) % TIPS.length; tipEl.textContent = TIPS[tip]; tipEl.classList.remove("swap"); }, 300);
  }, 3400);
  tipEl.textContent = TIPS[0];

  // Skip appears if loading takes a while.
  const skipEl = $(".sp-skip");
  let onSkip = null;
  const skipTimer = setTimeout(() => skipEl.classList.add("show"), 12000);
  skipEl.addEventListener("click", () => onSkip && onSkip());

  // Particle field.
  const canvas = $(".sp-field");
  const ctx = canvas.getContext("2d");
  let W = 0, H = 0, dpr = 1;
  const mouse = { x: -1e4, y: -1e4, tx: 0, ty: 0 };
  const parts = [];
  const waves = [];
  function resize() {
    dpr = Math.min(2, devicePixelRatio || 1);
    W = root.clientWidth; H = root.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  addEventListener("resize", resize);
  const COUNT = reduced ? 30 : Math.round(Math.min(120, (W * H) / 9000));
  for (let i = 0; i < COUNT; i++) {
    parts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25, r: Math.random() * 1.6 + 0.4, hue: 200 + Math.random() * 40 });
  }
  function burst(el) {
    const r = el.getBoundingClientRect(), o = root.getBoundingClientRect();
    const x = r.left + r.width / 2 - o.left, y = r.top + r.height / 2 - o.top;
    for (let i = 0; i < 8; i++) {
      const a = Math.random() * Math.PI * 2, s = 1 + Math.random() * 2;
      parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 1.2, hue: 205, life: 1 });
    }
  }

  root.addEventListener("pointermove", (e) => {
    const o = root.getBoundingClientRect();
    mouse.x = e.clientX - o.left; mouse.y = e.clientY - o.top;
    mouse.tx = (mouse.x / W - 0.5) * 2; mouse.ty = (mouse.y / H - 0.5) * 2;
  });
  root.addEventListener("pointerleave", () => { mouse.x = mouse.y = -1e4; mouse.tx = mouse.ty = 0; });
  root.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".sp-skip")) return;
    const o = root.getBoundingClientRect();
    waves.push({ x: e.clientX - o.left, y: e.clientY - o.top, t: 0 });
    root.classList.remove("boost"); void root.offsetWidth; root.classList.add("boost");
  });

  // Mouse parallax on the centre piece.
  const stage = $(".sp-stage");
  let tiltX = 0, tiltY = 0;

  let alive = true;
  function frame() {
    if (!alive || !root.isConnected) { alive = false; return; }
    drawProgress();
    tiltX += (mouse.ty * -10 - tiltX) * 0.08;
    tiltY += (mouse.tx * 12 - tiltY) * 0.08;
    stage.style.transform = `rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;

    ctx.clearRect(0, 0, W, H);
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < 120 * 120 && d2 > 1) { const f = (1 - Math.sqrt(d2) / 120) * 0.6; p.vx += (dx / Math.sqrt(d2)) * f; p.vy += (dy / Math.sqrt(d2)) * f; }
      for (const w of waves) {
        const wx = p.x - w.x, wy = p.y - w.y, wd = Math.sqrt(wx * wx + wy * wy) || 1;
        const front = w.t * 9;
        if (Math.abs(wd - front) < 24) { const f = 0.9 * (1 - w.t / 60); p.vx += (wx / wd) * f; p.vy += (wy / wd) * f; }
      }
      p.vx *= 0.96; p.vy *= 0.96;
      p.vx += (Math.random() - 0.5) * 0.02; p.vy += (Math.random() - 0.5) * 0.02;
      p.x += p.vx + 0.05; p.y += p.vy;
      if (p.life != null) { p.life -= 0.02; if (p.life <= 0) { parts.splice(i, 1); continue; } }
      if (p.x < -10) p.x = W + 10; else if (p.x > W + 10) p.x = -10;
      if (p.y < -10) p.y = H + 10; else if (p.y > H + 10) p.y = -10;
    }
    // Faint links between nearby particles, brighter near the cursor.
    ctx.lineWidth = 0.6;
    for (let i = 0; i < parts.length; i++) {
      const a = parts[i];
      for (let j = i + 1; j < parts.length; j++) {
        const b = parts[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
        if (d2 > 95 * 95) continue;
        const near = Math.max(0, 1 - Math.hypot(a.x - mouse.x, a.y - mouse.y) / 220);
        ctx.strokeStyle = `rgba(110,180,255,${((1 - Math.sqrt(d2) / 95) * (0.10 + near * 0.35)).toFixed(3)})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    }
    for (const p of parts) {
      ctx.fillStyle = `hsla(${p.hue},90%,75%,${p.life != null ? p.life : 0.75})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    for (let i = waves.length - 1; i >= 0; i--) {
      const w = waves[i];
      w.t++;
      const r = w.t * 9, a = Math.max(0, 1 - w.t / 60);
      ctx.strokeStyle = `rgba(120,190,255,${(a * 0.55).toFixed(3)})`;
      ctx.lineWidth = 2 * a + 0.5;
      ctx.beginPath(); ctx.arc(w.x, w.y, r, 0, Math.PI * 2); ctx.stroke();
      if (w.t >= 60) waves.splice(i, 1);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  window.splashUI = {
    progress(pct, text) {
      if (pct != null) target = Math.max(target, Math.min(100, pct));
      if (text != null) statusEl.textContent = text;
    },
    devices,
    item,
    onSkip(fn) { onSkip = fn; },
    done() {
      target = 100;
      root.classList.add("done");
      clearInterval(tipTimer); clearTimeout(skipTimer);
    },
    stop() { alive = false; clearInterval(tipTimer); clearTimeout(skipTimer); },
  };
})();
