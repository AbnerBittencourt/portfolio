import { describe, expect, it } from "vitest";
import { careerSpan } from "./career-span";

describe("careerSpan", () => {
  it("places a finished job between its first and last month", () => {
    const span = careerSpan("2021-01", "2021-06", "2021-12");
    expect(span.x1).toBe(0);
    expect(span.x2).toBe(50);
  });

  it("runs a current job to the end of the line", () => {
    expect(careerSpan("2023-09", undefined, "2026-12").x2).toBe(100);
  });

  it("marks the start of every year", () => {
    expect(careerSpan("2023-09", undefined, "2026-12").years).toHaveLength(6);
  });
});
