import type { RefObject } from "react";
import { areas, sections } from "../content";
import { useEnhanced } from "../use-enhanced";
import { useReadingPosition } from "../use-reading-position";

interface SiteNavProps {
  active: number;
  rotorRef: RefObject<SVGGElement | null>;
  onNextArea: () => void;
}

export function SiteNav({ active, rotorRef, onNextArea }: SiteNavProps) {
  const enhanced = useEnhanced();
  const { section: current, pastDial } = useReadingPosition();
  const area = areas.items[active];

  return (
    <header className="site-header">
      <div className="wrap site-bar">
        {enhanced && (
          <button
            type="button"
            className="mini-dial"
            data-shown={pastDial ? "" : undefined}
            onClick={onNextArea}
            aria-label={`Showing ${area?.name ?? ""}. Turn the dial to the next area.`}
          >
            <svg viewBox="-20 -20 40 40" aria-hidden="true" focusable="false">
              <circle className="mini-dial-track" r="15" />
              <g ref={rotorRef}>
                <path className="mini-dial-arc" d="M-10.61 -10.61 A15 15 0 0 1 10.61 -10.61" />
              </g>
            </svg>
            <span className="meta">{area?.name}</span>
          </button>
        )}
        <nav aria-label="Sections">
          <ul className="site-nav">
            {Object.values(sections).map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} aria-current={section.id === current ? "location" : undefined}>
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
