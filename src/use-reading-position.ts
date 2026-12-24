import { useEffect, useState } from "react";

export function useReadingPosition() {
  const [section, setSection] = useState("");
  const [pastDial, setPastDial] = useState(false);

  useEffect(() => {
    const sections = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const { id } = entry.target;
          if (entry.isIntersecting) setSection(id);
          else setSection((current) => (current === id ? "" : current));
        }
      },
      { rootMargin: "-35% 0px -64% 0px" },
    );
    const dial = new IntersectionObserver(([entry]) => {
      if (entry) setPastDial(!entry.isIntersecting && entry.boundingClientRect.bottom < 100);
    });
    document.querySelectorAll("main > .section").forEach((element) => sections.observe(element));
    document.querySelectorAll(".dial-face").forEach((element) => dial.observe(element));
    return () => {
      sections.disconnect();
      dial.disconnect();
    };
  }, []);

  return { section, pastDial };
}
