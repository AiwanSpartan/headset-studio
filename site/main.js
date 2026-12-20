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
  const grid = document.querySelector(".devices");
  const bar = document.querySelector(".device-brands");
  if (grid && bar) {
    const cards = [...grid.querySelectorAll(".device:not(.device-more)")];
    // Let long comparisons span the whole row. The original disclosures
    // inside each card also work without this enhancement.
    const panel = document.createElement("div");
    panel.id = "device-comparison";
    let active;
    const close = () => {
      if (!active) return;
      active.open = false;
      active.querySelector("summary").removeAttribute("aria-controls");
      active = null;
      panel.remove();
    };
    grid.addEventListener("toggle", ({ target }) => {
      if (!target.matches(".comparison")) return;
      if (!target.open) {
        if (target === active) close();
        return;
      }
      close();
      active = target;
      const card = target.closest(".device");
      const summary = target.querySelector("summary");
      summary.setAttribute("aria-controls", panel.id);
      panel.replaceChildren(target.querySelector(".comparison-body").cloneNode(true));
      panel.style.order = card.style.order;
      card.after(panel);
      const dismiss = document.createElement("button");
      dismiss.type = "button";
      dismiss.textContent = "Close";
      dismiss.onclick = () => { close(); summary.focus(); };
      panel.querySelector("header").prepend(dismiss);
      if (panel.getBoundingClientRect().top > innerHeight * 0.55) {
        summary.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      }
    }, true);
    const brands = [];
    for (const c of cards) {
      const b = c.dataset.brand || "";
      if (b && !brands.includes(b)) brands.push(b);
    }
    const show = (brand, focus) => {
      close();
      for (const card of cards) {
        card.hidden = card.dataset.brand !== brand;
        card.style.order = "";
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

    // Filter the same cards used by the brand tabs, including models that
    // share artwork. No fetch, duplicate IDs or second rendering path.
    const q = document.getElementById("device-q");
    const count = document.querySelector(".device-count");
    const more = grid.querySelector(".device-more");
    const title = more.querySelector("b");
    const original = title.textContent;
    const norm = (t) => t.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "");
    const kinds = { headphones: "headphones headset overear onear cans", earbuds: "earbuds buds inear earphones tws" };
    const index = cards.map((card) => {
      const name = card.querySelector("b").textContent;
      const brand = card.querySelector("figcaption > span").textContent;
      const hay = norm(brand.split(" · ")[0] + name + card.dataset.id) + " " + kinds[card.dataset.kind];
      return { card, name, hay, verified: !!card.querySelector("em.ok") };
    });
    const search = () => {
      close();
      const raw = q.value.trim();
      bar.hidden = !!raw || brands.length < 2;
      count.hidden = !raw;
      title.textContent = original;
      if (!raw) {
        show(bar.querySelector(".on").dataset.brand);
        return;
      }
      const words = raw.split(/\s+/).map(norm).filter(Boolean);
      const hits = index.filter(({ card, hay }) => {
        card.hidden = !words.every((w) => hay.includes(w));
        return !card.hidden;
      });
      const first = norm(raw);
      hits.sort((a, b) => (norm(b.name).startsWith(first) - norm(a.name).startsWith(first)) ||
        (b.verified - a.verified) || a.name.localeCompare(b.name));
      hits.forEach(({ card }, i) => { card.style.order = i - hits.length; });
      if (!hits.length) title.textContent = `No match for "${raw}"`;
      count.textContent = hits.length ? `${hits.length} model${hits.length === 1 ? "" : "s"}` : "Can’t find your model? Request it below.";
    };
    q.addEventListener("input", search);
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

  // Avoid downloading Three.js or opening a WebGL context for catalogue-only visits.
  const viewer = document.getElementById("viewer");
  if (viewer) {
    let timer;
    const load = () => {
      near.disconnect();
      const fail = () => viewer.classList.add("failed");
      if (!window.WebGL2RenderingContext) return fail();
      const script = document.createElement("script");
      script.src = "viewer.js";
      script.onerror = fail;
      document.head.appendChild(script);
      // Fetch the first scene's detail file while Three.js loads and starts.
      if (!navigator.connection?.saveData) {
        const detail = document.createElement("link");
        Object.assign(detail, { rel: "preload", as: "fetch", crossOrigin: "anonymous", href: "models/xm5.glb" });
        document.head.appendChild(detail);
      }
    };
    const near = new IntersectionObserver(([entry]) => {
      clearTimeout(timer);
      // Scrolling straight to a lower section passes the viewer briefly.
      if (entry.isIntersecting) timer = setTimeout(load, location.hash && location.hash !== "#try" ? 350 : 0);
    }, { rootMargin: "400px" });
    near.observe(viewer);
  }
})();
