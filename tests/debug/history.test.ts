import { expect, it } from "vitest";
import { history } from "../../src/debug/navigate";

it("history", () => {
  const mk = (line: number, a: string) => ({ line, depth: 0, printed: 0, variables: [["a", a]] as [string, string][] });
  const steps = [mk(2, "1"), mk(3, "1"), mk(2, "5")];
  expect(history(steps, 2, "a")).toEqual(["1", "5"]);
});
