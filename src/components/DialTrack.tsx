import { buildTicks } from "../dial-geometry";

const ticks = buildTicks();

export function DialTrack() {
  return (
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
  );
}
