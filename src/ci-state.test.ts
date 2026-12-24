import { describe, expect, it } from "vitest";
import { nextState, worstState } from "./ci-state";

describe("worstState", () => {
  it("shows a failure before anything else, then a running job", () => {
    expect(worstState(["passed", "failed", "running"])).toBe("failed");
    expect(worstState(["passed", "running"])).toBe("running");
    expect(worstState(["passed", "passed"])).toBe("passed");
  });
});

describe("nextState", () => {
  it("goes through the three states and starts again", () => {
    expect(nextState("passed")).toBe("running");
    expect(nextState("running")).toBe("failed");
    expect(nextState("failed")).toBe("passed");
  });
});
