import { describe, expect, it } from "vitest";
import { record } from "../../src/debug/trace";

describe("trace output", () => {
  it("knows what was printed before each step", () => {
    const trace = record("print(1)\nprint(2)");
    expect(trace.output).toEqual(["1", "2"]);
    expect(trace.steps.map((s) => s.printed)).toEqual([0, 1]);
  });
});
