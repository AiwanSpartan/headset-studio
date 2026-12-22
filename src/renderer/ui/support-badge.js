// The Verified / Experimental / Read-only / Not supported label, the same everywhere in the app.
import { h } from "./dom.js";

/** `s` comes from supportOf() or supportOfDevice(). */
export function supportBadge(s) {
  return h("span.home-badge.sup-" + s.level, { title: s.hint }, s.label);
}
