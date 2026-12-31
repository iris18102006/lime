import { describe, expect, it } from "vitest";
import { stepOut } from "../../src/debug/navigate";

const at = (depth: number, line = 1) => ({ line, depth, variables: [], printed: 0 });

describe("stepOut", () => {
  it("returns to the caller", () => {
    expect(stepOut([at(0), at(1), at(1), at(0)], 1)).toBe(3);
  });
});
