import { useEffect, useState } from "react";
import {
  clockAngle,
  describeDifference,
  formatClock,
  MINUTES_PER_DAY,
  minutesAheadOfBrazil,
  wrapDay,
} from "../time-dial";
import { useEnhanced } from "../use-enhanced";
import { DialTrack } from "./DialTrack";

const SLIDER_STEP = 15;
const REFRESH_MS = 10_000;

function minutesNow() {
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes();
}

function LiveTimeDial() {
  const [now, setNow] = useState(minutesNow);
  const [chosen, setChosen] = useState<number | null>(null);
  const ahead = minutesAheadOfBrazil(new Date().getTimezoneOffset());
  const yours = chosen ?? now;
  const mine = wrapDay(yours - ahead);
  const locale = navigator.language;

  useEffect(() => {
    const timer = window.setInterval(() => setNow(minutesNow()), REFRESH_MS);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <div className="time-face" aria-hidden="true">
        <DialTrack angle={clockAngle(mine)} />
        <svg className="dial-rotor" viewBox="-100 -100 200 200" focusable="false">
          {ahead !== 0 && (
            <circle className="time-you" r="6" cy="-72" transform={`rotate(${clockAngle(yours)})`} />
          )}
          <circle className="time-me" r="7" cy="-72" transform={`rotate(${clockAngle(mine)})`} />
        </svg>
        <div className="time-reading">
          <p className="time-value">{formatClock(mine, locale)}</p>
          <p className="meta">for me, in Brazil</p>
          {ahead !== 0 && (
            <p className="time-yours">
              <strong>{formatClock(yours, locale)}</strong> for you
            </p>
          )}
        </div>
      </div>
      <p className="time-difference">{describeDifference(ahead)}</p>
      <label className="time-slider">
        <span className="meta">Pick a time for a call</span>
        <input
          type="range"
          min={0}
          max={MINUTES_PER_DAY - SLIDER_STEP}
          step={SLIDER_STEP}
          value={yours}
          aria-valuetext={`${formatClock(yours, locale)} for you, ${formatClock(mine, locale)} for me`}
          onChange={(event) => setChosen(Number(event.target.value))}
        />
      </label>
      <button
        type="button"
        className="time-reset"
        data-shown={chosen === null ? undefined : ""}
        onClick={() => setChosen(null)}
      >
        Back to now
      </button>
    </>
  );
}

export function TimeDial() {
  const enhanced = useEnhanced();
  return <div className="time-dial">{enhanced && <LiveTimeDial />}</div>;
}
