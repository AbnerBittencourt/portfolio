import { buildTicks } from "../dial-geometry";

const restingTicks = buildTicks();

export function DialTrack({ angle }: { angle?: number }) {
  const ticks = angle === undefined ? restingTicks : buildTicks(angle);
  return (
    <svg className="dial-track" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
      <circle className="dial-orbit" r="72" />
      {ticks.map((tick) => (
        <line
          key={`${tick.x1}:${tick.y1}`}
          className={tick.major ? "dial-tick dial-tick-major" : "dial-tick"}
          data-near={tick.near ? "" : undefined}
          x1={tick.x1}
          y1={tick.y1}
          x2={tick.x2}
          y2={tick.y2}
        />
      ))}
    </svg>
  );
}
