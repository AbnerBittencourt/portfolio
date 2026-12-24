import { ARC_PATH } from "../dial-geometry";
import { notFound } from "../content";
import { DialTrack } from "./DialTrack";

export function NotFound() {
  return (
    <main className="wrap not-found">
      <div>
        <h1>{notFound.message}</h1>
        <p>
          <a href="/">{notFound.link}</a>
        </p>
      </div>
      <div className="not-found-ring">
        <DialTrack />
        <svg className="dial-rotor" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
          <path className="dial-arc" d={ARC_PATH} />
        </svg>
      </div>
    </main>
  );
}
