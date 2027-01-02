import { expect, it } from "vitest";
import { nextChange } from "../../src/debug/navigate";

it("next-change", () => {
  const mk = (line: number, a: string) => ({ line, depth: 0, printed: 0, variables: [["a", a]] as [string, string][] });
  const steps = [mk(2, "1"), mk(3, "1"), mk(2, "5")];
  expect(nextChange(steps, 0, "a")).toBe(2);
  expect(nextChange(steps, 2, "a")).toBe(2);
});
