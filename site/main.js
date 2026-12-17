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

  // Nav gets a backdrop once the page scrolls.
  const nav = document.querySelector(".nav");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 20);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // No WebGL: show a note instead of the viewer.
  const c = document.createElement("canvas");
  if (!(c.getContext("webgl2") || c.getContext("webgl"))) document.getElementById("viewer")?.classList.add("failed");
})();
