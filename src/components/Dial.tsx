import { areas } from "../content";
import { buildTicks } from "../dial-geometry";
import { useDial } from "../use-dial";
import { useEnhanced } from "../use-enhanced";

const ticks = buildTicks();

export function Dial() {
  const enhanced = useEnhanced();
  const { active, faceRef, rotorRef, faceHandlers, onKeyDown, onStopClick } = useDial(
    areas.items.length,
  );

  return (
    <div className="dial">
      <div className="dial-face" ref={faceRef} {...faceHandlers}>
        <svg className="dial-track" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
          <circle className="dial-orbit" r="72" />
          {ticks.map((tick) => (
            <line
              key={`${tick.x1}:${tick.y1}`}
              className={tick.major ? "dial-tick dial-tick-major" : "dial-tick"}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
            />
          ))}
        </svg>
        <svg
          className="dial-rotor"
          ref={rotorRef}
          viewBox="-100 -100 200 200"
          aria-hidden="true"
          focusable="false"
        >
          <path className="dial-arc" d="M-29.28 -65.78 A72 72 0 0 1 29.28 -65.78" />
        </svg>
        <div className="dial-surface" data-dial-grip="ring" aria-hidden="true" />
        <div className="dial-hub" aria-hidden="true" />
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
      <p className="meta dial-languages">{areas.languages}</p>
    </div>
  );
}
