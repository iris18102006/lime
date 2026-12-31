import { describe, expect, it } from "vitest";
import { record } from "../../src/debug/trace";

describe("trace errors", () => {
  it("keeps the steps that ran before a crash", () => {
    const trace = record("let a = 1\nthrow \"boom\"");
    expect(trace.steps).toHaveLength(2);
    expect(trace.error).toContain("boom");
  });
});
