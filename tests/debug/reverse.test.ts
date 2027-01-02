import { expect, it } from "vitest";
import { reverseContinue } from "../../src/debug/navigate";

it("reverse", () => {
  const steps = [1, 2, 3].map((line) => ({ line, depth: 0, printed: 0, variables: [] }));
  expect(reverseContinue(steps, 2, new Set([2]))).toBe(1);
  expect(reverseContinue(steps, 1, new Set())).toBe(0);
});
