import { describe, expect, it } from "vitest";
import { stepOver } from "../../src/debug/navigate";

const at = (depth: number, line = 1) => ({ line, depth, variables: [], printed: 0 });

describe("stepOver", () => {
  it("skips the body of a call", () => {
    expect(stepOver([at(0), at(1), at(0)], 0)).toBe(2);
  });
});
