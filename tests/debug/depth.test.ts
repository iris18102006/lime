import { describe, expect, it } from "vitest";
import { record } from "../../src/debug/trace";

describe("call depth", () => {
  it("is deeper inside a function", () => {
    const steps = record("fn f() {\n  return 1\n}\nf()").steps;
    expect(steps.map((s) => s.depth)).toEqual([0, 0, 1]);
  });
});
