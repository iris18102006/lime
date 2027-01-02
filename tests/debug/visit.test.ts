import { expect, it } from "vitest";
import { visit } from "../../src/debug/navigate";

it("visit", () => {
  const mk = (line: number, a: string) => ({ line, depth: 0, printed: 0, variables: [["a", a]] as [string, string][] });
  const steps = [mk(2, "1"), mk(3, "1"), mk(2, "5")];
  expect(visit(steps, 2)).toEqual({ nth: 2, total: 2 });
});
