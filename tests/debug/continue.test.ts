import { describe, expect, it } from "vitest";
import { continueRun } from "../../src/debug/navigate";

const at = (depth: number, line = 1) => ({ line, depth, variables: [], printed: 0 });

describe("continueRun", () => {
  it("stops on a breakpoint", () => {
    expect(continueRun([at(0, 1), at(0, 2), at(0, 3)], 0, new Set([2]))).toBe(1);
  });
});
