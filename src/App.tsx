import { useEffect } from "react";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Opening } from "./components/Opening";
import { OpenSource } from "./components/OpenSource";
import { SiteNav } from "./components/SiteNav";
import { areas } from "./content";
import { useArrivalVibration } from "./use-arrival-vibration";
import { useDial } from "./use-dial";

export function App() {
  useArrivalVibration();
  const dial = useDial(areas.items.length);
  const { active, goTo, miniRotorRef } = dial;
  const area = areas.items[active]?.id ?? "interface";

  useEffect(() => {
    document.documentElement.dataset.area = area;
  }, [area]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteNav
        active={active}
        rotorRef={miniRotorRef}
        onNextArea={() => goTo((active + 1) % areas.items.length)}
      />
      <main id="main" tabIndex={-1}>
        <Opening dial={dial} />
        <About />
        <Experience area={area} onArea={goTo} />
        <OpenSource />
        <Contact />
      </main>
    </>
  );
}
