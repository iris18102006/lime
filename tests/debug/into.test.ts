import { describe, expect, it } from "vitest";
import { stepInto } from "../../src/debug/navigate";

const at = (depth: number, line = 1) => ({ line, depth, variables: [], printed: 0 });

describe("stepInto", () => {
  it("stops at the last step", () => {
    expect(stepInto([at(0), at(0)], 1)).toBe(1);
  });
});
