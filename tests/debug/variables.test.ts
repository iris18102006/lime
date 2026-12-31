import { describe, expect, it } from "vitest";
import { record } from "../../src/debug/trace";

describe("variable snapshots", () => {
  it("keeps the old value of a list that changes later", () => {
    const steps = record("let xs = [1]\npush(xs, 2)\nprint(xs)").steps;
    expect(new Map(steps[1].variables).get("xs")).toBe("[1]");
    expect(new Map(steps[2].variables).get("xs")).toBe("[1, 2]");
  });
});
