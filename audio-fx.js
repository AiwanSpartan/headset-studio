// Audio-themed motion for the page: sound waves in the hero that swell around the pointer, spectrum bars,
// click ripples, a cursor glow, spotlight cards and magnetic buttons. Plus opt-in sound: soft notes on
// hover, and in the live viewer a noise you can hear the noise-cancelling modes change.
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;
  const mouse = { x: innerWidth / 2, y: innerHeight / 2, sx: innerWidth / 2, sy: innerHeight / 2, speed: 0, inside: false };
  addEventListener("pointermove", (e) => {
    mouse.speed = Math.min(1, mouse.speed + Math.hypot(e.clientX - mouse.x, e.clientY - mouse.y) / 400);
    mouse.x = e.clientX; mouse.y = e.clientY; mouse.inside = true;
  }, { passive: true });
  document.addEventListener("pointerleave", () => (mouse.inside = false));

  /* ---------------------------------------------------------------- sound (off until asked for) */
  const snd = { on: false, ctx: null, master: null, analyser: null, bins: null, noise: null };
  function audio() {
    if (snd.ctx) return snd.ctx;
    const ctx = (snd.ctx = new (window.AudioContext || window.webkitAudioContext)());
    snd.master = ctx.createGain();
    snd.master.gain.value = 0.7;
    snd.analyser = ctx.createAnalyser();
    snd.analyser.fftSize = 256;
    snd.analyser.smoothingTimeConstant = 0.8;
    snd.bins = new Uint8Array(snd.analyser.frequencyBinCount);
    snd.master.connect(snd.analyser).connect(ctx.destination);
    return ctx;
  }
  // A soft two-partial bell; notes come from a pentatonic scale so any run of hovers sounds musical.
  const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];
  const noteHz = (i) => 261.63 * Math.pow(2, SCALE[((i % SCALE.length) + SCALE.length) % SCALE.length] / 12);
  let lastNote = 0;
  function bell(freq, vol = 0.07, dur = 0.9) {
    if (!snd.on) return;
    const now = performance.now();
    if (now - lastNote < 70) return;
    lastNote = now;
    const ctx = audio(), t = ctx.currentTime;
    for (const [mult, v, type] of [[1, vol, "sine"], [2.01, vol * 0.25, "sine"], [3, vol * 0.08, "triangle"]]) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type;
      o.frequency.value = freq * mult;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(v, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur / mult);
      o.connect(g).connect(snd.master);
      o.start(t);
      o.stop(t + dur + 0.05);
    }
  }

  // The viewer's noise demo: a busy-room noise bed, shaped by the mode buttons.
  const NOISE = {
    off: { gain: 0.14, lp: 5200, hs: 0 },
    ambient: { gain: 0.09, lp: 7500, hs: 6 }, // the room comes through, voices a little clearer
    anc: { gain: 0.012, lp: 700, hs: -12 }, // just a faint low hum left
  };
  let noiseMode = "anc", viewerVisible = false;
  function noiseBed() {
    if (snd.noise) return snd.noise;
    const ctx = audio(), len = ctx.sampleRate * 3, buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0, brown = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.99765 * b0 + w * 0.099; b1 = 0.963 * b1 + w * 0.2965; b2 = 0.57 * b2 + w * 1.0526; // pink
        brown = (brown + 0.02 * w) / 1.02;
        // A room: pink noise, a low rumble, and a slow swell like a crowd talking.
        const swell = 0.75 + 0.25 * Math.sin((i / ctx.sampleRate) * 2.1 + ch) * Math.sin((i / ctx.sampleRate) * 0.7);
        d[i] = ((b0 + b1 + b2 + w * 0.1848) * 0.08 + brown * 2.2) * swell;
      }
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    const hs = ctx.createBiquadFilter();
    hs.type = "highshelf";
    hs.frequency.value = 2500;
    const g = ctx.createGain();
    g.gain.value = 0;
    src.connect(lp).connect(hs).connect(g).connect(snd.master);
    src.start();
    return (snd.noise = { lp, hs, g });
  }
  function updateNoise() {
    if (!snd.ctx && !snd.on) return;
    const n = noiseBed(), p = NOISE[noiseMode], t = snd.ctx.currentTime;
    const target = snd.on && viewerVisible ? p.gain : 0;
    n.g.gain.setTargetAtTime(target, t, 0.25);
    n.lp.frequency.setTargetAtTime(p.lp, t, 0.2);
    n.hs.gain.setTargetAtTime(p.hs, t, 0.2);
  }

  const soundBtn = document.querySelector(".sound-toggle");
  function setSound(on) {
    snd.on = on;
    if (on) audio().resume();
    soundBtn?.classList.toggle("on", on);
    soundBtn?.setAttribute("aria-pressed", String(on));
    if (soundBtn) soundBtn.title = on ? "Sound on: hover the page, and try the noise modes in the live viewer" : "Turn on sound";
    document.documentElement.classList.toggle("sound-on", on);
    try { localStorage.setItem("hs-sound", on ? "1" : "0"); } catch {}
    updateNoise();
    if (on) bell(noteHz(4), 0.08);
  }
  soundBtn?.addEventListener("click", () => setSound(!snd.on));
  // Browsers only allow sound after a click, so a saved "on" waits for the first one.
  try {
    if (localStorage.getItem("hs-sound") === "1") addEventListener("pointerdown", () => setSound(true), { once: true });
  } catch {}

  document.querySelectorAll("#viewer [data-noise]").forEach((b) => b.addEventListener("click", () => {
    noiseMode = b.dataset.noise;
    updateNoise();
    bell(noteHz({ anc: 0, ambient: 2, off: 4 }[noiseMode]), 0.05, 0.5);
  }));
  const viewer = document.getElementById("viewer");
  if (viewer) new IntersectionObserver(([e]) => { viewerVisible = e.isIntersecting; updateNoise(); }, { threshold: 0.35 }).observe(viewer);

  // Hover notes: each card, tile and button plays its own step of the scale.
  document.querySelectorAll(".card, .device, .cat, .btn, .nav-links a, .faq summary").forEach((el, i) => {
    el.addEventListener("pointerenter", () => bell(noteHz(i), 0.045, 0.7));
  });

  /* ---------------------------------------------------------------- click ripples */
  if (!reduce) {
    addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || e.target.closest(".viewer-canvas")) return;
      const r = document.createElement("span");
      r.className = "ripple";
      r.style.left = e.clientX + "px";
      r.style.top = e.clientY + "px";
      r.innerHTML = "<i></i><i></i><i></i>";
      document.body.appendChild(r);
      setTimeout(() => r.remove(), 1400);
      pulse = 1;
      bell(noteHz(Math.round((e.clientX / innerWidth) * 9)), 0.06, 1.1);
    });
  }

  /* ---------------------------------------------------------------- spotlight cards, magnetic buttons */
  document.querySelectorAll(".card, .device, .cat, .frame").forEach((el) => {
    el.classList.add("spot");
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
  if (!reduce && finePointer) {
    document.querySelectorAll(".btn-primary").forEach((b) => {
      // The equalizer takes the icon's place on hover, so the button keeps its size.
      b.insertAdjacentHTML("afterbegin", '<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>');
      if (!b.querySelector("svg")) b.classList.add("no-icon");
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3 - 2}px)`;
      });
      b.addEventListener("pointerleave", () => (b.style.transform = ""));
    });
  }

  /* ---------------------------------------------------------------- cursor glow */
  const glow = document.createElement("div");
  glow.className = "cursor-glow";
  if (finePointer && !reduce) document.body.appendChild(glow);

  /* ---------------------------------------------------------------- spectrum bars */
  const spectra = [...document.querySelectorAll(".spectrum")].map((el) => {
    const n = Number(el.dataset.bars) || 56;
    el.innerHTML = "<i></i>".repeat(n);
    return { el, bars: [...el.children], vis: false, level: new Float32Array(n) };
  });

  /* ---------------------------------------------------------------- layered stacks: depth parallax */
  const stacks = [...document.querySelectorAll(".stack")].map((el, i) => ({ el, i, vis: false, x: 0, y: 0 }));
  function moveStack(st, dt) {
    const r = st.el.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    // Toward the pointer when it's anywhere near; otherwise a slow drift so the layers never sit still.
    const near = mouse.inside ? Math.max(0, 1 - Math.hypot(mouse.sx - cx, mouse.sy - cy) / (r.width * 1.1)) : 0;
    const tx = near * Math.max(-1, Math.min(1, (mouse.sx - cx) / (r.width / 2))) + (1 - near) * 0.35 * Math.sin(t * 0.5 + st.i);
    const ty = near * Math.max(-1, Math.min(1, (mouse.sy - cy) / (r.height / 2))) + (1 - near) * 0.35 * Math.cos(t * 0.4 + st.i * 1.7);
    st.x += (tx - st.x) * Math.min(1, dt * 4);
    st.y += (ty - st.y) * Math.min(1, dt * 4);
    st.el.style.setProperty("--mx", st.x.toFixed(3));
    st.el.style.setProperty("--my", st.y.toFixed(3));
  }

  /* ---------------------------------------------------------------- hero sound waves */
  const hero = document.querySelector(".hero");
  const cv = document.createElement("canvas");
  cv.className = "hero-waves";
  cv.setAttribute("aria-hidden", "true");
  hero?.prepend(cv);
  const g = cv.getContext("2d");
  let W = 0, H = 0, heroVis = true;
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = hero.clientWidth; H = hero.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  if (hero) { new ResizeObserver(size).observe(hero); size(); }

  const watch = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.target === hero) heroVis = e.isIntersecting;
    const s = spectra.find((x) => x.el === e.target);
    if (s) s.vis = e.isIntersecting;
    const st = stacks.find((x) => x.el === e.target);
    if (st) st.vis = e.isIntersecting;
  }));
  if (hero) watch.observe(hero);
  spectra.forEach((s) => watch.observe(s.el));
  stacks.forEach((s) => watch.observe(s.el));

  let pulse = 0, last = performance.now(), t = 0;
  const LINES = 6;
  function drawWaves(dt) {
    const r = hero.getBoundingClientRect();
    const mx = mouse.sx - r.left, my = mouse.sy - r.top;
    const near = mouse.inside && my > -100 && my < H + 100 ? 1 : 0;
    g.clearRect(0, 0, W, H);
    const cy = H * 0.62, amp = Math.min(70, H * 0.07);
    const sigma = W * 0.13;
    const level = snd.on && snd.analyser ? avgLevel() : 0;
    for (let l = 0; l < LINES; l++) {
      g.beginPath();
      const ph = t * (0.9 + l * 0.17) + l * 1.3;
      const freq = 2.2 + l * 0.55 + (near ? (my / H) * 1.4 : 0);
      for (let x = 0; x <= W; x += 5) {
        const nx = x / W;
        const taper = Math.sin(Math.PI * nx);
        const boost = near * 1.9 * Math.exp(-((x - mx) ** 2) / (2 * sigma * sigma));
        const env = taper * (0.28 + boost + pulse * 1.4 + mouse.speed * 0.6 + level * 2.5);
        const y = cy + (Math.sin(nx * freq * Math.PI * 2 + ph) + 0.35 * Math.sin(nx * 17 + ph * 2.3)) * amp * env * (1 - l * 0.11);
        x ? g.lineTo(x, y) : g.moveTo(x, y);
      }
      const a = 0.42 - l * 0.055;
      const grad = g.createLinearGradient(0, 0, W, 0);
      grad.addColorStop(0, "rgba(90,169,255,0)");
      grad.addColorStop(Math.max(0.05, Math.min(0.95, near ? mx / W : 0.5)), `rgba(154,216,255,${a})`);
      grad.addColorStop(1, "rgba(90,169,255,0)");
      g.strokeStyle = grad;
      g.lineWidth = l === 0 ? 1.8 : 1;
      g.stroke();
    }
  }
  function avgLevel() {
    snd.analyser.getByteFrequencyData(snd.bins);
    let s = 0;
    for (let i = 0; i < 40; i++) s += snd.bins[i];
    return s / (40 * 255);
  }
  function drawSpectrum(s, dt) {
    const r = s.el.getBoundingClientRect();
    const n = s.bars.length;
    const live = snd.on && snd.analyser;
    if (live) snd.analyser.getByteFrequencyData(snd.bins);
    const dy = Math.abs(mouse.sy - (r.top + r.height / 2));
    const near = mouse.inside ? Math.max(0, 1 - dy / 320) : 0;
    for (let i = 0; i < n; i++) {
      const bx = r.left + (i + 0.5) * (r.width / n);
      const idle = 0.12 + 0.22 * (0.5 + 0.5 * Math.sin(t * 2.1 + i * 0.55)) * (0.5 + 0.5 * Math.sin(t * 1.3 - i * 0.21));
      const cursor = near * Math.exp(-((bx - mouse.sx) ** 2) / (2 * 70 * 70)) * (0.75 + mouse.speed * 0.6);
      const audioLvl = live ? snd.bins[Math.floor((i / n) * 64)] / 255 : 0;
      const target = Math.min(1, idle + cursor + pulse * 0.5 + audioLvl * 0.9);
      s.level[i] += (target - s.level[i]) * Math.min(1, dt * (target > s.level[i] ? 18 : 5));
      s.bars[i].style.transform = `scaleY(${s.level[i].toFixed(3)})`;
    }
  }
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    t += dt;
    mouse.sx += (mouse.x - mouse.sx) * Math.min(1, dt * 9);
    mouse.sy += (mouse.y - mouse.sy) * Math.min(1, dt * 9);
    mouse.speed *= Math.pow(0.12, dt);
    pulse *= Math.pow(0.08, dt);
    if (glow.isConnected) glow.style.transform = `translate(${mouse.sx}px, ${mouse.sy}px)`;
    if (hero && heroVis) drawWaves(dt);
    for (const s of spectra) if (s.vis) drawSpectrum(s, dt);
    for (const st of stacks) if (st.vis) moveStack(st, dt);
  }
  if (reduce) {
    if (hero) drawWaves(0);
    spectra.forEach((s) => s.bars.forEach((b, i) => (b.style.transform = `scaleY(${0.2 + 0.25 * Math.abs(Math.sin(i * 0.5))})`)));
  } else requestAnimationFrame(frame);
})();
