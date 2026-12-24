import { useEffect } from "react";
import { afterScrollSettles, LINE_PATH_SELECTOR, pluckLine } from "./section-line";

const ARRIVAL_AMPLITUDE = 11;

export function useArrivalVibration() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const section = document.getElementById(decodeURIComponent(link.hash.slice(1)));
      const path = section?.querySelector<SVGPathElement>(`:scope > .section-head ${LINE_PATH_SELECTOR}`);
      if (!path) return;
      afterScrollSettles(() => pluckLine(path, ARRIVAL_AMPLITUDE, true));
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}
