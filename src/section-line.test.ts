import { describe, expect, it } from "vitest";
import { pluckKeyframes } from "./section-line";

function scales(amplitude: number) {
  return pluckKeyframes(amplitude).map((frame) =>
    Number(String(frame.transform).replace("scaleY(", "").replace(")", "")),
  );
}

describe("pluckKeyframes", () => {
  it("starts and ends at the resting line", () => {
    const values = scales(10);
    expect(values[0]).toBe(0.01);
    expect(values[values.length - 1]).toBe(0.01);
  });

  it("swings both ways with a shrinking size", () => {
    const swings = scales(10).slice(1, -1);
    swings.forEach((value, index) => {
      if (index > 0) {
        expect(Math.sign(value)).toBe(-Math.sign(swings[index - 1] ?? 0));
        expect(Math.abs(value)).toBeLessThan(Math.abs(swings[index - 1] ?? 0));
      }
    });
    expect(swings[0]).toBe(10);
  });

  it("scales every swing with the amplitude", () => {
    const small = scales(5);
    const large = scales(10);
    expect(large[2]).toBeCloseTo((small[2] ?? 0) * 2);
  });
});
