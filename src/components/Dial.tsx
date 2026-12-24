import { areas } from "../content";
import { ARC_PATH } from "../dial-geometry";
import type { DialControl } from "../use-dial";
import { DialScene } from "./DialScene";
import { DialTrack } from "./DialTrack";
import { useEnhanced } from "../use-enhanced";

export function Dial({ dial }: { dial: DialControl }) {
  const enhanced = useEnhanced();
  const { active, faceRef, rotorRef, faceHandlers, onKeyDown, onStopClick } = dial;

  return (
    <div className="dial">
      <div className="dial-face" ref={faceRef} {...faceHandlers}>
        <DialTrack />
        <svg
          className="dial-rotor"
          ref={rotorRef}
          viewBox="-100 -100 200 200"
          aria-hidden="true"
          focusable="false"
        >
          <path className="dial-arc" d={ARC_PATH} />
        </svg>
        <div className="dial-surface" data-dial-grip="ring" aria-hidden="true" />
        <div className="dial-hub" aria-hidden="true" />
        <DialScene area={areas.items[active]?.id ?? "interface"} />
        <ul
          className="dial-stops"
          aria-label={areas.heading}
          role={enhanced ? "tablist" : undefined}
          onKeyDown={onKeyDown}
        >
          {areas.items.map((area, index) => {
            const selected = index === active;
            return (
              <li
                key={area.id}
                className={`dial-stop dial-stop-${index}`}
                role={enhanced ? "presentation" : undefined}
              >
                <a
                  id={`tab-${area.id}`}
                  href={`#area-${area.id}`}
                  draggable={false}
                  data-dial-grip="stop"
                  data-active={selected ? "" : undefined}
                  role={enhanced ? "tab" : undefined}
                  aria-selected={enhanced ? selected : undefined}
                  aria-controls={enhanced ? `area-${area.id}` : undefined}
                  tabIndex={enhanced && !selected ? -1 : undefined}
                  onClick={(event) => onStopClick(index, event)}
                >
                  {area.name}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="dial-areas">
        {areas.items.map((area, index) => (
          <section
            key={area.id}
            id={`area-${area.id}`}
            className="dial-area"
            data-active={index === active ? "" : undefined}
            role={enhanced ? "tabpanel" : undefined}
            aria-labelledby={enhanced ? `tab-${area.id}` : undefined}
          >
            <h2>{area.name}</h2>
            <p>{area.summary}</p>
            <p className="meta">{area.tools}</p>
          </section>
        ))}
      </div>
      <p className="dial-languages">
        <span>{areas.languages.label}</span> {areas.languages.names}
      </p>
    </div>
  );
}
