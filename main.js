// Page behaviour: latest download link, scroll reveals, hero tilt. (The 3D viewer is viewer.js.)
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

  // Hero screenshot leans toward the pointer.
  const tilt = document.querySelector(".tilt");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (tilt && !reduce) {
    addEventListener("pointermove", (e) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      tilt.style.transform = `perspective(1400px) rotateY(${-8 + x * 6}deg) rotateX(${4 - y * 5}deg)`;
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
