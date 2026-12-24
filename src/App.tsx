import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Opening } from "./components/Opening";
import { OpenSource } from "./components/OpenSource";
import { SiteNav } from "./components/SiteNav";
import { useArrivalVibration } from "./use-arrival-vibration";

export function App() {
  useArrivalVibration();
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteNav />
      <main id="main" tabIndex={-1}>
        <Opening />
        <About />
        <Experience />
        <OpenSource />
        <Contact />
      </main>
    </>
  );
}
