import { useEffect, useState } from "react";
import {
  clockAngle,
  describeDifference,
  formatClock,
  minutesAheadOfBrazil,
  wrapDay,
} from "../time-dial";
import { contact } from "../content";
import { useEnhanced } from "../use-enhanced";
import { DialTrack } from "./DialTrack";

const REFRESH_MS = 10_000;

function minutesNow() {
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes();
}

function LiveTimeDial() {
  const [yours, setYours] = useState(minutesNow);
  const ahead = minutesAheadOfBrazil(new Date().getTimezoneOffset());
  const mine = wrapDay(yours - ahead);
  const locale = navigator.language;

  useEffect(() => {
    const timer = window.setInterval(() => setYours(minutesNow()), REFRESH_MS);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <div className="time-face">
        <DialTrack angle={clockAngle(mine)} />
        <svg className="dial-rotor" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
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
      <p className="time-availability">{contact.availability}</p>
    </>
  );
}

export function TimeDial() {
  const enhanced = useEnhanced();
  return (
    <div className="time-dial">
      {enhanced ? <LiveTimeDial /> : <p className="time-availability">{contact.availability}</p>}
    </div>
  );
}
