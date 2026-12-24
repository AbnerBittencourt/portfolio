import { prefersReducedMotion } from "./motion";

export const LINE_PATH_SELECTOR = ".section-line path";

const REST_SCALE = 0.01;
const DURATION_MS = 760;
const DECAY = [1, -0.8, 0.62, -0.46, 0.32, -0.2, 0.1, -0.04];
const SCROLL_QUIET_MS = 120;

export function pluckKeyframes(amplitude: number): Keyframe[] {
  const scales = [REST_SCALE, ...DECAY.map((step) => step * amplitude), REST_SCALE];
  return scales.map((scale) => ({ transform: `scaleY(${scale})`, easing: "ease-in-out" }));
}

export function pluckLine(path: SVGPathElement, amplitude: number, restart: boolean) {
  if (prefersReducedMotion()) return;
  const running = path.getAnimations();
  if (running.length > 0) {
    if (!restart) return;
    running.forEach((animation) => animation.cancel());
  }
  path.animate(pluckKeyframes(amplitude), { duration: DURATION_MS });
}

export function afterScrollSettles(done: () => void) {
  let timer = window.setTimeout(finish, SCROLL_QUIET_MS);

  function onScroll() {
    window.clearTimeout(timer);
    timer = window.setTimeout(finish, SCROLL_QUIET_MS);
  }

  function finish() {
    window.removeEventListener("scroll", onScroll);
    done();
  }

  window.addEventListener("scroll", onScroll, { passive: true });
}
