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

  // Keep the two support sections available together for searches and without JS.
  const devices = document.getElementById("devices");
  if (devices) {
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
    devices.addEventListener("toggle", ({ target }) => {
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
    const q = document.getElementById("device-q");
    const count = devices.querySelector(".device-count");
    const support = devices.querySelector(".support-switch");
    const note = devices.querySelector(".support-note");
    const norm = (t) => t.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "");
    const kinds = { headphones: "headphones headset overear onear cans", earbuds: "earbuds buds inear earphones tws" };
    const sections = [...devices.querySelectorAll(".device-group")].map((section) => {
      const heading = section.querySelector("h3");
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-controls", section.id);
      button.append(...[...heading.childNodes].map((node) => node.cloneNode(true)));
      support.appendChild(button);
      const grid = section.querySelector(".devices");
      grid.classList.add("by-brand");
      const bar = section.querySelector(".device-brands");
      const brands = new Map();
      const index = [...grid.querySelectorAll(".device")].map((card) => {
        const { brand, ids, kind } = card.dataset;
        const names = [...card.querySelectorAll("b > span")].map((node) => node.textContent);
        const maker = card.querySelector("figcaption > span").textContent.split(" · ")[0];
        const terms = ids.split(" ").map((id, i) => norm(maker + names[i] + id) + " " + kinds[kind]);
        brands.set(brand, (brands.get(brand) || 0) + terms.length);
        return { card, terms, brand };
      });
      const group = { section, heading, button, bar, index, brand: brands.keys().next().value };
      for (const [brand, size] of brands) {
        const tab = document.createElement("button");
        tab.type = "button";
        tab.setAttribute("role", "tab");
        tab.dataset.brand = brand;
        tab.innerHTML = "<span></span><small></small>";
        tab.firstChild.textContent = brand;
        tab.lastChild.textContent = size;
        tab.addEventListener("click", () => { group.brand = brand; search(); });
        bar.appendChild(tab);
      }
      bar.addEventListener("keydown", (e) => {
        const i = [...bar.children].indexOf(e.target);
        const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d || i < 0) return;
        e.preventDefault();
        const tab = bar.children[(i + d + brands.size) % brands.size];
        tab.click();
        tab.focus();
      });
      button.addEventListener("click", () => {
        if (brands.has(current.brand)) group.brand = current.brand;
        current = group;
        search();
      });
      return group;
    });
    let current = sections[0];
    const search = () => {
      close();
      const words = q.value.trim().split(/\s+/).map(norm).filter(Boolean);
      const filtering = words.length > 0;
      support.hidden = note.hidden = filtering;
      count.hidden = !filtering;
      note.textContent = current.section.id === "limited"
        ? "Read-only and demo models. Headset Studio can’t change settings on these devices."
        : "Highest compatibility first. Models with identical comparisons share a card.";
      let hits = 0;
      for (const group of sections) {
        const { section, heading, button, bar, index, brand } = group;
        const selected = group === current;
        button.setAttribute("aria-pressed", String(selected));
        heading.hidden = !filtering;
        bar.hidden = filtering || bar.children.length < 2;
        for (const tab of bar.children) {
          const on = tab.dataset.brand === brand;
          tab.classList.toggle("on", on);
          tab.setAttribute("aria-selected", on);
          tab.tabIndex = on ? 0 : -1;
        }
        let matches = 0;
        for (const entry of index) {
          const { card, terms } = entry;
          const n = filtering ? terms.filter((term) => words.every((word) => term.includes(word))).length : 0;
          matches += n;
          card.hidden = filtering ? !n : entry.brand !== brand;
          card.style.order = filtering ? card.dataset.rank : "";
        }
        section.hidden = filtering ? !matches : !selected;
        heading.querySelector("small").textContent = filtering ? matches : button.querySelector("small").textContent;
        hits += matches;
      }
      count.textContent = hits ? `${hits} matching model${hits === 1 ? "" : "s"}` : "No matching models.";
    };
    search();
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
  const viewerUrl = document.currentScript.dataset.viewer;
  if (viewer) {
    let timer;
    const load = () => {
      near.disconnect();
      const fail = () => viewer.classList.add("failed");
      if (!window.WebGL2RenderingContext) return fail();
      const script = document.createElement("script");
      script.src = viewerUrl;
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
