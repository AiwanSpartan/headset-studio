// Loading screen: runs before the app bundle so it is up from the very first frame. Its motion is CSS, which
// keeps going while the main thread is busy. main.js reports real progress through window.splashUI.
(function () {
  const root = document.getElementById("splash");
  if (!root) return;
  const ring = root.querySelector(".sp-ring");
  const arc = root.querySelector(".sp-ring-fg");
  const status = root.querySelector(".sp-status");
  const skip = root.querySelector(".sp-skip");
  const RING = 2 * Math.PI * 70;
  let at = 0, slow = false;
  arc.style.strokeDasharray = RING;
  arc.style.strokeDashoffset = RING;

  const say = (text) => { if (text && status.textContent !== text) status.textContent = text; }; // announce changes only
  function progress(fraction, text) {
    at = Math.max(at, Math.min(1, fraction)); // never goes back
    arc.style.strokeDashoffset = RING * (1 - at);
    ring.setAttribute("aria-valuenow", Math.round(at * 100));
    if (!slow) say(text);
  }

  // A slow PC still gets something useful: say so, then offer to open the app and finish loading inside it.
  let onSkip = null;
  const slowTimer = setTimeout(() => { slow = true; say("Still working. This can take longer on some PCs."); }, 7000);
  const skipTimer = setTimeout(() => skip.classList.add("show"), 10000);
  const clear = () => { clearTimeout(slowTimer); clearTimeout(skipTimer); };
  skip.addEventListener("click", () => onSkip && onSkip());

  window.splashUI = {
    progress,
    onSkip(fn) { onSkip = fn; },
    done() {
      clear();
      slow = false;
      progress(1, "Ready");
      skip.classList.remove("show");
      root.classList.add("done");
    },
    stop: clear,
  };
})();
