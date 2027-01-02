import { expect, it } from "vitest";
import { changedNames } from "../../src/debug/navigate";

it("changed", () => {
  const step = (v: string) => ({ line: 1, depth: 0, printed: 0, variables: [["a", v]] as [string, string][] });
  expect([...changedNames([step("1"), step("2")], 1)]).toEqual(["a"]);
  expect(changedNames([step("1"), step("1")], 1).size).toBe(0);
});
