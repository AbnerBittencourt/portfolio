import { areas } from "../content";
import { buildTicks } from "../dial-geometry";

const ticks = buildTicks();
const activeIndex = 0;

export function Dial() {
  return (
    <div className="dial">
      <div className="dial-face">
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
          <path className="dial-arc" d="M-29.28 -65.78 A72 72 0 0 1 29.28 -65.78" />
        </svg>
        <ul className="dial-stops" aria-label={areas.heading}>
          {areas.items.map((area, index) => (
            <li key={area.id} className={`dial-stop dial-stop-${index}`}>
              <a
                href={`#area-${area.id}`}
                data-active={index === activeIndex ? "" : undefined}
              >
                {area.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="dial-areas">
        {areas.items.map((area) => (
          <section key={area.id} id={`area-${area.id}`} className="dial-area">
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
