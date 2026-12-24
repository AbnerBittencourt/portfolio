import { describe, expect, it } from "vitest";
import { clockAngle, describeDifference, formatClock, minutesAheadOfBrazil, wrapDay } from "./time-dial";

describe("minutesAheadOfBrazil", () => {
  it("compares the visitor's offset with UTC-3", () => {
    expect(minutesAheadOfBrazil(180)).toBe(0);
    expect(minutesAheadOfBrazil(0)).toBe(180);
    expect(minutesAheadOfBrazil(480)).toBe(-300);
    expect(minutesAheadOfBrazil(-330)).toBe(510);
  });
});

describe("describeDifference", () => {
  it("says who is ahead", () => {
    expect(describeDifference(0)).toBe("We are in the same time zone.");
    expect(describeDifference(60)).toBe("You are 1 hour ahead of me.");
    expect(describeDifference(-300)).toBe("You are 5 hours behind me.");
    expect(describeDifference(510)).toBe("You are 8 hours and 30 minutes ahead of me.");
  });
});

describe("clock", () => {
  it("puts noon at the top and midnight at the bottom", () => {
    expect(clockAngle(720) % 360).toBe(0);
    expect(clockAngle(0)).toBe(180);
  });

  it("wraps around midnight", () => {
    expect(wrapDay(-60)).toBe(1380);
    expect(formatClock(-60, "en-GB")).toBe("23:00");
  });
});
