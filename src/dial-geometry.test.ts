import { describe, expect, it } from "vitest";
import { buildTicks } from "./dial-geometry";

describe("buildTicks", () => {
  const ticks = buildTicks();

  it("draws a tick every 10 degrees around the ring", () => {
    expect(ticks).toHaveLength(36);
  });

  it("marks one major tick at each of the four stops", () => {
    expect(ticks.filter((tick) => tick.major)).toHaveLength(4);
  });

  it("starts at the top with a major tick pointing outward", () => {
    const [top] = ticks;
    expect(top?.major).toBe(true);
    expect(top?.x1).toBeCloseTo(0);
    expect(top?.y1).toBeCloseTo(-80);
    expect(top?.y2).toBeCloseTo(-84);
  });

  it("puts the quarter-turn tick on the right side", () => {
    const right = ticks[9];
    expect(right?.major).toBe(true);
    expect(right?.x1).toBeCloseTo(80);
    expect(right?.x2).toBeCloseTo(84);
    expect(right?.y1).toBeCloseTo(0);
  });

  it("makes minor ticks start closer to the center than the outer edge", () => {
    const minor = ticks[1];
    expect(minor?.major).toBe(false);
    expect(Math.hypot(minor?.x1 ?? 0, minor?.y1 ?? 0)).toBeCloseTo(78, 1);
    expect(Math.hypot(minor?.x2 ?? 0, minor?.y2 ?? 0)).toBeCloseTo(84, 1);
  });
});
