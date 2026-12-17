// Page behaviour: latest download link and scroll reveals. (The 3D viewer is viewer.js.)
(() => {
  // The buttons already link straight to the newest installer (a fixed file name in the latest release);
  // this only adds the version number and size, and copes with older releases' versioned file names.
  fetch("https://api.github.com/repos/AiwanSpartan/headset-studio/releases/latest")
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((rel) => {
      const exe = (rel.assets || []).find((a) => /\.exe$/i.test(a.name));
      if (!exe) return;
      const mb = Math.round(exe.size / 1e6);
      document.querySelectorAll(".js-download").forEach((a) => { a.href = exe.browser_download_url; });
      document.querySelectorAll(".js-version").forEach((p) => { p.textContent = `Version ${rel.tag_name.replace(/^v/, "")} · ${mb} MB · Windows 10 & 11 (64-bit)`; });
    })
    .catch(() => {}); // the links already go to the releases page

  // Fade sections in as they scroll into view.
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Devices: one brand at a time behind a row of brand pills, instead of one long wall of cards.
  // Without this script every card simply shows.
  const grid = document.querySelector(".devices:not(.device-results)");
  const bar = document.querySelector(".device-brands");
  if (grid && bar) {
    const cards = [...grid.querySelectorAll(".device:not(.device-more)")];
    const brands = [];
    for (const c of cards) {
      const b = (c.querySelector("figcaption span")?.textContent || "").split("·")[0].trim();
      c.dataset.brand = b;
      if (b && !brands.includes(b)) brands.push(b);
    }
    const show = (brand, focus) => {
      for (const c of cards) {
        const on = c.dataset.brand === brand;
        c.hidden = !on;
        if (on) { c.classList.add("in"); c.style.animation = "none"; void c.offsetWidth; c.style.animation = ""; }
      }
      for (const btn of bar.children) {
        const on = btn.dataset.brand === brand;
        btn.classList.toggle("on", on);
        btn.setAttribute("aria-selected", on);
        btn.tabIndex = on ? 0 : -1;
        if (on && focus) btn.focus();
      }
    };
    for (const b of brands) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.dataset.brand = b;
      const n = cards.filter((c) => c.dataset.brand === b).length;
      btn.innerHTML = `<span></span><small>${n}</small>`;
      btn.firstChild.textContent = b;
      btn.addEventListener("click", () => show(b));
      bar.appendChild(btn);
    }
    bar.addEventListener("keydown", (e) => {
      const i = brands.indexOf(bar.querySelector(".on")?.dataset.brand);
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      show(brands[(i + d + brands.length) % brands.length], true);
    });
    bar.hidden = brands.length < 2;
    grid.classList.add("by-brand");
    show(brands[0]);
  }

  // Device search: looks through the whole catalogue (catalogue.json, written by scripts/build-site.mjs),
  // so a model that shares a 3D model with a sibling (Tune 770NC, Galaxy Buds2 Pro...) is still found.
  const q = document.getElementById("device-q");
  const results = document.querySelector(".device-results");
  const count = document.querySelector(".device-count");
  if (q && results && grid) {
    let catalogue = null;
    const load = () => catalogue || (catalogue = fetch("catalogue.json").then((r) => r.json()).catch(() => []));
    const norm = (t) => t.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "");
    const KIND_WORDS = { headphones: "headphones headset overear onear cans", earbuds: "earbuds buds inear earphones tws" };
    const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
    const card = (m) => {
      const f = el("figure", "device in");
      const p = el("div", "plinth");
      const img = el("img"); img.src = `img/model-${m.s}.webp`; img.alt = ""; img.loading = "lazy";
      p.appendChild(img);
      const cap = el("figcaption");
      cap.append(el("b", null, m.n), el("span", null, `${m.b} · ${m.k === "earbuds" ? "Earbuds" : "Headphones"}`));
      const badge = el("em", m.v ? "ok" : m.d ? "demo" : null, m.v ? "Verified" : m.d ? "Demo only" : "Experimental");
      cap.appendChild(badge);
      f.append(p, cap);
      return f;
    };
    const more = grid.querySelector(".device-more");
    let token = 0;
    const search = async () => {
      const raw = q.value.trim();
      const my = ++token;
      if (!raw) {
        results.hidden = true; count.hidden = true;
        grid.hidden = false; if (bar) bar.hidden = bar.children.length < 2;
        return;
      }
      const list = await load();
      if (my !== token) return;
      const words = raw.split(/\s+/).map(norm).filter(Boolean);
      const hits = list.filter((m) => {
        const hay = norm(`${m.b} ${m.n} ${m.id}`) + " " + KIND_WORDS[m.k];
        return words.every((w) => hay.includes(w));
      });
      // Best first: names that start with what was typed, then verified, then alphabetical.
      const first = norm(raw);
      hits.sort((a, b) => (norm(b.n).startsWith(first) - norm(a.n).startsWith(first)) || (b.v - a.v) || a.n.localeCompare(b.n));
      grid.hidden = true; if (bar) bar.hidden = true;
      results.replaceChildren(...hits.slice(0, 24).map(card));
      if (more) {
        const m = more.cloneNode(true);
        m.classList.add("in");
        if (!hits.length) m.querySelector("b").textContent = `No match for "${raw}"`;
        results.appendChild(m);
      }
      results.hidden = false;
      count.hidden = false;
      count.textContent = hits.length ? `${hits.length} supported model${hits.length === 1 ? "" : "s"}${hits.length > 24 ? " (showing 24)" : ""}` : "Not supported yet. Ask for it below: many models share a protocol and are quick to add.";
    };
    q.addEventListener("input", search);
    q.addEventListener("focus", load, { once: true });
    q.addEventListener("keydown", (e) => { if (e.key === "Escape") { q.value = ""; search(); } });
    addEventListener("keydown", (e) => {
      if (e.key === "/" && !/^(input|textarea|select)$/i.test(document.activeElement?.tagName || "") && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        q.focus({ preventScroll: true });
        document.getElementById("devices")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  // Nav gets a backdrop once the page scrolls.
  const nav = document.querySelector(".nav");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 20);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // No WebGL: show a note instead of the viewer.
  const c = document.createElement("canvas");
  if (!(c.getContext("webgl2") || c.getContext("webgl"))) document.getElementById("viewer")?.classList.add("failed");
})();
