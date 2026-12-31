import { describe, expect, it } from "vitest";
import { stepBack } from "../../src/debug/navigate";

const at = (depth: number, line = 1) => ({ line, depth, variables: [], printed: 0 });

describe("stepBack", () => {
  it("stops at the first step", () => {
    expect(stepBack(0)).toBe(0);
  });
});
