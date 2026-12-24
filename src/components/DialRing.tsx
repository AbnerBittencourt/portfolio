import { ARC_PATH } from "../dial-geometry";
import { DialTrack } from "./DialTrack";

export function DialRing() {
  return (
    <>
      <DialTrack />
      <svg className="dial-rotor" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
        <path className="dial-arc" d={ARC_PATH} />
      </svg>
    </>
  );
}
