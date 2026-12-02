import type Lenis from "lenis";

// The active Lenis instance (landing page only), so other components can scroll through it.
let instance: Lenis | null = null;

export function setLenis(l: Lenis | null) {
  instance = l;
}

export function getLenis() {
  return instance;
}

/** Scroll to an absolute Y position, via Lenis when it is running. */
export function scrollToY(y: number, smooth = true) {
  if (instance) instance.scrollTo(y, { immediate: !smooth });
  else window.scrollTo({ top: y, behavior: smooth ? "smooth" : "auto" });
}
