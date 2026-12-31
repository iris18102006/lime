import { describe, expect, it } from "vitest";
import { record } from "../../src/debug/trace";

describe("record", () => {
  it("follows a loop", () => {
    const steps = record("for i in range(2) {\n  print(i)\n}").steps;
    expect(steps.map((s) => s.line)).toEqual([1, 2, 2]);
  });
});
