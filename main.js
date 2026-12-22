// Page behaviour: download choices and scroll reveals. (The 3D viewer is viewer.js.)
(() => {
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const all = (selector, run) => document.querySelectorAll(selector).forEach(run);

  // The installer buttons already link straight to the newest one (a fixed file name in the latest release);
  // this adds the version and size. The portable choice only appears when the release has that file, so
  // there is never a broken link: when GitHub can't be reached or rate-limits, the page stays as written.
  fetch("https://api.github.com/repos/AiwanSpartan/headset-studio/releases/latest")
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((rel) => {
      const assets = rel.assets || [];
      // Older releases put the version in the installer's name.
      const setup = assets.find((a) => a.name === "Headset-Studio-Setup.exe") || assets.find((a) => /setup.*\.exe$/i.test(a.name));
      const portable = assets.find((a) => a.name === "Headset-Studio-Portable.exe");
      const size = (a) => `${Math.round(a.size / 1e6)} MB`;
      const version = rel.tag_name.replace(/^v/, "");
      if (setup) {
        all(".js-download", (a) => { a.href = setup.browser_download_url; });
        all(".js-version", (p) => { p.textContent = `Version ${version} · ${size(setup)} · Windows 10 & 11 (64-bit)`; });
        all(".js-size", (p) => { p.textContent = size(setup); });
      }
      if (portable) {
        all(".js-portable", (a) => { a.href = portable.browser_download_url; });
        all(".js-portable-size", (p) => { p.textContent = size(portable); });
        all(".choice-portable, .portable-only", (el) => { el.hidden = false; });
      }
      const hashes = document.querySelector(".hashes");
      for (const file of [setup, portable]) {
        const sha = file?.digest?.match(/^sha256:([0-9a-f]{64})$/i)?.[1];
        if (!hashes || !sha) continue;
        const name = document.createElement("dt");
        name.textContent = `SHA-256 of ${file.name}, version ${version}`;
        const value = document.createElement("dd");
        value.textContent = sha;
        hashes.append(name, value);
        hashes.hidden = false;
      }
    })
    .catch(() => {});

  // Say so before someone downloads an app their device can't run.
  const platform = (text) => all(".platform-note", (p) => { p.textContent = text; p.hidden = false; });
  const ua = navigator.userAgent;
  const windows = /Windows NT (\d+)/.exec(ua);
  if (/Android|iPhone|iPad|iPod|Mobile/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) {
    platform("You’re on a phone or tablet. The download only runs on a Windows PC, so open this page there.");
  } else if (!windows) {
    platform("This computer doesn’t look like Windows. The download only runs on Windows 10 and 11 (64-bit).");
  } else if (Number(windows[1]) < 10) {
    platform("This looks like an older version of Windows. You need Windows 10 or 11 (64-bit).");
  } else {
    navigator.userAgentData?.getHighEntropyValues(["bitness"])
      .then(({ bitness }) => { if (bitness === "32") platform("This looks like a 32-bit system or browser. The app needs 64-bit Windows."); })
      .catch(() => {});
  }

  // After a download click, show what to do next. The link itself still starts the download.
  const after = document.getElementById("after");
  if (after) {
    addEventListener("click", (e) => {
      const link = e.target.closest?.(".js-download, .js-portable");
      if (!link || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const file = link.matches(".js-portable") ? "Headset-Studio-Portable.exe" : "Headset-Studio-Setup.exe";
      all(".file-name", (el) => { el.textContent = file; });
      after.querySelector(".started").textContent = `Your download of ${file} should start now. Here is what to do next.`;
      setTimeout(() => {
        after.querySelector("h3").focus({ preventScroll: true });
        after.scrollIntoView({ block: "start", behavior: calm() ? "instant" : "smooth" });
      }, 300);
    });
  }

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
        summary.scrollIntoView({ block: "start", behavior: calm() ? "instant" : "smooth" });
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
        ? "Headset Studio shows information such as battery on these devices, but can’t change settings."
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
      const off = filtering && !hits && [...document.querySelectorAll("#not-supported span")].find((node) =>
        words.every((word) => norm(node.closest("li").querySelector("b").textContent + node.textContent + node.dataset.id).includes(word)));
      count.textContent = hits ? `${hits} matching model${hits === 1 ? "" : "s"}` : off ? `${off.closest("li").querySelector("b").textContent} ${off.textContent} isn’t supported yet.` : "No matching models.";
    };
    search();
    q.addEventListener("input", search);

    // The short check beside the download buttons answers from the same cards.
    const check = document.getElementById("check-q");
    if (check) {
      const answers = {
        Verified: "Tested on real hardware.",
        Experimental: "May work. Not yet tested on real hardware.",
        "Read-only": "Shows information such as battery. It can’t change settings.",
        "Not supported": "Not supported yet. The app can’t connect to it.",
      };
      const models = [...devices.querySelectorAll(".device")].flatMap((card) => {
        const maker = card.querySelector("figcaption > span").textContent.split(" · ")[0];
        const status = card.querySelector("em").textContent;
        const ids = card.dataset.ids.split(" ");
        return [...card.querySelectorAll("b > span")].map((node, i) => (
          { name: `${maker} ${node.textContent}`, status, terms: norm(maker + node.textContent + ids[i]) }));
      });
      for (const node of document.querySelectorAll("#not-supported span")) {
        const maker = node.closest("li").querySelector("b").textContent;
        models.push({ name: `${maker} ${node.textContent}`, status: "Not supported", terms: norm(maker + node.textContent + node.dataset.id) });
      }
      const result = check.parentElement.querySelector(".check-result");
      check.addEventListener("input", () => {
        const words = check.value.trim().split(/\s+/).map(norm).filter(Boolean);
        result.replaceChildren();
        if (words.join("").length < 2) return;
        const hits = models.filter((m) => words.every((word) => m.terms.includes(word)));
        const line = (name, text) => {
          const p = document.createElement("p");
          const b = document.createElement("b");
          b.textContent = name;
          p.append(b, " " + text);
          result.append(p);
        };
        for (const { name, status } of hits.slice(0, 4)) line(`${name}:`, answers[status] || status);
        if (hits.length > 4) line(`${hits.length - 4} more match.`, "Type more of the name.");
        if (!hits.length) line("Not in the list.", "It may not work. Check the spelling first.");
      });
      check.parentElement.hidden = false;
    }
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
