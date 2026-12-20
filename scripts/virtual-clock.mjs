// A simulated clock for the protocol tests. Timers fire in exactly the order they would in real time, but nobody waits:
// when nothing is left to do, the clock jumps to the next timer. The results no longer depend on how busy the computer
// is, and minutes of simulated Bluetooth traffic take seconds. Import this before anything that uses timers.
// Set REAL_CLOCK=1 to run against the real clock instead.
if (!process.env.REAL_CLOCK) {
  let now = Date.now(), seq = 0, running = false;
  const start = now, queue = new Map(); // id -> { at, seq, fn, args, every }
  const tick = () => {
    let next = null;
    for (const t of queue.values()) if (!next || t.at < next.at || (t.at === next.at && t.seq < next.seq)) next = t;
    if (!next) { running = false; return; }
    now = Math.max(now, next.at);
    if (next.every) { next.at = now + next.every; next.seq = ++seq; } else queue.delete(next.id);
    setImmediate(tick); // runs after every promise this timer settles; queued first so a throwing callback can't stop the clock
    next.fn(...next.args);
  };
  const add = (fn, ms, args, every) => {
    const delay = Math.max(1, Number(ms) || 0), id = ++seq;
    const t = { id, seq: id, at: now + delay, fn, args, every: every ? delay : 0, ref() { return t; }, unref() { return t; }, hasRef: () => true, [Symbol.toPrimitive]: () => id };
    queue.set(id, t);
    if (!running) { running = true; setImmediate(tick); }
    return t;
  };
  const clear = (t) => { if (t != null) queue.delete(typeof t === "object" ? t.id : +t); };
  globalThis.setTimeout = (fn, ms, ...args) => add(fn, ms, args, false);
  globalThis.setInterval = (fn, ms, ...args) => add(fn, ms, args, true);
  globalThis.clearTimeout = globalThis.clearInterval = clear;
  Date.now = () => now;
  performance.now = () => now - start;
}
