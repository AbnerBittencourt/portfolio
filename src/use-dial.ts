import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent, PointerEvent } from "react";
import { prefersReducedMotion } from "./motion";
import {
  nearestStop,
  tickReach,
  pointerAngle,
  releaseTarget,
  releaseVelocity,
  stepSpring,
  stopAngleNear,
  unwrapNear,
} from "./dial-geometry";
import type { AngleSample } from "./dial-geometry";

const DRAG_THRESHOLD_PX = 6;
const VELOCITY_WINDOW_MS = 100;
const MAX_FRAME_SECONDS = 0.032;
const GRIP_SELECTOR = "[data-dial-grip]";

interface Drag {
  pointerId: number;
  startX: number;
  startY: number;
  centerX: number;
  centerY: number;
  offset: number;
  moved: boolean;
  interrupted: boolean;
  samples: AngleSample[];
}

export function useDial(stopCount: number) {
  const [active, setActive] = useState(0);
  const faceRef = useRef<HTMLDivElement>(null);
  const rotorRef = useRef<SVGSVGElement>(null);
  const miniRotorRef = useRef<SVGGElement>(null);
  const activeRef = useRef(0);
  const angleRef = useRef(0);
  const velocityRef = useRef(0);
  const frameRef = useRef(0);
  const dragRef = useRef<Drag | null>(null);
  const suppressClickRef = useRef(false);
  const runningRef = useRef(false);

  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  function render() {
    const turn = `rotate(${angleRef.current.toFixed(2)}deg)`;
    if (rotorRef.current) rotorRef.current.style.transform = turn;
    if (miniRotorRef.current) miniRotorRef.current.style.transform = turn;
    faceRef.current?.querySelectorAll<SVGLineElement>(".dial-tick").forEach((tick, index) => {
      const reach = tickReach(index, angleRef.current);
      tick.setAttribute("x2", String(reach.x));
      tick.setAttribute("y2", String(reach.y));
      tick.toggleAttribute("data-near", reach.near);
    });
  }

  function choose(index: number) {
    if (index === activeRef.current) return;
    activeRef.current = index;
    setActive(index);
  }

  function settle(target: number, velocity: number, bouncy: boolean, instant = false) {
    cancelAnimationFrame(frameRef.current);
    runningRef.current = false;
    if (instant || prefersReducedMotion()) {
      angleRef.current = target;
      velocityRef.current = 0;
      render();
      return;
    }
    velocityRef.current = velocity;
    runningRef.current = true;
    let last = performance.now();
    const step = (now: number) => {
      const seconds = Math.min(MAX_FRAME_SECONDS, (now - last) / 1000);
      last = now;
      const next = stepSpring(
        { angle: angleRef.current, velocity: velocityRef.current },
        target,
        seconds,
        bouncy,
      );
      angleRef.current = next.angle;
      velocityRef.current = next.velocity;
      render();
      if (next.settled) runningRef.current = false;
      else frameRef.current = requestAnimationFrame(step);
    };
    frameRef.current = requestAnimationFrame(step);
  }

  function goTo(index: number, focus = false, instant = false) {
    choose(index);
    settle(stopAngleNear(index, stopCount, angleRef.current), velocityRef.current, false, instant);
    if (focus) {
      const tabs = faceRef.current?.querySelectorAll<HTMLElement>('[role="tab"]');
      tabs?.[index]?.focus({ preventScroll: true });
    }
  }

  function suppressClick() {
    suppressClickRef.current = true;
    setTimeout(() => {
      suppressClickRef.current = false;
    }, 0);
  }

  function onStopClick(index: number, event: MouseEvent) {
    event.preventDefault();
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    goTo(index, false);
  }

  function onKeyDown(event: KeyboardEvent) {
    const current = activeRef.current;
    let next = -1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (current + 1) % stopCount;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (current + stopCount - 1) % stopCount;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = stopCount - 1;
    }
    if (next < 0) return;
    event.preventDefault();
    goTo(next, true, true);
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (dragRef.current || event.button !== 0) return;
    if (!(event.target instanceof Element) || !event.target.closest(GRIP_SELECTOR)) return;
    const face = event.currentTarget;
    const box = face.getBoundingClientRect();
    const centerX = box.left + box.width / 2;
    const centerY = box.top + box.height / 2;
    const interrupted = runningRef.current;
    cancelAnimationFrame(frameRef.current);
    runningRef.current = false;
    velocityRef.current = 0;
    suppressClickRef.current = false;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      centerX,
      centerY,
      offset: angleRef.current - pointerAngle(event.clientX - centerX, event.clientY - centerY),
      moved: false,
      interrupted,
      samples: [{ time: event.timeStamp, angle: angleRef.current }],
    };
    face.setAttribute("data-dragging", "");
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || event.pointerId !== drag.pointerId) return;
    const x = event.clientX - drag.centerX;
    const y = event.clientY - drag.centerY;
    if (!drag.moved) {
      if (Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < DRAG_THRESHOLD_PX) {
        return;
      }
      drag.moved = true;
      drag.offset = angleRef.current - pointerAngle(x, y);
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    angleRef.current = unwrapNear(pointerAngle(x, y) + drag.offset, angleRef.current);
    render();
    drag.samples.push({ time: event.timeStamp, angle: angleRef.current });
    while (drag.samples.length > 2 && event.timeStamp - (drag.samples[0]?.time ?? 0) > VELOCITY_WINDOW_MS) {
      drag.samples.shift();
    }
    choose(nearestStop(angleRef.current, stopCount));
  }

  function onPointerEnd(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || event.pointerId !== drag.pointerId) return;
    dragRef.current = null;
    event.currentTarget.removeAttribute("data-dragging");
    if (!drag.moved) {
      const tappedRing =
        !drag.interrupted &&
        event.type === "pointerup" &&
        event.target instanceof Element &&
        event.target.closest("[data-dial-grip='ring']");
      if (tappedRing) {
        const x = event.clientX - drag.centerX;
        const y = event.clientY - drag.centerY;
        goTo(nearestStop(pointerAngle(x, y), stopCount), false);
      } else if (drag.interrupted || event.type === "pointercancel") {
        suppressClick();
        const stop = nearestStop(angleRef.current, stopCount);
        choose(stop);
        settle(stopAngleNear(stop, stopCount, angleRef.current), 0, false);
      }
      return;
    }
    suppressClick();
    const velocity = releaseVelocity(drag.samples);
    const target = releaseTarget(angleRef.current, velocity, stopCount);
    choose(target.stop);
    settle(target.angle, velocity, true);
  }

  return {
    active,
    faceRef,
    rotorRef,
    miniRotorRef,
    goTo,
    onKeyDown,
    onStopClick,
    faceHandlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: onPointerEnd,
      onPointerCancel: onPointerEnd,
    },
  };
}

export type DialControl = ReturnType<typeof useDial>;
