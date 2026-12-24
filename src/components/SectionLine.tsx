import { useRef } from "react";
import type { PointerEvent } from "react";
import { pluckLine } from "../section-line";

const CROSSING_AMPLITUDE = 9;
const TAP_AMPLITUDE = 11;

export function SectionLine() {
  const pathRef = useRef<SVGPathElement>(null);
  const armedRef = useRef(false);

  function pluck(amplitude: number) {
    if (pathRef.current) pluckLine(pathRef.current, amplitude, false);
  }

  function onPointerEnter(event: PointerEvent) {
    armedRef.current = event.pointerType === "mouse";
  }

  function onPointerMove(event: PointerEvent) {
    const moved = event.movementX !== 0 || event.movementY !== 0;
    if (!armedRef.current || !moved) return;
    armedRef.current = false;
    pluck(CROSSING_AMPLITUDE);
  }

  function onPointerLeave() {
    armedRef.current = false;
  }

  return (
    <div
      className="section-line"
      aria-hidden="true"
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onClick={() => pluck(TAP_AMPLITUDE)}
    >
      <svg viewBox="0 -12.5 1000 24" preserveAspectRatio="none" focusable="false">
        <path ref={pathRef} d="M0 0 Q500 2 1000 0" />
      </svg>
    </div>
  );
}
