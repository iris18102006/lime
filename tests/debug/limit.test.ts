import { describe, expect, it } from "vitest";
import { record } from "../../src/debug/trace";

describe("trace limit", () => {
  it("cuts off an endless loop", () => {
    const trace = record("while true {\n  let a = 1\n}", 10);
    expect(trace.steps.length).toBeLessThanOrEqual(10);
    expect(trace.error).toContain("limit");
  });
});
