import { describe, expect, it } from "vitest";
import {
  buildTicks,
  nearestStop,
  pointerAngle,
  releaseTarget,
  releaseVelocity,
  stepSpring,
  stopAngleNear,
  tickReach,
  unwrapNear,
} from "./dial-geometry";

describe("buildTicks", () => {
  const ticks = buildTicks();

  it("draws a tick every 5 degrees around the ring", () => {
    expect(ticks).toHaveLength(72);
  });

  it("marks one major tick at each of the four stops", () => {
    expect(ticks.filter((tick) => tick.major)).toHaveLength(4);
  });

  it("starts at the top with a major tick pointing outward", () => {
    const [top] = ticks;
    expect(top?.major).toBe(true);
    expect(top?.x1).toBeCloseTo(0);
    expect(top?.y1).toBeCloseTo(-80);
    expect(top?.y2).toBeCloseTo(-97);
  });

  it("puts the quarter-turn tick on the right side", () => {
    const right = ticks[18];
    expect(right?.major).toBe(true);
    expect(right?.x1).toBeCloseTo(80);
    expect(right?.x2).toBeCloseTo(84);
    expect(right?.y1).toBeCloseTo(0);
  });

  it("makes minor ticks start closer to the center than the outer edge", () => {
    const minor = ticks[30];
    expect(minor?.major).toBe(false);
    expect(Math.hypot(minor?.x1 ?? 0, minor?.y1 ?? 0)).toBeCloseTo(80, 1);
    expect(Math.hypot(minor?.x2 ?? 0, minor?.y2 ?? 0)).toBeCloseTo(84, 1);
  });
});

describe("tickReach", () => {
  const length = (index: number, angle: number) => {
    const { x, y } = tickReach(index, angle);
    return Math.hypot(x, y);
  };

  it("swells around the arc and follows it across a full turn", () => {
    expect(length(18, 90)).toBeCloseTo(97, 1);
    expect(length(18, 450)).toBeCloseTo(97, 1);
    expect(length(18, 270)).toBeCloseTo(84, 1);
    expect(length(20, 90)).toBeLessThan(length(19, 90));
  });
});

describe("nearestStop", () => {
  it("picks the stop whose angle is closest", () => {
    expect(nearestStop(0, 4)).toBe(0);
    expect(nearestStop(44, 4)).toBe(0);
    expect(nearestStop(46, 4)).toBe(1);
    expect(nearestStop(180, 4)).toBe(2);
  });

  it("wraps full turns in both directions", () => {
    expect(nearestStop(360, 4)).toBe(0);
    expect(nearestStop(450, 4)).toBe(1);
    expect(nearestStop(-90, 4)).toBe(3);
    expect(nearestStop(-400, 4)).toBe(0);
  });
});

describe("stopAngleNear", () => {
  it("takes the shortest way round to the stop", () => {
    expect(stopAngleNear(0, 4, 350)).toBe(360);
    expect(stopAngleNear(0, 4, -10)).toBe(0);
    expect(stopAngleNear(3, 4, 10)).toBe(-90);
    expect(stopAngleNear(1, 4, 720)).toBe(810);
  });
});

describe("pointerAngle", () => {
  it("measures clockwise from the top", () => {
    expect(pointerAngle(0, -10)).toBeCloseTo(0);
    expect(pointerAngle(10, 0)).toBeCloseTo(90);
    expect(pointerAngle(0, 10)).toBeCloseTo(180);
    expect(pointerAngle(-10, 0)).toBeCloseTo(-90);
  });
});

describe("unwrapNear", () => {
  it("keeps the angle continuous with the previous one", () => {
    expect(unwrapNear(-179, 179)).toBe(181);
    expect(unwrapNear(179, -179)).toBe(-181);
    expect(unwrapNear(30, 20)).toBe(30);
  });
});

describe("releaseVelocity", () => {
  it("converts the samples to degrees per second", () => {
    const samples = [
      { time: 1000, angle: 10 },
      { time: 1100, angle: 40 },
    ];
    expect(releaseVelocity(samples)).toBeCloseTo(300);
  });

  it("is zero without a usable time span", () => {
    expect(releaseVelocity([])).toBe(0);
    expect(releaseVelocity([{ time: 5, angle: 1 }])).toBe(0);
  });
});

describe("releaseTarget", () => {
  it("settles on the nearest stop when released at rest", () => {
    expect(releaseTarget(40, 0, 4)).toEqual({ stop: 0, angle: 0 });
    expect(releaseTarget(50, 0, 4)).toEqual({ stop: 1, angle: 90 });
  });

  it("lets a flick carry the dial to the next stop", () => {
    expect(releaseTarget(20, 600, 4)).toEqual({ stop: 1, angle: 90 });
    expect(releaseTarget(20, -600, 4)).toEqual({ stop: 0, angle: 0 });
  });

  it("limits how far one flick can project", () => {
    expect(releaseTarget(0, 100000, 4).stop).toBe(1);
    expect(releaseTarget(0, -100000, 4).stop).toBe(3);
  });
});

describe("stepSpring", () => {
  function run(from: number, to: number, velocity: number, bouncy: boolean) {
    let state = { angle: from, velocity };
    const path: number[] = [];
    for (let frame = 0; frame < 600; frame += 1) {
      const next = stepSpring(state, to, 1 / 60, bouncy);
      state = next;
      path.push(next.angle);
      if (next.settled) break;
    }
    return path;
  }

  it("settles exactly on the target", () => {
    const path = run(0, 90, 0, false);
    expect(path[path.length - 1]).toBe(90);
    expect(path.length).toBeLessThan(120);
  });

  it("does not overshoot when critically damped", () => {
    expect(Math.max(...run(0, 90, 0, false))).toBeLessThanOrEqual(90);
  });

  it("overshoots when bouncy and thrown fast", () => {
    expect(Math.max(...run(0, 90, 900, true))).toBeGreaterThan(90);
  });
});
